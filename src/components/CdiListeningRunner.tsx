import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ListeningMockTest,
  ListeningSection,
  TextGapPart,
  calcListeningBandScaled,
  getListeningCorrectMap,
  gradeListeningMock,
  isListeningAnswerCorrect,
} from '../data/listeningMocks';
import { ListeningMockAttempt, ReadingMode } from '../types/ielts';
import { resolveAssetUrl } from '../lib/standaloneDb';
import {
  CONTRAST_THEMES,
  ContrastMode,
  TextSizeMode,
  formatClock,
} from './CdiQuestionSection';

interface CdiListeningRunnerProps {
  mock: ListeningMockTest;
  mode: ReadingMode;
  candidateName: string;
  initialAttempt?: ListeningMockAttempt;
  onSaveAttempt: (payload: {
    mockId: string;
    mockTitle: string;
    mode: ReadingMode;
    score: number;
    total: number;
    p1Score: number;
    p2Score: number;
    p3Score: number;
    p4Score: number;
    band: number;
    durationSecs: number;
    answers: Record<string, string>;
    wrongIds: string[];
  }) => Promise<ListeningMockAttempt | null>;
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

interface Segment {
  text: string;
  start: number;
  end: number;
  annotation?: UserAnnotation;
}

function buildSegments(text: string, annotations: UserAnnotation[]): Segment[] {
  if (!annotations.length) return [{ text, start: 0, end: text.length }];
  const sorted = [...annotations].sort((a, b) => a.start - b.start);
  const segs: Segment[] = [];
  let cursor = 0;

  for (const ann of sorted) {
    const start = Math.max(cursor, Math.min(ann.start, text.length));
    const end = Math.max(start, Math.min(ann.end, text.length));
    if (start > cursor) {
      segs.push({ text: text.slice(cursor, start), start: cursor, end: start });
    }
    if (end > start) {
      segs.push({ text: text.slice(start, end), start, end, annotation: ann });
      cursor = end;
    }
  }
  if (cursor < text.length) {
    segs.push({ text: text.slice(cursor), start: cursor, end: text.length });
  }
  return segs;
}

function getSelectionRangeInTarget(
  targetEl: HTMLElement,
  range: Range
): { start: number; end: number; quote: string } | null {
  try {
    const preStart = document.createRange();
    preStart.selectNodeContents(targetEl);
    preStart.setEnd(range.startContainer, range.startOffset);
    const start = preStart.toString().length;

    const preEnd = document.createRange();
    preEnd.selectNodeContents(targetEl);
    preEnd.setEnd(range.endContainer, range.endOffset);
    const end = preEnd.toString().length;

    if (end <= start) return null;
    const quote = range.toString().trim();
    if (!quote) return null;
    return { start, end, quote };
  } catch {
    return null;
  }
}

export function CdiListeningRunner({
  mock,
  mode,
  candidateName,
  initialAttempt,
  onSaveAttempt,
  onClose,
  onStartFresh,
}: CdiListeningRunnerProps) {
  const isInitialReview = Boolean(initialAttempt);
  const initialTotalSecs = mock.durationMins * 60; // 30:00 (1800s)

  const [activePart, setActivePart] = useState<1 | 2 | 3 | 4>(1);
  const [answers, setAnswers] = useState<Record<string, string>>(() => initialAttempt?.answers ?? {});
  const [activeQid, setActiveQid] = useState<number>(1);

  const [secondsLeft, setSecondsLeft] = useState<number>(initialTotalSecs);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [phase, setPhase] = useState<'testing' | 'review'>(isInitialReview ? 'review' : 'testing');
  const [submitting, setSubmitting] = useState<boolean>(false);

  // Audio player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(true);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState<boolean>(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState<number>(0);
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const [audioEnded, setAudioEnded] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [volume, setVolume] = useState<number>(0.9);
  const [audioReloadNonce, setAudioReloadNonce] = useState<number>(0);

  // Inspera / CDI UI options & panels
  const [contrast, setContrast] = useState<ContrastMode>('black-on-white');
  const [textSize, setTextSize] = useState<TextSizeMode>('regular');
  const [optionsOpen, setOptionsOpen] = useState<boolean>(false);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState<boolean>(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() =>
    typeof document !== 'undefined' ? Boolean(document.fullscreenElement) : false
  );

  // Zoomable Map/Diagram modal
  const [zoomedImage, setZoomedImage] = useState<{ url: string; alt: string } | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [imageReloadNonce, setImageReloadNonce] = useState<number>(0);

  // Highlights & Notes
  const [annotations, setAnnotations] = useState<UserAnnotation[]>([]);
  const [scratchpad, setScratchpad] = useState<string>('');
  const [selectionPopover, setSelectionPopover] = useState<SelectionPopoverState | null>(null);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState<string>('');

  // Drag & Drop click-to-place state
  const [selectedDragOption, setSelectedDragOption] = useState<{
    sectionId: string;
    letter: string;
  } | null>(null);

  // Script & Review State
  const [scriptOpen, setScriptOpen] = useState<boolean>(isInitialReview);
  const [scriptPart, setScriptPart] = useState<1 | 2 | 3 | 4>(1);
  const [activeScriptQid, setActiveScriptQid] = useState<number | null>(null);
  const [resultsModalOpen, setResultsModalOpen] = useState<boolean>(false);
  const [resultsFilter, setResultsFilter] = useState<'mistakes' | 'all' | 'skipped'>('mistakes');
  const [resultsPartFilter, setResultsPartFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [expandedExps, setExpandedExps] = useState<Set<number>>(() => new Set());

  const [submittedStats, setSubmittedStats] = useState<{
    score: number;
    total: number;
    band: number;
    p1Score: number;
    p2Score: number;
    p3Score: number;
    p4Score: number;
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
          p4Score: initialAttempt.p4Score,
          durationSecs: initialAttempt.durationSecs,
          wrongIds: initialAttempt.wrongIds,
        }
      : null
  );

  const mainPaneRef = useRef<HTMLDivElement | null>(null);
  const scriptPaneRef = useRef<HTMLDivElement | null>(null);
  const autoSubmittedRef = useRef<boolean>(false);
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const secondsLeftRef = useRef(secondsLeft);
  secondsLeftRef.current = secondsLeft;

  const theme = CONTRAST_THEMES[contrast];
  const baseFontPx = textSize === 'xlarge' ? 21 : textSize === 'large' ? 18 : 15;
  const answerKeyMap = useMemo(() => getListeningCorrectMap(mock), [mock]);

  const currentPartObj = useMemo(
    () => mock.parts.find((p) => p.partNumber === activePart) ?? mock.parts[0],
    [mock.parts, activePart]
  );

  const activeScriptPartObj = useMemo(
    () => mock.script.find((s) => s.partNumber === scriptPart) ?? mock.script[0],
    [mock.script, scriptPart]
  );

  const annotationsByKey = useMemo(() => {
    const map = new Map<string, UserAnnotation[]>();
    for (const ann of annotations) {
      const arr = map.get(ann.targetKey) ?? [];
      arr.push(ann);
      map.set(ann.targetKey, arr);
    }
    return map;
  }, [annotations]);

  const partOfQid = useMemo(() => {
    const map: Record<number, 1 | 2 | 3 | 4> = {};
    for (const part of mock.parts) {
      for (const q of part.questionIds) {
        map[q] = part.partNumber;
      }
    }
    return map;
  }, [mock.parts]);

  const isQuestionAnswered = useCallback(
    (qNum: number): boolean => {
      const multi = mock.multiGroups.find((g) => g.qNums.includes(qNum));
      if (multi) {
        const raw = multi.qNums.map((q) => answers[String(q)] ?? '').find((v) => v.trim()) ?? '';
        const count = raw.split(',').filter(Boolean).length;
        const idx = multi.qNums.indexOf(qNum);
        return idx < count;
      }
      return (answers[String(qNum)] ?? '').trim().length > 0;
    },
    [answers, mock.multiGroups]
  );

  const totalAnsweredCount = useMemo(
    () => mock.questionIds.filter((q) => isQuestionAnswered(q)).length,
    [mock.questionIds, isQuestionAnswered]
  );

  const partAnsweredCounts = useMemo(() => {
    const counts: Record<1 | 2 | 3 | 4, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };
    for (const q of mock.questionIds) {
      if (isQuestionAnswered(q)) counts[partOfQid[q]] += 1;
    }
    return counts;
  }, [mock.questionIds, isQuestionAnswered, partOfQid]);

  // Exam Mode auto-fullscreen on mount
  useEffect(() => {
    if (mode === 'exam' && phase === 'testing' && !document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    }
  }, [mode, phase]);

  // Review initial attempt focus
  useEffect(() => {
    if (initialAttempt) {
      const wrongNums = initialAttempt.wrongIds.map(Number).filter(Number.isFinite);
      const wrongSet = new Set(wrongNums);
      setExpandedExps(wrongSet);
      const firstWrong = mock.questionIds.find((q) => wrongSet.has(q));
      if (firstWrong) {
        const pNum = partOfQid[firstWrong] ?? 1;
        setActivePart(pNum);
        setScriptPart(pNum);
        setActiveQid(firstWrong);
        setActiveScriptQid(firstWrong);
      }
      setResultsFilter(wrongSet.size > 0 ? 'mistakes' : 'all');
    }
  }, [initialAttempt, mock.questionIds, partOfQid]);

  // Track Fullscreen changes
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // Audio Playback Sync & Exam Autoplay
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
    audio.playbackRate = mode === 'exam' && phase === 'testing' ? 1 : playbackRate;
  }, [volume, playbackRate, mode, phase]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    setAudioError(null);
    setIsBuffering(true);
    setAudioEnded(false);

    const onLoadedMeta = () => {
      setAudioDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
      setIsBuffering(false);
    };
    const onCanPlay = () => setIsBuffering(false);
    const onWaiting = () => setIsBuffering(true);
    const onPlaying = () => {
      setIsPlaying(true);
      setIsBuffering(false);
      setAutoplayBlocked(false);
      setAudioError(null);
    };
    const onPause = () => setIsPlaying(false);
    const onTimeUpdate = () => setAudioCurrentTime(audio.currentTime || 0);
    const onEnded = () => {
      setIsPlaying(false);
      setAudioEnded(true);
    };
    const onError = () => {
      setIsBuffering(false);
      setIsPlaying(false);
      setAudioError('Unable to load or decode the audio stream. Check your connection and click Reload Audio.');
    };

    audio.addEventListener('loadedmetadata', onLoadedMeta);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    if (mode === 'exam' && phase === 'testing' && !isInitialReview) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setAutoplayBlocked(true);
        });
      }
    }

    return () => {
      audio.removeEventListener('loadedmetadata', onLoadedMeta);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, [mock.audioUrl, audioReloadNonce, mode, phase, isInitialReview]);

  const audioLocked = phase === 'testing' && mode === 'exam';

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audioLocked && !autoplayBlocked && isPlaying) return;
    if (audio.paused) {
      audio.play().catch(() => setAutoplayBlocked(true));
    } else if (!audioLocked) {
      audio.pause();
    }
  };

  const seekAudio = (nextTime: number) => {
    const audio = audioRef.current;
    if (!audio || audioLocked) return;
    const clamped = Math.max(0, Math.min(nextTime, audio.duration || nextTime));
    audio.currentTime = clamped;
    setAudioCurrentTime(clamped);
  };

  const reloadAudioStream = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.load();
    }
    setAudioReloadNonce((n) => n + 1);
  };

  const gradeAndSubmit = useCallback(
    async (forcedByTimeout = false) => {
      if (phase === 'review' || submitting) return;
      setSubmitting(true);
      setConfirmSubmitOpen(false);

      const audio = audioRef.current;
      if (audio && !audio.paused) {
        audio.pause();
      }

      const currentAnswers = answersRef.current;
      const graded = gradeListeningMock(mock, currentAnswers);
      const durationSecs = forcedByTimeout
        ? initialTotalSecs
        : Math.max(1, initialTotalSecs - secondsLeftRef.current);

      setSubmittedStats({
        score: graded.score,
        total: graded.total,
        band: graded.band,
        p1Score: graded.p1Score,
        p2Score: graded.p2Score,
        p3Score: graded.p3Score,
        p4Score: graded.p4Score,
        durationSecs,
        wrongIds: graded.wrongIds,
      });
      setPhase('review');
      setIsPaused(false);
      setScriptOpen(true);

      const wrongNums = graded.wrongIds.map(Number).filter(Number.isFinite);
      setExpandedExps(new Set(wrongNums));
      setResultsFilter(wrongNums.length > 0 ? 'mistakes' : 'all');
      setResultsPartFilter('all');

      if (wrongNums.length > 0) {
        const firstWrong = wrongNums[0];
        const pNum = partOfQid[firstWrong] ?? 1;
        setActivePart(pNum);
        setScriptPart(pNum);
        setActiveQid(firstWrong);
        setActiveScriptQid(firstWrong);
      } else {
        setActiveScriptQid(1);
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
        p1Score: graded.p1Score,
        p2Score: graded.p2Score,
        p3Score: graded.p3Score,
        p4Score: graded.p4Score,
        band: graded.band,
        durationSecs,
        answers: currentAnswers,
        wrongIds: graded.wrongIds,
      });

      setSubmitting(false);
    },
    [phase, submitting, mock, initialTotalSecs, onSaveAttempt, mode, partOfQid]
  );

  // Countdown Timer Effect
  useEffect(() => {
    if (phase !== 'testing') return;
    if (mode === 'practice' && isPaused) return;

    const id = window.setInterval(() => {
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

    return () => window.clearInterval(id);
  }, [phase, mode, isPaused, gradeAndSubmit]);

  const enterFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // ignore sandbox errors
    }
  };

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // ignore
    }
  };

  const handleRequestExit = () => {
    if (phase === 'review') {
      handleExitNow();
      return;
    }
    setConfirmExitOpen(true);
  };

  const handleExitNow = () => {
    const audio = audioRef.current;
    if (audio && !audio.paused) audio.pause();
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    onClose();
  };

  // Answer Mutation Helpers
  const setSingleAnswer = (qNum: number, value: string) => {
    if (phase !== 'testing') return;
    setAnswers((prev) => ({ ...prev, [String(qNum)]: value }));
    setActiveQid(qNum);
  };

  const toggleMultiOption = (qNums: number[], maxSelect: number, letter: string) => {
    if (phase !== 'testing') return;
    setAnswers((prev) => {
      const raw = qNums.map((q) => prev[String(q)] ?? '').find((v) => v.trim()) ?? '';
      const current = new Set(raw.split(',').map((s) => s.trim()).filter(Boolean));
      if (current.has(letter)) {
        current.delete(letter);
      } else {
        if (current.size >= maxSelect) {
          const arr = Array.from(current);
          arr.shift();
          current.clear();
          arr.forEach((x) => current.add(x));
        }
        current.add(letter);
      }
      const nextVal = Array.from(current).sort().join(',');
      const next = { ...prev };
      for (const q of qNums) {
        next[String(q)] = nextVal;
      }
      return next;
    });
    setActiveQid(qNums[0]);
  };

  const scrollToQuestion = (qNum: number) => {
    const pNum = partOfQid[qNum] ?? 1;
    setActiveQid(qNum);
    if (pNum !== activePart) {
      setActivePart(pNum);
      window.setTimeout(() => {
        const el = document.getElementById(`listen-q-${qNum}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      const el = document.getElementById(`listen-q-${qNum}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const locateInScript = (qNum: number) => {
    const pNum = partOfQid[qNum] ?? 1;
    setScriptOpen(true);
    setScriptPart(pNum);
    setActiveScriptQid(qNum);
    setResultsModalOpen(false);

    window.setTimeout(() => {
      const el =
        document.getElementById(`script-q-${qNum}`) ??
        document.getElementById(`script-part-${pNum}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 90);
  };

  // Text Highlighting Handlers
  const handlePaneMouseUp = () => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
      return;
    }
    const range = sel.getRangeAt(0);
    const quote = sel.toString().trim();
    if (!quote || quote.length < 2) return;

    let node: Node | null = range.commonAncestorContainer;
    if (node.nodeType === Node.TEXT_NODE) node = node.parentNode;
    if (!(node instanceof HTMLElement)) return;

    const targetEl = node.closest('[data-hl-key]') as HTMLElement | null;
    if (!targetEl) return;

    const targetKey = targetEl.getAttribute('data-hl-key');
    if (!targetKey) return;

    const offsets = getSelectionRangeInTarget(targetEl, range);
    if (!offsets) return;

    const rect = range.getBoundingClientRect();
    setSelectionPopover({
      targetKey,
      start: offsets.start,
      end: offsets.end,
      quote: offsets.quote,
      x: Math.min(window.innerWidth - 200, Math.max(16, rect.left + rect.width / 2 - 80)),
      y: Math.max(64, rect.top - 46),
    });
  };

  const applyHighlightAction = (withNote: boolean) => {
    if (!selectionPopover) return;
    if (selectionPopover.existingId) {
      const id = selectionPopover.existingId;
      if (withNote) {
        const ann = annotations.find((a) => a.id === id);
        setEditingNoteId(id);
        setNoteDraft(ann?.note ?? '');
        setNotesOpen(true);
      }
      setSelectionPopover(null);
      return;
    }

    const newAnn: UserAnnotation = {
      id: `lhl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      targetKey: selectionPopover.targetKey,
      start: selectionPopover.start,
      end: selectionPopover.end,
      quote: selectionPopover.quote,
      ...(withNote ? { note: '' } : {}),
    };
    setAnnotations((prev) => [...prev, newAnn]);
    window.getSelection()?.removeAllRanges();
    setSelectionPopover(null);

    if (withNote) {
      setEditingNoteId(newAnn.id);
      setNoteDraft('');
      setNotesOpen(true);
    }
  };

  const renderHighlightable = (targetKey: string, text: string) => {
    const anns = annotationsByKey.get(targetKey);
    if (!anns || anns.length === 0) {
      return (
        <span data-hl-key={targetKey} className="inline">
          {text}
        </span>
      );
    }
    const segs = buildSegments(text, anns);
    return (
      <span data-hl-key={targetKey} className="inline">
        {segs.map((seg, i) =>
          seg.annotation ? (
            <mark
              key={`${seg.annotation.id}-${i}`}
              onClick={(e) => {
                e.stopPropagation();
                const rect = (e.target as HTMLElement).getBoundingClientRect();
                setSelectionPopover({
                  targetKey,
                  start: seg.annotation!.start,
                  end: seg.annotation!.end,
                  quote: seg.annotation!.quote,
                  x: Math.min(window.innerWidth - 200, Math.max(16, rect.left)),
                  y: Math.max(64, rect.top - 46),
                  existingId: seg.annotation!.id,
                });
              }}
              title={seg.annotation.note ? `Note: ${seg.annotation.note}` : 'Click to edit or remove highlight'}
              className="rounded-sm px-0.5 cursor-pointer"
              style={{
                backgroundColor: theme.userHlBg,
                color: theme.userHlFg,
                textDecoration: seg.annotation.note ? 'underline dotted' : undefined,
              }}
            >
              {seg.text}
            </mark>
          ) : (
            <React.Fragment key={i}>{seg.text}</React.Fragment>
          )
        )}
      </span>
    );
  };

  // Render Text & Gap Parts
  const renderTextGapParts = (parts: TextGapPart[], baseKey: string) => {
    return parts.map((part, idx) => {
      if (part.type === 'break') {
        return <br key={`${baseKey}-br-${idx}`} />;
      }
      if (part.type === 'text') {
        const cls = `${part.bold ? 'font-bold ' : ''}${part.italic ? 'italic ' : ''}`;
        return (
          <span key={`${baseKey}-t-${idx}`} className={cls}>
            {renderHighlightable(`${baseKey}-t-${idx}`, part.text)}
          </span>
        );
      }

      const qNum = part.qNum;
      const val = answers[String(qNum)] ?? '';
      const isOk =
        phase === 'review' ? isListeningAnswerCorrect(mock, qNum, val, answers) : undefined;
      const correctDisplay = mock.explanations[qNum]?.correctAnswerDisplay ?? answerKeyMap[qNum];

      return (
        <span
          key={`${baseKey}-gap-${qNum}-${idx}`}
          id={`listen-q-${qNum}`}
          className="inline-flex flex-wrap items-center gap-1 mx-0.5 align-baseline"
        >
          {part.prefix && <span className="font-semibold">{part.prefix}</span>}
          <input
            type="text"
            value={val}
            disabled={phase === 'review'}
            onFocus={() => setActiveQid(qNum)}
            onChange={(e) => setSingleAnswer(qNum, e.target.value)}
            placeholder={String(qNum)}
            aria-label={`Question ${qNum}`}
            className="px-2 py-0.5 rounded-[3px] border text-center font-medium focus:outline-none transition-colors"
            style={{
              width: part.wide ? '185px' : '142px',
              fontSize: `${baseFontPx - 1}px`,
              backgroundColor: theme.inputBg,
              color: theme.fg,
              borderColor:
                phase === 'review'
                  ? isOk
                    ? '#358E14'
                    : '#E31837'
                  : activeQid === qNum
                    ? '#418FC6'
                    : theme.inputBorder,
              borderWidth: phase === 'review' || activeQid === qNum ? '2px' : '1px',
              textDecoration: phase === 'review' && !isOk && val ? 'line-through' : undefined,
            }}
          />
          {part.suffix && <span>{part.suffix}</span>}
          {phase === 'review' && (
            <span className="inline-flex items-center gap-1 ml-1">
              {isOk ? (
                <span className="px-1.5 py-0.5 rounded text-[11px] font-bold bg-[#358E14] text-white">
                  ✓
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded text-[11px] font-bold bg-[#E31837] text-white">
                  {correctDisplay}
                </span>
              )}
              <button
                type="button"
                onClick={() => locateInScript(qNum)}
                className="px-1.5 py-0.5 rounded text-[11px] font-semibold bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200"
              >
                Script
              </button>
            </span>
          )}
        </span>
      );
    });
  };

  const toggleExplanation = (qNum: number) => {
    setExpandedExps((prev) => {
      const next = new Set(prev);
      if (next.has(qNum)) next.delete(qNum);
      else next.add(qNum);
      return next;
    });
  };

  // Inline Review Explanation Block for a Section
  const renderSectionExplanations = (section: ListeningSection) => {
    if (phase !== 'review') return null;

    return (
      <div className="mt-4 pt-3 border-t space-y-2" style={{ borderColor: theme.border }}>
        <p className="text-xs font-bold uppercase tracking-wider opacity-75">
          Answer Explanations &amp; Evidence ({section.questionRangeLabel})
        </p>
        <div className="space-y-2">
          {section.questionIds.map((qNum) => {
            const userVal = answers[String(qNum)] ?? '';
            const isOk = isListeningAnswerCorrect(mock, qNum, userVal, answers);
            const exp = mock.explanations[qNum];
            const isOpen = expandedExps.has(qNum);

            return (
              <div
                key={`exp-${qNum}`}
                className="rounded border overflow-hidden"
                style={{
                  borderColor: isOk ? '#358E14' : '#E31837',
                  backgroundColor: theme.subBg,
                }}
              >
                <div className="px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="px-1.5 py-0.5 rounded font-bold text-white font-mono"
                      style={{ backgroundColor: isOk ? '#358E14' : '#E31837' }}
                    >
                      Q{qNum} {isOk ? 'Correct' : userVal ? 'Incorrect' : 'Skipped'}
                    </span>
                    <span>
                      Your answer: <strong className="font-mono">{userVal || '—'}</strong>
                    </span>
                    {!isOk && (
                      <span style={{ color: '#358E14' }}>
                        Key: <strong className="font-mono">{exp?.correctAnswerDisplay ?? answerKeyMap[qNum]}</strong>
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => locateInScript(qNum)}
                      className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 font-semibold hover:bg-amber-200"
                    >
                      Locate in Script
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleExplanation(qNum)}
                      className="px-2 py-0.5 rounded border font-semibold"
                      style={{ borderColor: theme.border, backgroundColor: theme.bg }}
                    >
                      {isOpen ? 'Hide' : 'Explain'}
                    </button>
                  </div>
                </div>
                {isOpen && exp && (
                  <div
                    className="px-3 py-2.5 border-t text-[13px] space-y-1.5 leading-relaxed"
                    style={{ borderColor: theme.border, backgroundColor: theme.bg }}
                  >
                    <p>
                      <strong>Why (EN): </strong>
                      {exp.en}
                    </p>
                    <p>
                      <strong>Tushuntirish (UZ): </strong>
                      {exp.uz}
                    </p>
                    {exp.distractorNote && (
                      <p className="text-xs opacity-85">
                        <strong>Distractor note: </strong>
                        {exp.distractorNote}
                      </p>
                    )}
                    {exp.scriptQuote && (
                      <p className="text-xs italic opacity-85">
                        &ldquo;{exp.scriptQuote}&rdquo;
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Render Individual Question Section Widget
  const renderSection = (section: ListeningSection) => {
    return (
      <div
        key={section.id}
        className="p-4 sm:p-5 rounded-[4px] border space-y-4"
        style={{
          borderColor: theme.border,
          backgroundColor: theme.cardBg,
          fontSize: `${baseFontPx}px`,
        }}
      >
        <div className="space-y-1">
          <p className="font-bold text-[15px]">
            {renderHighlightable(`${section.id}-qrange`, section.questionRangeLabel)}
          </p>
          {section.instructions.map((ins, idx) => (
            <p key={idx} className="text-[14px] leading-snug opacity-90">
              {renderHighlightable(`${section.id}-ins-${idx}`, ins)}
            </p>
          ))}
        </div>

        {section.title && (
          <h3 className="text-center font-bold text-[16px] tracking-tight pt-1">
            {renderHighlightable(`${section.id}-title`, section.title)}
          </h3>
        )}

        {/* TABLE */}
        {section.type === 'table' && section.tableRows && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[14px]" style={{ borderColor: theme.border }}>
              <tbody>
                {section.tableRows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.cells.map((cell, cIdx) => {
                      const Tag = cell.header ? 'th' : 'td';
                      return (
                        <Tag
                          key={cIdx}
                          colSpan={cell.colSpan}
                          className={`border px-3 py-2.5 align-top leading-relaxed ${
                            cell.header ? 'font-bold text-left' : ''
                          }`}
                          style={{
                            borderColor: theme.border,
                            backgroundColor: cell.header ? theme.subBg : theme.bg,
                          }}
                        >
                          {renderTextGapParts(cell.parts, `${section.id}-r${rIdx}-c${cIdx}`)}
                        </Tag>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* NOTES */}
        {section.type === 'notes' && section.notesGroups && (
          <div
            className="p-4 sm:p-5 rounded-[4px] border space-y-4"
            style={{ borderColor: theme.border, backgroundColor: theme.bg }}
          >
            {section.notesGroups.map((grp, gIdx) => (
              <div key={gIdx} className="space-y-2">
                {grp.heading && (
                  <h4 className="font-bold text-[15px] pt-1">
                    {renderHighlightable(`${section.id}-g${gIdx}-h`, grp.heading)}
                  </h4>
                )}
                <ul className="space-y-2.5">
                  {grp.items.map((item, iIdx) => (
                    <li
                      key={iIdx}
                      className="flex items-start gap-2.5 leading-relaxed"
                      style={{ paddingLeft: item.indent ? `${item.indent * 22}px` : undefined }}
                    >
                      {!item.noBullet && (
                        <span className="font-bold shrink-0 select-none opacity-80">
                          {item.numbered !== undefined ? `${item.numbered}.` : item.indent ? '–' : '•'}
                        </span>
                      )}
                      <div className="flex-1">
                        {renderTextGapParts(item.parts, `${section.id}-g${gIdx}-i${iIdx}`)}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* SENTENCE COMPLETION */}
        {section.type === 'sentence' && section.sentenceItems && (
          <div
            className="p-4 sm:p-5 rounded-[4px] border space-y-3"
            style={{ borderColor: theme.border, backgroundColor: theme.bg }}
          >
            {section.sentenceItems.map((item) => (
              <div
                key={item.qNum}
                id={`listen-q-${item.qNum}`}
                className="flex items-start gap-2.5 leading-relaxed"
              >
                <span className="font-bold font-mono shrink-0">{item.qNum}</span>
                <div className="flex-1">
                  {renderTextGapParts(item.parts, `${section.id}-sent-${item.qNum}`)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SINGLE CHOICE MCQ */}
        {section.type === 'mcq' && section.mcqItems && (
          <div className="space-y-4">
            {section.mcqItems.map((item) => {
              const selected = answers[String(item.qNum)] ?? '';
              const correctLetter = answerKeyMap[item.qNum];
              return (
                <div
                  key={item.qNum}
                  id={`listen-q-${item.qNum}`}
                  className="p-3.5 rounded border space-y-2.5"
                  style={{
                    borderColor: activeQid === item.qNum ? '#418FC6' : theme.border,
                    backgroundColor: theme.bg,
                  }}
                >
                  <p className="font-medium leading-snug">
                    <strong className="font-mono mr-2">{item.qNum}</strong>
                    {renderHighlightable(`${section.id}-mcq-${item.qNum}-p`, item.prompt)}
                  </p>
                  <div className="space-y-1.5 pl-1">
                    {item.options.map((opt) => {
                      const isSel = selected === opt.letter;
                      const isRight = phase === 'review' && correctLetter === opt.letter;
                      const isWrongChoice = phase === 'review' && isSel && !isRight;
                      return (
                        <label
                          key={opt.letter}
                          className="flex items-start gap-2.5 px-3 py-2 rounded border cursor-pointer transition-colors"
                          style={{
                            borderColor: isRight
                              ? '#358E14'
                              : isWrongChoice
                                ? '#E31837'
                                : isSel
                                  ? '#418FC6'
                                  : theme.border,
                            backgroundColor: isRight
                              ? '#ECFDF5'
                              : isWrongChoice
                                ? '#FEF2F2'
                                : isSel
                                  ? theme.rowSelected
                                  : theme.subBg,
                            color: isRight || isWrongChoice ? '#111827' : theme.fg,
                          }}
                        >
                          <input
                            type="radio"
                            name={`q-${item.qNum}`}
                            value={opt.letter}
                            disabled={phase === 'review'}
                            checked={isSel}
                            onChange={() => setSingleAnswer(item.qNum, opt.letter)}
                            className="mt-1 shrink-0"
                          />
                          <span className="leading-snug">
                            <strong className="mr-2">{opt.letter}</strong>
                            {renderHighlightable(`${section.id}-mcq-${item.qNum}-${opt.letter}`, opt.text)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* MULTI CHOICE CHECKBOX */}
        {section.type === 'mcq-multi' && section.multiItems && (
          <div className="space-y-4">
            {section.multiItems.map((group) => {
              const rawVal =
                group.qNums.map((q) => answers[String(q)] ?? '').find((v) => v.trim()) ?? '';
              const selectedSet = new Set(
                rawVal.split(',').map((s) => s.trim().toUpperCase()).filter(Boolean)
              );
              const multiDef = mock.multiGroups.find((g) => g.qNums[0] === group.qNums[0]);
              const expectedSet = new Set(
                (multiDef?.answer ?? '').split(',').map((s) => s.trim().toUpperCase()).filter(Boolean)
              );

              return (
                <div
                  key={group.qNums.join('-')}
                  id={`listen-q-${group.qNums[0]}`}
                  className="p-3.5 rounded border space-y-2.5"
                  style={{ borderColor: theme.border, backgroundColor: theme.bg }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold leading-snug">
                      {renderHighlightable(`${section.id}-multi-p`, group.prompt)}
                    </p>
                    <span className="text-xs font-mono opacity-75">
                      Selected {selectedSet.size}/{group.maxSelect}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {group.options.map((opt) => {
                      const isSel = selectedSet.has(opt.letter);
                      const isExp = expectedSet.has(opt.letter);
                      const isOkChoice = phase === 'review' && isExp;
                      const isBadChoice = phase === 'review' && isSel && !isExp;
                      return (
                        <label
                          key={opt.letter}
                          className="flex items-start gap-2.5 px-3 py-2 rounded border cursor-pointer transition-colors"
                          style={{
                            borderColor: isOkChoice
                              ? '#358E14'
                              : isBadChoice
                                ? '#E31837'
                                : isSel
                                  ? '#418FC6'
                                  : theme.border,
                            backgroundColor: isOkChoice
                              ? '#ECFDF5'
                              : isBadChoice
                                ? '#FEF2F2'
                                : isSel
                                  ? theme.rowSelected
                                  : theme.subBg,
                            color: isOkChoice || isBadChoice ? '#111827' : theme.fg,
                          }}
                        >
                          <input
                            type="checkbox"
                            disabled={phase === 'review'}
                            checked={isSel}
                            onChange={() =>
                              toggleMultiOption(group.qNums, group.maxSelect, opt.letter)
                            }
                            className="mt-1 shrink-0"
                          />
                          <span className="leading-snug flex-1">
                            <strong className="mr-2">{opt.letter}</strong>
                            {renderHighlightable(`${section.id}-multi-${opt.letter}`, opt.text)}
                          </span>
                          {phase === 'review' && isExp && (
                            <span className="text-[11px] font-bold text-[#358E14] shrink-0">
                              ✓ Key
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* MAP / DIAGRAM / MATRIX RADIO */}
        {section.type === 'map-radio' && section.mapRows && section.mapLetters && (
          <div className="space-y-4">
            {section.mapLegend && (
              <div
                className="p-3 rounded border inline-block space-y-1 text-sm"
                style={{ borderColor: theme.border, backgroundColor: theme.bg }}
              >
                {section.mapLegend.map((item) => (
                  <div key={item.letter}>
                    <strong className="mr-2">{item.letter}</strong>
                    {item.label}
                  </div>
                ))}
              </div>
            )}

            <div
              className={
                section.mapImageUrl && !section.mapStacked
                  ? 'grid grid-cols-1 xl:grid-cols-12 gap-4 items-start'
                  : 'space-y-4'
              }
            >
              {section.mapImageUrl && (
                <div
                  className={
                    section.mapStacked
                      ? 'rounded border p-3'
                      : 'xl:col-span-6 xl:sticky xl:top-2 rounded border p-3'
                  }
                  style={{ borderColor: theme.border, backgroundColor: theme.bg }}
                >
                  {failedImages[section.id] ? (
                    <div className="p-6 text-center space-y-2.5 text-sm">
                      <p className="font-semibold text-rose-600">
                        Could not load the map diagram image.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setFailedImages((prev) => ({ ...prev, [section.id]: false }));
                          setImageReloadNonce((n) => n + 1);
                        }}
                        className="px-3 py-1.5 rounded bg-[#418FC6] text-white text-xs font-semibold"
                      >
                        Reload Map Image
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <img
                        key={`${section.id}-${imageReloadNonce}`}
                        src={resolveAssetUrl(section.mapImageUrl)}
                        alt={section.mapImageAlt ?? 'IELTS Listening Map'}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [section.id]: true }))
                        }
                        onClick={() =>
                          setZoomedImage({
                            url: resolveAssetUrl(section.mapImageUrl!),
                            alt: section.mapImageAlt ?? 'IELTS Listening Map',
                          })
                        }
                        className="w-full max-h-[520px] object-contain mx-auto cursor-zoom-in rounded bg-white"
                      />
                      <p className="text-[11px] text-center opacity-70">
                        Click map to enlarge &amp; inspect labels
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div
                className={
                  section.mapImageUrl && !section.mapStacked
                    ? 'xl:col-span-6 overflow-x-auto'
                    : 'overflow-x-auto'
                }
              >
                <table className="w-full border-collapse text-[14px]">
                  <thead>
                    <tr>
                      <th
                        className="border px-3 py-2 text-left bg-[#1A73E8] text-white"
                        style={{ borderColor: '#1A73E8' }}
                      >
                        Item
                      </th>
                      {section.mapLetters.map((ltr) => (
                        <th
                          key={ltr}
                          className="border px-2 py-2 text-center w-9 bg-[#1A73E8] text-white font-bold"
                          style={{ borderColor: '#93C5FD' }}
                        >
                          {ltr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.mapRows.map((row) => {
                      const val = answers[String(row.qNum)] ?? '';
                      const keyLetter = answerKeyMap[row.qNum];
                      const isOk = phase === 'review' && val === keyLetter;
                      return (
                        <tr
                          key={row.qNum}
                          id={`listen-q-${row.qNum}`}
                          style={{
                            backgroundColor:
                              activeQid === row.qNum ? theme.rowHover : theme.bg,
                          }}
                        >
                          <td
                            className="border px-3 py-2.5 font-medium"
                            style={{ borderColor: theme.border }}
                          >
                            <strong className="font-mono mr-2">{row.qNum}</strong>
                            {renderHighlightable(`${section.id}-mr-${row.qNum}`, row.label)}
                            {phase === 'review' && (
                              <span
                                className="ml-2 px-1.5 py-0.5 rounded text-[11px] font-bold text-white"
                                style={{ backgroundColor: isOk ? '#358E14' : '#E31837' }}
                              >
                                {isOk ? '✓' : `Key: ${keyLetter}`}
                              </span>
                            )}
                          </td>
                          {section.mapLetters!.map((ltr) => {
                            const isChecked = val === ltr;
                            const cellBg =
                              phase === 'review'
                                ? ltr === keyLetter
                                  ? '#DCFCE7'
                                  : isChecked
                                    ? '#FEE2E2'
                                    : undefined
                                : isChecked
                                  ? theme.rowSelected
                                  : undefined;
                            return (
                              <td
                                key={ltr}
                                className="border text-center py-2"
                                style={{
                                  borderColor: theme.border,
                                  backgroundColor: cellBg,
                                }}
                              >
                                <input
                                  type="radio"
                                  name={`q-${row.qNum}`}
                                  value={ltr}
                                  disabled={phase === 'review'}
                                  checked={isChecked}
                                  onChange={() => setSingleAnswer(row.qNum, ltr)}
                                  aria-label={`Question ${row.qNum} option ${ltr}`}
                                  className="w-4 h-4 cursor-pointer accent-[#1A73E8]"
                                />
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* DRAG & DROP MATCHING */}
        {section.type === 'drag-drop' && section.ddRows && section.ddOptions && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div
              className="lg:col-span-7 p-3.5 rounded border space-y-2.5"
              style={{ borderColor: theme.border, backgroundColor: theme.bg }}
            >
              {section.ddTargetsTitle && (
                <p className="font-bold text-sm">{section.ddTargetsTitle}</p>
              )}
              <div className={section.ddFlowchart ? 'space-y-1.5' : 'space-y-2'}>
                {section.ddRows.map((row, rIdx) => {
                  const hasArrow = Boolean(section.ddFlowchart) && rIdx < section.ddRows!.length - 1;
                  if (row.fixedText || !row.qNum) {
                    const isInlineSentence = Boolean(row.fixedText && !row.label);
                    return (
                      <React.Fragment key={`fixed-${rIdx}`}>
                        <div
                          className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded border ${
                            section.ddFlowchart ? 'text-center justify-center' : ''
                          }`}
                          style={{ borderColor: theme.border, backgroundColor: theme.subBg }}
                        >
                          {isInlineSentence ? (
                            <span className="text-sm font-medium">{row.fixedText}</span>
                          ) : (
                            <>
                              <span className="font-medium text-sm">{row.label}</span>
                              <span className="px-2.5 py-1 rounded border text-xs font-semibold opacity-80">
                                {row.fixedText}
                              </span>
                            </>
                          )}
                        </div>
                        {hasArrow && (
                          <div className="text-center font-bold text-base opacity-60 select-none">↓</div>
                        )}
                      </React.Fragment>
                    );
                  }

                  const qNum = row.qNum;
                  const val = answers[String(qNum)] ?? '';
                  const matchedOpt = section.ddOptions!.find((o) => o.letter === val);
                  const keyLetter = answerKeyMap[qNum];
                  const isOk = phase === 'review' && val === keyLetter;
                  const hasInlineSentence =
                    row.prefixText !== undefined || row.suffixText !== undefined;

                  const dropBoxEl = (
                    <span
                      tabIndex={0}
                      onDragOver={(e) => {
                        if (phase === 'testing') e.preventDefault();
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (phase !== 'testing') return;
                        const letter = e.dataTransfer.getData('text/plain');
                        if (letter) {
                          setSingleAnswer(qNum, letter);
                          setSelectedDragOption(null);
                        }
                      }}
                      onClick={() => {
                        if (phase !== 'testing') return;
                        if (selectedDragOption && selectedDragOption.sectionId === section.id) {
                          setSingleAnswer(qNum, selectedDragOption.letter);
                          setSelectedDragOption(null);
                        } else {
                          setActiveQid(qNum);
                        }
                      }}
                      className={`${
                        hasInlineSentence
                          ? 'inline-flex min-w-[165px] mx-1 align-middle'
                          : 'min-w-[190px] flex-1 sm:flex-none flex'
                      } px-3 py-1.5 rounded border-2 border-dashed items-center justify-between gap-2 cursor-pointer text-xs transition-colors`}
                      style={{
                        borderColor:
                          phase === 'review'
                            ? isOk
                              ? '#358E14'
                              : '#E31837'
                            : selectedDragOption?.sectionId === section.id
                              ? '#418FC6'
                              : theme.inputBorder,
                        backgroundColor: theme.bg,
                      }}
                    >
                      {matchedOpt ? (
                        <span className="font-semibold">
                          <strong className="mr-1.5">{matchedOpt.letter}</strong>
                          {matchedOpt.text}
                        </span>
                      ) : (
                        <span className="opacity-60 font-mono">
                          {selectedDragOption?.sectionId === section.id
                            ? `Click to place ${selectedDragOption.letter}`
                            : `Drop ${qNum} here`}
                        </span>
                      )}

                      {val && phase === 'testing' && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSingleAnswer(qNum, '');
                          }}
                          aria-label={`Clear question ${qNum}`}
                          className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-800 hover:bg-slate-300 font-bold"
                        >
                          ×
                        </button>
                      )}
                    </span>
                  );

                  return (
                    <React.Fragment key={qNum}>
                      <div
                        id={`listen-q-${qNum}`}
                        className={`flex flex-wrap items-center gap-2 px-3 py-2 rounded border ${
                          hasInlineSentence
                            ? section.ddFlowchart
                              ? 'justify-center text-center'
                              : 'justify-start'
                            : 'justify-between'
                        }`}
                        style={{
                          borderColor: activeQid === qNum ? '#418FC6' : theme.border,
                          backgroundColor: theme.subBg,
                        }}
                      >
                        {hasInlineSentence ? (
                          <div className="text-sm font-medium leading-relaxed">
                            {row.prefixText && (
                              <span>{renderHighlightable(`${section.id}-dd-pre-${qNum}`, row.prefixText)}</span>
                            )}
                            {dropBoxEl}
                            {row.suffixText && (
                              <span>{renderHighlightable(`${section.id}-dd-suf-${qNum}`, row.suffixText)}</span>
                            )}
                          </div>
                        ) : (
                          <>
                            <div className="text-sm font-medium min-w-[140px]">
                              <strong className="font-mono mr-2">{qNum}</strong>
                              {renderHighlightable(`${section.id}-dd-row-${qNum}`, row.label)}
                            </div>
                            {dropBoxEl}
                          </>
                        )}

                        {phase === 'review' && !isOk && (
                          <span className="text-xs font-bold text-[#358E14]">
                            Key: {keyLetter}
                          </span>
                        )}
                      </div>
                      {hasArrow && (
                        <div className="text-center font-bold text-base opacity-60 select-none">↓</div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Answer Bank */}
            <div
              className="lg:col-span-5 p-3.5 rounded border space-y-2"
              style={{ borderColor: theme.border, backgroundColor: theme.bg }}
            >
              {section.ddBankTitle && (
                <p className="font-bold text-sm">{section.ddBankTitle}</p>
              )}
              <p className="text-[11px] opacity-75">
                Drag an option to a box, or click an option and click any numbered slot.
              </p>
              <div className="space-y-1.5">
                {section.ddOptions.map((opt) => {
                  const usedByQ = section.ddRows!.find(
                    (r) => r.qNum && answers[String(r.qNum)] === opt.letter
                  )?.qNum;
                  const isPicked =
                    selectedDragOption?.sectionId === section.id &&
                    selectedDragOption.letter === opt.letter;

                  return (
                    <div
                      key={opt.letter}
                      draggable={phase === 'testing'}
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', opt.letter);
                      }}
                      onClick={() => {
                        if (phase !== 'testing') return;
                        setSelectedDragOption((cur) =>
                          cur?.sectionId === section.id && cur.letter === opt.letter
                            ? null
                            : { sectionId: section.id, letter: opt.letter }
                        );
                      }}
                      className="px-3 py-2 rounded border text-xs sm:text-sm cursor-grab active:cursor-grabbing flex items-center justify-between gap-2 transition-colors"
                      style={{
                        borderColor: isPicked ? '#418FC6' : theme.border,
                        backgroundColor: isPicked ? theme.rowSelected : theme.subBg,
                        opacity: usedByQ ? 0.65 : 1,
                      }}
                    >
                      <span>
                        <strong className="mr-2">{opt.letter}</strong>
                        {renderHighlightable(`${section.id}-dd-opt-${opt.letter}`, opt.text)}
                      </span>
                      {usedByQ && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#418FC6] text-white shrink-0">
                          Q{usedByQ}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* FLOWCHART (Mock 5 Q26-30) */}
        {section.type === 'flowchart' && section.flowSteps && section.flowRows && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {section.flowLegend && (
                <div
                  className="lg:col-span-4 p-3.5 rounded border space-y-1.5 text-sm"
                  style={{ borderColor: theme.border, backgroundColor: theme.bg }}
                >
                  <p className="font-bold text-xs uppercase tracking-wider opacity-75">Options Box</p>
                  {section.flowLegend.map((item) => (
                    <div key={item.letter}>
                      <strong className="mr-2">{item.letter}</strong>
                      {item.label}
                    </div>
                  ))}
                </div>
              )}

              <div className="lg:col-span-8 space-y-2">
                {section.flowTitle && (
                  <h4 className="text-center font-bold text-[15px]">{section.flowTitle}</h4>
                )}
                <div className="space-y-1.5">
                  {section.flowSteps.map((step, sIdx) => {
                    const chosen = step.qNum ? answers[String(step.qNum)] : '';
                    const chosenLabel = chosen
                      ? section.flowLegend?.find((l) => l.letter === chosen)?.label
                      : '';
                    return (
                      <React.Fragment key={sIdx}>
                        <div
                          className="p-2.5 rounded border text-center text-sm"
                          style={{ borderColor: theme.border, backgroundColor: theme.bg }}
                        >
                          <span>{step.beforeText}</span>
                          {step.qNum && (
                            <strong
                              className="mx-1 px-2 py-0.5 rounded font-mono text-xs"
                              style={{
                                backgroundColor: chosen ? '#418FC6' : theme.subBg,
                                color: chosen ? '#FFFFFF' : theme.fg,
                                border: `1px solid ${chosen ? '#418FC6' : theme.border}`,
                              }}
                            >
                              {step.qNum} {chosen ? `${chosen} (${chosenLabel})` : '______'}
                            </strong>
                          )}
                          {step.afterText && <span>{step.afterText}</span>}
                        </div>
                        {sIdx < section.flowSteps!.length - 1 && (
                          <div className="text-center font-bold text-base opacity-60 select-none">
                            ↓
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </div>

            {section.mapLetters && (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[14px]">
                  <thead>
                    <tr>
                      <th
                        className="border px-3 py-2 text-left bg-[#1A73E8] text-white"
                        style={{ borderColor: '#1A73E8' }}
                      >
                        Step
                      </th>
                      {section.mapLetters.map((ltr) => (
                        <th
                          key={ltr}
                          className="border px-2 py-2 text-center w-9 bg-[#1A73E8] text-white font-bold"
                          style={{ borderColor: '#93C5FD' }}
                        >
                          {ltr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.flowRows.map((row) => {
                      const val = answers[String(row.qNum)] ?? '';
                      const keyLetter = answerKeyMap[row.qNum];
                      const isOk = phase === 'review' && val === keyLetter;
                      return (
                        <tr key={row.qNum} id={`listen-q-${row.qNum}`}>
                          <td className="border px-3 py-2 font-medium" style={{ borderColor: theme.border }}>
                            <strong className="font-mono mr-2">{row.qNum}</strong>
                            {row.label}
                            {phase === 'review' && (
                              <span
                                className="ml-2 px-1.5 py-0.5 rounded text-[11px] font-bold text-white"
                                style={{ backgroundColor: isOk ? '#358E14' : '#E31837' }}
                              >
                                {isOk ? '✓' : `Key: ${keyLetter}`}
                              </span>
                            )}
                          </td>
                          {section.mapLetters!.map((ltr) => {
                            const isChecked = val === ltr;
                            return (
                              <td
                                key={ltr}
                                className="border text-center py-2"
                                style={{
                                  borderColor: theme.border,
                                  backgroundColor:
                                    phase === 'review'
                                      ? ltr === keyLetter
                                        ? '#DCFCE7'
                                        : isChecked
                                          ? '#FEE2E2'
                                          : undefined
                                      : isChecked
                                        ? theme.rowSelected
                                        : undefined,
                                }}
                              >
                                <input
                                  type="radio"
                                  name={`q-${row.qNum}`}
                                  value={ltr}
                                  disabled={phase === 'review'}
                                  checked={isChecked}
                                  onChange={() => setSingleAnswer(row.qNum, ltr)}
                                  aria-label={`Question ${row.qNum} option ${ltr}`}
                                  className="w-4 h-4 cursor-pointer accent-[#1A73E8]"
                                />
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {renderSectionExplanations(section)}
      </div>
    );
  };

  const minsRemainingCeil = Math.ceil(secondsLeft / 60);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col select-text"
      style={{ backgroundColor: theme.bg, color: theme.fg }}
    >
      {/* Hidden Real MP3 Element — NO crossOrigin so raw GitHub audio loads reliably */}
      <audio ref={audioRef} src={mock.audioUrl} preload="auto" />

      {/* 1. AUTHENTIC CDI 56px HEADER */}
      <header
        className="h-14 px-4 border-b flex items-center justify-between gap-3 shrink-0"
        style={{ backgroundColor: theme.hdrBg, borderColor: theme.border }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="text-[22px] font-black tracking-tighter leading-none select-none shrink-0"
            style={{ color: '#E31837', fontFamily: 'Arial, sans-serif' }}
          >
            IELTS
          </span>
          <div className="h-5 w-px hidden sm:block" style={{ backgroundColor: theme.border }} />
          <span className="text-[13px] font-medium truncate hidden sm:inline opacity-85">
            {candidateName}
          </span>
          <span
            className="text-[11px] font-semibold px-2 py-0.5 rounded border shrink-0"
            style={{
              borderColor: mode === 'exam' ? '#E31837' : '#358E14',
              color: mode === 'exam' ? '#E31837' : '#358E14',
            }}
          >
            {mode === 'exam' ? 'Exam Mode' : 'Practice Mode'}
          </span>
        </div>

        {/* Center Timer or Post-Submit Score */}
        <div className="flex items-center gap-2 shrink-0">
          {phase === 'testing' ? (
            mode === 'exam' ? (
              <div className="flex items-center gap-2 text-[14px] font-semibold">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span className="font-mono tabular-nums" style={{ color: secondsLeft <= 300 ? '#E31837' : theme.fg }}>
                  {secondsLeft < 60 ? `${secondsLeft} seconds left` : `${minsRemainingCeil} minutes left`}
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
                  style={{ borderColor: theme.border, backgroundColor: theme.subBg, color: theme.fg }}
                >
                  Reset
                </button>
              </div>
            )
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-bold font-mono tabular-nums">
                {submittedStats?.score ?? 0}/{submittedStats?.total ?? mock.questionIds.length} · Band{' '}
                {(submittedStats?.band ?? 0).toFixed(1)}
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

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          {phase === 'review' && (
            <button
              type="button"
              onClick={() => setScriptOpen((v) => !v)}
              className="px-2.5 py-1.5 rounded border text-[12px] font-semibold"
              style={{
                borderColor: scriptOpen ? '#418FC6' : theme.border,
                backgroundColor: scriptOpen ? '#418FC6' : theme.subBg,
                color: scriptOpen ? '#FFFFFF' : theme.fg,
              }}
            >
              {scriptOpen ? 'Hide Script' : 'Show Script'}
            </button>
          )}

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
            {annotations.length > 0 && <span className="font-mono text-[11px]">({annotations.length})</span>}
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
          <span>Exam Mode runs in Fullscreen for authentic IELTS Listening test conditions.</span>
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
          <span>Practice timer reached 00:00. You may continue, reset 30:00, or submit your mock.</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSecondsLeft(initialTotalSecs)}
              className="px-2 py-0.5 rounded border border-[#FCA5A5] bg-white"
            >
              Reset 30:00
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

      {/* 2. CDI INTEGRATED AUDIO BAR */}
      <div
        className="px-4 py-2 border-b flex flex-wrap items-center justify-between gap-3 shrink-0"
        style={{ backgroundColor: theme.subBg, borderColor: theme.border }}
      >
        <div className="flex items-center gap-2.5 flex-1 min-w-[260px]">
          {autoplayBlocked ? (
            <button
              type="button"
              onClick={togglePlayPause}
              className="px-3 py-1 rounded bg-[#E31837] text-white text-xs font-bold animate-pulse"
            >
              Start Official Test Audio
            </button>
          ) : (
            <button
              type="button"
              disabled={audioLocked}
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
              className="w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0 disabled:opacity-75"
              style={{ backgroundColor: audioLocked ? '#4B5563' : '#1A73E8' }}
            >
              {isPlaying ? (
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 4l15 8-15 8z" />
                </svg>
              )}
            </button>
          )}

          {!audioLocked && (
            <div className="hidden sm:flex items-center gap-1">
              <button
                type="button"
                onClick={() => seekAudio(audioCurrentTime - 10)}
                className="px-1.5 py-0.5 rounded border text-[11px] font-mono"
                style={{ borderColor: theme.border, backgroundColor: theme.bg }}
              >
                -10s
              </button>
              <button
                type="button"
                onClick={() => seekAudio(audioCurrentTime + 10)}
                className="px-1.5 py-0.5 rounded border text-[11px] font-mono"
                style={{ borderColor: theme.border, backgroundColor: theme.bg }}
              >
                +10s
              </button>
            </div>
          )}

          <input
            type="range"
            min={0}
            max={audioDuration || 100}
            value={Math.min(audioCurrentTime, audioDuration || 100)}
            disabled={audioLocked}
            onChange={(e) => seekAudio(Number(e.target.value))}
            aria-label="Audio track progress"
            className="flex-1 h-1.5 accent-[#1A73E8] cursor-pointer disabled:cursor-not-allowed"
          />

          <span className="text-xs font-mono tabular-nums shrink-0 opacity-85">
            {formatClock(Math.floor(audioCurrentTime))} / {formatClock(Math.floor(audioDuration))}
          </span>

          {isBuffering && !audioError && (
            <span className="text-[11px] font-semibold text-amber-600 shrink-0">Buffering...</span>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {!audioLocked && (
            <div className="flex items-center gap-1">
              {[0.85, 1, 1.25].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setPlaybackRate(r)}
                  className="px-1.5 py-0.5 rounded border text-[11px] font-mono font-semibold"
                  style={{
                    borderColor: playbackRate === r ? '#1A73E8' : theme.border,
                    backgroundColor: playbackRate === r ? '#1A73E8' : theme.bg,
                    color: playbackRate === r ? '#FFFFFF' : theme.fg,
                  }}
                >
                  {r}x
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 opacity-75" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Audio volume"
              className="w-16 sm:w-20 h-1.5 accent-[#1A73E8] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Audio Error or Finished Banner */}
      {audioError && (
        <div className="px-4 py-1.5 bg-[#FEF2F2] text-[#991B1B] border-b border-[#FECACA] text-xs font-semibold flex items-center justify-between gap-2 shrink-0">
          <span>{audioError}</span>
          <button
            type="button"
            onClick={reloadAudioStream}
            className="px-2.5 py-0.5 rounded bg-[#E31837] text-white font-semibold"
          >
            Reload Audio
          </button>
        </div>
      )}

      {audioEnded && phase === 'testing' && (
        <div className="px-4 py-1.5 bg-[#ECFDF5] text-[#065F46] border-b border-[#A7F3D0] text-xs font-semibold flex items-center justify-between gap-2 shrink-0">
          <span>Recording completed. Check your answers before submitting.</span>
          <button
            type="button"
            onClick={() => setConfirmSubmitOpen(true)}
            className="px-2.5 py-0.5 rounded bg-[#358E14] text-white font-semibold"
          >
            Submit Answers
          </button>
        </div>
      )}

      {/* 3. WARM RUBRIC BANNER */}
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
            <strong className="mr-2">{currentPartObj.title}</strong>
            <span>{currentPartObj.subtitle}</span>
          </div>
          <div className="text-[12px] opacity-80">
            Select text in questions or script to Highlight or Add Note
          </div>
        </div>
      </div>

      {/* 4. MAIN WORKSPACE (Questions + Optional Review Script Split) */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row relative overflow-hidden">
        <div
          ref={mainPaneRef}
          onMouseUp={handlePaneMouseUp}
          className={`flex-1 overflow-y-auto px-4 sm:px-6 py-4 ${
            phase === 'review' && scriptOpen ? 'lg:w-[56%] h-1/2 lg:h-full' : 'w-full h-full'
          }`}
        >
          <div className="max-w-[980px] mx-auto pb-16 space-y-5">
            {currentPartObj.sections.map((sec) => renderSection(sec))}
          </div>
        </div>

        {/* REVIEW AUDIO SCRIPT SPLIT PANEL */}
        {phase === 'review' && scriptOpen && (
          <aside
            ref={scriptPaneRef}
            onMouseUp={handlePaneMouseUp}
            className="lg:w-[44%] h-1/2 lg:h-full border-t lg:border-t-0 lg:border-l flex flex-col overflow-hidden"
            style={{ borderColor: theme.border, backgroundColor: theme.subBg }}
          >
            <div
              className="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 shrink-0"
              style={{ borderColor: theme.border, backgroundColor: theme.bg }}
            >
              <div className="flex items-center gap-1">
                {mock.script.map((sp) => (
                  <button
                    key={sp.partNumber}
                    type="button"
                    onClick={() => setScriptPart(sp.partNumber)}
                    className="px-2.5 py-1 rounded text-xs font-bold border transition-colors"
                    style={{
                      borderColor: scriptPart === sp.partNumber ? '#418FC6' : theme.border,
                      backgroundColor: scriptPart === sp.partNumber ? '#418FC6' : theme.subBg,
                      color: scriptPart === sp.partNumber ? '#FFFFFF' : theme.fg,
                    }}
                  >
                    Part {sp.partNumber}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setScriptOpen(false)}
                className="px-2 py-0.5 rounded border text-xs font-semibold"
                style={{ borderColor: theme.border }}
              >
                Close Script
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ fontSize: `${baseFontPx - 1}px` }}>
              <h3
                id={`script-part-${activeScriptPartObj.partNumber}`}
                className="font-bold text-sm uppercase tracking-wider opacity-80 pb-1 border-b"
                style={{ borderColor: theme.border }}
              >
                {activeScriptPartObj.title}
              </h3>

              {activeScriptPartObj.lines.map((line) => (
                <p
                  key={line.id}
                  className={`leading-relaxed ${line.italic ? 'italic opacity-80' : ''}`}
                >
                  {line.speaker && <strong className="mr-2 uppercase text-xs tracking-wide">{line.speaker}:</strong>}
                  {line.segments.map((seg, sIdx) => {
                    if (!seg.qNums || seg.qNums.length === 0) {
                      return (
                        <React.Fragment key={sIdx}>
                          {renderHighlightable(`script-${line.id}-${sIdx}`, seg.text)}
                        </React.Fragment>
                      );
                    }
                    const isFocused = seg.qNums.some((q) => q === activeScriptQid);
                    return (
                      <mark
                        key={sIdx}
                        id={`script-q-${seg.qNums[0]}`}
                        className={`rounded px-1 py-0.5 transition-all ${
                          isFocused ? 'ring-2 ring-[#358E14]' : ''
                        }`}
                        style={{
                          backgroundColor: isFocused ? theme.evHlBg : '#DCFCE7',
                          color: '#111827',
                          fontWeight: 600,
                        }}
                      >
                        <span className="inline-block mr-1 px-1 py-0 text-[10px] font-mono font-bold rounded bg-[#358E14] text-white align-baseline">
                          Q{seg.qNums.join(',')}
                        </span>
                        {seg.text}
                      </mark>
                    );
                  })}
                </p>
              ))}
            </div>
          </aside>
        )}

        {/* NOTES DRAWER */}
        {notesOpen && (
          <aside
            className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l flex flex-col shrink-0 h-64 lg:h-full overflow-hidden"
            style={{ borderColor: theme.border, backgroundColor: theme.subBg }}
          >
            <div
              className="px-4 py-2.5 border-b flex items-center justify-between"
              style={{ borderColor: theme.border }}
            >
              <strong className="text-sm">Notes &amp; Highlights</strong>
              <button
                type="button"
                onClick={() => setNotesOpen(false)}
                className="text-xs px-2 py-0.5 rounded border"
                style={{ borderColor: theme.border }}
              >
                Close
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-75">
                  Listening Scratchpad
                </label>
                <textarea
                  value={scratchpad}
                  onChange={(e) => setScratchpad(e.target.value)}
                  rows={4}
                  placeholder="Jot down keywords, spelling, or distractors..."
                  className="w-full p-2.5 rounded border text-xs resize-y focus:outline-none"
                  style={{
                    backgroundColor: theme.inputBg,
                    color: theme.fg,
                    borderColor: theme.border,
                  }}
                />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide opacity-75">
                  Highlighted Excerpts ({annotations.length})
                </p>
                {annotations.length === 0 ? (
                  <p className="text-xs opacity-65">
                    Select any text inside the questions or script to highlight or attach notes.
                  </p>
                ) : (
                  annotations.map((ann) => (
                    <div
                      key={ann.id}
                      className="p-2.5 rounded border text-xs space-y-1.5"
                      style={{ borderColor: theme.border, backgroundColor: theme.bg }}
                    >
                      <p className="italic line-clamp-2">&ldquo;{ann.quote}&rdquo;</p>
                      {editingNoteId === ann.id ? (
                        <div className="space-y-1.5">
                          <textarea
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            rows={2}
                            placeholder="Write note..."
                            className="w-full p-1.5 rounded border text-xs"
                            style={{
                              backgroundColor: theme.inputBg,
                              color: theme.fg,
                              borderColor: theme.border,
                            }}
                          />
                          <div className="flex justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditingNoteId(null)}
                              className="px-2 py-0.5 rounded border"
                              style={{ borderColor: theme.border }}
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setAnnotations((prev) =>
                                  prev.map((a) => (a.id === ann.id ? { ...a, note: noteDraft } : a))
                                );
                                setEditingNoteId(null);
                              }}
                              className="px-2 py-0.5 rounded bg-[#418FC6] text-white font-semibold"
                            >
                              Save
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          {ann.note && <p className="font-medium">{ann.note}</p>}
                          <div className="flex items-center gap-2 pt-0.5">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingNoteId(ann.id);
                                setNoteDraft(ann.note ?? '');
                              }}
                              className="text-[11px] font-semibold text-[#418FC6] hover:underline"
                            >
                              {ann.note ? 'Edit Note' : 'Add Note'}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setAnnotations((prev) => prev.filter((a) => a.id !== ann.id))
                              }
                              className="text-[11px] font-semibold text-rose-500 hover:underline"
                            >
                              Delete
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* 5. BOTTOM CDI QUESTION NAVIGATION BAR (Parts 1-4 + Q1-40) */}
      <footer
        className="border-t px-3 py-2 shrink-0 flex flex-wrap items-center justify-between gap-2"
        style={{ backgroundColor: theme.navBg, borderColor: theme.border }}
      >
        <div className="flex items-center gap-2 overflow-x-auto max-w-full py-0.5">
          {mock.parts.map((part) => {
            const isCurPart = part.partNumber === activePart;
            return (
              <div
                key={part.partNumber}
                className="flex items-center gap-1 px-2 py-1 rounded border shrink-0"
                style={{
                  borderColor: isCurPart ? '#418FC6' : theme.border,
                  backgroundColor: isCurPart ? theme.subBg : 'transparent',
                }}
              >
                <button
                  type="button"
                  onClick={() => setActivePart(part.partNumber)}
                  className="text-xs font-bold mr-1 whitespace-nowrap"
                  style={{ color: isCurPart ? '#418FC6' : theme.fg }}
                >
                  Part {part.partNumber} ({partAnsweredCounts[part.partNumber]}/{part.questionIds.length})
                </button>

                <div className="flex items-center gap-0.5">
                  {part.questionIds.map((qNum) => {
                    const answered = isQuestionAnswered(qNum);
                    const isActive = activeQid === qNum;
                    const isOk =
                      phase === 'review'
                        ? isListeningAnswerCorrect(mock, qNum, answers[String(qNum)] ?? '', answers)
                        : false;

                    let bg = theme.subBg;
                    let fg = theme.fg;
                    let borderCol = theme.border;

                    if (phase === 'review') {
                      bg = isOk ? '#358E14' : '#E31837';
                      fg = '#FFFFFF';
                      borderCol = bg;
                    } else if (answered) {
                      bg = '#418FC6';
                      fg = '#FFFFFF';
                      borderCol = '#418FC6';
                    }

                    return (
                      <button
                        key={qNum}
                        type="button"
                        onClick={() => scrollToQuestion(qNum)}
                        className="w-6 h-6 rounded-[3px] text-[11px] font-mono tabular-nums font-bold border flex items-center justify-center transition-transform"
                        style={{
                          backgroundColor: bg,
                          color: fg,
                          borderColor: isActive ? '#111111' : borderCol,
                          boxShadow: isActive ? '0 0 0 2px #418FC6' : undefined,
                        }}
                      >
                        {qNum}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0 ml-auto">
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={activePart === 1}
              onClick={() => setActivePart((p) => (p > 1 ? ((p - 1) as 1 | 2 | 3 | 4) : p))}
              aria-label="Previous Part"
              className="px-2.5 py-1.5 rounded border text-xs font-bold disabled:opacity-40"
              style={{ borderColor: theme.border, backgroundColor: theme.subBg }}
            >
              ‹ Prev Part
            </button>
            <button
              type="button"
              disabled={activePart === 4}
              onClick={() => setActivePart((p) => (p < 4 ? ((p + 1) as 1 | 2 | 3 | 4) : p))}
              aria-label="Next Part"
              className="px-2.5 py-1.5 rounded border text-xs font-bold disabled:opacity-40"
              style={{ borderColor: theme.border, backgroundColor: theme.subBg }}
            >
              Next Part ›
            </button>
          </div>

          {phase === 'testing' && (
            <button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              className="px-4 py-1.5 rounded bg-[#358E14] text-white text-xs font-bold hover:opacity-90"
            >
              Submit ({totalAnsweredCount}/{mock.questionIds.length})
            </button>
          )}
        </div>
      </footer>

      {/* SELECTION HIGHLIGHT POPOVER */}
      {selectionPopover && (
        <div
          className="fixed z-50 bg-slate-900 text-white rounded shadow-lg px-2 py-1.5 flex items-center gap-1.5 text-xs"
          style={{ left: selectionPopover.x, top: selectionPopover.y }}
          onMouseDown={(e) => e.preventDefault()}
        >
          {selectionPopover.existingId ? (
            <>
              <button
                type="button"
                onClick={() => applyHighlightAction(true)}
                className="px-2 py-1 rounded bg-[#B45309] font-semibold"
              >
                Add/Edit Note
              </button>
              <button
                type="button"
                onClick={() => {
                  setAnnotations((prev) =>
                    prev.filter((a) => a.id !== selectionPopover.existingId)
                  );
                  setSelectionPopover(null);
                }}
                className="px-2 py-1 rounded bg-[#E31837] font-semibold"
              >
                Remove
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => applyHighlightAction(false)}
                className="px-2.5 py-1 rounded bg-[#418FC6] font-semibold"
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

      {/* MAP / DIAGRAM LIGHTBOX MODAL */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setZoomedImage(null)}
        >
          <div
            className="max-w-5xl max-h-[90vh] bg-white rounded-md p-3 flex flex-col gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-slate-900">
              <span className="text-xs font-bold">{zoomedImage.alt}</span>
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                className="px-2.5 py-1 rounded bg-slate-900 text-white text-xs font-semibold"
              >
                Close
              </button>
            </div>
            <img
              src={zoomedImage.url}
              alt={zoomedImage.alt}
              referrerPolicy="no-referrer"
              className="max-h-[80vh] object-contain mx-auto"
            />
          </div>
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
            <div
              className="flex items-center justify-between border-b pb-2.5"
              style={{ borderColor: theme.border }}
            >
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

      {/* CONFIRM SUBMIT MODAL */}
      {confirmSubmitOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div
            className="w-full max-w-md rounded-md border shadow-2xl p-6 space-y-4"
            style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.fg }}
          >
            <h2 className="text-lg font-bold">Submit Listening Mock Test?</h2>
            <p className="text-sm leading-relaxed opacity-90">
              You have answered{' '}
              <strong className="font-mono">{totalAnsweredCount} / {mock.questionIds.length}</strong> questions in{' '}
              <strong>{mock.title}</strong>.
            </p>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              {mock.parts.map((partObj) => (
                <div
                  key={partObj.partNumber}
                  className="p-2 rounded border"
                  style={{ borderColor: theme.border, backgroundColor: theme.subBg }}
                >
                  <div className="opacity-70 font-semibold">Part {partObj.partNumber}</div>
                  <div className="font-mono font-bold text-sm mt-0.5">
                    {partAnsweredCounts[partObj.partNumber]}/{partObj.questionIds.length}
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
                {submitting ? 'Submitting...' : 'Submit & Grade'}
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
            <h2 className="text-lg font-bold">Leave Listening Mock Test?</h2>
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

      {/* BAND SCORE REPORT & MISTAKE EXPLANATIONS MODAL */}
      {phase === 'review' && resultsModalOpen && submittedStats && (
        <div
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-3 sm:p-6"
          onClick={() => setResultsModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] flex flex-col rounded-md border shadow-2xl overflow-hidden bg-white text-slate-900 border-slate-300"
          >
            {/* Header with Official Band & 4-Part Breakdown */}
            <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Official IELTS Listening Band Report ·{' '}
                    {mode === 'exam' ? 'Exam Mode' : 'Practice Mode'}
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
                      {calcListeningBandScaled(submittedStats.score, submittedStats.total).toFixed(1)}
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

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {mock.parts.map((partObj) => {
                  const pNum = partObj.partNumber;
                  const pScore =
                    pNum === 1
                      ? submittedStats.p1Score
                      : pNum === 2
                        ? submittedStats.p2Score
                        : pNum === 3
                          ? submittedStats.p3Score
                          : submittedStats.p4Score;
                  return (
                    <div
                      key={pNum}
                      className="px-3 py-2 rounded bg-white border border-slate-200 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-slate-500">Part {pNum}</div>
                        <div className="text-xs font-medium text-slate-800 truncate">
                          {mock.topics[pNum - 1] ?? `Section ${pNum}`}
                        </div>
                      </div>
                      <span className="font-mono font-bold text-sm text-slate-900 shrink-0">
                        {pScore}/{partObj.questionIds.length}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Filters */}
            <div className="px-5 py-2.5 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1">
                  {(
                    [
                      { id: 'mistakes', label: `Mistakes (${submittedStats.wrongIds.length})` },
                      { id: 'all', label: `All ${mock.questionIds.length}` },
                      {
                        id: 'skipped',
                        label: `Skipped (${mock.questionIds.filter((q) => !isQuestionAnswered(q)).length})`,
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
                  {(['all', 1, 2, 3, 4] as const).map((pf) => (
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
                Inspect Questions &amp; Script
              </button>
            </div>

            {/* Question Explanations Feed */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-slate-50">
              {(() => {
                const filteredQids = mock.questionIds.filter((qid) => {
                  if (resultsPartFilter !== 'all' && partOfQid[qid] !== resultsPartFilter) {
                    return false;
                  }
                  const userVal = answers[String(qid)] ?? '';
                  const isOk = isListeningAnswerCorrect(mock, qid, userVal, answers);
                  if (resultsFilter === 'mistakes') return !isOk;
                  if (resultsFilter === 'skipped') return !isQuestionAnswered(qid);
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
                  const pNum = partOfQid[qid];
                  const userRaw = (answers[String(qid)] ?? '').trim();
                  const isOk = isListeningAnswerCorrect(mock, qid, userRaw, answers);
                  const exp = mock.explanations[qid];

                  return (
                    <div
                      key={qid}
                      className="bg-white border rounded p-4 space-y-2 shadow-sm"
                      style={{ borderColor: isOk ? '#BBF7D0' : '#FECACA' }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2.5 text-sm">
                          <span
                            className="px-2 py-0.5 rounded text-xs font-bold text-white"
                            style={{ backgroundColor: isOk ? '#358E14' : '#E31837' }}
                          >
                            P{pNum} · Q{qid} · {isOk ? 'Correct' : userRaw ? 'Incorrect' : 'Skipped'}
                          </span>
                          <span>
                            Your answer: <strong className="font-mono">{userRaw || '—'}</strong>
                          </span>
                          {!isOk && (
                            <span className="text-emerald-700">
                              Correct:{' '}
                              <strong className="font-mono">
                                {exp?.correctAnswerDisplay ?? answerKeyMap[qid]}
                              </strong>
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => locateInScript(qid)}
                          className="px-2.5 py-1 rounded text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200"
                        >
                          Locate in Script (Part {pNum})
                        </button>
                      </div>

                      {exp && (
                        <div className="text-[13px] text-slate-700 space-y-1.5 leading-relaxed pt-1 border-t border-slate-100">
                          <p>
                            <strong className="text-slate-900">Why (EN): </strong>
                            {exp.en}
                          </p>
                          <p>
                            <strong className="text-slate-900">Tushuntirish (UZ): </strong>
                            {exp.uz}
                          </p>
                          {exp.distractorNote && (
                            <p className="text-xs text-slate-600">
                              <strong>Distractor: </strong>
                              {exp.distractorNote}
                            </p>
                          )}
                          {exp.paraphraseMap.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {exp.paraphraseMap.map((pm, idx) => (
                                <span
                                  key={idx}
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
                Back to Listening Library
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
