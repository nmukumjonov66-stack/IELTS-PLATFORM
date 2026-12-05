export type ListeningQuestionType =
  | 'table'
  | 'notes'
  | 'sentence'
  | 'mcq'
  | 'mcq-multi'
  | 'map-radio'
  | 'drag-drop'
  | 'flowchart';

export type TextGapPart =
  | { type: 'text'; text: string; bold?: boolean; italic?: boolean }
  | { type: 'break' }
  | { type: 'gap'; qNum: number; prefix?: string; suffix?: string; wide?: boolean };

export interface ListeningTableCell {
  header?: boolean;
  colSpan?: number;
  parts: TextGapPart[];
}

export interface ListeningTableRow {
  cells: ListeningTableCell[];
}

export interface ListeningNotesGroup {
  heading?: string;
  items: {
    indent?: number;
    numbered?: number;
    noBullet?: boolean;
    parts: TextGapPart[];
  }[];
}

export interface ListeningMcqItem {
  qNum: number;
  prompt: string;
  options: { letter: string; text: string }[];
}

export interface ListeningMultiItem {
  qNums: number[];
  prompt: string;
  maxSelect: number;
  options: { letter: string; text: string }[];
}

export interface ListeningMapRow {
  qNum: number;
  label: string;
}

export interface ListeningDragDropRow {
  qNum?: number;
  label: string;
  fixedText?: string;
  prefixText?: string;
  suffixText?: string;
}

export interface ListeningFlowStep {
  qNum?: number;
  beforeText: string;
  afterText?: string;
}

export interface ListeningSection {
  id: string;
  partNumber: 1 | 2 | 3 | 4;
  questionRangeLabel: string;
  questionIds: number[];
  title?: string;
  instructions: string[];
  type: ListeningQuestionType;
  // table
  tableRows?: ListeningTableRow[];
  // notes / sentence
  notesGroups?: ListeningNotesGroup[];
  sentenceItems?: { qNum: number; parts: TextGapPart[] }[];
  // mcq
  mcqItems?: ListeningMcqItem[];
  // mcq-multi
  multiItems?: ListeningMultiItem[];
  // map-radio
  mapImageUrl?: string;
  mapImageAlt?: string;
  mapLetters?: string[];
  mapLegend?: { letter: string; label: string }[];
  mapRows?: ListeningMapRow[];
  mapStacked?: boolean;
  // drag-drop
  ddTargetsTitle?: string;
  ddBankTitle?: string;
  ddRows?: ListeningDragDropRow[];
  ddOptions?: { letter: string; text: string }[];
  ddFlowchart?: boolean;
  // flowchart (Mock 5 Q26-30 legend + flow steps + radio grid)
  flowLegend?: { letter: string; label: string }[];
  flowTitle?: string;
  flowSteps?: ListeningFlowStep[];
  flowRows?: ListeningMapRow[];
}

export interface ListeningPart {
  partNumber: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  questionIds: number[];
  sections: ListeningSection[];
}

export interface ListeningScriptSegment {
  text: string;
  qNums?: number[];
}

export interface ListeningScriptLine {
  id: string;
  speaker?: string;
  italic?: boolean;
  segments: ListeningScriptSegment[];
}

export interface ListeningScriptPart {
  partNumber: 1 | 2 | 3 | 4;
  title: string;
  lines: ListeningScriptLine[];
}

export interface ListeningQuestionExplanation {
  correctAnswerDisplay: string;
  en: string;
  uz: string;
  distractorNote: string;
  paraphraseMap: { q: string; p: string; uz: string }[];
  scriptQuote: string;
}

export interface ListeningMockTest {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  topics: string[];
  durationMins: number;
  audioUrl: string;
  hasMap: boolean;
  parts: [ListeningPart, ListeningPart, ListeningPart, ListeningPart];
  questionIds: number[];
  answerKey: Record<number, string>;
  multiGroups: { qNums: number[]; answer: string }[];
  script: ListeningScriptPart[];
  explanations: Record<number, ListeningQuestionExplanation>;
}
