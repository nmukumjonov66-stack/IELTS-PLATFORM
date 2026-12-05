import { ReadingSection } from './readingPassages';
import { READING_FULL_MOCKS_DATA_BATCH_2 } from './readingFullMocksDataBatch2';

export interface FullMockPassageSkeleton {
  id: string;
  title: string;
  subtitle?: string;
  partNumber: 1 | 2 | 3;
  questionRangeLabel: string;
  questionIds: number[];
  sections: ReadingSection[];
}

export interface ReadingFullMockSkeleton {
  id: string;
  dayNumber: number;
  title: string;
  sourceLabel: string;
  durationMins: number;
  passages: FullMockPassageSkeleton[];
}

export const READING_FULL_MOCKS_DATA: ReadingFullMockSkeleton[] = [
  {
    "id": "mock-day-21",
    "dayNumber": 21,
    "title": "Full Mock Test 1 (Day 21)",
    "sourceLabel": "Day 21",
    "durationMins": 60,
    "passages": [
      {
        "id": "mock-day-21-p1",
        "title": "A survivor's story",
        "subtitle": "One native bird in New Zealand that has managed to survive the introduction of non-native species",
        "partNumber": 1,
        "questionRangeLabel": "1–13",
        "questionIds": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "sections": [
          {
            "id": "mock-day-21-p1-s1",
            "type": "tfng",
            "title": "Questions 1–7",
            "instruction": "Questions 1–7<br/> Do the following statements agree with the information given in Reading Passage 1?<br/> In boxes 1–7 on your answer sheet, write:<br/> <strong>TRUE</strong>   if the statement agrees with the information<br/> <strong>FALSE</strong>   if the statement contradicts the information<br/> <strong>NOT GIVEN</strong>   if there is no information on this",
            "tfItems": [
              {
                "id": 1,
                "statement": "Early European settlers made detailed studies of the morepork.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 2,
                "statement": "The Polynesian rat had a negative effect on the number of laughing owls.",
                "answer": "FALSE"
              },
              {
                "id": 3,
                "statement": "The laughing owl was larger than the morepork.",
                "answer": "TRUE"
              },
              {
                "id": 4,
                "statement": "Rats pose a risk to young moreporks.",
                "answer": "TRUE"
              },
              {
                "id": 5,
                "statement": "The New Zealand Department of Conservation is hoping to limit the population of moreporks.",
                "answer": "FALSE"
              },
              {
                "id": 6,
                "statement": "Other bird species are frightened away when they hear the morepork's cry.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 7,
                "statement": "In Maori tradition, the low call of the morepork had negative associations.",
                "answer": "FALSE"
              }
            ]
          },
          {
            "id": "mock-day-21-p1-s2",
            "type": "notes",
            "title": "Questions 8–13",
            "instruction": "Questions 8–13<br/> Complete the notes below.<br/> Choose <strong>ONE WORD AND/OR A NUMBER</strong> from the passage for each answer.",
            "wordLimit": 1,
            "notesTitle": "The Morepork",
            "noteLines": [
              {
                "isHeading": true,
                "prefix": "Appearance"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "approximately",
                "qId": 8,
                "suffix": "in length"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "large yellow eyes"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "feathers with fringes to enable quiet flight"
              },
              {
                "isHeading": true,
                "prefix": "Nesting"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "nests in trees, plants or spaces in roots and",
                "qId": 9
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "after about 35 days, baby moreporks are capable of leaving the nest"
              },
              {
                "isHeading": true,
                "prefix": "Hunting"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "transports its prey using its",
                "qId": 10
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "can be chased away by other birds during the",
                "qId": 11
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "attacked",
                "qId": 12,
                "suffix": "that had been introduced to Motuora island"
              },
              {
                "isHeading": true,
                "prefix": "Threats"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "may be exposed to",
                "qId": 13,
                "suffix": "in their prey"
              }
            ],
            "blankAnswers": {
              "8": {
                "answer": "29 centimeters",
                "displayAnswer": "29 centimeters"
              },
              "9": {
                "answer": "rocks",
                "displayAnswer": "rocks"
              },
              "10": {
                "answer": "bill",
                "displayAnswer": "bill"
              },
              "11": {
                "answer": "day",
                "displayAnswer": "day"
              },
              "12": {
                "answer": "plovers",
                "displayAnswer": "plovers"
              },
              "13": {
                "answer": "poison",
                "displayAnswer": "poison"
              }
            }
          }
        ]
      },
      {
        "id": "mock-day-21-p2",
        "title": "Ideal Homes",
        "subtitle": "New ideas and some old ones",
        "partNumber": 2,
        "questionRangeLabel": "14–26",
        "questionIds": [
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26
        ],
        "sections": [
          {
            "id": "mock-day-21-p2-s1",
            "type": "matching-list",
            "title": "Questions 14–18",
            "instruction": "Questions 14–18<br/> Reading Passage 2 has eleven paragraphs, <strong>A–K</strong>.<br/> Which paragraph contains the following information?<br/> Write the correct letter, <strong>A–K</strong>, in boxes 14–18 on your answer sheet.",
            "gridColumns": [
              "a",
              "b",
              "c",
              "d",
              "e",
              "f",
              "g",
              "h",
              "i",
              "j",
              "k"
            ],
            "gridItems": [
              {
                "id": 14,
                "statement": "reasons why a particular construction material is advantageous",
                "answer": "g"
              },
              {
                "id": 15,
                "statement": "an example of a construction design which benefits domestic interaction",
                "answer": "e"
              },
              {
                "id": 16,
                "statement": "a description of a house that is ventilated from below",
                "answer": "a"
              },
              {
                "id": 17,
                "statement": "an example of self-sufficient energy supply",
                "answer": "j"
              },
              {
                "id": 18,
                "statement": "suggested methods of reducing temperatures in a city",
                "answer": "c"
              }
            ]
          },
          {
            "id": "mock-day-21-p2-s2",
            "type": "matching-list",
            "title": "Questions 19–22",
            "instruction": "Questions 19–22<br/> Look at the following people (Questions 19–22) and the list of ideas below.<br/> Match each person with the correct idea, <strong>A–G</strong>.<br/> Write the correct letter, <strong>A–G</strong>, in boxes 19–22 on your answer sheet.",
            "gridColumns": [
              "a",
              "b",
              "c",
              "d",
              "e",
              "f",
              "g"
            ],
            "legendTitle": "List of Ideas",
            "legend": [
              {
                "key": "A",
                "label": "The choice of a certain construction material can have a socio-economic impact"
              },
              {
                "key": "B",
                "label": "Throughout the world, people are rejecting traditional housing design in order to appear modern"
              },
              {
                "key": "C",
                "label": "Houses should not only meet people's physical needs but also their social and psychological needs"
              },
              {
                "key": "D",
                "label": "Traditional knowledge can be superior to modern knowledge"
              },
              {
                "key": "E",
                "label": "There is an innovation that can save costs on both air-conditioning and heating"
              },
              {
                "key": "F",
                "label": "Solar energy can meet the energy needs of people living in villages in developing countries"
              },
              {
                "key": "G",
                "label": "There is a very simple solution that can save on the cost of air-conditioning"
              }
            ],
            "gridItems": [
              {
                "id": 19,
                "statement": "Muhammad Peter Davis",
                "answer": "D"
              },
              {
                "id": 20,
                "statement": "Arthur Rosenfeld",
                "answer": "G"
              },
              {
                "id": 21,
                "statement": "R van der Ley",
                "answer": "A"
              },
              {
                "id": 22,
                "statement": "Amory Lovins",
                "answer": "E"
              }
            ]
          },
          {
            "id": "mock-day-21-p2-s3",
            "type": "tfng",
            "title": "Questions 23–26",
            "instruction": "Questions 23–26<br/> Do the following statements agree with the information given in Reading Passage 2?<br/> In boxes 23–26 on your answer sheet, write:<br/> <strong>TRUE</strong>   if the statement agrees with the information<br/> <strong>FALSE</strong>   if the statement contradicts the information<br/> <strong>NOT GIVEN</strong>   if there is no information on this",
            "tfItems": [
              {
                "id": 23,
                "statement": "The air temperature in modern Malaysian houses is lower than the air temperature outside.",
                "answer": "FALSE"
              },
              {
                "id": 24,
                "statement": "The construction industry is more to blame than transport for global warming.",
                "answer": "TRUE"
              },
              {
                "id": 25,
                "statement": "The use of wind towers for cooling is widespread in the Middle East today.",
                "answer": "FALSE"
              },
              {
                "id": 26,
                "statement": "The 'super-windows' promoted by Amory Lovins can be installed at low cost.",
                "answer": "NOT GIVEN"
              }
            ]
          }
        ]
      },
      {
        "id": "mock-day-21-p3",
        "title": "Conformity",
        "subtitle": "A review of conformity and some of the studies that have been done on it",
        "partNumber": 3,
        "questionRangeLabel": "27–40",
        "questionIds": [
          27,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          38,
          39,
          40
        ],
        "sections": [
          {
            "id": "mock-day-21-p3-s1",
            "type": "ynng",
            "title": "Questions 27–30",
            "instruction": "Questions 27–30<br/> Do the following statements agree with the <em>claims of the writer</em> in Reading Passage 3?<br/> In boxes 27–30 on your answer sheet, write:<br/> <strong>YES</strong>     if the statement agrees with the claims of the writer<br/> <strong>NO</strong>      if the statement contradicts the claims of the writer<br/> <strong>NOT GIVEN</strong>   if it is impossible to say what the writer thinks about this",
            "tfItems": [
              {
                "id": 27,
                "statement": "Childhood crazes can center on items of any value.",
                "answer": "YES"
              },
              {
                "id": 28,
                "statement": "Children are more vulnerable to crazes now than they used to be.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 29,
                "statement": "Consumers make too many quick decisions in shops.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 30,
                "statement": "Crutchfield's definition of conformity is the most reliable.",
                "answer": "NO"
              }
            ]
          },
          {
            "id": "mock-day-21-p3-s2",
            "type": "summary",
            "title": "Questions 31–35",
            "instruction": "Questions 31–35<br/> Complete the summary below.<br/> Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.",
            "wordLimit": 1,
            "boxTitle": "Studies on Conformity",
            "segments": [
              {
                "text": "In the Jennes study, people had to guess how many"
              },
              {
                "qId": 31
              },
              {
                "text": "were in a container. Jennes found that, in most cases, people opted for an estimate given by a"
              },
              {
                "qId": 32
              },
              {
                "text": ". <br/><br/> Asch asked his subjects to"
              },
              {
                "qId": 33
              },
              {
                "text": "line lengths. To test the extent to which people would conform, he placed his subjects with colleagues who gave"
              },
              {
                "qId": 34
              },
              {
                "text": "responses. He found that his subjects agreed with his colleagues 32% of the time, although they admitted to feeling"
              },
              {
                "qId": 35
              },
              {
                "text": "about giving their answer."
              }
            ],
            "blankAnswers": {
              "31": {
                "answer": "beans",
                "displayAnswer": "beans"
              },
              "32": {
                "answer": "group",
                "displayAnswer": "group"
              },
              "33": {
                "answer": "match",
                "displayAnswer": "match"
              },
              "34": {
                "answer": "untrue",
                "displayAnswer": "untrue"
              },
              "35": {
                "answer": "anxious",
                "displayAnswer": "anxious"
              }
            }
          },
          {
            "id": "mock-day-21-p3-s3",
            "type": "table",
            "title": "Questions 36–40",
            "instruction": "Questions 36–40<br/> Complete the notes below.<br/> Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.",
            "wordLimit": 1,
            "tableTitle": "Kelman's Processes of Social Conformity",
            "tableRows": [
              [
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "<strong>Compliance</strong>",
                        "bold": true
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": true,
                    "segments": [
                      {
                        "text": "people support the majority view despite their own ideas"
                      }
                    ]
                  },
                  {
                    "bullet": true,
                    "segments": [
                      {
                        "text": "social harmony is maintained"
                      }
                    ]
                  },
                  {
                    "bullet": true,
                    "segments": [
                      {
                        "text": "illustrated by the results of research conducted by"
                      },
                      {
                        "qId": 36
                      }
                    ]
                  }
                ]
              ],
              [
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "qId": 37
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": true,
                    "segments": [
                      {
                        "text": "majority view is considered most"
                      },
                      {
                        "qId": 38
                      }
                    ]
                  },
                  {
                    "bullet": true,
                    "segments": [
                      {
                        "text": "people persuade themselves despite their own ideas"
                      }
                    ]
                  }
                ]
              ],
              [
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "qId": 39
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": true,
                    "segments": [
                      {
                        "text": "people change their ideas to those of the majority"
                      }
                    ]
                  },
                  {
                    "bullet": true,
                    "segments": [
                      {
                        "text": "typical of"
                      },
                      {
                        "qId": 40
                      }
                    ]
                  }
                ]
              ]
            ],
            "blankAnswers": {
              "36": {
                "answer": "asch",
                "displayAnswer": "asch"
              },
              "37": {
                "answer": "internalization",
                "displayAnswer": "internalization"
              },
              "38": {
                "answer": "valid",
                "displayAnswer": "valid"
              },
              "39": {
                "answer": "identification",
                "displayAnswer": "identification"
              },
              "40": {
                "answer": "teenagers",
                "displayAnswer": "teenagers"
              }
            }
          }
        ]
      }
    ]
  },
  {
    "id": "mock-day-22",
    "dayNumber": 22,
    "title": "Full Mock Test 2 (Day 22)",
    "sourceLabel": "Day 22",
    "durationMins": 60,
    "passages": [
      {
        "id": "mock-day-22-p1",
        "title": "Listening to the Ocean",
        "subtitle": "The results of some recent research answer some long-standing questions",
        "partNumber": 1,
        "questionRangeLabel": "1–13",
        "questionIds": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "sections": [
          {
            "id": "mock-day-22-p1-s1",
            "type": "tfng",
            "title": "Questions 1–4",
            "instruction": "Questions 1–4<br/>Do the following statements agree with the information given in Reading Passage 1?<br/><em>In boxes 1–4 on your answer sheet, write</em><br/><strong>TRUE</strong>   if the statement agrees with the information<br/><strong>FALSE</strong>   if the statement contradicts the information<br/><strong>NOT GIVEN</strong>   if there is no information on this",
            "tfItems": [
              {
                "id": 1,
                "statement": "In the past, it was easier for scientists to study the Moon than the oceans.",
                "answer": "TRUE"
              },
              {
                "id": 2,
                "statement": "Techniques for investigating the Moon are the same as techniques for researching the ocean.",
                "answer": "FALSE"
              },
              {
                "id": 3,
                "statement": "Measuring temperature changes in the ocean using sound is more time-consuming than other methods.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 4,
                "statement": "Hydrophones can distinguish different kinds of rain.",
                "answer": "TRUE"
              }
            ]
          },
          {
            "id": "mock-day-22-p1-s2",
            "type": "matching-list",
            "title": "Questions 5–8",
            "instruction": "Questions 5–8<br/>Reading Passage 1 has seven paragraphs, <strong>A–G</strong>.<br/>Which paragraph contains the following information?<br/><em>Write the correct letter, A–G, in boxes 5–8 on your answer sheet.</em><br/><strong>NB</strong> You may use any letter more than once.",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G"
            ],
            "gridItems": [
              {
                "id": 5,
                "statement": "examples of things that affect the distance sound can travel in water",
                "answer": "C"
              },
              {
                "id": 6,
                "statement": "details of the connection between ocean temperatures and climate",
                "answer": "F"
              },
              {
                "id": 7,
                "statement": "details of ways in which light and sound are similar",
                "answer": "C"
              },
              {
                "id": 8,
                "statement": "reference to a long-term study of different types of weather",
                "answer": "G"
              }
            ]
          },
          {
            "id": "mock-day-22-p1-s3",
            "type": "mcq",
            "title": "Questions 9–13",
            "instruction": "Questions 9–13<br/>Choose the correct letter, <strong>A, B, C</strong> or <strong>D</strong>.<br/><em>Write the correct letter in boxes 9–13 on your answer sheet.</em>",
            "mcqItems": [
              {
                "id": 9,
                "prompt": "According to the passage, who conducted research into the rate at which sound travels in water?",
                "options": [
                  {
                    "letter": "A",
                    "text": "Leonardo da Vinci"
                  },
                  {
                    "letter": "B",
                    "text": "Colladon and Sturm"
                  },
                  {
                    "letter": "C",
                    "text": "Ewing and Worzel"
                  },
                  {
                    "letter": "D",
                    "text": "Jeff Nystuen"
                  }
                ],
                "answer": "B"
              },
              {
                "id": 10,
                "prompt": "According to the passage, who conducted research into the distances certain types of sound waves travel in water?",
                "options": [
                  {
                    "letter": "A",
                    "text": "Leonardo da Vinci"
                  },
                  {
                    "letter": "B",
                    "text": "Colladon and Sturm"
                  },
                  {
                    "letter": "C",
                    "text": "Ewing and Worzel"
                  },
                  {
                    "letter": "D",
                    "text": "Christopher Clark"
                  }
                ],
                "answer": "C"
              },
              {
                "id": 11,
                "prompt": "SOSUS allows whale researchers to",
                "options": [
                  {
                    "letter": "A",
                    "text": "follow a number of whales at the same time."
                  },
                  {
                    "letter": "B",
                    "text": "protect whales as they migrate."
                  },
                  {
                    "letter": "C",
                    "text": "imitate whale calls of different species."
                  },
                  {
                    "letter": "D",
                    "text": "change the whales' direction of travel."
                  }
                ],
                "answer": "A"
              },
              {
                "id": 12,
                "prompt": "Finback whale calls change",
                "options": [
                  {
                    "letter": "A",
                    "text": "when scientists track them."
                  },
                  {
                    "letter": "B",
                    "text": "at different times of year."
                  },
                  {
                    "letter": "C",
                    "text": "when whales communicate with other species."
                  },
                  {
                    "letter": "D",
                    "text": "when whales come to the surface."
                  }
                ],
                "answer": "B"
              },
              {
                "id": 13,
                "prompt": "SOSUS allows scientists to",
                "options": [
                  {
                    "letter": "A",
                    "text": "make accurate maps of the ocean floor."
                  },
                  {
                    "letter": "B",
                    "text": "measure water level changes."
                  },
                  {
                    "letter": "C",
                    "text": "investigate ocean currents."
                  },
                  {
                    "letter": "D",
                    "text": "measure variations in temperature."
                  }
                ],
                "answer": "D"
              }
            ]
          }
        ]
      },
      {
        "id": "mock-day-22-p2",
        "title": "Boring Buildings",
        "subtitle": "There could be more than an economic or nostalgic price to impersonal retail and high-rise construction; boring architecture may take an emotional toll on the people forced to live with it.",
        "partNumber": 2,
        "questionRangeLabel": "14–26",
        "questionIds": [
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26
        ],
        "sections": [
          {
            "id": "mock-day-22-p2-s1",
            "type": "matching-list",
            "title": "Questions 14–18",
            "instruction": "Questions 14–18<br/>Reading Passage 2 has six sections, <strong>A–F</strong>.<br/>Which section contains the following information?<br/><em>Write the correct letter, A–F, in boxes 14–18 on your answer sheet.</em>",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F"
            ],
            "gridItems": [
              {
                "id": 14,
                "statement": "a description of a building that has a positive effect",
                "answer": "F"
              },
              {
                "id": 15,
                "statement": "a reference to architecture affecting people's performance in their jobs",
                "answer": "A"
              },
              {
                "id": 16,
                "statement": "examples of the intensity of people's reactions in two urban settings",
                "answer": "B"
              },
              {
                "id": 17,
                "statement": "details of a study where seeing certain pictures reduced people's stress",
                "answer": "D"
              },
              {
                "id": 18,
                "statement": "a claim about feelings experienced in response to both architecture and leisure settings",
                "answer": "C"
              }
            ]
          },
          {
            "id": "mock-day-22-p2-s2",
            "type": "matching-list",
            "title": "Questions 19–23",
            "instruction": "Questions 19–23<br/>Match each statement with the correct researcher, <strong>A, B, C</strong> or <strong>D</strong>.<br/><em>Write the correct letter in boxes 19–23 on your answer sheet.</em><br/><strong>NB</strong> You may use any letter more than once.",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D"
            ],
            "legendTitle": "List of Researchers",
            "gridItems": [
              {
                "id": 19,
                "statement": "The aim of good city planning is to provide variety in architecture.",
                "answer": "A"
              },
              {
                "id": 20,
                "statement": "People in untidy areas were more helpful.",
                "answer": "D"
              },
              {
                "id": 21,
                "statement": "People who had recently felt amazed, placed less importance on material goods.",
                "answer": "C"
              },
              {
                "id": 22,
                "statement": "'Attractive' places are not necessarily the most enjoyable places to be.",
                "answer": "D"
              },
              {
                "id": 23,
                "statement": "One particular building failed to provide visual stimulation.",
                "answer": "A"
              }
            ],
            "legend": [
              {
                "key": "A",
                "label": "Colin N Nellard"
              },
              {
                "key": "B",
                "label": "Brendan Walker"
              },
              {
                "key": "C",
                "label": "Rudd, Vohs and Aaker"
              },
              {
                "key": "D",
                "label": "Charles Montgomery"
              }
            ]
          },
          {
            "id": "mock-day-22-p2-s3",
            "type": "summary",
            "title": "Questions 24–26",
            "instruction": "Questions 24–26<br/>Complete the summary below.<br/>Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.",
            "wordLimit": 1,
            "boxTitle": "Hearst Tower",
            "segments": [
              {
                "text": "Norman Foster's Hearst Tower was built in 2006. The 40-storey modern triangular-patterned building is made of glass and steel, contrasting with the base which is in the style of the 1920s. The sight of the building's"
              },
              {
                "qId": 24
              },
              {
                "text": "has a striking impact on commuters and employees. Some passers-by may find the building's design confusing, as it mixes old and new elements. Inside the tower"
              },
              {
                "qId": 25
              },
              {
                "text": "carry employees up past a large water sculpture in the light-filled"
              },
              {
                "qId": 26
              },
              {
                "text": "."
              }
            ],
            "blankAnswers": {
              "24": {
                "answer": "facade",
                "displayAnswer": "facade"
              },
              "25": {
                "answer": "escalators",
                "displayAnswer": "escalators"
              },
              "26": {
                "answer": "atrium",
                "displayAnswer": "atrium"
              }
            }
          }
        ]
      },
      {
        "id": "mock-day-22-p3",
        "title": "Marketing and the Information Age",
        "partNumber": 3,
        "questionRangeLabel": "27–40",
        "questionIds": [
          27,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          38,
          39,
          40
        ],
        "sections": [
          {
            "id": "mock-day-22-p3-s1",
            "type": "matching-list",
            "title": "Questions 27–31",
            "instruction": "Questions 27–31<br/>Reading Passage 3 has eight paragraphs, <strong>A–H</strong>.<br/>Which paragraph contains the following information?<br/><em>Write the correct letter, A–H, in boxes 27–31 on your answer sheet.</em>",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H"
            ],
            "gridItems": [
              {
                "id": 27,
                "statement": "the fact that there may be too much information to cope with",
                "answer": "F"
              },
              {
                "id": 28,
                "statement": "the relevance of generating repeat business",
                "answer": "A"
              },
              {
                "id": 29,
                "statement": "an example of personalised marketing",
                "answer": "B"
              },
              {
                "id": 30,
                "statement": "an illustration of a situation where commissioning new information research might not be advisable",
                "answer": "H"
              },
              {
                "id": 31,
                "statement": "how the greater wealth of customers enables them to select from a broader range of products",
                "answer": "D"
              }
            ]
          },
          {
            "id": "mock-day-22-p3-s2",
            "type": "ynng",
            "title": "Questions 32–36",
            "instruction": "Questions 32–36<br/>Do the following statements agree with the claims of the writer in Reading Passage 3?<br/><em>In boxes 32–36 on your answer sheet, write</em><br/><strong>YES</strong>   if the statement agrees with the claims of the writer<br/><strong>NO</strong>   if the statement contradicts the claims of the writer<br/><strong>NOT GIVEN</strong>   if it is impossible to say what the writer thinks about this",
            "tfItems": [
              {
                "id": 32,
                "statement": "The majority of marketing statistics are gathered by government agencies.",
                "answer": "NO"
              },
              {
                "id": 33,
                "statement": "The move from an industrial to an information-based economy has happened more quickly in New Zealand than in Australia.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 34,
                "statement": "Employees sometimes hide information that gives a poor impression of them.",
                "answer": "YES"
              },
              {
                "id": 35,
                "statement": "Managers frequently fail to make good use of the information they receive.",
                "answer": "YES"
              },
              {
                "id": 36,
                "statement": "Marketing information has to be used to be valuable.",
                "answer": "YES"
              }
            ]
          },
          {
            "id": "mock-day-22-p3-s3",
            "type": "flowchart",
            "title": "Questions 37–40",
            "instruction": "Questions 37–40<br/>Complete the flow chart below.<br/>Choose <strong>NO MORE THAN TWO WORDS</strong> from the passage for each answer.",
            "wordLimit": 2,
            "flowchartTitle": "The Marketing Information System (MIS)",
            "flowchartRows": [
              {
                "direction": "ltr",
                "steps": [
                  {
                    "shaded": false,
                    "lines": [
                      {
                        "segments": [
                          {
                            "qId": 37
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "shaded": false,
                    "lines": [
                      {
                        "segments": [
                          {
                            "text": "Find out their"
                          },
                          {
                            "qId": 38
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "shaded": false,
                    "lines": [
                      {
                        "segments": [
                          {
                            "text": "Developed through:"
                          }
                        ]
                      },
                      {
                        "bullet": true,
                        "segments": [
                          {
                            "qId": 39
                          }
                        ]
                      },
                      {
                        "bullet": true,
                        "segments": [
                          {
                            "text": "marketing intelligence activities"
                          }
                        ]
                      },
                      {
                        "bullet": true,
                        "segments": [
                          {
                            "text": "research process"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "direction": "rtl",
                "steps": [
                  {
                    "shaded": true,
                    "lines": [
                      {
                        "segments": [
                          {
                            "text": "Timely and accurate"
                          }
                        ]
                      },
                      {
                        "segments": [
                          {
                            "text": "data distribution"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "shaded": false,
                    "lines": [
                      {
                        "segments": [
                          {
                            "text": "Processed by the"
                          },
                          {
                            "qId": 40
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ],
            "blankAnswers": {
              "37": {
                "answer": "marketing managers",
                "displayAnswer": "marketing managers"
              },
              "38": {
                "answer": "information needs",
                "displayAnswer": "information needs"
              },
              "39": {
                "answer": "internal records",
                "displayAnswer": "internal records"
              },
              "40": {
                "answer": "analysis unit",
                "displayAnswer": "analysis unit"
              }
            }
          }
        ]
      }
    ]
  },
  {
    "id": "mock-day-23",
    "dayNumber": 23,
    "title": "Full Mock Test 3 (Day 23)",
    "sourceLabel": "Day 23",
    "durationMins": 60,
    "passages": [
      {
        "id": "mock-day-23-p1",
        "title": "The history of the Pencil",
        "partNumber": 1,
        "questionRangeLabel": "1–13",
        "questionIds": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "sections": [
          {
            "id": "mock-day-23-p1-s1",
            "type": "notes",
            "title": "Questions 1–6",
            "instruction": "Questions 1–6<br/>Complete the notes below.<br/>Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.",
            "wordLimit": 1,
            "notesTitle": "The early history of graphite in Britain",
            "noteLines": [
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "Graphite was first found below a",
                "qId": 1,
                "suffix": "blown down in a storm."
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "The first use of graphite was to make marks on",
                "qId": 2
              },
              {
                "isHeading": true,
                "prefix": "The characteristics of raw graphite:"
              },
              {
                "indent": false,
                "subIndent": true,
                "bullet": "◦",
                "prefix": "dirty to use because it is so",
                "qId": 3
              },
              {
                "indent": false,
                "subIndent": true,
                "bullet": "◦",
                "prefix": "originally wrapped in",
                "qId": 4,
                "suffix": "or animal skin to make it useable as a pencil"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "Graphite came to the notice of the government for military and commercial purposes."
              },
              {
                "indent": false,
                "subIndent": true,
                "bullet": "◦",
                "prefix": "The government completely took over the",
                "qId": 5,
                "suffix": "at Borrowdale."
              },
              {
                "indent": false,
                "subIndent": true,
                "bullet": "◦",
                "prefix": "They employed guards to protect the graphite on its journey south."
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "Local people began to",
                "qId": 6,
                "suffix": "graphite for the money involved."
              },
              {
                "indent": false,
                "subIndent": true,
                "bullet": "◦",
                "prefix": "The government passed a law to protect the graphite industry."
              }
            ],
            "blankAnswers": {
              "1": {
                "answer": "tree",
                "displayAnswer": "tree"
              },
              "2": {
                "answer": "sheep",
                "displayAnswer": "sheep"
              },
              "3": {
                "answer": "soft",
                "displayAnswer": "soft"
              },
              "4": {
                "answer": "rope",
                "displayAnswer": "rope"
              },
              "5": {
                "answer": "mines",
                "displayAnswer": "mines"
              },
              "6": {
                "answer": "steal",
                "displayAnswer": "steal"
              }
            }
          },
          {
            "id": "mock-day-23-p1-s2",
            "type": "tfng",
            "title": "Questions 7–13",
            "instruction": "Questions 7–13<br/>Do the following statements agree with the information given in Reading Passage 1?<br/><em>In boxes 7–13 write:</em><br/><strong>TRUE</strong> if the statement agrees with the information<br/><strong>FALSE</strong> if the statement contradicts the information<br/><strong>NOT GIVEN</strong> if there is no information on this",
            "tfItems": [
              {
                "id": 7,
                "statement": "The Italians were the first to make pencils out of wood.",
                "answer": "TRUE"
              },
              {
                "id": 8,
                "statement": "The Germans used different types of wood to produce pencils.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 9,
                "statement": "More clay in a pencil makes it write more darkly.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 10,
                "statement": "After the HB code was introduced, it very quickly became used by all manufacturers.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 11,
                "statement": "English pencil factories have now all closed down.",
                "answer": "FALSE"
              },
              {
                "id": 12,
                "statement": "American astronauts used pencils on their early journeys into space.",
                "answer": "TRUE"
              },
              {
                "id": 13,
                "statement": "The use of graphite pencils is unlikely to continue into the future.",
                "answer": "FALSE"
              }
            ]
          }
        ]
      },
      {
        "id": "mock-day-23-p2",
        "title": "What is an unfair advantage in sport?",
        "subtitle": "Olympic athletes increasingly depend on technology to help them win — but is that fair?",
        "partNumber": 2,
        "questionRangeLabel": "14–26",
        "questionIds": [
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26
        ],
        "sections": [
          {
            "id": "mock-day-23-p2-s1",
            "type": "matching-headings",
            "title": "Questions 14–20",
            "instruction": "Questions 14–20<br/>Reading Passage 2 has seven paragraphs, <strong>A–G</strong>.<br/>Choose the correct heading for each paragraph from the list of headings below.<br/>Write the correct number, <strong>i–ix</strong>, in boxes 14–20.",
            "headings": [
              {
                "id": "i",
                "text": "Early research into athletes' physiology"
              },
              {
                "id": "ii",
                "text": "A convenient method of acclimatization"
              },
              {
                "id": "iii",
                "text": "The need for a rational approach"
              },
              {
                "id": "iv",
                "text": "Changes in the body"
              },
              {
                "id": "v",
                "text": "The athletes who break the rules"
              },
              {
                "id": "vi",
                "text": "Well-founded concerns"
              },
              {
                "id": "vii",
                "text": "The surprising outcome of a race"
              },
              {
                "id": "viii",
                "text": "The reversal of a decision"
              },
              {
                "id": "ix",
                "text": "The runners who dominate"
              }
            ],
            "headingSlots": [
              {
                "letter": "A",
                "qNum": 14,
                "answer": "vii"
              },
              {
                "letter": "B",
                "qNum": 15,
                "answer": "vi"
              },
              {
                "letter": "C",
                "qNum": 16,
                "answer": "ix"
              },
              {
                "letter": "D",
                "qNum": 17,
                "answer": "iv"
              },
              {
                "letter": "E",
                "qNum": 18,
                "answer": "ii"
              },
              {
                "letter": "F",
                "qNum": 19,
                "answer": "viii"
              },
              {
                "letter": "G",
                "qNum": 20,
                "answer": "iii"
              }
            ]
          },
          {
            "id": "mock-day-23-p2-s2",
            "type": "mcq-multi",
            "title": "Questions 21 and 22",
            "instruction": "Questions 21 and 22<br/>Choose <strong>TWO</strong> letters, <strong>A–E</strong>.<br/>Write the correct letters in boxes 21 and 22 on your answer sheet.",
            "multiItems": [
              {
                "questionIds": [
                  21,
                  22
                ],
                "prompt": "Which <strong>TWO</strong> of the following statements about Ron Clarke are made in the passage?",
                "maxSelect": 2,
                "options": [
                  {
                    "letter": "A",
                    "text": "Clarke was not performing well immediately prior to the Mexico Games."
                  },
                  {
                    "letter": "B",
                    "text": "The worries Clarke had before the Mexico Games were not taken into account."
                  },
                  {
                    "letter": "C",
                    "text": "Clarke's experiences at the Mexico Games are widely talked about today."
                  },
                  {
                    "letter": "D",
                    "text": "At one stage of the Mexico Games 10,000 metres, Clarke was near the front."
                  },
                  {
                    "letter": "E",
                    "text": "Clarke was the only runner at the Mexico Games who appeared to be affected by the altitude."
                  }
                ],
                "answers": [
                  "B",
                  "D"
                ]
              }
            ]
          },
          {
            "id": "mock-day-23-p2-s3",
            "type": "summary",
            "title": "Questions 23–26",
            "instruction": "Questions 23–26<br/>Complete the summary below.<br/>Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.",
            "wordLimit": 1,
            "boxTitle": "Do all new technologies gain approval?",
            "segments": [
              {
                "text": "Some people may be puzzled by attitudes towards performance-enhancing technologies in sport. For example, why is the altitude tent considered acceptable, but not the LZR Racer suit? For distance running, Wada concluded that the altitude tent was not contrary to the"
              },
              {
                "qId": 23
              },
              {
                "text": "of the sport. However, the LZR swimsuit, which is made from a special fabric that aids buoyancy and cuts down"
              },
              {
                "qId": 24
              },
              {
                "text": "was banned. <br/><br/> Athletes think they have to continually set fresh"
              },
              {
                "qId": 25
              },
              {
                "text": ". This is made possible by better"
              },
              {
                "qId": 26
              },
              {
                "text": "and training, as well as improved clothing and equipment. However, when sports authorities have to decide whether to give permission for a new performance-enhancing technology to be used, it is important that their decisions are not seen as arbitrary."
              }
            ],
            "blankAnswers": {
              "23": {
                "answer": "spirit",
                "displayAnswer": "spirit"
              },
              "24": {
                "answer": "drag",
                "displayAnswer": "drag"
              },
              "25": {
                "answer": "records",
                "displayAnswer": "records"
              },
              "26": {
                "answer": "technology",
                "displayAnswer": "technology"
              }
            }
          }
        ]
      },
      {
        "id": "mock-day-23-p3",
        "title": "Theories of planet formation questioned",
        "partNumber": 3,
        "questionRangeLabel": "27–40",
        "questionIds": [
          27,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          38,
          39,
          40
        ],
        "sections": [
          {
            "id": "mock-day-23-p3-s1",
            "type": "matching-list",
            "title": "Questions 27–32",
            "instruction": "Questions 27–32<br/>Reading Passage 3 has nine paragraphs, <strong>A–I</strong>.<br/>Which paragraph contains the following information?<br/><em>Write the correct letter, <strong>A–I</strong>, in boxes 27–32.</em><br/><strong>NB</strong> You may use any letter more than once.",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H",
              "I"
            ],
            "gridItems": [
              {
                "id": 27,
                "statement": "the significance of recent discoveries of a large number of massive planets",
                "answer": "F"
              },
              {
                "id": 28,
                "statement": "an explanation of the difference between the theories of planet creation",
                "answer": "B"
              },
              {
                "id": 29,
                "statement": "the difficulties of proving that the more recent theory of planet creation is correct",
                "answer": "H"
              },
              {
                "id": 30,
                "statement": "reasons why Mayer claims he was able to develop his theory",
                "answer": "I"
              },
              {
                "id": 31,
                "statement": "a detailed explanation of the long-held theory of planet creation",
                "answer": "A"
              },
              {
                "id": 32,
                "statement": "description of the destructive effect of heat in space",
                "answer": "D"
              }
            ]
          },
          {
            "id": "mock-day-23-p3-s2",
            "type": "matching-list",
            "title": "Questions 33–37",
            "instruction": "Questions 33–37<br/>Complete each sentence with the correct ending, <strong>A–G</strong>, below.<br/><em>Write the correct letter, <strong>A–G</strong>, in boxes 33–37.</em>",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G"
            ],
            "legendTitle": "Sentence Endings",
            "gridItems": [
              {
                "id": 33,
                "statement": "Traditionally, astronomers have believed that",
                "answer": "B"
              },
              {
                "id": 34,
                "statement": "Lucio Mayer physically observed that",
                "answer": "F"
              },
              {
                "id": 35,
                "statement": "Thomas Quinn believes that",
                "answer": "C"
              },
              {
                "id": 36,
                "statement": "Gerard Kuiper was the first to suggest that",
                "answer": "D"
              },
              {
                "id": 37,
                "statement": "Alan P Boss discovered that",
                "answer": "E"
              }
            ],
            "legend": [
              {
                "key": "A",
                "label": "gaseous planets form before smaller rocky planets."
              },
              {
                "key": "B",
                "label": "large planets take millions of years to form."
              },
              {
                "key": "C",
                "label": "large planets must form fast or not at all."
              },
              {
                "key": "D",
                "label": "large planets had the potential to develop relatively fast."
              },
              {
                "key": "E",
                "label": "gravity could cause planet-sized pieces to break off quickly."
              },
              {
                "key": "F",
                "label": "hot clumps of gas, dust and ice were destroyed relatively quickly."
              },
              {
                "key": "G",
                "label": "computer studies of planets are too mathematically complex."
              }
            ]
          },
          {
            "id": "mock-day-23-p3-s3",
            "type": "wordbank",
            "title": "Questions 38–40",
            "instruction": "Questions 38–40<br/>Complete the summary using the list of words <strong>A–F</strong>, below.<br/><em>Write the correct letter, A–F, in boxes 38–40.</em>",
            "boxTitle": "The core-accretion model",
            "segments": [
              {
                "text": "A hard centre becomes larger and this produces enough gravity to draw gas from the"
              },
              {
                "qId": 38
              },
              {
                "text": "around it. The gravitational-instability model Stars can break up the outer gaseous parts which surround objects in the sky because the attraction of the"
              },
              {
                "qId": 39
              },
              {
                "text": "from stars is very powerful. Heat caused by"
              },
              {
                "qId": 40
              },
              {
                "text": "can also destroy the material surrounding the objects in a relatively short time. Planet-sized segments may split away from the main body following several orbits of the parent star."
              }
            ],
            "blankAnswers": {
              "38": {
                "answer": "F",
                "displayAnswer": "F"
              },
              "39": {
                "answer": "A",
                "displayAnswer": "A"
              },
              "40": {
                "answer": "D",
                "displayAnswer": "D"
              }
            },
            "bankTitle": "Word List",
            "wordBank": [
              {
                "letter": "A",
                "word": "gravitational pull"
              },
              {
                "letter": "B",
                "word": "ice"
              },
              {
                "letter": "C",
                "word": "solid core"
              },
              {
                "letter": "D",
                "word": "ultraviolet light"
              },
              {
                "letter": "E",
                "word": "Milky Way"
              },
              {
                "letter": "F",
                "word": "disk"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "mock-day-24",
    "dayNumber": 24,
    "title": "Full Mock Test 4 (Day 24)",
    "sourceLabel": "Day 24",
    "durationMins": 60,
    "passages": [
      {
        "id": "mock-day-24-p1",
        "title": "New perspectives on food production",
        "subtitle": "Solving the food problem requires scientific progress, but also an understanding of social context and cultures",
        "partNumber": 1,
        "questionRangeLabel": "1–13",
        "questionIds": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "sections": [
          {
            "id": "mock-day-24-p1-s1",
            "type": "notes",
            "title": "Questions 1–8",
            "instruction": "Questions 1–8<br/>Complete the notes below.<br/>Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.<br/>Write your answers in boxes 1–8 on your answer sheet.",
            "wordLimit": 1,
            "notesTitle": "The problem of world hunger",
            "noteLines": [
              {
                "isHeading": true,
                "prefix": "CAUSE"
              },
              {
                "indent": false,
                "subIndent": false,
                "prefix": "Some scientists see world hunger as due to a general",
                "qId": 1,
                "suffix": "of food."
              },
              {
                "indent": false,
                "subIndent": false,
                "prefix": "But it may be because:"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "hungry people cannot",
                "qId": 2
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "food is not available because it has been",
                "qId": 3
              },
              {
                "isHeading": true,
                "prefix": "SOLUTION"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "provide support for subsistence farmers in growing and",
                "qId": 4,
                "suffix": "their food"
              },
              {
                "isHeading": true,
                "prefix": "ADDITIONAL RECOMMENDATIONS"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "don't use",
                "qId": 5
              },
              {
                "indent": true,
                "subIndent": false,
                "prefix": "to increase food production,<br/>e.g.",
                "qId": 6,
                "suffix": "varieties of maize are better for poor farmers as the seed can be replanted"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "don't provide opportunities for farmers to have",
                "qId": 7,
                "suffix": "– too risky"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "don't do research into intensifying commercial farming"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "do improve techniques and",
                "qId": 8,
                "suffix": "available to subsistence farmers"
              }
            ],
            "blankAnswers": {
              "1": {
                "answer": "scarcity",
                "displayAnswer": "scarcity"
              },
              "2": {
                "answer": "afford",
                "displayAnswer": "afford"
              },
              "3": {
                "answer": "exported",
                "displayAnswer": "exported"
              },
              "4": {
                "answer": "storing",
                "displayAnswer": "storing"
              },
              "5": {
                "answer": "technology",
                "displayAnswer": "technology"
              },
              "6": {
                "answer": "genetically-engineered",
                "displayAnswer": "genetically-engineered"
              },
              "7": {
                "answer": "credit",
                "displayAnswer": "credit"
              },
              "8": {
                "answer": "tools",
                "displayAnswer": "tools"
              }
            }
          },
          {
            "id": "mock-day-24-p1-s2",
            "type": "tfng",
            "title": "Questions 9–13",
            "instruction": "Questions 9–13<br/>Do the following statements agree with the information given in Reading Passage 1?<br/>In boxes 9–13 on your answer sheet, write:<br/><strong>TRUE</strong>   if the statement agrees with the information<br/><strong>FALSE</strong>   if the statement contradicts the information<br/><strong>NOT GIVEN</strong>   if there is no information on this",
            "tfItems": [
              {
                "id": 9,
                "statement": "Importing sugar to the UK from other parts of Europe is less environmentally harmful than importing sugar from Africa.",
                "answer": "FALSE"
              },
              {
                "id": 10,
                "statement": "The way in which some foods are cooked may affect their impact on the environment.",
                "answer": "TRUE"
              },
              {
                "id": 11,
                "statement": "The best way to reduce harm to the environment is to oblige farmers to use more environmentally friendly farming methods.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 12,
                "statement": "Imports of food to the UK from African countries such as Kenya have fallen recently.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 13,
                "statement": "Growing fruit and vegetables is better for the environment than raising animals for food.",
                "answer": "NOT GIVEN"
              }
            ]
          }
        ]
      },
      {
        "id": "mock-day-24-p2",
        "title": "Egypt's ancient boat-builders",
        "subtitle": "Archaeological discoveries on Egypt's Red Sea coast indicate that the region's ancient inhabitants were a skilled seafaring people",
        "partNumber": 2,
        "questionRangeLabel": "14–26",
        "questionIds": [
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26
        ],
        "sections": [
          {
            "id": "mock-day-24-p2-s1",
            "type": "matching-list",
            "title": "Questions 14–17",
            "instruction": "Questions 14–17<br/>Reading Passage 2 has six paragraphs, <strong>A–F</strong>.<br/>Which paragraph contains the following information?<br/>Write the correct letter, <strong>A–F</strong> in boxes 14–17 on your answer sheet.<br/><em><strong>NB</strong> You may use any letter more than once.</em>",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F"
            ],
            "gridItems": [
              {
                "id": 14,
                "statement": "possible reasons why the site of Mersa Gawasis was abandoned",
                "answer": "F"
              },
              {
                "id": 15,
                "statement": "mention of a lack of agreement about an archaeological discovery",
                "answer": "A"
              },
              {
                "id": 16,
                "statement": "reference to a study which involved copying ancient Egyptian boat-building techniques",
                "answer": "E"
              },
              {
                "id": 17,
                "statement": "a reason why the ancient Egyptians needed to import goods by sea",
                "answer": "F"
              }
            ]
          },
          {
            "id": "mock-day-24-p2-s2",
            "type": "sentence",
            "title": "Questions 18–21",
            "instruction": "Questions 18–21<br/>Complete the sentences below.<br/>Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.<br/>Write your answers in boxes 18–21 on your answer sheet.",
            "wordLimit": 1,
            "textItems": [
              {
                "id": 18,
                "before": "Illustrations of merchant ships sailing from Punt were found on wall carvings in an ancient",
                "after": "in Egypt.",
                "answer": "temple",
                "displayAnswer": "temple"
              },
              {
                "id": 19,
                "before": "Bard and Fattovich hoped to find evidence of a",
                "after": "in the area of Mersa Gawasis.",
                "answer": "harbour",
                "displayAnswer": "harbour"
              },
              {
                "id": 20,
                "before": "When Bard first discovered a cave at Mersa Gawasis, the shape of its",
                "after": "indicated that it was man-made.",
                "answer": "entrance",
                "displayAnswer": "entrance"
              },
              {
                "id": 21,
                "before": "Bard and Fattovich discovered a considerable number of objects that had",
                "after": "made by small sea creatures.",
                "answer": "holes",
                "displayAnswer": "holes"
              }
            ]
          },
          {
            "id": "mock-day-24-p2-s3",
            "type": "matching-list",
            "title": "Questions 22–26",
            "instruction": "Questions 22–26<br/>Look at the following statements (Questions 22–26) and the list of archaeologists below.<br/>Match each statement with the correct archaeologist <strong>A, B, C</strong> or <strong>D</strong>.<br/>Write the correct letter, <strong>A, B, C</strong> or <strong>D</strong>, in boxes 22–26 on your answer sheet.<br/><em><strong>NB</strong> You may use any letter more than once.</em>",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D"
            ],
            "legendTitle": "List of archaeologists",
            "gridItems": [
              {
                "id": 22,
                "statement": "Ancient Egyptian sea voyages were probably relatively infrequent.",
                "answer": "C"
              },
              {
                "id": 23,
                "statement": "It is now certain that the ancient Egyptians sailed to Punt.",
                "answer": "B"
              },
              {
                "id": 24,
                "statement": "During a certain period, Egyptians were forced to use sea rather than overland trade routes.",
                "answer": "C"
              },
              {
                "id": 25,
                "statement": "It has been suggested that Punt never existed.",
                "answer": "A"
              },
              {
                "id": 26,
                "statement": "The construction of ancient Egyptian ships was unlike any other.",
                "answer": "D"
              }
            ],
            "legend": [
              {
                "key": "A",
                "label": "John Baines"
              },
              {
                "key": "B",
                "label": "Kathryn Bard"
              },
              {
                "key": "C",
                "label": "Rodolfo Fattovich"
              },
              {
                "key": "D",
                "label": "Cheryl Ward"
              }
            ]
          }
        ]
      },
      {
        "id": "mock-day-24-p3",
        "title": "The communication of science",
        "partNumber": 3,
        "questionRangeLabel": "27–40",
        "questionIds": [
          27,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          38,
          39,
          40
        ],
        "sections": [
          {
            "id": "mock-day-24-p3-s1",
            "type": "mcq",
            "title": "Questions 27–30",
            "instruction": "Questions 27–30<br/>Choose the correct letter, <strong>A, B, C</strong> or <strong>D</strong>.<br/>Write the correct letter in boxes 27–30 on your answer sheet.",
            "mcqItems": [
              {
                "id": 27,
                "prompt": "Why does the writer say we particularly need to pay attention to the communication of science?",
                "options": [
                  {
                    "letter": "A",
                    "text": "Scientific developments are affecting everyone more and more."
                  },
                  {
                    "letter": "B",
                    "text": "There is too little discussion of scientific research nowadays."
                  },
                  {
                    "letter": "C",
                    "text": "There are now so many scientific research projects."
                  },
                  {
                    "letter": "D",
                    "text": "Scientists need wider public support."
                  }
                ],
                "answer": "A"
              },
              {
                "id": 28,
                "prompt": "In the second paragraph, the writer says it may be difficult to choose the appropriate terminology to describe scientific developments because",
                "options": [
                  {
                    "letter": "A",
                    "text": "research findings can be interpreted very differently."
                  },
                  {
                    "letter": "B",
                    "text": "the nature of modern science is inherently complicated."
                  },
                  {
                    "letter": "C",
                    "text": "scientists are the only people who can understand their research."
                  },
                  {
                    "letter": "D",
                    "text": "the public is so critical of the findings of scientists."
                  }
                ],
                "answer": "B"
              },
              {
                "id": 29,
                "prompt": "The writer refers to the term <em>relativity</em> as an example of",
                "options": [
                  {
                    "letter": "A",
                    "text": "Einstein's deliberate deception of the public."
                  },
                  {
                    "letter": "B",
                    "text": "a scientific word used to describe a physical phenomenon."
                  },
                  {
                    "letter": "C",
                    "text": "the use of a generally used word to describe a scientific concept."
                  },
                  {
                    "letter": "D",
                    "text": "the absolute nature of scientific theories."
                  }
                ],
                "answer": "C"
              },
              {
                "id": 30,
                "prompt": "What example does the writer cite as a successful scientific explanation of a complicated issue?",
                "options": [
                  {
                    "letter": "A",
                    "text": "the results of diet studies"
                  },
                  {
                    "letter": "B",
                    "text": "the developments in cancer research"
                  },
                  {
                    "letter": "C",
                    "text": "the explanation of the theory of relativity"
                  },
                  {
                    "letter": "D",
                    "text": "the destruction of the ozone layer"
                  }
                ],
                "answer": "D"
              }
            ]
          },
          {
            "id": "mock-day-24-p3-s2",
            "type": "ynng",
            "title": "Questions 31–34",
            "instruction": "Questions 31–34<br/>Do the following statements agree with the <em>views of the writer</em> in Reading Passage 3?<br/>In boxes 31–34 on your answer sheet, write:<br/><strong>YES</strong>   if the statement agrees with the views of the writer<br/><strong>NO</strong>   if the statement contradicts the views of the writer<br/><strong>NOT GIVEN</strong>   if it is impossible to say what the writer thinks about this",
            "tfItems": [
              {
                "id": 31,
                "statement": "Reporting of different viewpoints on global warming tends to lead to a fuller appreciation of the issues.",
                "answer": "NO"
              },
              {
                "id": 32,
                "statement": "The media's attempt to present both sides of the global warming issue went on for too long.",
                "answer": "YES"
              },
              {
                "id": 33,
                "statement": "Explaining the mathematical significance of experimental results would confuse the public.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 34,
                "statement": "In the Harvard debate, it would have been better to pay more attention to the discoveries made by male and female scientists.",
                "answer": "NOT GIVEN"
              }
            ]
          },
          {
            "id": "mock-day-24-p3-s3",
            "type": "wordbank",
            "title": "Questions 35–40",
            "instruction": "Questions 35–40<br/>Complete the summary using the list of words, <strong>A–J</strong> below.<br/>Write the correct letter, <strong>A–J</strong> in boxes 35–40 on your answer sheet.",
            "boxTitle": "",
            "segments": [
              {
                "text": "Several possible changes could reduce"
              },
              {
                "qId": 35
              },
              {
                "text": "in the reporting of science. The public needs to recognise that scientific evidence does not need to be"
              },
              {
                "qId": 36
              },
              {
                "text": "by people to be valid. The way theoretical research is judged may be different from the way research with practical"
              },
              {
                "qId": 37
              },
              {
                "text": "is. Scientists should be more"
              },
              {
                "qId": 38
              },
              {
                "text": "about the mathematical significance of their findings and the public should learn to be more comfortable with numerical"
              },
              {
                "qId": 39
              },
              {
                "text": ". Most importantly, scientists, journalists and the public must accept that science and science reporting is necessarily"
              },
              {
                "qId": 40
              },
              {
                "text": "."
              }
            ],
            "blankAnswers": {
              "35": {
                "answer": "F",
                "displayAnswer": "F"
              },
              "36": {
                "answer": "B",
                "displayAnswer": "B"
              },
              "37": {
                "answer": "I",
                "displayAnswer": "I"
              },
              "38": {
                "answer": "G",
                "displayAnswer": "G"
              },
              "39": {
                "answer": "C",
                "displayAnswer": "C"
              },
              "40": {
                "answer": "A",
                "displayAnswer": "A"
              }
            },
            "bankTitle": "Word List",
            "wordBank": [
              {
                "letter": "A",
                "word": "complicated"
              },
              {
                "letter": "B",
                "word": "observable"
              },
              {
                "letter": "C",
                "word": "data"
              },
              {
                "letter": "D",
                "word": "proposals"
              },
              {
                "letter": "E",
                "word": "immediate"
              },
              {
                "letter": "F",
                "word": "misunderstandings"
              },
              {
                "letter": "G",
                "word": "open"
              },
              {
                "letter": "H",
                "word": "distorted"
              },
              {
                "letter": "I",
                "word": "implications"
              },
              {
                "letter": "J",
                "word": "miscalculations"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "mock-day-25",
    "dayNumber": 25,
    "title": "Full Mock Test 5 (Day 25)",
    "sourceLabel": "Day 25 (V5T6)",
    "durationMins": 60,
    "passages": [
      {
        "id": "mock-day-25-p1",
        "title": "Starting school later has positive effects on teens",
        "subtitle": "A growing body of evidence demonstrates that students benefit from more sleep. — When school districts push back the start of the school day, good things happen.",
        "partNumber": 1,
        "questionRangeLabel": "1–13",
        "questionIds": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "sections": [
          {
            "id": "mock-day-25-p1-s1",
            "type": "tfng",
            "title": "Questions 1–5",
            "instruction": "Questions 1–5<br/>Do the following statements agree with the information given in Reading Passage 1?<br/>In boxes 1–5 on your answer sheet, write:<br/><strong>TRUE</strong> if the statement agrees with the information<br/><strong>FALSE</strong> if the statement contradicts the information<br/><strong>NOT GIVEN</strong> if there is no information on this",
            "tfItems": [
              {
                "id": 1,
                "statement": "Sleep deprivation among children in the US is a result of current school starting times.",
                "answer": "TRUE"
              },
              {
                "id": 2,
                "statement": "Research indicates that most overweight children need more sleep.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 3,
                "statement": "Concerns about re-arranging bus timetables make some people oppose later school start times.",
                "answer": "TRUE"
              },
              {
                "id": 4,
                "statement": "The two school districts in the Minnesota experiment had similar groups of students.",
                "answer": "FALSE"
              },
              {
                "id": 5,
                "statement": "Parents and children in the two Minnesota school districts which were studied got along better than before.",
                "answer": "TRUE"
              }
            ]
          },
          {
            "id": "mock-day-25-p1-s2",
            "type": "notes",
            "title": "Questions 6–13",
            "instruction": "Questions 6–13<br/>Complete the notes below.<br/>Choose <strong>ONE WORD AND/OR A NUMBER</strong> from the passage for each answer.",
            "wordLimit": 1,
            "notesTitle": "The melatonin shift",
            "noteLines": [
              {
                "isHeading": true,
                "prefix": "Biological changes"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "Melatonin is released two hours later than before when teens start reaching",
                "qId": 6,
                "suffix": "…"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "Melatonin causes",
                "qId": 7,
                "suffix": "…"
              },
              {
                "isHeading": true,
                "prefix": "Sleep and awake times"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "Big drop in",
                "qId": 8,
                "suffix": "… occurs later in the night"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "• 5am–7am for teens"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "• 3am–5am for adults"
              },
              {
                "isHeading": true,
                "prefix": "Sleep loss"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "• leads to a weakened immune system"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "hormones that are released increase",
                "qId": 9,
                "suffix": "…, causing risk of obesity"
              },
              {
                "isHeading": true,
                "prefix": "Caffeine"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "teens in the Massachusetts study usually get caffeine by drinking",
                "qId": 10,
                "suffix": "…"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "effects can last for a maximum of",
                "qId": 11,
                "suffix": "…"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "makes sleep",
                "qId": 12,
                "suffix": "… worse"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "no information on its impact on how the young people's",
                "qId": 13,
                "suffix": "… mature"
              }
            ],
            "blankAnswers": {
              "6": {
                "answer": "puberty",
                "displayAnswer": "puberty"
              },
              "7": {
                "answer": "sleepiness",
                "displayAnswer": "sleepiness"
              },
              "8": {
                "answer": "alertness",
                "displayAnswer": "alertness"
              },
              "9": {
                "answer": "hunger",
                "displayAnswer": "hunger"
              },
              "10": {
                "answer": "soda",
                "displayAnswer": "soda"
              },
              "11": {
                "answer": "five hours",
                "displayAnswer": "five hours"
              },
              "12": {
                "answer": "quality",
                "displayAnswer": "quality"
              },
              "13": {
                "answer": "brains",
                "displayAnswer": "brains"
              }
            }
          }
        ]
      },
      {
        "id": "mock-day-25-p2",
        "title": "Born to trade",
        "subtitle": "Long before our ancestors had any trappings of civilisation, they had a taste for material goods. — Kate Douglas discovers where this ancient obsession has led us.",
        "partNumber": 2,
        "questionRangeLabel": "14–26",
        "questionIds": [
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26
        ],
        "sections": [
          {
            "id": "mock-day-25-p2-s1",
            "type": "matching-headings",
            "title": "Questions 14–18",
            "instruction": "Questions 14–18<br/>Reading Passage 2 has five sections, <strong>A–E</strong>.<br/>Choose the correct heading for each section from the list of headings below.<br/>Write the correct letter, <strong>i–vii</strong>, in boxes 14–18 on your answer sheet.",
            "headings": [
              {
                "id": "i",
                "text": "The desire to make expensive jewellery"
              },
              {
                "id": "ii",
                "text": "The clues that indicate ancient items were decorative"
              },
              {
                "id": "iii",
                "text": "Querying the changes in the value of traded items"
              },
              {
                "id": "iv",
                "text": "A natural human talent"
              },
              {
                "id": "v",
                "text": "How status can be gained from ownership of goods"
              },
              {
                "id": "vi",
                "text": "Recent finds alter theories about when consumerism started"
              },
              {
                "id": "vii",
                "text": "Changes in research methods"
              }
            ],
            "headingSlots": [
              {
                "letter": "A",
                "qNum": 14,
                "answer": "iv"
              },
              {
                "letter": "B",
                "qNum": 15,
                "answer": "iii"
              },
              {
                "letter": "C",
                "qNum": 16,
                "answer": "vi"
              },
              {
                "letter": "D",
                "qNum": 17,
                "answer": "ii"
              },
              {
                "letter": "E",
                "qNum": 18,
                "answer": "v"
              }
            ]
          },
          {
            "id": "mock-day-25-p2-s2",
            "type": "mcq",
            "title": "Questions 19–21",
            "instruction": "Questions 19–21<br/>Choose the correct letter, <strong>A, B, C</strong> or <strong>D</strong>.<br/>Write the correct letter in boxes 19–21 on your answer sheet.",
            "mcqItems": [
              {
                "id": 19,
                "prompt": "In section A, \"reciprocity\" refers to our ancestors' ability to",
                "options": [
                  {
                    "letter": "A",
                    "text": "keep written records of different goods traded"
                  },
                  {
                    "letter": "B",
                    "text": "monitor the balance between goods given and received"
                  },
                  {
                    "letter": "C",
                    "text": "produce more materials for trading purposes"
                  },
                  {
                    "letter": "D",
                    "text": "make money from trading goods and services"
                  }
                ],
                "answer": "B"
              },
              {
                "id": 20,
                "prompt": "What is said about the ochre found around Blombos?",
                "options": [
                  {
                    "letter": "A",
                    "text": "It is of a type only found in this particular area."
                  },
                  {
                    "letter": "B",
                    "text": "It has all been dyed to give the same shade of red."
                  },
                  {
                    "letter": "C",
                    "text": "It has been perfectly preserved despite its age."
                  },
                  {
                    "letter": "D",
                    "text": "It appears it was selected for its colour."
                  }
                ],
                "answer": "D"
              },
              {
                "id": 21,
                "prompt": "What made the researchers realise the purpose of the beads found at the Blombos caves?",
                "options": [
                  {
                    "letter": "A",
                    "text": "They are a great variety of shapes and sizes."
                  },
                  {
                    "letter": "B",
                    "text": "They were found in large numbers all grouped around each other."
                  },
                  {
                    "letter": "C",
                    "text": "They have patterns in many different colours."
                  },
                  {
                    "letter": "D",
                    "text": "They have holes and markings suggesting they were joined together."
                  }
                ],
                "answer": "D"
              }
            ]
          },
          {
            "id": "mock-day-25-p2-s3",
            "type": "wordbank",
            "title": "Questions 22–26",
            "instruction": "Questions 22–26<br/>Complete the summary below.<br/>Choose the correct letter from the box and write it in boxes 22–26 on your answer sheet.",
            "boxTitle": "Why certain objects are valued?",
            "bankTitle": "Word Box",
            "wordBank": [
              {
                "letter": "A",
                "word": "competitiveness"
              },
              {
                "letter": "F",
                "word": "respect"
              },
              {
                "letter": "H",
                "word": "ancestors"
              },
              {
                "letter": "I",
                "word": "species"
              },
              {
                "letter": "J",
                "word": "city"
              }
            ],
            "segments": [
              {
                "text": "Some researchers argue that we may use ownership of desirable goods to demonstrate our strength and fitness as other"
              },
              {
                "qId": 22
              },
              {
                "text": "uses their attractive physical features. Showing off one's superiority is not a new phenomenon and even in ancient times successful people would have gained"
              },
              {
                "qId": 23
              },
              {
                "text": "from this. A desire for status could have led to an increase in the worth of prestige goods and to"
              },
              {
                "qId": 24
              },
              {
                "text": "among people wishing to achieve this status.<br/><br/> It is thought that our natural desire to trade provided a basis for organised farming and"
              },
              {
                "qId": 25
              },
              {
                "text": "development and finally resulted in the complex societies which can be seen today. Whilst we do not value things such as beads nowadays, other items hold the same appeal for us and bring the same status as owing beads did for our"
              },
              {
                "qId": 26
              },
              {
                "text": "."
              }
            ],
            "blankAnswers": {
              "22": {
                "answer": "I",
                "displayAnswer": "I"
              },
              "23": {
                "answer": "F",
                "displayAnswer": "F"
              },
              "24": {
                "answer": "A",
                "displayAnswer": "A"
              },
              "25": {
                "answer": "J",
                "displayAnswer": "J"
              },
              "26": {
                "answer": "H",
                "displayAnswer": "H"
              }
            }
          }
        ]
      },
      {
        "id": "mock-day-25-p3",
        "title": "New Zealand home textile crafts of the 1930s to 1950s",
        "subtitle": "Objects made by previous generations of women should be valued more highly",
        "partNumber": 3,
        "questionRangeLabel": "27–40",
        "questionIds": [
          27,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          38,
          39,
          40
        ],
        "sections": [
          {
            "id": "mock-day-25-p3-s1",
            "type": "mcq",
            "title": "Questions 27–32",
            "instruction": "Questions 27–32<br/>Choose the correct letter, <strong>A, B, C</strong> or <strong>D</strong>.<br/>Write the correct letter in boxes 27–32 on your answer sheet.",
            "mcqItems": [
              {
                "id": 27,
                "prompt": "What does the writer say about domestic crafts in the first paragraph?",
                "options": [
                  {
                    "letter": "A",
                    "text": "They can be sold for high prices today."
                  },
                  {
                    "letter": "B",
                    "text": "They were used to tell stories in the past."
                  },
                  {
                    "letter": "C",
                    "text": "They are sources of information about society."
                  },
                  {
                    "letter": "D",
                    "text": "They have been well documented by historians."
                  }
                ],
                "answer": "C"
              },
              {
                "id": 28,
                "prompt": "What is the writer's main point in the second paragraph?",
                "options": [
                  {
                    "letter": "A",
                    "text": "Women sewed to make money."
                  },
                  {
                    "letter": "B",
                    "text": "Women used to have larger families."
                  },
                  {
                    "letter": "C",
                    "text": "Sewing was enjoyed as a social activity."
                  },
                  {
                    "letter": "D",
                    "text": "Sewing could be a means of self-expression."
                  }
                ],
                "answer": "D"
              },
              {
                "id": 29,
                "prompt": "According to the writer, domestic crafts are not frequently collected because",
                "options": [
                  {
                    "letter": "A",
                    "text": "they are difficult to see."
                  },
                  {
                    "letter": "B",
                    "text": "they are easily damaged."
                  },
                  {
                    "letter": "C",
                    "text": "they provide little enjoyment."
                  },
                  {
                    "letter": "D",
                    "text": "they have no practical use today."
                  }
                ],
                "answer": "B"
              },
              {
                "id": 30,
                "prompt": "What point does the writer make about signatures on textiles?",
                "options": [
                  {
                    "letter": "A",
                    "text": "Many women at that time could not sign their names."
                  },
                  {
                    "letter": "B",
                    "text": "The signatures have faded over time and cannot be seen."
                  },
                  {
                    "letter": "C",
                    "text": "The style of stitching served as an alternative to a signature."
                  },
                  {
                    "letter": "D",
                    "text": "They were unnecessary since everyone would know the maker."
                  }
                ],
                "answer": "D"
              },
              {
                "id": 31,
                "prompt": "What is the writer doing in the fourth paragraph?",
                "options": [
                  {
                    "letter": "A",
                    "text": "Suggesting that needlework is not a true art form."
                  },
                  {
                    "letter": "B",
                    "text": "Challenging the usual distinction between 'arts' and crafts."
                  },
                  {
                    "letter": "C",
                    "text": "Arguing that functional objects were seldom made in the home."
                  },
                  {
                    "letter": "D",
                    "text": "Criticising the attitude of women today towards domestic crafts."
                  }
                ],
                "answer": "A"
              },
              {
                "id": 32,
                "prompt": "Why does the writer compare textile collecting to archaeology?",
                "options": [
                  {
                    "letter": "A",
                    "text": "They both require hard work."
                  },
                  {
                    "letter": "B",
                    "text": "They involve similar processes."
                  },
                  {
                    "letter": "C",
                    "text": "They can both be done on a low budget."
                  },
                  {
                    "letter": "D",
                    "text": "They are both undervalued in society today."
                  }
                ],
                "answer": "B"
              }
            ]
          },
          {
            "id": "mock-day-25-p3-s2",
            "type": "wordbank",
            "title": "Questions 33–36",
            "instruction": "Questions 33–36<br/>Complete the summary below using the list of words, <strong>A–G</strong> below.<br/>Write the correct letter, <strong>A–G</strong>, in boxes 33–36 on your answer sheet.",
            "boxTitle": "",
            "bankTitle": "Needlework in the first half of the twentieth century",
            "wordBank": [
              {
                "letter": "A",
                "word": "skilful"
              },
              {
                "letter": "B",
                "word": "creative"
              },
              {
                "letter": "C",
                "word": "wealthy"
              },
              {
                "letter": "D",
                "word": "practical"
              },
              {
                "letter": "E",
                "word": "imperfect"
              },
              {
                "letter": "F",
                "word": "industrious"
              },
              {
                "letter": "G",
                "word": "detailed"
              }
            ],
            "segments": [
              {
                "text": "Women's magazines in this period mainly influenced domestic crafts because of their aspirational character as they focused on the"
              },
              {
                "qId": 33
              },
              {
                "text": "element of society. At the same time, more"
              },
              {
                "qId": 34
              },
              {
                "text": "assistance came in the form of printed patterns. The resulting aprons, and so on, can be contrasted with work that demonstrates the"
              },
              {
                "qId": 35
              },
              {
                "text": "side of the maker — of the two traditions, work that is less structured in nature is of greater interest to collectors. Most interestingly, the writer points out that many appreciate work that is"
              },
              {
                "qId": 36
              },
              {
                "text": "and it is this characteristic that is believed to distinguish needlework from other arts."
              }
            ],
            "blankAnswers": {
              "33": {
                "answer": "C",
                "displayAnswer": "C"
              },
              "34": {
                "answer": "D",
                "displayAnswer": "D"
              },
              "35": {
                "answer": "B",
                "displayAnswer": "B"
              },
              "36": {
                "answer": "E",
                "displayAnswer": "E"
              }
            }
          },
          {
            "id": "mock-day-25-p3-s3",
            "type": "ynng",
            "title": "Questions 37–40",
            "instruction": "Questions 37–40<br/>Do the following statements agree with the views of the writer in Reading Passage 3?<br/>In boxes 37–40 on your answer sheet, write:<br/><strong>YES</strong> if the statement agrees with the views of the writer<br/><strong>NO</strong> if the statement contradicts the views of the writer<br/><strong>NOT GIVEN</strong> if it is impossible to say what the writer thinks about this",
            "tfItems": [
              {
                "id": 37,
                "statement": "Nostalgia can promote an unreliable image of the past.",
                "answer": "YES"
              },
              {
                "id": 38,
                "statement": "In the 1950s, women chose fabric according to its durability.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 39,
                "statement": "Patchwork quilts are only of interest to the makers' family.",
                "answer": "NO"
              },
              {
                "id": 40,
                "statement": "Needlework was a way for women to escape the reality of their lives.",
                "answer": "YES"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "mock-day-26",
    "dayNumber": 26,
    "title": "Full Mock Test 6 (Day 26)",
    "sourceLabel": "Day 26 (VOL 5 TEST 7)",
    "durationMins": 60,
    "passages": [
      {
        "id": "mock-day-26-p1",
        "title": "Computer games",
        "subtitle": "The early days of the video game business",
        "partNumber": 1,
        "questionRangeLabel": "1–13",
        "questionIds": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "sections": [
          {
            "id": "mock-day-26-p1-s1",
            "type": "notes",
            "title": "Questions 1–6",
            "instruction": "Questions 1–6<br/>Complete the notes below.<br/>Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.",
            "wordLimit": 1,
            "notesTitle": "A history of video games",
            "noteLines": [
              {
                "isHeading": true,
                "prefix": "1960s"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "Spacewar was first played on a computer and special screen."
              },
              {
                "isHeading": true,
                "prefix": "1970s"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "Advances in technology led to cheaper",
                "qId": 1,
                "suffix": "and the possibility of coin-operated video games."
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "The first successful coin-operated video game was",
                "qId": 2
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "qId": 3,
                "suffix": "was bought from its original owners."
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "Space Invaders was successful because of its colourful",
                "qId": 4
              },
              {
                "isHeading": true,
                "prefix": "1980s"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "Pac-Man was the first game to attract",
                "qId": 5
              },
              {
                "isHeading": true,
                "prefix": "1990s"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "At first one company dominated the market."
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "By the end of the decade",
                "qId": 6,
                "suffix": "had become the biggest selling home entertainment product."
              }
            ],
            "blankAnswers": {
              "1": {
                "answer": "adaptation",
                "displayAnswer": "adaptation"
              },
              "2": {
                "answer": "Pong",
                "displayAnswer": "Pong"
              },
              "3": {
                "answer": "Atari",
                "displayAnswer": "Atari"
              },
              "4": {
                "answer": "graphics",
                "displayAnswer": "graphics"
              },
              "5": {
                "answer": "females",
                "displayAnswer": "females"
              },
              "6": {
                "answer": "Playstation",
                "displayAnswer": "Playstation"
              }
            }
          },
          {
            "id": "mock-day-26-p1-s2",
            "type": "tfng",
            "title": "Questions 7–13",
            "instruction": "Questions 7–13<br/>Do the following statements agree with the information given in Reading Passage 1?<br/>In boxes 7–13 on your answer sheet, write:<br/><strong>TRUE</strong> if the statement agrees with the information<br/><strong>FALSE</strong> if the statement contradicts the information<br/><strong>NOT GIVEN</strong> if there is no information on this",
            "tfItems": [
              {
                "id": 7,
                "statement": "Spacewar was unpopular at first.",
                "answer": "FALSE"
              },
              {
                "id": 8,
                "statement": "Bushnell and his team failed to create a coin-operated version of Spacewar.",
                "answer": "TRUE"
              },
              {
                "id": 9,
                "statement": "From the beginning the home video game market has been commercially successful.",
                "answer": "FALSE"
              },
              {
                "id": 10,
                "statement": "Atari was successful for the first time in 1979.",
                "answer": "TRUE"
              },
              {
                "id": 11,
                "statement": "Video arcade game usage continued strongly in the 1980s.",
                "answer": "FALSE"
              },
              {
                "id": 12,
                "statement": "The time taken to produce a video game can be compared to producing a book.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 13,
                "statement": "The qualities needed for a video game to become successful have been researched thoroughly.",
                "answer": "NOT GIVEN"
              }
            ]
          }
        ]
      },
      {
        "id": "mock-day-26-p2",
        "title": "Art and engineering",
        "partNumber": 2,
        "questionRangeLabel": "14–26",
        "questionIds": [
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26
        ],
        "sections": [
          {
            "id": "mock-day-26-p2-s1",
            "type": "matching-list",
            "title": "Questions 14–19",
            "instruction": "Questions 14–19<br/>Reading Passage 2 has seven paragraphs, <strong>A–G</strong>.<br/>Which paragraph contains the following information?<br/>Write the correct letter <strong>A–G</strong> in boxes 14–19 on your answer sheet.<br/><em>NB You may use any letter more than once.</em>",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G"
            ],
            "gridItems": [
              {
                "id": 14,
                "statement": "a time when a transport system became an inspiration for artists",
                "answer": "E"
              },
              {
                "id": 15,
                "statement": "a reference to the current trend of including artists in engineering projects",
                "answer": "G"
              },
              {
                "id": 16,
                "statement": "reasons for the idea that art and engineering are difficult to combine",
                "answer": "A"
              },
              {
                "id": 17,
                "statement": "how the depiction of human labour involved danger to an artist",
                "answer": "B"
              },
              {
                "id": 18,
                "statement": "a reference to an artist who celebrated a number of unfinished structures",
                "answer": "F"
              },
              {
                "id": 19,
                "statement": "a reference to two large engineering works that are symbols of their locations",
                "answer": "A"
              }
            ]
          },
          {
            "id": "mock-day-26-p2-s2",
            "type": "matching-list",
            "title": "Questions 20–22",
            "instruction": "Questions 20–22<br/>Look at the following statements and the list of people below.<br/>Match each statement with the correct person, <strong>A–G</strong>.<br/>Write the correct letter <strong>A–G</strong> in boxes 20–22 on your answer sheet.",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G"
            ],
            "legendTitle": "List of People",
            "gridItems": [
              {
                "id": 20,
                "statement": "His engineering constructions are also regarded as works of art.",
                "answer": "G"
              },
              {
                "id": 21,
                "statement": "He created images of builders constructing an iconic American skyscraper.",
                "answer": "A"
              },
              {
                "id": 22,
                "statement": "He painted a building connected with a significant innovation in transport.",
                "answer": "E"
              }
            ],
            "legend": [
              {
                "key": "A",
                "label": "Lewis Hine"
              },
              {
                "key": "B",
                "label": "Charles Sheeler"
              },
              {
                "key": "C",
                "label": "Abraham Darby"
              },
              {
                "key": "D",
                "label": "Michael Rooker"
              },
              {
                "key": "E",
                "label": "Claude Monet"
              },
              {
                "key": "F",
                "label": "Joseph Pennell"
              },
              {
                "key": "G",
                "label": "Santiago Calatrava"
              }
            ]
          },
          {
            "id": "mock-day-26-p2-s3",
            "type": "summary",
            "title": "Questions 23–26",
            "instruction": "Questions 23–26<br/>Complete the summary below.<br/>Choose <strong>NO MORE THAN TWO WORDS</strong> from the passage for each answer.<br/>Write your answers in boxes 23–26 on your answer sheet.",
            "wordLimit": 2,
            "boxTitle": "The iron bridge",
            "segments": [
              {
                "text": "Before the late 18th century, bridges were traditionally constructed of wood and"
              },
              {
                "qId": 23
              },
              {
                "text": ". Then the engineer"
              },
              {
                "qId": 24
              },
              {
                "text": "manufactured the elements of an innovative bridge across the"
              },
              {
                "qId": 25
              },
              {
                "text": ". This iron bridge was the subject of a number of artworks, including a notable one by"
              },
              {
                "qId": 26
              },
              {
                "text": ". While some may have viewed it as ugly, artists regarded the bridge as a central feature of the landscape."
              }
            ],
            "blankAnswers": {
              "23": {
                "answer": "stone",
                "displayAnswer": "stone"
              },
              "24": {
                "answer": "Abraham Darby",
                "displayAnswer": "Abraham Darby"
              },
              "25": {
                "answer": "River Severn",
                "displayAnswer": "River Severn"
              },
              "26": {
                "answer": "Michael Rooker",
                "displayAnswer": "Michael Rooker"
              }
            }
          }
        ]
      },
      {
        "id": "mock-day-26-p3",
        "title": "Charles Darwin in the office",
        "subtitle": "How evolutionary psychology is changing the way we understand workplace behaviour",
        "partNumber": 3,
        "questionRangeLabel": "27–40",
        "questionIds": [
          27,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          38,
          39,
          40
        ],
        "sections": [
          {
            "id": "mock-day-26-p3-s1",
            "type": "mcq",
            "title": "Questions 27–31",
            "instruction": "Questions 27–31<br/>Choose the correct letter <strong>A, B, C</strong> or <strong>D</strong>.<br/>Write the correct letter in boxes 27–31 on your answer sheet.",
            "mcqItems": [
              {
                "id": 27,
                "prompt": "The writer's purpose in the first paragraph is to",
                "options": [
                  {
                    "letter": "A",
                    "text": "oppose the views of Charles Darwin."
                  },
                  {
                    "letter": "B",
                    "text": "compare experts' opinions of Darwin's theory."
                  },
                  {
                    "letter": "C",
                    "text": "explain the theory of evolutionary psychology."
                  },
                  {
                    "letter": "D",
                    "text": "name experts in the field of evolutionary psychology."
                  }
                ],
                "answer": "C"
              },
              {
                "id": 28,
                "prompt": "In the third paragraph which view about evolutionary psychology matches Nicholson's opinion?",
                "options": [
                  {
                    "letter": "A",
                    "text": "Our characters determine our career choices."
                  },
                  {
                    "letter": "B",
                    "text": "We begin life without any preconceived notions."
                  },
                  {
                    "letter": "C",
                    "text": "Our interests and skills depend on our environment."
                  },
                  {
                    "letter": "D",
                    "text": "We inherit ideas and characteristics from our ancestors."
                  }
                ],
                "answer": "D"
              },
              {
                "id": 29,
                "prompt": "The writer discusses the key element of emotion in order to",
                "options": [
                  {
                    "letter": "A",
                    "text": "criticise primitive survival strategies."
                  },
                  {
                    "letter": "B",
                    "text": "explain attitudes and actions at work."
                  },
                  {
                    "letter": "C",
                    "text": "demonstrate the slowness of evolution."
                  },
                  {
                    "letter": "D",
                    "text": "suggest companies today are poorly structured."
                  }
                ],
                "answer": "B"
              },
              {
                "id": 30,
                "prompt": "Which of the following does Nicholson predict will happen in the business world?",
                "options": [
                  {
                    "letter": "A",
                    "text": "Companies will remain in city centres."
                  },
                  {
                    "letter": "B",
                    "text": "Promotion will no longer motivate people."
                  },
                  {
                    "letter": "C",
                    "text": "Employees will be less independent than now."
                  },
                  {
                    "letter": "D",
                    "text": "Social interaction will remain important to workers."
                  }
                ],
                "answer": "D"
              },
              {
                "id": 31,
                "prompt": "Which of the following is the most suitable title for Reading Passage 3?",
                "options": [
                  {
                    "letter": "A",
                    "text": "How successful companies manage change."
                  },
                  {
                    "letter": "B",
                    "text": "Understanding the origins of workplace behaviour."
                  },
                  {
                    "letter": "C",
                    "text": "Darwin's theories rejected by modern management."
                  },
                  {
                    "letter": "D",
                    "text": "Why post-industrial organisations need to evolve more quickly."
                  }
                ],
                "answer": "B"
              }
            ]
          },
          {
            "id": "mock-day-26-p3-s2",
            "type": "ynng",
            "title": "Questions 32–35",
            "instruction": "Questions 32–35<br/>Do the following statements agree with the views of the writer in Reading Passage 3?<br/>In boxes 32–35 on your answer sheet, write:<br/><strong>YES</strong> if the statement agrees with the views of the writer<br/><strong>NO</strong> if the statement contradicts the views of the writer<br/><strong>NOT GIVEN</strong> if it is impossible to say what the writer thinks about this",
            "tfItems": [
              {
                "id": 32,
                "statement": "Nicholson makes a persuasive argument in his book.",
                "answer": "YES"
              },
              {
                "id": 33,
                "statement": "Tooby and Cosmides believe natural selection through the generations has prepared the human brain for modern office life.",
                "answer": "NO"
              },
              {
                "id": 34,
                "statement": "Our reliance on technology causes emotional problems in the workplace.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 35,
                "statement": "People today are more trusting than they used to be.",
                "answer": "NO"
              }
            ]
          },
          {
            "id": "mock-day-26-p3-s3",
            "type": "wordbank",
            "title": "Questions 36–40",
            "instruction": "Questions 36–40<br/>Complete the summary using the list of words <strong>A–I</strong> below.<br/>Write the correct letter <strong>A–I</strong> in boxes 36–40 on your answer sheet.",
            "boxTitle": "Nicholson's advice to the corporate world",
            "bankTitle": "Word Bank",
            "wordBank": [
              {
                "letter": "A",
                "word": "business leaders"
              },
              {
                "letter": "B",
                "word": "MBA graduates"
              },
              {
                "letter": "C",
                "word": "promotion structures"
              },
              {
                "letter": "D",
                "word": "reward strategy"
              },
              {
                "letter": "E",
                "word": "magic formula"
              },
              {
                "letter": "F",
                "word": "strategic planning"
              },
              {
                "letter": "G",
                "word": "back-to-front thinking"
              },
              {
                "letter": "H",
                "word": "business environments"
              },
              {
                "letter": "I",
                "word": "human nature"
              }
            ],
            "segments": [
              {
                "text": "Nicholson believes that if we know why people act the way they do, we can change"
              },
              {
                "qId": 36
              },
              {
                "text": "so employees will work more efficiently. Nicholson's ideas are unwelcome to"
              },
              {
                "qId": 37
              },
              {
                "text": "but some executives are more open to what evolutionary psychology says. However, these executives still believe that there is a"
              },
              {
                "qId": 38
              },
              {
                "text": "that will make employees act according to the company's practices. According to Nicholson, these senior executives are engaging in"
              },
              {
                "qId": 39
              },
              {
                "text": "and we should not try to change"
              },
              {
                "qId": 40
              },
              {
                "text": "but instead we should change our business structures."
              }
            ],
            "blankAnswers": {
              "36": {
                "answer": "H",
                "displayAnswer": "H"
              },
              "37": {
                "answer": "B",
                "displayAnswer": "B"
              },
              "38": {
                "answer": "E",
                "displayAnswer": "E"
              },
              "39": {
                "answer": "G",
                "displayAnswer": "G"
              },
              "40": {
                "answer": "I",
                "displayAnswer": "I"
              }
            }
          }
        ]
      }
    ]
  },
  {
    "id": "mock-day-27",
    "dayNumber": 27,
    "title": "Full Mock Test 7 (Day 27)",
    "sourceLabel": "Day 27",
    "durationMins": 60,
    "passages": [
      {
        "id": "mock-day-27-p1",
        "title": "The Origin of Paper",
        "partNumber": 1,
        "questionRangeLabel": "1–13",
        "questionIds": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "sections": [
          {
            "id": "mock-day-27-p1-s1",
            "type": "tfng",
            "title": "Questions 1–7",
            "instruction": "Questions 1–7<br/>Do the following statements agree with the information given in Reading Passage 1? In boxes 1–7, write<br/><strong>TRUE</strong>  if the statement agrees with the information<br/><strong>FALSE</strong>  if the statement contradicts the information<br/><strong>NOT GIVEN</strong>  if there is no information on this",
            "tfItems": [
              {
                "id": 1,
                "statement": "In Ancient China, writing was occasionally done on silk.",
                "answer": "TRUE"
              },
              {
                "id": 2,
                "statement": "Coloured paper was invented during the Tang Dynasty.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 3,
                "statement": "Papermakers from Samarkand were captured by the Chinese.",
                "answer": "FALSE"
              },
              {
                "id": 4,
                "statement": "Papermaking as a large-scale industry originated in Iran.",
                "answer": "TRUE"
              },
              {
                "id": 5,
                "statement": "Papermaking skills were brought to Europe via North Africa.",
                "answer": "TRUE"
              },
              {
                "id": 6,
                "statement": "When Gutenberg invented movable type, paper materials were very expensive.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 7,
                "statement": "The end of the trade in rags was brought about by the difficulty of transporting them.",
                "answer": "FALSE"
              }
            ]
          },
          {
            "id": "mock-day-27-p1-s2",
            "type": "table",
            "title": "Questions 8–13",
            "instruction": "Questions 8–13<br/>Complete the table below.<br/>Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.",
            "wordLimit": 1,
            "tableTitle": "The development of paper",
            "tableHeaders": [
              "Place",
              "Date of introduction",
              "Materials used",
              "Method of production"
            ],
            "tableRows": [
              [
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "Egypt"
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "about 2400 BC"
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "a plant called papyrus"
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "qId": 8
                      },
                      {
                        "text": "of the plant were softened in water, woven and pounded"
                      }
                    ]
                  }
                ]
              ],
              [
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "Europe"
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "unknown"
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "parchment made from the skin of animals such as"
                      },
                      {
                        "qId": 9
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "skin was dried and"
                      },
                      {
                        "qId": 10
                      }
                    ]
                  }
                ]
              ],
              [
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "China"
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "105 AD"
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "qId": 11
                      },
                      {
                        "text": "of a mulberry tree and hemp rags"
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "ingredients were mixed with water, pressed and put outside in the sun"
                      }
                    ]
                  }
                ]
              ],
              [
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "qId": 12
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "751 AD"
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "flax and hemp"
                      }
                    ]
                  }
                ],
                [
                  {
                    "bullet": false,
                    "segments": [
                      {
                        "text": "mills made of"
                      },
                      {
                        "qId": 13
                      },
                      {
                        "text": "used were"
                      }
                    ]
                  }
                ]
              ]
            ],
            "blankAnswers": {
              "8": {
                "answer": "Strips",
                "displayAnswer": "Strips"
              },
              "9": {
                "answer": "Sheep",
                "displayAnswer": "Sheep"
              },
              "10": {
                "answer": "Stretched",
                "displayAnswer": "Stretched"
              },
              "11": {
                "answer": "Bark",
                "displayAnswer": "Bark"
              },
              "12": {
                "answer": "Samarkand",
                "displayAnswer": "Samarkand"
              },
              "13": {
                "answer": "stone",
                "displayAnswer": "stone"
              }
            }
          }
        ]
      },
      {
        "id": "mock-day-27-p2",
        "title": "A new look for Talbot Park",
        "subtitle": "Talbot Park, a housing project in Auckland, New Zealand, was once described as a ghetto, troubled by high rates of crime and vandalism. However, it has just been rebuilt at a cost of $48m and the project reflects some new thinking about urban design",
        "partNumber": 2,
        "questionRangeLabel": "14–26",
        "questionIds": [
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26
        ],
        "sections": [
          {
            "id": "mock-day-27-p2-s1",
            "type": "matching-headings",
            "title": "Questions 14–20",
            "instruction": "Questions 14–20<br/>Reading Passage 2 has seven paragraphs, <strong>A–G</strong>.<br/>Choose the correct heading for each paragraph from the list of headings below.<br/>Write the correct number, <strong>i–x</strong>, in boxes 14–20 on your answer sheet.",
            "headings": [
              {
                "id": "i",
                "text": "Some of the problems that developed at Talbot Park"
              },
              {
                "id": "ii",
                "text": "Where the residents lived while the work was being completed"
              },
              {
                "id": "iii",
                "text": "The ethnic makeup of the new Talbot Park"
              },
              {
                "id": "iv",
                "text": "The unexpectedly high standard of the housing"
              },
              {
                "id": "v",
                "text": "Financial hardship in Talbot Park and a neighbouring community"
              },
              {
                "id": "vi",
                "text": "The experiences of one family living at Talbot Park today"
              },
              {
                "id": "vii",
                "text": "How to co-ordinate and assist the people who live at Talbot Park"
              },
              {
                "id": "viii",
                "text": "Raising the money to pay for the makeover"
              },
              {
                "id": "ix",
                "text": "A close community in the original Talbot Park development"
              },
              {
                "id": "x",
                "text": "Details of the style of buildings used in the makeover"
              }
            ],
            "headingSlots": [
              {
                "letter": "A",
                "qNum": 14,
                "answer": "iv"
              },
              {
                "letter": "B",
                "qNum": 15,
                "answer": "ix"
              },
              {
                "letter": "C",
                "qNum": 16,
                "answer": "i"
              },
              {
                "letter": "D",
                "qNum": 17,
                "answer": "x"
              },
              {
                "letter": "E",
                "qNum": 18,
                "answer": "iii"
              },
              {
                "letter": "F",
                "qNum": 19,
                "answer": "v"
              },
              {
                "letter": "G",
                "qNum": 20,
                "answer": "vii"
              }
            ]
          },
          {
            "id": "mock-day-27-p2-s2",
            "type": "matching-list",
            "title": "Questions 21–23",
            "instruction": "Questions 21–23<br/>Look at the following people (Questions 21–23) and the list of ideas below.<br/>Match each person with the correct idea, <strong>A–F</strong>.<br/>Write the correct letter, A–F, in boxes 21–23 on your answer sheet.",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F"
            ],
            "legendTitle": "List of Ideas",
            "gridItems": [
              {
                "id": 21,
                "statement": "James Lundy",
                "answer": "D"
              },
              {
                "id": 22,
                "statement": "Graham Bodman",
                "answer": "A"
              },
              {
                "id": 23,
                "statement": "Stuart Bracey",
                "answer": "C"
              }
            ],
            "legend": [
              {
                "key": "A",
                "label": "Good tenant management involves supervision and regulation."
              },
              {
                "key": "B",
                "label": "State housing must be built at minimum expense to the public."
              },
              {
                "key": "C",
                "label": "Organising social events helps tenants to live close together."
              },
              {
                "key": "D",
                "label": "Mixed-race communities require adaptable and responsive designs."
              },
              {
                "key": "E",
                "label": "Complaints were expected about the high standard of the development."
              },
              {
                "key": "F",
                "label": "Too many rules and regulations will cause resentment from tenants."
              }
            ]
          },
          {
            "id": "mock-day-27-p2-s3",
            "type": "summary",
            "title": "Questions 24–26",
            "instruction": "Questions 24–26<br/>Complete the summary below.<br/>Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.",
            "wordLimit": 1,
            "boxTitle": "The 'mix and match' strategy",
            "segments": [
              {
                "text": "One aspect of the Talbot Park project that some critics are concerned about is that the higher"
              },
              {
                "qId": 24
              },
              {
                "text": "of accommodation would lead to the old social problems returning. To prevent this, a team of various"
              },
              {
                "qId": 25
              },
              {
                "text": "worked on the project to ensure the buildings were not uniform. Further, they created pleasant, functional interiors that could still be built within their"
              },
              {
                "qId": 26
              },
              {
                "text": ". Finally, the absence of walls means Talbot Park is characterised by openness, making it easier to regulate behaviour within the community."
              }
            ],
            "blankAnswers": {
              "24": {
                "answer": "density",
                "displayAnswer": "density"
              },
              "25": {
                "answer": "architects",
                "displayAnswer": "architects"
              },
              "26": {
                "answer": "budget",
                "displayAnswer": "budget"
              }
            }
          }
        ]
      },
      {
        "id": "mock-day-27-p3",
        "title": "The Analysis of Fear",
        "subtitle": "Researchers are investigating the processes in the brain that give rise to fear in animals. The results may lead to new ways to treat human anxiety",
        "partNumber": 3,
        "questionRangeLabel": "27–40",
        "questionIds": [
          27,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          38,
          39,
          40
        ],
        "sections": [
          {
            "id": "mock-day-27-p3-s1",
            "type": "mcq",
            "title": "Questions 27–30",
            "instruction": "Questions 27–30<br/>Choose the correct letter, <strong>A, B, C</strong> or <strong>D</strong>.<br/>Write the correct letter in boxes 27–30 on your answer sheet.",
            "mcqItems": [
              {
                "id": 27,
                "prompt": "In the first paragraph, the writer points out that",
                "options": [
                  {
                    "letter": "A",
                    "text": "fear and stress are different feelings."
                  },
                  {
                    "letter": "B",
                    "text": "most humans develop strategies for dealing with fear."
                  },
                  {
                    "letter": "C",
                    "text": "business situations cause more fear than others."
                  },
                  {
                    "letter": "D",
                    "text": "some people never experience fear."
                  }
                ],
                "answer": "B"
              },
              {
                "id": 28,
                "prompt": "When discussing the use of rhesus monkeys as experimental subjects, the writer notes that",
                "options": [
                  {
                    "letter": "A",
                    "text": "they react more quickly to fear than humans."
                  },
                  {
                    "letter": "B",
                    "text": "they are more influenced by fear than humans."
                  },
                  {
                    "letter": "C",
                    "text": "their mental growth resembles that of humans."
                  },
                  {
                    "letter": "D",
                    "text": "their brains work more slowly than those of humans."
                  }
                ],
                "answer": "C"
              },
              {
                "id": 29,
                "prompt": "Which of the following did Kalin and Shelton outline as the second stage in their research project?",
                "options": [
                  {
                    "letter": "A",
                    "text": "the identification of expressions of anxiety in monkeys"
                  },
                  {
                    "letter": "B",
                    "text": "the identification of situations that arouse stress in monkeys"
                  },
                  {
                    "letter": "C",
                    "text": "an analysis of brain development in monkeys"
                  },
                  {
                    "letter": "D",
                    "text": "the study of reactions to fear in monkeys of different ages"
                  }
                ],
                "answer": "D"
              },
              {
                "id": 30,
                "prompt": "In the fourth paragraph, the writer notes that the three related situations",
                "options": [
                  {
                    "letter": "A",
                    "text": "reflect common experiences for infant humans and monkeys."
                  },
                  {
                    "letter": "B",
                    "text": "highlight the similarities between monkey and human infant care."
                  },
                  {
                    "letter": "C",
                    "text": "were predicted to cause monkeys more distress than human infants."
                  },
                  {
                    "letter": "D",
                    "text": "were graded in terms of their potential effect on young monkeys."
                  }
                ],
                "answer": "A"
              }
            ]
          },
          {
            "id": "mock-day-27-p3-s2",
            "type": "matching-list",
            "title": "Questions 31–35",
            "instruction": "Questions 31–35<br/>Look at the following responses of monkeys (Questions 31–35) and the list of conditions below.<br/>Match each response with the correct condition, <strong>A, B</strong> or <strong>C</strong>.<br/>Write the correct letter, A, B or C, in boxes 31–35.<br/><em>NB You may use any letter more than once.</em>",
            "gridColumns": [
              "A",
              "B",
              "C"
            ],
            "legendTitle": "List of Conditions",
            "gridItems": [
              {
                "id": 31,
                "statement": "aggressive facial expressions",
                "answer": "C"
              },
              {
                "id": 32,
                "statement": "prolonged stillness",
                "answer": "B"
              },
              {
                "id": 33,
                "statement": "a combination of contradictory signals",
                "answer": "C"
              },
              {
                "id": 34,
                "statement": "appeals for maternal protection",
                "answer": "A"
              },
              {
                "id": 35,
                "statement": "the production of soft sounds",
                "answer": "A"
              }
            ],
            "legend": [
              {
                "key": "A",
                "label": "the alone condition"
              },
              {
                "key": "B",
                "label": "the no-eye-contact condition"
              },
              {
                "key": "C",
                "label": "the stare condition"
              }
            ]
          },
          {
            "id": "mock-day-27-p3-s3",
            "type": "summary",
            "title": "Questions 36–40",
            "instruction": "Questions 36–40<br/>Complete the summary below.<br/>Choose <strong>NO MORE THAN THREE WORDS AND/OR A NUMBER</strong> from the passage for each answer.",
            "wordLimit": 3,
            "boxTitle": "",
            "segments": [
              {
                "text": "Once they had identified three types of defensive behaviour, Kalin and Shelton grouped the monkeys according to their"
              },
              {
                "qId": 36
              },
              {
                "text": ", in order to discover precisely when they were able to respond appropriately to different fear-related cues. They videotaped their results and found that monkeys as young as"
              },
              {
                "qId": 37
              },
              {
                "text": "reacted to the cues but in a haphazard fashion. The researchers noted that they seemed to be unaware of the"
              },
              {
                "qId": 38
              },
              {
                "text": "who were around them. Despite demonstrating"
              },
              {
                "qId": 39
              },
              {
                "text": ", the monkeys in the middle groups failed to react in ways corresponding to the experimental situation. The oldest group, however, reacted in the same way as"
              },
              {
                "qId": 40
              },
              {
                "text": "and the researchers concluded that monkeys are capable of selective responding between nine and 12 weeks old."
              }
            ],
            "blankAnswers": {
              "36": {
                "answer": "Age",
                "displayAnswer": "Age"
              },
              "37": {
                "answer": "Two weeks old",
                "displayAnswer": "Two weeks old"
              },
              "38": {
                "answer": "Human beings",
                "displayAnswer": "Human beings"
              },
              "39": {
                "answer": "Good motor control",
                "displayAnswer": "Good motor control"
              },
              "40": {
                "answer": "Mature monkeys",
                "displayAnswer": "Mature monkeys"
              }
            }
          }
        ]
      }
    ]
  },
  {
    "id": "mock-day-28",
    "dayNumber": 28,
    "title": "Full Mock Test 8 (Day 28)",
    "sourceLabel": "Test 9 (Day 28)",
    "durationMins": 60,
    "passages": [
      {
        "id": "mock-day-28-p1",
        "title": "The Blockbuster Phenomenon: A New Museum Trend",
        "subtitle": "Museums in Australia, like other pleasure-giving public organizations, are adapting their activities so that they more closely reflect the marketplace",
        "partNumber": 1,
        "questionRangeLabel": "1–13",
        "questionIds": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "sections": [
          {
            "id": "mock-day-28-p1-s1",
            "type": "matching-list",
            "title": "Questions 1–4",
            "instruction": "Questions 1–4<br/>Reading Passage 1 has eight paragraphs, <strong>A–H</strong>.<br/>Which paragraph contains the following information?<br/><em>Write the correct letter, A–H, in boxes 1–4.</em><br/><strong>NB</strong> You may use any letter more than once.",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H"
            ],
            "gridItems": [
              {
                "id": 1,
                "statement": "The reason why museum directors need to constantly alter and update their exhibits",
                "answer": "C"
              },
              {
                "id": 2,
                "statement": "Mention of the length of time people will queue up to see a blockbuster",
                "answer": "A"
              },
              {
                "id": 3,
                "statement": "Terms that people have used when referring to blockbusters",
                "answer": "D"
              },
              {
                "id": 4,
                "statement": "The various ways that institutions like museums get financial support",
                "answer": "C"
              }
            ]
          },
          {
            "id": "mock-day-28-p1-s2",
            "type": "sentence",
            "title": "Questions 5–8",
            "instruction": "Questions 5–8<br/>Complete the sentences below.<br/>Choose <strong>NO MORE THAN THREE WORDS</strong> from the passage for each answer.",
            "wordLimit": 3,
            "textItems": [
              {
                "id": 5,
                "before": "These days, museum visitors tend to be referred to as",
                "after": ".",
                "answer": "customers",
                "displayAnswer": "customers"
              },
              {
                "id": 6,
                "before": "Museum curators now need",
                "after": "rather than academic qualifications.",
                "answer": "public relations skills",
                "displayAnswer": "public relations skills",
                "alt": [
                  "public relation skills",
                  "public relations skills"
                ]
              },
              {
                "id": 7,
                "before": "The linking of a range of public institutions that entertain the public is known as",
                "after": ".",
                "answer": "museology",
                "displayAnswer": "museology"
              },
              {
                "id": 8,
                "before": "There is discussion about whether museums can be regarded in the same way as other",
                "after": ".",
                "answer": "tourist attractions",
                "displayAnswer": "tourist attractions"
              }
            ]
          },
          {
            "id": "mock-day-28-p1-s3",
            "type": "mcq-multi",
            "title": "Questions 9–10",
            "instruction": "Questions 9–10<br/>Choose <strong>TWO</strong> letters, <strong>A–E</strong>.<br/>Write the correct letters in boxes 9 and 10.",
            "multiItems": [
              {
                "questionIds": [
                  9,
                  10
                ],
                "prompt": "Which <strong>TWO</strong> of the following are mentioned as <strong>advantages</strong> of blockbusters?",
                "maxSelect": 2,
                "options": [
                  {
                    "letter": "A",
                    "text": "Some of the money they raise can be used for structural repairs."
                  },
                  {
                    "letter": "B",
                    "text": "They can provide funds to help support amateur artists."
                  },
                  {
                    "letter": "C",
                    "text": "Local services benefit from the extra business they bring about."
                  },
                  {
                    "letter": "D",
                    "text": "They encourage overseas workers into the local area."
                  },
                  {
                    "letter": "E",
                    "text": "They raise employee performance levels."
                  }
                ],
                "answers": [
                  "A",
                  "C"
                ]
              }
            ]
          },
          {
            "id": "mock-day-28-p1-s4",
            "type": "mcq-multi",
            "title": "Questions 11–13",
            "instruction": "Questions 11–13<br/>Choose <strong>THREE</strong> letters, <strong>A–G</strong>.<br/>Write the correct letters in boxes 11–13.",
            "multiItems": [
              {
                "questionIds": [
                  11,
                  12,
                  13
                ],
                "prompt": "Which <strong>THREE</strong> of the following are mentioned as <strong>disadvantages</strong> of blockbusters?",
                "maxSelect": 3,
                "options": [
                  {
                    "letter": "A",
                    "text": "They do not suit museum management styles."
                  },
                  {
                    "letter": "B",
                    "text": "Specialist business advice has to be paid for."
                  },
                  {
                    "letter": "C",
                    "text": "They involve an increased workload for personnel."
                  },
                  {
                    "letter": "D",
                    "text": "They do not increase overall annual visitor numbers."
                  },
                  {
                    "letter": "E",
                    "text": "They are very tiring to put on."
                  },
                  {
                    "letter": "F",
                    "text": "What is popular in one country may not be popular in another."
                  },
                  {
                    "letter": "G",
                    "text": "The content can be weakened through financial pressure."
                  }
                ],
                "answers": [
                  "C",
                  "E",
                  "G"
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "mock-day-28-p2",
        "title": "Saving the Bittern",
        "partNumber": 2,
        "questionRangeLabel": "14–26",
        "questionIds": [
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26
        ],
        "sections": [
          {
            "id": "mock-day-28-p2-s1",
            "type": "matching-headings",
            "title": "Questions 14–20",
            "instruction": "Questions 14–20<br/>Reading Passage 2 has seven paragraphs, <strong>A–G</strong>.<br/>Choose the correct heading for each paragraph from the list below.<br/>Write the correct number, <em>i–ix</em>, in boxes 14–20.",
            "headings": [
              {
                "id": "i",
                "text": "Fluctuations in bittern numbers over time"
              },
              {
                "id": "ii",
                "text": "Research findings on habitat needs of adult bitterns"
              },
              {
                "id": "iii",
                "text": "Predators in the natural world"
              },
              {
                "id": "iv",
                "text": "The importance in the natural world"
              },
              {
                "id": "v",
                "text": "Initial habitat investigation and decisions"
              },
              {
                "id": "vi",
                "text": "The need for co-operation to ensure nature preservation"
              },
              {
                "id": "vii",
                "text": "Impressive results of initial intervention"
              },
              {
                "id": "viii",
                "text": "Determining how many bitterns there are"
              },
              {
                "id": "ix",
                "text": "Education as the key to preserving wildlife"
              }
            ],
            "headingSlots": [
              {
                "letter": "A",
                "qNum": 14,
                "answer": "i"
              },
              {
                "letter": "B",
                "qNum": 15,
                "answer": "viii"
              },
              {
                "letter": "C",
                "qNum": 16,
                "answer": "v"
              },
              {
                "letter": "D",
                "qNum": 17,
                "answer": "ii"
              },
              {
                "letter": "E",
                "qNum": 18,
                "answer": "vii"
              },
              {
                "letter": "F",
                "qNum": 19,
                "answer": "iv"
              },
              {
                "letter": "G",
                "qNum": 20,
                "answer": "vi"
              }
            ]
          },
          {
            "id": "mock-day-28-p2-s2",
            "type": "sentence",
            "title": "Questions 21–25",
            "instruction": "Questions 21–25<br/>Choose <strong>ONE WORD AND/OR A NUMBER</strong> from the passage for each answer.",
            "wordLimit": 1,
            "textItems": [
              {
                "id": 21,
                "before": "When was the bittern population largest?",
                "answer": "1950",
                "displayAnswer": "1950"
              },
              {
                "id": 22,
                "before": "What word describes the bittern's character?",
                "answer": "shy",
                "displayAnswer": "shy"
              },
              {
                "id": 23,
                "before": "What is probably the main cause of death of bittern chicks?",
                "answer": "starvation",
                "displayAnswer": "starvation"
              },
              {
                "id": 24,
                "before": "What food supply do bittern chicks depend on?",
                "answer": "fish",
                "displayAnswer": "fish"
              },
              {
                "id": 25,
                "before": "What other creature has also benefited from improvements to the bittern's habitat?",
                "answer": "otters",
                "displayAnswer": "otters"
              }
            ]
          },
          {
            "id": "mock-day-28-p2-s3",
            "type": "mcq",
            "title": "Question 26",
            "instruction": "Choose the correct letter, <strong>A, B, C or D</strong>.",
            "mcqItems": [
              {
                "id": 26,
                "prompt": "What is the main theme of Reading Passage 2?",
                "options": [
                  {
                    "letter": "A",
                    "text": "How one species may be helped at the expense of another."
                  },
                  {
                    "letter": "B",
                    "text": "Disagreement among environmentalists on methods to protect species from extinction."
                  },
                  {
                    "letter": "C",
                    "text": "Fighting the destruction of wetland reedbeds."
                  },
                  {
                    "letter": "D",
                    "text": "How research and good management can save an endangered species."
                  }
                ],
                "answer": "D"
              }
            ]
          }
        ]
      },
      {
        "id": "mock-day-28-p3",
        "title": "The Placebo Effect",
        "subtitle": "With the right encouragement, your mind can convince the body to heal itself. What is the mysterious force that can do this?",
        "partNumber": 3,
        "questionRangeLabel": "27–40",
        "questionIds": [
          27,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          38,
          39,
          40
        ],
        "sections": [
          {
            "id": "mock-day-28-p3-s1",
            "type": "matching-list",
            "title": "Questions 27–31",
            "instruction": "Questions 27–31<br/>Complete each sentence with the correct ending, <strong>A–H</strong>, below.<br/>Write the correct letter, A–H, in boxes 27–31.",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H"
            ],
            "legendTitle": "Sentence Endings",
            "legend": [
              {
                "key": "A",
                "label": "should be easy to understand."
              },
              {
                "key": "B",
                "label": "can improve without treatment."
              },
              {
                "key": "C",
                "label": "can cost the patient less."
              },
              {
                "key": "D",
                "label": "ought to last a minimum length of time."
              },
              {
                "key": "E",
                "label": "can require a range of different products."
              },
              {
                "key": "F",
                "label": "can be described as serious."
              },
              {
                "key": "G",
                "label": "should give it greater recognition."
              },
              {
                "key": "H",
                "label": "should be able to get a high income."
              }
            ],
            "gridItems": [
              {
                "id": 27,
                "statement": "An appointment with an alternative practitioner",
                "answer": "D"
              },
              {
                "id": 28,
                "statement": "An alternative practitioner's explanation of their treatment",
                "answer": "A"
              },
              {
                "id": 29,
                "statement": "If alternative practitioners have faith in their treatment, they",
                "answer": "H"
              },
              {
                "id": 30,
                "statement": "Quite often, a patient's illness",
                "answer": "B"
              },
              {
                "id": 31,
                "statement": "Conventional doctors are aware of the placebo effect and they",
                "answer": "G"
              }
            ]
          },
          {
            "id": "mock-day-28-p3-s2",
            "type": "mcq",
            "title": "Questions 32–34",
            "instruction": "Choose the correct letter, <strong>A, B, C or D</strong>.",
            "mcqItems": [
              {
                "id": 32,
                "prompt": "In the third paragraph, the writer says that the placebo effect",
                "options": [
                  {
                    "letter": "A",
                    "text": "works best in tablet form."
                  },
                  {
                    "letter": "B",
                    "text": "is a new type of medical treatment."
                  },
                  {
                    "letter": "C",
                    "text": "is trusted more by some patients than others."
                  },
                  {
                    "letter": "D",
                    "text": "has a significant role in both alternative and conventional medicine."
                  }
                ],
                "answer": "D"
              },
              {
                "id": 33,
                "prompt": "A reference is made to anger and sadness in order to show that",
                "options": [
                  {
                    "letter": "A",
                    "text": "personal feelings can alter our physical condition."
                  },
                  {
                    "letter": "B",
                    "text": "some human behaviour has no clear explanation."
                  },
                  {
                    "letter": "C",
                    "text": "placebos, like emotions, are experienced by everyone."
                  },
                  {
                    "letter": "D",
                    "text": "people find some physical reactions hard to control."
                  }
                ],
                "answer": "A"
              },
              {
                "id": 34,
                "prompt": "What did Benedetti's experiment demonstrate?",
                "options": [
                  {
                    "letter": "A",
                    "text": "Morphine is always more effective than a saline solution for controlling pain."
                  },
                  {
                    "letter": "B",
                    "text": "Naloxone can be used as a safe substitute for morphine."
                  },
                  {
                    "letter": "C",
                    "text": "Natural opiates in the body play a part in how placebos relieve pain."
                  },
                  {
                    "letter": "D",
                    "text": "The placebo effect only works if the patient is unaware of the substitution."
                  }
                ],
                "answer": "C"
              }
            ]
          },
          {
            "id": "mock-day-28-p3-s3",
            "type": "ynng",
            "title": "Questions 35–40",
            "instruction": "Questions 35–40<br/>Do the following statements agree with the claims of the writer?<br/>Write <strong>YES</strong>, <strong>NO</strong>, or <strong>NOT GIVEN</strong> in boxes 35–40.",
            "tfItems": [
              {
                "id": 35,
                "statement": "Scientists now have enough information to understand how the placebo effect becomes active in people.",
                "answer": "NO"
              },
              {
                "id": 36,
                "statement": "As a result of experiments, some painkillers have been taken off the market.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 37,
                "statement": "Individual preference can have an impact on the effectiveness of different brands of headache tablet.",
                "answer": "YES"
              },
              {
                "id": 38,
                "statement": "Doctors expressed a range of views on the drug chlorpromazine when it was first introduced.",
                "answer": "YES"
              },
              {
                "id": 39,
                "statement": "Ernst's study had a big influence on doctors' behaviour with patients.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 40,
                "statement": "Alternative practitioners work in a way that is likely to trigger the placebo effect.",
                "answer": "YES"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "mock-day-29",
    "dayNumber": 29,
    "title": "Full Mock Test 9 (Day 29)",
    "sourceLabel": "Day 29",
    "durationMins": 60,
    "passages": [
      {
        "id": "mock-day-29-p1",
        "title": "Sorry – Who Are You?",
        "subtitle": "Prosopagnosia is a medical condition that stops people from recognising people's faces – — but how common is it and why does it happen?",
        "partNumber": 1,
        "questionRangeLabel": "1–13",
        "questionIds": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "sections": [
          {
            "id": "mock-day-29-p1-s1",
            "type": "tfng",
            "title": "Questions 1–7",
            "instruction": "Questions 1–7<br/>Do the following statements agree with the information given in Reading Passage 1?<br/>In boxes 1–7 on your answer sheet, write<br/><br/> <strong>TRUE</strong>      if the statement agrees with the information<br/> <strong>FALSE</strong>     if the statement contradicts the information<br/> <strong>NOT GIVEN</strong>   if there is no information on this",
            "tfItems": [
              {
                "id": 1,
                "statement": "Before attending college, Jacob was capable of recognising people he knew well.",
                "answer": "FALSE"
              },
              {
                "id": 2,
                "statement": "Researchers believe that prosopagnosia may be a growing problem.",
                "answer": "TRUE"
              },
              {
                "id": 3,
                "statement": "It is harder to identify developmental prosopagnosia in babies than in young children.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 4,
                "statement": "A German study seems to support the Harvard and UCL research findings.",
                "answer": "TRUE"
              },
              {
                "id": 5,
                "statement": "In general, prosopagnosics are aware that other people can recognise faces more easily than they can.",
                "answer": "FALSE"
              },
              {
                "id": 6,
                "statement": "In most cases, prosopagnosics have developed ways to deal with their problem.",
                "answer": "TRUE"
              },
              {
                "id": 7,
                "statement": "The study of prosopagnosia may help neuroscientists to treat different kinds of brain injury.",
                "answer": "NOT GIVEN"
              }
            ]
          },
          {
            "id": "mock-day-29-p1-s2",
            "type": "notes",
            "title": "Questions 8–13",
            "instruction": "Questions 8–13<br/>Complete the notes below.<br/>Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.<br/>Write your answers in boxes 8–13 on your answer sheet.",
            "wordLimit": 1,
            "notesTitle": "The challenges for prosopagnosia researchers",
            "noteLines": [
              {
                "isHeading": true,
                "prefix": "Differences in prosopagnosics"
              },
              {
                "indent": false,
                "subIndent": false,
                "prefix": "As well as being unable to recognise facial features, prosopagnosics may also have problems recognising:"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "commonly seen",
                "qId": 8,
                "suffix": "and objects."
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "The",
                "qId": 9,
                "suffix": "on someone else's face."
              },
              {
                "indent": false,
                "subIndent": false,
                "prefix": "Some prosopagnosics can recognise that people are regarded as attractive by others."
              },
              {
                "isHeading": true,
                "prefix": "Causes of prosopagnosia"
              },
              {
                "indent": false,
                "subIndent": false,
                "prefix": "Prosopagnosia may be caused by:"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "just one",
                "qId": 10,
                "suffix": "according to Martina Gruter"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "a defect in the",
                "qId": 11,
                "suffix": "eye according to Brad Duchaine"
              },
              {
                "isHeading": true,
                "prefix": "Treatment for prosopagnosia"
              },
              {
                "indent": false,
                "subIndent": false,
                "prefix": "Joseph Degutis' patient proved he had been successfully trained to recognise faces inside the",
                "qId": 12,
                "suffix": "and in the outside world."
              },
              {
                "indent": false,
                "subIndent": false,
                "prefix": "Duchaine's training may allow prosopagnosics to recognise faces belonging to family and workmates."
              },
              {
                "indent": false,
                "subIndent": false,
                "prefix": "Thomas Gruter doubts that training will work and mentions that",
                "qId": 13,
                "suffix": "by some subjects can affect research results."
              }
            ],
            "blankAnswers": {
              "8": {
                "answer": "animals",
                "displayAnswer": "animals"
              },
              "9": {
                "answer": "emotion",
                "displayAnswer": "emotion"
              },
              "10": {
                "answer": "gene",
                "displayAnswer": "gene"
              },
              "11": {
                "answer": "left",
                "displayAnswer": "left"
              },
              "12": {
                "answer": "laboratory",
                "displayAnswer": "laboratory"
              },
              "13": {
                "answer": "cheating",
                "displayAnswer": "cheating"
              }
            }
          }
        ]
      },
      {
        "id": "mock-day-29-p2",
        "title": "Mammoth Kill",
        "subtitle": "What led to the disappearance of the giant mammals? Kate Wong examines the theories",
        "partNumber": 2,
        "questionRangeLabel": "14–26",
        "questionIds": [
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26
        ],
        "sections": [
          {
            "id": "mock-day-29-p2-s1",
            "type": "summary",
            "title": "Questions 14–20",
            "instruction": "Questions 14–20<br/>Complete the summary below.<br/>Choose <strong>NO MORE THAN TWO WORDS</strong> from the passage for each answer.<br/>Write your answers in boxes 14–20 on your answer sheet.",
            "wordLimit": 2,
            "boxTitle": "Theories about the extinction of megafauna",
            "segments": [
              {
                "text": "Three theories have been put forward to explain the disappearance of the different species of large mammals that inhabited"
              },
              {
                "qId": 14
              },
              {
                "text": "11,000 years ago. The"
              },
              {
                "qId": 15
              },
              {
                "text": "proposed around fifty years ago by Paul S Martin, blames"
              },
              {
                "qId": 16
              },
              {
                "text": "by people for mass extinction. Computer calculations seem to support this explanation, but critics question the reliability of the figures they are based on.<br/><br/> The second theory suggests that humans introduced a"
              },
              {
                "qId": 17
              },
              {
                "text": "which wiped out the large mammals. However, so far this theory also lacks any"
              },
              {
                "qId": 18
              },
              {
                "text": ".<br/><br/> The final theory suggests that this period experienced significant"
              },
              {
                "qId": 19
              },
              {
                "text": "which eventually led to the loss of habitat and to the division of the"
              },
              {
                "qId": 20
              },
              {
                "text": "that some of the large mammals had organised."
              }
            ],
            "blankAnswers": {
              "14": {
                "answer": "north america",
                "displayAnswer": "north america"
              },
              "15": {
                "answer": "overkill model",
                "displayAnswer": "overkill model"
              },
              "16": {
                "answer": "hunting",
                "displayAnswer": "hunting"
              },
              "17": {
                "answer": "deadly disease",
                "displayAnswer": "deadly disease"
              },
              "18": {
                "answer": "empirical evidence",
                "displayAnswer": "empirical evidence"
              },
              "19": {
                "answer": "climate instability",
                "displayAnswer": "climate instability"
              },
              "20": {
                "answer": "communities",
                "displayAnswer": "communities"
              }
            }
          },
          {
            "id": "mock-day-29-p2-s2",
            "type": "matching-list",
            "title": "Questions 21–26",
            "instruction": "Questions 21–26<br/>Look at the following statements and the list of people below.<br/>Match each statement with the correct person, <strong>A, B</strong> or <strong>C</strong>.<br/>Write the correct letter in boxes 21–26 on your answer sheet.<br/><em>NB You may use any letter more than once.</em>",
            "gridColumns": [
              "A",
              "B",
              "C"
            ],
            "legendTitle": "List of People",
            "legend": [
              {
                "key": "A",
                "label": "John Alroy"
              },
              {
                "key": "B",
                "label": "Ross DE Macphee"
              },
              {
                "key": "C",
                "label": "Russell W Graham"
              }
            ],
            "gridItems": [
              {
                "id": 21,
                "statement": "Too little evidence exists to support the hunting theory.",
                "answer": "B"
              },
              {
                "id": 22,
                "statement": "The bigger the animal, the bigger the territory it requires for survival.",
                "answer": "C"
              },
              {
                "id": 23,
                "statement": "Globally, humans have been indirectly responsible for the elimination of many species.",
                "answer": "B"
              },
              {
                "id": 24,
                "statement": "Population estimates can be used to understand how large mammals become extinct.",
                "answer": "A"
              },
              {
                "id": 25,
                "statement": "Scientific examination of fossil remains may provide some proof for one of the theories.",
                "answer": "B"
              },
              {
                "id": 26,
                "statement": "Environmental changes negatively affected the social groupings of some large species.",
                "answer": "C"
              }
            ]
          }
        ]
      },
      {
        "id": "mock-day-29-p3",
        "title": "Keeping the Fun in Funfairs",
        "partNumber": 3,
        "questionRangeLabel": "27–40",
        "questionIds": [
          27,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          38,
          39,
          40
        ],
        "sections": [
          {
            "id": "mock-day-29-p3-s1",
            "type": "matching-headings",
            "title": "Questions 27–32",
            "instruction": "Questions 27–32<br/>Reading Passage 3 has seven paragraphs, <strong>A–G</strong>.<br/>Choose the correct heading for paragraphs <strong>B–G</strong> from the list of headings below.<br/>Write the correct number, <strong>i–viii</strong>, in boxes 27–32 on your answer sheet.",
            "headings": [
              {
                "id": "i",
                "text": "Less is more"
              },
              {
                "id": "ii",
                "text": "Research can't guarantee safety"
              },
              {
                "id": "iii",
                "text": "Unexplained symptoms"
              },
              {
                "id": "iv",
                "text": "Setting the limits of acceleration"
              },
              {
                "id": "v",
                "text": "The irresistible appeal of speed"
              },
              {
                "id": "vi",
                "text": "Gentle surprises"
              },
              {
                "id": "vii",
                "text": "A difficult task"
              },
              {
                "id": "viii",
                "text": "A different ride every time"
              }
            ],
            "headingSlots": [
              {
                "letter": "B",
                "qNum": 27,
                "answer": "iv"
              },
              {
                "letter": "C",
                "qNum": 28,
                "answer": "viii"
              },
              {
                "letter": "D",
                "qNum": 29,
                "answer": "ii"
              },
              {
                "letter": "E",
                "qNum": 30,
                "answer": "iii"
              },
              {
                "letter": "F",
                "qNum": 31,
                "answer": "i"
              },
              {
                "letter": "G",
                "qNum": 32,
                "answer": "vi"
              }
            ]
          },
          {
            "id": "mock-day-29-p3-s2",
            "type": "sentence",
            "title": "Questions 33–37",
            "instruction": "Questions 33–37<br/>Complete the sentences below.<br/>Choose <strong>NO MORE THAN TWO WORDS AND/OR A NUMBER</strong> from the passage for each answer.<br/>Write your answers in boxes 33–37 on your answer sheet.",
            "wordLimit": 2,
            "textItems": [
              {
                "id": 33,
                "before": "Some attractions, such as the new type of waltzer, depend on both the",
                "after": "of their passengers in order to create a variety of ride experiences. <em>(two words)</em>",
                "answer": "weight position",
                "displayAnswer": "weight position"
              },
              {
                "id": 34,
                "before": "Designers need to be aware that a \"chaotic\" ride could accelerate at a violent rate if it reaches its",
                "after": ".",
                "answer": "resonance frequency",
                "displayAnswer": "resonance frequency"
              },
              {
                "id": 35,
                "before": "Research has shown that people will begin to feel ill if they are subjected to movement on all",
                "after": "at the same time.",
                "answer": "three axes",
                "displayAnswer": "three axes"
              },
              {
                "id": 36,
                "before": "Volunteers in Stengel's rotation tests suffered delayed reactions such as",
                "after": ".",
                "answer": "headaches",
                "displayAnswer": "headaches"
              },
              {
                "id": 37,
                "before": "A phenomenon known as the",
                "after": "produced a pleasurable sensation in test subjects.",
                "answer": "coriolis illusion",
                "displayAnswer": "coriolis illusion"
              }
            ]
          },
          {
            "id": "mock-day-29-p3-s3",
            "type": "ynng",
            "title": "Questions 38–40",
            "instruction": "Questions 38–40<br/>Do the following statements agree with the claims of the writer of Reading Passage 3?<br/>In boxes 38–40 on your answer sheet, write<br/><br/> <strong>YES</strong>        if the statement agrees with the claims of the writer<br/> <strong>NO</strong>         if the statement contradicts the claims of the writer<br/> <strong>NOT GIVEN</strong>   if it is impossible to say what the writer thinks about this",
            "tfItems": [
              {
                "id": 38,
                "statement": "There is still a lot to be learnt about the rates of acceleration which people can withstand.",
                "answer": "NO"
              },
              {
                "id": 39,
                "statement": "Children enjoy funfairs more than adults.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 40,
                "statement": "Current rides could probably be adapted to become more enjoyable.",
                "answer": "YES"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "mock-day-30",
    "dayNumber": 30,
    "title": "Full Mock Test 10 (Day 30)",
    "sourceLabel": "Test 30",
    "durationMins": 60,
    "passages": [
      {
        "id": "mock-day-30-p1",
        "title": "What Lucy Taught Us",
        "subtitle": "A scientific finding in east Africa has changed our understanding of how humans have developed",
        "partNumber": 1,
        "questionRangeLabel": "1–13",
        "questionIds": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "sections": [
          {
            "id": "mock-day-30-p1-s1",
            "type": "tfng",
            "title": "Questions 1–5",
            "instruction": "Questions 1–5<br/>Do the following statements agree with the information given in Reading Passage 1?<br/>In boxes 1–5, write:<br/><strong>TRUE</strong> if the statement agrees with the information<br/><strong>FALSE</strong> if the statement contradicts the information<br/><strong>NOT GIVEN</strong> if there is no information on this",
            "tfItems": [
              {
                "id": 1,
                "statement": "Donald Johanson was uncertain about the nature of the elbow bone he found in Afar.",
                "answer": "FALSE"
              },
              {
                "id": 2,
                "statement": "Several bones were found by Donald Johanson at the same site in Afar.",
                "answer": "TRUE"
              },
              {
                "id": 3,
                "statement": "The experts realised the importance of the discovery at Afar.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 4,
                "statement": "It was the upper part of the skeleton that had suffered the least damage.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 5,
                "statement": "The skeleton's measurements helped Johanson's team to decide if it was male or female.",
                "answer": "TRUE"
              }
            ]
          },
          {
            "id": "mock-day-30-p1-s2",
            "type": "notes",
            "title": "Questions 6–13",
            "instruction": "Questions 6–13<br/>Complete the notes below.<br/>Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.",
            "wordLimit": 1,
            "notesTitle": "Lucy",
            "noteLines": [
              {
                "isHeading": true,
                "prefix": "Physical features"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "• jaws and skull like those of an ape"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "• braincase similar in size to that of a chimp"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "• long arms"
              },
              {
                "isHeading": true,
                "prefix": "Movement"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "• the positioning and shape of her pelvis made it clear that she walked like a human"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "• upright movement possibly started among the",
                "qId": 6,
                "suffix": "of trees"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "• probably moved to the",
                "qId": 7,
                "suffix": "in search of food"
              },
              {
                "isHeading": true,
                "prefix": "Diet and eating habits"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "• analysis of food in the",
                "qId": 8,
                "suffix": "of the skeletons of early humans shows changes in their diet"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "• it is likely that meat and grasses were substituted for",
                "qId": 9
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "•",
                "qId": 10,
                "suffix": "that were located close to Lucy suggest these were also part of her diet"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "•",
                "qId": 11,
                "suffix": "that were found had marks on them, possibly made by tools used for eating"
              },
              {
                "isHeading": true,
                "prefix": "Comparisons with modern-day humans"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "• modern-day humans have a longer",
                "qId": 12,
                "suffix": "than Lucy did"
              },
              {
                "indent": true,
                "subIndent": false,
                "bullet": "•",
                "prefix": "• the",
                "qId": 13,
                "suffix": "of modern-day humans appear to develop later than Lucy's did"
              }
            ],
            "blankAnswers": {
              "6": {
                "answer": "branches",
                "displayAnswer": "branches"
              },
              "7": {
                "answer": "ground",
                "displayAnswer": "ground"
              },
              "8": {
                "answer": "teeth",
                "displayAnswer": "teeth"
              },
              "9": {
                "answer": "fruit",
                "displayAnswer": "fruit"
              },
              "10": {
                "answer": "eggs",
                "displayAnswer": "eggs"
              },
              "11": {
                "answer": "bones",
                "displayAnswer": "bones"
              },
              "12": {
                "answer": "childhood",
                "displayAnswer": "childhood"
              },
              "13": {
                "answer": "brains",
                "displayAnswer": "brains"
              }
            }
          }
        ]
      },
      {
        "id": "mock-day-30-p2",
        "title": "The gender gap in New Zealand's high school examination results",
        "subtitle": "Results from New Zealand's new national examinations for secondary schools are giving that country some cause for concern",
        "partNumber": 2,
        "questionRangeLabel": "14–26",
        "questionIds": [
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26
        ],
        "sections": [
          {
            "id": "mock-day-30-p2-s1",
            "type": "summary",
            "title": "Questions 14–16",
            "instruction": "Questions 14–16<br/>Complete the summary below.<br/>Choose <strong>NO MORE THAN TWO WORDS</strong> from the passage for each answer.",
            "wordLimit": 2,
            "boxTitle": "High school assessment in New Zealand",
            "segments": [
              {
                "text": "New Zealanders are worried at the outcomes of their high school assessment system, because the"
              },
              {
                "qId": 14
              },
              {
                "text": "of girls are higher than those of boys by 10%. A gender gap has been apparent for over a"
              },
              {
                "qId": 15
              },
              {
                "text": ". This situation is not unique to New Zealand, and has been noticed in"
              },
              {
                "qId": 16
              },
              {
                "text": "also."
              }
            ],
            "blankAnswers": {
              "14": {
                "answer": "points",
                "displayAnswer": "points"
              },
              "15": {
                "answer": "decade",
                "displayAnswer": "decade"
              },
              "16": {
                "answer": "Australia",
                "displayAnswer": "Australia"
              }
            }
          },
          {
            "id": "mock-day-30-p2-s2",
            "type": "matching-list",
            "title": "Questions 17–20",
            "instruction": "Questions 17–20<br/>Reading Passage 2 has eight paragraphs, <strong>A–H</strong>.<br/>Which paragraph contains the following information?<br/>Write the correct letter, <strong>A–H</strong>, in boxes 17–20.",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H"
            ],
            "gridItems": [
              {
                "id": 17,
                "statement": "an advantage of New Zealand's secondary school tests",
                "answer": "C"
              },
              {
                "id": 18,
                "statement": "a mention of current government initiatives to boost male achievement",
                "answer": "B"
              },
              {
                "id": 19,
                "statement": "when gender difference in literacy skills first becomes evident",
                "answer": "D"
              },
              {
                "id": 20,
                "statement": "findings that relate academic achievement to race",
                "answer": "H"
              }
            ]
          },
          {
            "id": "mock-day-30-p2-s3",
            "type": "matching-list",
            "title": "Questions 21–26",
            "instruction": "Questions 21–26<br/>Look at the following people (Questions 21–26) and the list of statements below.<br/>Match each person with the correct statement, <strong>A–H</strong>.",
            "gridColumns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H"
            ],
            "legendTitle": "List of Statements",
            "gridItems": [
              {
                "id": 21,
                "statement": "Celia Lashlie",
                "answer": "H"
              },
              {
                "id": 22,
                "statement": "Steve Benson",
                "answer": "E"
              },
              {
                "id": 23,
                "statement": "Roger Moses",
                "answer": "G"
              },
              {
                "id": 24,
                "statement": "Rob Burroughs",
                "answer": "C"
              },
              {
                "id": 25,
                "statement": "Stuart Martin",
                "answer": "F"
              },
              {
                "id": 26,
                "statement": "Paul Baker",
                "answer": "B"
              }
            ],
            "legend": [
              {
                "key": "A",
                "label": "Boys gain lower marks on NCEA if they attend an all-boys' school."
              },
              {
                "key": "B",
                "label": "Boys are disadvantaged by girls tending to take over at school."
              },
              {
                "key": "C",
                "label": "Good teaching is more important than whether classrooms are single-sex or mixed."
              },
              {
                "key": "D",
                "label": "Mathematical skills were not so important in the past."
              },
              {
                "key": "E",
                "label": "The difference in achievement between school boys and girls is evident in some subjects."
              },
              {
                "key": "F",
                "label": "Older boys are more motivated to study than younger boys."
              },
              {
                "key": "G",
                "label": "The NCEA exams have higher literacy standards than past exams did."
              },
              {
                "key": "H",
                "label": "The New Zealand government is reluctant to take action on behalf of boys."
              }
            ]
          }
        ]
      },
      {
        "id": "mock-day-30-p3",
        "title": "The strange world of sight",
        "subtitle": "Seeing is believing, it is said. But, asks Richard Gregory, could it be the other way round?",
        "partNumber": 3,
        "questionRangeLabel": "27–40",
        "questionIds": [
          27,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          38,
          39,
          40
        ],
        "sections": [
          {
            "id": "mock-day-30-p3-s1",
            "type": "mcq",
            "title": "Questions 27–30",
            "instruction": "Questions 27–30<br/><em>Choose the correct letter, <strong>A, B, C</strong> or <strong>D</strong>.</em>",
            "mcqItems": [
              {
                "id": 27,
                "prompt": "Why does the writer refer to Locke and Newton in the first paragraph?",
                "options": [
                  {
                    "letter": "A",
                    "text": "to indicate that his article will cover several scientific fields"
                  },
                  {
                    "letter": "B",
                    "text": "to stress how much physics has changed in 400 years"
                  },
                  {
                    "letter": "C",
                    "text": "to persuade the reader to take him seriously"
                  },
                  {
                    "letter": "D",
                    "text": "to point out that his notions are not new"
                  }
                ],
                "answer": "D"
              },
              {
                "id": 28,
                "prompt": "According to the writer, why was Freud's theory of the unconscious mocked?",
                "options": [
                  {
                    "letter": "A",
                    "text": "It was too complex for his contemporaries to understand."
                  },
                  {
                    "letter": "B",
                    "text": "It involved criticism of the way people behaved in society."
                  },
                  {
                    "letter": "C",
                    "text": "People felt that it devalued the accepted concept of humanity."
                  },
                  {
                    "letter": "D",
                    "text": "People assumed that it was intended as a joke."
                  }
                ],
                "answer": "C"
              },
              {
                "id": 29,
                "prompt": "The writer describes Mr S failing to get up in order to demonstrate",
                "options": [
                  {
                    "letter": "A",
                    "text": "how realistic most people's memories are."
                  },
                  {
                    "letter": "B",
                    "text": "how hard it is to tell dreaming and waking apart."
                  },
                  {
                    "letter": "C",
                    "text": "how unusual it is to mistake a perception for a memory."
                  },
                  {
                    "letter": "D",
                    "text": "how valuable knowledge of the past can be."
                  }
                ],
                "answer": "C"
              },
              {
                "id": 30,
                "prompt": "What point is the writer making in the text as a whole?",
                "options": [
                  {
                    "letter": "A",
                    "text": "Perception involves much more than the data collected by the eyes."
                  },
                  {
                    "letter": "B",
                    "text": "Learning to see as an adult can be a time-consuming process."
                  },
                  {
                    "letter": "C",
                    "text": "Science is failing to devote enough attention to sight."
                  },
                  {
                    "letter": "D",
                    "text": "Human perception is remarkably reliable."
                  }
                ],
                "answer": "A"
              }
            ]
          },
          {
            "id": "mock-day-30-p3-s2",
            "type": "ynng",
            "title": "Questions 31–36",
            "instruction": "Questions 31–36<br/>Do the following statements agree with the views of the writer in Reading Passage 3?<br/>In boxes 31–36, write:<br/><strong>YES</strong> if the statement agrees with the views of the writer<br/><strong>NO</strong> if the statement contradicts the views of the writer<br/><strong>NOT GIVEN</strong> if it is impossible to say what the writer thinks about this",
            "tfItems": [
              {
                "id": 31,
                "statement": "Sydney Bradford relied on recollections of objects he had been told about to help him see after his operation.",
                "answer": "NO"
              },
              {
                "id": 32,
                "statement": "People who only start to see as adults can learn to see as other people do in time.",
                "answer": "YES"
              },
              {
                "id": 33,
                "statement": "People who have gained their sight as adults find certain activities harder to do than before.",
                "answer": "YES"
              },
              {
                "id": 34,
                "statement": "It is evident now that sight involves the eyes and one particular area of the brain.",
                "answer": "NO"
              },
              {
                "id": 35,
                "statement": "The mask experiment is particularly useful in training people who are regaining their sight.",
                "answer": "NOT GIVEN"
              },
              {
                "id": 36,
                "statement": "People with perfect vision can fail to interpret objects correctly under certain circumstances.",
                "answer": "YES"
              }
            ]
          },
          {
            "id": "mock-day-30-p3-s3",
            "type": "wordbank",
            "title": "Questions 37–40",
            "instruction": "Questions 37–40<br/>Complete the summary using the list of words, <strong>A–J</strong>, below.<br/>Write the correct letter, <strong>A–J</strong>, in boxes 37–40.",
            "boxTitle": "The mask experiment",
            "bankTitle": "Word List",
            "wordBank": [
              {
                "letter": "A",
                "word": "back"
              },
              {
                "letter": "B",
                "word": "brain"
              },
              {
                "letter": "C",
                "word": "view"
              },
              {
                "letter": "D",
                "word": "convex"
              },
              {
                "letter": "E",
                "word": "sight"
              },
              {
                "letter": "F",
                "word": "nose"
              },
              {
                "letter": "G",
                "word": "round"
              },
              {
                "letter": "H",
                "word": "hollow"
              },
              {
                "letter": "I",
                "word": "drawing"
              },
              {
                "letter": "J",
                "word": "preconception"
              }
            ],
            "segments": [
              {
                "text": "In this experiment, having looked at the front of a simple face-mask, subjects look at the reverse. However, the subjects are convinced that they are still looking at a mask which is"
              },
              {
                "qId": 37
              },
              {
                "text": "in shape. They believe that the"
              },
              {
                "qId": 38
              },
              {
                "text": "is poking out in the normal manner because that is what they are used to seeing. Attempting to make a"
              },
              {
                "qId": 39
              },
              {
                "text": "of the mask in this orientation leads to the same problem. The subjects fail to see a concave form because of the"
              },
              {
                "qId": 40
              },
              {
                "text": "they have that the features of a face stick out."
              }
            ],
            "blankAnswers": {
              "37": {
                "answer": "D",
                "displayAnswer": "D"
              },
              "38": {
                "answer": "F",
                "displayAnswer": "F"
              },
              "39": {
                "answer": "I",
                "displayAnswer": "I"
              },
              "40": {
                "answer": "J",
                "displayAnswer": "J"
              }
            }
          }
        ]
      }
    ]
  },
  ...READING_FULL_MOCKS_DATA_BATCH_2,
];
