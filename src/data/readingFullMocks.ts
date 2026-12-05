import { FULL_MOCK_EXPLANATIONS_PART_1 } from './readingFullMockExplanationsPart1';
import { FULL_MOCK_EXPLANATIONS_PART_2 } from './readingFullMockExplanationsPart2';
import { FULL_MOCK_EXPLANATIONS_BATCH_2A } from './readingFullMockExplanationsBatch2A';
import { FULL_MOCK_EXPLANATIONS_BATCH_2B } from './readingFullMockExplanationsBatch2B';
import { MOCK_PASSAGES_TEXT } from './mockPassagesText';
import { READING_FULL_MOCKS_DATA } from './readingFullMocksData';
import {
  QuestionExplanation,
  ReadingPassageTest,
  ReadingSection,
  getCorrectAnswerMap,
  isReadingAnswerCorrect,
} from './readingPassages';

export interface ReadingFullMockPassage {
  id: string;
  partNumber: 1 | 2 | 3;
  title: string;
  subtitle?: string;
  questionRangeLabel: string;
  questionIds: number[];
  paragraphs: { letter?: string; sectionHeading?: string; text: string }[];
  sections: ReadingSection[];
}

export interface ReadingFullMock {
  id: string;
  dayNumber: number;
  title: string;
  sourceLabel: string;
  durationMins: number;
  passages: [ReadingFullMockPassage, ReadingFullMockPassage, ReadingFullMockPassage];
  questionIds: number[];
  explanations: Record<number, QuestionExplanation>;
}

export const FULL_MOCK_EXPLANATIONS: Record<string, Record<number, QuestionExplanation>> = {
  ...FULL_MOCK_EXPLANATIONS_PART_1,
  ...FULL_MOCK_EXPLANATIONS_PART_2,
  ...FULL_MOCK_EXPLANATIONS_BATCH_2A,
  ...FULL_MOCK_EXPLANATIONS_BATCH_2B,
};

export function calcFullMockBand(score: number): number {
  if (score >= 39) return 9.0;
  if (score >= 37) return 8.5;
  if (score >= 35) return 8.0;
  if (score >= 33) return 7.5;
  if (score >= 30) return 7.0;
  if (score >= 27) return 6.5;
  if (score >= 23) return 6.0;
  if (score >= 19) return 5.5;
  if (score >= 15) return 5.0;
  if (score >= 13) return 4.5;
  return 4.0;
}

export const READING_FULL_MOCKS: ReadingFullMock[] = READING_FULL_MOCKS_DATA.map((skeleton) => {
  const passageTexts = MOCK_PASSAGES_TEXT[skeleton.id] ?? [];
  const passages = skeleton.passages.map((pSkel) => {
    const t = passageTexts.find((pt) => pt.partNumber === pSkel.partNumber);
    return {
      id: pSkel.id,
      partNumber: pSkel.partNumber,
      title: pSkel.title,
      subtitle: pSkel.subtitle ?? t?.subtitle,
      questionRangeLabel: pSkel.questionRangeLabel,
      questionIds: pSkel.questionIds,
      paragraphs: t?.paragraphs ?? [],
      sections: pSkel.sections,
    } satisfies ReadingFullMockPassage;
  }) as [ReadingFullMockPassage, ReadingFullMockPassage, ReadingFullMockPassage];

  const questionIds = passages.flatMap((p) => p.questionIds);
  const explanations = FULL_MOCK_EXPLANATIONS[skeleton.id] ?? {};

  return {
    id: skeleton.id,
    dayNumber: skeleton.dayNumber,
    title: skeleton.title,
    sourceLabel: skeleton.sourceLabel,
    durationMins: skeleton.durationMins,
    passages,
    questionIds,
    explanations,
  };
});

export interface FullMockAnswerEntry {
  answer: string;
  display: string;
  alt?: string[];
  partNumber: 1 | 2 | 3;
}

export function getFullMockAnswerMap(mock: ReadingFullMock): Record<number, FullMockAnswerEntry> {
  const result: Record<number, FullMockAnswerEntry> = {};
  for (const p of mock.passages) {
    const dummyPassage: ReadingPassageTest = {
      id: p.id,
      title: p.title,
      partNumber: p.partNumber,
      questionRangeLabel: p.questionRangeLabel,
      questionIds: p.questionIds,
      durationMins: 20,
      difficulty: 'Part 1 · Foundation',
      questionTypesSummary: [],
      paragraphs: p.paragraphs,
      sections: p.sections,
      explanations: mock.explanations,
    };
    const partMap = getCorrectAnswerMap(dummyPassage);
    for (const [k, val] of Object.entries(partMap)) {
      result[Number(k)] = {
        ...val,
        partNumber: p.partNumber,
      };
    }
  }
  return result;
}

export function gradeFullMock(mock: ReadingFullMock, answers: Record<string, string>) {
  const answerMap = getFullMockAnswerMap(mock);
  const partScores: Record<1 | 2 | 3, { score: number; total: number }> = {
    1: { score: 0, total: 0 },
    2: { score: 0, total: 0 },
    3: { score: 0, total: 0 },
  };
  let score = 0;
  const wrongIds: string[] = [];

  for (const p of mock.passages) {
    partScores[p.partNumber].total = p.questionIds.length;
    for (const qid of p.questionIds) {
      const entry = answerMap[qid];
      const userVal = answers[String(qid)] ?? '';
      if (entry && isReadingAnswerCorrect(entry.answer, userVal, entry.alt)) {
        score++;
        partScores[p.partNumber].score++;
      } else {
        wrongIds.push(String(qid));
      }
    }
  }

  return {
    score,
    total: mock.questionIds.length,
    band: calcFullMockBand(score),
    wrongIds,
    partScores,
  };
}
