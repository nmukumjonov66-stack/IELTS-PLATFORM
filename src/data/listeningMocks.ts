import type { ListeningMockTest } from './listeningTypes';
import { LISTENING_MOCK_SCRIPTS } from './listeningMockScripts';
import { LISTENING_EXPLANATIONS_PART_1 } from './listeningMockExplanationsPart1';
import { LISTENING_EXPLANATIONS_PART_2 } from './listeningMockExplanationsPart2';
import { LISTENING_MOCK_SCRIPTS_BATCH2_A } from './listeningMockScriptsBatch2A';
import { LISTENING_MOCK_SCRIPTS_BATCH2_B } from './listeningMockScriptsBatch2B';
import { LISTENING_EXPLANATIONS_BATCH2_A } from './listeningMockExplanationsBatch2A';
import { LISTENING_EXPLANATIONS_BATCH2_B } from './listeningMockExplanationsBatch2B';

export * from './listeningTypes';

export function calcListeningBand(score: number): number {
  if (score >= 39) return 9.0;
  if (score >= 37) return 8.5;
  if (score >= 35) return 8.0;
  if (score >= 32) return 7.5;
  if (score >= 30) return 7.0;
  if (score >= 26) return 6.5;
  if (score >= 23) return 6.0;
  if (score >= 18) return 5.5;
  if (score >= 16) return 5.0;
  if (score >= 13) return 4.5;
  if (score >= 10) return 4.0;
  if (score >= 8) return 3.5;
  if (score >= 6) return 3.0;
  if (score >= 4) return 2.5;
  if (score >= 2) return 2.0;
  if (score >= 1) return 1.5;
  return 0.0;
}

export function calcListeningBandScaled(score: number, total = 40): number {
  const scaled =
    total === 40 || total <= 0 ? score : Math.round((score * 40) / total);
  return calcListeningBand(scaled);
}

export function normalizeListeningText(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’‘`]/g, "'")
    .replace(/[£$%]/g, '')
    .replace(/(?<=\d),(?=\d)/g, '')
    .replace(/\.+$/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getListeningCorrectMap(mock: ListeningMockTest): Record<number, string> {
  return mock.answerKey;
}

export function isListeningAnswerCorrect(
  mock: ListeningMockTest,
  qNum: number,
  userRaw: string,
  allAnswers?: Record<string, string>
): boolean {
  const multi = mock.multiGroups.find((g) => g.qNums.includes(qNum));
  if (multi) {
    const rawFromGroup =
      (allAnswers &&
        (multi.qNums.map((q) => allAnswers[String(q)]).find((v) => v && v.trim()) ?? '')) ||
      userRaw;
    const selected = Array.from(
      new Set(
        rawFromGroup
          .split(',')
          .map((s) => s.trim().toUpperCase())
          .filter(Boolean)
      )
    );
    const expected = multi.answer
      .split(',')
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);

    const hits = selected.filter((ch) => expected.includes(ch)).length;
    const penalty = Math.max(0, selected.length - expected.length);
    const netCorrect = Math.max(0, hits - penalty);
    const idx = multi.qNums.indexOf(qNum);
    return idx >= 0 && idx < netCorrect;
  }

  const keyStr = mock.answerKey[qNum] ?? '';
  if (!keyStr) return false;
  const userNorm = normalizeListeningText(userRaw);
  if (!userNorm) return false;

  const accepted = keyStr.split('/').map((v) => normalizeListeningText(v));
  return accepted.includes(userNorm);
}

export interface GradedListeningMock {
  score: number;
  total: number;
  band: number;
  p1Score: number;
  p2Score: number;
  p3Score: number;
  p4Score: number;
  wrongIds: string[];
}

export function gradeListeningMock(
  mock: ListeningMockTest,
  answers: Record<string, string>
): GradedListeningMock {
  let score = 0;
  let p1Score = 0;
  let p2Score = 0;
  let p3Score = 0;
  let p4Score = 0;
  const wrongIds: string[] = [];

  const partNumberOf = new Map<number, 1 | 2 | 3 | 4>();
  for (const part of mock.parts) {
    for (const qid of part.questionIds) {
      partNumberOf.set(qid, part.partNumber);
    }
  }

  for (const qNum of mock.questionIds) {
    const userVal = answers[String(qNum)] ?? '';
    const ok = isListeningAnswerCorrect(mock, qNum, userVal, answers);
    if (ok) {
      score += 1;
      const pNum =
        partNumberOf.get(qNum) ??
        (qNum <= 10 ? 1 : qNum <= 20 ? 2 : qNum <= 30 ? 3 : 4);
      if (pNum === 1) p1Score += 1;
      else if (pNum === 2) p2Score += 1;
      else if (pNum === 3) p3Score += 1;
      else p4Score += 1;
    } else {
      wrongIds.push(String(qNum));
    }
  }

  const total = mock.questionIds.length;
  return {
    score,
    total,
    band: calcListeningBandScaled(score, total),
    p1Score,
    p2Score,
    p3Score,
    p4Score,
    wrongIds,
  };
}

const Q1_40 = Array.from({ length: 40 }, (_, i) => i + 1);
const Q1_10 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const Q11_20 = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
const Q21_30 = [21, 22, 23, 24, 25, 26, 27, 28, 29, 30];
const Q31_40 = [31, 32, 33, 34, 35, 36, 37, 38, 39, 40];

const LETTERS_AC = ['A', 'B', 'C'];
const LETTERS_AD = ['A', 'B', 'C', 'D'];
const LETTERS_AE = ['A', 'B', 'C', 'D', 'E'];
const LETTERS_AF = ['A', 'B', 'C', 'D', 'E', 'F'];
const LETTERS_AG = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
const LETTERS_AH = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const LETTERS_AI = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
const LETTERS_AJ = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

export const LISTENING_MOCKS: ListeningMockTest[] = [
  // =========================================================================
  // MOCK 1: Campgrounds / Bankside Cultural Complex / Pond Lesson / Māori Middens
  // =========================================================================
  {
    id: 'lmock-1',
    number: 1,
    title: 'IELTS Listening Mock Test 1',
    subtitle: 'Campgrounds · Bankside Cultural Complex Map · Animal Life Field Trip · Māori Middens',
    topics: ['Campgrounds', 'Bankside Complex Map', 'Field Trip', 'Māori Middens'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/edv/main/Audio%20(3).mp3',
    hasMap: true,
    questionIds: Q1_40,
    answerKey: {
      1: 'cafe/café',
      2: 'six months/6 months',
      3: 'coins',
      4: 'river/small river',
      5: 'cave/huge cave',
      6: 'cooking',
      7: 'water',
      8: 'Mountain',
      9: '275',
      10: 'Coolaby',
      11: 'B,D',
      12: 'B,D',
      13: 'A,C',
      14: 'A,C',
      15: 'I',
      16: 'E',
      17: 'B',
      18: 'G',
      19: 'C',
      20: 'A',
      21: 'B',
      22: 'A',
      23: 'B',
      24: 'C',
      25: 'A',
      26: 'D',
      27: 'E',
      28: 'G',
      29: 'B',
      30: 'C',
      31: 'axe/ax',
      32: 'bone',
      33: 'permit',
      34: 'road',
      35: 'migration',
      36: 'birds',
      37: 'lakes',
      38: 'rare',
      39: 'glass',
      40: 'soldiers',
    },
    multiGroups: [
      { qNums: [11, 12], answer: 'B,D' },
      { qNums: [13, 14], answer: 'A,C' },
    ],
    script: LISTENING_MOCK_SCRIPTS['lmock-1'],
    explanations: LISTENING_EXPLANATIONS_PART_1['lmock-1'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–10.',
        questionIds: Q1_10,
        sections: [
          {
            id: 'm1-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–10',
            questionIds: Q1_10,
            title: 'Campground Information',
            instructions: [
              'Complete the table below.',
              'Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
            ],
            type: 'table',
            tableRows: [
              {
                cells: [
                  { header: true, parts: [{ type: 'text', text: 'Name of campground' }] },
                  { header: true, parts: [{ type: 'text', text: 'Location' }] },
                  { header: true, parts: [{ type: 'text', text: 'Special features' }] },
                  { header: true, parts: [{ type: 'text', text: 'Other comments' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Diamond Head', bold: true }] },
                  { parts: [{ type: 'text', text: "It's near the beach." }] },
                  {
                    parts: [
                      { type: 'text', text: "Near the entrance, there's a " },
                      { type: 'gap', qNum: 1 },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'It can get busy – in summer, you need to book ' },
                      { type: 'gap', qNum: 2 },
                      { type: 'text', text: ' in advance.' },
                      { type: 'break' },
                      { type: 'gap', qNum: 3 },
                      { type: 'text', text: ' are necessary to use the washing machines but not the showers.' },
                    ],
                  },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Cedar Grove', bold: true }] },
                  {
                    parts: [
                      { type: 'text', text: "It's beside a " },
                      { type: 'gap', qNum: 4 },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: "Suitable for children. There's a large " },
                      { type: 'gap', qNum: 5 },
                      { type: 'text', text: ' to explore.' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'There are no sheltered facilities for ' },
                      { type: 'gap', qNum: 6 },
                      { type: 'break' },
                      { type: 'text', text: 'For safety, campers need to bring their own ' },
                      { type: 'gap', qNum: 7 },
                    ],
                  },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Wattle Ridge', bold: true }] },
                  {
                    parts: [
                      { type: 'text', text: "It's in a remote location, close to Wattle " },
                      { type: 'gap', qNum: 8 },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Guided tours by park rangers.' }] },
                  {
                    parts: [
                      { type: 'text', text: "It's " },
                      { type: 'gap', qNum: 9 },
                      { type: 'text', text: ' kilometres away from the city.' },
                      { type: 'break' },
                      { type: 'text', text: 'A good place to visit is ' },
                      { type: 'gap', qNum: 10 },
                      { type: 'text', text: ' Falls.' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 11–20.',
        questionIds: Q11_20,
        sections: [
          {
            id: 'm1-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Questions 11–12',
            questionIds: [11, 12],
            instructions: ['Choose TWO letters, A–E.'],
            type: 'mcq-multi',
            multiItems: [
              {
                qNums: [11, 12],
                maxSelect: 2,
                prompt: 'Which TWO things can visitors do at the new Dinosaur Exhibition?',
                options: [
                  { letter: 'A', text: 'climb on some of the models' },
                  { letter: 'B', text: 'stay overnight near the dinosaurs' },
                  { letter: 'C', text: 'help to make a model of a dinosaur' },
                  { letter: 'D', text: 'be in a movie with dinosaurs' },
                  { letter: 'E', text: 'watch some of the models moving' },
                ],
              },
            ],
          },
          {
            id: 'm1-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 13–14',
            questionIds: [13, 14],
            instructions: ['Choose TWO letters, A–E.'],
            type: 'mcq-multi',
            multiItems: [
              {
                qNums: [13, 14],
                maxSelect: 2,
                prompt: 'Which TWO things can visitors do in the International Art Exhibition?',
                options: [
                  { letter: 'A', text: 'take pictures of the works of art' },
                  { letter: 'B', text: 'vote for their favourite artwork' },
                  { letter: 'C', text: 'buy some of the works of art' },
                  { letter: 'D', text: 'see a range of sculptures' },
                  { letter: 'E', text: 'talk to one of the artists' },
                ],
              },
            ],
          },
          {
            id: 'm1-p2-s3',
            partNumber: 2,
            questionRangeLabel: 'Questions 15–20',
            questionIds: [15, 16, 17, 18, 19, 20],
            instructions: [
              'Label the map below.',
              'Choose the correct letter, A–I, next to questions 15–20.',
            ],
            type: 'map-radio',
            mapImageUrl:
              'https://raw.githubusercontent.com/jasurrkham1dov-blip/aswer/main/Bankside%20Cultural%20Complex%20Site%20Plan.png',
            mapImageAlt: 'Map of Bankside Cultural Complex with buildings labelled A to I',
            mapLetters: LETTERS_AI,
            mapRows: [
              { qNum: 15, label: 'Information Centre' },
              { qNum: 16, label: 'Library' },
              { qNum: 17, label: 'Museum' },
              { qNum: 18, label: 'Art Gallery' },
              { qNum: 19, label: 'Restaurant' },
              { qNum: 20, label: 'BBQ area' },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 21–30.',
        questionIds: Q21_30,
        sections: [
          {
            id: 'm1-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 21–25',
            questionIds: [21, 22, 23, 24, 25],
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 21,
                prompt: 'In preparation for the field trip, Andrew and Molly have',
                options: [
                  { letter: 'A', text: 'produced a letter.' },
                  { letter: 'B', text: 'received permission to visit a pond.' },
                  { letter: 'C', text: 'checked Health and Safety requirements.' },
                ],
              },
              {
                qNum: 22,
                prompt: 'Andrew and Molly have decided against giving worksheets on the field trip because',
                options: [
                  { letter: 'A', text: "they don't want the activity to be too structured." },
                  { letter: 'B', text: 'they want the children to focus on collecting specimens.' },
                  { letter: 'C', text: "they don't think there will be enough time." },
                ],
              },
              {
                qNum: 23,
                prompt: "In their third lesson, what's the purpose of the picture activity?",
                options: [
                  { letter: 'A', text: 'The children practise drawing and labelling.' },
                  { letter: 'B', text: 'The children identify the food chain in the pond.' },
                  { letter: 'C', text: 'The children learn the names of pond creatures.' },
                ],
              },
              {
                qNum: 24,
                prompt: 'Why does the professor suggest a follow-up activity?',
                options: [
                  { letter: 'A', text: 'to give the children speaking practice' },
                  { letter: 'B', text: 'to introduce the topic of mammals' },
                  { letter: 'C', text: 'to provide variation in the lesson' },
                ],
              },
              {
                qNum: 25,
                prompt: 'Andrew and Molly plan to use a movie instead of a live animal in the last lesson because it will be more',
                options: [
                  { letter: 'A', text: 'practical.' },
                  { letter: 'B', text: 'effective.' },
                  { letter: 'C', text: 'motivating.' },
                ],
              },
            ],
          },
          {
            id: 'm1-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 26–30',
            questionIds: [26, 27, 28, 29, 30],
            instructions: [
              'Complete the flow-chart below.',
              'Choose FIVE answers from the box and choose the correct letter, A–H, next to questions 26–30.',
            ],
            type: 'drag-drop',
            ddTargetsTitle: 'Plan for last lesson',
            ddBankTitle: 'Answers',
            ddRows: [
              { label: '(class)', fixedText: 'watch a movie' },
              { label: '(small groups)', fixedText: 'have a discussion' },
              { qNum: 26, label: '(class)' },
              { qNum: 27, label: '(pairs)' },
              { qNum: 28, label: '(class)' },
              { qNum: 29, label: '(individuals)' },
              { qNum: 30, label: '(individuals)' },
            ],
            ddOptions: [
              { letter: 'A', text: 'ask questions' },
              { letter: 'B', text: 'complete a worksheet' },
              { letter: 'C', text: 'do a drawing' },
              { letter: 'D', text: 'listen to the teachers' },
              { letter: 'E', text: 'make a list' },
              { letter: 'F', text: 'observe a live animal' },
              { letter: 'G', text: 'report ideas' },
              { letter: 'H', text: 'spell key words' },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 31–40.',
        questionIds: Q31_40,
        sections: [
          {
            id: 'm1-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 31–40',
            questionIds: Q31_40,
            title: 'Māori Middens',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: 'General information',
                items: [
                  { parts: [{ type: 'text', text: 'Midden: rubbish dump' }] },
                  { parts: [{ type: 'text', text: 'Studying middens in New Zealand reveals information' }] },
                ],
              },
              {
                heading: 'Contains',
                items: [
                  { parts: [{ type: 'text', text: 'Food scraps (mainly seashells)' }] },
                  { parts: [{ type: 'text', text: 'A broken ' }, { type: 'gap', qNum: 31 }] },
                  { parts: [{ type: 'text', text: 'Some hooks made of ' }, { type: 'gap', qNum: 32 }] },
                  { parts: [{ type: 'text', text: 'If you want to study a midden, you need to get a ' }, { type: 'gap', qNum: 33 }] },
                ],
              },
              {
                heading: 'Research findings',
                items: [
                  { parts: [{ type: 'text', text: 'Middens can be found on the beach, but erosion is important' }] },
                  {
                    parts: [
                      { type: 'text', text: 'It is hard to find a midden where a ' },
                      { type: 'gap', qNum: 34 },
                      { type: 'text', text: ' is being built' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'It can offer information on the ' },
                      { type: 'gap', qNum: 35 },
                      { type: 'text', text: ' pattern of those Māori' },
                    ],
                  },
                ],
              },
              {
                heading: 'Dietary habit',
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'Early Māori ate ' },
                      { type: 'gap', qNum: 36 },
                      { type: 'text', text: ' (very fatty)' },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Later Māori ate fish (not fatty)' }] },
                ],
              },
              {
                heading: 'More findings',
                items: [
                  { parts: [{ type: 'text', text: 'Shell middens can be found close to the beaches and ' }, { type: 'gap', qNum: 37 }] },
                  { parts: [{ type: 'text', text: 'Middens can be found in the South Island, but are very ' }, { type: 'gap', qNum: 38 }] },
                  {
                    parts: [
                      { type: 'text', text: 'European middens contained ' },
                      { type: 'gap', qNum: 39 },
                      { type: 'text', text: ' objects' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'Large European middens were found in the places where ' },
                      { type: 'gap', qNum: 40 },
                      { type: 'text', text: ' stayed' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MOCK 2: Drama Workshop / Johnson Jones / Debate / Crisis Communication Theory
  // =========================================================================
  {
    id: 'lmock-2',
    number: 2,
    title: 'IELTS Listening Mock Test 2',
    subtitle: 'Drama Workshop Booking · Johnson Jones Partnership · Student Debate · Crisis Theory',
    topics: ['Drama Workshop', 'Johnson Jones', 'Student Debate', 'Crisis Theory'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/wer/main/mix_40m25s.mp3',
    hasMap: false,
    questionIds: Q1_40,
    answerKey: {
      1: 'Creswick',
      2: 'Theatre/Theater',
      3: 'Place',
      4: 'waitress',
      5: '13th June/13 June/June 13th/June 13/13.06',
      6: '5.30/5:30/530',
      7: 'milk',
      8: 'comic',
      9: 'internet',
      10: 'leaflet',
      11: 'B',
      12: 'A',
      13: 'C',
      14: 'B',
      15: 'C',
      16: 'C',
      17: 'F',
      18: 'B',
      19: 'A',
      20: 'G',
      21: 'C',
      22: 'A',
      23: 'B',
      24: 'A',
      25: 'C',
      26: 'A',
      27: 'B',
      28: 'D',
      29: 'A',
      30: 'C',
      31: 'logic',
      32: 'guess',
      33: 'rumour/rumor',
      34: 'mistake',
      35: 'action',
      36: 'proof/evidence',
      37: 'negative',
      38: 'threat',
      39: 'apology',
      40: 'compensation',
    },
    multiGroups: [],
    script: LISTENING_MOCK_SCRIPTS['lmock-2'],
    explanations: LISTENING_EXPLANATIONS_PART_1['lmock-2'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–10.',
        questionIds: Q1_10,
        sections: [
          {
            id: 'm2-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–10',
            questionIds: Q1_10,
            title: 'Booking a residential workshop',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD AND/OR A NUMBER for each answer.',
            ],
            type: 'table',
            tableRows: [
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Course required:' }] },
                  { parts: [{ type: 'text', text: 'drama workshop' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Full name of participant:' }] },
                  { parts: [{ type: 'text', text: 'Jan ' }, { type: 'gap', qNum: 1 }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Previous course attended:' }] },
                  { parts: [{ type: 'text', text: 'Writing for the ' }, { type: 'gap', qNum: 2 }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Address:' }] },
                  { parts: [{ type: 'text', text: '20, Gregory ' }, { type: 'gap', qNum: 3 }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Current occupation:' }] },
                  { parts: [{ type: 'gap', qNum: 4 }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Date chosen course begins:' }] },
                  { parts: [{ type: 'gap', qNum: 5 }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Estimated arrival time:' }] },
                  { parts: [{ type: 'gap', qNum: 6 }, { type: 'text', text: ' pm' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Special dietary requests:' }] },
                  { parts: [{ type: 'text', text: 'no ' }, { type: 'gap', qNum: 7 }, { type: 'text', text: ' products' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Preferred afternoon course:' }] },
                  { parts: [{ type: 'gap', qNum: 8 }, { type: 'text', text: ' work' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'First source of course information:' }] },
                  { parts: [{ type: 'gap', qNum: 9 }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Pre-course material requested:' }] },
                  {
                    parts: [
                      { type: 'text', text: 'the ' },
                      { type: 'gap', qNum: 10 },
                      { type: 'text', text: ' mentioned in the publicity' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 11–20.',
        questionIds: Q11_20,
        sections: [
          {
            id: 'm2-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Questions 11–15',
            questionIds: [11, 12, 13, 14, 15],
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 11,
                prompt: 'What does Mark say first attracts people to working for Johnson Jones?',
                options: [
                  { letter: 'A', text: 'the pay' },
                  { letter: 'B', text: 'the staff discount' },
                  { letter: 'C', text: 'the working hours' },
                ],
              },
              {
                qNum: 12,
                prompt: "Mark says the company is one of the country's most successful retailers because it",
                options: [
                  { letter: 'A', text: 'is focused on long-term planning.' },
                  { letter: 'B', text: 'provides excellent customer service.' },
                  { letter: 'C', text: 'offers value for money.' },
                ],
              },
              {
                qNum: 13,
                prompt: 'Mark says that because Johnson Jones is a partnership, the staff',
                options: [
                  { letter: 'A', text: 'are better trained.' },
                  { letter: 'B', text: 'have better job security.' },
                  { letter: 'C', text: 'are given more responsibility.' },
                ],
              },
              {
                qNum: 14,
                prompt: 'What is the typical annual bonus that partners receive?',
                options: [
                  { letter: 'A', text: '8%' },
                  { letter: 'B', text: '15%' },
                  { letter: 'C', text: '20%' },
                ],
              },
              {
                qNum: 15,
                prompt: 'To qualify for the leisure and holiday facilities, partners must have worked for the company for',
                options: [
                  { letter: 'A', text: 'one year.' },
                  { letter: 'B', text: 'six months.' },
                  { letter: 'C', text: 'three months.' },
                ],
              },
            ],
          },
          {
            id: 'm2-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 16–20',
            questionIds: [16, 17, 18, 19, 20],
            instructions: [
              'What information is given about each of the following staff holiday centres?',
              'Choose FIVE answers from the box and choose the correct letter, A–G, next to questions 16–20.',
            ],
            type: 'drag-drop',
            ddTargetsTitle: 'Staff Holiday Centres',
            ddBankTitle: 'Information',
            ddRows: [
              { qNum: 16, label: 'The Grange' },
              { qNum: 17, label: 'Meadow House' },
              { qNum: 18, label: 'Coombe Manor' },
              { qNum: 19, label: 'The Barn' },
              { qNum: 20, label: 'The Stable' },
            ],
            ddOptions: [
              { letter: 'A', text: 'available for celebrations and parties' },
              { letter: 'B', text: 'suitable for families with children' },
              { letter: 'C', text: 'regularly used by senior management' },
              { letter: 'D', text: "also supplies food to the company's supermarkets" },
              { letter: 'E', text: 'spa facilities available' },
              { letter: 'F', text: "similar to being in someone's home" },
              { letter: 'G', text: 'good for short breaks' },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 21–30.',
        questionIds: Q21_30,
        sections: [
          {
            id: 'm2-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 21–26',
            questionIds: [21, 22, 23, 24, 25, 26],
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 21,
                prompt: 'Why is Fiona keen to organise a debate?',
                options: [
                  { letter: 'A', text: 'She has attended debates while at secondary school.' },
                  { letter: 'B', text: 'She organised debating with a friend.' },
                  { letter: 'C', text: 'She has talked about debating with Daniel.' },
                ],
              },
              {
                qNum: 22,
                prompt: 'Fiona says that an advantage of debating is that it can',
                options: [
                  { letter: 'A', text: 'help students to form opinions.' },
                  { letter: 'B', text: "improve students' listening skills." },
                  { letter: 'C', text: "develop students' self-confidence." },
                ],
              },
              {
                qNum: 23,
                prompt: 'How will the debate topic be selected?',
                options: [
                  { letter: 'A', text: 'Daniel and Fiona will ask the lecturer to choose one from a list.' },
                  { letter: 'B', text: "The other students will select one of Daniel and Fiona's suggestions." },
                  { letter: 'C', text: 'Daniel and Fiona will collect suggestions from the other students.' },
                ],
              },
              {
                qNum: 24,
                prompt: 'Daniel and Fiona think one key to a successful debate is for students to',
                options: [
                  { letter: 'A', text: 'have a topic that really involves them.' },
                  { letter: 'B', text: 'plan their speech carefully.' },
                  { letter: 'C', text: 'be given positions to defend.' },
                ],
              },
              {
                qNum: 25,
                prompt: 'Daniel thinks it would be good for the students to be in two teams because it would',
                options: [
                  { letter: 'A', text: 'give everyone a chance to speak.' },
                  { letter: 'B', text: 'help students with less confidence.' },
                  { letter: 'C', text: 'share out the preparation required.' },
                ],
              },
              {
                qNum: 26,
                prompt: 'What does the lecturer agree to do after the debate?',
                options: [
                  { letter: 'A', text: "make comments on students' written work." },
                  { letter: 'B', text: 'help Daniel and Fiona to write a report.' },
                  { letter: 'C', text: 'set the students an essay on a different topic.' },
                ],
              },
            ],
          },
          {
            id: 'm2-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 27–30',
            questionIds: [27, 28, 29, 30],
            instructions: [
              'What will Daniel and Fiona do at the meeting to help students with debate?',
              'Choose FOUR answers from the box and choose the correct letter, A–F, next to questions 27–30.',
            ],
            type: 'drag-drop',
            ddTargetsTitle: 'Aspects of a debate',
            ddBankTitle: 'Actions at the meeting',
            ddRows: [
              { qNum: 27, label: 'understanding debating procedures' },
              { qNum: 28, label: 'using body language' },
              { qNum: 29, label: 'accessing resources' },
              { qNum: 30, label: 'asking and answering questions' },
            ],
            ddOptions: [
              { letter: 'A', text: 'ask for suggestions' },
              { letter: 'B', text: 'give a handout of key points' },
              { letter: 'C', text: 'write on the board' },
              { letter: 'D', text: 'provide a photocopy of an article' },
              { letter: 'E', text: 'recommend a textbook' },
              { letter: 'F', text: 'give a demonstration' },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 31–40.',
        questionIds: Q31_40,
        sections: [
          {
            id: 'm2-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 31–40',
            questionIds: Q31_40,
            title: 'Crisis Communication Theory',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: 'Why do we need theory?',
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'Some people think using ' },
                      { type: 'gap', qNum: 31 },
                      { type: 'text', text: ' is better than theory' },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'But a lot of advice is simply a ' }, { type: 'gap', qNum: 32 }] },
                ],
              },
              {
                heading: 'Types of crisis',
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'The organisation can be a victim – e.g. due to a ' },
                      { type: 'gap', qNum: 33 },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Crisis can be accidental – caused by external factors' }] },
                  {
                    parts: [
                      { type: 'text', text: 'Crisis can be preventable – resulting from a ' },
                      { type: 'gap', qNum: 34 },
                      { type: 'text', text: ' in the organisation' },
                    ],
                  },
                ],
              },
              {
                heading: 'Suggested response for all crises',
                items: [
                  { parts: [{ type: 'text', text: 'Give information to prevent any more damage' }] },
                  {
                    parts: [
                      { type: 'text', text: 'Communicate what ' },
                      { type: 'gap', qNum: 35 },
                      { type: 'text', text: ' is to be taken' },
                    ],
                  },
                ],
              },
              {
                heading: "Strategies to influence people's thinking",
                items: [
                  { parts: [{ type: 'text', text: 'Diminish the crisis' }] },
                  {
                    indent: 1,
                    parts: [
                      { type: 'text', text: 'Provide ' },
                      { type: 'gap', qNum: 36 },
                      { type: 'text', text: ' that the crisis is not so bad' },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Give excuses for the crisis' }] },
                  { indent: 1, parts: [{ type: 'text', text: 'Highlight that it was not intentional' }] },
                ],
              },
              {
                heading: "Protecting the organisation's reputation",
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'Initial objective is to lessen ' },
                      { type: 'gap', qNum: 37 },
                      { type: 'text', text: ' opinions' },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Rebuild strategies are important when' }] },
                  {
                    indent: 1,
                    parts: [
                      { type: 'text', text: 'there is a serious ' },
                      { type: 'gap', qNum: 38 },
                      { type: 'text', text: " to the organisation's reputation" },
                    ],
                  },
                  { indent: 1, parts: [{ type: 'text', text: 'the impact of the crisis needs lessening' }] },
                  {
                    parts: [
                      { type: 'text', text: 'Things can be improved by providing an ' },
                      { type: 'gap', qNum: 39 },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'In serious cases, ' },
                      { type: 'gap', qNum: 40 },
                      { type: 'text', text: ' is usually offered' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MOCK 3: Interstate Moves / Josef Nakash / Green Innovations + Diagram / Peer Observation
  // =========================================================================
  {
    id: 'lmock-3',
    number: 3,
    title: 'IELTS Listening Mock Test 3',
    subtitle: 'Interstate Moves · Photographer Josef Nakash · Treadle Pump Diagram · Peer Observation',
    topics: ['Interstate Moves', 'Josef Nakash', 'Treadle Pump Diagram', 'Peer Observation'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/test-6-9/main/listening-test-35%20(1).mp3',
    hasMap: true,
    questionIds: Q1_40,
    answerKey: {
      1: 'work',
      2: 'Somerton',
      3: 'three/3',
      4: 'flat',
      5: 'north',
      6: 'park',
      7: 'pool',
      8: '650',
      9: 'December 15th/December 15/15 December/15th December',
      10: 'hotel',
      11: 'B',
      12: 'B',
      13: 'C',
      14: 'B',
      15: 'C',
      16: 'A',
      17: 'B,C',
      18: 'B,C',
      19: 'C,E',
      20: 'C,E',
      21: 'F',
      22: 'B',
      23: 'E',
      24: 'C',
      25: 'G',
      26: 'E',
      27: 'G',
      28: 'C',
      29: 'F',
      30: 'B',
      31: 'manager',
      32: 'email/emails/e-mail',
      33: 'video',
      34: 'reading',
      35: 'materials',
      36: 'timetable',
      37: 'circle',
      38: 'translation',
      39: 'spelling',
      40: 'trust',
    },
    multiGroups: [
      { qNums: [17, 18], answer: 'B,C' },
      { qNums: [19, 20], answer: 'C,E' },
    ],
    script: LISTENING_MOCK_SCRIPTS['lmock-3'],
    explanations: LISTENING_EXPLANATIONS_PART_1['lmock-3'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–10.',
        questionIds: Q1_10,
        sections: [
          {
            id: 'm3-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–10',
            questionIds: Q1_10,
            title: 'Interstate Moves Made Easy',
            instructions: [
              'Complete the form below.',
              'Write ONE WORD AND/OR A NUMBER for each answer.',
            ],
            type: 'table',
            tableRows: [
              {
                cells: [{ header: true, colSpan: 2, parts: [{ type: 'text', text: 'Customer Information' }] }],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Name:' }] },
                  { parts: [{ type: 'text', text: 'Anne' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'gap', qNum: 1 }, { type: 'text', text: ' phone:' }] },
                  { parts: [{ type: 'text', text: '0427 139 684' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Destination:' }] },
                  { parts: [{ type: 'text', text: 'Sydney' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Moving from:' }] },
                  { parts: [{ type: 'gap', qNum: 2 }, { type: 'text', text: ', Western Australia' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'No. of people:' }] },
                  {
                    parts: [
                      { type: 'text', text: 'two adults, one child (almost ' },
                      { type: 'gap', qNum: 3 },
                      { type: 'text', text: ' years old)' },
                    ],
                  },
                ],
              },
              {
                cells: [{ header: true, colSpan: 2, parts: [{ type: 'text', text: 'Rental Accommodation' }] }],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Type of accommodation:' }] },
                  { parts: [{ type: 'gap', qNum: 4 }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Location:' }] },
                  { parts: [{ type: 'text', text: 'in the ' }, { type: 'gap', qNum: 5 }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'No. of bedrooms:' }] },
                  { parts: [{ type: 'text', text: 'four' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Special requirements:' }] },
                  {
                    parts: [
                      { type: 'text', text: 'close to a ' },
                      { type: 'gap', qNum: 6 },
                      { type: 'break' },
                      { type: 'text', text: 'would like a ' },
                      { type: 'gap', qNum: 7 },
                    ],
                  },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Rent:' }] },
                  {
                    parts: [
                      { type: 'text', text: 'prepared to pay a maximum of ' },
                      { type: 'gap', qNum: 8, prefix: '$' },
                      { type: 'text', text: ' per week' },
                    ],
                  },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Moving-in date:' }] },
                  { parts: [{ type: 'text', text: 'by ' }, { type: 'gap', qNum: 9 }] },
                ],
              },
              {
                cells: [{ header: true, colSpan: 2, parts: [{ type: 'text', text: 'Other Information' }] }],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: '' }] },
                  {
                    parts: [
                      { type: 'text', text: 'Organise a ' },
                      { type: 'gap', qNum: 10 },
                      { type: 'text', text: ' for August 31st' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 11–20.',
        questionIds: Q11_20,
        sections: [
          {
            id: 'm3-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Questions 11–16',
            questionIds: [11, 12, 13, 14, 15, 16],
            title: 'Photographer: Josef Nakash',
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 11,
                prompt: 'Nakash became a photographer thanks to',
                options: [
                  { letter: 'A', text: 'his father.' },
                  { letter: 'B', text: 'his uncle.' },
                  { letter: 'C', text: 'his brother.' },
                ],
              },
              {
                qNum: 12,
                prompt: 'The guide was surprised to find out that Nakash',
                options: [
                  { letter: 'A', text: 'often preferred to take photos at night.' },
                  { letter: 'B', text: "always lit a subject's hands carefully." },
                  { letter: 'C', text: 'relied completely on natural daylight.' },
                ],
              },
              {
                qNum: 13,
                prompt: "The guide believes that Nakash's portraits prove that he was good at",
                options: [
                  { letter: 'A', text: 'getting people to relax.' },
                  { letter: 'B', text: 'showing people at their best.' },
                  { letter: 'C', text: "revealing a person's real character." },
                ],
              },
              {
                qNum: 14,
                prompt: 'Nakash became famous when he photographed',
                options: [
                  { letter: 'A', text: 'a film star.' },
                  { letter: 'B', text: 'a politician.' },
                  { letter: 'C', text: 'a sportsperson.' },
                ],
              },
              {
                qNum: 15,
                prompt: "The story which the guide tells about Nakash's daughter reveals that Nakash",
                options: [
                  { letter: 'A', text: 'never wanted her to be a photographer.' },
                  { letter: 'B', text: 'held very traditional family values.' },
                  { letter: 'C', text: 'placed great value on education.' },
                ],
              },
              {
                qNum: 16,
                prompt: "In the guide's opinion, what type of photography was Nakash best at?",
                options: [
                  { letter: 'A', text: 'landscape' },
                  { letter: 'B', text: 'architecture' },
                  { letter: 'C', text: 'portraits' },
                ],
              },
            ],
          },
          {
            id: 'm3-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 17–18',
            questionIds: [17, 18],
            instructions: ['Choose TWO letters, A–E.'],
            type: 'mcq-multi',
            multiItems: [
              {
                qNums: [17, 18],
                maxSelect: 2,
                prompt: 'Which TWO groups of photographs does the guide particularly recommend?',
                options: [
                  { letter: 'A', text: 'children playing with water' },
                  { letter: 'B', text: 'birds in flight' },
                  { letter: 'C', text: 'street scenes' },
                  { letter: 'D', text: 'wild flowers' },
                  { letter: 'E', text: 'people with animals' },
                ],
              },
            ],
          },
          {
            id: 'm3-p2-s3',
            partNumber: 2,
            questionRangeLabel: 'Questions 19–20',
            questionIds: [19, 20],
            instructions: ['Choose TWO letters, A–E.'],
            type: 'mcq-multi',
            multiItems: [
              {
                qNums: [19, 20],
                maxSelect: 2,
                prompt: "Which TWO difficulties did the gallery have when they first acquired Nakash's photographs?",
                options: [
                  { letter: 'A', text: 'They were not sure how to group the photographs.' },
                  { letter: 'B', text: 'Several photographs needed framing.' },
                  { letter: 'C', text: 'They were unsure how to maintain damaged photographs.' },
                  { letter: 'D', text: 'The gallery did not have enough space.' },
                  { letter: 'E', text: 'There was too much daylight in the room.' },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 21–30.',
        questionIds: Q21_30,
        sections: [
          {
            id: 'm3-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 21–25',
            questionIds: [21, 22, 23, 24, 25],
            instructions: [
              "In the students' opinion, what is the main impact of each of the following 'green' innovations?",
              'Choose FIVE answers from the box and choose the correct letter, A–G, next to questions 21–25.',
            ],
            type: 'drag-drop',
            ddTargetsTitle: "'Green' innovations",
            ddBankTitle: 'Main impacts',
            ddRows: [
              { qNum: 21, label: 'Solar-powered water pump' },
              { qNum: 22, label: 'School building design' },
              { qNum: 23, label: 'Cooking stove' },
              { qNum: 24, label: 'Treadle pump' },
              { qNum: 25, label: 'Solar light' },
            ],
            ddOptions: [
              { letter: 'A', text: 'reduces waste' },
              { letter: 'B', text: 'reduces reliance on imports' },
              { letter: 'C', text: 'saves time' },
              { letter: 'D', text: 'can be transported by air' },
              { letter: 'E', text: 'improves health' },
              { letter: 'F', text: 'increases incomes' },
              { letter: 'G', text: 'increases safety' },
            ],
          },
          {
            id: 'm3-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 26–30',
            questionIds: [26, 27, 28, 29, 30],
            instructions: [
              'Label the diagram below.',
              'Choose the correct letter, A–H, next to questions 26–30.',
            ],
            type: 'map-radio',
            mapImageUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/mapshr/main/PXz4V.jpg',
            mapImageAlt: 'Diagram of an irrigation machine with parts labelled A to H',
            mapLetters: LETTERS_AH,
            mapStacked: true,
            mapRows: [
              { qNum: 26, label: 'inlet pipe' },
              { qNum: 27, label: 'sprinkler attachment point' },
              { qNum: 28, label: 'piston' },
              { qNum: 29, label: 'cylinder' },
              { qNum: 30, label: 'foot pedal' },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 31–40.',
        questionIds: Q31_40,
        sections: [
          {
            id: 'm3-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 31–40',
            questionIds: Q31_40,
            title: 'Language teaching: peer observation project',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                items: [
                  { parts: [{ type: 'text', text: 'Students need to know about the culture of the country they want to study in.' }] },
                  { parts: [{ type: 'text', text: 'The speaker received help from her ' }, { type: 'gap', qNum: 31 }] },
                ],
              },
              {
                heading: 'Method',
                items: [
                  { parts: [{ type: 'text', text: 'The speaker worked with a university teacher from China.' }] },
                  {
                    parts: [
                      { type: 'text', text: 'The teachers used ' },
                      { type: 'gap', qNum: 32 },
                      { type: 'text', text: ' to introduce themselves.' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'The teachers were able to access a ' },
                      { type: 'gap', qNum: 33 },
                      { type: 'text', text: " of each other's lesson on a website." },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'The teachers decided to both focus on the same skill and chose ' },
                      { type: 'gap', qNum: 34 },
                      { type: 'text', text: ' lessons.' },
                    ],
                  },
                ],
              },
              {
                heading: 'Findings',
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'In feedback, the teachers focused most on the quality of the ' },
                      { type: 'gap', qNum: 35 },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'The teachers said constraints due to the ' },
                      { type: 'gap', qNum: 36 },
                      { type: 'text', text: ' affected their teaching.' },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'There were many differences between the teaching in Scotland and China, e.g.' }] },
                  {
                    indent: 1,
                    numbered: 1,
                    parts: [
                      { type: 'text', text: 'classroom layout: in Scotland, the students sat in a ' },
                      { type: 'gap', qNum: 37 },
                    ],
                  },
                  {
                    indent: 1,
                    numbered: 2,
                    parts: [
                      { type: 'text', text: 'content: the Scottish teacher used more ' },
                      { type: 'gap', qNum: 38 },
                      { type: 'text', text: ' in class' },
                    ],
                  },
                  {
                    indent: 1,
                    numbered: 3,
                    parts: [
                      { type: 'text', text: 'the Chinese teacher did more ' },
                      { type: 'gap', qNum: 39 },
                      { type: 'text', text: ' in class' },
                    ],
                  },
                ],
              },
              {
                heading: 'Conclusion',
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'The speaker says the research is worthwhile, but teachers must have ' },
                      { type: 'gap', qNum: 40 },
                      { type: 'text', text: ' in one another.' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MOCK 4: Medical Consultation / Oceanic Island / Food Research / Fossil Park
  // =========================================================================
  {
    id: 'lmock-4',
    number: 4,
    title: 'IELTS Listening Mock Test 4',
    subtitle: 'Medical Consultation · Oceanic Island & Davison Park · Food Research · Fossil Park',
    topics: ['Consultation', 'Oceanic Island', 'Food Research', 'Fossil Park'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/tesgt/main/listening-test-37%20(1).mp3',
    hasMap: false,
    questionIds: Q1_40,
    answerKey: {
      1: 'Atkinson',
      2: 'EL14 2BF/EL142BF/EL14-2BF',
      3: "Queens/Queen's/Queen",
      4: '1986',
      5: '5/five',
      6: 'flashing',
      7: 'bright',
      8: 'Central',
      9: 'screen',
      10: 'strain',
      11: 'A',
      12: 'B',
      13: 'C',
      14: 'families/family',
      15: 'feed the animals/feed animals',
      16: 'adults',
      17: '50 years/fifty years/50',
      18: 'C,E,G',
      19: 'C,E,G',
      20: 'C,E,G',
      21: 'A',
      22: 'B',
      23: 'C',
      24: 'A',
      25: 'B',
      26: 'A',
      27: 'C',
      28: 'B',
      29: 'E',
      30: 'D',
      31: 'preserved',
      32: 'trace',
      33: 'buried',
      34: 'minerals',
      35: 'exhibitions/exhibition',
      36: 'affordable',
      37: 'dimensions/dimension',
      38: 'rocks',
      39: 'images',
      40: 'sediments',
    },
    multiGroups: [{ qNums: [18, 19, 20], answer: 'C,E,G' }],
    script: LISTENING_MOCK_SCRIPTS['lmock-4'],
    explanations: LISTENING_EXPLANATIONS_PART_2['lmock-4'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–10.',
        questionIds: Q1_10,
        sections: [
          {
            id: 'm4-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–10',
            questionIds: Q1_10,
            title: 'Consultation',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD AND/OR A NUMBER for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: 'Patient Information',
                items: [
                  { parts: [{ type: 'text', text: 'Name: Anu ' }, { type: 'gap', qNum: 1 }] },
                  { parts: [{ type: 'text', text: 'Post code: ' }, { type: 'gap', qNum: 2 }] },
                  { parts: [{ type: 'text', text: 'Current address: ' }, { type: 'gap', qNum: 3 }, { type: 'text', text: ' Avenue' }] },
                  { parts: [{ type: 'text', text: 'Birthday: October 1st ' }, { type: 'gap', qNum: 4 }] },
                  { parts: [{ type: 'text', text: 'Phone number: 875934' }] },
                ],
              },
              {
                heading: 'Health Condition',
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'Background: illness has lasted for ' },
                      { type: 'gap', qNum: 5 },
                      { type: 'text', text: ' days' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'Symptom: sees ' },
                      { type: 'gap', qNum: 6 },
                      { type: 'text', text: ' lights' },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Possible cause: the room was too ' }, { type: 'gap', qNum: 7 }] },
                  { parts: [{ type: 'text', text: 'Previous hospital: ' }, { type: 'gap', qNum: 8 }, { type: 'text', text: ' Hospital' }] },
                ],
              },
              {
                heading: 'Suggestions',
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'Have a good rest after staring at a ' },
                      { type: 'gap', qNum: 9 },
                      { type: 'text', text: ' for a long time' },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Use some medicine to ease eye ' }, { type: 'gap', qNum: 10 }] },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 11–20.',
        questionIds: Q11_20,
        sections: [
          {
            id: 'm4-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Questions 11–13',
            questionIds: [11, 12, 13],
            title: 'Oceanic Island Travelling',
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 11,
                prompt: 'Where is the information board?',
                options: [
                  { letter: 'A', text: 'at the reception' },
                  { letter: 'B', text: 'inside the cottage' },
                  { letter: 'C', text: 'on the beach' },
                ],
              },
              {
                qNum: 12,
                prompt: 'Which sport do customers have to book in advance?',
                options: [
                  { letter: 'A', text: 'beach soccer' },
                  { letter: 'B', text: 'water-skiing' },
                  { letter: 'C', text: 'scuba diving' },
                ],
              },
              {
                qNum: 13,
                prompt: 'What does the cave tour ticket price include?',
                options: [
                  { letter: 'A', text: 'shoes' },
                  { letter: 'B', text: 'a map of the cave' },
                  { letter: 'C', text: 'a safety helmet' },
                ],
              },
            ],
          },
          {
            id: 'm4-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 14–17',
            questionIds: [14, 15, 16, 17],
            title: 'Davison Wildlife Park',
            instructions: [
              'Complete the sentences below.',
              'Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.',
            ],
            type: 'sentence',
            sentenceItems: [
              {
                qNum: 14,
                parts: [
                  { type: 'text', text: 'Davison Wildlife Park is a great place for ' },
                  { type: 'gap', qNum: 14 },
                  { type: 'text', text: '.' },
                ],
              },
              {
                qNum: 15,
                parts: [
                  { type: 'text', text: 'Children are allowed to ' },
                  { type: 'gap', qNum: 15 },
                  { type: 'text', text: '.' },
                ],
              },
              {
                qNum: 16,
                parts: [
                  { type: 'text', text: 'Red kangaroos are larger than ' },
                  { type: 'gap', qNum: 16 },
                  { type: 'text', text: '.' },
                ],
              },
              {
                qNum: 17,
                parts: [
                  { type: 'text', text: 'Crocodiles can live for at least ' },
                  { type: 'gap', qNum: 17 },
                  { type: 'text', text: '.' },
                ],
              },
            ],
          },
          {
            id: 'm4-p2-s3',
            partNumber: 2,
            questionRangeLabel: 'Questions 18–20',
            questionIds: [18, 19, 20],
            instructions: ['Choose THREE letters, A–H.'],
            type: 'mcq-multi',
            multiItems: [
              {
                qNums: [18, 19, 20],
                maxSelect: 3,
                prompt: 'Which THREE activities are popular now for tourists in the inland region?',
                options: [
                  { letter: 'A', text: 'hill hiking' },
                  { letter: 'B', text: 'barbecue and bonfire' },
                  { letter: 'C', text: 'buying souvenirs' },
                  { letter: 'D', text: 'visiting the emu farm' },
                  { letter: 'E', text: 'visiting the cheese factory' },
                  { letter: 'F', text: 'following nature trails' },
                  { letter: 'G', text: 'fruit picking' },
                  { letter: 'H', text: 'staff' },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 21–30.',
        questionIds: Q21_30,
        sections: [
          {
            id: 'm4-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 21–25',
            questionIds: [21, 22, 23, 24, 25],
            title: 'Research on food',
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 21,
                prompt: 'Why did they do it as a team?',
                options: [
                  { letter: 'A', text: 'They needed to do a lot of research.' },
                  { letter: 'B', text: 'They had worked together before.' },
                  { letter: 'C', text: 'The research was very complicated.' },
                ],
              },
              {
                qNum: 22,
                prompt: 'Who will be the interviewees at the first stage?',
                options: [
                  { letter: 'A', text: 'manufacturers' },
                  { letter: 'B', text: 'shoppers' },
                  { letter: 'C', text: 'managers' },
                ],
              },
              {
                qNum: 23,
                prompt: "What is the manufacturers' top priority on the labels?",
                options: [
                  { letter: 'A', text: 'the weight' },
                  { letter: 'B', text: 'the ingredients' },
                  { letter: 'C', text: 'the price' },
                ],
              },
              {
                qNum: 24,
                prompt: 'What result surprised them?',
                options: [
                  { letter: 'A', text: 'There are a lot of additives in food.' },
                  { letter: 'B', text: 'The cost of food is much higher than before.' },
                  { letter: 'C', text: 'Fast food is popular among customers.' },
                ],
              },
              {
                qNum: 25,
                prompt: 'What does Jack worry about most regarding the project?',
                options: [
                  { letter: 'A', text: "They don't have enough respondents." },
                  { letter: 'B', text: 'There is not enough time.' },
                  { letter: 'C', text: 'Some important data is not available.' },
                ],
              },
            ],
          },
          {
            id: 'm4-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 26–30',
            questionIds: [26, 27, 28, 29, 30],
            instructions: [
              "What does the tutor suggest doing with Jack's research regarding each of the following tasks?",
              'Choose FIVE answers from the box and choose the correct letter, A–E, next to questions 26–30.',
            ],
            type: 'drag-drop',
            ddTargetsTitle: 'Tasks',
            ddBankTitle: 'Suggestions',
            ddRows: [
              { qNum: 26, label: 'sort out recorded content' },
              { qNum: 27, label: 'collect and analyse some specific data' },
              { qNum: 28, label: 'do research on ingredients of well-done beef' },
              { qNum: 29, label: 'interview customers when they shop' },
              { qNum: 30, label: 'decide on the format of the presentation' },
            ],
            ddOptions: [
              { letter: 'A', text: 'do it with a partner' },
              { letter: 'B', text: 'not worth doing' },
              { letter: 'C', text: 'leave it to others' },
              { letter: 'D', text: 'do it later' },
              { letter: 'E', text: 'need special training beforehand' },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 31–40.',
        questionIds: Q31_40,
        sections: [
          {
            id: 'm4-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 31–36',
            questionIds: [31, 32, 33, 34, 35, 36],
            title: 'Study of Fossil Park',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: 'Types of fossils',
                items: [
                  { parts: [{ type: 'text', text: 'transitional fossils: rare, show evidence of evolutionary change' }] },
                  { parts: [{ type: 'gap', qNum: 31 }, { type: 'text', text: ' fossils: more common, actual fossilised remains' }] },
                  {
                    parts: [
                      { type: 'gap', qNum: 32 },
                      { type: 'text', text: ' fossils: indirect evidence of animals, such as footprints or tunnels' },
                    ],
                  },
                ],
              },
              {
                heading: 'Fossilisation processes',
                items: [
                  { parts: [{ type: 'text', text: 'Organism trapped in volcanic ash' }] },
                  { parts: [{ type: 'text', text: 'Petrifaction', bold: true }] },
                  {
                    indent: 1,
                    parts: [
                      { type: 'text', text: 'An animal is ' },
                      { type: 'gap', qNum: 33 },
                      { type: 'text', text: ' in the mud after death.' },
                    ],
                  },
                  { indent: 1, parts: [{ type: 'text', text: 'Mud dries and hardens.' }] },
                  {
                    indent: 1,
                    parts: [
                      { type: 'gap', qNum: 34 },
                      { type: 'text', text: ' replace the bones, leaving a stone shape.' },
                    ],
                  },
                ],
              },
              {
                heading: 'Purchasing fossils',
                items: [
                  {
                    parts: [
                      { type: 'text', text: "Site: shop outside the park or from the park's " },
                      { type: 'gap', qNum: 35 },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Prices: generally ' }, { type: 'gap', qNum: 36 }] },
                ],
              },
            ],
          },
          {
            id: 'm4-p4-s2',
            partNumber: 4,
            questionRangeLabel: 'Questions 37–40',
            questionIds: [37, 38, 39, 40],
            instructions: [
              'Complete the table below.',
              'Write NO MORE THAN TWO WORDS for each answer.',
            ],
            type: 'table',
            tableRows: [
              {
                cells: [
                  { header: true, parts: [{ type: 'text', text: 'Tools' }] },
                  { header: true, parts: [{ type: 'text', text: 'Function or purpose' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'A tape measure' }] },
                  {
                    parts: [
                      { type: 'text', text: 'Record the ' },
                      { type: 'gap', qNum: 37 },
                      { type: 'text', text: ' of each fossil' },
                    ],
                  },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'A notebook' }] },
                  { parts: [{ type: 'text', text: 'Record the types of ' }, { type: 'gap', qNum: 38 }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'A camera' }] },
                  {
                    parts: [
                      { type: 'text', text: 'Record the ' },
                      { type: 'gap', qNum: 39 },
                      { type: 'text', text: ' of each fossil' },
                    ],
                  },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'A compass' }] },
                  {
                    parts: [
                      { type: 'text', text: 'Detect ' },
                      { type: 'gap', qNum: 40 },
                      { type: 'text', text: ' to locate the fossils' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MOCK 5: Activity Holidays / Dancing Course Map / Env Solutions + Flowchart / Maple Syrup
  // =========================================================================
  {
    id: 'lmock-5',
    number: 5,
    title: 'IELTS Listening Mock Test 5',
    subtitle: 'Asia-Pacific Holidays · Community Centre Map · Aerial Reforestation · Canadian Maple Syrup',
    topics: ['Activity Holidays', 'Community Centre Map', 'Reforestation Flowchart', 'Maple Syrup'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/test-5-29/main/listening-test-18%20(1).mp3',
    hasMap: true,
    questionIds: Q1_40,
    answerKey: {
      1: 'diving',
      2: 'jungle',
      3: 'dance',
      4: '1,450/1450',
      5: 'birds',
      6: 'dinner',
      7: 'electronics',
      8: 'Japan',
      9: 'costume',
      10: 'fish',
      11: 'A,D',
      12: 'A,D',
      13: 'C,D',
      14: 'C,D',
      15: 'A',
      16: 'E',
      17: 'I',
      18: 'F',
      19: 'D',
      20: 'B',
      21: 'B',
      22: 'C',
      23: 'B',
      24: 'C',
      25: 'A',
      26: 'H',
      27: 'C',
      28: 'E',
      29: 'G',
      30: 'D',
      31: 'different',
      32: 'meat',
      33: 'tradition',
      34: 'steam',
      35: 'ice',
      36: 'medicine',
      37: 'tax',
      38: 'insects',
      39: 'competition',
      40: 'healthy',
    },
    multiGroups: [
      { qNums: [11, 12], answer: 'A,D' },
      { qNums: [13, 14], answer: 'C,D' },
    ],
    script: LISTENING_MOCK_SCRIPTS['lmock-5'],
    explanations: LISTENING_EXPLANATIONS_PART_2['lmock-5'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–10.',
        questionIds: Q1_10,
        sections: [
          {
            id: 'm5-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–10',
            questionIds: Q1_10,
            title: 'Asia-Pacific Tours Activity Holidays',
            instructions: [
              'Complete the table below.',
              'Write ONE WORD AND/OR A NUMBER for each answer.',
            ],
            type: 'table',
            tableRows: [
              {
                cells: [
                  { header: true, parts: [{ type: 'text', text: 'Tour' }] },
                  { header: true, parts: [{ type: 'text', text: 'Details' }] },
                  { header: true, parts: [{ type: 'text', text: 'Cost' }] },
                ],
              },
              {
                cells: [
                  {
                    parts: [
                      { type: 'text', text: 'Example', italic: true },
                      { type: 'break' },
                      { type: 'text', text: 'Vietnam', bold: true },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: '• a cookery course at a 5-star hotel' },
                      { type: 'break' },
                      { type: 'text', text: '• either ' },
                      { type: 'gap', qNum: 1 },
                      { type: 'text', text: ' lessons' },
                      { type: 'break' },
                      { type: 'text', text: '• or a one-day trek in the ' },
                      { type: 'gap', qNum: 2 },
                      { type: 'break' },
                      { type: 'text', text: '• attend a ' },
                      { type: 'gap', qNum: 3 },
                      { type: 'text', text: ' performance' },
                    ],
                  },
                  { parts: [{ type: 'gap', qNum: 4, prefix: '£' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Hong Kong' }] },
                  {
                    parts: [
                      { type: 'text', text: '• go to the hills to look at ' },
                      { type: 'gap', qNum: 5 },
                      { type: 'text', text: ' in a country park, followed by ' },
                      { type: 'gap', qNum: 6 },
                      { type: 'text', text: ' in a monastery' },
                      { type: 'break' },
                      { type: 'text', text: '• visit an ' },
                      { type: 'gap', qNum: 7 },
                      { type: 'text', text: ' factory with the chance to shop' },
                    ],
                  },
                  { parts: [{ type: 'text', text: '£1,320' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'gap', qNum: 8 }] },
                  {
                    parts: [
                      { type: 'text', text: '• visit a museum of traditional ' },
                      { type: 'gap', qNum: 9 },
                      { type: 'break' },
                      { type: 'text', text: '• tour of a big ' },
                      { type: 'gap', qNum: 10 },
                      { type: 'text', text: ' market' },
                    ],
                  },
                  { parts: [{ type: 'text', text: '£1,800' }] },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 11–20.',
        questionIds: Q11_20,
        sections: [
          {
            id: 'm5-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Questions 11–12',
            questionIds: [11, 12],
            instructions: ['Choose TWO letters, A–E.'],
            type: 'mcq-multi',
            multiItems: [
              {
                qNums: [11, 12],
                maxSelect: 2,
                prompt: 'Which TWO items will participants on the dancing course receive when they check in?',
                options: [
                  { letter: 'A', text: 'a class list' },
                  { letter: 'B', text: 'a face towel' },
                  { letter: 'C', text: 'a name tag' },
                  { letter: 'D', text: 'a shoe bag' },
                  { letter: 'E', text: 'a water bottle' },
                ],
              },
            ],
          },
          {
            id: 'm5-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 13–14',
            questionIds: [13, 14],
            instructions: ['Choose TWO letters, A–E.'],
            type: 'mcq-multi',
            multiItems: [
              {
                qNums: [13, 14],
                maxSelect: 2,
                prompt: 'Which TWO activities will take place on the first afternoon and evening?',
                options: [
                  { letter: 'A', text: 'costume making' },
                  { letter: 'B', text: 'a musical show' },
                  { letter: 'C', text: 'an informal dance' },
                  { letter: 'D', text: 'a talk on dance history' },
                  { letter: 'E', text: 'dancing tests' },
                ],
              },
            ],
          },
          {
            id: 'm5-p2-s3',
            partNumber: 2,
            questionRangeLabel: 'Questions 15–20',
            questionIds: [15, 16, 17, 18, 19, 20],
            instructions: [
              'Label the map below.',
              'Choose the correct letter, A–I, next to questions 15–20.',
            ],
            type: 'map-radio',
            mapImageUrl:
              'https://raw.githubusercontent.com/jasurrkham1dov-blip/test-5-2/main/Blueprint%20Campus%20Floor%20Plan%20Map.png',
            mapImageAlt: 'Map of the community centre with buildings labelled A to I',
            mapLetters: LETTERS_AI,
            mapRows: [
              { qNum: 15, label: 'the bathrooms' },
              { qNum: 16, label: 'the bunkrooms' },
              { qNum: 17, label: 'the games room' },
              { qNum: 18, label: 'the hall' },
              { qNum: 19, label: 'the medical room' },
              { qNum: 20, label: 'the reception office' },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 21–30.',
        questionIds: Q21_30,
        sections: [
          {
            id: 'm5-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 21–25',
            questionIds: [21, 22, 23, 24, 25],
            title: 'Innovative Environmental Solutions',
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 21,
                prompt: 'According to Dominic, what is surprising about the supermarket garden project?',
                options: [
                  { letter: 'A', text: 'At first, it was unpopular with customers.' },
                  { letter: 'B', text: 'It has gained a lot of interest from chefs.' },
                  { letter: 'C', text: 'Many shops are using the idea now.' },
                ],
              },
              {
                qNum: 22,
                prompt: 'What do the speakers identify as a possible problem with the solar car park idea?',
                options: [
                  { letter: 'A', text: 'The technology might not be well developed.' },
                  { letter: 'B', text: 'The cost could be too high.' },
                  { letter: 'C', text: 'There may not be enough room.' },
                ],
              },
              {
                qNum: 23,
                prompt: 'According to the speakers, the unexpected benefit of wildlife crossings is that',
                options: [
                  { letter: 'A', text: 'they are much cheaper to build than was predicted.' },
                  { letter: 'B', text: 'animal populations become more genetically diverse.' },
                  { letter: 'C', text: 'they greatly reduce the number of car accidents.' },
                ],
              },
              {
                qNum: 24,
                prompt: 'What is impressive about the 100% renewable energy campaign?',
                options: [
                  { letter: 'A', text: 'how many countries the movement has spread to' },
                  { letter: 'B', text: 'how fast cities can convert to 100% renewable energy' },
                  { letter: 'C', text: 'how much help is given to participating communities' },
                ],
              },
              {
                qNum: 25,
                prompt: 'What positive point about “carrot-mobbing” does Ella describe?',
                options: [
                  { letter: 'A', text: 'It helps businesses undertake eco-friendly projects.' },
                  { letter: 'B', text: 'It encourages people to buy sustainable products.' },
                  { letter: 'C', text: 'It creates a sense of community in the people who participate.' },
                ],
              },
            ],
          },
          {
            id: 'm5-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 26–30',
            questionIds: [26, 27, 28, 29, 30],
            instructions: [
              'Complete the flow-chart below.',
              'Choose FIVE answers from the box and choose the correct letter, A–H, next to questions 26–30.',
            ],
            type: 'flowchart',
            mapLetters: LETTERS_AH,
            flowLegend: [
              { letter: 'A', label: 'land' },
              { letter: 'B', label: 'plants' },
              { letter: 'C', label: 'seeds' },
              { letter: 'D', label: 'nutrients' },
              { letter: 'E', label: 'compost' },
              { letter: 'F', label: 'insecticide' },
              { letter: 'G', label: 'clay' },
              { letter: 'H', label: 'light' },
            ],
            flowTitle: 'Aerial Reforestation Process',
            flowSteps: [
              { qNum: 26, beforeText: 'Choose a reforestation area with plenty of ' },
              { qNum: 27, beforeText: 'Take a lot of suitable ', afterText: ', appropriate to your purposes.' },
              { qNum: 28, beforeText: 'Mix with long-lasting ' },
              { qNum: 29, beforeText: 'Press into lumps of ' },
              {
                qNum: 30,
                beforeText: 'Apply an outer coating, e.g. paper, to provide appropriate levels of ',
                afterText: ' and protection.',
              },
              { beforeText: 'Just before dropping it from the plane, make sure it has enough water.' },
            ],
            flowRows: [
              { qNum: 26, label: 'plenty of ...' },
              { qNum: 27, label: 'a lot of suitable ...' },
              { qNum: 28, label: 'long-lasting ...' },
              { qNum: 29, label: 'lumps of ...' },
              { qNum: 30, label: 'appropriate levels of ...' },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 31–40.',
        questionIds: Q31_40,
        sections: [
          {
            id: 'm5-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 31–40',
            questionIds: Q31_40,
            title: 'Canadian maple syrup',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: 'Description',
                items: [
                  { parts: [{ type: 'text', text: 'It is a sweet liquid poured over pancakes etc.' }] },
                  {
                    parts: [
                      { type: 'text', text: 'The production of sap needs a climate where night and day temperatures are very ' },
                      { type: 'gap', qNum: 31 },
                    ],
                  },
                ],
              },
              {
                heading: 'History',
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'Folk stories claim that maple syrup was first used to cook ' },
                      { type: 'gap', qNum: 32 },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'Sap collection in spring developed into a First Nations ' },
                      { type: 'gap', qNum: 33 },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'The sap was collected in buckets.' }] },
                  { parts: [{ type: 'text', text: 'The sap was concentrated into syrup by' }] },
                  {
                    indent: 1,
                    parts: [
                      { type: 'text', text: 'using hot stones to produce ' },
                      { type: 'gap', qNum: 34 },
                    ],
                  },
                  {
                    indent: 1,
                    parts: [
                      { type: 'text', text: 'leaving it outside at night and then removing the layer of ' },
                      { type: 'gap', qNum: 35 },
                      { type: 'text', text: ' on top' },
                    ],
                  },
                ],
              },
              {
                heading: 'Uses',
                items: [
                  { parts: [{ type: 'text', text: 'First Nations people drank the fresh sap to give them energy.' }] },
                  {
                    parts: [
                      { type: 'text', text: 'European settlers put the syrup in various types of ' },
                      { type: 'gap', qNum: 36 },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'They also used it for drinks and for candy.' }] },
                  {
                    parts: [
                      { type: 'text', text: 'Its use for making sugar declined after 1880, when the ' },
                      { type: 'gap', qNum: 37 },
                      { type: 'text', text: ' on Caribbean sugar was removed.' },
                    ],
                  },
                ],
              },
              {
                heading: 'Threats',
                items: [
                  { parts: [{ type: 'text', text: 'Natural' }] },
                  {
                    indent: 1,
                    parts: [
                      { type: 'text', text: 'Harvests may be affected by storms and destructive ' },
                      { type: 'gap', qNum: 38 },
                    ],
                  },
                  { indent: 1, parts: [{ type: 'text', text: 'Climate change may also affect sap production.' }] },
                  { parts: [{ type: 'text', text: 'Social' }] },
                  {
                    indent: 1,
                    parts: [
                      { type: 'text', text: 'Maple syrup is expensive and faces considerable ' },
                      { type: 'gap', qNum: 39 },
                    ],
                  },
                  { indent: 1, parts: [{ type: 'text', text: 'The obesity issue is affecting sales.' }] },
                ],
              },
              {
                heading: 'Reasons for optimism',
                items: [
                  { parts: [{ type: 'text', text: 'Maple syrup is an important export.' }] },
                  {
                    parts: [
                      { type: 'text', text: 'It is quite ' },
                      { type: 'gap', qNum: 40 },
                      { type: 'text', text: ' compared with other sweeteners.' },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Its taste is the main reason for its popularity.' }] },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MOCK 6: Building Work / Stanley Island / Choosing Course / History of Umbrella
  // =========================================================================
  {
    id: 'lmock-6',
    number: 6,
    title: 'IELTS Listening Mock Test 6',
    subtitle: 'Building Work · Stanley Island Guide · Choosing a Course · History of the Umbrella',
    topics: ['Building Work', 'Stanley Island', 'University Course', 'Umbrella History'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/cxv/main/part-1-4_aHtkKB3H%20(1).mp3',
    hasMap: false,
    questionIds: Q1_40,
    answerKey: {
      1: 'Phillips',
      2: 'fan',
      3: 'mirror',
      4: 'color/colour',
      5: 'wall',
      6: 'lock',
      7: 'storm',
      8: 'plastic',
      9: '8th May/May 8th/8 May/May 8/08 May',
      10: 'AG4176',
      11: 'C',
      12: 'C',
      13: 'B',
      14: 'C',
      15: 'A',
      16: 'medication',
      17: 'mobile phone',
      18: 'rivers',
      19: 'monkeys',
      20: 'seafood',
      21: 'challenging',
      22: 'biology',
      23: 'younger',
      24: 'disabilities',
      25: 'B',
      26: 'A',
      27: 'A',
      28: 'A',
      29: 'C',
      30: 'C',
      31: 'power',
      32: 'women',
      33: 'earth',
      34: 'leaves',
      35: 'wax',
      36: 'gloves',
      37: 'bones',
      38: 'wool',
      39: 'steel',
      40: 'nylon',
    },
    multiGroups: [],
    script: LISTENING_MOCK_SCRIPTS['lmock-6'],
    explanations: LISTENING_EXPLANATIONS_PART_2['lmock-6'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–10.',
        questionIds: Q1_10,
        sections: [
          {
            id: 'm6-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–10',
            questionIds: Q1_10,
            title: 'Building Work (Address: 15 Hill Street)',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD AND/OR A NUMBER for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: 'Contact Information',
                items: [
                  { parts: [{ type: 'text', text: 'Name: Sally ' }, { type: 'gap', qNum: 1 }] },
                  { parts: [{ type: 'text', text: 'Phone: 027 584 6613' }] },
                ],
              },
              {
                heading: 'Kitchen',
                items: [
                  { parts: [{ type: 'text', text: 'Needs a bigger window' }] },
                  { parts: [{ type: 'text', text: 'The kitchen is too hot — fit a ' }, { type: 'gap', qNum: 2 }] },
                ],
              },
              {
                heading: 'Bathroom',
                items: [
                  { parts: [{ type: 'text', text: 'Put a ' }, { type: 'gap', qNum: 3 }, { type: 'text', text: ' on the back wall' }] },
                  {
                    parts: [
                      { type: 'text', text: 'Decide the ' },
                      { type: 'gap', qNum: 4 },
                      { type: 'text', text: ' of the small tiles later.' },
                    ],
                  },
                ],
              },
              {
                heading: 'Outside',
                items: [
                  { parts: [{ type: 'text', text: 'Put a higher ' }, { type: 'gap', qNum: 5 }, { type: 'text', text: ' in the garden.' }] },
                  {
                    parts: [
                      { type: 'text', text: 'Put a new ' },
                      { type: 'gap', qNum: 6 },
                      { type: 'text', text: ' on the garage door.' },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Fix the roof — it was damaged by a ' }, { type: 'gap', qNum: 7 }] },
                  { parts: [{ type: 'text', text: 'Fit a new rain gutter made of ' }, { type: 'gap', qNum: 8 }] },
                ],
              },
              {
                heading: 'Other information',
                items: [
                  { parts: [{ type: 'text', text: 'Start date: ' }, { type: 'gap', qNum: 9 }] },
                  { parts: [{ type: 'text', text: 'Security code: ' }, { type: 'gap', qNum: 10 }] },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 11–20.',
        questionIds: Q11_20,
        sections: [
          {
            id: 'm6-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Question 11',
            questionIds: [11],
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 11,
                prompt: 'At the present time, Stanley Island can be reached by',
                options: [
                  { letter: 'A', text: 'hovercraft' },
                  { letter: 'B', text: 'plane' },
                  { letter: 'C', text: 'ferry' },
                ],
              },
            ],
          },
          {
            id: 'm6-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 12–15',
            questionIds: [12, 13, 14, 15],
            instructions: [
              'Where can the following facilities and attractions be found?',
              'Choose the correct letter, A, B or C, next to questions 12–15.',
            ],
            type: 'map-radio',
            mapLetters: ['A', 'B', 'C'],
            mapLegend: [
              { letter: 'A', label: 'The North Coast' },
              { letter: 'B', label: 'The South Coast' },
              { letter: 'C', label: 'The East Coast' },
            ],
            mapRows: [
              { qNum: 12, label: 'golf courses' },
              { qNum: 13, label: 'family hotels' },
              { qNum: 14, label: 'self-catering flats' },
              { qNum: 15, label: 'nature walks' },
            ],
          },
          {
            id: 'm6-p2-s3',
            partNumber: 2,
            questionRangeLabel: 'Questions 16–20',
            questionIds: [16, 17, 18, 19, 20],
            title: 'Advice to Visitors',
            instructions: [
              'Complete the notes below.',
              'Write NO MORE THAN TWO WORDS for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'Bring your own ' },
                      { type: 'gap', qNum: 16 },
                      { type: 'text', text: ' and insect spray.' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'It may not be possible to use your ' },
                      { type: 'gap', qNum: 17 },
                      { type: 'text', text: ' in the western area.' },
                    ],
                  },
                  { parts: [{ type: 'text', text: "Don't drink water from " }, { type: 'gap', qNum: 18 }] },
                  {
                    parts: [
                      { type: 'text', text: 'Be careful of the ' },
                      { type: 'gap', qNum: 19 },
                      { type: 'text', text: ' — as they bite.' },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Try the local ' }, { type: 'gap', qNum: 20 }] },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 21–30.',
        questionIds: Q21_30,
        sections: [
          {
            id: 'm6-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 21–24',
            questionIds: [21, 22, 23, 24],
            title: 'Choosing a University Course',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'sentence',
            sentenceItems: [
              {
                qNum: 21,
                parts: [
                  { type: 'text', text: 'The students are not considering clinical nursing course because it is a ' },
                  { type: 'gap', qNum: 21 },
                  { type: 'text', text: ' course.' },
                ],
              },
              {
                qNum: 22,
                parts: [
                  { type: 'text', text: 'If you want to do Occupational Therapy, it is essential to learn ' },
                  { type: 'gap', qNum: 22 },
                  { type: 'text', text: ' first.' },
                ],
              },
              {
                qNum: 23,
                parts: [
                  { type: 'text', text: 'If you want to choose Sociology course, you will mainly work together with ' },
                  { type: 'gap', qNum: 23 },
                  { type: 'text', text: ' people in class.' },
                ],
              },
              {
                qNum: 24,
                parts: [
                  { type: 'text', text: 'After the course, you can help people with ' },
                  { type: 'gap', qNum: 24 },
                ],
              },
            ],
          },
          {
            id: 'm6-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 25–30',
            questionIds: [25, 26, 27, 28, 29, 30],
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 25,
                prompt: 'The professor Mr. Fraser suggests that Millie should',
                options: [
                  { letter: 'A', text: 'choose two courses.' },
                  { letter: 'B', text: 'focus on one course.' },
                  { letter: 'C', text: 'choose another subject.' },
                ],
              },
              {
                qNum: 26,
                prompt: 'Why will Millie choose the Health and Social Care course?',
                options: [
                  { letter: 'A', text: 'She is interested in this subject.' },
                  { letter: 'B', text: 'The teacher of the course has an international reputation.' },
                  { letter: 'C', text: 'There are a lot of grants for the research.' },
                ],
              },
              {
                qNum: 27,
                prompt: 'What does the professor say about occupational therapy?',
                options: [
                  { letter: 'A', text: 'The textbook is written by a school staff member.' },
                  { letter: 'B', text: 'The course is very difficult.' },
                  { letter: 'C', text: 'The textbook is easy to understand.' },
                ],
              },
              {
                qNum: 28,
                prompt: 'The university has recently spent money on',
                options: [
                  { letter: 'A', text: 'upgrading the infrastructure for the Department of Medicine.' },
                  { letter: 'B', text: 'building a new lecture theatre for all departments.' },
                  { letter: 'C', text: 'developing new medical facilities.' },
                ],
              },
              {
                qNum: 29,
                prompt: 'What does the professor advise Millie to do about the course?',
                options: [
                  { letter: 'A', text: 'She should check the details on the website.' },
                  { letter: 'B', text: 'She should discuss with graduating students.' },
                  { letter: 'C', text: 'She should interact with the tutor.' },
                ],
              },
              {
                qNum: 30,
                prompt: 'What decision does Millie make at the end of the discussion?',
                options: [
                  { letter: 'A', text: 'She will choose a less difficult course.' },
                  { letter: 'B', text: 'She will talk to her teacher.' },
                  { letter: 'C', text: 'She still remains uncertain on which course to choose.' },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 31–40.',
        questionIds: Q31_40,
        sections: [
          {
            id: 'm6-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 31–40',
            questionIds: Q31_40,
            title: 'The History of the Umbrella',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: 'Background',
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'It is the symbol of ' },
                      { type: 'gap', qNum: 31 },
                      { type: 'text', text: ' of rulers.' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'Only rich Roman ' },
                      { type: 'gap', qNum: 32 },
                      { type: 'text', text: ' can own it.' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'The umbrella from China was made by silk, and from India was made bone and ' },
                      { type: 'gap', qNum: 33 },
                    ],
                  },
                ],
              },
              {
                heading: 'Function and usage',
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'The fabric of the umbrella was coated with ' },
                      { type: 'gap', qNum: 34 },
                      { type: 'text', text: ' to make it waterproof.' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'It became an item to protect ' },
                      { type: 'gap', qNum: 35 },
                      { type: 'text', text: ' against bad weather and rain.' },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Just used the umbrella like large ' }, { type: 'gap', qNum: 36 }] },
                  {
                    parts: [
                      { type: 'text', text: 'It is easily foldable and can fit into a compartment along with handbags or ' },
                      { type: 'gap', qNum: 37 },
                    ],
                  },
                ],
              },
              {
                heading: 'History',
                items: [
                  { parts: [{ type: 'text', text: 'Before the 1850s, it was made of ' }, { type: 'gap', qNum: 38 }] },
                  {
                    parts: [
                      { type: 'text', text: 'Later, Samuel Fox from England invented the ' },
                      { type: 'gap', qNum: 39 },
                      { type: 'text', text: ' frame to reduce the weight.' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'In the 1920s, a man from Germany produced the umbrella made ' },
                      { type: 'gap', qNum: 40 },
                      { type: 'text', text: ', which then became the first pocket umbrella.' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MOCK 7: Bicycle Rental / Hamilton Car Centre / Geography Field Trip / Food Technology
  // =========================================================================
  {
    id: 'lmock-7',
    number: 7,
    title: 'IELTS Listening Mock Test 7',
    subtitle: 'Bicycle Rental · Hamilton Car Centre Map · Geography Field Trip · Food Technology',
    topics: ['Bicycle Rental', 'Hamilton Car Centre Map', 'Geography Field Trip', 'Food Technology'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/ec/main/Audio-20871182.mp3',
    hasMap: true,
    questionIds: Q1_40,
    answerKey: {
      1: 'classic',
      2: '52',
      3: 'deposit',
      4: 'damage',
      5: 'lights',
      6: 'helmet',
      7: 'repair',
      8: 'reduction',
      9: '6.15/6:15/615',
      10: 'Cliffton/Clifton',
      11: 'C',
      12: 'A',
      13: 'B',
      14: 'B',
      15: 'C',
      16: 'D',
      17: 'F',
      18: 'I',
      19: 'A',
      20: 'E',
      21: 'B',
      22: 'B',
      23: 'C',
      24: 'C',
      25: 'A',
      26: 'A',
      27: 'A',
      28: 'B',
      29: 'D',
      30: 'C',
      31: 'distribution',
      32: 'safety',
      33: 'storage',
      34: 'inspectors',
      35: 'chemistry',
      36: 'processing',
      37: 'packaging',
      38: 'labels',
      39: 'proteins',
      40: 'research',
    },
    multiGroups: [],
    script: LISTENING_MOCK_SCRIPTS_BATCH2_A['lmock-7'],
    explanations: LISTENING_EXPLANATIONS_BATCH2_A['lmock-7'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–10.',
        questionIds: Q1_10,
        sections: [
          {
            id: 'm7-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–10',
            questionIds: Q1_10,
            title: 'Bicycle Rental Form',
            instructions: [
              'Complete the form below.',
              'Write ONE WORD AND/OR A NUMBER for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                items: [
                  { parts: [{ type: 'text', text: 'Type of bicycle: ' }, { type: 'gap', qNum: 1 }] },
                  { parts: [{ type: 'text', text: 'Special price: ' }, { type: 'gap', qNum: 2, prefix: '£' }] },
                  {
                    noBullet: true,
                    parts: [
                      { type: 'text', text: '(and £40 as a ' },
                      { type: 'gap', qNum: 3 },
                      { type: 'text', text: ')' },
                    ],
                  },
                ],
              },
              {
                heading: 'What the special price includes:',
                items: [
                  { parts: [{ type: 'text', text: 'insurance against ' }, { type: 'gap', qNum: 4 }] },
                  { parts: [{ type: 'text', text: 'a good lock' }] },
                  { parts: [{ type: 'text', text: 'a city map' }] },
                  {
                    parts: [
                      { type: 'text', text: 'two ' },
                      { type: 'gap', qNum: 5 },
                      { type: 'text', text: ': head and tail' },
                    ],
                  },
                ],
              },
              {
                heading: 'Not included in the price:',
                items: [
                  { parts: [{ type: 'gap', qNum: 6 }] },
                  {
                    parts: [
                      { type: 'text', text: 'Rent a ' },
                      { type: 'gap', qNum: 7 },
                      { type: 'text', text: ' kit at £3' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'The shop has a ' },
                      { type: 'gap', qNum: 8 },
                      { type: 'text', text: ' for repeat customers' },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Tomorrow, the shop closes at ' }, { type: 'gap', qNum: 9 }] },
                  {
                    parts: [
                      { type: 'text', text: 'Shop address: 28 ' },
                      { type: 'gap', qNum: 10 },
                      { type: 'text', text: ' Street' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 11–20.',
        questionIds: Q11_20,
        sections: [
          {
            id: 'm7-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Questions 11–15',
            questionIds: [11, 12, 13, 14, 15],
            title: 'The Hamilton Car Centre',
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 11,
                prompt: 'These days, how many people come to buy a car each week?',
                options: [
                  { letter: 'A', text: '500' },
                  { letter: 'B', text: '950' },
                  { letter: 'C', text: '1,500' },
                ],
              },
              {
                qNum: 12,
                prompt: 'The official says the entry fee is',
                options: [
                  { letter: 'A', text: 'higher for some types of vehicles.' },
                  { letter: 'B', text: 'the same for buyers and sellers.' },
                  { letter: 'C', text: 'refunded if the vehicle is sold.' },
                ],
              },
              {
                qNum: 13,
                prompt: 'What must each vehicle display?',
                options: [
                  { letter: 'A', text: 'a price sticker' },
                  { letter: 'B', text: 'a details sheet' },
                  { letter: 'C', text: 'a ‘for sale’ sign' },
                ],
              },
              {
                qNum: 14,
                prompt: 'What does an ‘information report’ show?',
                options: [
                  { letter: 'A', text: 'whether the vehicle is licensed' },
                  { letter: 'B', text: 'that the vehicle belongs to the seller' },
                  { letter: 'C', text: 'how many owners a vehicle has had' },
                ],
              },
              {
                qNum: 15,
                prompt: 'What advice does the official give to people who find a buyer for their car?',
                options: [
                  { letter: 'A', text: 'go with the buyer on a test drive' },
                  { letter: 'B', text: 'collect payment for the car immediately' },
                  { letter: 'C', text: 'record the change of ownership as soon as possible' },
                ],
              },
            ],
          },
          {
            id: 'm7-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 16–20',
            questionIds: [16, 17, 18, 19, 20],
            instructions: [
              'Label the plan below.',
              'Choose the correct letter, A–I, next to questions 16–20.',
            ],
            type: 'map-radio',
            mapImageUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/bg/main/The%20Hamilton%20Car%20Centre%20Map.png',
            mapImageAlt: 'The Hamilton Car Centre Map',
            mapLetters: LETTERS_AI,
            mapRows: [
              { qNum: 16, label: 'Cars under $5,000' },
              { qNum: 17, label: 'Cars $5,000–$10,000' },
              { qNum: 18, label: 'Cars over $10,000' },
              { qNum: 19, label: 'Caravans' },
              { qNum: 20, label: 'Motorbikes' },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 21–30.',
        questionIds: Q21_30,
        sections: [
          {
            id: 'm7-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 21–26',
            questionIds: [21, 22, 23, 24, 25, 26],
            title: 'Report on Geography Field Trip',
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 21,
                prompt: 'The tutor tells Charlotte that the report is important because it will',
                options: [
                  { letter: 'A', text: 'go into her portfolio.' },
                  { letter: 'B', text: 'help her choose her next study option.' },
                  { letter: 'C', text: 'form the basis of next term’s presentation.' },
                ],
              },
              {
                qNum: 22,
                prompt: 'What is the tutor’s first impression of Charlotte’s report?',
                options: [
                  { letter: 'A', text: 'It is under length.' },
                  { letter: 'B', text: 'It doesn’t follow the required format.' },
                  { letter: 'C', text: 'It contains confusing statistical data.' },
                ],
              },
              {
                qNum: 23,
                prompt: 'How did Charlotte’s group choose the exact location to study?',
                options: [
                  { letter: 'A', text: 'They chose a location that had easy access.' },
                  { letter: 'B', text: 'They found an interesting location on a map.' },
                  { letter: 'C', text: 'They chose a location at random.' },
                ],
              },
              {
                qNum: 24,
                prompt: 'What was Charlotte’s personal aim for the field trip?',
                options: [
                  { letter: 'A', text: 'to collect information on the range of vegetation' },
                  { letter: 'B', text: 'to apply good fieldwork techniques' },
                  { letter: 'C', text: 'to analyse the composition of the soil' },
                ],
              },
              {
                qNum: 25,
                prompt: 'Why does Charlotte want to include other students’ data in her report?',
                options: [
                  { letter: 'A', text: 'to make her findings more valid' },
                  { letter: 'B', text: 'to vary the type of data collected' },
                  { letter: 'C', text: 'to test several hypotheses' },
                ],
              },
              {
                qNum: 26,
                prompt: 'Which measurements did Charlotte find easy to take?',
                options: [
                  { letter: 'A', text: 'the elevation of the land' },
                  { letter: 'B', text: 'the height of the vegetation' },
                  { letter: 'C', text: 'the ratio of sand to vegetation' },
                ],
              },
            ],
          },
          {
            id: 'm7-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 27–30',
            questionIds: [27, 28, 29, 30],
            instructions: [
              'What suggestion is made for each of the following aspects of future field trips?',
              'Choose FOUR answers from the box and choose the correct letter, A–F, next to questions 27–30.',
            ],
            type: 'drag-drop',
            ddTargetsTitle: 'Aspects of future field trips',
            ddBankTitle: 'Suggestions',
            ddRows: [
              { qNum: 27, label: 'equipment' },
              { qNum: 28, label: 'data collection sheets' },
              { qNum: 29, label: 'reference material' },
              { qNum: 30, label: 'structure of groups' },
            ],
            ddOptions: [
              { letter: 'A', text: 'more training needed before trip' },
              { letter: 'B', text: 'reduce complexity' },
              { letter: 'C', text: 'repeat on future trips' },
              { letter: 'D', text: 'offer a wider range' },
              { letter: 'E', text: 'organise additional tasks more' },
              { letter: 'F', text: 'details required during trip' },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 31–40.',
        questionIds: Q31_40,
        sections: [
          {
            id: 'm7-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 31–40',
            questionIds: Q31_40,
            title: 'Diploma Course in Food Technology',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                items: [
                  { parts: [{ type: 'text', text: 'Course covers all aspects of food production, including ' }, { type: 'gap', qNum: 31 }, { type: 'text', text: ' (first time this year).' }] },
                  { parts: [{ type: 'text', text: 'First and foremost emphasis on food ' }, { type: 'gap', qNum: 32 }] },
                  { parts: [{ type: 'text', text: 'Optional extra module on ' }, { type: 'gap', qNum: 33 }] },
                ],
              },
              {
                heading: 'Career opportunities',
                items: [
                  { parts: [{ type: 'text', text: 'Government and private agencies are increasingly looking for ' }, { type: 'gap', qNum: 34 }] },
                ],
              },
              {
                heading: 'Subjects & three-year overview',
                items: [
                  { parts: [{ type: 'text', text: 'Most advantageous to have studied ' }, { type: 'gap', qNum: 35 }, { type: 'text', text: ' before starting Year 1' }] },
                  { parts: [{ type: 'text', text: 'Year 2: develops knowledge of food ' }, { type: 'gap', qNum: 36 }, { type: 'text', text: ' and raw materials' }] },
                  { parts: [{ type: 'text', text: 'Also covers dehydration and ' }, { type: 'gap', qNum: 37 }, { type: 'text', text: ' to keep food fresh' }] },
                  { parts: [{ type: 'text', text: 'Regulations require time spent studying food ' }, { type: 'gap', qNum: 38 }] },
                  { parts: [{ type: 'text', text: 'Year 3 projects: dairy and heat/pressure treatment on ' }, { type: 'gap', qNum: 39 }] },
                  { parts: [{ type: 'text', text: 'Industry partners provide money to fund college ' }, { type: 'gap', qNum: 40 }] },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MOCK 8: Home Maintenance / Desert Holidays / Sports Stadiums / Fruit Fly (49 Qs)
  // =========================================================================
  {
    id: 'lmock-8',
    number: 8,
    title: 'IELTS Listening Mock Test 8',
    subtitle: 'Home Maintenance · Desert Holidays · Sports Stadiums · Queensland Fruit Fly (49 Qs)',
    topics: ['Home Maintenance', 'Desert Holidays', 'Sports Stadiums', 'Queensland Fruit Fly'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/audioop/main/DAYS%2015%2C16.mp3',
    hasMap: false,
    questionIds: Array.from({ length: 49 }, (_, i) => i + 1),
    answerKey: {
      1: 'GROOTHER',
      2: '0218790538',
      3: 'wall',
      4: 'back',
      5: 'brick',
      6: 'laundry',
      7: 'door',
      8: 'painting',
      9: 'kitchen',
      10: 'shelves/shelf',
      11: 'September',
      12: 'neighbour/neighbor',
      13: 'review',
      14: 'A',
      15: 'A',
      16: 'B',
      17: 'B',
      18: 'C',
      19: 'A',
      20: 'B',
      21: 'D',
      22: 'D',
      23: 'A',
      24: 'D',
      25: 'B',
      26: 'A',
      27: 'E',
      28: 'I',
      29: 'F',
      30: 'G',
      31: 'C,E',
      32: 'C,E',
      33: 'A,C',
      34: 'A,C',
      35: 'A,D',
      36: 'A,D',
      37: 'transportation/transport',
      38: 'nuts/nut',
      39: 'summer',
      40: 'center/centre',
      41: 'soil',
      42: 'bees/bee',
      43: 'sugar',
      44: 'smell',
      45: 'protein',
      46: 'bag/bags',
      47: 'cooperation/co-operation',
      48: 'temperature',
      49: 'color/colour',
    },
    multiGroups: [
      { qNums: [31, 32], answer: 'C,E' },
      { qNums: [33, 34], answer: 'A,C' },
      { qNums: [35, 36], answer: 'A,D' },
    ],
    script: LISTENING_MOCK_SCRIPTS_BATCH2_A['lmock-8'],
    explanations: LISTENING_EXPLANATIONS_BATCH2_A['lmock-8'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–13.',
        questionIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
        sections: [
          {
            id: 'm8-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–13',
            questionIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
            title: 'Home Maintenance Services',
            instructions: [
              'Complete the form below.',
              'Write ONE WORD AND/OR A NUMBER for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: 'Personal details',
                items: [
                  { parts: [{ type: 'text', text: 'Name: Jenny Smith' }] },
                  { parts: [{ type: 'text', text: 'Address: 21 ' }, { type: 'gap', qNum: 1 }, { type: 'text', text: ' Street, West Hill' }] },
                  { parts: [{ type: 'text', text: 'Telephone number: ' }, { type: 'gap', qNum: 2 }] },
                ],
              },
              {
                heading: 'Outside job',
                items: [
                  { parts: [{ type: 'text', text: 'Type of job: building a ' }, { type: 'gap', qNum: 3 }] },
                  { parts: [{ type: 'text', text: 'Location: at the ' }, { type: 'gap', qNum: 4 }, { type: 'text', text: ' of the property' }] },
                  { parts: [{ type: 'text', text: 'Building material required: ' }, { type: 'gap', qNum: 5 }] },
                ],
              },
              {
                heading: 'Inside jobs',
                items: [
                  { parts: [{ type: 'text', text: 'Replacing tiles in the ' }, { type: 'gap', qNum: 6 }] },
                  { parts: [{ type: 'text', text: 'Home office: fixing the ' }, { type: 'gap', qNum: 7 }] },
                  {
                    parts: [
                      { type: 'gap', qNum: 8 },
                      { type: 'text', text: ' several rooms – start with the ' },
                      { type: 'gap', qNum: 9 },
                    ],
                  },
                  { parts: [{ type: 'text', text: 'Building some ' }, { type: 'gap', qNum: 10 }, { type: 'text', text: ' in the living room' }] },
                ],
              },
              {
                heading: 'Other details',
                items: [
                  { parts: [{ type: 'text', text: 'Client is happy to work to start from early ' }, { type: 'gap', qNum: 11 }] },
                  { parts: [{ type: 'text', text: 'Client heard about the service from a ' }, { type: 'gap', qNum: 12 }] },
                  { parts: [{ type: 'text', text: 'Client is willing to provide a ' }, { type: 'gap', qNum: 13 }] },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 14–23.',
        questionIds: [14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
        sections: [
          {
            id: 'm8-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Questions 14–16',
            questionIds: [14, 15, 16],
            title: 'Desert Holidays',
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 14,
                prompt: 'What first attracted Naomi to deserts?',
                options: [
                  { letter: 'A', text: 'a beautiful sight she once saw' },
                  { letter: 'B', text: 'hearing about her husband’s travels' },
                  { letter: 'C', text: 'an exciting event which happened to her' },
                ],
              },
              {
                qNum: 15,
                prompt: 'What does Naomi advise about travelling in the desert?',
                options: [
                  { letter: 'A', text: 'keep an open mind' },
                  { letter: 'B', text: 'take detailed maps' },
                  { letter: 'C', text: 'bring plenty of clothing' },
                ],
              },
              {
                qNum: 16,
                prompt: 'Naomi thinks the best thing about travelling in the same group for a long time is',
                options: [
                  { letter: 'A', text: 'the chance to exchange life experiences' },
                  { letter: 'B', text: 'the fun company in the evenings' },
                  { letter: 'C', text: 'the feeling of trust which builds up' },
                ],
              },
            ],
          },
          {
            id: 'm8-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 17–23',
            questionIds: [17, 18, 19, 20, 21, 22, 23],
            instructions: [
              'What can you do on holiday in the following deserts?',
              'Choose the correct letter, A, B, C or D, next to questions 17–23.',
            ],
            type: 'map-radio',
            mapLetters: LETTERS_AD,
            mapLegend: [
              { letter: 'A', label: 'stay in tented accommodation' },
              { letter: 'B', label: 'go horseback riding' },
              { letter: 'C', label: 'go mountain climbing' },
              { letter: 'D', label: 'take trips to see wildlife' },
            ],
            mapRows: [
              { qNum: 17, label: 'Atacama' },
              { qNum: 18, label: 'Skeleton Coast' },
              { qNum: 19, label: 'Moroccan Sahara' },
              { qNum: 20, label: 'Almeria' },
              { qNum: 21, label: 'Gobi' },
              { qNum: 22, label: 'Thar' },
              { qNum: 23, label: 'Uluru-Kata' },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 24–36.',
        questionIds: [24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36],
        sections: [
          {
            id: 'm8-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 24–30',
            questionIds: [24, 25, 26, 27, 28, 29, 30],
            instructions: [
              'What impact do the speakers say each of the following sports stadiums had on the local area?',
              'Choose SEVEN answers from the box and drag the correct letter, A–I, next to questions 24–30.',
            ],
            type: 'drag-drop',
            ddTargetsTitle: 'Sports stadiums',
            ddBankTitle: 'Impact on the local area',
            ddRows: [
              { qNum: 24, label: 'Westway' },
              { qNum: 25, label: 'Crenley' },
              { qNum: 26, label: 'Stockfield' },
              { qNum: 27, label: 'Thornton' },
              { qNum: 28, label: 'Banford' },
              { qNum: 29, label: 'Greydon' },
              { qNum: 30, label: 'Ravenswood' },
            ],
            ddOptions: [
              { letter: 'A', text: 'The crime rate fell' },
              { letter: 'B', text: 'It helped create jobs for locals' },
              { letter: 'C', text: 'People had to move away' },
              { letter: 'D', text: 'House prices increased' },
              { letter: 'E', text: 'Tourism increased' },
              { letter: 'F', text: 'Local businesses suffered' },
              { letter: 'G', text: 'Traffic congestion became a problem' },
              { letter: 'H', text: 'Public transportation improved' },
              { letter: 'I', text: 'Its economic benefits were temporary' },
            ],
          },
          {
            id: 'm8-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 31–36',
            questionIds: [31, 32, 33, 34, 35, 36],
            instructions: ['Choose TWO letters, A–E, for each pair of questions.'],
            type: 'mcq-multi',
            multiItems: [
              {
                qNums: [31, 32],
                prompt: 'What do the speakers agree are TWO factors that help make a stadium profitable?',
                maxSelect: 2,
                options: [
                  { letter: 'A', text: 'the frequency of public transport' },
                  { letter: 'B', text: 'the capacity of the stadium' },
                  { letter: 'C', text: 'the location of the stadium' },
                  { letter: 'D', text: 'the state of repair of the stadium' },
                  { letter: 'E', text: 'the kind of sport played there' },
                ],
              },
              {
                qNums: [33, 34],
                prompt: 'Which TWO sections do the speakers agree should be included in the assignment?',
                maxSelect: 2,
                options: [
                  { letter: 'A', text: 'an examination of how stadiums are funded' },
                  { letter: 'B', text: 'the impact of international sporting events on stadiums' },
                  { letter: 'C', text: 'an evaluation of sports stadiums in different cities' },
                  { letter: 'D', text: 'the environmental impact of stadiums' },
                  { letter: 'E', text: 'how stadium designs have changed over time' },
                ],
              },
              {
                qNums: [35, 36],
                prompt: 'Which TWO things do the speakers say about published research on stadiums?',
                maxSelect: 2,
                options: [
                  { letter: 'A', text: 'It may be out of date' },
                  { letter: 'B', text: 'The focus is too general' },
                  { letter: 'C', text: 'It has been gathered over a long period' },
                  { letter: 'D', text: 'It is paid for by big businesses' },
                  { letter: 'E', text: 'There is not enough available' },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 37–49.',
        questionIds: [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49],
        sections: [
          {
            id: 'm8-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 37–49',
            questionIds: [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49],
            title: 'Queensland fruit fly',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: 'Introduction',
                items: [
                  { parts: [{ type: 'text', text: 'The Queensland fruit fly is the most serious pest in Australia' }] },
                  {
                    parts: [
                      { type: 'text', text: 'It can spread across the country through ' },
                      { type: 'gap', qNum: 37 },
                      { type: 'text', text: ' of fruit, or by flying' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'It attacks soft crops, but not hard-skinned fruit or ' },
                      { type: 'gap', qNum: 38 },
                    ],
                  },
                ],
              },
              {
                heading: 'Life cycle',
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'The four-stage life cycle takes about two weeks during ' },
                      { type: 'gap', qNum: 39 },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'Eggs are laid in the fruit, and larvae make their way to the ' },
                      { type: 'gap', qNum: 40 },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'After the fruit falls, the larvae make cocoons in the ' },
                      { type: 'gap', qNum: 41 },
                    ],
                  },
                ],
              },
              {
                heading: 'Older management strategies',
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'Spraying was common (now fewer chemicals are used for health reasons and to protect ' },
                      { type: 'gap', qNum: 42 },
                      { type: 'text', text: ')' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'At home, people make traps using a mix of yeast, ' },
                      { type: 'gap', qNum: 43 },
                      { type: 'text', text: ' and water' },
                    ],
                  },
                ],
              },
              {
                heading: 'Newer techniques',
                items: [
                  {
                    parts: [
                      { type: 'text', text: 'In the MAT technique, male fruit flies are attracted to a ' },
                      { type: 'gap', qNum: 44 },
                      { type: 'text', text: ' in a trap' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'Males and females can both be killed in traps that contain a poisonous ' },
                      { type: 'gap', qNum: 45 },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'Organic farmers use a ' },
                      { type: 'gap', qNum: 46 },
                      { type: 'text', text: ' made of natural materials to protect fruit' },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'These methods require integration and grower ' },
                      { type: 'gap', qNum: 47 },
                      { type: 'text', text: ' in a particular area' },
                    ],
                  },
                ],
              },
              {
                heading: 'Future developments',
                items: [
                  { parts: [{ type: 'text', text: 'Research is taking place in South Australia to breed sterile male fruit flies' }] },
                  {
                    parts: [
                      { type: 'text', text: 'To breed males only, researchers will use a gene that makes the female fly die at a certain ' },
                      { type: 'gap', qNum: 48 },
                    ],
                  },
                  {
                    parts: [
                      { type: 'text', text: 'Another plan is to breed flies where the young males and females can be separated because they are a different ' },
                      { type: 'gap', qNum: 49 },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MOCK 9: Ohope Holiday Park / Riding for the Disabled / Outdoor Play / Heat Pumps
  // =========================================================================
  {
    id: 'lmock-9',
    number: 9,
    title: 'IELTS Listening Mock Test 9',
    subtitle: 'Ohope Holiday Park · Riding for the Disabled · Outdoor Play Study · Heat Pumps',
    topics: ['Ohope Holiday Park', 'Riding for the Disabled', 'Outdoor Play Study', 'Heat Pump Technology'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/mock/main/53834.mp3',
    hasMap: false,
    questionIds: Q1_40,
    answerKey: {
      1: 'microwave',
      2: 'reception',
      3: 'shower',
      4: 'lake',
      5: '18/18%',
      6: 'tennis',
      7: 'fishing',
      8: 'farm',
      9: 'forest',
      10: 'ARATAKI',
      11: 'B',
      12: 'B',
      13: '40',
      14: '25',
      15: 'B',
      16: 'C',
      17: 'A',
      18: 'C',
      19: 'B,E',
      20: 'B,E',
      21: 'A,E',
      22: 'A,E',
      23: 'A,D',
      24: 'A,D',
      25: 'C,D',
      26: 'C,D',
      27: 'B',
      28: 'A',
      29: 'A',
      30: 'C',
      31: 'homes',
      32: 'solar',
      33: 'experience',
      34: 'boiler',
      35: 'air',
      36: 'bacteria',
      37: 'radiators',
      38: 'training',
      39: 'simple',
      40: 'supervisor',
    },
    multiGroups: [
      { qNums: [19, 20], answer: 'B,E' },
      { qNums: [21, 22], answer: 'A,E' },
      { qNums: [23, 24], answer: 'A,D' },
      { qNums: [25, 26], answer: 'C,D' },
    ],
    script: LISTENING_MOCK_SCRIPTS_BATCH2_A['lmock-9'],
    explanations: LISTENING_EXPLANATIONS_BATCH2_A['lmock-9'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–10.',
        questionIds: Q1_10,
        sections: [
          {
            id: 'm9-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–5',
            questionIds: [1, 2, 3, 4, 5],
            title: 'Ohope Holiday Park: Accommodation',
            instructions: [
              'Complete the table below.',
              'Write ONE WORD AND/OR A NUMBER for each answer.',
            ],
            type: 'table',
            tableRows: [
              {
                cells: [
                  { header: true, parts: [{ type: 'text', text: 'Type of cabin' }] },
                  { header: true, parts: [{ type: 'text', text: 'Location' }] },
                  { header: true, parts: [{ type: 'text', text: 'Facilities' }] },
                  { header: true, parts: [{ type: 'text', text: 'Cost and charges' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Basic', bold: true }] },
                  { parts: [{ type: 'text', text: 'next to the pool' }] },
                  { parts: [{ type: 'text', text: 'kitchen has a fridge and a ' }, { type: 'gap', qNum: 1 }] },
                  { parts: [{ type: 'text', text: '$35 per night' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Standard', bold: true }] },
                  { parts: [{ type: 'text', text: 'close to ' }, { type: 'gap', qNum: 2 }] },
                  { parts: [{ type: 'text', text: 'fully-equipped kitchen and a ' }, { type: 'gap', qNum: 3 }] },
                  { parts: [{ type: 'text', text: '$55 per night' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Standard Plus', bold: true }] },
                  { parts: [{ type: 'text', text: 'facing the ' }, { type: 'gap', qNum: 4 }] },
                  { parts: [{ type: 'text', text: 'comes with own spa' }] },
                  {
                    parts: [
                      { type: 'text', text: 'discount of ' },
                      { type: 'gap', qNum: 5, suffix: '%' },
                      { type: 'text', text: ' for bookings over ten nights' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'm9-p1-s2',
            partNumber: 1,
            questionRangeLabel: 'Questions 6–10',
            questionIds: [6, 7, 8, 9, 10],
            title: 'General information about the holiday park and the Ohope area',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                items: [
                  { parts: [{ type: 'text', text: 'The children can play ' }, { type: 'gap', qNum: 6 }, { type: 'text', text: ' for free.' }] },
                  { parts: [{ type: 'text', text: 'It’s possible to hire equipment for ' }, { type: 'gap', qNum: 7 }, { type: 'text', text: ' for an afternoon.' }] },
                  { parts: [{ type: 'text', text: 'The children could visit the local ' }, { type: 'gap', qNum: 8 }, { type: 'text', text: ' on Saturday and Sunday.' }] },
                  { parts: [{ type: 'text', text: 'There are guided tours of the ' }, { type: 'gap', qNum: 9 }, { type: 'text', text: ' every evening to see the birds.' }] },
                  { parts: [{ type: 'text', text: 'Contact ' }, { type: 'gap', qNum: 10 }, { type: 'text', text: ' to confirm the booking.' }] },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 11–20.',
        questionIds: Q11_20,
        sections: [
          {
            id: 'm9-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Questions 11–12',
            questionIds: [11, 12],
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 11,
                prompt: 'Joan normally gets up at',
                options: [
                  { letter: 'A', text: '5.30 a.m.' },
                  { letter: 'B', text: '6.30 a.m.' },
                  { letter: 'C', text: '7.30 a.m.' },
                ],
              },
              {
                qNum: 12,
                prompt: 'Joan’s first task of the day is to',
                options: [
                  { letter: 'A', text: 'clean the horses.' },
                  { letter: 'B', text: 'organize her son.' },
                  { letter: 'C', text: 'do farm work.' },
                ],
              },
            ],
          },
          {
            id: 'm9-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 13–14',
            questionIds: [13, 14],
            instructions: [
              'Complete the summary below.',
              'Write ONE WORD AND/OR A NUMBER for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                items: [
                  {
                    noBullet: true,
                    parts: [
                      { type: 'text', text: 'Joan’s official title in Riding for the Disabled (RDA) is chairperson. In her local district there are at present twenty-two riders and ' },
                      { type: 'gap', qNum: 13 },
                      { type: 'text', text: ' helpers on the volunteer list, out of whom ' },
                      { type: 'gap', qNum: 14 },
                      { type: 'text', text: ' come regularly.' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'm9-p2-s3',
            partNumber: 2,
            questionRangeLabel: 'Questions 15–18',
            questionIds: [15, 16, 17, 18],
            instructions: [
              'How much does Joan like doing each of the following activities?',
              'Choose the correct letter, A, B or C, next to questions 15–18.',
            ],
            type: 'map-radio',
            mapLetters: LETTERS_AC,
            mapLegend: [
              { letter: 'A', label: 'She really likes it' },
              { letter: 'B', label: 'She doesn’t mind it' },
              { letter: 'C', label: 'She hates it' },
            ],
            mapRows: [
              { qNum: 15, label: 'correspondence' },
              { qNum: 16, label: 'fund-raising' },
              { qNum: 17, label: 'calling riders' },
              { qNum: 18, label: 'organizing accounts' },
            ],
          },
          {
            id: 'm9-p2-s4',
            partNumber: 2,
            questionRangeLabel: 'Questions 19–20',
            questionIds: [19, 20],
            instructions: ['Choose TWO letters, A–E.'],
            type: 'mcq-multi',
            multiItems: [
              {
                qNums: [19, 20],
                prompt: 'Joan says the TWO ways the RDA needs to improve are by',
                maxSelect: 2,
                options: [
                  { letter: 'A', text: 'giving special training.' },
                  { letter: 'B', text: 'making fund-raising more effective.' },
                  { letter: 'C', text: 'opening more RDA centres.' },
                  { letter: 'D', text: 'providing more helpers.' },
                  { letter: 'E', text: 'recognizing difficulties of disabled riders.' },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 21–30.',
        questionIds: Q21_30,
        sections: [
          {
            id: 'm9-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 21–26',
            questionIds: [21, 22, 23, 24, 25, 26],
            instructions: ['Choose TWO letters, A–E, for each pair of questions.'],
            type: 'mcq-multi',
            multiItems: [
              {
                qNums: [21, 22],
                prompt: 'What do the speakers agree are the TWO reasons why children play outdoors less now than in the past?',
                maxSelect: 2,
                options: [
                  { letter: 'A', text: 'concerns about traffic' },
                  { letter: 'B', text: 'limited outdoor play facilities' },
                  { letter: 'C', text: 'increased time spent online' },
                  { letter: 'D', text: 'preference for indoor play' },
                  { letter: 'E', text: 'reduction in free time' },
                ],
              },
              {
                qNums: [23, 24],
                prompt: 'In his assignment, which TWO aspects of outdoor play does Ravi want to focus on?',
                maxSelect: 2,
                options: [
                  { letter: 'A', text: 'how it helps children to evaluate risk' },
                  { letter: 'B', text: 'how it broadens their horizons' },
                  { letter: 'C', text: 'how it aids children’s muscular development' },
                  { letter: 'D', text: 'how it improves children’s digestion' },
                  { letter: 'E', text: 'how it teaches children about the environment' },
                ],
              },
              {
                qNums: [25, 26],
                prompt: 'According to Ravi, in which TWO ways are children’s periods of outdoor play now different from a generation ago?',
                maxSelect: 2,
                options: [
                  { letter: 'A', text: 'They are less dangerous.' },
                  { letter: 'B', text: 'They involve fewer children.' },
                  { letter: 'C', text: 'They usually last a shorter time.' },
                  { letter: 'D', text: 'They include fewer made-up games.' },
                  { letter: 'E', text: 'They involve fewer chasing games.' },
                ],
              },
            ],
          },
          {
            id: 'm9-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 27–30',
            questionIds: [27, 28, 29, 30],
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 27,
                prompt: 'Ravi thinks parents should be more concerned about the decline of outdoor play because',
                options: [
                  { letter: 'A', text: 'it affects family relationships.' },
                  { letter: 'B', text: 'it leads to health problems later in life.' },
                  { letter: 'C', text: 'it makes childhood less enjoyable.' },
                ],
              },
              {
                qNum: 28,
                prompt: 'What does Ravi say that schools should do with regard to outdoor play?',
                options: [
                  { letter: 'A', text: 'revise their aims' },
                  { letter: 'B', text: 'spend more money on it' },
                  { letter: 'C', text: 'listen to the views of parents' },
                ],
              },
              {
                qNum: 29,
                prompt: 'What did Smith and Barker say about children in rural areas?',
                options: [
                  { letter: 'A', text: 'They tend not to be allowed on farmland.' },
                  { letter: 'B', text: 'They receive more supervision out of doors.' },
                  { letter: 'C', text: 'They spend more time outdoors than city children.' },
                ],
              },
              {
                qNum: 30,
                prompt: 'What problem does Dr Chang highlight about Smith and Barker’s research?',
                options: [
                  { letter: 'A', text: 'Its findings are inconclusive.' },
                  { letter: 'B', text: 'It is too old to be useful.' },
                  { letter: 'C', text: 'Its focus is limited.' },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 31–40.',
        questionIds: Q31_40,
        sections: [
          {
            id: 'm9-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 31–40',
            questionIds: Q31_40,
            title: 'Field trial – heat pump technology',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: 'Background',
                items: [
                  { parts: [{ type: 'text', text: 'Aim in UK is to reduce carbon emissions from energy consumed in ' }, { type: 'gap', qNum: 31 }, { type: 'text', text: ' by approximately 25%' }] },
                  { parts: [{ type: 'text', text: 'Most popular ‘green’ energy: ' }, { type: 'gap', qNum: 32 }] },
                  { parts: [{ type: 'text', text: 'Little investment in heat pumps in UK due to lack of ' }, { type: 'gap', qNum: 33 }, { type: 'text', text: ' in using them' }] },
                ],
              },
              {
                heading: 'What is a heat pump?',
                items: [
                  { parts: [{ type: 'text', text: 'Heat pumps serve the same purpose as a ' }, { type: 'gap', qNum: 34 }] },
                  { parts: [{ type: 'text', text: 'Most heat pumps get heat from the earth or the ' }, { type: 'gap', qNum: 35 }] },
                  { parts: [{ type: 'text', text: 'Water is heated to 60°C to destroy ' }, { type: 'gap', qNum: 36 }] },
                ],
              },
              {
                heading: 'The field trial',
                items: [
                  { parts: [{ type: 'text', text: '83 sites across the UK' }] },
                  { parts: [{ type: 'text', text: 'Central heating systems monitored: ' }, { type: 'gap', qNum: 37 }, { type: 'text', text: ' and under-floor heating' }] },
                  { parts: [{ type: 'text', text: 'Key conclusions:', bold: true }] },
                  { indent: 1, parts: [{ type: 'text', text: 'Installation: need to provide improved ' }, { type: 'gap', qNum: 38 }, { type: 'text', text: ' in pump-fitting technique' }] },
                  { indent: 1, parts: [{ type: 'gap', qNum: 39 }, { type: 'text', text: ' designs performed best' }] },
                  { indent: 1, parts: [{ type: 'text', text: 'Customers needed to be told about regulating the controls' }] },
                  { indent: 1, parts: [{ type: 'text', text: 'Need for a ' }, { type: 'gap', qNum: 40 }, { type: 'text', text: ' to co-ordinate the installation' }] },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MOCK 10: Friedberg Insurance / Hospitality / Music Experiment / Migration
  // =========================================================================
  {
    id: 'lmock-10',
    number: 10,
    title: 'IELTS Listening Mock Test 10',
    subtitle: 'Friedberg Insurance · Hospitality College Plan · Music Experiment · Early Migration',
    topics: ['Friedberg Insurance Claim', 'Hospitality Training Plan', 'Music Experiment', 'Early Migration to America'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/auddio/main/53453.mp3',
    hasMap: true,
    questionIds: Q1_40,
    answerKey: {
      1: 'CWX576884',
      2: '9 months/nine months',
      3: 'GO194KE/GO19 4KE',
      4: 'Middle st/Middle st./Middle street',
      5: 'wood',
      6: 'water',
      7: 'switched off/switched-off',
      8: 'engineer',
      9: 'Tuesday',
      10: 'post office/the post office',
      11: 'C',
      12: 'A',
      13: 'A',
      14: 'C',
      15: 'B',
      16: 'J',
      17: 'C',
      18: 'B',
      19: 'E',
      20: 'F',
      21: 'A',
      22: 'B',
      23: 'C',
      24: 'B',
      25: 'B',
      26: 'E',
      27: 'C',
      28: 'G',
      29: 'B',
      30: 'D',
      31: 'ice',
      32: 'animals/animal',
      33: 'teeth/tooth',
      34: 'resources/resource',
      35: 'weapons/weapon',
      36: 'boats/boat',
      37: 'plants/plant',
      38: 'climate',
      39: 'navigational/navigation',
      40: 'current',
    },
    multiGroups: [],
    script: LISTENING_MOCK_SCRIPTS_BATCH2_A['lmock-10'],
    explanations: LISTENING_EXPLANATIONS_BATCH2_A['lmock-10'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–10.',
        questionIds: Q1_10,
        sections: [
          {
            id: 'm10-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–10',
            questionIds: Q1_10,
            title: 'Friedberg Insurance — Accident Claim Form',
            instructions: [
              'Complete the form below.',
              'Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: 'Policy details',
                items: [
                  { parts: [{ type: 'text', text: 'Example — Type of insurance: household', italic: true }] },
                  { parts: [{ type: 'text', text: 'Policy reference: ' }, { type: 'gap', qNum: 1 }] },
                  { parts: [{ type: 'text', text: 'Time since previous claim: ' }, { type: 'gap', qNum: 2 }] },
                ],
              },
              {
                heading: 'Policy holder details',
                items: [
                  { parts: [{ type: 'text', text: 'Postcode: ' }, { type: 'gap', qNum: 3 }] },
                  { parts: [{ type: 'text', text: 'Address: 120, ' }, { type: 'gap', qNum: 4 }, { type: 'text', text: ', Gosport' }] },
                  { parts: [{ type: 'text', text: 'Name: Rose Maynard' }] },
                ],
              },
              {
                heading: 'Current claim',
                items: [
                  { parts: [{ type: 'text', text: 'Damage to: floor covering (material: ' }, { type: 'gap', qNum: 5 }, { type: 'text', text: ')' }] },
                  { parts: [{ type: 'text', text: 'Cause of damage: ' }, { type: 'gap', qNum: 6 }, { type: 'text', text: ' from washing machine' }] },
                ],
              },
              {
                heading: 'Action taken',
                items: [
                  { parts: [{ type: 'text', text: 'Client ' }, { type: 'gap', qNum: 7 }, { type: 'text', text: ' the washing machine' }] },
                  { parts: [{ type: 'text', text: 'After mopping the floor she called the ' }, { type: 'gap', qNum: 8 }] },
                ],
              },
              {
                heading: 'Arrangements for inspection',
                items: [
                  { parts: [{ type: 'text', text: 'Day: on ' }, { type: 'gap', qNum: 9 }, { type: 'text', text: ' next week' }] },
                  { parts: [{ type: 'text', text: 'Special instructions (if any): house is opposite the ' }, { type: 'gap', qNum: 10 }, { type: 'text', text: ' (number on gate)' }] },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 11–20.',
        questionIds: Q11_20,
        sections: [
          {
            id: 'm10-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Questions 11–15',
            questionIds: [11, 12, 13, 14, 15],
            title: 'Information day: Training courses for workers in the hospitality industry',
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 11,
                prompt: 'What has the speaker enjoyed most about working in hospitality?',
                options: [
                  { letter: 'A', text: 'the range of jobs available' },
                  { letter: 'B', text: 'the range of countries he has visited' },
                  { letter: 'C', text: 'the range of people he has worked with' },
                ],
              },
              {
                qNum: 12,
                prompt: 'What point does the speaker make about kitchen assistants?',
                options: [
                  { letter: 'A', text: 'The long hours will not suit everyone.' },
                  { letter: 'B', text: 'Their work is sometimes quite boring.' },
                  { letter: 'C', text: 'The pay is not particularly good.' },
                ],
              },
              {
                qNum: 13,
                prompt: 'According to the speaker, which job is sometimes undervalued?',
                options: [
                  { letter: 'A', text: 'porter' },
                  { letter: 'B', text: 'cleaner' },
                  { letter: 'C', text: 'dishwasher' },
                ],
              },
              {
                qNum: 14,
                prompt: 'Experience in reception may help employees',
                options: [
                  { letter: 'A', text: 'to learn foreign languages.' },
                  { letter: 'B', text: 'to manage situations successfully.' },
                  { letter: 'C', text: 'to get a better job eventually.' },
                ],
              },
              {
                qNum: 15,
                prompt: 'The speaker says that interview skills',
                options: [
                  { letter: 'A', text: 'are particularly important in hospitality.' },
                  { letter: 'B', text: 'are easy to learn if you have some practice.' },
                  { letter: 'C', text: 'are understood better now than in the past.' },
                ],
              },
            ],
          },
          {
            id: 'm10-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 16–20',
            questionIds: [16, 17, 18, 19, 20],
            instructions: [
              'Label the plan below.',
              'Choose the correct letter, A–J, next to questions 16–20.',
            ],
            type: 'map-radio',
            mapImageUrl: '/assets/lmock10-hospitality-map.png',
            mapImageAlt: 'Hospitality College Plan Map',
            mapLetters: LETTERS_AJ,
            mapRows: [
              { qNum: 16, label: 'Restaurant Service' },
              { qNum: 17, label: 'Kitchen Hands' },
              { qNum: 18, label: 'Porters, Cleaners, Dishwashers' },
              { qNum: 19, label: 'Receptionists' },
              { qNum: 20, label: 'Interview Skills' },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 21–30.',
        questionIds: Q21_30,
        sections: [
          {
            id: 'm10-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 21–25',
            questionIds: [21, 22, 23, 24, 25],
            title: 'Music Experiment',
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 21,
                prompt: 'According to the students, the incorrect reporting of the Mozart experiment led to',
                options: [
                  { letter: 'A', text: 'a reassessment of music in education' },
                  { letter: 'B', text: 'a journalist losing his job' },
                  { letter: 'C', text: 'increased sales of classical music worldwide' },
                ],
              },
              {
                qNum: 22,
                prompt: 'What were the findings of the elephant experiment?',
                options: [
                  { letter: 'A', text: 'The music helped the elephants to respond to the zookeepers.' },
                  { letter: 'B', text: 'It was not clear why the elephants responded to the music.' },
                  { letter: 'C', text: 'The elephants’ behaviour was not affected by the music.' },
                ],
              },
              {
                qNum: 23,
                prompt: 'The students decide not to use the elephant experiment in their talk because',
                options: [
                  { letter: 'A', text: 'they think it was poorly designed.' },
                  { letter: 'B', text: 'another group is using the research.' },
                  { letter: 'C', text: 'the article is not from an academic source.' },
                ],
              },
              {
                qNum: 24,
                prompt: 'What kind of music had the biggest effect on the tamarin monkeys?',
                options: [
                  { letter: 'A', text: 'classical music played at a faster speed than normal' },
                  { letter: 'B', text: 'human music combined with monkey calls' },
                  { letter: 'C', text: 'any music played at a high volume' },
                ],
              },
              {
                qNum: 25,
                prompt: 'What impressed the students most about Taylor?',
                options: [
                  { letter: 'A', text: 'the speed with which he got results' },
                  { letter: 'B', text: 'his hard work and determination' },
                  { letter: 'C', text: 'the film about his work' },
                ],
              },
            ],
          },
          {
            id: 'm10-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 26–30',
            questionIds: [26, 27, 28, 29, 30],
            instructions: [
              'What problem do the speakers identify for each of the following lesson ideas?',
              'Choose FIVE answers from the box and drag the correct letter, A–G, next to questions 26–30.',
            ],
            type: 'drag-drop',
            ddTargetsTitle: 'Lesson ideas',
            ddBankTitle: 'Problems',
            ddRows: [
              { qNum: 26, label: 'Making musical instruments' },
              { qNum: 27, label: 'Musical survey' },
              { qNum: 28, label: 'Music word games' },
              { qNum: 29, label: 'Music and painting' },
              { qNum: 30, label: 'Music quiz' },
            ],
            ddOptions: [
              { letter: 'A', text: 'It will take too much time' },
              { letter: 'B', text: 'There is too much preparation' },
              { letter: 'C', text: 'It’s too similar to other lessons' },
              { letter: 'D', text: 'It won’t last long enough' },
              { letter: 'E', text: 'It may be difficult to control the class' },
              { letter: 'F', text: 'It will be too easy' },
              { letter: 'G', text: 'The students might be bored' },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 31–40.',
        questionIds: Q31_40,
        sections: [
          {
            id: 'm10-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 31–40',
            questionIds: Q31_40,
            title: 'Early Migration to America',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                items: [
                  { parts: [{ type: 'text', text: 'Humans migrated from Northern Asia to Alaska via a land bridge' }] },
                  { parts: [{ type: 'text', text: 'The area consists of a dry grassland plain up to 2000 km²' }] },
                  { parts: [{ type: 'text', text: 'The winter is cold and long with strong winds but free from ' }, { type: 'gap', qNum: 31 }] },
                  { parts: [{ type: 'text', text: 'The earliest group of humans followed ' }, { type: 'gap', qNum: 32 }, { type: 'text', text: ' to Alaska' }] },
                  { parts: [{ type: 'text', text: 'Anthropologists found similar shaped ' }, { type: 'gap', qNum: 33 }, { type: 'text', text: ' in people in Northern Asia and in North America' }] },
                  { parts: [{ type: 'text', text: 'The land is covered with glaciers, which makes it difficult to find ' }, { type: 'gap', qNum: 34 }] },
                  { parts: [{ type: 'text', text: 'The other evidence was in the form of ' }, { type: 'gap', qNum: 35 }, { type: 'text', text: ' for hunting' }] },
                  { parts: [{ type: 'text', text: 'Some scientists believe first settlers moved from north to south' }] },
                  { parts: [{ type: 'text', text: 'But no ' }, { type: 'gap', qNum: 36 }, { type: 'text', text: ' have been found to support the theory' }] },
                  { parts: [{ type: 'text', text: 'Excavations revealed dozens of people living in some huts by a stream' }] },
                  { parts: [{ type: 'text', text: 'Scientists found a variety of ' }, { type: 'gap', qNum: 37 }, { type: 'text', text: ' in the sea, such as seaweed' }] },
                  { parts: [{ type: 'text', text: 'However, some archaeologists did not believe the first humans arrived via Alaska.' }] },
                  { parts: [{ type: 'text', text: 'They thought the ' }, { type: 'gap', qNum: 38 }, { type: 'text', text: ' was too bad for humans to survive in' }] },
                  { parts: [{ type: 'text', text: 'They doubt the ' }, { type: 'gap', qNum: 39 }, { type: 'text', text: ' skills of the early people for such a long voyage' }] },
                  { parts: [{ type: 'text', text: 'People believe the theory because there is a strong ' }, { type: 'gap', qNum: 40 }, { type: 'text', text: ' in the Pacific Ocean' }] },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MOCK 11: Car Club Scheme / Market Manager / Community Centre / Citizen Science
  // =========================================================================
  {
    id: 'lmock-11',
    number: 11,
    title: 'IELTS Listening Mock Test 11',
    subtitle: 'Car Club Scheme · Market Manager · Community Centre Plan · Scientific Research',
    topics: ['Car Club Scheme', 'Market Manager', 'Community Centre Plan', 'Citizen Science Research'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/rthcbf/main/Audios%2B(%40realexamielts).mp3',
    hasMap: true,
    questionIds: Q1_40,
    answerKey: {
      1: 'ISLIP',
      2: 'school',
      3: 'computer',
      4: 'phone/telephone',
      5: '5.96/£5.96',
      6: 'fuel',
      7: 'discount',
      8: 'insurance',
      9: '12.50/£12.50/12.5',
      10: 'environment/enveronment',
      11: 'C',
      12: 'B',
      13: 'A',
      14: 'A',
      15: 'B',
      16: 'B',
      17: 'B,C',
      18: 'B,C',
      19: 'A,B',
      20: 'A,B',
      21: 'F',
      22: 'I',
      23: 'J',
      24: 'G',
      25: 'A',
      26: 'E',
      27: 'H',
      28: 'A',
      29: 'B',
      30: 'C',
      31: 'degree',
      32: 'curiosity',
      33: 'funding',
      34: 'battery/batteries',
      35: 'lake',
      36: 'bacteria',
      37: 'wings/wing',
      38: 'yellow',
      39: 'mushroom/mushrooms',
      40: 'chicks/chick',
    },
    multiGroups: [
      { qNums: [17, 18], answer: 'B,C' },
      { qNums: [19, 20], answer: 'A,B' },
    ],
    script: LISTENING_MOCK_SCRIPTS_BATCH2_B['lmock-11'],
    explanations: LISTENING_EXPLANATIONS_BATCH2_B['lmock-11'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–10.',
        questionIds: Q1_10,
        sections: [
          {
            id: 'm11-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–10',
            questionIds: Q1_10,
            title: 'Car Club Scheme',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD AND/OR A NUMBER for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                items: [
                  { parts: [{ type: 'text', text: 'How the scheme works: Every member has access to a fleet of cars' }] },
                ],
              },
              {
                heading: 'Nearest location:',
                items: [
                  { parts: [{ type: 'gap', qNum: 1 }, { type: 'text', text: ' Street, near the ' }, { type: 'gap', qNum: 2 }] },
                ],
              },
              {
                heading: 'Using the car:',
                items: [
                  { parts: [{ type: 'text', text: 'Use membership card to unlock the car' }] },
                  { parts: [{ type: 'text', text: 'Enter number on the ' }, { type: 'gap', qNum: 3 }, { type: 'text', text: ' in the car' }] },
                ],
              },
              {
                heading: 'Booking:',
                items: [
                  { parts: [{ type: 'text', text: 'Small charge for using the ' }, { type: 'gap', qNum: 4 }, { type: 'text', text: ' to book' }] },
                ],
              },
              {
                heading: 'Cost:',
                items: [
                  { parts: [{ type: 'text', text: 'Maximum cost: ' }, { type: 'gap', qNum: 5, prefix: '£' }, { type: 'text', text: ' an hour' }] },
                  { parts: [{ type: 'text', text: 'Cost of ' }, { type: 'gap', qNum: 6 }, { type: 'text', text: ' is included' }] },
                  { parts: [{ type: 'text', text: 'There is a ' }, { type: 'gap', qNum: 7 }, { type: 'text', text: ' for family members' }] },
                  { parts: [{ type: 'text', text: '£10 a month supplement to cover the higher price of ' }, { type: 'gap', qNum: 8 }, { type: 'text', text: ' for younger drivers' }] },
                  { parts: [{ type: 'text', text: 'Members can have a ‘frequent users card’ for an extra ' }, { type: 'gap', qNum: 9, prefix: '£' }, { type: 'text', text: ' a month' }] },
                ],
              },
              {
                heading: 'Other information:',
                items: [
                  { parts: [{ type: 'text', text: 'Pets are not allowed in the cars' }] },
                  { parts: [{ type: 'text', text: 'Scheme is good for the ' }, { type: 'gap', qNum: 10 }] },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 11–20.',
        questionIds: Q11_20,
        sections: [
          {
            id: 'm11-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Questions 11–16',
            questionIds: [11, 12, 13, 14, 15, 16],
            title: 'Market manager',
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 11,
                prompt: 'How did Tracy first get involved in Mahana Market?',
                options: [
                  { letter: 'A', text: 'She set up the website' },
                  { letter: 'B', text: 'She had a stall there' },
                  { letter: 'C', text: 'She made things to be sold there' },
                ],
              },
              {
                qNum: 12,
                prompt: 'Tracy became the market manager when',
                options: [
                  { letter: 'A', text: 'the previous managers had an argument' },
                  { letter: 'B', text: 'the market was threatened with closure' },
                  { letter: 'C', text: 'the existing manager asked her to take the job' },
                ],
              },
              {
                qNum: 13,
                prompt: 'What new focus did Tracy give the market?',
                options: [
                  { letter: 'A', text: 'locally produced crafts' },
                  { letter: 'B', text: 'fresh fruit and vegetables' },
                  { letter: 'C', text: 'a greater variety of products' },
                ],
              },
              {
                qNum: 14,
                prompt: 'What does Tracy say about entertainment at the market?',
                options: [
                  { letter: 'A', text: 'Anyone is welcome to provide entertainment' },
                  { letter: 'B', text: 'Entertainers need to be able to do a variety of things' },
                  { letter: 'C', text: 'Some entertainers have gone on to become famous' },
                ],
              },
              {
                qNum: 15,
                prompt: 'How did Tracy get the idea of setting up a second market?',
                options: [
                  { letter: 'A', text: 'from members of the public' },
                  { letter: 'B', text: 'from traders at Mahana Market' },
                  { letter: 'C', text: 'from the local authorities' },
                ],
              },
              {
                qNum: 16,
                prompt: 'What happens at the Kids’ Market?',
                options: [
                  { letter: 'A', text: 'Children make toys to be sold' },
                  { letter: 'B', text: 'Children sell their own possessions' },
                  { letter: 'C', text: 'Children raise money for the local school' },
                ],
              },
            ],
          },
          {
            id: 'm11-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 17–20',
            questionIds: [17, 18, 19, 20],
            instructions: ['Choose TWO letters, A–E, for each pair of questions.'],
            type: 'mcq-multi',
            multiItems: [
              {
                qNums: [17, 18],
                prompt: 'Which TWO things does Tracy find most difficult about her job?',
                maxSelect: 2,
                options: [
                  { letter: 'A', text: 'ensuring regulations are followed' },
                  { letter: 'B', text: 'the amount of administration involved' },
                  { letter: 'C', text: 'dealing with conflict between stallholders' },
                  { letter: 'D', text: 'the early start and long hours' },
                  { letter: 'E', text: 'introducing changes to existing systems' },
                ],
              },
              {
                qNums: [19, 20],
                prompt: 'Which TWO pieces of advice does Tracy give people thinking of having a market stall?',
                maxSelect: 2,
                options: [
                  { letter: 'A', text: 'Try to vary your stock regularly' },
                  { letter: 'B', text: 'Don’t be discouraged if you don’t sell much at first' },
                  { letter: 'C', text: 'Make sure you choose the right type of market' },
                  { letter: 'D', text: 'Offer goods at low prices for the first few weeks' },
                  { letter: 'E', text: 'Take care with the presentation of objects on the stall' },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 21–30.',
        questionIds: Q21_30,
        sections: [
          {
            id: 'm11-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 21–27',
            questionIds: [21, 22, 23, 24, 25, 26, 27],
            instructions: [
              'Label the plan below.',
              'Choose the correct letter, A–J, next to questions 21–27.',
            ],
            type: 'map-radio',
            mapImageUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/ASSDR/main/image.png',
            mapImageAlt: 'Potential Community Centre Floor Plan',
            mapLetters: LETTERS_AJ,
            mapRows: [
              { qNum: 21, label: 'Coffee lounge' },
              { qNum: 22, label: 'Technology room' },
              { qNum: 23, label: 'Music room' },
              { qNum: 24, label: 'TV room' },
              { qNum: 25, label: 'Reading room' },
              { qNum: 26, label: 'Meeting room' },
              { qNum: 27, label: 'Office' },
            ],
          },
          {
            id: 'm11-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 28–30',
            questionIds: [28, 29, 30],
            instructions: [
              'Who do Lindy and Baz agree should do each job?',
              'Choose the correct letter, A, B or C, next to questions 28–30.',
            ],
            type: 'map-radio',
            mapLetters: LETTERS_AC,
            mapLegend: [
              { letter: 'A', label: 'Lindy' },
              { letter: 'B', label: 'Baz' },
              { letter: 'C', label: 'both Lindy and Baz' },
            ],
            mapRows: [
              { qNum: 28, label: 'investigate other community centres' },
              { qNum: 29, label: 'find out about planning regulations' },
              { qNum: 30, label: 'research the history of the house' },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 31–40.',
        questionIds: Q31_40,
        sections: [
          {
            id: 'm11-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 31–40',
            questionIds: Q31_40,
            title: 'How Ordinary People Assist in Scientific Research',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD AND/OR A NUMBER for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: 'Collecting data',
                items: [
                  { parts: [{ type: 'text', text: '‘Ordinary people’ involved in data collection include those without a ' }, { type: 'gap', qNum: 31 }, { type: 'text', text: ' and school children.' }] },
                  { parts: [{ type: 'text', text: 'Volunteers tend to share a strong sense of ' }, { type: 'gap', qNum: 32 }, { type: 'text', text: ' about the world.' }] },
                  { parts: [{ type: 'text', text: 'Scientists do not always get enough ' }, { type: 'gap', qNum: 33 }, { type: 'text', text: ', so volunteers are extremely important.' }] },
                ],
              },
              {
                heading: 'Previous projects',
                items: [
                  { parts: [{ type: 'text', text: 'Wheel Power compared types of ' }, { type: 'gap', qNum: 34 }, { type: 'text', text: ' used in cars.' }] },
                  { parts: [{ type: 'text', text: 'The Bankside project checked the health of a ' }, { type: 'gap', qNum: 35 }, { type: 'text', text: ' by taking water samples.' }] },
                  { parts: [{ type: 'text', text: 'The Thompson Project investigated the presence of so much ' }, { type: 'gap', qNum: 36 }, { type: 'text', text: ' in earth where crops grew.' }] },
                ],
              },
              {
                heading: 'Insect study',
                items: [
                  { parts: [{ type: 'text', text: 'One group measured the ' }, { type: 'gap', qNum: 37 }, { type: 'text', text: ' of various insects.' }] },
                  { parts: [{ type: 'text', text: 'Insects were trapped using cheap plates that were ' }, { type: 'gap', qNum: 38 }, { type: 'text', text: ' in colour.' }] },
                ],
              },
              {
                heading: 'Newton Park',
                items: [
                  { parts: [{ type: 'text', text: 'A hiker found a rare type of ' }, { type: 'gap', qNum: 39 }, { type: 'text', text: ' in the area.' }] },
                  { parts: [{ type: 'text', text: 'Volunteers were required to count ' }, { type: 'gap', qNum: 40 }, { type: 'text', text: ' in a bird research project.' }] },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MOCK 12: Travel Agency / Tony Reynolds Electrical / Art Portfolio / Hospital Gardens
  // =========================================================================
  {
    id: 'lmock-12',
    number: 12,
    title: 'IELTS Listening Mock Test 12',
    subtitle: 'Australia Travel Quote · Tony Reynolds Electrical · Art Portfolio · Hospital Gardens',
    topics: ['Australia Travel Quote', 'Tony Reynolds Electrical', 'Art Portfolio', 'Hospital Gardens'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/303030/main/july%2B2%2Btest%2B%2B(2).mp3',
    hasMap: false,
    questionIds: Q1_40,
    answerKey: {
      1: 'Thorn',
      2: '5 days/five days/5',
      3: 'gold coast',
      4: 'apartment/an apartment',
      5: 'C',
      6: 'A',
      7: 'C',
      8: 'B,E,F',
      9: 'B,E,F',
      10: 'B,E,F',
      11: 'cars/car',
      12: '1928',
      13: 'cinema',
      14: 'quality',
      15: 'factory',
      16: 'waste',
      17: 'safety',
      18: 'website',
      19: 'customers/customer',
      20: 'money',
      21: 'B',
      22: 'B',
      23: 'C',
      24: 'A',
      25: 'C',
      26: 'C',
      27: 'E',
      28: 'C',
      29: 'D',
      30: 'B',
      31: 'infection/infections',
      32: 'wall',
      33: 'stress',
      34: 'heart',
      35: 'immune',
      36: 'interviews/interview',
      37: 'fountain',
      38: 'furniture',
      39: 'birds/bird',
      40: 'society',
    },
    multiGroups: [{ qNums: [8, 9, 10], answer: 'B,E,F' }],
    script: LISTENING_MOCK_SCRIPTS_BATCH2_B['lmock-12'],
    explanations: LISTENING_EXPLANATIONS_BATCH2_B['lmock-12'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–10.',
        questionIds: Q1_10,
        sections: [
          {
            id: 'm12-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–4',
            questionIds: [1, 2, 3, 4],
            title: 'Travel Agency Client Quotation Form',
            instructions: [
              'Complete the form below.',
              'Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                items: [
                  { parts: [{ type: 'text', text: 'Country of destination: Australia' }] },
                  { parts: [{ type: 'text', text: 'Surname: ' }, { type: 'gap', qNum: 1 }] },
                  { parts: [{ type: 'text', text: 'Month of travel: July' }] },
                  { parts: [{ type: 'text', text: 'Length of stay: ' }, { type: 'gap', qNum: 2 }] },
                  { parts: [{ type: 'text', text: 'Possible dates of travel: within first fortnight' }] },
                  { parts: [{ type: 'text', text: 'Airport: Brisbane' }] },
                  { parts: [{ type: 'text', text: 'Area of destination: the ' }, { type: 'gap', qNum: 3 }, { type: 'text', text: ' (near Brisbane)' }] },
                  { parts: [{ type: 'text', text: 'Type of accommodation: ' }, { type: 'gap', qNum: 4 }] },
                ],
              },
            ],
          },
          {
            id: 'm12-p1-s2',
            partNumber: 1,
            questionRangeLabel: 'Questions 5–7',
            questionIds: [5, 6, 7],
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 5,
                prompt: 'According to the client, the children’s favourite theme park will be',
                options: [
                  { letter: 'A', text: 'Movieworld' },
                  { letter: 'B', text: 'Dreamworld' },
                  { letter: 'C', text: 'Waterworld' },
                ],
              },
              {
                qNum: 6,
                prompt: 'At the wildlife sanctuary they will be able to take close-up photographs of',
                options: [
                  { letter: 'A', text: 'the crocodiles' },
                  { letter: 'B', text: 'the kangaroos' },
                  { letter: 'C', text: 'the koalas' },
                ],
              },
              {
                qNum: 7,
                prompt: 'The client wants the accommodation to be near',
                options: [
                  { letter: 'A', text: 'the beach' },
                  { letter: 'B', text: 'nightclubs' },
                  { letter: 'C', text: 'shopping facilities' },
                ],
              },
            ],
          },
          {
            id: 'm12-p1-s3',
            partNumber: 1,
            questionRangeLabel: 'Questions 8–10',
            questionIds: [8, 9, 10],
            instructions: ['Choose THREE letters, A–G.'],
            type: 'mcq-multi',
            multiItems: [
              {
                qNums: [8, 9, 10],
                prompt: 'Which THREE facilities does the client want at her accommodation?',
                maxSelect: 3,
                options: [
                  { letter: 'A', text: 'childcare' },
                  { letter: 'B', text: 'playroom' },
                  { letter: 'C', text: 'parking' },
                  { letter: 'D', text: 'gym' },
                  { letter: 'E', text: 'laundry' },
                  { letter: 'F', text: 'cleaning' },
                  { letter: 'G', text: 'sauna/spa' },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 11–20.',
        questionIds: Q11_20,
        sections: [
          {
            id: 'm12-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Questions 11–16',
            questionIds: [11, 12, 13, 14, 15, 16],
            instructions: [
              'Complete the sentences below.',
              'Write ONE WORD AND/OR A NUMBER for each answer.',
            ],
            type: 'sentence',
            sentenceItems: [
              { qNum: 11, parts: [{ type: 'text', text: 'Tony Reynolds’ first business produced ' }, { type: 'gap', qNum: 11 }] },
              { qNum: 12, parts: [{ type: 'text', text: 'Reynolds Electrical was started in the year ' }, { type: 'gap', qNum: 12 }] },
              { qNum: 13, parts: [{ type: 'text', text: 'There was previously a ' }, { type: 'gap', qNum: 13 }, { type: 'text', text: ' where the company is now based' }] },
              { qNum: 14, parts: [{ type: 'text', text: 'The ' }, { type: 'gap', qNum: 14 }, { type: 'text', text: ' of the products is an important factor for customers' }] },
              { qNum: 15, parts: [{ type: 'text', text: 'The company is building a new ' }, { type: 'gap', qNum: 15 }] },
              { qNum: 16, parts: [{ type: 'text', text: 'The company recently won an award for its success in reducing ' }, { type: 'gap', qNum: 16 }] },
            ],
          },
          {
            id: 'm12-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 17–20',
            questionIds: [17, 18, 19, 20],
            instructions: [
              'Complete the table below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'table',
            tableRows: [
              {
                cells: [
                  { header: true, parts: [{ type: 'text', text: 'Day' }] },
                  { header: true, parts: [{ type: 'text', text: 'Topic' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Monday', bold: true }] },
                  { parts: [{ type: 'text', text: 'possible improvements in ' }, { type: 'gap', qNum: 17 }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Tuesday', bold: true }] },
                  { parts: [{ type: 'gap', qNum: 18 }, { type: 'text', text: ' development' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Wednesday', bold: true }] },
                  { parts: [{ type: 'text', text: 'communication with ' }, { type: 'gap', qNum: 19 }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Thursday', bold: true }] },
                  { parts: [{ type: 'text', text: 'getting the right staff' }] },
                ],
              },
              {
                cells: [
                  { parts: [{ type: 'text', text: 'Friday', bold: true }] },
                  { parts: [{ type: 'text', text: 'making sure the company has enough ' }, { type: 'gap', qNum: 20 }] },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 21–30.',
        questionIds: Q21_30,
        sections: [
          {
            id: 'm12-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 21–26',
            questionIds: [21, 22, 23, 24, 25, 26],
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 21,
                prompt: 'According to Sandra, what is the most important thing to demonstrate in the portfolio?',
                options: [
                  { letter: 'A', text: 'creativity' },
                  { letter: 'B', text: 'development' },
                  { letter: 'C', text: 'quality' },
                ],
              },
              {
                qNum: 22,
                prompt: 'What is Charlie going to include to show his understanding of design?',
                options: [
                  { letter: 'A', text: 'some photos' },
                  { letter: 'B', text: 'a poster' },
                  { letter: 'C', text: 'a publicity flyer' },
                ],
              },
              {
                qNum: 23,
                prompt: 'Charlie and Sandra choose drawings of the human body to show their ability to',
                options: [
                  { letter: 'A', text: 'provide realistic detail' },
                  { letter: 'B', text: 'portray everyday situations' },
                  { letter: 'C', text: 'represent movement' },
                ],
              },
              {
                qNum: 24,
                prompt: 'Why does Charlie advise Sandra not to include her work on deserts?',
                options: [
                  { letter: 'A', text: 'It needs explanation' },
                  { letter: 'B', text: 'It will take up too much space' },
                  { letter: 'C', text: 'It doesn’t fit in with the rest of her work' },
                ],
              },
              {
                qNum: 25,
                prompt: 'What did Sandra think was the best advice from their tutor?',
                options: [
                  { letter: 'A', text: 'Save the best for the end' },
                  { letter: 'B', text: 'Make a strong first impression' },
                  { letter: 'C', text: 'Organise work in groups' },
                ],
              },
              {
                qNum: 26,
                prompt: 'Who is Sandra going to ask to look at her portfolio before she submits it?',
                options: [
                  { letter: 'A', text: 'her parents' },
                  { letter: 'B', text: 'an art critic' },
                  { letter: 'C', text: 'an artist' },
                ],
              },
            ],
          },
          {
            id: 'm12-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 27–30',
            questionIds: [27, 28, 29, 30],
            instructions: [
              'Which reason is given for the inclusion in Charlie’s portfolio of each of the following pieces?',
              'Choose FOUR answers from the box and drag the correct letter, A–F, next to questions 27–30.',
            ],
            type: 'drag-drop',
            ddTargetsTitle: 'Pieces',
            ddBankTitle: 'Reasons for inclusion',
            ddRows: [
              { qNum: 27, label: 'a design for a book cover' },
              { qNum: 28, label: 'designs for jewellery' },
              { qNum: 29, label: 'a wood carving' },
              { qNum: 30, label: 'an advertisement' },
            ],
            ddOptions: [
              { letter: 'A', text: 'explanation of a personal relationship' },
              { letter: 'B', text: 'communication of a mood' },
              { letter: 'C', text: 'high degree of accuracy' },
              { letter: 'D', text: 'evidence of originality' },
              { letter: 'E', text: 'use of lettering' },
              { letter: 'F', text: 'combination of different materials' },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 31–40.',
        questionIds: Q31_40,
        sections: [
          {
            id: 'm12-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 31–40',
            questionIds: Q31_40,
            title: 'Hospital gardens',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                items: [
                  { parts: [{ type: 'text', text: 'A recent survey found that gardens are important in the design of hospitals.' }] },
                ],
              },
              {
                heading: '1984 Schwartz study found that',
                items: [
                  { parts: [{ type: 'text', text: 'looking at gardens may speed recovery from surgery and from ' }, { type: 'gap', qNum: 31 }] },
                  { parts: [{ type: 'text', text: 'patients with views of nature recovered much faster than patients with views of a ' }, { type: 'gap', qNum: 32 }] },
                ],
              },
              {
                heading: 'European studies',
                items: [
                  { parts: [{ type: 'text', text: 'hospitals were a source of ' }, { type: 'gap', qNum: 33 }] },
                ],
              },
              {
                heading: 'Looking at nature',
                items: [
                  { parts: [{ type: 'text', text: 'can affect electrical activity in the body, especially the ' }, { type: 'gap', qNum: 34 }] },
                  { parts: [{ type: 'text', text: 'can be beneficial to the ' }, { type: 'gap', qNum: 35 }, { type: 'text', text: ' system' }] },
                ],
              },
              {
                heading: '1995 Cooper and Bennett study',
                items: [
                  { parts: [{ type: 'text', text: 'research methods included analysis, observation and ' }, { type: 'gap', qNum: 36 }] },
                  { parts: [{ type: 'text', text: 'gardens with a ' }, { type: 'gap', qNum: 37 }, { type: 'text', text: ' were particularly popular' }] },
                ],
              },
              {
                heading: '‘Behavioural maps’ studies',
                items: [
                  { parts: [{ type: 'text', text: 'showed gardens need' }] },
                  { indent: 1, parts: [{ type: 'text', text: 'areas for private conversation and flat paths' }] },
                  { indent: 1, parts: [{ type: 'text', text: 'easily moved ' }, { type: 'gap', qNum: 38 }] },
                  { indent: 1, parts: [{ type: 'text', text: 'landscaping that attracts ' }, { type: 'gap', qNum: 39 }] },
                  { parts: [{ type: 'text', text: 'middle-aged patients prefer peace and quiet' }] },
                  { parts: [{ type: 'text', text: 'elderly patients want to feel a part of ' }, { type: 'gap', qNum: 40 }] },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MOCK 13: School Registration / Brightwater Park / Changing Course / Mayan
  // =========================================================================
  {
    id: 'lmock-13',
    number: 13,
    title: 'IELTS Listening Mock Test 13',
    subtitle: 'School Registration · Brightwater Park Map · Changing Course · Ancient Mayan',
    topics: ['School Registration', 'Brightwater Park Map', 'Changing Course Flow', 'Translating Ancient Mayan'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/203255/main/20232110.mp3',
    hasMap: true,
    questionIds: Q1_40,
    answerKey: {
      1: 'Monterey',
      2: 'library',
      3: 'dentist',
      4: 'transportation/transport',
      5: 'parents/parent',
      6: 'youth',
      7: 'mail',
      8: 'teacher/teachers',
      9: 'August 19/19 August/19th August/August 19th',
      10: '2.05/2:05/2.05pm/2.05 pm/2:05pm/2:05 pm',
      11: 'F',
      12: 'B',
      13: 'I',
      14: 'D',
      15: 'A',
      16: 'A',
      17: 'C',
      18: 'A',
      19: 'B',
      20: 'C',
      21: 'A',
      22: 'C',
      23: 'A',
      24: 'B',
      25: 'A',
      26: 'F',
      27: 'A',
      28: 'B',
      29: 'E',
      30: 'C',
      31: 'threat',
      32: 'astronomy',
      33: 'cities/city',
      34: 'sound/sounds',
      35: 'culture',
      36: 'wars/war',
      37: 'style',
      38: 'blog',
      39: 'speed',
      40: 'ceremony/ceremonies',
    },
    multiGroups: [],
    script: LISTENING_MOCK_SCRIPTS_BATCH2_B['lmock-13'],
    explanations: LISTENING_EXPLANATIONS_BATCH2_B['lmock-13'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–10.',
        questionIds: Q1_10,
        sections: [
          {
            id: 'm13-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–10',
            questionIds: Q1_10,
            title: 'Information about School Registration',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD AND/OR A NUMBER for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                items: [
                  { parts: [{ type: 'text', text: 'Grade Level: kindergarten' }] },
                  { parts: [{ type: 'text', text: 'School: ' }, { type: 'gap', qNum: 1 }, { type: 'text', text: ' Heights Elementary School' }] },
                  { parts: [{ type: 'text', text: 'Registration: Monday to Thursday from 9.00 to 1.30' }] },
                  { parts: [{ type: 'text', text: 'Can pick up packet from the school ' }, { type: 'gap', qNum: 2 }, { type: 'text', text: ' any afternoon up to 5.00' }] },
                ],
              },
              {
                heading: 'Forms:',
                items: [
                  { parts: [{ type: 'text', text: 'Immunization records' }] },
                  { parts: [{ type: 'text', text: 'Health forms from doctor and ' }, { type: 'gap', qNum: 3 }] },
                  { parts: [{ type: 'text', text: 'Emergency contact information' }] },
                  { parts: [{ type: 'text', text: 'Residency verification form' }] },
                  { parts: [{ type: 'text', text: 'Original birth certificate' }] },
                ],
              },
              {
                heading: 'Childcare:',
                items: [
                  { parts: [{ type: 'text', text: 'No ' }, { type: 'gap', qNum: 4 }, { type: 'text', text: ' is provided' }] },
                  { parts: [{ type: 'text', text: 'There is on-site licensed daycare for working ' }, { type: 'gap', qNum: 5 }] },
                  { parts: [{ type: 'text', text: 'This is organized by the City ' }, { type: 'gap', qNum: 6 }, { type: 'text', text: ' Council' }] },
                ],
              },
              {
                heading: 'Orientation:',
                items: [
                  { parts: [{ type: 'text', text: 'Open house in July – details provided through the ' }, { type: 'gap', qNum: 7 }, { type: 'text', text: ' and on the school’s website' }] },
                  { parts: [{ type: 'text', text: 'Will tour the school, meet the ' }, { type: 'gap', qNum: 8 }, { type: 'text', text: ' and schedule entrance testing' }] },
                ],
              },
              {
                heading: 'Schedule:',
                items: [
                  { parts: [{ type: 'text', text: 'First day of school will be on ' }, { type: 'gap', qNum: 9 }] },
                  { parts: [{ type: 'text', text: 'First week is 8.00 to 12.30' }] },
                  { parts: [{ type: 'text', text: 'Regular schedule is 8.00 to ' }, { type: 'gap', qNum: 10 }] },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 11–20.',
        questionIds: Q11_20,
        sections: [
          {
            id: 'm13-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Questions 11–14',
            questionIds: [11, 12, 13, 14],
            title: 'Brightwater Adventure Park',
            instructions: [
              'Label the map below.',
              'Choose the correct letter, A–I, next to questions 11–14.',
            ],
            type: 'map-radio',
            mapImageUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/picture05/main/ChatGPT%20Image%20Aug%2016%2C%202026%2C%2011_15_12%20AM.png',
            mapImageAlt: 'Brightwater Adventure Park Map',
            mapLetters: LETTERS_AI,
            mapRows: [
              { qNum: 11, label: 'Toilets with baby changing facilities' },
              { qNum: 12, label: 'Ice-cream shop' },
              { qNum: 13, label: 'Gift shop' },
              { qNum: 14, label: 'Film theatre' },
            ],
          },
          {
            id: 'm13-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 15–20',
            questionIds: [15, 16, 17, 18, 19, 20],
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 15,
                prompt: 'On the ‘Flying Tigers’ ride, children have to be',
                options: [
                  { letter: 'A', text: 'over 1.1 metres tall.' },
                  { letter: 'B', text: 'over 1.3 metres tall.' },
                  { letter: 'C', text: 'over 1.5 metres tall.' },
                ],
              },
              {
                qNum: 16,
                prompt: 'Visitors should be warned that the Hidden Cove ride involves',
                options: [
                  { letter: 'A', text: 'being in darkness.' },
                  { letter: 'B', text: 'going underground.' },
                  { letter: 'C', text: 'getting slightly wet.' },
                ],
              },
              {
                qNum: 17,
                prompt: 'The speaker recommends the picnic area for families because',
                options: [
                  { letter: 'A', text: 'there is plenty of space for children to run around.' },
                  { letter: 'B', text: 'it has a children’s playground.' },
                  { letter: 'C', text: 'children’s entertainment is provided there.' },
                ],
              },
              {
                qNum: 18,
                prompt: 'What change to this Saturday night’s programme has been made?',
                options: [
                  { letter: 'A', text: 'The fireworks will start one hour later.' },
                  { letter: 'B', text: 'The barbecue will be by the forest.' },
                  { letter: 'C', text: 'The live band will play rock music.' },
                ],
              },
              {
                qNum: 19,
                prompt: 'This month, as a special deal, visitors can get',
                options: [
                  { letter: 'A', text: 'two photos for the price of one.' },
                  { letter: 'B', text: 'a discount on tickets for future visits.' },
                  { letter: 'C', text: 'a free soft drink when they buy lunch.' },
                ],
              },
              {
                qNum: 20,
                prompt: 'The supervisor advises new employees to carry',
                options: [
                  { letter: 'A', text: 'bus timetables.' },
                  { letter: 'B', text: 'maps of the park.' },
                  { letter: 'C', text: 'the park rules.' },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 21–30.',
        questionIds: Q21_30,
        sections: [
          {
            id: 'm13-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 21–25',
            questionIds: [21, 22, 23, 24, 25],
            title: 'Changing course',
            instructions: ['Choose the correct letter, A, B or C.'],
            type: 'mcq',
            mcqItems: [
              {
                qNum: 21,
                prompt: 'Why does Katie say she will continue attending lectures on her present course?',
                options: [
                  { letter: 'A', text: 'to gain credits for part of the course' },
                  { letter: 'B', text: 'to get a good reference from her tutor' },
                  { letter: 'C', text: 'to see if she changes her mind about her decision' },
                ],
              },
              {
                qNum: 22,
                prompt: 'Why is Katie going to speak to her family?',
                options: [
                  { letter: 'A', text: 'because they can give her good advice' },
                  { letter: 'B', text: 'because they may disapprove of her decision' },
                  { letter: 'C', text: 'because they are paying for the course' },
                ],
              },
              {
                qNum: 23,
                prompt: 'What does Stefan say about the Sports Education course?',
                options: [
                  { letter: 'A', text: 'It has a very good reputation.' },
                  { letter: 'B', text: 'It would be easy to get a job afterwards.' },
                  { letter: 'C', text: 'Katie would enjoy it more.' },
                ],
              },
              {
                qNum: 24,
                prompt: 'What problem does Katie agree to consider?',
                options: [
                  { letter: 'A', text: 'the extra financial support required' },
                  { letter: 'B', text: 'the amount of missed work to make up' },
                  { letter: 'C', text: 'the extra travelling that could be involved' },
                ],
              },
              {
                qNum: 25,
                prompt: 'Katie has now decided that degrees',
                options: [
                  { letter: 'A', text: 'are only useful if you enjoy what you study.' },
                  { letter: 'B', text: 'are a means to getting a better job.' },
                  { letter: 'C', text: 'contain too little practical experience.' },
                ],
              },
            ],
          },
          {
            id: 'm13-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 26–30',
            questionIds: [26, 27, 28, 29, 30],
            instructions: [
              'Complete the flow-chart below.',
              'Choose FIVE answers from the box and drag the correct letter, A–G, next to questions 26–30.',
            ],
            type: 'drag-drop',
            ddFlowchart: true,
            ddTargetsTitle: 'To change courses',
            ddBankTitle: 'Options',
            ddRows: [
              { qNum: 26, label: 'Step 1', prefixText: 'Speak to the ', suffixText: ' about requirements for the new course' },
              { qNum: 27, label: 'Step 2', prefixText: 'give the ', suffixText: ' a date for the change' },
              { qNum: 28, label: 'Step 3', prefixText: 'email the ', suffixText: '' },
              { qNum: 29, label: 'Step 4', prefixText: 'get the ', suffixText: ' to change their data' },
              { qNum: 30, label: 'Step 5', prefixText: 'notify the ', suffixText: '' },
            ],
            ddOptions: [
              { letter: 'A', text: 'administration office' },
              { letter: 'B', text: 'finance department' },
              { letter: 'C', text: 'hall of residence' },
              { letter: 'D', text: 'head of department' },
              { letter: 'E', text: 'library' },
              { letter: 'F', text: 'tutor' },
              { letter: 'G', text: 'welfare advisor' },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 31–40.',
        questionIds: Q31_40,
        sections: [
          {
            id: 'm13-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 31–40',
            questionIds: Q31_40,
            title: 'Translating ancient Mayan',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: '16th to early 20th centuries',
                items: [
                  { parts: [{ type: 'text', text: 'Spanish colonists in Central America tried to destroy the written Mayan language.' }] },
                  { parts: [{ type: 'text', text: 'They thought it represented a ' }, { type: 'gap', qNum: 31 }, { type: 'text', text: ' to their control.' }] },
                  { parts: [{ type: 'text', text: 'Researchers found ancient handbooks which were written for priests.' }] },
                  { parts: [{ type: 'text', text: 'They identified some numbers and sections of the text relating to ' }, { type: 'gap', qNum: 32 }] },
                  { parts: [{ type: 'text', text: 'However, the rest could not be translated.' }] },
                ],
              },
              {
                heading: 'Developments in the 1950s and 1960s',
                items: [
                  { parts: [{ type: 'text', text: 'Heinrich Berlin found that certain ‘glyphs’ in the writing referred to some well-known ' }, { type: 'gap', qNum: 33 }, { type: 'text', text: ' in the Mayan Empire.' }] },
                  { parts: [{ type: 'text', text: 'Yuri Knorozov found that some ‘glyphs’ referred to a ' }, { type: 'gap', qNum: 34 }, { type: 'text', text: ' rather than a word.' }] },
                ],
              },
              {
                heading: 'A new approach in the 1980s',
                items: [
                  { parts: [{ type: 'text', text: 'Young academics immersed themselves in present-day Mayan art, ' }, { type: 'gap', qNum: 35 }, { type: 'text', text: ' and religion.' }] },
                  { parts: [{ type: 'text', text: 'They found many of the manuscripts described the success of Mayan kings in ' }, { type: 'gap', qNum: 36 }] },
                  { parts: [{ type: 'text', text: 'Academics had to learn the ' }, { type: 'gap', qNum: 37 }, { type: 'text', text: ' of each writer.' }] },
                  { parts: [{ type: 'text', text: 'The process was very time-consuming.' }] },
                ],
              },
              {
                heading: 'The Maya Decipherment project',
                items: [
                  { parts: [{ type: 'text', text: 'In 2003, David Stuart created a ' }, { type: 'gap', qNum: 38 }, { type: 'text', text: ' that developed into a project for translating Mayan texts.' }] },
                  { parts: [{ type: 'text', text: 'Now, feedback on translations can be provided with great ' }, { type: 'gap', qNum: 39 }, { type: 'text', text: ' by translators around the world.' }] },
                  { parts: [{ type: 'text', text: 'This led to new understanding – previously Mayans were believed to be only interested in ' }, { type: 'gap', qNum: 40 }] },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MOCK 14: Watertown Community Centre / Royal Nature Park / Varroa Mite / After Action Review
  // =========================================================================
  {
    id: 'lmock-14',
    number: 14,
    title: 'IELTS Listening Mock Test 14',
    subtitle: 'Watertown Centre · Royal Nature Park · Varroa Mite & Bees · After Action Review',
    topics: ['Watertown Community Centre', 'Royal Nature Park', 'Varroa Mite & Bees', 'After Action Review'],
    durationMins: 30,
    audioUrl: 'https://raw.githubusercontent.com/jasurrkham1dov-blip/MOCK-LISTENING-7/main/AUDIO.mp3',
    hasMap: false,
    questionIds: Q1_40,
    answerKey: {
      1: 'weight',
      2: 'back',
      3: 'beginners',
      4: 'mat',
      5: 'jumps',
      6: 'competition',
      7: 'snack',
      8: 'work',
      9: 'heart',
      10: 'reception',
      11: 'C,E',
      12: 'C,E',
      13: 'B,D',
      14: 'B,D',
      15: 'G',
      16: 'B',
      17: 'H',
      18: 'D',
      19: 'F',
      20: 'E',
      21: 'B',
      22: 'C',
      23: 'D',
      24: 'A',
      25: 'G',
      26: 'E',
      27: 'C',
      28: 'F',
      29: 'B',
      30: 'D',
      31: 'army',
      32: 'safety',
      33: 'learning',
      34: 'reasons',
      35: 'trust',
      36: 'writing',
      37: 'open',
      38: 'leaders',
      39: 'training',
      40: 'time',
    },
    multiGroups: [
      { qNums: [11, 12], answer: 'C,E' },
      { qNums: [13, 14], answer: 'B,D' },
    ],
    script: LISTENING_MOCK_SCRIPTS_BATCH2_B['lmock-14'],
    explanations: LISTENING_EXPLANATIONS_BATCH2_B['lmock-14'],
    parts: [
      {
        partNumber: 1,
        title: 'Part 1',
        subtitle: 'Listen and answer questions 1–10.',
        questionIds: Q1_10,
        sections: [
          {
            id: 'm14-p1-s1',
            partNumber: 1,
            questionRangeLabel: 'Questions 1–10',
            questionIds: Q1_10,
            title: 'Watertown Community Centre Programmes',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                items: [{ parts: [{ type: 'text', text: 'Example — Name of staff member: Maria', italic: true }] }],
              },
              {
                heading: 'Yoga',
                items: [
                  { parts: [{ type: 'text', text: '‘Modern Yoga’ is good for losing ' }, { type: 'gap', qNum: 1 }] },
                  { parts: [{ type: 'text', text: '‘Yoga and More’ is beneficial for those with aches in their ' }, { type: 'gap', qNum: 2 }] },
                  { parts: [{ type: 'text', text: '‘Original Yoga’ is great for ' }, { type: 'gap', qNum: 3 }] },
                  { parts: [{ type: 'text', text: 'Classes last for 55 minutes.' }] },
                  { parts: [{ type: 'text', text: 'Participants should bring a ' }, { type: 'gap', qNum: 4 }] },
                ],
              },
              {
                heading: 'Ballet',
                items: [
                  { parts: [{ type: 'text', text: 'The Wednesday class focuses on difficult routines and ' }, { type: 'gap', qNum: 5 }] },
                  { parts: [{ type: 'text', text: 'The Thursday class is preparing for a ' }, { type: 'gap', qNum: 6 }] },
                ],
              },
              {
                heading: 'Soccer',
                items: [
                  { parts: [{ type: 'text', text: 'In the Rookies team, the children learn the main skills of soccer.' }] },
                  { parts: [{ type: 'text', text: 'Parents bring a ' }, { type: 'gap', qNum: 7 }, { type: 'text', text: ' to be shared.' }] },
                ],
              },
              {
                heading: 'Aerobics',
                items: [
                  { parts: [{ type: 'text', text: 'Classes are held 16 times a week.' }] },
                  { parts: [{ type: 'text', text: 'It’s best to go before ' }, { type: 'gap', qNum: 8 }, { type: 'text', text: ' instead of later.' }] },
                  { parts: [{ type: 'text', text: 'High-impact aerobics helps maintain a strong ' }, { type: 'gap', qNum: 9 }] },
                ],
              },
              {
                heading: 'Registration procedures',
                items: [
                  { parts: [{ type: 'text', text: 'Can pay online or at ' }, { type: 'gap', qNum: 10 }, { type: 'text', text: ' in the centre.' }] },
                  { parts: [{ type: 'text', text: '$360 for 12 weeks.' }] },
                ],
              },
            ],
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Part 2',
        subtitle: 'Listen and answer questions 11–20.',
        questionIds: Q11_20,
        sections: [
          {
            id: 'm14-p2-s1',
            partNumber: 2,
            questionRangeLabel: 'Questions 11–14',
            questionIds: [11, 12, 13, 14],
            instructions: ['Choose TWO letters, A–E, for each pair of questions.'],
            type: 'mcq-multi',
            multiItems: [
              {
                qNums: [11, 12],
                prompt: 'Which TWO facts are given about the lake in the Royal Nature Park?',
                maxSelect: 2,
                options: [
                  { letter: 'A', text: 'Aquatic life feeds on plants floating on the lake' },
                  { letter: 'B', text: 'Visitors can swim in any part of the lake' },
                  { letter: 'C', text: 'There is little life in the deepest parts of the lake' },
                  { letter: 'D', text: 'The lake has very low water levels' },
                  { letter: 'E', text: 'There is evidence that corn was grown nearby' },
                ],
              },
              {
                qNums: [13, 14],
                prompt: 'Which TWO facts are given about the First Nations longhouses in the park?',
                maxSelect: 2,
                options: [
                  { letter: 'A', text: 'They are built on two levels' },
                  { letter: 'B', text: 'Several families might live in one house' },
                  { letter: 'C', text: 'Animals were kept inside' },
                  { letter: 'D', text: 'Children helped to build them' },
                  { letter: 'E', text: 'They were later destroyed by fire' },
                ],
              },
            ],
          },
          {
            id: 'm14-p2-s2',
            partNumber: 2,
            questionRangeLabel: 'Questions 15–20',
            questionIds: [15, 16, 17, 18, 19, 20],
            instructions: [
              'Which activity will people do at each of the following events?',
              'Choose SIX answers from the box and drag the correct letter, A–I, next to questions 15–20.',
            ],
            type: 'drag-drop',
            ddTargetsTitle: 'Events',
            ddBankTitle: 'Activities',
            ddRows: [
              { qNum: 15, label: 'Sweet Water Season' },
              { qNum: 16, label: 'Season of the Harvest' },
              { qNum: 17, label: 'Fall into Nature' },
              { qNum: 18, label: 'Moccasin Time' },
              { qNum: 19, label: 'Hide and Seek Trail' },
              { qNum: 20, label: 'Pine Ridge Way' },
            ],
            ddOptions: [
              { letter: 'A', text: 'enter a competition' },
              { letter: 'B', text: 'pick produce' },
              { letter: 'C', text: 'paint pictures of leaves' },
              { letter: 'D', text: 'take a walk at night' },
              { letter: 'E', text: 'follow winter trails' },
              { letter: 'F', text: 'find carvings of endangered species' },
              { letter: 'G', text: 'learn about production of a traditional food' },
              { letter: 'H', text: 'participate in an animal show' },
              { letter: 'I', text: 'feed the animals' },
            ],
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Part 3',
        subtitle: 'Listen and answer questions 21–30.',
        questionIds: Q21_30,
        sections: [
          {
            id: 'm14-p3-s1',
            partNumber: 3,
            questionRangeLabel: 'Questions 21–25',
            questionIds: [21, 22, 23, 24, 25],
            instructions: [
              'Complete the flow-chart below.',
              'Choose FIVE answers from the box and drag the correct letter, A–G, next to questions 21–25.',
            ],
            type: 'drag-drop',
            ddFlowchart: true,
            ddTargetsTitle: 'How the Varroa mite attacks',
            ddBankTitle: 'Options',
            ddRows: [
              { qNum: 21, label: 'Step 1', prefixText: 'The mite moves from the bee to ', suffixText: '' },
              { qNum: 22, label: 'Step 2', prefixText: 'The mite travels to ', suffixText: ' on a new host.' },
              { label: 'Step 3', fixedText: 'Inside, the mite enters the honeycomb cell.' },
              { qNum: 23, label: 'Step 4', prefixText: 'The mite uses ', suffixText: ' to hide its smell.' },
              { qNum: 24, label: 'Step 5', prefixText: 'The mite feeds on ', suffixText: ' of the bee larva.' },
              { label: 'Step 6', fixedText: 'The mite reproduces and moves on.' },
              { qNum: 25, label: 'Step 7', prefixText: 'The bee is left weakened and with ', suffixText: '' },
            ],
            ddOptions: [
              { letter: 'A', text: 'the blood' },
              { letter: 'B', text: 'a flower' },
              { letter: 'C', text: 'the hive' },
              { letter: 'D', text: 'the honey' },
              { letter: 'E', text: 'a honeycomb cell' },
              { letter: 'F', text: 'the queen bee' },
              { letter: 'G', text: 'a virus' },
            ],
          },
          {
            id: 'm14-p3-s2',
            partNumber: 3,
            questionRangeLabel: 'Questions 26–30',
            questionIds: [26, 27, 28, 29, 30],
            instructions: [
              'What problem do the speakers identify with each of the following types of bee?',
              'Choose FIVE answers from the box and drag the correct letter, A–G, next to questions 26–30.',
            ],
            type: 'drag-drop',
            ddTargetsTitle: 'Types of bee',
            ddBankTitle: 'Problems',
            ddRows: [
              { qNum: 26, label: 'European Bumblebee' },
              { qNum: 27, label: 'Blue Banded Bee' },
              { qNum: 28, label: 'Africanized Bee' },
              { qNum: 29, label: 'Australian Stingless Bee' },
              { qNum: 30, label: 'Canadian Leafcutter Bee' },
            ],
            ddOptions: [
              { letter: 'A', text: 'could introduce pests' },
              { letter: 'B', text: 'needs a warm climate' },
              { letter: 'C', text: 'not much is known about it' },
              { letter: 'D', text: 'numbers are too few to help farmers' },
              { letter: 'E', text: 'spreads weeds' },
              { letter: 'F', text: 'too aggressive' },
              { letter: 'G', text: 'unable to produce honey' },
            ],
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4',
        subtitle: 'Listen and answer questions 31–40.',
        questionIds: Q31_40,
        sections: [
          {
            id: 'm14-p4-s1',
            partNumber: 4,
            questionRangeLabel: 'Questions 31–40',
            questionIds: Q31_40,
            title: 'After Action Review Process',
            instructions: [
              'Complete the notes below.',
              'Write ONE WORD ONLY for each answer.',
            ],
            type: 'notes',
            notesGroups: [
              {
                heading: 'Background',
                items: [
                  { parts: [{ type: 'text', text: 'A way of evaluating during a project in order to make improvements' }] },
                  { parts: [{ type: 'text', text: 'Developed by the ' }, { type: 'gap', qNum: 31 }] },
                ],
              },
              {
                heading: 'Benefits',
                items: [
                  { parts: [{ type: 'text', text: 'Not just for large projects — can also be used after:' }] },
                  { indent: 1, parts: [{ type: 'text', text: 'a staff meeting' }] },
                  { indent: 1, parts: [{ type: 'text', text: 'a ' }, { type: 'gap', qNum: 32 }, { type: 'text', text: ' incident' }] },
                  { parts: [{ type: 'text', text: 'Develops better team communication because of the emphasis on ' }, { type: 'gap', qNum: 33 }] },
                ],
              },
              {
                heading: 'What is an After Action Review?',
                items: [
                  { parts: [{ type: 'text', text: 'It’s a meeting that:' }] },
                  { indent: 1, parts: [{ type: 'text', text: 'concentrates on results and the ' }, { type: 'gap', qNum: 34 }, { type: 'text', text: ' for them' }] },
                  { indent: 1, parts: [{ type: 'text', text: 'encourages participation' }] },
                  { indent: 1, parts: [{ type: 'text', text: 'stresses the need to ' }, { type: 'gap', qNum: 35 }, { type: 'text', text: ' each other' }] },
                ],
              },
              {
                heading: 'Things to remember when conducting an After Action Review',
                items: [
                  { parts: [{ type: 'text', text: 'Use an external facilitator (so stronger team members cannot dominate)' }] },
                  { parts: [{ type: 'text', text: 'To encourage participation, get the group’s thoughts in ' }, { type: 'gap', qNum: 36 }] },
                  { parts: [{ type: 'text', text: 'Remember to use ' }, { type: 'gap', qNum: 37 }, { type: 'text', text: ' questions' }] },
                  { parts: [{ type: 'text', text: 'Give any recommendations to other team ' }, { type: 'gap', qNum: 38 }] },
                  { parts: [{ type: 'text', text: 'Make sure you follow up on ideas and provide ' }, { type: 'gap', qNum: 39 }, { type: 'text', text: ' for employees' }] },
                  { parts: [{ type: 'text', text: 'Remember to check the ' }, { type: 'gap', qNum: 40 }, { type: 'text', text: ' often' }] },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
