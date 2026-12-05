import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ReadingFullMock,
  getFullMockAnswerMap,
  gradeFullMock,
} from '../data/readingFullMocks';
import { isReadingAnswerCorrect } from '../data/readingPassages';
import {
  TextRun,
  findNormalizedEvidenceRanges,
  getPlainTextFromRuns,
  parseInlineRuns,
} from '../lib/cdiHighlightUtils';
import { ReadingMockAttempt, ReadingMode } from '../types/ielts';
import {
  CONTRAST_THEMES,
  CdiQuestionSection,
  ContrastMode,
  TextSizeMode,
  formatClock,
} from './CdiQuestionSection';

interface CdiFullMockRunnerProps {
  mock: ReadingFullMock;
  mode: ReadingMode;
  candidateName: string;
  initialAttempt?: ReadingMockAttempt;
  onSaveAttempt: (payload: {
    mockId: string;
    mockTitle: string;
    mode: ReadingMode;
    score: number;
    total: number;
    p1Score: number;
    p2Score: number;
    p3Score: number;
    band: number;
    durationSecs: number;
    answers: Record<string, string>;
    wrongIds: string[];
  }) => Promise<ReadingMockAttempt | null>;
  onClose: () => void;
  onStartFresh?: (nextMode: ReadingMode) => void;
}

interface UserAnnotation {
  id: string;
  targetKey: string;
  start: number;
  end: number;
  quote: string;
  note?: string;
}

interface SelectionPopoverState {
  targetKey: string;
  start: number;
  end: number;
  quote: string;
  x: number;
  y: number;
  existingId?: string;
}

export function CdiFullMockRunner({
  mock,
  mode,
  candidateName,
  initialAttempt,
  onSaveAttempt,
  onClose,
  onStartFresh,
}: CdiFullMockRunnerProps) {
  const isInitialReview = Boolean(initialAttempt);
  const initialTotalSecs = mock.durationMins * 60; // 60:00 (3600s)

  const [activePart, setActivePart] = useState<1 | 2 | 3>(1);
  const [answers, setAnswers] = useState<Record<string, string>>(() => initialAttempt?.answers ?? {});
  const [visitedIds, setVisitedIds] = useState<Set<number>>(
    () => new Set([mock.passages[0].questionIds[0]])
  );
  const [activeQid, setActiveQid] = useState<number>(mock.passages[0].questionIds[0]);

  const [secondsLeft, setSecondsLeft] = useState<number>(initialTotalSecs);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [phase, setPhase] = useState<'testing' | 'review'>(isInitialReview ? 'review' : 'testing');
  const [submitting, setSubmitting] = useState<boolean>(false);

  // Split pane percentage (left width %)
  const [splitPct, setSplitPct] = useState<number>(50);
  const draggingSplitRef = useRef<boolean>(false);

  // Inspera Options & UI Panels
  const [contrast, setContrast] = useState<ContrastMode>('black-on-white');
  const [textSize, setTextSize] = useState<TextSizeMode>('regular');
  const [optionsOpen, setOptionsOpen] = useState<boolean>(false);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState<boolean>(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() =>
    typeof document !== 'undefined' ? Boolean(document.fullscreenElement) : false
  );

  // Highlights & Notes (both Practice & Exam modes)
  const [annotations, setAnnotations] = useState<UserAnnotation[]>([]);
  const [scratchpad, setScratchpad] = useState<string>('');
  const [selectionPopover, setSelectionPopover] = useState<SelectionPopoverState | null>(null);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState<string>('');

  // Drag/matching interaction state
  const [selectedDragLetter, setSelectedDragLetter] = useState<string | null>(null);
  const [activeDropQid, setActiveDropQid] = useState<number | null>(null);
  const [selectedHeadingId, setSelectedHeadingId] = useState<string | null>(null);
  const [activeHeadingQid, setActiveHeadingQid] = useState<number | null>(null);

  // Results / Band Score / Explanations Modal State
  const [resultsModalOpen, setResultsModalOpen] = useState<boolean>(false);
  const [resultsFilter, setResultsFilter] = useState<'mistakes' | 'all' | 'skipped'>('mistakes');
  const [resultsPartFilter, setResultsPartFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [expandedReviewExps, setExpandedReviewExps] = useState<Set<number>>(() => new Set());
  const [activeEvidenceQid, setActiveEvidenceQid] = useState<number | null>(null);
  const [submittedStats, setSubmittedStats] = useState<{
    score: number;
    total: number;
    band: number;
    p1Score: number;
    p2Score: number;
    p3Score: number;
    durationSecs: number;
    wrongIds: string[];
  } | null>(() =>
    initialAttempt
      ? {
          score: initialAttempt.score,
          total: initialAttempt.total,
          band: initialAttempt.band,
          p1Score: initialAttempt.p1Score,
          p2Score: initialAttempt.p2Score,
          p3Score: initialAttempt.p3Score,
          durationSecs: initialAttempt.durationSecs,
          wrongIds: initialAttempt.wrongIds,
        }
      : null
  );

  const passagePaneRef = useRef<HTMLDivElement | null>(null);
  const questionPaneRef = useRef<HTMLDivElement | null>(null);
  const autoSubmittedRef = useRef<boolean>(false);
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const secondsLeftRef = useRef(secondsLeft);
  secondsLeftRef.current = secondsLeft;

  const theme = CONTRAST_THEMES[contrast];
  const baseFontPx = textSize === 'xlarge' ? 22 : textSize === 'large' ? 19 : 16;

  const activePassage = useMemo(
    () => mock.passages.find((p) => p.partNumber === activePart) ?? mock.passages[0],
    [mock.passages, activePart]
  );

  const fullAnswerMap = useMemo(() => getFullMockAnswerMap(mock), [mock]);

  const partOfQid = useMemo(() => {
    const map: Record<number, 1 | 2 | 3> = {};
    for (const p of mock.passages) {
      for (const qid of p.questionIds) {
        map[qid] = p.partNumber;
      }
    }
    return map;
  }, [mock.passages]);

  const headingSection = useMemo(
    () => activePassage.sections.find((s) => s.type === 'matching-headings'),
    [activePassage.sections]
  );

  const headingSlotByLetter = useMemo(() => {
    const map: Record<string, { letter: string; qNum: number; answer: string }> = {};
    if (headingSection?.headingSlots) {
      for (const slot of headingSection.headingSlots) {
        map[slot.letter] = slot;
      }
    }
    return map;
  }, [headingSection]);

  // Request Fullscreen automatically on Exam Mode mount (reinforces user gesture click)
  useEffect(() => {
    if (mode === 'exam' && phase === 'testing' && !document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {
        // Browsers inside strict sandboxes may block non-gesture fullscreen; banner offers 1-click re-entry
      });
    }
  }, [mode, phase]);

  // If opened directly into Review Mode from history, focus first wrong question's passage
  useEffect(() => {
    if (initialAttempt) {
      const wrongSet = new Set(initialAttempt.wrongIds.map((x) => Number(x)).filter(Number.isFinite));
      setExpandedReviewExps(wrongSet);
      const firstWrong = mock.questionIds.find((q) => wrongSet.has(q));
      if (firstWrong) {
        setActiveEvidenceQid(firstWrong);
        setActiveQid(firstWrong);
        setActivePart(partOfQid[firstWrong] ?? 1);
      }
      setResultsFilter(wrongSet.size > 0 ? 'mistakes' : 'all');
    }
  }, [initialAttempt, mock.questionIds, partOfQid]);

  const gradeAndSubmit = useCallback(
    async (forcedByTimeout = false) => {
      if (phase === 'review' || submitting) return;
      setSubmitting(true);
      setConfirmSubmitOpen(false);

      const currentAnswers = answersRef.current;
      const graded = gradeFullMock(mock, currentAnswers);
      const durationSecs = forcedByTimeout
        ? initialTotalSecs
        : Math.max(1, initialTotalSecs - secondsLeftRef.current);

      const p1Score = graded.partScores[1].score;
      const p2Score = graded.partScores[2].score;
      const p3Score = graded.partScores[3].score;

      setSubmittedStats({
        score: graded.score,
        total: graded.total,
        band: graded.band,
        p1Score,
        p2Score,
        p3Score,
        durationSecs,
        wrongIds: graded.wrongIds,
      });
      setPhase('review');
      setIsPaused(false);
      setExpandedReviewExps(new Set(graded.wrongIds.map(Number)));
      setResultsFilter(graded.wrongIds.length > 0 ? 'mistakes' : 'all');
      setResultsPartFilter('all');

      if (graded.wrongIds.length > 0) {
        const firstWrong = Number(graded.wrongIds[0]);
        setActiveEvidenceQid(firstWrong);
        setActiveQid(firstWrong);
        setActivePart(partOfQid[firstWrong] ?? 1);
      } else {
        setActiveEvidenceQid(mock.questionIds[0]);
      }
      setResultsModalOpen(true);

      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }

      await onSaveAttempt({
        mockId: mock.id,
        mockTitle: mock.title,
        mode,
        score: graded.score,
        total: graded.total,
        p1Score,
        p2Score,
        p3Score,
        band: graded.band,
        durationSecs,
        answers: currentAnswers,
        wrongIds: graded.wrongIds,
      });

      setSubmitting(false);
    },
    [phase, submitting, mock, initialTotalSecs, onSaveAttempt, mode, partOfQid]
  );

  // Timer Effect
  useEffect(() => {
    if (phase !== 'testing') return;
    if (mode === 'practice' && isPaused) return;

    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (mode === 'exam' && !autoSubmittedRef.current) {
            autoSubmittedRef.current = true;
            window.setTimeout(() => {
              void gradeAndSubmit(true);
            }, 0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [phase, mode, isPaused, gradeAndSubmit]);

  // Split Divider Drag Handling
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!draggingSplitRef.current) return;
      const pct = (e.clientX / window.innerWidth) * 100;
      setSplitPct(Math.max(25, Math.min(75, pct)));
    };
    const onUp = () => {
      draggingSplitRef.current = false;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  // Fullscreen sync
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const enterFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Ignore if restricted
    }
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if iframe restricts fullscreen
    }
  };

  // Close selection popover when clicking outside
  useEffect(() => {
    const onDocDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cdi-popover="true"]')) return;
      setSelectionPopover(null);
    };
    document.addEventListener('mousedown', onDocDown);
    return () => document.removeEventListener('mousedown', onDocDown);
  }, []);

  const setAnswer = useCallback(
    (qid: number, value: string) => {
      if (phase !== 'testing') return;
      setAnswers((prev) => ({ ...prev, [String(qid)]: value }));
      setVisitedIds((prev) => new Set(prev).add(qid));
      setActiveQid(qid);
    },
    [phase]
  );

  const toggleMultiOption = useCallback(
    (questionIds: number[], correctAnswers: string[], maxSelect: number, optionLetter: string) => {
      if (phase !== 'testing') return;
      setAnswers((prev) => {
        const currentLetters = questionIds.map((qid) => prev[String(qid)] ?? '').filter(Boolean);
        let nextLetters: string[];
        if (currentLetters.includes(optionLetter)) {
          nextLetters = currentLetters.filter((l) => l !== optionLetter);
        } else {
          if (currentLetters.length >= maxSelect) return prev;
          nextLetters = [...currentLetters, optionLetter];
        }

        const sortedCorrect = [...correctAnswers].sort();
        const nextState = { ...prev };
        for (const qid of questionIds) {
          delete nextState[String(qid)];
        }
        const unassignedLetters: string[] = [];
        const usedIndices = new Set<number>();
        for (const letter of nextLetters) {
          const matchIdx = sortedCorrect.indexOf(letter);
          if (matchIdx !== -1 && matchIdx < questionIds.length && !usedIndices.has(matchIdx)) {
            nextState[String(questionIds[matchIdx])] = letter;
            usedIndices.add(matchIdx);
          } else {
            unassignedLetters.push(letter);
          }
        }
        let uIdx = 0;
        for (let i = 0; i < questionIds.length && uIdx < unassignedLetters.length; i++) {
          if (!usedIndices.has(i)) {
            nextState[String(questionIds[i])] = unassignedLetters[uIdx++];
          }
        }
        return nextState;
      });
      setVisitedIds((prev) => {
        const next = new Set(prev);
        questionIds.forEach((qid) => next.add(qid));
        return next;
      });
      if (questionIds[0] !== undefined) setActiveQid(questionIds[0]);
    },
    [phase]
  );

  const switchPart = useCallback(
    (partNum: 1 | 2 | 3, targetQid?: number) => {
      const targetPassage = mock.passages.find((p) => p.partNumber === partNum) ?? mock.passages[0];
      const nextQid = targetQid ?? targetPassage.questionIds[0];
      setActivePart(partNum);
      setActiveQid(nextQid);
      setVisitedIds((prev) => new Set(prev).add(nextQid));
      setSelectionPopover(null);
      setSelectedDragLetter(null);
      setActiveDropQid(null);
      setSelectedHeadingId(null);
      setActiveHeadingQid(null);

      window.setTimeout(() => {
        if (!targetQid) {
          passagePaneRef.current?.scrollTo({ top: 0, behavior: 'auto' });
          questionPaneRef.current?.scrollTo({ top: 0, behavior: 'auto' });
        } else {
          const el = questionPaneRef.current?.querySelector(`[data-qid-anchor="${targetQid}"]`);
          if (el instanceof HTMLElement) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          const pEl = passagePaneRef.current?.querySelector(`[data-qid-anchor="${targetQid}"]`);
          if (pEl instanceof HTMLElement) {
            pEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      }, 30);
    },
    [mock.passages]
  );

  const jumpToQuestion = useCallback(
    (qid: number) => {
      const targetPart = partOfQid[qid] ?? 1;
      if (targetPart !== activePart) {
        switchPart(targetPart, qid);
        return;
      }
      setActiveQid(qid);
      setVisitedIds((prev) => new Set(prev).add(qid));
      const el = questionPaneRef.current?.querySelector(`[data-qid-anchor="${qid}"]`);
      if (el instanceof HTMLElement) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      const pEl = passagePaneRef.current?.querySelector(`[data-qid-anchor="${qid}"]`);
      if (pEl instanceof HTMLElement) {
        pEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },
    [partOfQid, activePart, switchPart]
  );

  const stepQuestion = useCallback(
    (delta: -1 | 1) => {
      const idx = mock.questionIds.indexOf(activeQid);
      const nextIdx = Math.max(0, Math.min(mock.questionIds.length - 1, idx + delta));
      jumpToQuestion(mock.questionIds[nextIdx]);
    },
    [mock.questionIds, activeQid, jumpToQuestion]
  );

  const locateEvidenceInPassage = useCallback(
    (qid: number) => {
      const targetPart = partOfQid[qid] ?? 1;
      setActivePart(targetPart);
      setActiveQid(qid);
      setActiveEvidenceQid(qid);
      setExpandedReviewExps((prev) => new Set(prev).add(qid));
      setResultsModalOpen(false);
      window.setTimeout(() => {
        const hit = passagePaneRef.current?.querySelector('[data-evidence-hl="true"]');
        if (hit instanceof HTMLElement) {
          hit.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        const qHit = questionPaneRef.current?.querySelector(`[data-qid-anchor="${qid}"]`);
        if (qHit instanceof HTMLElement) {
          qHit.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 80);
    },
    [partOfQid]
  );

  const toggleReviewExp = useCallback((qid: number) => {
    setExpandedReviewExps((prev) => {
      const next = new Set(prev);
      if (next.has(qid)) next.delete(qid);
      else {
        next.add(qid);
        setActiveEvidenceQid(qid);
      }
      return next;
    });
  }, []);

  // Selection Capture for Highlighting & Notes
  const handleTextMouseUp = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    const quote = sel.toString();
    if (!quote.trim()) return;

    const startNode = range.startContainer;
    const endNode = range.endContainer;
    const startEl =
      startNode.nodeType === Node.ELEMENT_NODE
        ? (startNode as HTMLElement)
        : startNode.parentElement;
    const endEl =
      endNode.nodeType === Node.ELEMENT_NODE ? (endNode as HTMLElement) : endNode.parentElement;

    const startScope = startEl?.closest('[data-hl-key]') as HTMLElement | null;
    const endScope = endEl?.closest('[data-hl-key]') as HTMLElement | null;
    if (!startScope || !endScope || startScope !== endScope) return;

    const targetKey = startScope.getAttribute('data-hl-key');
    if (!targetKey) return;

    const preStart = document.createRange();
    preStart.selectNodeContents(startScope);
    preStart.setEnd(range.startContainer, range.startOffset);
    const startOffset = preStart.toString().length;

    const preEnd = document.createRange();
    preEnd.selectNodeContents(startScope);
    preEnd.setEnd(range.endContainer, range.endOffset);
    const endOffset = preEnd.toString().length;

    if (endOffset <= startOffset) return;

    const rect = range.getBoundingClientRect();
    const x = Math.max(80, Math.min(window.innerWidth - 110, rect.left + rect.width / 2 || e.clientX));
    const y = Math.max(66, rect.top - 44);

    setSelectionPopover({
      targetKey,
      start: startOffset,
      end: endOffset,
      quote: quote.trim(),
      x,
      y,
    });
  }, []);

  const applyHighlightAction = (withNote: boolean) => {
    if (!selectionPopover) return;
    const newId = `ann_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const nextAnn: UserAnnotation = {
      id: newId,
      targetKey: selectionPopover.targetKey,
      start: selectionPopover.start,
      end: selectionPopover.end,
      quote: selectionPopover.quote,
      note: withNote ? '' : undefined,
    };
    setAnnotations((prev) => [...prev, nextAnn]);
    window.getSelection()?.removeAllRanges();
    setSelectionPopover(null);
    if (withNote) {
      setNotesOpen(true);
      setEditingNoteId(newId);
      setNoteDraft('');
    }
  };

  const removeAnnotation = (id: string) => {
    setAnnotations((prev) => prev.filter((a) => a.id !== id));
    setSelectionPopover(null);
    if (editingNoteId === id) setEditingNoteId(null);
  };

  const saveAnnotationNote = (id: string) => {
    setAnnotations((prev) =>
      prev.map((a) => (a.id === id ? { ...a, note: noteDraft.trim() || '(Note)' } : a))
    );
    setEditingNoteId(null);
    setNoteDraft('');
  };

  const activeEvidenceStrings = useMemo(() => {
    if (phase !== 'review' || activeEvidenceQid === null) return [];
    if ((partOfQid[activeEvidenceQid] ?? 1) !== activePart) return [];
    return mock.explanations[activeEvidenceQid]?.highlights ?? [];
  }, [phase, activeEvidenceQid, partOfQid, activePart, mock.explanations]);

  const renderAnnotatedText = useCallback(
    (rawText: string, targetKey: string, allowEvidence = false) => {
      const runs = parseInlineRuns(rawText);
      const plain = getPlainTextFromRuns(runs);
      const targetAnns = annotations.filter((a) => a.targetKey === targetKey);
      const evRanges = allowEvidence ? findNormalizedEvidenceRanges(plain, activeEvidenceStrings) : [];

      if (targetAnns.length === 0 && evRanges.length === 0) {
        return (
          <span data-hl-key={targetKey}>
            {runs.map((run, idx) =>
              run.isBreak ? (
                <br key={idx} />
              ) : (
                <span
                  key={idx}
                  style={{
                    fontStyle: run.italic ? 'italic' : undefined,
                    fontWeight: run.bold ? 700 : undefined,
                    textDecoration: run.underline ? 'underline' : undefined,
                  }}
                >
                  {run.text}
                </span>
              )
            )}
          </span>
        );
      }

      const boundaries = new Set<number>([0, plain.length]);
      let cursor = 0;
      const runBounds: Array<{ start: number; end: number; run: TextRun }> = [];
      for (const r of runs) {
        if (r.isBreak) {
          runBounds.push({ start: cursor, end: cursor, run: r });
          continue;
        }
        const len = r.text.length;
        runBounds.push({ start: cursor, end: cursor + len, run: r });
        boundaries.add(cursor);
        boundaries.add(cursor + len);
        cursor += len;
      }
      for (const a of targetAnns) {
        boundaries.add(Math.max(0, Math.min(plain.length, a.start)));
        boundaries.add(Math.max(0, Math.min(plain.length, a.end)));
      }
      for (const ev of evRanges) {
        boundaries.add(Math.max(0, Math.min(plain.length, ev.start)));
        boundaries.add(Math.max(0, Math.min(plain.length, ev.end)));
      }

      const sortedPts = Array.from(boundaries).sort((a, b) => a - b);
      const nodes: React.ReactNode[] = [];

      for (let i = 0; i < sortedPts.length - 1; i++) {
        const segStart = sortedPts[i];
        const segEnd = sortedPts[i + 1];
        if (segEnd <= segStart) continue;

        const brHere = runBounds.some((rb) => rb.run.isBreak && rb.start === segStart);
        if (brHere) nodes.push(<br key={`br-${i}`} />);

        const baseRun = runBounds.find((rb) => !rb.run.isBreak && segStart >= rb.start && segEnd <= rb.end)?.run;
        const matchedAnn = targetAnns.find((a) => segStart >= a.start && segEnd <= a.end);
        const isEvidence = evRanges.some((ev) => segStart >= ev.start && segEnd <= ev.end);
        const sliceText = plain.slice(segStart, segEnd);

        let backgroundColor: string | undefined;
        let color: string | undefined;
        let borderBottom: string | undefined;

        if (isEvidence) {
          backgroundColor = theme.evHlBg;
          color = theme.evHlFg;
        } else if (matchedAnn) {
          backgroundColor = theme.userHlBg;
          color = theme.userHlFg;
        }
        if (matchedAnn && matchedAnn.note !== undefined) {
          borderBottom = '2px dashed #d4a017';
        }

        nodes.push(
          <span
            key={`seg-${i}`}
            data-evidence-hl={isEvidence ? 'true' : undefined}
            title={matchedAnn?.note ? `Note: ${matchedAnn.note}` : undefined}
            onClick={
              matchedAnn
                ? (evClick) => {
                    const sel = window.getSelection();
                    if (sel && !sel.isCollapsed) return;
                    evClick.stopPropagation();
                    const rect = (evClick.currentTarget as HTMLElement).getBoundingClientRect();
                    setSelectionPopover({
                      targetKey: matchedAnn.targetKey,
                      start: matchedAnn.start,
                      end: matchedAnn.end,
                      quote: matchedAnn.quote,
                      x: Math.max(80, Math.min(window.innerWidth - 110, rect.left + rect.width / 2)),
                      y: Math.max(66, rect.top - 44),
                      existingId: matchedAnn.id,
                    });
                  }
                : undefined
            }
            style={{
              fontStyle: baseRun?.italic ? 'italic' : undefined,
              fontWeight: baseRun?.bold ? 700 : undefined,
              textDecoration: baseRun?.underline ? 'underline' : undefined,
              backgroundColor,
              color,
              borderBottom,
              borderRadius: backgroundColor ? '2px' : undefined,
              cursor: matchedAnn ? 'pointer' : undefined,
              padding: backgroundColor ? '1px 0' : undefined,
            }}
          >
            {sliceText}
          </span>
        );
      }

      return <span data-hl-key={targetKey}>{nodes}</span>;
    },
    [annotations, activeEvidenceStrings, theme]
  );

  const totalAnsweredCount = useMemo(
    () => mock.questionIds.filter((q) => (answers[String(q)] ?? '').trim().length > 0).length,
    [mock.questionIds, answers]
  );

  const partAnsweredCounts = useMemo(() => {
    const counts: Record<1 | 2 | 3, number> = { 1: 0, 2: 0, 3: 0 };
    for (const p of mock.passages) {
      counts[p.partNumber] = p.questionIds.filter(
        (q) => (answers[String(q)] ?? '').trim().length > 0
      ).length;
    }
    return counts;
  }, [mock.passages, answers]);

  const minsRemainingCeil = Math.ceil(secondsLeft / 60);
  const examWarmHeader = mode === 'exam' && phase === 'testing' && secondsLeft <= 600;
  const examFlashWarning =
    mode === 'exam' &&
    phase === 'testing' &&
    ((secondsLeft <= 600 && secondsLeft > 590) || secondsLeft <= 300);

  const handleExitNow = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    onClose();
  };

  const handleRequestExit = () => {
    if (phase === 'testing') {
      setConfirmExitOpen(true);
    } else {
      handleExitNow();
    }
  };

  const activeIdx = mock.questionIds.indexOf(activeQid);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col select-text"
      style={{
        backgroundColor: theme.bg,
        color: theme.fg,
        fontFamily: 'Arial, Helvetica, sans-serif',
      }}
    >
      {/* 1. CDI INSPERA TOP HEADER (56px) */}
      <header
        className={`h-[56px] shrink-0 px-4 flex items-center justify-between gap-3 border-b transition-colors ${
          examFlashWarning ? 'animate-pulse' : ''
        }`}
        style={{
          backgroundColor: examWarmHeader ? theme.hdrWarnBg : theme.hdrBg,
          borderColor: contrast === 'black-on-white' ? '#C1C1C1' : theme.border,
        }}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <svg
            viewBox="0 0 777.8 228.6"
            className="h-[24px] w-auto shrink-0"
            aria-label="IELTS"
          >
            <path
              fill="#E31837"
              d="M72.3 18.8H21.1v191h51.2V18.8zM245.5 18.8H117.1v191h128.4v-41.1h-77.2v-35.8h67.4V91.8h-67.4V59.9h77.2V18.8zM339.9 18.8h-51.2v191h114.6v-41.1h-63.4V18.8zM547.9 18.8H394.3v41.1h51.2v149.9h51.2V59.9h51.2V18.8zM756.7 75.7c0-36.7-30.3-59.6-79.5-59.6-48.5 0-80.7 23.6-80.7 59.1 0 33.7 24.4 49.3 66.2 57.5l22.1 4.4c16.8 3.3 25.4 8.7 25.4 18.4 0 11.7-12.5 18.4-32.3 18.4-24 0-37.3-8.7-39.8-24.9h-50.2c2.5 41.8 35.1 65.5 89.2 65.5 52.8 0 85.4-23.4 85.4-61.2 0-33-22.2-49.7-67.1-58.2l-22.1-4.1c-16.1-3-24-8.2-24-17.2 0-10.3 10.6-16.8 27.6-16.8 19.7 0 30.8 7.5 33.3 21.6h46.5z"
            />
          </svg>
          <div className="leading-tight min-w-0 hidden sm:block">
            <div className="text-[11px] opacity-70">{mock.title}</div>
            <div className="text-[13px] font-bold truncate max-w-[180px]">
              {candidateName || 'Nodirbek'}
            </div>
          </div>
          <span
            className="px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wide shrink-0"
            style={{
              backgroundColor:
                phase === 'review'
                  ? '#1D4ED8'
                  : mode === 'exam'
                    ? '#E31837'
                    : '#0F766E',
              color: '#FFFFFF',
            }}
          >
            {phase === 'review'
              ? `Review · ${mode === 'exam' ? 'Exam' : 'Practice'}`
              : mode === 'exam'
                ? 'Full Exam · 60m'
                : 'Practice · 60m'}
          </span>
        </div>

        {/* Center Timer (Exam: Strict Locked Countdown | Practice: Pausable & Resettable) */}
        <div className="flex items-center gap-2 shrink-0">
          {phase === 'testing' ? (
            mode === 'exam' ? (
              <div className="flex items-center gap-2.5 text-[14px] font-semibold">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span className="font-mono tabular-nums" style={{ color: secondsLeft <= 300 ? '#E31837' : theme.fg }}>
                  {secondsLeft < 60
                    ? `${secondsLeft} seconds left`
                    : `${minsRemainingCeil} minutes left`}
                </span>
                <span className="hidden md:inline text-[12px] font-mono tabular-nums opacity-70">
                  ({formatClock(secondsLeft)})
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span
                  className="font-mono tabular-nums text-[15px] font-bold px-2.5 py-1 rounded border"
                  style={{
                    borderColor: secondsLeft === 0 ? '#E31837' : isPaused ? '#D97706' : theme.border,
                    color: secondsLeft === 0 ? '#E31837' : isPaused ? '#D97706' : theme.fg,
                    backgroundColor: theme.subBg,
                  }}
                >
                  {formatClock(secondsLeft)}
                </span>
                {isPaused && (
                  <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-wide text-amber-600">
                    Paused
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  className="px-2.5 py-1 rounded text-[12px] font-semibold border transition-colors"
                  style={{
                    borderColor: isPaused ? '#358E14' : theme.border,
                    backgroundColor: isPaused ? '#358E14' : theme.subBg,
                    color: isPaused ? '#FFFFFF' : theme.fg,
                  }}
                >
                  {isPaused ? 'Resume' : 'Pause'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSecondsLeft(initialTotalSecs);
                    setIsPaused(false);
                  }}
                  className="px-2.5 py-1 rounded text-[12px] font-semibold border transition-colors"
                  style={{
                    borderColor: theme.border,
                    backgroundColor: theme.subBg,
                    color: theme.fg,
                  }}
                >
                  Reset
                </button>
              </div>
            )
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-bold font-mono tabular-nums">
                {submittedStats?.score ?? 0}/{submittedStats?.total ?? 40} · Band{' '}
                {(submittedStats?.band ?? 4.0).toFixed(1)}
              </span>
              <button
                type="button"
                onClick={() => setResultsModalOpen(true)}
                className="px-2.5 py-1 rounded text-[12px] font-semibold bg-[#418FC6] text-white"
              >
                Band Report &amp; Mistakes
              </button>
            </div>
          )}
        </div>

        {/* Right: Fullscreen, Notes, Options, Exit */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            aria-label="Toggle Fullscreen"
            className="p-2 rounded border hover:opacity-80 hidden sm:inline-flex"
            style={{ borderColor: theme.border, backgroundColor: theme.subBg }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setNotesOpen((v) => !v)}
            className="px-2.5 py-1.5 rounded border text-[12px] font-semibold inline-flex items-center gap-1.5"
            style={{
              borderColor: notesOpen ? '#418FC6' : theme.border,
              backgroundColor: notesOpen ? '#418FC6' : theme.subBg,
              color: notesOpen ? '#FFFFFF' : theme.fg,
            }}
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
            <span className="hidden md:inline">Notes</span>
            {annotations.length > 0 && (
              <span className="font-mono text-[11px]">({annotations.length})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setOptionsOpen(true)}
            className="px-2.5 py-1.5 rounded border text-[12px] font-semibold inline-flex items-center gap-1.5"
            style={{ borderColor: theme.border, backgroundColor: theme.subBg }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
            <span className="hidden md:inline">Options</span>
          </button>

          <button
            type="button"
            onClick={handleRequestExit}
            className="px-2.5 py-1.5 rounded border text-[12px] font-semibold"
            style={{ borderColor: theme.border, backgroundColor: theme.subBg }}
          >
            Exit
          </button>
        </div>
      </header>

      {/* Exam Mode Fullscreen Re-entry Notice */}
      {phase === 'testing' && mode === 'exam' && !isFullscreen && (
        <div className="px-4 py-1.5 bg-[#FFFBEB] text-[#92400E] border-b border-[#FDE68A] text-xs font-semibold flex items-center justify-between gap-2 shrink-0">
          <span>
            Exam Mode runs in Fullscreen for authentic IELTS test conditions.
          </span>
          <button
            type="button"
            onClick={() => void enterFullscreen()}
            className="px-2.5 py-0.5 rounded bg-[#B45309] text-white font-semibold shrink-0 hover:bg-[#92400E]"
          >
            Enter Fullscreen
          </button>
        </div>
      )}

      {/* Practice Mode Timeout Banner */}
      {phase === 'testing' && mode === 'practice' && secondsLeft === 0 && (
        <div className="px-4 py-1.5 bg-[#FEF2F2] text-[#991B1B] border-b border-[#FECACA] text-xs font-semibold flex items-center justify-between shrink-0">
          <span>Practice timer reached 00:00. Continue reviewing, reset 60:00, or submit your mock test.</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSecondsLeft(initialTotalSecs)}
              className="px-2 py-0.5 rounded border border-[#FCA5A5] bg-white"
            >
              Reset 60:00
            </button>
            <button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              className="px-2 py-0.5 rounded bg-[#E31837] text-white"
            >
              Submit Now
            </button>
          </div>
        </div>
      )}

      {/* 2. WARM RUBRIC BANNER + PASSAGE SWITCHER */}
      <div className="px-4 pt-2.5 pb-1.5 shrink-0">
        <div
          className="px-3.5 py-2 rounded-[4px] border flex flex-wrap items-center justify-between gap-2 text-[14px]"
          style={{
            backgroundColor: theme.rubricBg,
            borderColor: theme.rubricBorder,
            color: theme.rubricFg,
          }}
        >
          <div>
            <strong className="mr-2">Part {activePassage.partNumber}</strong>
            <span>Read the text and answer questions {activePassage.questionRangeLabel}.</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[12px] opacity-80 hidden md:inline">
              Select text in either pane to Highlight or Add Note
            </span>
            <div className="flex items-center gap-1">
              {mock.passages.map((p) => {
                const isCur = p.partNumber === activePart;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => switchPart(p.partNumber)}
                    className="px-2.5 py-0.5 rounded text-[12px] font-bold border transition-colors"
                    style={{
                      backgroundColor: isCur ? '#418FC6' : theme.bg,
                      color: isCur ? '#FFFFFF' : theme.fg,
                      borderColor: isCur ? '#418FC6' : theme.rubricBorder,
                    }}
                  >
                    Passage {p.partNumber} ({partAnsweredCounts[p.partNumber]}/{p.questionIds.length})
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 3. MAIN RESIZABLE SPLIT WORKSPACE */}
      <div
        className="flex-1 min-h-0 flex flex-col lg:flex-row relative overflow-hidden"
        style={
          {
            '--cdi-left': `${splitPct}%`,
            '--cdi-right': `${100 - splitPct}%`,
          } as React.CSSProperties
        }
      >
        {/* LEFT PANE: ACTIVE PASSAGE */}
        <div
          ref={passagePaneRef}
          onMouseUp={handleTextMouseUp}
          className="overflow-y-auto px-6 py-4 leading-relaxed h-1/2 lg:h-full w-full lg:w-[var(--cdi-left)]"
          style={{
            fontSize: `${baseFontPx}px`,
            lineHeight: 1.68,
          }}
        >
          <div className="max-w-[760px] mx-auto pb-12">
            <h1 className="font-bold mb-1.5" style={{ fontSize: `${baseFontPx + 5}px` }}>
              {activePassage.title}
            </h1>
            {activePassage.subtitle && (
              <p className="italic mb-4 opacity-85" style={{ fontSize: `${baseFontPx - 1}px` }}>
                {activePassage.subtitle}
              </p>
            )}

            <div className="space-y-4">
              {activePassage.paragraphs.map((para, pIdx) => {
                const slot = para.letter ? headingSlotByLetter[para.letter] : undefined;
                const slotVal = slot ? answers[String(slot.qNum)] ?? '' : '';
                const matchedHeading =
                  slot && headingSection?.headings
                    ? headingSection.headings.find((h) => h.id === slotVal)
                    : undefined;
                const isSlotCorrect =
                  phase === 'review' && slot ? isReadingAnswerCorrect(slot.answer, slotVal) : false;

                return (
                  <div key={`${activePart}-${pIdx}`} className="space-y-2">
                    {slot && (
                      <button
                        type="button"
                        disabled={phase === 'review'}
                        data-qid-anchor={slot.qNum}
                        onDragOver={(e) => {
                          if (phase === 'testing') e.preventDefault();
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          if (phase !== 'testing') return;
                          const hId =
                            e.dataTransfer.getData('text/heading') || e.dataTransfer.getData('text/plain');
                          if (hId) {
                            setAnswer(slot.qNum, hId);
                            setSelectedHeadingId(null);
                            setActiveHeadingQid(null);
                          }
                        }}
                        onClick={() => {
                          if (phase !== 'testing') return;
                          if (selectedHeadingId) {
                            setAnswer(slot.qNum, selectedHeadingId);
                            setSelectedHeadingId(null);
                            setActiveHeadingQid(null);
                          } else if (slotVal) {
                            setAnswer(slot.qNum, '');
                            setActiveHeadingQid(slot.qNum);
                          } else {
                            setActiveHeadingQid((prev) => (prev === slot.qNum ? null : slot.qNum));
                            setActiveQid(slot.qNum);
                          }
                        }}
                        className="w-full px-3 py-2 rounded-[3px] border text-left text-[13px] font-semibold transition-colors flex items-center justify-between gap-2"
                        style={{
                          backgroundColor: matchedHeading ? theme.rowSelected : theme.cardBg,
                          borderColor:
                            phase === 'review'
                              ? isSlotCorrect
                                ? '#358E14'
                                : '#E31837'
                              : activeHeadingQid === slot.qNum || activeQid === slot.qNum
                                ? '#418FC6'
                                : theme.inputBorder,
                          borderStyle: matchedHeading || phase === 'review' ? 'solid' : 'dashed',
                          color: theme.fg,
                        }}
                      >
                        <span>
                          <strong className="mr-1.5">Q{slot.qNum}</strong>
                          {matchedHeading
                            ? `${matchedHeading.id}. ${matchedHeading.text}`
                            : 'Drop heading here or click to choose'}
                        </span>
                        {matchedHeading && phase === 'testing' && (
                          <span className="text-[11px] opacity-70 shrink-0">Click to clear</span>
                        )}
                      </button>
                    )}
                    {para.sectionHeading && (
                      <h3 className="font-bold pt-2" style={{ fontSize: `${baseFontPx + 1}px` }}>
                        {para.sectionHeading}
                      </h3>
                    )}
                    <p className="leading-[1.72]">
                      {para.letter && <strong className="mr-2">{para.letter}</strong>}
                      {renderAnnotatedText(para.text, `p-${activePart}-${pIdx}`, true)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* DRAGGABLE CENTER DIVIDER */}
        <div
          onMouseDown={() => {
            draggingSplitRef.current = true;
          }}
          role="separator"
          aria-orientation="vertical"
          title="Drag to resize panes"
          className="hidden lg:flex items-center justify-center w-[2px] cursor-col-resize relative shrink-0 select-none"
          style={{ backgroundColor: contrast === 'black-on-white' ? 'rgba(0,0,0,0.45)' : theme.border }}
        >
          <div
            className="w-[36px] h-[36px] flex items-center justify-center border shadow-sm z-10"
            style={{
              backgroundColor: theme.bg,
              borderColor: contrast === 'black-on-white' ? '#888888' : theme.border,
              color: theme.fg,
            }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
            </svg>
          </div>
        </div>

        {/* RIGHT PANE: ACTIVE PASSAGE QUESTIONS */}
        <div
          ref={questionPaneRef}
          onMouseUp={handleTextMouseUp}
          className="overflow-y-auto px-6 py-4 h-1/2 lg:h-full w-full lg:w-[var(--cdi-right)] border-t lg:border-t-0"
          style={{
            borderColor: theme.border,
            fontSize: `${baseFontPx}px`,
          }}
        >
          <div className="max-w-[780px] mx-auto pb-20">
            {activePassage.sections.map((sec) => (
              <CdiQuestionSection
                key={sec.id}
                section={sec}
                phase={phase}
                contrast={contrast}
                theme={theme}
                baseFontPx={baseFontPx}
                answers={answers}
                activeQid={activeQid}
                correctMap={fullAnswerMap}
                explanations={mock.explanations}
                expandedReviewExps={expandedReviewExps}
                activeEvidenceQid={activeEvidenceQid}
                selectedDragLetter={selectedDragLetter}
                activeDropQid={activeDropQid}
                selectedHeadingId={selectedHeadingId}
                activeHeadingQid={activeHeadingQid}
                setActiveQid={setActiveQid}
                setAnswer={setAnswer}
                toggleMultiOption={toggleMultiOption}
                setSelectedDragLetter={setSelectedDragLetter}
                setActiveDropQid={setActiveDropQid}
                setSelectedHeadingId={setSelectedHeadingId}
                setActiveHeadingQid={setActiveHeadingQid}
                locateEvidenceInPassage={locateEvidenceInPassage}
                onToggleReviewExp={toggleReviewExp}
                renderAnnotatedText={renderAnnotatedText}
              />
            ))}
          </div>
        </div>

        {/* FLOATING PREV / NEXT SQUARE BUTTONS (crosses Part boundaries Q1..40) */}
        <div className="fixed right-4 bottom-[66px] z-20 flex items-center gap-1.5">
          <button
            type="button"
            disabled={activeIdx <= 0}
            onClick={() => stepQuestion(-1)}
            aria-label="Previous question"
            className="w-10 h-10 flex items-center justify-center rounded-[2px] text-white disabled:opacity-40 shadow"
            style={{ backgroundColor: '#4C4C4C' }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            disabled={activeIdx >= mock.questionIds.length - 1}
            onClick={() => stepQuestion(1)}
            aria-label="Next question"
            className="w-10 h-10 flex items-center justify-center rounded-[2px] text-white disabled:opacity-40 shadow"
            style={{ backgroundColor: '#000000' }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* NOTES SLIDE-OVER DRAWER */}
        {notesOpen && (
          <aside
            className="w-[300px] shrink-0 h-full border-l flex flex-col z-20"
            style={{ backgroundColor: theme.subBg, borderColor: theme.border }}
          >
            <div
              className="px-3.5 py-2.5 border-b flex items-center justify-between"
              style={{ borderColor: theme.border }}
            >
              <strong className="text-[13px]">Highlights &amp; Notes ({annotations.length})</strong>
              <button
                type="button"
                onClick={() => setNotesOpen(false)}
                className="text-xs px-2 py-0.5 rounded border"
                style={{ borderColor: theme.border }}
              >
                Close
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2.5 text-[12px]">
              {annotations.length === 0 ? (
                <p className="opacity-70 leading-relaxed">
                  Select any text in the passage or questions and choose <strong>Highlight</strong> or{' '}
                  <strong>Note</strong>.
                </p>
              ) : (
                annotations.map((ann) => (
                  <div
                    key={ann.id}
                    className="p-2.5 rounded border space-y-1.5"
                    style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  >
                    <p className="italic line-clamp-2 opacity-85">&ldquo;{ann.quote}&rdquo;</p>
                    {editingNoteId === ann.id ? (
                      <div className="space-y-1.5">
                        <textarea
                          rows={2}
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder="Write your note..."
                          className="w-full p-1.5 rounded border text-[12px]"
                          style={{ backgroundColor: theme.inputBg, color: theme.fg, borderColor: theme.inputBorder }}
                        />
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => saveAnnotationNote(ann.id)}
                            className="px-2 py-0.5 rounded bg-[#418FC6] text-white font-semibold"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingNoteId(null)}
                            className="px-2 py-0.5 rounded border"
                            style={{ borderColor: theme.border }}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        {ann.note && <p className="font-semibold text-[#B45309] dark:text-[#FBBF24]">{ann.note}</p>}
                        <div className="flex items-center gap-2 pt-0.5">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingNoteId(ann.id);
                              setNoteDraft(ann.note ?? '');
                            }}
                            className="underline opacity-80"
                          >
                            {ann.note ? 'Edit note' : 'Add note'}
                          </button>
                          <button
                            type="button"
                            onClick={() => removeAnnotation(ann.id)}
                            className="underline text-[#E31837]"
                          >
                            Remove
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}

              <div className="pt-2 border-t space-y-1" style={{ borderColor: theme.border }}>
                <label className="block font-bold">Scratchpad</label>
                <textarea
                  rows={5}
                  value={scratchpad}
                  onChange={(e) => setScratchpad(e.target.value)}
                  placeholder="Jot down keywords, paragraph summaries, or elimination notes..."
                  className="w-full p-2 rounded border text-[12px] focus:outline-none"
                  style={{ backgroundColor: theme.inputBg, color: theme.fg, borderColor: theme.inputBorder }}
                />
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* 4. AUTHENTIC 1:1 CDI 3-PART BOTTOM NAVIGATOR (#bnav, 53px) */}
      <footer
        className="h-[53px] shrink-0 border-t flex items-center justify-between pl-3 sm:pl-4"
        style={{
          backgroundColor: theme.navBg,
          borderColor: contrast === 'black-on-white' ? '#C1C1C1' : theme.border,
        }}
      >
        <div className="flex-1 min-w-0 flex items-center gap-2 sm:gap-3 overflow-x-auto pr-3">
          {mock.passages.map((p) => {
            const isPartActive = p.partNumber === activePart;
            const partAnsCount = partAnsweredCounts[p.partNumber];

            if (!isPartActive) {
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => switchPart(p.partNumber)}
                  className="px-3 py-1.5 rounded-[3px] border text-left shrink-0 flex items-center gap-2 hover:opacity-85 transition-opacity"
                  style={{
                    borderColor: theme.border,
                    backgroundColor: theme.subBg,
                    color: theme.fg,
                  }}
                >
                  <span className="text-[13px] font-bold whitespace-nowrap">
                    Part {p.partNumber}
                  </span>
                  <span className="text-[11px] font-mono opacity-75 whitespace-nowrap">
                    {partAnsCount} of {p.questionIds.length}
                  </span>
                </button>
              );
            }

            return (
              <div key={p.id} className="flex items-center gap-1 shrink-0">
                <span className="text-[13px] font-bold mr-1.5 whitespace-nowrap">
                  Part {p.partNumber}
                </span>
                {p.questionIds.map((qid) => {
                  const isAnswered = (answers[String(qid)] ?? '').trim().length > 0;
                  const isActive = activeQid === qid;
                  const isVisited = visitedIds.has(qid);
                  const isSkipped = !isAnswered && isVisited && !isActive;

                  let barColor = '#D7D7D7';
                  let textColor = theme.fg;
                  if (phase === 'review') {
                    const entry = fullAnswerMap[qid];
                    const ok = entry
                      ? isReadingAnswerCorrect(entry.answer, answers[String(qid)] ?? '', entry.alt)
                      : false;
                    barColor = ok ? '#358E14' : '#E31837';
                    if (!ok) textColor = '#E31837';
                  } else {
                    if (isAnswered) barColor = '#358E14';
                    else if (isSkipped) {
                      barColor = '#E31837';
                      textColor = '#E31837';
                    }
                  }

                  return (
                    <button
                      key={qid}
                      type="button"
                      onClick={() => jumpToQuestion(qid)}
                      className="w-[32px] h-[38px] flex flex-col items-center justify-between pt-[3px] pb-1 rounded-[2px] shrink-0 transition-colors"
                      style={{
                        border: isActive ? '2px solid #418FC6' : '1px solid transparent',
                        color: textColor,
                      }}
                    >
                      <span className="w-[22px] h-[3px] rounded-[1px]" style={{ backgroundColor: barColor }} />
                      <span
                        className={`text-[13px] leading-none font-mono ${
                          isActive || isSkipped ? 'font-bold' : 'font-medium'
                        }`}
                      >
                        {qid}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Submit Tick Button */}
        {phase === 'testing' ? (
          <button
            type="button"
            onClick={() => setConfirmSubmitOpen(true)}
            title="Submit full reading mock"
            aria-label="Submit full reading mock"
            className="w-[77px] h-[53px] shrink-0 flex items-center justify-center border-l hover:opacity-85 transition-opacity"
            style={{
              borderColor: contrast === 'black-on-white' ? '#C1C1C1' : theme.border,
              backgroundColor: theme.subBg,
            }}
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setResultsModalOpen(true)}
            className="px-4 h-[53px] shrink-0 bg-[#1D4ED8] text-white text-[12px] font-bold"
          >
            Band Report
          </button>
        )}
      </footer>

      {/* SELECTION POPOVER (Highlight / Note / Clear) */}
      {selectionPopover && (
        <div
          data-cdi-popover="true"
          style={{
            left: `${selectionPopover.x}px`,
            top: `${selectionPopover.y}px`,
            transform: 'translateX(-50%)',
          }}
          className="fixed z-50 flex items-center gap-1 p-1 rounded shadow-lg border bg-[#222222] border-[#444444] text-white text-[12px]"
        >
          {selectionPopover.existingId ? (
            <>
              <button
                type="button"
                onClick={() => {
                  const ann = annotations.find((a) => a.id === selectionPopover.existingId);
                  if (ann) {
                    setNotesOpen(true);
                    setEditingNoteId(ann.id);
                    setNoteDraft(ann.note ?? '');
                  }
                  setSelectionPopover(null);
                }}
                className="px-2.5 py-1 rounded bg-[#418FC6] font-semibold"
              >
                Note
              </button>
              <button
                type="button"
                onClick={() => removeAnnotation(selectionPopover.existingId!)}
                className="px-2.5 py-1 rounded bg-[#E31837] font-semibold"
              >
                Clear
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => applyHighlightAction(false)}
                className="px-2.5 py-1 rounded font-semibold"
                style={{ backgroundColor: '#7D4A5A' }}
              >
                Highlight
              </button>
              <button
                type="button"
                onClick={() => applyHighlightAction(true)}
                className="px-2.5 py-1 rounded bg-[#B45309] font-semibold"
              >
                Note
              </button>
            </>
          )}
        </div>
      )}

      {/* OPTIONS MODAL */}
      {optionsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setOptionsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-md border shadow-2xl p-5 space-y-5"
            style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.fg }}
          >
            <div className="flex items-center justify-between border-b pb-2.5" style={{ borderColor: theme.border }}>
              <h2 className="text-base font-bold">Options</h2>
              <button
                type="button"
                onClick={() => setOptionsOpen(false)}
                className="px-2 py-0.5 text-xs rounded border"
                style={{ borderColor: theme.border }}
              >
                Close
              </button>
            </div>

            {phase === 'testing' && (
              <button
                type="button"
                onClick={() => {
                  setOptionsOpen(false);
                  setConfirmSubmitOpen(true);
                }}
                className="w-full py-2.5 rounded bg-[#E31837] text-white text-sm font-bold"
              >
                Go to submission page
              </button>
            )}

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wide opacity-75">Contrast</p>
              <div className="grid grid-cols-1 gap-1.5">
                {(
                  [
                    { id: 'black-on-white', label: 'Black on white' },
                    { id: 'white-on-black', label: 'White on black' },
                    { id: 'yellow-on-black', label: 'Yellow on black' },
                  ] as const
                ).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setContrast(c.id)}
                    className="px-3 py-2 rounded border text-left text-sm flex items-center justify-between"
                    style={{
                      borderColor: contrast === c.id ? '#418FC6' : theme.border,
                      backgroundColor: contrast === c.id ? theme.rowSelected : theme.subBg,
                    }}
                  >
                    <span>{c.label}</span>
                    {contrast === c.id && <span className="text-xs font-bold">Active</span>}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wide opacity-75">Text size</p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'regular', label: 'Regular' },
                    { id: 'large', label: 'Large' },
                    { id: 'xlarge', label: 'Extra large' },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setTextSize(s.id)}
                    className="py-2 rounded border text-xs font-semibold"
                    style={{
                      borderColor: textSize === s.id ? '#418FC6' : theme.border,
                      backgroundColor: textSize === s.id ? theme.rowSelected : theme.subBg,
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRM SUBMISSION MODAL */}
      {confirmSubmitOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div
            className="w-full max-w-md rounded-md border shadow-2xl p-6 space-y-4"
            style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.fg }}
          >
            <h2 className="text-lg font-bold">Submit Full Reading Mock?</h2>
            <p className="text-sm leading-relaxed opacity-90">
              You have answered{' '}
              <strong className="font-mono">
                {totalAnsweredCount} / {mock.questionIds.length}
              </strong>{' '}
              questions in <strong>{mock.title}</strong>.
            </p>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              {mock.passages.map((p) => (
                <div
                  key={p.id}
                  className="p-2 rounded border"
                  style={{ borderColor: theme.border, backgroundColor: theme.subBg }}
                >
                  <div className="opacity-70 font-semibold">Part {p.partNumber}</div>
                  <div className="font-mono font-bold text-sm mt-0.5">
                    {partAnsweredCounts[p.partNumber]}/{p.questionIds.length}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="px-4 py-2 rounded border text-sm font-semibold"
                style={{ borderColor: theme.border, backgroundColor: theme.subBg }}
              >
                Return to Test
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void gradeAndSubmit(false)}
                className="px-4 py-2 rounded bg-[#358E14] text-white text-sm font-bold disabled:opacity-60"
              >
                {submitting ? 'Submitting...' : 'Submit & Calculate Band'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRM EXIT MODAL */}
      {confirmExitOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div
            className="w-full max-w-md rounded-md border shadow-2xl p-6 space-y-4"
            style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.fg }}
          >
            <h2 className="text-lg font-bold">Leave Mock Test Without Submitting?</h2>
            <p className="text-sm opacity-90">
              Your current answers in <strong>{mock.title}</strong> will not be saved if you exit now.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmExitOpen(false)}
                className="px-4 py-2 rounded border text-sm font-semibold"
                style={{ borderColor: theme.border, backgroundColor: theme.subBg }}
              >
                Stay in Test
              </button>
              <button
                type="button"
                onClick={handleExitNow}
                className="px-4 py-2 rounded bg-[#E31837] text-white text-sm font-bold"
              >
                Exit Mock
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BAND SCORE REPORT & BILINGUAL MISTAKE EXPLANATIONS MODAL */}
      {phase === 'review' && resultsModalOpen && submittedStats && (
        <div
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-3 sm:p-6"
          onClick={() => setResultsModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] flex flex-col rounded-md border shadow-2xl overflow-hidden bg-white text-slate-900 border-slate-300"
          >
            {/* Header with Official Band Score & Per-Part Breakdown */}
            <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Official IELTS Academic Band Report · {mode === 'exam' ? 'Exam Mode' : 'Practice Mode'}
                  </p>
                  <h2 className="text-lg font-bold text-slate-900">{mock.title}</h2>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="px-3 py-1.5 rounded bg-white border border-slate-200 text-center">
                    <div className="text-[10px] uppercase text-slate-500 font-bold">Total Score</div>
                    <div className="text-base font-bold font-mono tabular-nums">
                      {submittedStats.score}/{submittedStats.total}
                    </div>
                  </div>
                  <div className="px-4 py-1.5 rounded bg-violet-600 text-white text-center shadow-sm">
                    <div className="text-[10px] uppercase text-violet-100 font-bold">Band Score</div>
                    <div className="text-xl font-bold font-mono tabular-nums leading-tight">
                      {submittedStats.band.toFixed(1)}
                    </div>
                  </div>
                  <div className="px-3 py-1.5 rounded bg-white border border-slate-200 text-center hidden sm:block">
                    <div className="text-[10px] uppercase text-slate-500 font-bold">Time</div>
                    <div className="text-base font-bold font-mono tabular-nums">
                      {formatClock(submittedStats.durationSecs)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {mock.passages.map((p) => {
                  const pScore =
                    p.partNumber === 1
                      ? submittedStats.p1Score
                      : p.partNumber === 2
                        ? submittedStats.p2Score
                        : submittedStats.p3Score;
                  const pTotal = p.questionIds.length;
                  return (
                    <div
                      key={p.id}
                      className="px-3 py-2 rounded bg-white border border-slate-200 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-slate-500">Part {p.partNumber}</div>
                        <div className="text-xs font-medium text-slate-800 truncate">{p.title}</div>
                      </div>
                      <span className="font-mono font-bold text-sm text-slate-900 shrink-0">
                        {pScore}/{pTotal}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Filter Bar */}
            <div className="px-5 py-2.5 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1">
                  {(
                    [
                      { id: 'mistakes', label: `Mistakes (${submittedStats.wrongIds.length})` },
                      { id: 'all', label: `All 40` },
                      {
                        id: 'skipped',
                        label: `Skipped (${
                          mock.questionIds.filter((q) => !(answers[String(q)] ?? '').trim()).length
                        })`,
                      },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setResultsFilter(tab.id)}
                      className={`px-2.5 py-1 rounded text-xs font-semibold border transition-colors ${
                        resultsFilter === tab.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <span className="text-slate-300 hidden sm:inline">|</span>

                <div className="flex items-center gap-1">
                  {(['all', 1, 2, 3] as const).map((pf) => (
                    <button
                      key={String(pf)}
                      type="button"
                      onClick={() => setResultsPartFilter(pf)}
                      className={`px-2.5 py-1 rounded text-xs font-semibold border transition-colors ${
                        resultsPartFilter === pf
                          ? 'bg-violet-600 text-white border-violet-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {pf === 'all' ? 'All Parts' : `Part ${pf}`}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setResultsModalOpen(false)}
                className="px-3 py-1.5 rounded text-xs font-semibold bg-[#418FC6] text-white"
              >
                Inspect in Split View
              </button>
            </div>

            {/* Question Explanations List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-slate-50">
              {(() => {
                const filteredQids = mock.questionIds.filter((qid) => {
                  if (resultsPartFilter !== 'all' && partOfQid[qid] !== resultsPartFilter) {
                    return false;
                  }
                  const userVal = (answers[String(qid)] ?? '').trim();
                  const entry = fullAnswerMap[qid];
                  const isOk = entry ? isReadingAnswerCorrect(entry.answer, userVal, entry.alt) : false;
                  if (resultsFilter === 'mistakes') return !isOk;
                  if (resultsFilter === 'skipped') return !userVal;
                  return true;
                });

                if (filteredQids.length === 0) {
                  return (
                    <div className="bg-white border border-slate-200 rounded p-8 text-center text-sm text-slate-600">
                      {resultsFilter === 'mistakes'
                        ? 'Zero mistakes in this selection! Every question answered correctly.'
                        : 'No questions match this filter.'}
                    </div>
                  );
                }

                return filteredQids.map((qid) => {
                  const partNum = partOfQid[qid] ?? 1;
                  const userRaw = (answers[String(qid)] ?? '').trim();
                  const entry = fullAnswerMap[qid];
                  const isOk = entry ? isReadingAnswerCorrect(entry.answer, userRaw, entry.alt) : false;
                  const exp = mock.explanations[qid];

                  return (
                    <div
                      key={qid}
                      className="bg-white border rounded p-4 space-y-2.5 shadow-sm"
                      style={{ borderColor: isOk ? '#BBF7D0' : '#FECACA' }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2.5 text-sm">
                          <span
                            className="px-2 py-0.5 rounded text-xs font-bold text-white"
                            style={{ backgroundColor: isOk ? '#358E14' : '#E31837' }}
                          >
                            P{partNum} · Q{qid} · {isOk ? 'Correct' : userRaw ? 'Incorrect' : 'Skipped'}
                          </span>
                          <span>
                            Your answer: <strong className="font-mono">{userRaw || '—'}</strong>
                          </span>
                          {!isOk && (
                            <span className="text-emerald-700">
                              Correct answer:{' '}
                              <strong className="font-mono">{exp?.correctAnswerDisplay ?? entry?.display}</strong>
                            </span>
                          )}
                        </div>
                        {exp && exp.highlights.length > 0 && (
                          <button
                            type="button"
                            onClick={() => locateEvidenceInPassage(qid)}
                            className="px-2.5 py-1 rounded text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200"
                          >
                            Locate Evidence in Passage {partNum}
                          </button>
                        )}
                      </div>

                      {exp && (
                        <div className="text-[13px] text-slate-700 space-y-2 leading-relaxed pt-1 border-t border-slate-100">
                          <p>
                            <strong className="text-slate-900">Why (EN): </strong>
                            {exp.en}
                          </p>
                          <p>
                            <strong className="text-slate-900">Tushuntirish (UZ): </strong>
                            {exp.uz}
                          </p>
                          {exp.paraphraseMap.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {exp.paraphraseMap.map((pm, i) => (
                                <span
                                  key={i}
                                  className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-xs"
                                >
                                  <strong>{pm.q}</strong> &harr; <em>{pm.p}</em>
                                  {pm.uz ? ` (${pm.uz})` : ''}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                });
              })()}
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {onStartFresh && (
                  <>
                    <button
                      type="button"
                      onClick={() => onStartFresh('practice')}
                      className="px-3 py-1.5 rounded border border-slate-300 text-xs font-semibold hover:bg-slate-50"
                    >
                      Retry Practice Mode
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        document.documentElement.requestFullscreen?.().catch(() => {});
                        onStartFresh('exam');
                      }}
                      className="px-3 py-1.5 rounded border border-slate-300 text-xs font-semibold hover:bg-slate-50"
                    >
                      Retry Exam Mode
                    </button>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={handleExitNow}
                className="px-4 py-1.5 rounded bg-slate-900 text-white text-xs font-semibold"
              >
                Back to Reading Library
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
