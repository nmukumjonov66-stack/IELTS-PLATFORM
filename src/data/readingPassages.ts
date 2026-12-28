import { EXTRA_READING_PASSAGES } from './readingPassagesExtra';
import { EXTRA_READING_PASSAGES_2A } from './readingPassagesExtra2A';
import { EXTRA_READING_PASSAGES_2B } from './readingPassagesExtra2B';
import { BATCH3_RICH_PASSAGES } from './readingBatch3Rich';
import { BATCH3_PART1_PASSAGES } from './readingBatch3A';
import { BATCH3_PART2_PASSAGES } from './readingBatch3B';
import { BATCH3_PART3_PASSAGES } from './readingBatch3C';

export type ReadingQuestionType =
  | 'short-answer'
  | 'sentence'
  | 'notes'
  | 'summary'
  | 'tfng'
  | 'ynng'
  | 'mcq'
  | 'matching-grid'
  | 'matching-list'
  | 'matching-headings'
  | 'mcq-multi'
  | 'wordbank'
  | 'summary-drag'
  | 'diagram'
  | 'table'
  | 'flowchart';

export interface QuestionExplanation {
  correctAnswerDisplay: string;
  en: string;
  uz: string;
  highlights: string[];
  paraphraseMap: { q: string; p: string; uz?: string }[];
}

export interface TextBlankItem {
  id: number;
  before: string;
  after?: string;
  answer: string;
  displayAnswer: string;
  alt?: string[];
}

export interface ChoiceOption {
  letter: string;
  text: string;
}

export interface RichSegment {
  text?: string;
  qId?: number;
  bold?: boolean;
}

export interface TableCellLine {
  bullet?: boolean;
  segments: RichSegment[];
}

export interface FlowchartStep {
  qId?: number;
  title?: string;
  lines: Array<{
    bullet?: boolean;
    segments: RichSegment[];
  }>;
  shaded?: boolean;
}

export interface ReadingSection {
  id: string;
  type: ReadingQuestionType;
  title: string;
  instruction: string;
  wordLimit?: number;
  // sentence / short-answer
  textItems?: TextBlankItem[];
  // tfng / ynng
  tfItems?: { id: number; statement: string; answer: string }[];
  // mcq
  mcqItems?: { id: number; prompt: string; options: ChoiceOption[]; answer: string }[];
  // matching-grid (Inspera tableMatchInteraction) & matching-list (CDI select dropdowns + box)
  gridColumns?: string[];
  legendTitle?: string;
  legend?: { key: string; label: string }[];
  gridItems?: { id: number; statement: string; answer: string }[];
  // notes
  notesTitle?: string;
  noteLines?: Array<{
    isHeading?: boolean;
    indent?: boolean;
    subIndent?: boolean;
    bullet?: string;
    prefix?: string;
    qId?: number;
    suffix?: string;
  }>;
  blankAnswers?: Record<number, { answer: string; displayAnswer: string; alt?: string[] }>;
  // summary / wordbank / summary-drag
  boxTitle?: string;
  bankTitle?: string;
  wordBank?: { letter: string; word: string }[];
  segments?: Array<{ text?: string; qId?: number; isBreak?: boolean }>;
  // diagram
  diagramImage?: string;
  diagramLabels?: { id: number; x: number; y: number; w: number }[];
  // matching-headings
  headings?: { id: string; text: string }[];
  headingSlots?: { letter: string; qNum: number; answer: string }[];
  // mcq-multi
  multiItems?: {
    questionIds: number[];
    prompt: string;
    maxSelect: number;
    options: ChoiceOption[];
    answers: string[];
  }[];
  // table completion
  tableTitle?: string;
  tableHeaders?: string[];
  tableRows?: Array<Array<TableCellLine[]>>;
  // flowchart completion
  flowchartTitle?: string;
  flowchartRows?: Array<{
    direction?: 'ltr' | 'rtl';
    steps: FlowchartStep[];
  }>;
}

export interface ReadingPassageTest {
  id: string;
  title: string;
  subtitle?: string;
  partNumber: 1 | 2 | 3;
  questionRangeLabel: string;
  questionIds: number[];
  durationMins: number;
  difficulty: 'Part 1 · Foundation' | 'Part 2 · Standard' | 'Part 3 · Advanced';
  questionTypesSummary: string[];
  heroImage?: string;
  paragraphs: { letter?: string; sectionHeading?: string; text: string }[];
  sections: ReadingSection[];
  explanations: Record<number, QuestionExplanation>;
}

export function normalizeReadingAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/['’".,]/g, '')
    .replace(/\s+/g, ' ');
}

export function countAnswerWords(raw: string): number {
  const cleaned = raw.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

export function isReadingAnswerCorrect(
  correctRaw: string,
  userRaw: string,
  alts?: string[]
): boolean {
  const u = normalizeReadingAnswer(userRaw);
  if (!u) return false;
  const accepted = [
    ...correctRaw.split('|'),
    ...(alts ?? []),
  ].map(normalizeReadingAnswer);
  return accepted.includes(u);
}

export function calcReadingPassageBand(score: number, total: number): number {
  const pct = total > 0 ? score / total : 0;
  if (pct >= 0.95) return 9.0;
  if (pct >= 0.88) return 8.5;
  if (pct >= 0.80) return 8.0;
  if (pct >= 0.73) return 7.5;
  if (pct >= 0.65) return 7.0;
  if (pct >= 0.58) return 6.5;
  if (pct >= 0.50) return 6.0;
  if (pct >= 0.42) return 5.5;
  if (pct >= 0.35) return 5.0;
  if (pct >= 0.27) return 4.5;
  return 4.0;
}

export function getCorrectAnswerMap(passage: ReadingPassageTest): Record<number, { answer: string; display: string; alt?: string[] }> {
  const map: Record<number, { answer: string; display: string; alt?: string[] }> = {};
  for (const sec of passage.sections) {
    if (sec.textItems) {
      for (const item of sec.textItems) {
        map[item.id] = { answer: item.answer, display: item.displayAnswer, alt: item.alt };
      }
    }
    if (sec.tfItems) {
      for (const item of sec.tfItems) {
        map[item.id] = { answer: item.answer, display: item.answer };
      }
    }
    if (sec.mcqItems) {
      for (const item of sec.mcqItems) {
        map[item.id] = { answer: item.answer, display: item.answer };
      }
    }
    if (sec.gridItems) {
      for (const item of sec.gridItems) {
        map[item.id] = { answer: item.answer, display: item.answer };
      }
    }
    if (sec.blankAnswers) {
      for (const [k, val] of Object.entries(sec.blankAnswers)) {
        map[Number(k)] = { answer: val.answer, display: val.displayAnswer, alt: val.alt };
      }
    }
    if (sec.headingSlots) {
      for (const slot of sec.headingSlots) {
        map[slot.qNum] = { answer: slot.answer, display: slot.answer };
      }
    }
    if (sec.multiItems) {
      for (const item of sec.multiItems) {
        const sorted = [...item.answers].sort();
        item.questionIds.forEach((qid, idx) => {
          const ans = sorted[idx] ?? '';
          map[qid] = { answer: ans, display: ans };
        });
      }
    }
  }
  return map;
}

export const READING_PASSAGES: ReadingPassageTest[] = [
  // =========================================================================
  // 1. THE HISTORY OF TEA (Part 1, Q1–13)
  // =========================================================================
  {
    id: 'history-of-tea',
    title: 'The history of tea',
    partNumber: 1,
    questionRangeLabel: '1–13',
    questionIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    durationMins: 20,
    difficulty: 'Part 1 · Foundation',
    questionTypesSummary: ['Sentence Completion', 'TRUE / FALSE / NOT GIVEN'],
    paragraphs: [
      {
        text: 'The story of tea begins in China. According to legend, in 2737 BC, the Chinese emperor Shen Nung was sitting beneath a tree while his servant boiled drinking water, when some leaves from the tree blew into the water. Shen Nung, a renowned herbalist, decided to try the infusion that his servant had accidentally created. The tree was a <em>Camellia sinensis</em>, and the resulting drink was what we now call tea. It is impossible to know whether there is any truth in this story. But tea drinking certainly became established in China many centuries before it had even been heard of in the West. Containers for tea have been found in tombs dating from the Han Dynasty (206 BC–220 AD) but it was under the Tang Dynasty (618–906 AD), that tea became firmly established as the national drink of China.',
      },
      {
        text: "It became such a favourite that during the late eighth century a writer called Lu Yu wrote the first book entirely about tea, the <em>Ch'a Ching</em>, or <em>Tea Classic</em>. It was shortly after this that tea was first introduced to Japan, by Japanese Buddhist monks who had travelled to China to study. Tea received almost instant imperial sponsorship and spread rapidly from the royal court and monasteries to the other sections of Japanese society.",
      },
      {
        text: 'So at this stage in the history of tea, Europe was rather lagging behind. In the latter half of the sixteenth century there are the first brief mentions of tea as a drink among Europeans. These are mostly from Portuguese who were living in the East as traders and missionaries. But although some of these individuals may have brought back samples of tea to their native country, it was not the Portuguese who were the first to ship back tea as a commercial import. This was done by the Dutch, who in the last years of the sixteenth century began to encroach on Portuguese trading routes in the East. By the turn of the century they had established a trading post on the island of Java, and it was via Java that in 1606 the first consignment of tea was shipped from China to Holland. Tea soon became a fashionable drink among the Dutch, and from there spread to other countries in continental western Europe, but because of its high price it remained a drink for the wealthy.',
      },
      {
        text: 'Britain, always a little suspicious of continental trends, had yet to become the nation of tea drinkers that it is today. Starting in 1600, the British East India Company had a monopoly on importing goods from outside Europe, and it is likely that sailors on these ships brought tea home as gifts. The first coffee house had been established in London in 1652, and tea was still somewhat unfamiliar to most readers, so it is fair to assume that the drink was still something of a curiosity. Gradually, it became a popular drink in coffee houses, which were as many locations for the transaction of business as they were for relaxation or pleasure. They were though the preserve of middle- and upper-class men; women drank tea in their own homes, and as yet tea was still too expensive to be widespread among the working classes. In part, its high price was due to a punitive system of taxation.',
      },
      {
        text: 'One unforeseen consequence of the taxation of tea was the growth of methods to avoid taxation—smuggling and adulteration. By the eighteenth century many Britons wanted to drink tea but could not afford the high prices, and their enthusiasm for the drink was matched by the enthusiasm of criminal gangs to smuggle it in. What began as a small-time illegal trade, selling a few pounds of tea to personal contacts, developed by the late eighteenth century into an astonishing organised crime network, perhaps importing as much as 7 million lbs annually, compared to a legal import of 5 million lbs! Worse for the drinkers was that taxation also encouraged the adulteration of tea, particularly of smuggled tea which had not been quality controlled through customs and excise. Leaves from other plants, or leaves which had already been brewed and then dried, were added to tea leaves. By 1784, the government realised that enough was enough, and that heavy taxation was creating more problems than it was worth. The new Prime Minister, William Pitt the Younger, slashed the tax from 119 per cent to 12.5 per cent. Suddenly legal tea was affordable, and smuggling stopped virtually overnight.',
      },
      {
        text: "Another great impetus to tea drinking resulted from the end of the East India Company's monopoly on trade with China, in 1834. Before that date, China was the country of origin of the vast majority of the tea imported to Britain, but the end of its monopoly stimulated the East India Company to consider growing tea outside China. India had always been the centre of the Company's operations, which led to the increased cultivation of tea in India, beginning in Assam. There were a few false starts, including the destruction by cattle of one of the earliest tea nurseries, but by 1888 British tea imports from India were for the first time greater than those from China.",
      },
      {
        text: "The end of the East India Company's monopoly on trade with China also had another result, which was more dramatic though less important in the long term: it ushered in the era of the tea clippers. While the Company had had the monopoly on trade, there was no rush to bring the tea from China to Britain, but after 1834 the tea trade became a virtual free-for-all. Individual merchants and sea captains with their own ships raced to bring home the tea and make the most money, using fast new clippers which had sleek lines, tall masts and huge sails. In particular there was a competition between British and American merchants, leading to the famous clipper races of the 1860s. But these races soon came to an end with the opening of the Suez Canal, which made the trade routes to China viable for steamships for the first time.",
      },
    ],
    sections: [
      {
        id: 'tea-s1',
        type: 'sentence',
        title: 'Questions 1–7',
        wordLimit: 1,
        instruction:
          'Complete the sentences below with words taken from Reading Passage 1. Use <strong>ONE WORD</strong> for each answer.',
        textItems: [
          {
            id: 1,
            before: 'Researchers believed the tea containers detected in',
            after: 'from the Han Dynasty was the first evidence of the use of tea.',
            answer: 'tombs',
            displayAnswer: 'tombs',
          },
          {
            id: 2,
            before: 'Lu Yu wrote a',
            after: 'about tea before anyone else in the eighth century.',
            answer: 'book',
            displayAnswer: 'book',
          },
          {
            id: 3,
            before: 'It was',
            after: 'from Japan who brought tea to their native country from China.',
            answer: 'monks',
            displayAnswer: 'monks',
          },
          {
            id: 4,
            before: 'Tea was carried from China to Europe actually by the',
            after: '.',
            answer: 'Dutch',
            displayAnswer: 'Dutch',
          },
          {
            id: 5,
            before: 'The British government had to cut down the taxation on tea due to the serious crime of',
            after: '.',
            answer: 'smuggling',
            displayAnswer: 'smuggling',
          },
          {
            id: 6,
            before: 'Tea was planted in',
            after: 'besides China in the 19th century.',
            answer: 'India',
            displayAnswer: 'India',
          },
          {
            id: 7,
            before: 'In order to compete in shipping speed, traders used',
            after: 'for the race.',
            answer: 'clippers',
            displayAnswer: 'clippers',
          },
        ],
      },
      {
        id: 'tea-s2',
        type: 'tfng',
        title: 'Questions 8–13',
        instruction:
          'Do the following statements agree with the information given in Reading Passage 1?<br><b>TRUE</b> if the statement agrees with the information<br><b>FALSE</b> if the statement contradicts the information<br><b>NOT GIVEN</b> if there is no information on this',
        tfItems: [
          { id: 8, statement: 'Tea was popular in Britain in the 16th century.', answer: 'FALSE' },
          {
            id: 9,
            statement: 'Tea was more fashionable than coffee in Europe in the late 16th century.',
            answer: 'NOT GIVEN',
          },
          {
            id: 10,
            statement: 'Tea was enjoyed by all classes in Britain in the seventeenth century.',
            answer: 'FALSE',
          },
          {
            id: 11,
            statement: 'The adulteration of tea also prompted William Pitt the Younger to reduce the tax.',
            answer: 'TRUE',
          },
          {
            id: 12,
            statement: 'Initial problems occurred when tea was planted outside China by the East India Company.',
            answer: 'TRUE',
          },
          {
            id: 13,
            statement: 'The fastest vessels were owned by America during the 19th century clipper races.',
            answer: 'NOT GIVEN',
          },
        ],
      },
    ],
    explanations: {
      1: {
        correctAnswerDisplay: 'tombs',
        en: 'Paragraph 1 states: "Containers for tea have been found in tombs dating from the Han Dynasty (206 BC–220 AD)". "Detected in" paraphrases "found in", so the missing plural noun is "tombs".',
        uz: "1-xatboshda «Xan sulolasi davriga oid qabrlarda (tombs) choy idishlari topilgan» deyiladi. «detected in» = «found in», demak to‘g‘ri so‘z — tombs.",
        highlights: ['Containers for tea have been found in tombs dating from the Han Dynasty (206 BC–220 AD)'],
        paraphraseMap: [{ q: 'tea containers detected in', p: 'Containers for tea have been found in tombs' }],
      },
      2: {
        correctAnswerDisplay: 'book',
        en: 'Paragraph 2 states: "during the late eighth century a writer called Lu Yu wrote the first book entirely about tea". "Before anyone else" matches "the first".',
        uz: "2-xatboshda «sakkizinchi asr oxirida Lu Yu choy haqidagi birinchi kitobni (book) yozgan» deyiladi. «before anyone else» iborasi «the first» ma’nosini beradi.",
        highlights: ['during the late eighth century a writer called Lu Yu wrote the first book entirely about tea'],
        paraphraseMap: [
          { q: 'about tea before anyone else', p: 'the first book entirely about tea' },
        ],
      },
      3: {
        correctAnswerDisplay: 'monks',
        en: 'Paragraph 2 states: "tea was first introduced to Japan, by Japanese Buddhist monks who had travelled to China to study." Using ONE WORD only, the answer is "monks".',
        uz: "2-xatboshda choyni Yaponiyaga Xitoyda ta’lim olgan yapon buddist rohiblari (monks) olib kelgani yozilgan. Faqat BITTA so‘z kerak bo‘lgani uchun javob — monks.",
        highlights: ['tea was first introduced to Japan, by Japanese Buddhist monks who had travelled to China to study'],
        paraphraseMap: [{ q: 'brought tea to their native country', p: 'first introduced to Japan, by Japanese Buddhist monks' }],
      },
      4: {
        correctAnswerDisplay: 'Dutch',
        en: 'Paragraph 3 explains that although Portuguese travellers brought samples, "it was not the Portuguese who were the first to ship back tea as a commercial import. This was done by the Dutch". Avoid the distractor "Portuguese".',
        uz: "3-xatboshda portugaliyaliklar emas, balki gollandlar (the Dutch) choyni tijoriy mahsulot sifatida Yevropaga olib kelgani aytilgan. «Portuguese» — chalg‘ituvchi variant.",
        highlights: ['it was not the Portuguese who were the first to ship back tea as a commercial import. This was done by the Dutch'],
        paraphraseMap: [{ q: 'carried from China to Europe actually by', p: 'This was done by the Dutch' }],
      },
      5: {
        correctAnswerDisplay: 'smuggling',
        en: 'Paragraph 5 describes "criminal gangs to smuggle it in... an astonishing organised crime network" and explains that after William Pitt slashed the tax, "smuggling stopped virtually overnight."',
        uz: "5-xatboshda yuqori soliq sababli kontrabanda (smuggling) yirik uyushgan jinoyatchilikka aylangani va soliq tushirilgandan keyin to‘xtagani aytiladi.",
        highlights: ['developed by the late eighteenth century into an astonishing organised crime network', 'Suddenly legal tea was affordable, and smuggling stopped virtually overnight.'],
        paraphraseMap: [{ q: 'serious crime', p: 'astonishing organised crime network' }],
      },
      6: {
        correctAnswerDisplay: 'India',
        en: 'Paragraph 6 states that after 1834 "growing tea outside China" was considered and "led to the increased cultivation of tea in India, beginning in Assam."',
        uz: "6-xatboshda 1834-yildan keyin choy Xitoydan tashqarida, xususan Hindistonda (India) yetishtirila boshlangani aytiladi.",
        highlights: ["India had always been the centre of the Company's operations, which led to the increased cultivation of tea in India"],
        paraphraseMap: [{ q: 'planted in', p: 'increased cultivation of tea in India' }],
      },
      7: {
        correctAnswerDisplay: 'clippers',
        en: 'Paragraph 7 states merchants "raced to bring home the tea and make the most money, using fast new clippers which had sleek lines, tall masts and huge sails."',
        uz: "7-xatboshda savdogarlar tezlikda musobaqalashish uchun tezkor «clippers» kemalaridan foydalangani yozilgan.",
        highlights: ['raced to bring home the tea and make the most money, using fast new clippers'],
        paraphraseMap: [{ q: 'compete in shipping speed, traders used', p: 'raced to bring home the tea ... using fast new clippers' }],
      },
      8: {
        correctAnswerDisplay: 'FALSE',
        en: 'Paragraphs 3–4 contradict the claim: in the late 16th century Europe was "lagging behind", the British East India Company only started in 1600 (17th century), and even in 1652 tea was "still something of a curiosity" in Britain.',
        uz: "FALSE. XVI asrda Yevropa orqada edi, Britaniya Ost-Indiya kompaniyasi faqat 1600-yilda (XVII asr) tuzilgan va hatto 1652-yilda ham choy Britaniyada kamyob yangilik bo‘lgan — ya’ni XVI asrda mashhur bo‘lmagan.",
        highlights: ['Europe was rather lagging behind', 'so it is fair to assume that the drink was still something of a curiosity.'],
        paraphraseMap: [{ q: 'popular in Britain in the 16th century', p: 'lagging behind ... still something of a curiosity' }],
      },
      9: {
        correctAnswerDisplay: 'NOT GIVEN',
        en: 'Paragraph 3 mentions tea became fashionable among the Dutch, and Paragraph 4 mentions the first London coffee house in 1652, but there is no comparison anywhere between tea and coffee fashionability in late 16th-century Europe.',
        uz: "NOT GIVEN. Matnda XVI asr oxirida Yevropada choy qahvadan ko‘ra urf bo‘lgan-bo‘lmagani haqida taqqoslash yo‘q.",
        highlights: ['Tea soon became a fashionable drink among the Dutch'],
        paraphraseMap: [],
      },
      10: {
        correctAnswerDisplay: 'FALSE',
        en: 'Paragraph 4 directly contradicts "enjoyed by all classes": coffee houses were "the preserve of middle- and upper-class men" and "tea was still too expensive to be widespread among the working classes."',
        uz: "FALSE. 4-xatboshda choy o‘rta va yuqori sinf vakillari ichimligi bo‘lgani, ishchilar sinfi uchun esa «hali juda qimmat» bo‘lgani aniq yozilgan.",
        highlights: ['as yet tea was still too expensive to be widespread among the working classes.'],
        paraphraseMap: [{ q: 'enjoyed by all classes', p: 'too expensive to be widespread among the working classes' }],
      },
      11: {
        correctAnswerDisplay: 'TRUE',
        en: 'Paragraph 5 explains that taxation caused both smuggling and adulteration ("Worse for the drinkers was that taxation also encouraged the adulteration of tea"), leading the government to realise heavy taxation created more problems than it was worth, so Pitt slashed the tax.',
        uz: "TRUE. 5-xatboshda soliq nafaqat kontrabandaga, balki choyga begona barglarni aralashtirishga (adulteration) ham olib kelgani va hukumat muammolarni ko‘rib soliqni tushirgani tasdiqlanadi.",
        highlights: ['Worse for the drinkers was that taxation also encouraged the adulteration of tea', 'heavy taxation was creating more problems than it was worth. The new Prime Minister, William Pitt the Younger, slashed the tax'],
        paraphraseMap: [{ q: 'prompted William Pitt the Younger to reduce the tax', p: 'creating more problems than it was worth ... slashed the tax' }],
      },
      12: {
        correctAnswerDisplay: 'TRUE',
        en: 'Paragraph 6 states that when cultivation began in India (outside China), "There were a few false starts, including the destruction by cattle of one of the earliest tea nurseries". "False starts" matches "initial problems".',
        uz: "TRUE. 6-xatboshda Xitoydan tashqarida (Hindistonda) choy yetishtirish boshlanganda «bir nechta muvaffaqiyatsiz urinishlar (false starts)», jumladan qoramollar ko‘chatxonani payhon qilgani aytiladi.",
        highlights: ['There were a few false starts, including the destruction by cattle of one of the earliest tea nurseries'],
        paraphraseMap: [{ q: 'Initial problems occurred', p: 'There were a few false starts' }],
      },
      13: {
        correctAnswerDisplay: 'NOT GIVEN',
        en: 'Paragraph 7 states there was competition between British and American merchants in the 1860s clipper races, but never mentions whether America or Britain owned the fastest ships.',
        uz: "NOT GIVEN. 7-xatboshda Britaniya va Amerika savdogarlari poygalashgani aytilgan, ammo eng tezkor kemalar aynan Amerikaga tegishli bo‘lgani haqida ma’lumot berilmagan.",
        highlights: ['In particular there was a competition between British and American merchants, leading to the famous clipper races of the 1860s.'],
        paraphraseMap: [],
      },
    },
  },

  // =========================================================================
  // 2. WHAT MAKES A MUSICAL EXPERT? (Part 3, Q27–40)
  // =========================================================================
  {
    id: 'musical-expert',
    title: 'What makes a musical expert?',
    subtitle: "How does someone become expert in music? And is it really possible to have a 'talent' for music?",
    partNumber: 3,
    questionRangeLabel: '27–40',
    questionIds: [27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
    durationMins: 20,
    difficulty: 'Part 3 · Advanced',
    questionTypesSummary: ['Multiple Choice', 'YES / NO / NOT GIVEN', 'Summary Word Bank (A–J)'],
    paragraphs: [
      {
        text: "Does that class of people acknowledged to be musical experts just have more of the same basic skills we are all endowed with, or do they have a set of abilities – or neural structures – that are totally different from those of the rest of us? Are high levels of musical achievement simply the result of training and practice, or are they based on innate brain structure – what we refer to as 'talent'? Talent can be defined as something that originates in genetic structures and that is identifiable by trained people who can recognize its existence before a person has achieved exceptional levels of performance. The emphasis on early identification means that to investigate it, we study the development of skills in children.",
      },
      {
        text: 'It is evident that some children acquire skills more rapidly than others: the age of onset for walking and talking varies widely, even between children in the same household. There may be genetic factors at work, but these are closely linked with other factors – with a presumably environmental component – such as motivation and family dynamics. Similar factors can influence musical development and can mask the contribution of genetics to musical ability.',
      },
      {
        text: "Brain studies, so far, haven't been of much use in sorting out the issues. Gottfried Schlaug at Harvard collected brain scans of individuals with absolute pitch (AP) and showed that a region in the brain called the planum temporale is larger in these people than in others. This suggests that the planum is involved in AP, but it's not clear if it starts out larger in people who eventually acquire AP, or if the acquisition of AP makes the planum increase in size.",
      },
      {
        text: 'Results of research into the areas of the brain involved in skilled motor movement are more conclusive. Studies of violin players have shown that the region of the brain responsible for controlling the movement of the left hand (the hand that requires greater precision in violin playing) increases in size as a result of practice. We do not know yet if the propensity for increase pre-exists in some people and not others.',
      },
      {
        text: "The evidence against talent comes from research on how much training the experts do. Like experts in mathematics, chess, or sports, experts in music require lengthy periods of instruction and practice. In several studies, the very best music students were found to have practised more than twice as much as the others. In another study, students were secretly divided into two groups based on teachers' perceptions of their talent. Several years later, it was found that the students who achieved the highest performance ratings had practised the most, irrespective of which 'talent' group they had been assigned to, suggesting that practice does not merely correlate with achievement, but causes it.",
      },
      {
        text: "Anders Ericsson, at Florida State University, approaches the topic of musical expertise as a general problem in cognitive psychology. He takes as a starting point the assumption that there are certain issues involved in becoming an expert at anything; that we can learn about musical expertise by studying expert chess players, athletes, artists, mathematicians, as well as the musicians themselves. The emerging picture from such studies is that ten thousand hours of practice is required to achieve the level of mastery associated with being a world-class expert – in anything. In study after study, of composers, ice skaters, concert pianists, chess players and master criminals, this number comes up again and again. Someone would do this amount of practice if they practised, for example, roughly 20 hours a week for ten years. Of course, this doesn't address why some people don't seem to get anywhere when they practise, and why some people get more out of their practice sessions than others. But no-one has yet found a case in which true world-class expertise was accomplished in less time. It seems that it takes the brain this long to assimilate all that it needs to know to achieve true mastery.",
      },
      {
        text: 'The ten-thousand-hour theory is consistent with what we know about how the brain learns. Learning requires the assimilation and consolidation of information in neural tissue. The more experiences we have with something, the stronger the memory/learning trace for that experience becomes. Although people differ in how long it takes them to consolidate information neurally, it remains true that increased practice leads to a greater number of neural traces, which create stronger memory representation.',
      },
      {
        text: "The classic rebuttal to this theory goes something like this: 'What about Mozart? I hear that he composed his first symphony at the age of four!' First, there is a factual error here: Mozart didn't write it until he was eight. Still, this is unusual, to say the least. However, this early work received little acclaim and was not performed very often. In fact the only reason we know about it is because the child who wrote it grew up to become Mozart. And Mozart had an expert teacher in his father, who was renowned as a teacher of musicians all over Europe. We don't know how much Mozart practised, but if he started at age two and worked thirty-two hours a week (quite possible, given that his father was a stern taskmaster) he would have made his ten thousand hours by the time he composed his first symphony. This does not mean that there are no genetic factors involved in Mozart's greatness, but that inborn traits may not be the only cause.",
      },
    ],
    sections: [
      {
        id: 'music-s1',
        type: 'mcq',
        title: 'Questions 27–30',
        instruction: 'Choose the correct letter, <strong>A</strong>, <strong>B</strong>, <strong>C</strong> or <strong>D</strong>.',
        mcqItems: [
          {
            id: 27,
            prompt: "In the first paragraph, the writer suggests that a musician who is 'talented' is someone",
            options: [
              { letter: 'A', text: 'who is aware of being set apart from other people.' },
              { letter: 'B', text: 'whose brain structure is unlike that of other people.' },
              { letter: 'C', text: 'who can perform extremely well in early childhood.' },
              { letter: 'D', text: 'whose essential skills are more varied than those of ordinary people.' },
            ],
            answer: 'C',
          },
          {
            id: 28,
            prompt: 'According to the writer, what is unclear about the findings of Gottfried Schlaug?',
            options: [
              { letter: 'A', text: 'which part of the brain is linked to a particular musical skill' },
              { letter: 'B', text: 'which type of musical skill leads to the greatest change in the brain' },
              { letter: 'C', text: 'whether a feature of the brain is a cause or an effect of a musical skill' },
              { letter: 'D', text: 'whether the acquisition of a musical skill is easier for some people than others' },
            ],
            answer: 'C',
          },
          {
            id: 29,
            prompt: 'According to the writer, what has been established by studies of violin players?',
            options: [
              { letter: 'A', text: 'Changes may occur in the brain following violin practice.' },
              { letter: 'B', text: 'Left-handed violinists have a different brain structure from other people.' },
              { letter: 'C', text: "A violinist's hand size is not due to practice but to genetic factors." },
              { letter: 'D', text: 'Violinists are born with brains that have a particular structure.' },
            ],
            answer: 'A',
          },
          {
            id: 30,
            prompt: 'According to the writer, findings on the amount of practice done by expert musicians suggest that',
            options: [
              { letter: 'A', text: 'talent may have little to do with expertise.' },
              { letter: 'B', text: 'practice may actually prevent the development of talent.' },
              { letter: 'C', text: 'talent may not be recognised by teachers.' },
              { letter: 'D', text: 'expertise may be related to quality of instruction.' },
            ],
            answer: 'A',
          },
        ],
      },
      {
        id: 'music-s2',
        type: 'ynng',
        title: 'Questions 31–36',
        instruction:
          'Do the following statements agree with the claims of the writer in Reading Passage 3?<br><b>YES</b> if the statement agrees with the claims of the writer<br><b>NO</b> if the statement contradicts the claims of the writer<br><b>NOT GIVEN</b> if it is impossible to say what the writer thinks about this',
        tfItems: [
          {
            id: 31,
            statement: "Anders Ericsson's work with cognitive psychology has influenced other researchers.",
            answer: 'NOT GIVEN',
          },
          {
            id: 32,
            statement: 'Different areas of expertise seem to have one specific thing in common.',
            answer: 'YES',
          },
          {
            id: 33,
            statement: 'In order to be useful, practice must be carried out regularly every day.',
            answer: 'NOT GIVEN',
          },
          {
            id: 34,
            statement: 'Anyone who practises for long enough can reach the level of a world-class expert.',
            answer: 'NO',
          },
          {
            id: 35,
            statement: "Occasionally, someone can become an expert at global level with fewer than 10,000 hours' practice.",
            answer: 'NO',
          },
          {
            id: 36,
            statement: 'Existing knowledge of learning and cognitive skills supports the importance of practice.',
            answer: 'YES',
          },
        ],
      },
      {
        id: 'music-s3',
        type: 'wordbank',
        title: 'Questions 37–40',
        instruction:
          'Complete the summary using the list of words, <strong>A–J</strong>, below. Write the correct letter, <strong>A–J</strong>.',
        bankTitle: 'List of Words',
        wordBank: [
          { letter: 'A', word: 'popular' },
          { letter: 'B', word: 'artistic' },
          { letter: 'C', word: 'completed' },
          { letter: 'D', word: 'eight' },
          { letter: 'E', word: 'tuition' },
          { letter: 'F', word: 'encouragement' },
          { letter: 'G', word: 'inherited' },
          { letter: 'H', word: 'four' },
          { letter: 'I', word: 'practice' },
          { letter: 'J', word: 'two' },
        ],
        boxTitle: 'Mozart',
        segments: [
          {
            text: 'The case of Mozart could be quoted as evidence against the 10,000-hour-practice theory. However, the writer points out that the young Mozart received a lot of ',
          },
          { qId: 37 },
          { text: ' from his father, and that the symphony he wrote at the age of ' },
          { qId: 38 },
          { text: ' was not ' },
          { qId: 39 },
          { text: ' and may be of only academic interest. The case therefore supports the view that expertise is not solely the result of ' },
          { qId: 40 },
          { text: ' characteristics.' },
        ],
        blankAnswers: {
          37: { answer: 'E', displayAnswer: 'E (tuition)' },
          38: { answer: 'D', displayAnswer: 'D (eight)' },
          39: { answer: 'A', displayAnswer: 'A (popular)' },
          40: { answer: 'G', displayAnswer: 'G (inherited)' },
        },
      },
    ],
    explanations: {
      27: {
        correctAnswerDisplay: 'C',
        en: 'Paragraph 1 defines talent as identifiable early ("before a person has achieved exceptional levels... The emphasis on early identification means that to investigate it, we study the development of skills in children"). Options A, B, and D distort or go beyond what is stated in paragraph 1.',
        uz: "C. 1-xatboshda iste’dod yosh bolalikdagi ko‘nikmalar rivoji orqali erta aniqlanishi ta’kidlangan. A, B va D variantlar matndagi savol/g‘oyalarni noto‘g‘ri talqin qiladi.",
        highlights: ['The emphasis on early identification means that to investigate it, we study the development of skills in children.'],
        paraphraseMap: [{ q: 'early childhood', p: 'study the development of skills in children' }],
      },
      28: {
        correctAnswerDisplay: 'C',
        en: 'Paragraph 3 states: "it\'s not clear if it starts out larger in people who eventually acquire AP, or if the acquisition of AP makes the planum increase in size." This directly matches cause vs effect.',
        uz: "C. 3-xatboshda miyadagi planum temporale qismi tug‘ma kattami (sabab) yoki musiqiy qobiliyat tufayli kattalashadimi (oqibat) — bu noaniq ekani aytiladi.",
        highlights: ["it's not clear if it starts out larger in people who eventually acquire AP, or if the acquisition of AP makes the planum increase in size."],
        paraphraseMap: [{ q: 'cause or an effect of a musical skill', p: 'starts out larger ... or if the acquisition of AP makes the planum increase' }],
      },
      29: {
        correctAnswerDisplay: 'A',
        en: 'Paragraph 4 states: "the region of the brain responsible for controlling the movement of the left hand ... increases in size as a result of practice." B and C misstate "left hand" vs "left-handed" or "hand size"; D contradicts the final sentence ("We do not know yet...").',
        uz: "A. 4-xatboshda skripkachilarda chap qo‘l harakatini boshqaradigan miya qismi «mashq natijasida kattalashishi» aniqlangan deyiladi.",
        highlights: ['the region of the brain responsible for controlling the movement of the left hand (the hand that requires greater precision in violin playing) increases in size as a result of practice.'],
        paraphraseMap: [{ q: 'Changes may occur in the brain following violin practice', p: 'region of the brain ... increases in size as a result of practice' }],
      },
      30: {
        correctAnswerDisplay: 'A',
        en: 'Paragraph 5 describes a study where students achieved top ratings based on practice "irrespective of which \'talent\' group they had been assigned to, suggesting that practice does not merely correlate with achievement, but causes it." Thus talent may matter little.',
        uz: "A. 5-xatboshda qaysi «iste’dod» guruhiga ajratilganidan qat’i nazar, eng ko‘p mashq qilgan talabalar eng yuqori natijaga erishgani va mahoratni aynan mashq keltirib chiqarishi aytiladi.",
        highlights: ["the students who achieved the highest performance ratings had practised the most, irrespective of which 'talent' group they had been assigned to"],
        paraphraseMap: [{ q: 'talent may have little to do with expertise', p: "irrespective of which 'talent' group they had been assigned to" }],
      },
      31: {
        correctAnswerDisplay: 'NOT GIVEN',
        en: 'Paragraph 6 introduces Anders Ericsson and his cognitive psychology framework, but says nothing about whether his work has influenced other researchers.',
        uz: "NOT GIVEN. 6-xatboshda Anders Erikssonning kognitiv psixologiya yondashuvi haqida gapirilgan, ammo boshqa tadqiqotchilarga ta’sir ko‘rsatgani haqida ma’lumot yo‘q.",
        highlights: ['Anders Ericsson, at Florida State University, approaches the topic of musical expertise as a general problem in cognitive psychology.'],
        paraphraseMap: [],
      },
      32: {
        correctAnswerDisplay: 'YES',
        en: 'Paragraph 6 states: "ten thousand hours of practice is required to achieve the level of mastery associated with being a world-class expert – in anything. In study after study ... this number comes up again and again."',
        uz: "YES. 6-xatboshda shaxmat, sport, rassomlik va musiqa kabi barcha sohalarda jahon darajasidagi mahorat uchun umumiy bir narsa — 10 000 soatlik mashq talab qilinishi aytilgan.",
        highlights: ['ten thousand hours of practice is required to achieve the level of mastery associated with being a world-class expert – in anything.'],
        paraphraseMap: [{ q: 'Different areas of expertise seem to have one specific thing in common', p: 'ten thousand hours of practice is required ... in anything' }],
      },
      33: {
        correctAnswerDisplay: 'NOT GIVEN',
        en: 'Paragraph 6 gives an example ("roughly 20 hours a week for ten years"), which does not specify that practice must happen every single day.',
        uz: "NOT GIVEN. 6-xatboshda «haftasiga taxminan 20 soat» deb misol keltirilgan, ammo mashq har kuni bajarilishi shartligi haqida hech narsa deyilmagan.",
        highlights: ['Someone would do this amount of practice if they practised, for example, roughly 20 hours a week for ten years.'],
        paraphraseMap: [],
      },
      34: {
        correctAnswerDisplay: 'NO',
        en: 'Paragraph 6 explicitly contradicts "anyone who practises long enough can reach expert level": "this doesn\'t address why some people don\'t seem to get anywhere when they practise".',
        uz: "NO. 6-xatboshda «ba’zi odamlar mashq qilganda ham nega hech qanday natijaga erisholmasligi» tilga olingan — ya’ni yetarlicha mashq qilgan har kim ham ekspert bo‘la olmaydi.",
        highlights: ["this doesn't address why some people don't seem to get anywhere when they practise"],
        paraphraseMap: [{ q: 'Anyone who practises for long enough can reach the level', p: "some people don't seem to get anywhere when they practise" }],
      },
      35: {
        correctAnswerDisplay: 'NO',
        en: 'Paragraph 6 states unambiguously: "no-one has yet found a case in which true world-class expertise was accomplished in less time." This directly contradicts "occasionally ... fewer than 10,000 hours".',
        uz: "NO. 6-xatboshda «bundan kamroq vaqt ichida haqiqiy jahon darajasidagi mahoratga erishilgan birorta ham holat hali topilmagan» deyilib, bayonot inkor etiladi.",
        highlights: ['But no-one has yet found a case in which true world-class expertise was accomplished in less time.'],
        paraphraseMap: [{ q: 'Occasionally ... fewer than 10,000 hours', p: 'no-one has yet found a case ... in less time' }],
      },
      36: {
        correctAnswerDisplay: 'YES',
        en: 'Paragraph 7 states: "The ten-thousand-hour theory is consistent with what we know about how the brain learns... increased practice leads to a greater number of neural traces".',
        uz: "YES. 7-xatboshda 10 000 soat nazariyasi miyaning o‘rganish mexanizmlari haqidagi mavjud bilimlar bilan mos kelishi tasdiqlangan.",
        highlights: ['The ten-thousand-hour theory is consistent with what we know about how the brain learns.'],
        paraphraseMap: [{ q: 'Existing knowledge of learning', p: 'what we know about how the brain learns' }],
      },
      37: {
        correctAnswerDisplay: 'E (tuition)',
        en: 'Paragraph 8 notes: "Mozart had an expert teacher in his father, who was renowned as a teacher of musicians all over Europe." "Teaching/instruction" matches E (tuition), not F (encouragement), because his father is described as a "stern taskmaster" and "expert teacher".',
        uz: "E (tuition). 8-xatboshda Motsartning otasi butun Yevropada mashhur ustoz bo‘lgani va unga saboq bergani aytiladi. «encouragement» (F) emas, aynan ta’lim/saboq (tuition) nazarda tutilgan.",
        highlights: ['And Mozart had an expert teacher in his father, who was renowned as a teacher of musicians all over Europe.'],
        paraphraseMap: [{ q: 'tuition from his father', p: 'an expert teacher in his father' }],
      },
      38: {
        correctAnswerDisplay: 'D (eight)',
        en: 'Paragraph 8 corrects the myth of age four: "First, there is a factual error here: Mozart didn\'t write it until he was eight." Watch out for distractors four (H) and two (J).',
        uz: "D (eight). 8-xatboshda «to‘rt yoshida» degan gap xato ekani va Motsart ilk simfoniyasini sakkiz (eight) yoshida yozgani aniq ko‘rsatilgan.",
        highlights: ["First, there is a factual error here: Mozart didn't write it until he was eight."],
        paraphraseMap: [{ q: 'at the age of eight', p: 'until he was eight' }],
      },
      39: {
        correctAnswerDisplay: 'A (popular)',
        en: 'Paragraph 8 says: "this early work received little acclaim and was not performed very often." That paraphrases "was not popular".',
        uz: "A (popular). 8-xatboshda bu ilk asar «kam olqish olgani va tez-tez ijro etilmagani» (ya’ni mashhur/ommabop bo‘lmagani) yozilgan.",
        highlights: ['However, this early work received little acclaim and was not performed very often.'],
        paraphraseMap: [{ q: 'was not popular', p: 'received little acclaim and was not performed very often' }],
      },
      40: {
        correctAnswerDisplay: 'G (inherited)',
        en: 'Paragraph 8 concludes: "This does not mean that there are no genetic factors involved in Mozart\'s greatness, but that inborn traits may not be the only cause." "Genetic / inborn" paraphrases G (inherited).',
        uz: "G (inherited). 8-xatboshda «genetik omillar va tug‘ma xususiyatlar yagona sabab emas» deyilgan — bu «inherited characteristics» (irsiy xususiyatlar) iborasiga mos.",
        highlights: ["This does not mean that there are no genetic factors involved in Mozart's greatness, but that inborn traits may not be the only cause."],
        paraphraseMap: [{ q: 'inherited characteristics', p: 'genetic factors ... inborn traits' }],
      },
    },
  },

  // =========================================================================
  // 3. KATHERINE MANSFIELD (Part 1, Q1–13)
  // =========================================================================
  {
    id: 'katherine-mansfield',
    title: 'Katherine Mansfield',
    subtitle: 'Katherine Mansfield was a modernist writer of short fiction who was born and brought up in New Zealand',
    partNumber: 1,
    questionRangeLabel: '1–13',
    questionIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    durationMins: 20,
    difficulty: 'Part 1 · Foundation',
    questionTypesSummary: ['TRUE / FALSE / NOT GIVEN', 'Note Completion'],
    paragraphs: [
      {
        text: "Katherine Mansfield Beauchamp Murry was born in 1888, into a prominent family in Wellington, New Zealand. She became one of New Zealand's best-known writers, using the pen name of Katherine Mansfield. The daughter of a banker, and born into a middle-class family, she was also a first cousin of Countess Elizabeth von Arnim, a distinguished novelist in her time. Mansfield had two older sisters and a younger brother. Her father, Harold Beauchamp, went on to become the chairman of the Bank of New Zealand. In 1893, the Mansfield family moved to Karori, a suburb of Wellington, where Mansfield would spend the happiest years of her childhood; she later used her memories of this time as an inspiration for her <em>Prelude</em> story.",
      },
      {
        text: "Her first published stories appeared in the <em>High School Reporter</em> and the <em>Wellington Girls' High School</em> magazine in 1898 and 1899. In 1902, she developed strong feelings for a musician who played the cello, Arnold Trowell, although her feelings were not, for the most part, returned. Mansfield herself was an accomplished cellist, having received lessons from Trowell's father. Mansfield wrote in her journals of feeling isolated to some extent in New Zealand, and, in general terms, of her interest in the Maori people (New Zealand's native people), who were often portrayed in a sympathetic light in her later stories, such as <em>How Pearl Button was Kidnapped</em>.",
      },
      {
        text: "She moved to London in 1903, where she attended Queen's College, along with her two sisters. Mansfield recommenced playing the cello, an occupation that she believed, during her time at Queen's, she would take up professionally. She also began contributing to the college newspaper, with such a dedication to it that she eventually became its editor. She was particularly interested in the works of the French writers of this period and in the 19th-century British writer, Oscar Wilde, and she was appreciated amongst fellow students at Queen's for her lively and charismatic approach to life and work. She met fellow writer Ida Baker, a South African, at the college, and the pair became lifelong friends. Mansfield did not actively support the suffragette movement in the UK. Women in New Zealand had gained the right to vote in 1893.",
      },
      {
        text: "Mansfield first began journeying into the other parts of Europe in the period 1903–1906, mainly to Belgium and Germany. After finishing her schooling in England, she returned to her New Zealand home in 1906, only then beginning to write short stories in a serious way. She had several works published in Australia in a magazine called <em>Native Companion</em>, which was her first paid writing work, and by this time she had her mind set on becoming a professional writer. It was also the first occasion on which she used the pseudonym 'K. Mansfield'.",
      },
      {
        text: 'Mansfield rapidly grew discontented with the provincial New Zealand lifestyle, and with her family. Two years later she headed to London again. Her father sent her an annual subsidy of £100 for the rest of her life. In later years, she would express both admiration and disdain for New Zealand in her journals.',
      },
      {
        text: 'In 1911, Mansfield met John Middleton Murry, the Oxford scholar and editor of the literary magazine <em>Rhythm</em>. They were later to marry in 1918. Mansfield became a co-editor of <em>Rhythm</em>, which was subsequently called <em>The Blue Review</em>, in which more of her works were published. She and Murry lived in various houses in England and briefly in Paris. <em>The Blue Review</em> failed to gain enough readers and was no longer published. Their attempt to set up as writers in Paris was cut short by Murry\'s bankruptcy, which resulted from the failure of this and other journals. Life back in England meant frequently changed addresses and very limited funds.',
      },
      {
        text: "Between 1915 and 1918, Mansfield moved between England and Bandol, France. She and Murry developed close contact with other well-known writers of the time such as DH Lawrence, Bertrand Russell and Aldous Huxley. By October 1918 Mansfield had become seriously ill; she had been diagnosed with tuberculosis and was advised to enter a sanatorium. She could no longer spend time with writers in London. In the autumn of 1918 she was so ill that she decided to go to Ospedaletti in Italy. It was the publication of <em>Bliss and Other Stories</em> in 1920 that was to solidify Mansfield's reputation as a writer.",
      },
      {
        text: "Mansfield also spent time in Menton, France, as the tenant of her father's cousin at 'The Villa Isola Bella'. There she wrote what she pronounced to be '...the only story that satisfies me to any extent'.",
      },
      {
        text: "Mansfield produced a great deal of work in the final years of her life, and much of her prose and poetry remained unpublished at her death in 1923. After her death, her husband, Murry, took on the task of editing and publishing her works. His efforts resulted in two additional volumes of short stories, <em>The Doves' Nest</em> and <em>Something Childish</em>, published in 1923 and 1924 respectively, the publication of her <em>Poems</em> as well as a collection of critical writings (<em>Novels and Novelists</em>) and a number of editions of Mansfield's previously unpublished letters and journals.",
      },
    ],
    sections: [
      {
        id: 'km-s1',
        type: 'tfng',
        title: 'Questions 1–6',
        instruction:
          'Do the following statements agree with the information given in Reading Passage 1?<br><b>TRUE</b> if the statement agrees with the information<br><b>FALSE</b> if the statement contradicts the information<br><b>NOT GIVEN</b> if there is no information on this',
        tfItems: [
          {
            id: 1,
            statement: "The name Katherine Mansfield, that appears on the writer's books, was exactly the same as her original name.",
            answer: 'FALSE',
          },
          {
            id: 2,
            statement: 'Mansfield won a prize for a story she wrote for the <em>High School Reporter</em>.',
            answer: 'NOT GIVEN',
          },
          {
            id: 3,
            statement: '<em>How Pearl Button Was Kidnapped</em> portrayed Maori people in a favourable way.',
            answer: 'TRUE',
          },
          {
            id: 4,
            statement: "When Mansfield was at Queen's College, she planned to be a professional writer.",
            answer: 'FALSE',
          },
          {
            id: 5,
            statement: "Mansfield was unpopular with the other students at Queen's College.",
            answer: 'FALSE',
          },
          {
            id: 6,
            statement: 'In London, Mansfield showed little interest in politics.',
            answer: 'TRUE',
          },
        ],
      },
      {
        id: 'km-s2',
        type: 'notes',
        title: 'Questions 7–13',
        wordLimit: 1,
        instruction:
          'Complete the notes below. Choose <strong>ONE WORD AND/OR A NUMBER</strong> from the passage for each answer.',
        notesTitle: "Katherine Mansfield's adult years",
        noteLines: [
          { bullet: '•', qId: 7 },
          { indent: true, bullet: '–', prefix: 'moved from England back to New Zealand' },
          {
            indent: true,
            bullet: '–',
            prefix: 'first paid writing work was in a publication based in',
            qId: 8,
          },
          {
            indent: true,
            bullet: '–',
            prefix: 'her',
            qId: 9,
            suffix: 'and the New Zealand way of life made her feel dissatisfied',
          },
          { bullet: '•', prefix: '1908: returned to London' },
          { bullet: '•', prefix: '1911–1919:' },
          { indent: true, bullet: '–', prefix: 'Met John Middleton Murry in 1911' },
          {
            indent: true,
            bullet: '–',
            qId: 10,
            suffix: 'prevented Mansfield and Murry from staying together in Paris',
          },
          { indent: true, bullet: '–', prefix: 'spent time with distinguished', qId: 11 },
          {
            indent: true,
            bullet: '–',
            prefix: 'from 1916, tuberculosis restricted the time she spent in London',
          },
          { bullet: '•', prefix: '1920' },
          {
            indent: true,
            bullet: '–',
            prefix: 'her',
            qId: 12,
            suffix: 'was consolidated when <em>Bliss and Other Stories</em> was published',
          },
          { indent: true, bullet: '–', prefix: 'wrote several stories at ‘Villa Isola Bella’' },
          { bullet: '•', prefix: '1923–1924' },
          {
            indent: true,
            bullet: '–',
            prefix: "Mansfield's",
            qId: 13,
            suffix: 'published more of her works after her death',
          },
        ],
        blankAnswers: {
          7: { answer: '1906', displayAnswer: '1906' },
          8: { answer: 'Australia', displayAnswer: 'Australia' },
          9: { answer: 'family', displayAnswer: 'family' },
          10: { answer: 'bankruptcy', displayAnswer: 'bankruptcy', alt: ['bankruptancy'] },
          11: { answer: 'writers', displayAnswer: 'writers', alt: ['writer'] },
          12: { answer: 'reputation', displayAnswer: 'reputation' },
          13: { answer: 'husband', displayAnswer: 'husband' },
        },
      },
    ],
    explanations: {
      1: {
        correctAnswerDisplay: 'FALSE',
        en: 'Paragraph 1 states she was born "Katherine Mansfield Beauchamp Murry" and used "the pen name of Katherine Mansfield". Thus it was NOT exactly the same as her original name.',
        uz: "FALSE. 1-xatboshda uning asl ismi «Katherine Mansfield Beauchamp Murry» bo‘lgani va «Katherine Mansfield» taxallusidan foydalangani aytiladi.",
        highlights: ["Katherine Mansfield Beauchamp Murry was born in 1888", "using the pen name of Katherine Mansfield."],
        paraphraseMap: [{ q: 'exactly the same as her original name', p: 'using the pen name of Katherine Mansfield' }],
      },
      2: {
        correctAnswerDisplay: 'NOT GIVEN',
        en: 'Paragraph 2 mentions that her first published stories appeared in the High School Reporter in 1898–1899, but says nothing about winning a prize.',
        uz: "NOT GIVEN. 2-xatboshda hikoyalari High School Reporter nashrida chiqqani yozilgan, ammo mukofot yutgani haqida hech narsa deyilmagan.",
        highlights: ["Her first published stories appeared in the High School Reporter and the Wellington Girls' High School magazine in 1898 and 1899."],
        paraphraseMap: [],
      },
      3: {
        correctAnswerDisplay: 'TRUE',
        en: 'Paragraph 2 states that Maori people "were often portrayed in a sympathetic light in her later stories, such as How Pearl Button was Kidnapped." "Sympathetic light" matches "favourable way".',
        uz: "TRUE. 2-xatboshda Maori xalqi uning hikoyalarida «xayrixoh ruhda (sympathetic light)» tasvirlangani aytiladi.",
        highlights: ["who were often portrayed in a sympathetic light in her later stories, such as How Pearl Button was Kidnapped."],
        paraphraseMap: [{ q: 'portrayed Maori people in a favourable way', p: 'portrayed in a sympathetic light' }],
      },
      4: {
        correctAnswerDisplay: 'FALSE',
        en: 'Paragraph 3 states that during her time at Queen\'s College she believed she would take up playing the cello professionally — she only set her mind on becoming a professional writer later in 1906 (Paragraph 4).',
        uz: "FALSE. 3-xatboshda Queen's College’da o‘qigan paytida u violonchel (cello) chalishni kasb sifatida tanlashni rejalashtirgani yozilgan, yozuvchilikni emas.",
        highlights: ["Mansfield recommenced playing the cello, an occupation that she believed, during her time at Queen's, she would take up professionally."],
        paraphraseMap: [{ q: 'planned to be a professional writer', p: 'cello, an occupation ... she would take up professionally' }],
      },
      5: {
        correctAnswerDisplay: 'FALSE',
        en: 'Paragraph 3 states she "was appreciated amongst fellow students at Queen\'s for her lively and charismatic approach", directly contradicting "unpopular".',
        uz: "FALSE. 3-xatboshda talabalar orasida uning quvnoq va jozibali xarakteri uchun «qadrlangani» (appreciated) yozilgan — bu «unpopular» ga zid.",
        highlights: ["she was appreciated amongst fellow students at Queen's for her lively and charismatic approach to life and work."],
        paraphraseMap: [{ q: 'unpopular with the other students', p: 'appreciated amongst fellow students' }],
      },
      6: {
        correctAnswerDisplay: 'TRUE',
        en: 'Paragraph 3 states: "Mansfield did not actively support the suffragette movement in the UK", which confirms she showed little interest in UK politics during her London period.',
        uz: "TRUE. 3-xatboshda Londonda u Buyuk Britaniyadagi sufrajistlar siyosiy harakatini faol qo‘llab-quvvatlamagani aytilgan.",
        highlights: ['Mansfield did not actively support the suffragette movement in the UK.'],
        paraphraseMap: [{ q: 'showed little interest in politics', p: 'did not actively support the suffragette movement' }],
      },
      7: {
        correctAnswerDisplay: '1906',
        en: 'Paragraph 4 states: "After finishing her schooling in England, she returned to her New Zealand home in 1906".',
        uz: "1906. 4-xatboshda Angliyadagi o‘qishini tugatib, 1906-yilda Yangi Zelandiyaga qaytgani yozilgan.",
        highlights: ['After finishing her schooling in England, she returned to her New Zealand home in 1906'],
        paraphraseMap: [{ q: 'moved from England back to New Zealand', p: 'returned to her New Zealand home in 1906' }],
      },
      8: {
        correctAnswerDisplay: 'Australia',
        en: 'Paragraph 4 states: "She had several works published in Australia in a magazine called Native Companion, which was her first paid writing work".',
        uz: "Australia. 4-xatboshda uning haq to‘langan ilk asarlari Avstraliyadagi «Native Companion» jurnalida chop etilgani yozilgan.",
        highlights: ['She had several works published in Australia in a magazine called Native Companion, which was her first paid writing work'],
        paraphraseMap: [{ q: 'first paid writing work was in a publication based in', p: 'published in Australia in a magazine ... first paid writing work' }],
      },
      9: {
        correctAnswerDisplay: 'family',
        en: 'Paragraph 5 states: "Mansfield rapidly grew discontented with the provincial New Zealand lifestyle, and with her family."',
        uz: "family. 5-xatboshda u Yangi Zelandiyadagi hayot tarzidan va «oilasidan (family)» norozi bo‘lib qolgani aytiladi.",
        highlights: ['Mansfield rapidly grew discontented with the provincial New Zealand lifestyle, and with her family.'],
        paraphraseMap: [{ q: 'made her feel dissatisfied', p: 'grew discontented with' }],
      },
      10: {
        correctAnswerDisplay: 'bankruptcy',
        en: 'Paragraph 6 states: "Their attempt to set up as writers in Paris was cut short by Murry\'s bankruptcy".',
        uz: "bankruptcy. 6-xatboshda ularning Parijda yashab ijod qilish urinishi Marrining «bankrotligi (bankruptcy)» sababli to‘xtagani yozilgan.",
        highlights: ["Their attempt to set up as writers in Paris was cut short by Murry's bankruptcy"],
        paraphraseMap: [{ q: 'prevented Mansfield and Murry from staying together in Paris', p: 'attempt to set up as writers in Paris was cut short by' }],
      },
      11: {
        correctAnswerDisplay: 'writers',
        en: 'Paragraph 7 states: "She and Murry developed close contact with other well-known writers of the time such as DH Lawrence, Bertrand Russell and Aldous Huxley."',
        uz: "writers. 7-xatboshda ular D.G. Lourens, B. Rassell va O. Xaksli kabi mashhur «yozuvchilar (writers)» bilan yaqin aloqada bo‘lishgani aytiladi.",
        highlights: ['She and Murry developed close contact with other well-known writers of the time such as DH Lawrence, Bertrand Russell and Aldous Huxley.'],
        paraphraseMap: [{ q: 'distinguished writers', p: 'well-known writers' }],
      },
      12: {
        correctAnswerDisplay: 'reputation',
        en: 'Paragraph 7 states: "It was the publication of Bliss and Other Stories in 1920 that was to solidify Mansfield\'s reputation as a writer."',
        uz: "reputation. 7-xatboshda 1920-yilda nashr etilgan to‘plam uning yozuvchi sifatidagi «obro‘sini (reputation)» mustahkamlagani aytilgan.",
        highlights: ["It was the publication of Bliss and Other Stories in 1920 that was to solidify Mansfield's reputation as a writer."],
        paraphraseMap: [{ q: 'was consolidated', p: 'was to solidify' }],
      },
      13: {
        correctAnswerDisplay: 'husband',
        en: 'Paragraph 9 states: "After her death, her husband, Murry, took on the task of editing and publishing her works."',
        uz: "husband. 9-xatboshda uning vafotidan so‘ng «turmush o‘rtog‘i (husband)» Marri uning asarlarini tahrirlab nashr ettirgani yozilgan.",
        highlights: ['After her death, her husband, Murry, took on the task of editing and publishing her works.'],
        paraphraseMap: [{ q: 'published more of her works after her death', p: 'After her death, her husband ... took on the task of editing and publishing' }],
      },
    },
  },

  // =========================================================================
  // 4. THE ROLE OF MOTHERS IN THE ORIGINS OF MUSIC (Part 2, Q14–26)
  // =========================================================================
  {
    id: 'mothers-music',
    title: 'The Role of Mothers in the Origins of Music',
    subtitle: 'A leading researcher has proposed that the key to understanding the origin of music is in the playful language used between mother and child.',
    partNumber: 2,
    questionRangeLabel: '14–26',
    questionIds: [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26],
    durationMins: 20,
    difficulty: 'Part 2 · Standard',
    questionTypesSummary: ['Matching Information (A–H)', 'Matching Researchers (A–D)', 'Summary Completion'],
    paragraphs: [
      {
        letter: 'A',
        text: "In a recent lecture Richard Parncutt, a professor of systematic musicology at the University of Graz, Austria, discussed the idea that music originated from 'motherese' — the playful voices mothers adopt when speaking to infants and toddlers. As the theory goes, increased human brain sizes caused by evolutionary changes occurring between one and two million years ago resulted in earlier births, more fragile infants and a critical need for stronger relationships between mothers and their newborns. According to Parncutt, 'motherese' arose as a way to strengthen this maternal bond and to help infants survive. 'If babies were born earlier, it is clear they would need better care in order to survive … this would involve the baby communicating its state and needs more clearly to the mother,' he says. Parncutt adds that this makes it very likely that motherese evolved as an evolutionary adaptation, and that there is a large amount of modern empirical evidence for the musical nature of motherese.",
      },
      {
        letter: 'B',
        text: "Although it might appear amusing or even nonsensical on the surface, 'motherese' is actually a sophisticated form of communication. It contains structural musical elements such as rhythm and melody, and codes that babies and mothers understand. It also contains cross cultural similarities with regard to the physical gestures and movements it incorporates, an important consideration when examining the origin of music. 'The sonic-gestural vocabulary tells both mother and infant about the current physical and emotional state of the other, as well as the current state of play between them,' says Parncutt. 'Here, emotions such as surprise and disappointment are learned for the first time in a social and musical context. It is about survival in that it motivates the mother to care for the infant and gives her information about the infant's needs.' For example, mothers can understand when their babies are tired or hungry. Motherese also helps infants to acquire language.",
      },
      {
        letter: 'C',
        text: "Parncutt explains that a fetus begins hearing nearly four months before birth, as it regularly hears its mother's voice, heartbeat, and digestive sounds all of which provide information about its mother's emotional state. After birth, the baby recognises these sound patterns and its mother's correlating mood. Gary McPherson, head of the University of Melbourne's School of Music, reiterates the importance of this prenatal association, saying that music is the very first form of intelligence to reveal itself even before birth.",
      },
      {
        letter: 'D',
        text: "However, there are several competing theories about the origins of music. Parncutt developed a grading system to assess these theories, the objective being to measure their validity against a set of criteria which he called 'universal aspects of music'. Some key aspects are that music is meaningful and can be used to communicate information; it involves movement and gesture; it has structural components like rhythm, melody, repetition and form; it performs certain social functions; music is emotional and can influence behaviour; it is intentional, requiring mental sophistication; and it is intrinsically spiritual.",
      },
      {
        letter: 'E',
        text: 'According to Parncutt, a strong theory about the origin of music should be able to explain or align with all the universal features he outlined. Using these standards, he reviewed several existing theories. One theory proposes that musical ability is innate in animal behavior, such as birds singing during courtship rituals or wolves howling to establish their territory. Others argue that music exists to bring us pleasure, similarly to the effect of a drug; some believe it evolved as a method for men to attract sexual partners, with the most talented musicians earning the best mates; and another idea is that music developed as a tool for play, helping children learn and gain other non-musical skills.',
      },
      {
        letter: 'F',
        text: "Although Parncutt's research has not invalidated these theories, it proposes that 'motherese' offers the most comprehensive explanation for the origins of music. Parncutt states, 'I believe it can explain nearly every universal characteristic of music, including both its similarities to language and its unique aspects,' describing it as the 'least speculative' theory among those considered. McPherson adds, 'In conducting this research, he confronts existing theories directly. He does not simply accept a popular idea; instead, he critically examines the entire field. By evaluating all these theories, he constructs a compelling argument. It's an excellent contribution'.",
      },
      {
        letter: 'G',
        text: "Despite the importance of Parncutt's work, the evidence supporting the 'motherese' theory remains inconclusive, and some specialists question whether the question of music's origin can ever be definitively answered. Sandra Trehub, a psychology professor at the University of Toronto Mississauga who has extensively studied 'motherese,' warns, 'Many ideas about music's beginnings are speculative — quite wild speculations at that. Vocal music, like speech, leaves no physical traces that could help us determine its ancient origins… None of these theories are provable'.",
      },
      {
        letter: 'H',
        text: "Another point of critique is that the 'motherese' theory does not explain the origins of non-vocal music. Neil McLachlan, a music psychologist at the University of Melbourne, highlights the role of music in work and warfare traditions. He states, 'Music has served many social functions. It's very likely that some musical behaviors evolved from needs unrelated to learning. Music was used to motivate marching armies in war and to distract them from fear of danger. In work, music could help distract from monotonous tasks.' According to McLachlan, the origins of music are probably multiple and span a historical timeline. 'Motherese might represent the earliest source, but it does not cover all music — especially non-vocal forms like rhythmic entertainment.' Parncutt himself concedes the evidence is not definitive and that multiple factors may have influenced music's origin. However, he maintains that 'motherese' currently provides the most thorough explanation, particularly due to its connection with spirituality.",
      },
    ],
    sections: [
      {
        id: 'mm-s1',
        type: 'matching-grid',
        title: 'Questions 14–18',
        instruction:
          'Reading Passage 2 has eight paragraphs, <strong>A–H</strong>. Which paragraph contains the following information?',
        gridColumns: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
        gridItems: [
          {
            id: 14,
            statement: 'an observation that the nature of vocal sound makes it impossible to find evidence of how music began',
            answer: 'G',
          },
          {
            id: 15,
            statement: 'examples of sounds that babies are able to perceive before they are born',
            answer: 'C',
          },
          {
            id: 16,
            statement: 'examples of characteristics that one researcher believes all music must possess',
            answer: 'D',
          },
          {
            id: 17,
            statement: 'a claim that motherese is not as simple as it might seem when first heard',
            answer: 'B',
          },
          {
            id: 18,
            statement: 'an explanation of the origins of motherese',
            answer: 'A',
          },
        ],
      },
      {
        id: 'mm-s2',
        type: 'matching-grid',
        title: 'Questions 19–23',
        instruction:
          'Match each statement with the correct researcher, <strong>A–D</strong>. <strong>NB</strong> You may use any letter more than once.',
        gridColumns: ['A', 'B', 'C', 'D'],
        legendTitle: 'List of Researchers',
        legend: [
          { key: 'A', label: 'Richard Parncutt' },
          { key: 'B', label: 'Gary McPherson' },
          { key: 'C', label: 'Sandra Trehub' },
          { key: 'D', label: 'Neil McLachlan' },
        ],
        gridItems: [
          { id: 19, statement: 'Theories about how music first began are just guesswork.', answer: 'C' },
          { id: 20, statement: 'Music can help people cope with boredom in their jobs.', answer: 'D' },
          {
            id: 21,
            statement: 'An analysis of the various accounts for the origin of music has greatly enriched understanding.',
            answer: 'B',
          },
          { id: 22, statement: 'Motherese reinforces the connection between a mother and her baby.', answer: 'A' },
          {
            id: 23,
            statement: 'The motherese theory fails to explain the beginnings of music that is not produced by the voice.',
            answer: 'D',
          },
        ],
      },
      {
        id: 'mm-s3',
        type: 'summary',
        title: 'Questions 24–26',
        wordLimit: 1,
        instruction:
          'Complete the summary below. Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.',
        segments: [
          {
            text: 'Parncutt assessed a number of theories of the origins of music. One of these suggested that animals have natural musical ability. An example of this is the sounds birds make as part of their ',
          },
          { qId: 24 },
          { text: '. Another theory claimed that the purpose of music was to bring humans ' },
          { qId: 25 },
          { text: '. Others believed it was a way to entice a mate, or that music was a ' },
          { qId: 26 },
          { text: ' that could teach children things that had nothing to do with music.' },
        ],
        blankAnswers: {
          24: { answer: 'courtship', displayAnswer: 'courtship' },
          25: { answer: 'pleasure', displayAnswer: 'pleasure' },
          26: { answer: 'tool', displayAnswer: 'tool' },
        },
      },
    ],
    explanations: {
      14: {
        correctAnswerDisplay: 'G',
        en: 'Paragraph G quotes Sandra Trehub: "Vocal music, like speech, leaves no physical traces that could help us determine its ancient origins… None of these theories are provable".',
        uz: "G. G xatboshida Sandra Trexab «Vokal musiqa ham nutq kabi hech qanday jismoniy iz qoldirmaydi, shu sababli kelib chiqishini isbotlab bo‘lmaydi» deb ta’kidlaydi.",
        highlights: ['Vocal music, like speech, leaves no physical traces that could help us determine its ancient origins… None of these theories are provable'],
        paraphraseMap: [{ q: 'impossible to find evidence', p: 'leaves no physical traces ... None of these theories are provable' }],
      },
      15: {
        correctAnswerDisplay: 'C',
        en: 'Paragraph C states: "a fetus begins hearing nearly four months before birth, as it regularly hears its mother\'s voice, heartbeat, and digestive sounds".',
        uz: "C. C xatboshida homila tug‘ilishidan 4 oy oldin onasining ovozi, yurak urishi va hazm qilish tovushlarini eshitishi misol qilib keltirilgan.",
        highlights: ["a fetus begins hearing nearly four months before birth, as it regularly hears its mother's voice, heartbeat, and digestive sounds"],
        paraphraseMap: [{ q: 'babies are able to perceive before they are born', p: 'a fetus begins hearing nearly four months before birth' }],
      },
      16: {
        correctAnswerDisplay: 'D',
        en: "Paragraph D lists Parncutt's 'universal aspects of music': meaningful communication, movement and gesture, rhythm/melody/form, social functions, emotional influence, intentionality, and spirituality.",
        uz: "D. D xatboshida Parnkatt musiqa ega bo‘lishi kerak bo‘lgan «universal jihatlar» (xususiyatlar) ro‘yxatini keltiradi.",
        highlights: ["criteria which he called 'universal aspects of music'. Some key aspects are that music is meaningful"],
        paraphraseMap: [{ q: 'characteristics ... all music must possess', p: 'universal aspects of music' }],
      },
      17: {
        correctAnswerDisplay: 'B',
        en: 'Paragraph B begins: "Although it might appear amusing or even nonsensical on the surface, \'motherese\' is actually a sophisticated form of communication."',
        uz: "B. B xatboshida «motherese sirtdan kulgili yoki ma’nosizdek ko‘rinsa-da, aslida murakkab muloqot shakli» ekanligi ta’kidlanadi.",
        highlights: ["Although it might appear amusing or even nonsensical on the surface, 'motherese' is actually a sophisticated form of communication."],
        paraphraseMap: [{ q: 'not as simple as it might seem', p: 'nonsensical on the surface ... actually a sophisticated form' }],
      },
      18: {
        correctAnswerDisplay: 'A',
        en: "Paragraph A explains how 'motherese' originated 1–2 million years ago due to larger brains, earlier births, and fragile infants needing stronger maternal bonds to survive.",
        uz: "A. A xatboshida inson miyasi kattalashishi natijasida chaqaloqlar erta tug‘ilgani va omon qolishi uchun «motherese» paydo bo‘lgani tushuntiriladi.",
        highlights: ["According to Parncutt, 'motherese' arose as a way to strengthen this maternal bond and to help infants survive."],
        paraphraseMap: [{ q: 'origins of motherese', p: "'motherese' arose as a way to" }],
      },
      19: {
        correctAnswerDisplay: 'C (Sandra Trehub)',
        en: 'In Paragraph G, Sandra Trehub warns: "Many ideas about music\'s beginnings are speculative — quite wild speculations at that... None of these theories are provable". "Speculations" matches "guesswork".',
        uz: "C (Sandra Trehub). G xatboshida Trexab musiqaning kelib chiqishi haqidagi g‘oyalar «taxmin (speculative)» ekanini va isbotlab bo‘lmasligini aytadi.",
        highlights: ["Many ideas about music's beginnings are speculative — quite wild speculations at that."],
        paraphraseMap: [{ q: 'just guesswork', p: 'wild speculations' }],
      },
      20: {
        correctAnswerDisplay: 'D (Neil McLachlan)',
        en: 'In Paragraph H, Neil McLachlan says: "In work, music could help distract from monotonous tasks." "Monotonous tasks" matches "boredom in their jobs".',
        uz: "D (Neil McLachlan). H xatboshida Maklaxlan ish jarayonida musiqa «bir xil, zerikarli vazifalardan (monotonous tasks) chalg‘itishga yordam berishi»ni aytadi.",
        highlights: ['In work, music could help distract from monotonous tasks.'],
        paraphraseMap: [{ q: 'cope with boredom in their jobs', p: 'distract from monotonous tasks' }],
      },
      21: {
        correctAnswerDisplay: 'B (Gary McPherson)',
        en: 'In Paragraph F, Gary McPherson praises Parncutt\'s evaluation of competing theories: "By evaluating all these theories, he constructs a compelling argument. It\'s an excellent contribution".',
        uz: "B (Gary McPherson). F xatboshida Makferson barcha mavjud nazariyalarni tahlil qilib baholash ishi «ajoyib hissa» bo‘lganini e’tirof etadi.",
        highlights: ["By evaluating all these theories, he constructs a compelling argument. It's an excellent contribution"],
        paraphraseMap: [{ q: 'analysis of the various accounts', p: 'evaluating all these theories' }],
      },
      22: {
        correctAnswerDisplay: 'A (Richard Parncutt)',
        en: 'In Paragraph A: "According to Parncutt, \'motherese\' arose as a way to strengthen this maternal bond and to help infants survive."',
        uz: "A (Richard Parncutt). A xatboshida Parnkatt motherese ona va bola o‘rtasidagi «ona-bola rishtasini mustahkamlash» uchun paydo bo‘lganini aytadi.",
        highlights: ["According to Parncutt, 'motherese' arose as a way to strengthen this maternal bond and to help infants survive."],
        paraphraseMap: [{ q: 'reinforces the connection', p: 'strengthen this maternal bond' }],
      },
      23: {
        correctAnswerDisplay: 'D (Neil McLachlan)',
        en: 'In Paragraph H, Neil McLachlan states: "Motherese might represent the earliest source, but it does not cover all music — especially non-vocal forms like rhythmic entertainment."',
        uz: "D (Neil McLachlan). H xatboshida Maklaxlan motherese nazariyasi vokal bo‘lmagan (non-vocal) musiqaning kelib chiqishini tushuntira olmasligini ta’kidlaydi.",
        highlights: ['Motherese might represent the earliest source, but it does not cover all music — especially non-vocal forms like rhythmic entertainment.'],
        paraphraseMap: [{ q: 'music that is not produced by the voice', p: 'non-vocal forms' }],
      },
      24: {
        correctAnswerDisplay: 'courtship',
        en: 'Paragraph E states: "musical ability is innate in animal behavior, such as birds singing during courtship rituals".',
        uz: "courtship. E xatboshida qushlarning «juft tanlash/oshuftalik marosimlari (courtship rituals)» vaqtida sayrashi misol qilingan.",
        highlights: ['such as birds singing during courtship rituals'],
        paraphraseMap: [{ q: 'sounds birds make', p: 'birds singing' }],
      },
      25: {
        correctAnswerDisplay: 'pleasure',
        en: 'Paragraph E states: "Others argue that music exists to bring us pleasure, similarly to the effect of a drug".',
        uz: "pleasure. E xatboshida musiqa odamlarga «rohat/lazzat (pleasure)» bag‘ishlash uchun mavjud degan nazariya keltirilgan.",
        highlights: ['Others argue that music exists to bring us pleasure, similarly to the effect of a drug'],
        paraphraseMap: [{ q: 'purpose of music was to bring humans', p: 'music exists to bring us pleasure' }],
      },
      26: {
        correctAnswerDisplay: 'tool',
        en: 'Paragraph E states: "another idea is that music developed as a tool for play, helping children learn and gain other non-musical skills."',
        uz: "tool. E xatboshida musiqa bolalarga musiqiy bo‘lmagan ko‘nikmalarni o‘rgatuvchi «vosita (tool)» sifatida rivojlangani aytiladi.",
        highlights: ['another idea is that music developed as a tool for play, helping children learn and gain other non-musical skills.'],
        paraphraseMap: [{ q: 'things that had nothing to do with music', p: 'non-musical skills' }],
      },
    },
  },

  // =========================================================================
  // 5. THE TUATARA—PAST AND FUTURE (Part 3, Q27–40)
  // =========================================================================
  {
    id: 'tuatara',
    title: 'The tuatara—past and future',
    partNumber: 3,
    questionRangeLabel: '27–40',
    questionIds: [27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
    durationMins: 20,
    difficulty: 'Part 3 · Advanced',
    questionTypesSummary: ['Multiple Choice', 'YES / NO / NOT GIVEN', 'Drag/Select Summary (A–H)'],
    paragraphs: [
      {
        text: 'The New Zealand species of lizard, the tuatara, is firmly embedded in the national psyche: an icon for today which dates from the age of dinosaurs; an ancient reptile commemorated on the back of the five cent coin. New Zealanders feel an affinity with the tuatara, and accept that active conservation management is required to ensure it will be among the legacies left to future generations.',
      },
      {
        text: "When European explorers reached New Zealand in 1769 they found two large islands, which together they called the ‘mainland’, and many tiny offshore islands around the coast. The naturalists who came with the explorers disregarded the tuatara, though it is improbable none were seen. Only several decades later did a tuatara specimen reach the British Museum, where it was eventually classified as just another type of lizard. One of the first scientists who realized that aspects of tuatara anatomy were odd—unchanged for tens of thousands of years—was Albert Gunther in 1876. Gunther believed the tuatara was one of the most valuable objects in zoological anatomical collections, and also noted, in passing, the reptile was likely to become extinct. From today’s perspective, it is striking that Gunther expressed no concern about the probable demise of the tuatara. He and his contemporaries were products of their age, strongly influenced by Charles Darwin’s theory, which had only recently been published. Their views were something like this: Extinction is a natural process. It is sad that species disappear, but that is part of nature.",
      },
      {
        text: "There is a second important aspect of Gunther’s work. He recorded, correctly, that some of the mammals introduced by Europeans were predators of the tuatara—particularly rats. But what he did not realise was that New Zealand has two species of rat, both introduced, both with an appetite for tuatara: the ship’s rat came with European explorers and settlers, but the kiore rat had already been in the country for hundreds of years, brought by Polynesians from the Pacific Islands. Gunther failed to recognise the distinction, believing all rats to be a relatively recent introduction.",
      },
      {
        text: "Little further research was conducted until Ian Crook of the NZ Wildlife Service published his findings in 1973, which can be summarised as follows. Tuatara thrive on offshore islands with no rats. Tuatara never survived on islands with ship’s rats. On a few islands, small and declining populations of tuatara occur with the kiore. This should not be seen, however, as evidence that tuatara and kiore can coexist. Rather, Crook proposed, kiore probably only arrived recently on such islands, and thus the small populations represent extinctions in progress.",
      },
      {
        text: "Throughout the 1990s, Richard Holdaway and his colleagues at Victoria University in Wellington documented the surprising discovery that kiore probably arrived about 1800 years ago, although the human population of New Zealand is thought to be no older than 800 years. How is this possible? Presumably, Holdaway argued, the kiore were brought by Polynesian explorers who visited the country but did not settle. Thereafter, the rats were agents of ecological warfare, exterminating perhaps 1000–3000 species. Thus, tuatara and many other species were already rare or extinct when permanent human inhabitants—the Maori—arrived around 1300. This hypothesis is still being debated, but the evidence continues to accumulate in its favour.",
      },
      {
        text: "Conservation practice has changed dramatically since Crook’s findings were published in 1973. Eradication of rats from any given environment was believed to be virtually impossible until about 1980, but since then has become routine. Enormous conservation benefits are accruing as newly rat-free offshore islands are providing sanctuaries for the country’s rarest species. In 1995, for example, Nicola Nelson of the Department of Conservation established 68 tuatara on Ti Island. Since then, four more populations of tuatara have been established elsewhere under similar conditions. Today, numbers of tuatara are still a fraction of what they once were, but for the first time in 1800 years the decline has been reversed.",
      },
      {
        text: 'While the recovery of rare species is itself a good thing, the truly significant outcome of this research is that it liberates the imagination. If we can remove predatory introduced mammals from islands, why not from the mainland too? Perhaps the questions we ask should demonstrate even more visionary ambition. Can non-mammalian pests also be removed from the mainland? Our rivers, for example, are full of surrogate rats, in the form of introduced species of fish called trout. Some day more people will understand that trout have replaced a whole native fauna in our waterways, just as rats replaced tuatara on the mainland. Will such knowledge lead to the creation of mainland aquatic islands where we can once again establish those species of indigenous fish that used to live in our rivers? Similarly, can bellbirds and tuis replace birds like starlings and mynahs?',
      },
      {
        text: 'The answers to such questions are uncertain, and opposing sides will doubtless be fiercely debated. But the role of scientific knowledge in illuminating the past will be crucial. Just as we now no longer tolerate extinction, in the future we may no longer accept a mainland devoid of the biological wonders of our past such as tuatara. Conservation is thus not primarily about the past but about imagining and then creating the future we wish for our children and ourselves. For 80 million years until humans arrived, tuatara occurred throughout New Zealand—might they do so again?',
      },
    ],
    sections: [
      {
        id: 'tuatara-s1',
        type: 'mcq',
        title: 'Questions 27–31',
        instruction: 'Choose the correct letter, <strong>A, B, C or D</strong>.',
        mcqItems: [
          {
            id: 27,
            prompt: 'What are we told about the Europeans who arrived in 1769?',
            options: [
              { letter: 'A', text: 'They thought there was only one large island.' },
              { letter: 'B', text: 'They had not come to study natural history.' },
              { letter: 'C', text: 'They had no interest in the tuatara.' },
              { letter: 'D', text: 'They sent a tuatara to the British Museum.' },
            ],
            answer: 'C',
          },
          {
            id: 28,
            prompt: 'What does the writer say about Albert Gunther in paragraph 2?',
            options: [
              { letter: 'A', text: 'He believed the tuatara could fetch a high price.' },
              { letter: 'B', text: 'He was typical of his generation of scientists.' },
              { letter: 'C', text: 'He disagreed with Charles Darwin’s theory.' },
              { letter: 'D', text: 'He wanted to stop the tuatara becoming extinct.' },
            ],
            answer: 'B',
          },
          {
            id: 29,
            prompt: 'What did Albert Gunther think about the rats in New Zealand?',
            options: [
              { letter: 'A', text: 'They did not eat the tuatara.' },
              { letter: 'B', text: 'There was one species of rat.' },
              { letter: 'C', text: 'There had always been rats in New Zealand.' },
              { letter: 'D', text: 'They were killed by Polynesians.' },
            ],
            answer: 'B',
          },
          {
            id: 30,
            prompt: 'What did Ian Crook conclude from his research?',
            options: [
              { letter: 'A', text: 'Tuatara are safe on small islands.' },
              { letter: 'B', text: 'Ship’s rats kill more tuatara than kiore.' },
              { letter: 'C', text: 'Kiore cannot swim to offshore islands.' },
              { letter: 'D', text: 'Rats and tuatara cannot live together.' },
            ],
            answer: 'D',
          },
          {
            id: 31,
            prompt: 'What were the findings of Richard Holdaway’s research?',
            options: [
              { letter: 'A', text: 'Maori settled more recently than previously thought.' },
              { letter: 'B', text: 'The first Polynesian explorers formed permanent settlements.' },
              { letter: 'C', text: 'Ship’s rats are the oldest rat species in the country.' },
              { letter: 'D', text: 'Rats caused extinctions before any humans settled.' },
            ],
            answer: 'D',
          },
        ],
      },
      {
        id: 'tuatara-s2',
        type: 'ynng',
        title: 'Questions 32–35',
        instruction:
          'Choose <strong>YES</strong> if the statement agrees with the claims of the writer, <strong>NO</strong> if it contradicts the claims, or <strong>NOT GIVEN</strong> if it is impossible to say.',
        tfItems: [
          {
            id: 32,
            statement: 'The available research supports Holdaway’s theory but it has not been proved.',
            answer: 'YES',
          },
          {
            id: 33,
            statement: 'Nowadays, it is possible to totally destroy a population of rats on a small island.',
            answer: 'YES',
          },
          {
            id: 34,
            statement: 'Crook was the first person to recognise the potential of offshore islands as sanctuaries.',
            answer: 'NOT GIVEN',
          },
          {
            id: 35,
            statement: 'Tuatara numbers are continuing to fall.',
            answer: 'NO',
          },
        ],
      },
      {
        id: 'tuatara-s3',
        type: 'summary-drag',
        title: 'Questions 36–40',
        instruction:
          'Complete the summary using the list of words, <strong>A–H</strong>, below. Click a word to select it, then click a numbered box (or drag it into the box). Click a filled box to clear it.',
        bankTitle: 'List of Words',
        wordBank: [
          { letter: 'A', word: 'natural evolution' },
          { letter: 'B', word: 'imagination' },
          { letter: 'C', word: 'indigenous plants' },
          { letter: 'D', word: 'trout' },
          { letter: 'E', word: 'pollution' },
          { letter: 'F', word: 'possibility' },
          { letter: 'G', word: 'native fish' },
          { letter: 'H', word: 'extinction' },
        ],
        boxTitle: 'What conclusions can we draw?',
        segments: [
          { text: 'The most important result of the tuatara research is that it frees our ' },
          { qId: 36 },
          { text: '. Should we now go further and consider reintroducing ' },
          { qId: 37 },
          { text: ' to our mainland rivers? For example, there are many similarities between rats and ' },
          { qId: 38 },
          { text: '. Perhaps our children will come to believe in the ' },
          { qId: 39 },
          { text: ' of species, in the same way that our generation refuses to accept ' },
          { qId: 40 },
          { text: '.' },
        ],
        blankAnswers: {
          36: { answer: 'B', displayAnswer: 'B (imagination)' },
          37: { answer: 'G', displayAnswer: 'G (native fish)' },
          38: { answer: 'D', displayAnswer: 'D (trout)' },
          39: { answer: 'F', displayAnswer: 'F (possibility)' },
          40: { answer: 'H', displayAnswer: 'H (extinction)' },
        },
      },
    ],
    explanations: {
      27: {
        correctAnswerDisplay: 'C',
        en: 'Paragraph 2 states: "The naturalists who came with the explorers disregarded the tuatara, though it is improbable none were seen." "Disregarded" means they had no interest in it. D happened "several decades later".',
        uz: "C. 2-xatboshda «tadqiqotchilar bilan kelgan tabiatshunoslar tuataraga e’tibor bermagan (disregarded)» deyiladi. A, B xato, D esa bir necha o‘n yillardan keyin sodir bo‘lgan.",
        highlights: ['The naturalists who came with the explorers disregarded the tuatara, though it is improbable none were seen.'],
        paraphraseMap: [{ q: 'had no interest in the tuatara', p: 'disregarded the tuatara' }],
      },
      28: {
        correctAnswerDisplay: 'B',
        en: 'Paragraph 2 explains that Gunther showed no concern about extinction because "He and his contemporaries were products of their age, strongly influenced by Charles Darwin’s theory". Note A is a trap for "most valuable objects in zoological anatomical collections".',
        uz: "B. 2-xatboshda Gyunter va uning zamondoshlari «o‘z davrining mahsuli» bo‘lgani va Darvin nazariyasi ta’sirida yo‘qolib ketishni tabiiy jarayon deb bilgani yozilgan.",
        highlights: ['He and his contemporaries were products of their age, strongly influenced by Charles Darwin’s theory, which had only recently been published.'],
        paraphraseMap: [{ q: 'typical of his generation of scientists', p: 'He and his contemporaries were products of their age' }],
      },
      29: {
        correctAnswerDisplay: 'B',
        en: 'Paragraph 3 states: "what he did not realise was that New Zealand has two species of rat ... Gunther failed to recognise the distinction, believing all rats to be a relatively recent introduction." So he thought there was only one species.',
        uz: "B. 3-xatboshda Gyunter Yangi Zelandiyada ikki xil kalamush turi borligini anglamay, ularni bitta tur deb o‘ylagani aytiladi.",
        highlights: ['what he did not realise was that New Zealand has two species of rat', 'Gunther failed to recognise the distinction, believing all rats to be a relatively recent introduction.'],
        paraphraseMap: [{ q: 'There was one species of rat', p: 'did not realise ... two species ... failed to recognise the distinction' }],
      },
      30: {
        correctAnswerDisplay: 'D',
        en: 'Paragraph 4 states: "This should not be seen, however, as evidence that tuatara and kiore can coexist. Rather, Crook proposed ... the small populations represent extinctions in progress." Thus rats and tuatara cannot live together.',
        uz: "D. 4-xatboshda Kruk tuatara va kiore kalamushlari «birga yashay olmaydi (cannot coexist)», ularning bir orolda uchrashi esa «davom etayotgan yo‘qolib ketish jarayoni» ekanini xulosa qiladi.",
        highlights: ['This should not be seen, however, as evidence that tuatara and kiore can coexist.'],
        paraphraseMap: [{ q: 'cannot live together', p: 'not ... evidence that tuatara and kiore can coexist' }],
      },
      31: {
        correctAnswerDisplay: 'D',
        en: 'Paragraph 5 states kiore arrived ~1800 years ago while permanent human settlers came ~800 years ago, and meanwhile "the rats were agents of ecological warfare, exterminating perhaps 1000–3000 species."',
        uz: "D. 5-xatboshda kalamushlar odamlar doimiy o‘rnashishidan 1000 yil oldin kelib, 1000–3000 turni qirib tashlagani aniqlangan.",
        highlights: ['kiore probably arrived about 1800 years ago, although the human population of New Zealand is thought to be no older than 800 years.', 'Thereafter, the rats were agents of ecological warfare, exterminating perhaps 1000–3000 species.'],
        paraphraseMap: [{ q: 'before any humans settled', p: 'visitors who visited the country but did not settle ... no older than 800 years' }],
      },
      32: {
        correctAnswerDisplay: 'YES',
        en: 'Paragraph 5 ends with: "This hypothesis is still being debated, but the evidence continues to accumulate in its favour." This agrees that evidence supports it while debate remains (unproved).',
        uz: "YES. 5-xatbosh oxirida «Bu gipoteza hamon muhokama qilinmoqda, ammo uning foydasiga dalillar ortib bormoqda» deyilgan.",
        highlights: ['This hypothesis is still being debated, but the evidence continues to accumulate in its favour.'],
        paraphraseMap: [{ q: 'supports Holdaway’s theory but it has not been proved', p: 'still being debated, but the evidence continues to accumulate in its favour' }],
      },
      33: {
        correctAnswerDisplay: 'YES',
        en: 'Paragraph 6 states: "Eradication of rats from any given environment was believed to be virtually impossible until about 1980, but since then has become routine."',
        uz: "YES. 6-xatboshda 1980-yildan beri istalgan muhitdan kalamushlarni to‘liq yo‘q qilish «odatiy holga (routine)» aylangani yozilgan.",
        highlights: ['Eradication of rats from any given environment was believed to be virtually impossible until about 1980, but since then has become routine.'],
        paraphraseMap: [{ q: 'totally destroy a population of rats', p: 'Eradication of rats ... has become routine' }],
      },
      34: {
        correctAnswerDisplay: 'NOT GIVEN',
        en: 'Paragraph 6 mentions that rat-free offshore islands now provide sanctuaries following Crook\'s findings, but there is no claim that Crook was the first person to recognise their potential.',
        uz: "NOT GIVEN. Matnda Kruk tadqiqotidan keyin orollar qo‘riqxonaga aylangani aytiladi, ammo orollarning bu salohiyatini birinchi bo‘lib Kruk payqagani haqida gap yo‘q.",
        highlights: ['Conservation practice has changed dramatically since Crook’s findings were published in 1973.'],
        paraphraseMap: [],
      },
      35: {
        correctAnswerDisplay: 'NO',
        en: 'Paragraph 6 states explicitly: "for the first time in 1800 years the decline has been reversed." This directly contradicts "continuing to fall".',
        uz: "NO. 6-xatboshda «1800 yil ichida birinchi marta kamayish to‘xtatilib, teskari tomonga o‘zgardi (reversed)» deyiladi.",
        highlights: ['Today, numbers of tuatara are still a fraction of what they once were, but for the first time in 1800 years the decline has been reversed.'],
        paraphraseMap: [{ q: 'continuing to fall', p: 'the decline has been reversed' }],
      },
      36: {
        correctAnswerDisplay: 'B (imagination)',
        en: 'Paragraph 7 states: "the truly significant outcome of this research is that it liberates the imagination." "Frees" paraphrases "liberates".',
        uz: "B (imagination). 7-xatboshda tadqiqotning eng muhim natijasi «tasavvurni ozod qilishi (liberates the imagination)» ekani aytiladi.",
        highlights: ['the truly significant outcome of this research is that it liberates the imagination.'],
        paraphraseMap: [{ q: 'frees our imagination', p: 'liberates the imagination' }],
      },
      37: {
        correctAnswerDisplay: 'G (native fish)',
        en: 'Paragraph 7 asks whether we can "once again establish those species of indigenous fish that used to live in our rivers". "Indigenous fish" matches G (native fish).',
        uz: "G (native fish). 7-xatboshda daryolarda ilgari yashagan «mahalliy baliqlarni (indigenous fish)» qayta tiklash haqida so‘raladi.",
        highlights: ['once again establish those species of indigenous fish that used to live in our rivers?'],
        paraphraseMap: [{ q: 'reintroducing native fish', p: 'once again establish those species of indigenous fish' }],
      },
      38: {
        correctAnswerDisplay: 'D (trout)',
        en: 'Paragraph 7 says: "Our rivers, for example, are full of surrogate rats, in the form of introduced species of fish called trout... just as rats replaced tuatara".',
        uz: "D (trout). 7-xatboshda daryolardagi «trout» (forel) baliqlari kalamushlarga o‘xshash «o‘rinbosar kalamushlar (surrogate rats)» deb ta’riflanadi.",
        highlights: ['Our rivers, for example, are full of surrogate rats, in the form of introduced species of fish called trout.'],
        paraphraseMap: [{ q: 'similarities between rats and trout', p: 'surrogate rats, in the form of ... trout' }],
      },
      39: {
        correctAnswerDisplay: 'F (possibility)',
        en: 'Paragraph 8 looks forward to the future ("might they do so again? ... imagining and then creating the future"), contrasting future belief in the possibility of restoration (F) with our intolerance of extinction (H).',
        uz: "F (possibility). 8-xatboshda kelajakda yo‘qolib ketgan turlarni qayta tiklash imkoniyatiga (possibility) ishonish g‘oyasi ilgari suriladi.",
        highlights: ['For 80 million years until humans arrived, tuatara occurred throughout New Zealand—might they do so again?'],
        paraphraseMap: [{ q: 'believe in the possibility of species', p: 'imagining and then creating the future ... might they do so again?' }],
      },
      40: {
        correctAnswerDisplay: 'H (extinction)',
        en: 'Paragraph 8 explicitly states: "Just as we now no longer tolerate extinction, in the future we may no longer accept a mainland devoid of the biological wonders".',
        uz: "H (extinction). 8-xatboshda «xuddi hozir turlarning yo‘qolib ketishiga (extinction) toqat qilmaganimizdek» deb aniq yozilgan.",
        highlights: ['Just as we now no longer tolerate extinction, in the future we may no longer accept a mainland devoid of the biological wonders of our past such as tuatara.'],
        paraphraseMap: [{ q: 'refuses to accept extinction', p: 'no longer tolerate extinction' }],
      },
    },
  },

  // =========================================================================
  // 6. JAMES HARGREAVES AND THE SPINNING JENNY (Part 1, Q1–13)
  // =========================================================================
  {
    id: 'spinning-jenny',
    title: 'James Hargreaves and the Spinning Jenny',
    partNumber: 1,
    questionRangeLabel: '1–13',
    questionIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    durationMins: 20,
    difficulty: 'Part 1 · Foundation',
    questionTypesSummary: ['Short-Answer Questions', 'TRUE / FALSE / NOT GIVEN', 'Diagram Labelling'],
    heroImage: '/assets/reading/hargreaves-hero.jpg',
    paragraphs: [
      {
        text: 'The Industrial Revolution (1760–1850) began in England and spread throughout Europe and the Americas over the course of the next several decades. The Industrial Revolution did not reach America until the 1820s and began with the textile industries in the Northeast. Expanding technology and the invention of new machines forever changed the way manufacturing and industry took place. The textile industry was greatly impacted by a number of new inventions such as the flying shuttle, the spinning frame and the cotton gin. But it was the invention of the Spinning Jenny by James Hargreaves that is credited with moving the textile industry from homes to factories. The move from a domestic, cottage-based industry to factories allowed the expansion of the Industrial Revolution from England throughout much of the world.',
      },
      {
        text: 'James Hargreaves was a weaver in the village of Stanhill, near Blackburn, Lancashire. Prior to the Industrial Revolution, farming was the main occupation in the area, while the production of cloth from raw goods was carried out as a secondary activity within cottage industries. All work was done by individuals within the home, and entire families were involved. Men were often the weavers, while their wives and daughters spun the raw materials into threads or yarns. Young children assisted in cleaning and preparing the fibres. The process was time-consuming, and merchants wanting to meet the demand for textile goods were often frustrated by the huge gap between supply and demand.',
      },
      {
        text: 'The expense involved in transporting raw materials to numerous locations, waiting for finished textiles to be made by hand, and then the finished goods to be picked up and transported back to the merchant was also an incentive to search for alternatives. While the invention of the flying shuttle and later the power loom made it possible to weave materials faster, the spinning of raw materials into threads and yarns was still done by hand, one thread at a time. Spinners were unable to keep up with the increased demand for threads.',
      },
      {
        text: 'James Hargreaves may have designed the spinning jenny as an improvement over an earlier machine invented by Thomas High in 1763 or 1764. While never patented, High’s machine used six spindles that were bolted together and powered by a single large wheel. James Hargreaves’ spinning jenny was said to have been designed after he saw his wife’s spinning wheel knocked over and saw the spindle continue to spin. The spinning jenny used eight different spindles that were powered by a single wheel. This allowed one spinster to produce eight threads in the same amount of time that it previously took to produce one.',
      },
      {
        text: 'The idea was developed by Hargreaves as a metal frame with eight wooden spindles at one end. A set of eight rovings was attached to a beam on that frame. The rovings when extended passed through two horizontal bars of wood that could be clasped together. These bars could be drawn along the top of the frame by the spinner’s left hand, thus extending the thread. The spinner used his right hand to rapidly turn a wheel, which caused all the spindles to revolve, and the thread to be spun. When the bars were returned, the thread wound onto the spindle. A pressing wire, known as a faller, was used to guide the threads onto the right place on the spindle. The rollers were linked to the hand wheel by a cord, which transferred the motion throughout the machine.',
      },
      {
        text: 'Later versions of the spinning jenny added even more spindles, which made the machine too large for home use. This led the way to factories where these larger machines could be run by fewer workers. With machines and workers concentrated in one place, the transportation costs of raw materials and finished goods were greatly reduced. Factory owners also had greater control over workers and began a division of labour that had individuals responsible for different stages of the manufacturing process. This led to increased production and often a demand for workers to keep up with quotas set by the factory owners. The invention of the spinning jenny and other inventions that improved the efficiency and production of textiles were the beginning of the Industrial Revolution that shifted England, Europe, and the United States from agrarian societies to industrial economies.',
      },
      {
        text: 'As with all change, there were advantages and disadvantages to the use of the spinning jenny and other inventions at the time. The spinning jenny allowed more threads and yarns to be produced by fewer spinners. The early spinning jenny also produced a weaker thread than could be produced by hand, so there was a decrease in quality until improvements were made to the machines and a dependable power source became available. With the use of water to power later versions of spinning and weaving machinery, the quality and strength of the cloth produced were greatly improved. While many factors in England, including the availability of workers along with the increased demand for textiles, produced ideal conditions for the economic growth of the textile industry, without the invention of the spinning jenny, progress would have continued at a much slower pace.',
      },
      {
        text: 'A traditional story maintains that the Spinning Jenny was named after one of Hargreaves’ daughters or his wife. Yet he had no daughter named Jenny, and his wife was named Elizabeth. The word jenny is an old word used as a reference to an engine. There is some indication that James Hargreaves worked with Thomas High to improve on an earlier invention of a mechanical spinning wheel and improved the design, which was then named a spinning jenny after Thomas High’s daughter. Regardless of how the invention came to be named, it changed forever the way textile manufacturing was accomplished and led the way to the Industrial Revolution.',
      },
    ],
    sections: [
      {
        id: 'jh-s1',
        type: 'short-answer',
        title: 'Questions 1–4',
        wordLimit: 3,
        instruction:
          'Answer the questions below. Choose <strong>NO MORE THAN THREE WORDS</strong> from the passage for each answer.',
        textItems: [
          {
            id: 1,
            before: 'Before the Industrial Revolution, what was the main occupation in the area where Hargreaves lived?',
            answer: 'farming',
            displayAnswer: 'farming',
          },
          {
            id: 2,
            before: 'Who spun raw materials into threads or yarns in the cottage industries?',
            answer: 'wives and daughters|their wives and daughters|wives, daughters|wives daughters',
            displayAnswer: 'wives and daughters',
          },
          {
            id: 3,
            before: 'Whose earlier invention was the basis for James Hargreaves’ spinning jenny design?',
            answer: 'Thomas High|High',
            displayAnswer: 'Thomas High',
          },
          {
            id: 4,
            before: 'What material were the spindles of Hargreaves’ machine made of?',
            answer: 'wood|wooden',
            displayAnswer: 'wood',
          },
        ],
      },
      {
        id: 'jh-s2',
        type: 'tfng',
        title: 'Questions 5–8',
        instruction:
          'Do the following statements agree with the information given in Reading Passage 1?<br><b>TRUE</b> if the statement agrees with the information<br><b>FALSE</b> if the statement contradicts the information<br><b>NOT GIVEN</b> if there is no information on this',
        tfItems: [
          {
            id: 5,
            statement: 'James Hargreaves received formal training as a mechanic before designing the spinning jenny.',
            answer: 'NOT GIVEN',
          },
          {
            id: 6,
            statement: 'The invention of the flying shuttle increased the demand for spun thread.',
            answer: 'TRUE',
          },
          {
            id: 7,
            statement: 'The early spinning jenny produced better quality thread than hand spinning.',
            answer: 'FALSE',
          },
          {
            id: 8,
            statement: 'Water power helped improve the quality of cloth produced by later spinning machines.',
            answer: 'TRUE',
          },
        ],
      },
      {
        id: 'jh-s3',
        type: 'diagram',
        title: 'Questions 9–13',
        wordLimit: 2,
        instruction:
          'Label the diagram below. Choose <strong>NO MORE THAN TWO WORDS</strong> from the passage for each answer.',
        diagramImage: '/assets/reading/hargreaves-diagram.jpg',
        diagramLabels: [
          { id: 9, x: 55.6, y: 20.19, w: 8.77 },
          { id: 10, x: 78.19, y: 24.1, w: 12.21 },
          { id: 11, x: 20.22, y: 76.08, w: 15.64 },
          { id: 12, x: 53.38, y: 86.48, w: 11.77 },
          { id: 13, x: 20.57, y: 25.6, w: 15.72 },
        ],
        blankAnswers: {
          9: { answer: 'cord|a cord', displayAnswer: 'cord' },
          10: { answer: 'wheel|hand wheel', displayAnswer: 'wheel' },
          11: { answer: 'spindles|wooden spindles|spindle', displayAnswer: 'spindles' },
          12: { answer: 'bars|horizontal bars|two bars', displayAnswer: 'bars' },
          13: { answer: 'pressing wire', displayAnswer: 'pressing wire' },
        },
      },
    ],
    explanations: {
      1: {
        correctAnswerDisplay: 'farming',
        en: 'Paragraph 2: “Prior to the Industrial Revolution, farming was the main occupation in the area”. Cloth-making was only a secondary activity.',
        uz: '2-xatbosh: «Sanoat inqilobidan oldin bu hududda asosiy mashg‘ulot dehqonchilik (farming) edi». Mato tayyorlash esa faqat qo‘shimcha ish bo‘lgan.',
        highlights: ['Prior to the Industrial Revolution, farming was the main occupation in the area'],
        paraphraseMap: [
          { q: 'Before the Industrial Revolution', p: 'Prior to the Industrial Revolution', uz: 'sanoat inqilobidan oldin' },
          { q: 'main occupation', p: 'the main occupation' },
        ],
      },
      2: {
        correctAnswerDisplay: 'wives and daughters',
        en: 'Paragraph 2: “Men were often the weavers, while their wives and daughters spun the raw materials into threads or yarns”.',
        uz: '2-xatbosh: «Erkaklar ko‘pincha to‘quvchi bo‘lgan, ularning xotinlari va qizlari (wives and daughters) esa xomashyoni ip yoki kalavaga aylantirgan».',
        highlights: ['their wives and daughters spun the raw materials into threads or yarns'],
        paraphraseMap: [
          { q: 'spun raw materials into threads or yarns', p: 'spun the raw materials into threads or yarns', uz: 'xotinlari va qizlari yigirgan' },
        ],
      },
      3: {
        correctAnswerDisplay: 'Thomas High',
        en: 'Paragraph 4: Hargreaves “may have designed the spinning jenny as an improvement over an earlier machine invented by Thomas High”.',
        uz: '4-xatbosh: Hargreaves yigiruv mashinasini «Thomas High ixtiro qilgan avvalgi mashinani takomillashtirib» yaratgan bo‘lishi mumkin.',
        highlights: ['an improvement over an earlier machine invented by Thomas High'],
        paraphraseMap: [
          { q: 'earlier invention was the basis for', p: 'an improvement over an earlier machine', uz: 'avvalgi mashinani yaxshilash' },
        ],
      },
      4: {
        correctAnswerDisplay: 'wood',
        en: 'Paragraph 5: the machine was “a metal frame with eight wooden spindles at one end”. The frame was metal, but the spindles were wooden.',
        uz: '5-xatbosh: mashina «bir uchida sakkizta yog‘och urchug‘i (wooden spindles) bo‘lgan metall rama» edi. Rama metall, urchuqlar esa yog‘och.',
        highlights: ['a metal frame with eight wooden spindles at one end'],
        paraphraseMap: [
          { q: 'made of (wood)', p: 'eight wooden spindles', uz: 'yog‘och urchuqlar' },
        ],
      },
      5: {
        correctAnswerDisplay: 'NOT GIVEN',
        en: 'The passage only says Hargreaves “was a weaver in the village of Stanhill”. Nothing is said about any formal training as a mechanic.',
        uz: 'NOT GIVEN. Matnda faqat Hargreaves «Stanhill qishlog‘ida to‘quvchi bo‘lgan»ligi aytiladi. Mexaniklik bo‘yicha rasmiy ta’lim haqida hech narsa yo‘q.',
        highlights: ['James Hargreaves was a weaver in the village of Stanhill'],
        paraphraseMap: [
          { q: 'received formal training as a mechanic', p: 'was a weaver (no training mentioned)', uz: 'faqat to‘quvchi bo‘lgan' },
        ],
      },
      6: {
        correctAnswerDisplay: 'TRUE',
        en: 'Paragraph 3: the flying shuttle “made it possible to weave materials faster”, while spinning was still done by hand, so “Spinners were unable to keep up with the increased demand for threads”.',
        uz: 'TRUE. 3-xatbosh: uchar moki «matoni tezroq to‘qish imkonini berdi», yigirish esa hamon qo‘lda bo‘lgan, shuning uchun «yigiruvchilar ipga ortgan talabga ulgurolmadi».',
        highlights: ['made it possible to weave materials faster', 'Spinners were unable to keep up with the increased demand for threads'],
        paraphraseMap: [
          { q: 'increased the demand for spun thread', p: 'the increased demand for threads', uz: 'ipga talab ortdi' },
        ],
      },
      7: {
        correctAnswerDisplay: 'FALSE',
        en: 'Paragraph 7: “The early spinning jenny also produced a weaker thread than could be produced by hand”, so quality went down, not up.',
        uz: 'FALSE. 7-xatbosh: «Dastlabki spinning jenny qo‘lda yigirilganidan kuchsizroq ip chiqargan», ya’ni sifat yaxshilanmagan, aksincha pasaygan.',
        highlights: ['The early spinning jenny also produced a weaker thread than could be produced by hand'],
        paraphraseMap: [
          { q: 'better quality thread than hand spinning', p: 'a weaker thread than could be produced by hand', uz: 'kuchsizroq ip' },
        ],
      },
      8: {
        correctAnswerDisplay: 'TRUE',
        en: 'Paragraph 7: “With the use of water to power later versions of spinning and weaving machinery, the quality and strength of the cloth produced were greatly improved”.',
        uz: 'TRUE. 7-xatbosh: «Keyingi mashinalarni suv kuchi bilan ishlatish natijasida mato sifati va mustahkamligi ancha yaxshilandi».',
        highlights: ['With the use of water to power later versions of spinning and weaving machinery, the quality and strength of the cloth produced were greatly improved'],
        paraphraseMap: [
          { q: 'Water power', p: 'the use of water to power', uz: 'suv kuchidan foydalanish' },
          { q: 'helped improve the quality', p: 'the quality and strength of the cloth produced were greatly improved' },
        ],
      },
      9: {
        correctAnswerDisplay: 'cord',
        en: 'Paragraph 5: “The rollers were linked to the hand wheel by a cord, which transferred the motion throughout the machine”.',
        uz: 'cord. 5-xatbosh: «Roliklar qo‘l g‘ildiragiga arqon (cord) orqali ulangan» va u harakatni butun mashinaga uzatgan.',
        highlights: ['The rollers were linked to the hand wheel by a cord'],
        paraphraseMap: [{ q: 'linked to the hand wheel by a …', p: 'linked to the hand wheel by a cord', uz: 'arqon bilan ulangan' }],
      },
      10: {
        correctAnswerDisplay: 'wheel',
        en: 'Paragraph 5: “The spinner used his right hand to rapidly turn a wheel”.',
        uz: 'wheel. 5-xatbosh: «Yigiruvchi o‘ng qo‘li bilan g‘ildirakni (wheel) tez aylantirgan».',
        highlights: ['The spinner used his right hand to rapidly turn a wheel'],
        paraphraseMap: [{ q: 'right hand to rapidly turn a …', p: 'rapidly turn a wheel', uz: 'g‘ildirakni aylantirish' }],
      },
      11: {
        correctAnswerDisplay: 'spindles',
        en: 'Paragraph 5: turning the wheel “caused all the spindles to revolve, and the thread to be spun”.',
        uz: 'spindles. 5-xatbosh: g‘ildirakni aylantirish «barcha urchuqlarni (spindles) aylantirgan va ip yigirilgan».',
        highlights: ['which caused all the spindles to revolve, and the thread to be spun'],
        paraphraseMap: [{ q: 'caused all the … to revolve', p: 'caused all the spindles to revolve', uz: 'urchuqlar aylangan' }],
      },
      12: {
        correctAnswerDisplay: 'bars',
        en: 'Paragraph 5: “When the bars were returned, the thread wound onto the spindle”. These are the two horizontal bars of wood.',
        uz: 'bars. 5-xatbosh: «Tayoqchalar (bars) qaytarilganda ip urchuqqa o‘ralgan». Bu ikki gorizontal yog‘och tayoqcha.',
        highlights: ['When the bars were returned, the thread wound onto the spindle'],
        paraphraseMap: [{ q: 'When the … were returned', p: 'When the bars were returned', uz: 'tayoqchalar qaytarilganda' }],
      },
      13: {
        correctAnswerDisplay: 'pressing wire',
        en: 'Paragraph 5: “A pressing wire, known as a faller, was used to guide the threads onto the right place on the spindle”.',
        uz: 'pressing wire. 5-xatbosh: «Faller deb ataladigan bosuvchi sim (pressing wire) iplarni urchuqning to‘g‘ri joyiga yo‘naltirgan».',
        highlights: ['A pressing wire, known as a faller, was used to guide the threads onto the right place on the spindle'],
        paraphraseMap: [{ q: 'A … (faller)', p: 'A pressing wire, known as a faller', uz: 'bosuvchi sim (faller)' }],
      },
    },
  },
  ...EXTRA_READING_PASSAGES,
  ...EXTRA_READING_PASSAGES_2A,
  ...EXTRA_READING_PASSAGES_2B,
  ...BATCH3_RICH_PASSAGES,
  ...BATCH3_PART1_PASSAGES,
  ...BATCH3_PART2_PASSAGES,
  ...BATCH3_PART3_PASSAGES,
];
