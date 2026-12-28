import React from 'react';
import {
  QuestionExplanation,
  ReadingSection,
  countAnswerWords,
  isReadingAnswerCorrect,
} from '../data/readingPassages';
import { resolveAssetUrl } from '../lib/standaloneDb';

export type ContrastMode = 'black-on-white' | 'white-on-black' | 'yellow-on-black';
export type TextSizeMode = 'regular' | 'large' | 'xlarge';

export interface CdiTheme {
  bg: string;
  fg: string;
  subBg: string;
  border: string;
  muted: string;
  hdrBg: string;
  hdrWarnBg: string;
  rubricBg: string;
  rubricBorder: string;
  rubricFg: string;
  navBg: string;
  inputBg: string;
  inputBorder: string;
  rowHover: string;
  rowSelected: string;
  userHlBg: string;
  userHlFg: string;
  evHlBg: string;
  evHlFg: string;
  cardBg: string;
}

export const CONTRAST_THEMES: Record<ContrastMode, CdiTheme> = {
  'black-on-white': {
    bg: '#FFFFFF',
    fg: '#111111',
    subBg: '#F8F9FA',
    border: '#D1D5DB',
    muted: '#555555',
    hdrBg: '#FFFFFF',
    hdrWarnBg: '#F2F2EB',
    rubricBg: '#FBF3DE',
    rubricBorder: '#E4D7B0',
    rubricFg: '#1F1F1F',
    navBg: '#FFFFFF',
    inputBg: '#FFFFFF',
    inputBorder: '#8B95A5',
    rowHover: '#EFF6FF',
    rowSelected: '#BBD8F0',
    userHlBg: '#FFD4DF',
    userHlFg: '#111111',
    evHlBg: '#FFE066',
    evHlFg: '#111111',
    cardBg: '#F9FAFB',
  },
  'white-on-black': {
    bg: '#0D0D0D',
    fg: '#F9FAFB',
    subBg: '#171717',
    border: '#3F3F46',
    muted: '#A1A1AA',
    hdrBg: '#121212',
    hdrWarnBg: '#262318',
    rubricBg: '#242117',
    rubricBorder: '#52492C',
    rubricFg: '#F4EBD0',
    navBg: '#121212',
    inputBg: '#1C1C1E',
    inputBorder: '#71717A',
    rowHover: '#1F2937',
    rowSelected: '#1D4ED8',
    userHlBg: '#7D4A5A',
    userHlFg: '#FFFFFF',
    evHlBg: '#CA8A04',
    evHlFg: '#FFFFFF',
    cardBg: '#18181B',
  },
  'yellow-on-black': {
    bg: '#000000',
    fg: '#FFE200',
    subBg: '#111100',
    border: '#665B00',
    muted: '#E6CC00',
    hdrBg: '#0A0A00',
    hdrWarnBg: '#221E00',
    rubricBg: '#1F1B00',
    rubricBorder: '#665B00',
    rubricFg: '#FFE200',
    navBg: '#0A0A00',
    inputBg: '#141400',
    inputBorder: '#FFE200',
    rowHover: '#222200',
    rowSelected: '#4D4400',
    userHlBg: '#6B2142',
    userHlFg: '#FFF59D',
    evHlBg: '#FFE200',
    evHlFg: '#000000',
    cardBg: '#121200',
  },
};

export function formatClock(totalSecs: number): string {
  const s = Math.max(0, totalSecs);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export interface CorrectAnswerEntry {
  answer: string;
  display: string;
  alt?: string[];
}

export interface CdiQuestionSectionProps {
  section: ReadingSection;
  phase: 'testing' | 'review';
  contrast: ContrastMode;
  theme: CdiTheme;
  baseFontPx: number;
  answers: Record<string, string>;
  activeQid: number;
  correctMap: Record<number, CorrectAnswerEntry>;
  explanations: Record<number, QuestionExplanation>;
  expandedReviewExps: Set<number>;
  activeEvidenceQid: number | null;
  selectedDragLetter: string | null;
  activeDropQid: number | null;
  selectedHeadingId: string | null;
  activeHeadingQid: number | null;
  setActiveQid: (qid: number) => void;
  setAnswer: (qid: number, value: string) => void;
  toggleMultiOption: (
    questionIds: number[],
    correctAnswers: string[],
    maxSelect: number,
    optionLetter: string
  ) => void;
  setSelectedDragLetter: React.Dispatch<React.SetStateAction<string | null>>;
  setActiveDropQid: React.Dispatch<React.SetStateAction<number | null>>;
  setSelectedHeadingId: React.Dispatch<React.SetStateAction<string | null>>;
  setActiveHeadingQid: React.Dispatch<React.SetStateAction<number | null>>;
  locateEvidenceInPassage: (qid: number) => void;
  onToggleReviewExp: (qid: number) => void;
  renderAnnotatedText: (rawText: string, targetKey: string, allowEvidence?: boolean) => React.ReactNode;
}

export function CdiQuestionSection({
  section: sec,
  phase,
  contrast,
  theme,
  baseFontPx,
  answers,
  activeQid,
  correctMap,
  explanations,
  expandedReviewExps,
  activeEvidenceQid,
  selectedDragLetter,
  activeDropQid,
  selectedHeadingId,
  activeHeadingQid,
  setActiveQid,
  setAnswer,
  toggleMultiOption,
  setSelectedDragLetter,
  setActiveDropQid,
  setSelectedHeadingId,
  setActiveHeadingQid,
  locateEvidenceInPassage,
  onToggleReviewExp,
  renderAnnotatedText,
}: CdiQuestionSectionProps) {
  const isLocked = phase === 'review';

  const renderReviewVerdict = (qid: number) => {
    if (phase !== 'review') return null;
    const entry = correctMap[qid];
    const userRaw = answers[String(qid)] ?? '';
    const isCorrect = entry ? isReadingAnswerCorrect(entry.answer, userRaw, entry.alt) : false;
    const isSkipped = !userRaw.trim();
    const exp = explanations[qid];
    const expanded = expandedReviewExps.has(qid);
    const isEvidenceActive = activeEvidenceQid === qid;

    return (
      <div
        className="mt-2 rounded border text-[13px]"
        style={{
          borderColor: isCorrect ? '#358E14' : '#E31837',
          backgroundColor:
            contrast === 'black-on-white' ? (isCorrect ? '#F2FBF0' : '#FEF2F2') : theme.cardBg,
        }}
      >
        <div className="px-3 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-2 py-0.5 rounded text-[11px] font-bold uppercase text-white"
              style={{ backgroundColor: isCorrect ? '#358E14' : '#E31837' }}
            >
              {isCorrect ? 'Correct' : isSkipped ? 'Skipped' : 'Incorrect'}
            </span>
            <span style={{ color: theme.fg }}>
              Your answer:{' '}
              <strong className="font-mono">{isSkipped ? '—' : userRaw}</strong>
            </span>
            {!isCorrect && (
              <span style={{ color: '#16A34A' }}>
                Correct:{' '}
                <strong className="font-mono">
                  {exp?.correctAnswerDisplay ?? entry?.display}
                </strong>
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {exp && exp.highlights.length > 0 && (
              <button
                type="button"
                onClick={() => locateEvidenceInPassage(qid)}
                className="px-2 py-1 rounded text-[11px] font-semibold border transition-colors"
                style={{
                  backgroundColor: isEvidenceActive ? '#FFE066' : theme.bg,
                  color: isEvidenceActive ? '#111111' : theme.fg,
                  borderColor: isEvidenceActive ? '#CA8A04' : theme.border,
                }}
              >
                {isEvidenceActive ? 'Evidence Highlighted' : 'Highlight Evidence'}
              </button>
            )}
            {exp && (
              <button
                type="button"
                onClick={() => onToggleReviewExp(qid)}
                className="px-2 py-1 rounded text-[11px] font-semibold border"
                style={{
                  backgroundColor: theme.bg,
                  color: theme.fg,
                  borderColor: theme.border,
                }}
              >
                {expanded ? 'Hide Explanation' : 'Explanation'}
              </button>
            )}
          </div>
        </div>

        {expanded && exp && (
          <div
            className="px-3 py-2.5 border-t space-y-2 leading-relaxed"
            style={{ borderColor: theme.border, backgroundColor: theme.bg, color: theme.fg }}
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wide opacity-70">
                Explanation (EN):{' '}
              </span>
              <span>{exp.en}</span>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wide opacity-70">
                Tushuntirish (UZ):{' '}
              </span>
              <span>{exp.uz}</span>
            </div>
            {exp.paraphraseMap.length > 0 && (
              <div className="pt-1">
                <p className="text-[11px] font-bold uppercase tracking-wide opacity-70 mb-1">
                  Paraphrase &amp; Keyword Mapping
                </p>
                <div className="grid gap-1">
                  {exp.paraphraseMap.map((pm, idx) => (
                    <div
                      key={idx}
                      className="text-[12px] px-2 py-1 rounded border flex flex-wrap gap-x-2 gap-y-0.5 items-baseline"
                      style={{ borderColor: theme.border, backgroundColor: theme.cardBg }}
                    >
                      <span className="font-semibold">&ldquo;{pm.q}&rdquo;</span>
                      <span className="opacity-60">&harr;</span>
                      <span className="italic">&ldquo;{pm.p}&rdquo;</span>
                      {pm.uz && <span className="opacity-75">({pm.uz})</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderInlineBlankInput = (qid: number, minWidthPx = 135) => {
    const val = answers[String(qid)] ?? '';
    const wc = countAnswerWords(val);
    const overLimit = Boolean(sec.wordLimit && wc > sec.wordLimit);
    return (
      <span data-qid-anchor={qid} className="inline-flex items-center gap-1 mx-0.5">
        <input
          type="text"
          value={val}
          disabled={isLocked}
          onFocus={() => setActiveQid(qid)}
          onChange={(e) => setAnswer(qid, e.target.value)}
          placeholder={String(qid)}
          aria-label={`Question ${qid}`}
          className="px-2 py-0.5 text-center font-medium rounded-[3px] border focus:outline-none focus:ring-2 focus:ring-[#418FC6] max-w-[210px]"
          style={{
            minWidth: `${minWidthPx}px`,
            width: `${Math.max(minWidthPx, 120)}px`,
            backgroundColor: theme.inputBg,
            color: theme.fg,
            borderColor: overLimit ? '#E31837' : theme.inputBorder,
            fontSize: `${baseFontPx - 1}px`,
          }}
        />
        {overLimit && (
          <span className="text-[11px] font-semibold text-[#E31837]">
            (Max {sec.wordLimit}w)
          </span>
        )}
      </span>
    );
  };

  // Collect all qIds in table / flowchart sections for review verdicts
  const tableQuestionIds =
    sec.type === 'table' && sec.tableRows
      ? sec.tableRows.flatMap((row) =>
          row.flatMap((cell) =>
            cell.flatMap((line) =>
              line.segments
                .map((seg) => seg.qId)
                .filter((id): id is number => typeof id === 'number')
            )
          )
        )
      : [];

  const flowchartQuestionIds =
    sec.type === 'flowchart' && sec.flowchartRows
      ? sec.flowchartRows.flatMap((row) =>
          row.steps.flatMap((step) =>
            step.lines.flatMap((line) =>
              line.segments
                .map((seg) => seg.qId)
                .filter((id): id is number => typeof id === 'number')
            )
          )
        )
      : [];

  return (
    <div
      className="mb-8 pb-6 border-b last:border-b-0"
      style={{ borderColor: theme.border }}
    >
      <h3 className="font-bold mb-1.5" style={{ fontSize: `${baseFontPx + 1}px`, color: theme.fg }}>
        {sec.title}
      </h3>
      <div className="mb-4 leading-relaxed" style={{ color: theme.fg }}>
        {renderAnnotatedText(sec.instruction, `${sec.id}-inst`)}
      </div>

      {/* Short-Answer or Sentence Completion */}
      {(sec.type === 'short-answer' || sec.type === 'sentence') && sec.textItems && (
        <div className="space-y-3.5">
          {sec.textItems.map((item) => {
            const val = answers[String(item.id)] ?? '';
            const wc = countAnswerWords(val);
            const overLimit = Boolean(sec.wordLimit && wc > sec.wordLimit);
            return (
              <div key={item.id} data-qid-anchor={item.id} className="space-y-1">
                <div className="flex flex-wrap items-baseline gap-1.5 leading-relaxed">
                  <span className="font-bold mr-1" style={{ color: theme.fg }}>
                    {item.id}
                  </span>
                  {item.before && renderAnnotatedText(item.before, `q-${item.id}-before`)}
                  <input
                    type="text"
                    value={val}
                    disabled={isLocked}
                    onFocus={() => setActiveQid(item.id)}
                    onChange={(e) => setAnswer(item.id, e.target.value)}
                    placeholder={String(item.id)}
                    aria-label={`Question ${item.id}`}
                    className="px-2 py-0.5 text-center font-medium rounded-[3px] border focus:outline-none focus:ring-2 focus:ring-[#418FC6] min-w-[135px] max-w-[220px]"
                    style={{
                      backgroundColor: theme.inputBg,
                      color: theme.fg,
                      borderColor: overLimit ? '#E31837' : theme.inputBorder,
                      fontSize: `${baseFontPx - 1}px`,
                    }}
                  />
                  {item.after && renderAnnotatedText(item.after, `q-${item.id}-after`)}
                  {overLimit && (
                    <span className="text-[11px] font-semibold text-[#E31837] ml-1">
                      (Max {sec.wordLimit} word{sec.wordLimit === 1 ? '' : 's'})
                    </span>
                  )}
                </div>
                {renderReviewVerdict(item.id)}
              </div>
            );
          })}
        </div>
      )}

      {/* Notes Completion (supports isHeading, indent, subIndent) */}
      {sec.type === 'notes' && sec.noteLines && (
        <div className="space-y-3">
          <div
            className="p-4 rounded border space-y-2.5"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
          >
            {sec.notesTitle && (
              <div className="font-bold text-center pb-1.5 border-b" style={{ borderColor: theme.border }}>
                {sec.notesTitle}
              </div>
            )}
            {sec.noteLines.map((line, idx) => {
              if (line.isHeading) {
                return (
                  <div
                    key={idx}
                    className={`font-bold pt-1.5 leading-snug ${
                      line.subIndent ? 'pl-10' : line.indent ? 'pl-6' : ''
                    }`}
                  >
                    {line.prefix && renderAnnotatedText(line.prefix, `${sec.id}-line-${idx}-hd`)}
                  </div>
                );
              }
              const qid = line.qId;
              const val = qid ? answers[String(qid)] ?? '' : '';
              const wc = qid ? countAnswerWords(val) : 0;
              const overLimit = Boolean(qid && sec.wordLimit && wc > sec.wordLimit);
              return (
                <div
                  key={idx}
                  data-qid-anchor={qid}
                  className={`leading-relaxed flex flex-wrap items-baseline gap-1.5 ${
                    line.subIndent ? 'pl-10' : line.indent ? 'pl-6' : ''
                  }`}
                >
                  {line.bullet && <span className="mr-1 font-bold">{line.bullet}</span>}
                  {line.prefix && renderAnnotatedText(line.prefix, `${sec.id}-line-${idx}-pre`)}
                  {qid !== undefined && (
                    <input
                      type="text"
                      value={val}
                      disabled={isLocked}
                      onFocus={() => setActiveQid(qid)}
                      onChange={(e) => setAnswer(qid, e.target.value)}
                      placeholder={String(qid)}
                      aria-label={`Question ${qid}`}
                      className="px-2 py-0.5 text-center font-medium rounded-[3px] border focus:outline-none focus:ring-2 focus:ring-[#418FC6] min-w-[135px] max-w-[200px]"
                      style={{
                        backgroundColor: theme.inputBg,
                        color: theme.fg,
                        borderColor: overLimit ? '#E31837' : theme.inputBorder,
                        fontSize: `${baseFontPx - 1}px`,
                      }}
                    />
                  )}
                  {line.suffix && renderAnnotatedText(line.suffix, `${sec.id}-line-${idx}-suf`)}
                  {overLimit && (
                    <span className="text-[11px] font-semibold text-[#E31837]">
                      (Max {sec.wordLimit} word{sec.wordLimit === 1 ? '' : 's'})
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          {phase === 'review' &&
            sec.noteLines
              .filter((l): l is typeof l & { qId: number } => typeof l.qId === 'number')
              .map((l) => (
                <div key={`rev-${l.qId}`}>
                  <span className="text-xs font-bold">Q{l.qId}:</span>
                  {renderReviewVerdict(l.qId)}
                </div>
              ))}
        </div>
      )}

      {/* TRUE/FALSE/NOT GIVEN & YES/NO/NOT GIVEN */}
      {(sec.type === 'tfng' || sec.type === 'ynng') && sec.tfItems && (
        <div className="space-y-4">
          {sec.tfItems.map((item) => {
            const choices =
              sec.type === 'tfng'
                ? ['TRUE', 'FALSE', 'NOT GIVEN']
                : ['YES', 'NO', 'NOT GIVEN'];
            const val = answers[String(item.id)] ?? '';
            return (
              <div key={item.id} data-qid-anchor={item.id} className="space-y-1.5">
                <div className="font-medium leading-snug">
                  <span className="font-bold mr-2">{item.id}</span>
                  {renderAnnotatedText(item.statement, `q-${item.id}-stmt`)}
                </div>
                <div className="border rounded overflow-hidden" style={{ borderColor: theme.border }}>
                  {choices.map((choice) => {
                    const selected = val === choice;
                    return (
                      <button
                        key={choice}
                        type="button"
                        disabled={isLocked}
                        onClick={() => setAnswer(item.id, choice)}
                        className="w-full h-[43px] px-4 flex items-center gap-3 text-left border-b last:border-b-0 transition-colors text-[14px]"
                        style={{
                          borderColor: theme.border,
                          backgroundColor: selected ? theme.rowSelected : theme.bg,
                          color: theme.fg,
                        }}
                      >
                        <span
                          className="w-4 h-4 rounded-full border flex items-center justify-center shrink-0"
                          style={{
                            borderColor: selected ? '#2563EB' : theme.inputBorder,
                            backgroundColor: selected ? '#2563EB' : 'transparent',
                          }}
                        >
                          {selected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                        <span className={selected ? 'font-semibold' : ''}>{choice}</span>
                      </button>
                    );
                  })}
                </div>
                {renderReviewVerdict(item.id)}
              </div>
            );
          })}
        </div>
      )}

      {/* Multiple Choice Questions (MCQ) */}
      {sec.type === 'mcq' && sec.mcqItems && (
        <div className="space-y-5">
          {sec.mcqItems.map((item) => {
            const val = answers[String(item.id)] ?? '';
            return (
              <div key={item.id} data-qid-anchor={item.id} className="space-y-2">
                <div className="font-semibold leading-snug">
                  <span className="font-bold mr-2">{item.id}</span>
                  {renderAnnotatedText(item.prompt, `q-${item.id}-prompt`)}
                </div>
                <div className="border rounded overflow-hidden" style={{ borderColor: theme.border }}>
                  {item.options.map((opt) => {
                    const selected = val === opt.letter;
                    return (
                      <button
                        key={opt.letter}
                        type="button"
                        disabled={isLocked}
                        onClick={() => setAnswer(item.id, opt.letter)}
                        className="w-full min-h-[43px] px-4 py-2 flex items-start gap-3 text-left border-b last:border-b-0 transition-colors text-[14px]"
                        style={{
                          borderColor: theme.border,
                          backgroundColor: selected ? theme.rowSelected : theme.bg,
                          color: theme.fg,
                        }}
                      >
                        <span
                          className="w-4 h-4 mt-0.5 rounded-full border flex items-center justify-center shrink-0"
                          style={{
                            borderColor: selected ? '#2563EB' : theme.inputBorder,
                            backgroundColor: selected ? '#2563EB' : 'transparent',
                          }}
                        >
                          {selected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                        <span>
                          <strong className="mr-1.5">{opt.letter}</strong>
                          {opt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {renderReviewVerdict(item.id)}
              </div>
            );
          })}
        </div>
      )}

      {/* Matching Grid (Inspera tableMatchInteraction) */}
      {sec.type === 'matching-grid' && sec.gridColumns && sec.gridItems && (
        <div className="space-y-4">
          {sec.legend && sec.legend.length > 0 && (
            <div
              className="p-3.5 rounded border space-y-1 text-[14px]"
              style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
            >
              {sec.legendTitle && <p className="font-bold mb-1.5">{sec.legendTitle}</p>}
              {sec.legend.map((leg) => (
                <div key={leg.key} className="flex gap-2">
                  <strong className="w-5 shrink-0">{leg.key}</strong>
                  <span>{leg.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="overflow-x-auto border rounded" style={{ borderColor: theme.border }}>
            <table className="w-full border-collapse text-[14px]">
              <thead>
                <tr style={{ backgroundColor: theme.cardBg, borderBottom: `1px solid ${theme.border}` }}>
                  <th className="p-2.5 text-left font-semibold min-w-[220px]">Statement</th>
                  {sec.gridColumns.map((col) => (
                    <th
                      key={col}
                      className="p-2 text-center font-bold w-9 border-l"
                      style={{ borderColor: theme.border }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sec.gridItems.map((row) => {
                  const val = answers[String(row.id)] ?? '';
                  return (
                    <tr
                      key={row.id}
                      data-qid-anchor={row.id}
                      className="border-b last:border-b-0"
                      style={{ borderColor: theme.border }}
                    >
                      <td className="p-2.5 align-top leading-snug">
                        <strong className="mr-1.5">{row.id}</strong>
                        {renderAnnotatedText(row.statement, `q-${row.id}-grid`)}
                      </td>
                      {sec.gridColumns!.map((col) => {
                        const selected = val.toUpperCase() === col.toUpperCase();
                        return (
                          <td
                            key={col}
                            className="p-1.5 text-center border-l align-middle"
                            style={{
                              borderColor: theme.border,
                              backgroundColor: selected ? theme.rowSelected : undefined,
                            }}
                          >
                            <button
                              type="button"
                              disabled={isLocked}
                              aria-label={`Question ${row.id} option ${col}`}
                              onClick={() => setAnswer(row.id, col)}
                              className="w-6 h-6 rounded-full border inline-flex items-center justify-center"
                              style={{
                                borderColor: selected ? '#2563EB' : theme.inputBorder,
                                backgroundColor: selected ? '#2563EB' : 'transparent',
                              }}
                            >
                              {selected && <span className="w-2 h-2 rounded-full bg-white" />}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {phase === 'review' && (
            <div className="space-y-2">
              {sec.gridItems.map((row) => (
                <div key={`rev-${row.id}`}>
                  <span className="text-xs font-bold">Q{row.id}:</span>
                  {renderReviewVerdict(row.id)}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Matching List (CDI Select Dropdowns + Optional Legend Box) */}
      {sec.type === 'matching-list' && sec.gridItems && (
        <div className="space-y-4">
          {sec.legend && sec.legend.length > 0 && (
            <div
              className="p-3.5 rounded border space-y-1.5 text-[14px]"
              style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
            >
              {sec.legendTitle && <p className="font-bold mb-1.5">{sec.legendTitle}</p>}
              {sec.legend.map((leg) => (
                <div key={leg.key} className="flex gap-2 leading-snug">
                  <strong className="w-6 shrink-0">{leg.key}</strong>
                  <span>{leg.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="border rounded divide-y" style={{ borderColor: theme.border }}>
            {sec.gridItems.map((row) => {
              const rawVal = answers[String(row.id)] ?? '';
              const normalizedVal = rawVal.toUpperCase();
              const legendOpts = sec.legend && sec.legend.length > 0
                ? sec.legend.map((l) => ({ value: l.key.toUpperCase(), label: `${l.key.toUpperCase()} — ${l.label}` }))
                : (sec.gridColumns ?? []).map((col) => ({ value: col.toUpperCase(), label: col.toUpperCase() }));

              return (
                <div
                  key={row.id}
                  data-qid-anchor={row.id}
                  className="p-3 space-y-2"
                  style={{ borderColor: theme.border }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="leading-snug flex-1">
                      <strong className="mr-2">{row.id}</strong>
                      {renderAnnotatedText(row.statement, `q-${row.id}-mlist`)}
                    </div>
                    <select
                      value={normalizedVal}
                      disabled={isLocked}
                      onFocus={() => setActiveQid(row.id)}
                      onChange={(e) => setAnswer(row.id, e.target.value)}
                      aria-label={`Question ${row.id}`}
                      className="px-2.5 py-1.5 rounded-[3px] border font-semibold shrink-0 max-w-full sm:max-w-[260px] focus:outline-none focus:ring-2 focus:ring-[#418FC6]"
                      style={{
                        backgroundColor: theme.inputBg,
                        color: theme.fg,
                        borderColor: theme.inputBorder,
                        fontSize: `${baseFontPx - 1}px`,
                      }}
                    >
                      <option value="">Select ({row.id})</option>
                      {legendOpts.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  {renderReviewVerdict(row.id)}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Summary Completion (Text inputs inside prose) */}
      {sec.type === 'summary' && sec.segments && (
        <div className="space-y-3">
          <div
            className="p-4 rounded border leading-loose"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
          >
            {sec.boxTitle && (
              <div className="font-bold text-center mb-3 pb-1.5 border-b" style={{ borderColor: theme.border }}>
                {sec.boxTitle}
              </div>
            )}
            <div className="leading-[2.1]">
              {sec.segments.map((seg, idx) => {
                if (seg.isBreak) {
                  return <br key={idx} />;
                }
                if (seg.text !== undefined) {
                  return <span key={idx}>{renderAnnotatedText(seg.text, `${sec.id}-seg-${idx}`)}</span>;
                }
                if (seg.qId !== undefined) {
                  const qid = seg.qId;
                  const val = answers[String(qid)] ?? '';
                  const wc = countAnswerWords(val);
                  const overLimit = Boolean(sec.wordLimit && wc > sec.wordLimit);
                  return (
                    <span key={idx} data-qid-anchor={qid} className="inline-flex items-center mx-1">
                      <input
                        type="text"
                        value={val}
                        disabled={isLocked}
                        onFocus={() => setActiveQid(qid)}
                        onChange={(e) => setAnswer(qid, e.target.value)}
                        placeholder={String(qid)}
                        aria-label={`Question ${qid}`}
                        className="px-2 py-0.5 text-center font-medium rounded-[3px] border focus:outline-none focus:ring-2 focus:ring-[#418FC6] w-[135px]"
                        style={{
                          backgroundColor: theme.inputBg,
                          color: theme.fg,
                          borderColor: overLimit ? '#E31837' : theme.inputBorder,
                          fontSize: `${baseFontPx - 1}px`,
                        }}
                      />
                    </span>
                  );
                }
                return null;
              })}
            </div>
          </div>
          {phase === 'review' &&
            sec.segments
              .filter((s): s is { qId: number } => typeof s.qId === 'number')
              .map((s) => (
                <div key={`rev-${s.qId}`}>
                  <span className="text-xs font-bold">Q{s.qId}:</span>
                  {renderReviewVerdict(s.qId)}
                </div>
              ))}
        </div>
      )}

      {/* Wordbank Summary (Dropdown selects + letter list) */}
      {sec.type === 'wordbank' && sec.segments && sec.wordBank && (
        <div className="space-y-4">
          <div
            className="p-4 rounded border leading-loose"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
          >
            {sec.boxTitle && (
              <div className="font-bold text-center mb-3 pb-1.5 border-b" style={{ borderColor: theme.border }}>
                {sec.boxTitle}
              </div>
            )}
            <div className="leading-[2.2]">
              {sec.segments.map((seg, idx) => {
                if (seg.isBreak) return <br key={idx} />;
                if (seg.text !== undefined) {
                  return <span key={idx}>{renderAnnotatedText(seg.text, `${sec.id}-wb-${idx}`)}</span>;
                }
                if (seg.qId !== undefined) {
                  const qid = seg.qId;
                  const val = answers[String(qid)] ?? '';
                  return (
                    <span key={idx} data-qid-anchor={qid} className="inline-flex items-center mx-1">
                      <select
                        value={val}
                        disabled={isLocked}
                        onFocus={() => setActiveQid(qid)}
                        onChange={(e) => setAnswer(qid, e.target.value)}
                        aria-label={`Question ${qid}`}
                        className="px-2 py-0.5 rounded-[3px] border font-semibold focus:outline-none focus:ring-2 focus:ring-[#418FC6]"
                        style={{
                          backgroundColor: theme.inputBg,
                          color: theme.fg,
                          borderColor: theme.inputBorder,
                          fontSize: `${baseFontPx - 1}px`,
                        }}
                      >
                        <option value="">{qid}</option>
                        {sec.wordBank!.map((wb) => (
                          <option key={wb.letter} value={wb.letter}>
                            {wb.letter} — {wb.word}
                          </option>
                        ))}
                      </select>
                    </span>
                  );
                }
                return null;
              })}
            </div>
          </div>

          <div
            className="p-3.5 rounded border"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
          >
            {sec.bankTitle && <p className="font-bold mb-2 text-[14px]">{sec.bankTitle}</p>}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-[14px]">
              {sec.wordBank.map((wb) => (
                <div key={wb.letter} className="flex gap-2">
                  <strong>{wb.letter}</strong>
                  <span>{wb.word}</span>
                </div>
              ))}
            </div>
          </div>

          {phase === 'review' &&
            sec.segments
              .filter((s): s is { qId: number } => typeof s.qId === 'number')
              .map((s) => (
                <div key={`rev-${s.qId}`}>
                  <span className="text-xs font-bold">Q{s.qId}:</span>
                  {renderReviewVerdict(s.qId)}
                </div>
              ))}
        </div>
      )}

      {/* Summary Drag-and-Drop */}
      {sec.type === 'summary-drag' && sec.segments && sec.wordBank && (
        <div className="space-y-4">
          <div
            className="p-4 rounded border leading-loose"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
          >
            {sec.boxTitle && (
              <div className="font-bold text-center mb-3 pb-1.5 border-b" style={{ borderColor: theme.border }}>
                {sec.boxTitle}
              </div>
            )}
            <div className="leading-[2.25]">
              {sec.segments.map((seg, idx) => {
                if (seg.isBreak) return <br key={idx} />;
                if (seg.text !== undefined) {
                  return <span key={idx}>{renderAnnotatedText(seg.text, `${sec.id}-sd-${idx}`)}</span>;
                }
                if (seg.qId !== undefined) {
                  const qid = seg.qId;
                  const val = answers[String(qid)] ?? '';
                  const matchedWord = sec.wordBank!.find((w) => w.letter === val);
                  const isActiveTarget = activeDropQid === qid || activeQid === qid;

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isLocked}
                      data-qid-anchor={qid}
                      onDragOver={(e) => {
                        if (!isLocked) e.preventDefault();
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (isLocked) return;
                        const letter = e.dataTransfer.getData('text/plain');
                        if (letter) {
                          setAnswer(qid, letter);
                          setSelectedDragLetter(null);
                          setActiveDropQid(null);
                        }
                      }}
                      onClick={() => {
                        if (isLocked) return;
                        if (selectedDragLetter) {
                          setAnswer(qid, selectedDragLetter);
                          setSelectedDragLetter(null);
                          setActiveDropQid(null);
                        } else if (val) {
                          setAnswer(qid, '');
                          setActiveDropQid(qid);
                        } else {
                          setActiveDropQid((prev) => (prev === qid ? null : qid));
                          setActiveQid(qid);
                        }
                      }}
                      className="inline-flex items-center justify-center mx-1 px-2.5 py-0.5 min-w-[118px] rounded-[3px] border text-[13px] font-semibold transition-colors align-baseline"
                      style={{
                        backgroundColor: matchedWord ? theme.rowSelected : theme.inputBg,
                        borderColor: isActiveTarget ? '#418FC6' : theme.inputBorder,
                        borderStyle: matchedWord ? 'solid' : 'dashed',
                        color: theme.fg,
                      }}
                      title={matchedWord ? 'Click to clear' : 'Click or drop an option here'}
                    >
                      {matchedWord ? `${matchedWord.letter}. ${matchedWord.word}` : `${qid}  ?`}
                    </button>
                  );
                }
                return null;
              })}
            </div>
          </div>

          <div
            className="p-3.5 rounded border"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
          >
            {sec.bankTitle && (
              <p className="font-bold mb-2 text-[13px]">
                {sec.bankTitle}{' '}
                <span className="font-normal opacity-75">
                  (Drag onto a blank or click chip &rarr; click blank)
                </span>
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {(() => {
                const sectionUsedLetters = new Set(
                  sec.segments
                    .filter((s): s is { qId: number } => typeof s.qId === 'number')
                    .map((s) => answers[String(s.qId)] ?? '')
                    .filter(Boolean)
                );
                return sec.wordBank.map((wb) => {
                  const isUsed = sectionUsedLetters.has(wb.letter);
                  const isPicked = selectedDragLetter === wb.letter;
                  return (
                    <button
                      key={wb.letter}
                      type="button"
                      draggable={!isLocked}
                      disabled={isLocked}
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', wb.letter);
                        setSelectedDragLetter(wb.letter);
                      }}
                      onClick={() => {
                        if (isLocked) return;
                        if (activeDropQid !== null) {
                          setAnswer(activeDropQid, wb.letter);
                          setActiveDropQid(null);
                          setSelectedDragLetter(null);
                        } else {
                          setSelectedDragLetter((prev) => (prev === wb.letter ? null : wb.letter));
                        }
                      }}
                      className="px-2.5 py-1.5 rounded border text-[13px] font-medium transition-colors"
                      style={{
                        backgroundColor: isPicked ? '#418FC6' : theme.bg,
                        color: isPicked ? '#FFFFFF' : theme.fg,
                        borderColor: isPicked ? '#418FC6' : theme.border,
                        opacity: isUsed && !isPicked ? 0.55 : 1,
                      }}
                    >
                      <strong className="mr-1.5">{wb.letter}</strong>
                      {wb.word}
                    </button>
                  );
                });
              })()}
            </div>
          </div>

          {phase === 'review' &&
            sec.segments
              .filter((s): s is { qId: number } => typeof s.qId === 'number')
              .map((s) => (
                <div key={`rev-${s.qId}`}>
                  <span className="text-xs font-bold">Q{s.qId}:</span>
                  {renderReviewVerdict(s.qId)}
                </div>
              ))}
        </div>
      )}

      {/* Diagram Labelling */}
      {sec.type === 'diagram' && sec.diagramImage && sec.diagramLabels && (
        <div className="space-y-4">
          <div
            className="relative w-full max-w-[660px] mx-auto border rounded overflow-hidden bg-white"
            style={{ borderColor: theme.border }}
          >
            <img
              src={resolveAssetUrl(sec.diagramImage)}
              alt="Technical diagram"
              className="w-full h-auto block select-none"
              draggable={false}
            />
            {sec.diagramLabels.map((lbl) => {
              const val = answers[String(lbl.id)] ?? '';
              const wc = countAnswerWords(val);
              const overLimit = Boolean(sec.wordLimit && wc > sec.wordLimit);
              return (
                <input
                  key={lbl.id}
                  type="text"
                  value={val}
                  disabled={isLocked}
                  data-qid-anchor={lbl.id}
                  onFocus={() => setActiveQid(lbl.id)}
                  onChange={(e) => setAnswer(lbl.id, e.target.value)}
                  placeholder={String(lbl.id)}
                  aria-label={`Diagram question ${lbl.id}`}
                  style={{
                    position: 'absolute',
                    left: `${lbl.x}%`,
                    top: `${lbl.y}%`,
                    width: `${lbl.w}%`,
                    borderColor: overLimit ? '#E31837' : '#2563EB',
                  }}
                  className="px-1.5 py-0.5 text-center text-xs sm:text-sm font-semibold bg-white/95 text-slate-900 border-2 rounded-[3px] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#418FC6]"
                />
              );
            })}
          </div>

          {phase === 'review' && (
            <div className="space-y-2">
              {sec.diagramLabels.map((lbl) => (
                <div key={`rev-${lbl.id}`}>
                  <span className="text-xs font-bold">Q{lbl.id}:</span>
                  {renderReviewVerdict(lbl.id)}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Matching Headings */}
      {sec.type === 'matching-headings' && sec.headings && sec.headingSlots && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {sec.headingSlots.map((slot) => {
              const val = answers[String(slot.qNum)] ?? '';
              const matchedHeading = sec.headings!.find((h) => h.id === val);
              const isTarget = activeHeadingQid === slot.qNum || activeQid === slot.qNum;
              return (
                <button
                  key={slot.qNum}
                  type="button"
                  disabled={isLocked}
                  data-qid-anchor={slot.qNum}
                  onDragOver={(e) => {
                    if (!isLocked) e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (isLocked) return;
                    const hId =
                      e.dataTransfer.getData('text/heading') || e.dataTransfer.getData('text/plain');
                    if (hId) {
                      setAnswer(slot.qNum, hId);
                      setSelectedHeadingId(null);
                      setActiveHeadingQid(null);
                    }
                  }}
                  onClick={() => {
                    if (isLocked) return;
                    if (selectedHeadingId) {
                      setAnswer(slot.qNum, selectedHeadingId);
                      setSelectedHeadingId(null);
                      setActiveHeadingQid(null);
                    } else if (val) {
                      setAnswer(slot.qNum, '');
                      setActiveHeadingQid(slot.qNum);
                    } else {
                      setActiveHeadingQid((prev) => (prev === slot.qNum ? null : slot.qNum));
                      setActiveQid(slot.qNum);
                    }
                  }}
                  className="px-3 py-2 rounded border text-left text-[13px] transition-colors flex items-start gap-2"
                  style={{
                    backgroundColor: matchedHeading ? theme.rowSelected : theme.inputBg,
                    borderColor: isTarget ? '#418FC6' : theme.inputBorder,
                    borderStyle: matchedHeading ? 'solid' : 'dashed',
                    color: theme.fg,
                  }}
                >
                  <span className="font-bold shrink-0">
                    {slot.qNum} · {/^\d+$/.test(slot.letter) ? 'Section' : 'Paragraph'} {slot.letter}:
                  </span>
                  <span className="truncate">
                    {matchedHeading ? `${matchedHeading.id}. ${matchedHeading.text}` : 'Select heading'}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="p-3.5 rounded border space-y-2"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
          >
            <p className="font-bold text-[13px]">
              List of Headings{' '}
              <span className="font-normal opacity-75">
                (Drag onto a paragraph box on the left, or click a heading &rarr; click a paragraph slot)
              </span>
            </p>
            <div className="space-y-1.5">
              {(() => {
                const usedHeadingIds = new Set(
                  sec.headingSlots!.map((s) => answers[String(s.qNum)] ?? '').filter(Boolean)
                );
                return sec.headings!.map((h) => {
                  const isUsed = usedHeadingIds.has(h.id);
                  const isPicked = selectedHeadingId === h.id;
                  return (
                    <button
                      key={h.id}
                      type="button"
                      draggable={!isLocked}
                      disabled={isLocked}
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/heading', h.id);
                        e.dataTransfer.setData('text/plain', h.id);
                        setSelectedHeadingId(h.id);
                      }}
                      onClick={() => {
                        if (isLocked) return;
                        if (activeHeadingQid !== null) {
                          setAnswer(activeHeadingQid, h.id);
                          setActiveHeadingQid(null);
                          setSelectedHeadingId(null);
                        } else {
                          setSelectedHeadingId((prev) => (prev === h.id ? null : h.id));
                        }
                      }}
                      className="w-full text-left px-3 py-2 rounded border text-[13px] transition-colors flex items-baseline gap-2"
                      style={{
                        backgroundColor: isPicked ? '#418FC6' : theme.bg,
                        color: isPicked ? '#FFFFFF' : theme.fg,
                        borderColor: isPicked ? '#418FC6' : theme.border,
                        opacity: isUsed && !isPicked ? 0.5 : 1,
                      }}
                    >
                      <strong className="w-6 shrink-0">{h.id}</strong>
                      <span>{h.text}</span>
                    </button>
                  );
                });
              })()}
            </div>
          </div>

          {phase === 'review' && (
            <div className="space-y-2">
              {sec.headingSlots.map((slot) => (
                <div key={`rev-${slot.qNum}`}>
                  <span className="text-xs font-bold">
                    Q{slot.qNum} ({/^\d+$/.test(slot.letter) ? 'Section' : 'Paragraph'} {slot.letter}):
                  </span>
                  {renderReviewVerdict(slot.qNum)}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Multi-Select Checkboxes */}
      {sec.type === 'mcq-multi' && sec.multiItems && (
        <div className="space-y-6">
          {sec.multiItems.map((item, mIdx) => {
            const firstQ = item.questionIds[0];
            const lastQ = item.questionIds[item.questionIds.length - 1];
            const selectedSet = new Set(
              item.questionIds.map((qid) => answers[String(qid)] ?? '').filter(Boolean)
            );
            const atCap = selectedSet.size >= item.maxSelect;
            return (
              <div key={`multi-${mIdx}`} className="space-y-2">
                {item.questionIds.map((qid) => (
                  <span key={qid} data-qid-anchor={qid} className="block h-0 overflow-hidden" aria-hidden="true" />
                ))}
                <div className="font-semibold leading-snug flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-bold mr-2">
                      {firstQ}–{lastQ}
                    </span>
                    {renderAnnotatedText(item.prompt, `multi-${sec.id}-${mIdx}`)}
                  </div>
                  <span className="text-xs font-mono opacity-75">
                    {selectedSet.size}/{item.maxSelect} selected
                  </span>
                </div>
                <div className="border rounded overflow-hidden" style={{ borderColor: theme.border }}>
                  {item.options.map((opt) => {
                    const selected = selectedSet.has(opt.letter);
                    const disabledOpt = isLocked || (!selected && atCap);
                    return (
                      <button
                        key={opt.letter}
                        type="button"
                        disabled={disabledOpt}
                        onClick={() =>
                          toggleMultiOption(item.questionIds, item.answers, item.maxSelect, opt.letter)
                        }
                        className="w-full min-h-[43px] px-4 py-2 flex items-start gap-3 text-left border-b last:border-b-0 transition-colors text-[14px] disabled:opacity-60"
                        style={{
                          borderColor: theme.border,
                          backgroundColor: selected ? theme.rowSelected : theme.bg,
                          color: theme.fg,
                        }}
                      >
                        <span
                          className="w-4 h-4 mt-0.5 rounded-[2px] border flex items-center justify-center shrink-0"
                          style={{
                            borderColor: selected ? '#2563EB' : theme.inputBorder,
                            backgroundColor: selected ? '#2563EB' : 'transparent',
                          }}
                        >
                          {selected && (
                            <svg
                              className="w-3 h-3 text-white"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          )}
                        </span>
                        <span>
                          <strong className="mr-1.5">{opt.letter}</strong>
                          {opt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {phase === 'review' && (
                  <div className="space-y-1.5">
                    {item.questionIds.map((qid) => (
                      <div key={`rev-${qid}`}>
                        <span className="text-xs font-bold">Q{qid}:</span>
                        {renderReviewVerdict(qid)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Table Completion */}
      {sec.type === 'table' && sec.tableRows && (
        <div className="space-y-4">
          <div className="overflow-x-auto border rounded" style={{ borderColor: theme.border }}>
            {sec.tableTitle && (
              <div
                className="px-4 py-2.5 font-bold text-center border-b"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
              >
                {sec.tableTitle}
              </div>
            )}
            <table className="w-full border-collapse text-[14px]">
              {sec.tableHeaders && sec.tableHeaders.length > 0 && (
                <thead>
                  <tr style={{ backgroundColor: theme.cardBg, borderBottom: `1px solid ${theme.border}` }}>
                    {sec.tableHeaders.map((hdr, hIdx) => (
                      <th
                        key={hIdx}
                        className="p-2.5 text-left font-bold border-l first:border-l-0"
                        style={{ borderColor: theme.border }}
                      >
                        {hdr}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {sec.tableRows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b last:border-b-0"
                    style={{ borderColor: theme.border }}
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="p-3 align-top border-l first:border-l-0 space-y-1.5"
                        style={{ borderColor: theme.border }}
                      >
                        {cell.map((line, lIdx) => (
                          <div
                            key={lIdx}
                            className="flex flex-wrap items-baseline gap-1.5 leading-relaxed"
                          >
                            {line.bullet && <span className="font-bold mr-0.5">&bull;</span>}
                            {line.segments.map((seg, sIdx) => {
                              if (seg.qId !== undefined) {
                                return (
                                  <React.Fragment key={sIdx}>
                                    {renderInlineBlankInput(seg.qId, 125)}
                                  </React.Fragment>
                                );
                              }
                              if (seg.text !== undefined) {
                                return (
                                  <span
                                    key={sIdx}
                                    className={seg.bold ? 'font-bold' : undefined}
                                  >
                                    {renderAnnotatedText(
                                      seg.text,
                                      `${sec.id}-t-${rIdx}-${cIdx}-${lIdx}-${sIdx}`
                                    )}
                                  </span>
                                );
                              }
                              return null;
                            })}
                          </div>
                        ))}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {phase === 'review' && tableQuestionIds.length > 0 && (
            <div className="space-y-2">
              {tableQuestionIds.map((qid) => (
                <div key={`rev-tbl-${qid}`}>
                  <span className="text-xs font-bold">Q{qid}:</span>
                  {renderReviewVerdict(qid)}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Flowchart Completion */}
      {sec.type === 'flowchart' && sec.flowchartRows && (
        <div className="space-y-4">
          <div
            className="p-4 rounded border space-y-4"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
          >
            {sec.flowchartTitle && (
              <div className="font-bold text-center pb-2 border-b" style={{ borderColor: theme.border }}>
                {sec.flowchartTitle}
              </div>
            )}
            <div className="space-y-4">
              {sec.flowchartRows.map((row, rIdx) => {
                const isRtl = row.direction === 'rtl';
                return (
                  <React.Fragment key={rIdx}>
                    {rIdx > 0 && (
                      <div className="flex justify-center">
                        <span
                          aria-hidden="true"
                          className="text-lg font-bold opacity-70 leading-none select-none"
                        >
                          &darr;
                        </span>
                      </div>
                    )}
                    <div
                      className={`flex flex-col ${
                        isRtl ? 'sm:flex-row-reverse' : 'sm:flex-row'
                      } items-stretch justify-center gap-2.5`}
                    >
                      {row.steps.map((step, stIdx) => (
                        <React.Fragment key={stIdx}>
                          {stIdx > 0 && (
                            <div className="flex items-center justify-center shrink-0">
                              <span
                                aria-hidden="true"
                                className="text-base font-bold opacity-70 select-none sm:hidden"
                              >
                                &darr;
                              </span>
                              <span
                                aria-hidden="true"
                                className="hidden sm:inline text-base font-bold opacity-70 select-none"
                              >
                                {isRtl ? '←' : '→'}
                              </span>
                            </div>
                          )}
                          <div
                            className="flex-1 min-w-[175px] p-3 rounded border space-y-1.5 text-[14px]"
                            style={{
                              borderColor: theme.border,
                              backgroundColor: step.shaded ? theme.subBg : theme.bg,
                            }}
                          >
                            {step.title && <div className="font-bold">{step.title}</div>}
                            {step.lines.map((line, lIdx) => (
                              <div
                                key={lIdx}
                                className="flex flex-wrap items-baseline gap-1.5 leading-relaxed"
                              >
                                {line.bullet && <span className="font-bold mr-0.5">&bull;</span>}
                                {line.segments.map((seg, sgIdx) => {
                                  if (seg.qId !== undefined) {
                                    return (
                                      <React.Fragment key={sgIdx}>
                                        {renderInlineBlankInput(seg.qId, 118)}
                                      </React.Fragment>
                                    );
                                  }
                                  if (seg.text !== undefined) {
                                    return (
                                      <span
                                        key={sgIdx}
                                        className={seg.bold ? 'font-bold' : undefined}
                                      >
                                        {renderAnnotatedText(
                                          seg.text,
                                          `${sec.id}-fc-${rIdx}-${stIdx}-${lIdx}-${sgIdx}`
                                        )}
                                      </span>
                                    );
                                  }
                                  return null;
                                })}
                              </div>
                            ))}
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {phase === 'review' && flowchartQuestionIds.length > 0 && (
            <div className="space-y-2">
              {flowchartQuestionIds.map((qid) => (
                <div key={`rev-fc-${qid}`}>
                  <span className="text-xs font-bold">Q{qid}:</span>
                  {renderReviewVerdict(qid)}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
