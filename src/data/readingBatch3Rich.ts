import type { ReadingPassageTest } from './readingPassages';

/**
 * 7 Inspera CDI passages converted 1:1 to native ReadingPassageTest format
 * with complete verbatim paragraphs, question sections, answer keys,
 * hero images, and bilingual EN/UZ explanations + paraphrase maps.
 */
export const BATCH3_RICH_PASSAGES: ReadingPassageTest[] = [
  {
    "id": "pluto-seen-up-close",
    "title": "Pluto Seen Up Close for the First Time",
    "subtitle": "NASA’s New Horizons flyby takes pictures of Pluto and its moons",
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
    "durationMins": 20,
    "difficulty": "Part 1 · Foundation",
    "questionTypesSummary": [
      "True / False / Not Given",
      "Note Completion"
    ],
    "heroImage": "/assets/reading/pluto-hero.jpg",
    "paragraphs": [
      {
        "text": "NASA’s New Horizons flyby takes pictures of Pluto and its moons"
      },
      {
        "text": "NASA has released images taken when a space probe, a small rocket equipped with a camera, passed closely by Pluto, a planet in the outer reaches of the solar system. Pluto is often referred to as a ‘dwarf planet’ because of its small size. Until this mission, it had never been seen so close-up and with such precision, and little was known about it. The space probe, New Horizons, passed within 8,000 miles of the frozen world."
      },
      {
        "text": "The images include a high-resolution view of a small area near Pluto’s equator, in which mountains made of water ice rise 11,000 feet above what appears to be a young, active surface. Charon, Pluto’s largest moon, has also emerged in surprising detail. And then there’s the first image of Hydra, one of the system’s four small moons. Already, these images are challenging views about how small, icy worlds work. ‘I think the whole system is amazing,’ said New Horizons principal investigator Alan Stern. ‘This system is something wonderful.’"
      },
      {
        "text": "As data taken in deep space was sent back to Earth, which took a total of 16 months, the team began to dig through this. The first observations included information about both Pluto’s atmosphere and what the planet is made of, as well as the system’s four small moons."
      },
      {
        "text": "A New World"
      },
      {
        "text": "Initial data showed that Pluto is a spotty world that doesn’t resemble anything else in the solar system – even if its reddish hue does somewhat suggest Mars. New Horizons also found that Pluto is bigger than we thought."
      },
      {
        "text": "Pluto’s surface, little understood for 85 years, is unique. The world is covered in dramatically different terrains, some smooth, some with large craters, deep depressions in the ground. The new Pluto images reveal a portion of the planet with large mountains looming over a surface that looks relatively young – so young, in fact, that it suggests the planet is still geologically active."
      },
      {
        "text": "‘We have not yet found a single impact crater on this image,’ said team member John Spencer. ‘Pluto has been bombarded by other objects in the Kuiper Belt**. Craters happen. We think it has to be probably less than 100 million years old... it might be active right now.’"
      },
      {
        "text": "Pluto also varies in brightness. Near the planet’s equator is an extremely bright, heart-shaped region the team is now informally calling Tombaugh Region, after the man who discovered Pluto in 1930."
      },
      {
        "text": "‘We could see the heart very far from Pluto,’ Stern said. ‘You could see that shining like a beacon, and because it’s the brightest and most prominent feature on the planet, that’s why we want to call it Tombaugh Region.’ The heart’s halves appear to be made from different ingredients, with one side being very smooth and the other more mountainous. Studying its boundaries should provide more information about what’s going on, and whether the smoother terrains are elevated or sunken. Around the heart on either side are spots that are about as dark as anything can get. Images from the New Horizons probe have not given good clues as to the make-up of the surrounding area."
      },
      {
        "text": "Pluto’s Many Moons"
      },
      {
        "text": "Charon, Pluto’s largest moon, is just over half the size of the planet it orbits. This is large enough that some would consider it another dwarf planet, in a two-planet, or binary, system orbiting each other. They spin around a point in the space between them, continuously floating opposite each other. Charon looks dramatically different from Pluto. While scientists expected Charon to be intriguing, they weren’t prepared for the image that came back."
      },
      {
        "text": "‘It’s a small world with deep canyons, cliffs, and dark regions that are still slightly mysterious to us,’ said deputy project scientist Cathy Olkin. ‘There is so much interesting science going on in this image alone.’"
      },
      {
        "text": "Charon has a mysterious dark pole that could be made of materials that escaped from Pluto. Team members are informally referring to that area as Mordor."
      },
      {
        "text": "The moon is also cracked – and some of those cracks are enormous, as much as five or six miles deep. What’s more, Charon’s surface is not ancient and completely cratered, as scientists had anticipated. Instead, it contains few craters, suggesting that it might also be an active world."
      },
      {
        "text": "Scientists think Charon formed from a giant collision with Pluto while it was itself forming, and that debris from this eventually created the pair’s four smaller moons, called Nix, Hydra, Kerberos, and Styx."
      },
      {
        "text": "Hydra has now been seen for the first time, though the photos are dim and blurry. But team members figured out that the moon is 27 miles long. ‘The surface of Hydra is surprisingly large,’ says project scientist Hal Weaver. ‘That can only mean that Hydra’s surface is probably composed primarily of water ice.’"
      },
      {
        "text": "Altogether, the Pluto system is like a tiny, complex planetary system, and scientists hope that by unlocking Pluto’s secrets, they’ll learn more about how planetary systems form and evolve."
      },
      {
        "text": "* National Aeronautics and Space Administration: an agency of the United States Federal Government responsible for the civilian space program, aeronautics and aerospace research"
      },
      {
        "text": "** Kuiper Belt: a ring-shaped area of the solar system, beyond Neptune"
      }
    ],
    "sections": [
      {
        "id": "pluto-s1",
        "type": "tfng",
        "title": "Questions 1–7",
        "instruction": "Do the following statements agree with the information given in the text?<br>In boxes 1-7 on your answer sheet, write<br><b>TRUE</b> if the statement agrees with the information<br><b>FALSE</b> if the statement contradicts the information<br><b>NOT GIVEN</b> if there is no information on this",
        "tfItems": [
          {
            "id": 1,
            "statement": "The New Horizons project has provided the clearest pictures of Pluto ever seen.",
            "answer": "TRUE"
          },
          {
            "id": 2,
            "statement": "Most of Pluto’s mountains are near its equator.",
            "answer": "NOT GIVEN"
          },
          {
            "id": 3,
            "statement": "Early information from space shows that Pluto looks much like other planets.",
            "answer": "FALSE"
          },
          {
            "id": 4,
            "statement": "Every region of Pluto’s exterior looks similar.",
            "answer": "FALSE"
          },
          {
            "id": 5,
            "statement": "The Kuiper Belt will be studied for a future project near Pluto.",
            "answer": "NOT GIVEN"
          },
          {
            "id": 6,
            "statement": "The Tombaugh region was easily visible.",
            "answer": "TRUE"
          },
          {
            "id": 7,
            "statement": "The dark areas around the heart-shaped region are poorly understood.",
            "answer": "TRUE"
          }
        ]
      },
      {
        "id": "pluto-s2",
        "type": "notes",
        "title": "Questions 8–13",
        "instruction": "Complete the notes below.<br>Write <b>NO MORE THAN TWO WORDS</b> from the text for each answer.",
        "wordLimit": 2,
        "noteLines": [
          {
            "isHeading": true,
            "prefix": "Pluto’s Moons"
          },
          {
            "isHeading": true,
            "prefix": "Charon"
          },
          {
            "indent": true,
            "prefix": "because of its size, it is sometimes called a dwarf planet"
          },
          {
            "indent": true,
            "prefix": "matter from Pluto could have formed Charon's ",
            "qId": 8
          },
          {
            "indent": true,
            "prefix": "its ",
            "qId": 9,
            "suffix": " does not appear to be very old"
          },
          {
            "indent": true,
            "prefix": "the lack of craters indicates it could still be ",
            "qId": 10
          },
          {
            "indent": true,
            "prefix": "may have been created by a large ",
            "qId": 11,
            "suffix": " with Pluto"
          },
          {
            "isHeading": true,
            "prefix": "Hydra"
          },
          {
            "indent": true,
            "prefix": "more details are now known, despite the lack of clarity of the photos"
          },
          {
            "indent": true,
            "prefix": "its exterior is most likely made of ",
            "qId": 12,
            "suffix": " , because of its size"
          },
          {
            "indent": true,
            "prefix": "Pluto and its moons can be compared to a small ",
            "qId": 13
          }
        ],
        "blankAnswers": {
          "8": {
            "answer": "dark pole",
            "displayAnswer": "dark pole"
          },
          "9": {
            "answer": "surface",
            "displayAnswer": "surface"
          },
          "10": {
            "answer": "active",
            "displayAnswer": "active"
          },
          "11": {
            "answer": "collision",
            "displayAnswer": "collision"
          },
          "12": {
            "answer": "water ice",
            "displayAnswer": "water ice"
          },
          "13": {
            "answer": "planetary system",
            "displayAnswer": "planetary system"
          }
        }
      }
    ],
    "explanations": {
      "1": {
        "correctAnswerDisplay": "TRUE",
        "en": "TRUE. The passage says: “The space probe, New Horizons, passed within 8,000 miles of the frozen world.” This matches the statement.",
        "uz": "TRUE. Matnda shunday deyilgan: «The space probe, New Horizons, passed within 8,000 miles of the frozen world.». Bu bayonotga mos keladi.",
        "highlights": [
          "The space probe, New Horizons, passed within 8,000 miles of the frozen world."
        ],
        "paraphraseMap": []
      },
      "2": {
        "correctAnswerDisplay": "NOT GIVEN",
        "en": "NOT GIVEN. The closest part of the passage is: “The images include a high-resolution view of a small area near Pluto’s equator, in which mountains made of water ice rise 11,000 feet above what appears to be a young, active surface.” It does not confirm or contradict the statement — the information is not given.",
        "uz": "NOT GIVEN. Matnning eng yaqin qismi: «The images include a high-resolution view of a small area near Pluto’s equator, in which mountains made of water ice rise 11,000 feet above what appears to be a young, active surface.». Unda bayonotni tasdiqlaydigan yoki rad etadigan ma’lumot yo’q.",
        "highlights": [
          "The images include a high-resolution view of a small area near Pluto’s equator, in which mountains made of water ice rise 11,000 feet above what appears to be a young, active surface."
        ],
        "paraphraseMap": []
      },
      "3": {
        "correctAnswerDisplay": "FALSE",
        "en": "FALSE. The passage says: “The first observations included information about both Pluto’s atmosphere and what the planet is made of, as well as the system’s four small moons.” This contradicts the statement.",
        "uz": "FALSE. Matnda shunday deyilgan: «The first observations included information about both Pluto’s atmosphere and what the planet is made of, as well as the system’s four small moons.». Bu bayonotga zid.",
        "highlights": [
          "The first observations included information about both Pluto’s atmosphere and what the planet is made of, as well as the system’s four small moons."
        ],
        "paraphraseMap": []
      },
      "4": {
        "correctAnswerDisplay": "FALSE",
        "en": "FALSE. The passage says: “The new Pluto images reveal a portion of the planet with large mountains looming over a surface that looks relatively young – so young, in fact, that it suggests the planet is still geologically active.” This contradicts the statement.",
        "uz": "FALSE. Matnda shunday deyilgan: «The new Pluto images reveal a portion of the planet with large mountains looming over a surface that looks relatively young – so young, in fact, that it suggests the planet is still geologically active.». Bu bayonotga zid.",
        "highlights": [
          "The new Pluto images reveal a portion of the planet with large mountains looming over a surface that looks relatively young – so young, in fact, that it suggests the planet is still geologically active."
        ],
        "paraphraseMap": []
      },
      "5": {
        "correctAnswerDisplay": "NOT GIVEN",
        "en": "NOT GIVEN. The closest part of the passage is: “‘Pluto has been bombarded by other objects in the Kuiper Belt**. Craters happen.” It does not confirm or contradict the statement — the information is not given.",
        "uz": "NOT GIVEN. Matnning eng yaqin qismi: «‘Pluto has been bombarded by other objects in the Kuiper Belt**. Craters happen.». Unda bayonotni tasdiqlaydigan yoki rad etadigan ma’lumot yo’q.",
        "highlights": [
          "‘Pluto has been bombarded by other objects in the Kuiper Belt**. Craters happen."
        ],
        "paraphraseMap": []
      },
      "6": {
        "correctAnswerDisplay": "TRUE",
        "en": "TRUE. The passage says: “Near the planet’s equator is an extremely bright, heart-shaped region the team is now informally calling Tombaugh Region, after the man who discovered Pluto in 1930.” This matches the statement.",
        "uz": "TRUE. Matnda shunday deyilgan: «Near the planet’s equator is an extremely bright, heart-shaped region the team is now informally calling Tombaugh Region, after the man who discovered Pluto in 1930.». Bu bayonotga mos keladi.",
        "highlights": [
          "Near the planet’s equator is an extremely bright, heart-shaped region the team is now informally calling Tombaugh Region, after the man who discovered Pluto in 1930."
        ],
        "paraphraseMap": []
      },
      "7": {
        "correctAnswerDisplay": "TRUE",
        "en": "TRUE. The passage says: “Near the planet’s equator is an extremely bright, heart-shaped region the team is now informally calling Tombaugh Region, after the man who discovered Pluto in 1930.” This matches the statement.",
        "uz": "TRUE. Matnda shunday deyilgan: «Near the planet’s equator is an extremely bright, heart-shaped region the team is now informally calling Tombaugh Region, after the man who discovered Pluto in 1930.». Bu bayonotga mos keladi.",
        "highlights": [
          "Near the planet’s equator is an extremely bright, heart-shaped region the team is now informally calling Tombaugh Region, after the man who discovered Pluto in 1930."
        ],
        "paraphraseMap": []
      },
      "8": {
        "correctAnswerDisplay": "dark pole",
        "en": "dark pole. The answer comes from this sentence: “Pluto is often referred to as a ‘dwarf planet’ because of its small size.”",
        "uz": "dark pole. Javob shu gapdan olinadi: «Pluto is often referred to as a ‘dwarf planet’ because of its small size.»",
        "highlights": [
          "Pluto is often referred to as a ‘dwarf planet’ because of its small size."
        ],
        "paraphraseMap": []
      },
      "9": {
        "correctAnswerDisplay": "surface",
        "en": "surface. The answer comes from this sentence: “The images include a high-resolution view of a small area near Pluto’s equator, in which mountains made of water ice rise 11,000 feet above what appears to be a young, active surface.”",
        "uz": "surface. Javob shu gapdan olinadi: «The images include a high-resolution view of a small area near Pluto’s equator, in which mountains made of water ice rise 11,000 feet above what appears to be a young, active surface.»",
        "highlights": [
          "The images include a high-resolution view of a small area near Pluto’s equator, in which mountains made of water ice rise 11,000 feet above what appears to be a young, active surface."
        ],
        "paraphraseMap": []
      },
      "10": {
        "correctAnswerDisplay": "active",
        "en": "active. The answer comes from this sentence: “The new Pluto images reveal a portion of the planet with large mountains looming over a surface that looks relatively young – so young, in fact, that it suggests the planet is still geologically active.”",
        "uz": "active. Javob shu gapdan olinadi: «The new Pluto images reveal a portion of the planet with large mountains looming over a surface that looks relatively young – so young, in fact, that it suggests the planet is still geologically active.»",
        "highlights": [
          "The new Pluto images reveal a portion of the planet with large mountains looming over a surface that looks relatively young – so young, in fact, that it suggests the planet is still geologically active."
        ],
        "paraphraseMap": []
      },
      "11": {
        "correctAnswerDisplay": "collision",
        "en": "collision. The answer comes from this sentence: “Scientists think Charon formed from a giant collision with Pluto while it was itself forming, and that debris from this eventually created the pair’s four smaller moons, called Nix, Hydra, Kerberos, and Styx.”",
        "uz": "collision. Javob shu gapdan olinadi: «Scientists think Charon formed from a giant collision with Pluto while it was itself forming, and that debris from this eventually created the pair’s four smaller moons, called Nix, Hydra, Kerberos, and Styx.»",
        "highlights": [
          "Scientists think Charon formed from a giant collision with Pluto while it was itself forming, and that debris from this eventually created the pair’s four smaller moons, called Nix, Hydra, Kerberos, and Styx."
        ],
        "paraphraseMap": []
      },
      "12": {
        "correctAnswerDisplay": "water ice",
        "en": "water ice. The answer comes from this sentence: “‘That can only mean that Hydra’s surface is probably composed primarily of water ice.’”",
        "uz": "water ice. Javob shu gapdan olinadi: «‘That can only mean that Hydra’s surface is probably composed primarily of water ice.’»",
        "highlights": [
          "‘That can only mean that Hydra’s surface is probably composed primarily of water ice.’"
        ],
        "paraphraseMap": []
      },
      "13": {
        "correctAnswerDisplay": "planetary system",
        "en": "planetary system. The answer comes from this sentence: “Altogether, the Pluto system is like a tiny, complex planetary system, and scientists hope that by unlocking Pluto’s secrets, they’ll learn more about how planetary systems form and evolve.”",
        "uz": "planetary system. Javob shu gapdan olinadi: «Altogether, the Pluto system is like a tiny, complex planetary system, and scientists hope that by unlocking Pluto’s secrets, they’ll learn more about how planetary systems form and evolve.»",
        "highlights": [
          "Altogether, the Pluto system is like a tiny, complex planetary system, and scientists hope that by unlocking Pluto’s secrets, they’ll learn more about how planetary systems form and evolve."
        ],
        "paraphraseMap": []
      }
    }
  },
  {
    "id": "development-of-silk-industry",
    "title": "The Development of the Silk Industry",
    "subtitle": "From imperial robes to global trade: how silk spread and scaled",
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
    "durationMins": 20,
    "difficulty": "Part 1 · Foundation",
    "questionTypesSummary": [
      "Note Completion",
      "True / False / Not Given"
    ],
    "heroImage": "/assets/reading/silk-hero.jpg",
    "paragraphs": [
      {
        "text": "From imperial robes to global trade: how silk spread and scaled"
      },
      {
        "text": "Silk, a natural fibre produced by the silkworm, has been used in clothing for many centuries. When silk was first discovered in China over 4,500 years ago, it was reserved exclusively for the use of the emperor, his close relations and the highest dignitaries. Within the palace, the emperor is believed to have worn a robe of white silk; outside, he, his principal wife and the heir to the throne wore yellow, the colour of the earth."
      },
      {
        "text": "Gradually silk came into more general use, and the various classes of Chinese society began wearing tunics of silk. As well as being used for clothing and decoration, silk was quite quickly put to industrial use, and rapidly became one of the principal elements of the Chinese economy. It was used in the production of musical instruments, as string for fishing, and even as the world’s first luxury paper. Eventually even the common people were able to wear garments of silk."
      },
      {
        "text": "During the Han dynasty (206 BC–220 AD), silk ceased to be a mere fabric and became a form of currency. Farmers paid their taxes in grain and silk, and silk was used to pay civil servants and to reward subjects for outstanding services. Values were calculated in lengths of silk as they had previously been calculated in weight of gold. Before long, silk became a currency used in trade with foreign countries, which continued into the Tang dynasty (616–907 AD). Silk also entered the Chinese language deeply: of the 5,000 most common Mandarin characters, a substantial number use the “silk” radical."
      },
      {
        "text": "Silk became a precious commodity, highly sought after by other countries from an early date, and it is believed that the silk trade actually existed before the Silk Road was officially opened in the second century BC. An Egyptian mummy with a silk thread in her hair, dating from 1070 BC, has been discovered in the village of Deir el-Medina near the Valley of the Kings, and is probably the earliest evidence of the silk trade. During the second century BC, the Chinese emperor Han Wu Di’s ambassadors travelled as far west as Persia and Mesopotamia, bearing gifts including silks."
      },
      {
        "text": "Important finds of Chinese silks have also been made along the Silk Road. One of the most dramatic of these finds was some Tang silk discovered in 1900. It is believed that around 1015 AD Buddhist monks, possibly alarmed by the threat of invasion by Tibetan people, had sealed more than ten thousand manuscripts, silk paintings, banners and textiles in caves near Dunhuang, a trading station on the Silk Road in north-west China."
      },
      {
        "text": "Some historians believe the first Europeans to see the fabric were the Roman legions of Marcus Licinius Crassus, Governor of Syria. According to certain accounts of the period, at an important battle near the Euphrates River in 53 BC, the Roman soldiers were so startled by the bright silken banners of the enemy that they fled in panic. Yet, within decades Chinese silks were widely worn by the rich and noble families of Rome. The Roman Emperor Heliogabalus (218–222 AD) wore nothing but silk. By 380 AD, the historian Ammianus Marcellinus reported that the use of silk, once confined to the nobility, had spread to all classes."
      },
      {
        "text": "In spite of their secrecy about production methods, the Chinese eventually lost their monopoly on silk production. Knowledge of silk production reached Korea around 200 BC with waves of Chinese immigrants; after 300 AD it travelled westward and the cultivation of the silkworm was established in India."
      },
      {
        "text": "Around 550 AD silk production reached the Middle East. Records indicate that two monks from Constantinople (modern-day Istanbul), capital of the Byzantine Empire, appeared at their emperor’s court with silkworm eggs they had obtained secretly, hidden in hollow bamboo walking sticks. Under their supervision the eggs hatched into worms, and the worms spun silk threads. Byzantium entered the silk business. The Byzantine church and state created imperial workshops, monopolising production and keeping the secret to themselves. This allowed a silk industry to be established, undercutting the market for ordinary-grade Chinese silk; however, high-quality Chinese textiles continued to achieve high prices in the West. By the sixth century the Persians, too, had mastered the art of silk weaving, developing their own rich patterns and techniques. It was not until the 13th century that Italy began silk production, with the introduction of 2,000 skilled silk weavers from Constantinople. Eventually, silk production became widespread throughout Europe."
      },
      {
        "text": "World silk production approximately doubled during the last 30 years despite the rise of man-made fibres. Before this period, China and Japan were the two main producers, together manufacturing more than half of global output each year. After the late 1970s, China dramatically increased its silk production, and once again became the world’s leading producer."
      }
    ],
    "sections": [
      {
        "id": "silk-s1",
        "type": "notes",
        "title": "Questions 1–7",
        "instruction": "Complete the notes below. Choose <b>ONE WORD ONLY</b> from the passage for each answer. Write your answers in boxes 1–7 on your answer sheet.",
        "wordLimit": 1,
        "noteLines": [
          {
            "isHeading": true,
            "prefix": "Chinese silk"
          },
          {
            "isHeading": true,
            "prefix": "Early uses"
          },
          {
            "indent": true,
            "bullet": "•",
            "prefix": "at first, silk only available to Chinese of high rank"
          },
          {
            "indent": true,
            "bullet": "•",
            "prefix": "emperor wore ",
            "qId": 1,
            "suffix": " silk indoors In industry"
          },
          {
            "indent": true,
            "bullet": "•",
            "prefix": "silk items included parts of musical instruments, fishing strings and ",
            "qId": 2,
            "suffix": " Currency"
          },
          {
            "indent": true,
            "bullet": "•",
            "prefix": "silk was used as payment of ",
            "qId": 3,
            "suffix": " as well as for wages and rewards"
          },
          {
            "indent": true,
            "bullet": "•",
            "prefix": "silk replaced ",
            "qId": 4,
            "suffix": " as a unit of value"
          },
          {
            "indent": true,
            "bullet": "•",
            "prefix": "silk soon used as payment in ",
            "qId": 5,
            "suffix": " trade Evidence of silk trade"
          },
          {
            "indent": true,
            "bullet": "•",
            "prefix": "1070 BC, Egypt – hair of a ",
            "qId": 6,
            "suffix": " contained silk"
          },
          {
            "indent": true,
            "bullet": "•",
            "prefix": "1015 AD, north-west China – silk objects were hidden inside ",
            "qId": 7
          }
        ],
        "blankAnswers": {
          "1": {
            "answer": "white",
            "displayAnswer": "white"
          },
          "2": {
            "answer": "paper",
            "displayAnswer": "paper"
          },
          "3": {
            "answer": "taxes|tax",
            "displayAnswer": "taxes"
          },
          "4": {
            "answer": "gold",
            "displayAnswer": "gold"
          },
          "5": {
            "answer": "foreign",
            "displayAnswer": "foreign"
          },
          "6": {
            "answer": "mummy",
            "displayAnswer": "mummy"
          },
          "7": {
            "answer": "caves|cave",
            "displayAnswer": "caves"
          }
        }
      },
      {
        "id": "silk-s2",
        "type": "tfng",
        "title": "Questions 8–13",
        "instruction": "Do the following statements agree with the information given in Reading Passage 1? In boxes 8–13 on your answer sheet, write<br><b>TRUE</b> if the statement agrees with the information<br><b>FALSE</b> if the statement contradicts the information<br><b>NOT GIVEN</b> if there is no information on this",
        "tfItems": [
          {
            "id": 8,
            "statement": "Their first sight of silk created fear among Roman soldiers.",
            "answer": "TRUE"
          },
          {
            "id": 9,
            "statement": "The quality of Chinese silk imported by the early Romans varied widely.",
            "answer": "NOT GIVEN"
          },
          {
            "id": 10,
            "statement": "The Byzantine emperor first acquired silkworm eggs from the Chinese emperor.",
            "answer": "FALSE"
          },
          {
            "id": 11,
            "statement": "The price of high-grade Chinese silk fell due to competition from Middle-Eastern producers.",
            "answer": "FALSE"
          },
          {
            "id": 12,
            "statement": "Silk was produced in the Middle East several centuries before it was produced in Europe.",
            "answer": "TRUE"
          },
          {
            "id": 13,
            "statement": "Global silk production has declined in recent years.",
            "answer": "FALSE"
          }
        ]
      }
    ],
    "explanations": {
      "1": {
        "correctAnswerDisplay": "white",
        "en": "white. Paragraph 2: “the emperor is believed to have worn a robe of white silk” — inside the palace = indoors.",
        "uz": "white. 2 xatbosh: saroy ichida imperator «oq ipak» xalat kiygan.",
        "highlights": [
          "the emperor is believed to have worn a robe of white silk"
        ],
        "paraphraseMap": [
          {
            "q": "indoors",
            "p": "Within the palace",
            "uz": "saroy ichida"
          }
        ]
      },
      "2": {
        "correctAnswerDisplay": "paper",
        "en": "paper. Paragraph 3: “and even as the world’s first luxury paper”.",
        "uz": "paper. 3 xatbosh: ipak hatto dunyodagi birinchi hashamatli «qog‘oz» sifatida ishlatilgan.",
        "highlights": [
          "and even as the world’s first luxury paper"
        ],
        "paraphraseMap": [
          {
            "q": "fishing strings",
            "p": "string for fishing",
            "uz": "baliq ovlash ipi"
          }
        ]
      },
      "3": {
        "correctAnswerDisplay": "taxes",
        "en": "taxes. Paragraph 4: “Farmers paid their taxes in grain and silk”.",
        "uz": "taxes. 4 xatbosh: dehqonlar «soliqlarini» g‘alla va ipak bilan to‘lagan.",
        "highlights": [
          "Farmers paid their taxes in grain and silk"
        ],
        "paraphraseMap": [
          {
            "q": "wages and rewards",
            "p": "to pay civil servants and to reward subjects",
            "uz": "maosh va mukofot"
          }
        ]
      },
      "4": {
        "correctAnswerDisplay": "gold",
        "en": "gold. Paragraph 4: “as they had previously been calculated in weight of gold”.",
        "uz": "gold. 4 xatbosh: qiymat avval «oltin» og‘irligida, endi ipak uzunligida hisoblangan.",
        "highlights": [
          "as they had previously been calculated in weight of gold"
        ],
        "paraphraseMap": [
          {
            "q": "a unit of value",
            "p": "Values were calculated",
            "uz": "qiymat o‘lchovi"
          }
        ]
      },
      "5": {
        "correctAnswerDisplay": "foreign",
        "en": "foreign. Paragraph 4: “silk became a currency used in trade with foreign countries”.",
        "uz": "foreign. 4 xatbosh: ipak «chet el» savdosida pul vazifasini bajargan.",
        "highlights": [
          "silk became a currency used in trade with foreign countries"
        ],
        "paraphraseMap": [
          {
            "q": "payment in … trade",
            "p": "a currency used in trade",
            "uz": "savdoda to‘lov"
          }
        ]
      },
      "6": {
        "correctAnswerDisplay": "mummy",
        "en": "mummy. Paragraph 5: “An Egyptian mummy with a silk thread in her hair”.",
        "uz": "mummy. 5 xatbosh: sochida ipak ipi bo‘lgan Misr «mumiyosi» topilgan.",
        "highlights": [
          "An Egyptian mummy with a silk thread in her hair"
        ],
        "paraphraseMap": [
          {
            "q": "hair of a … contained silk",
            "p": "with a silk thread in her hair",
            "uz": "sochida ipak"
          }
        ]
      },
      "7": {
        "correctAnswerDisplay": "caves",
        "en": "caves. Paragraph 6: “banners and textiles in caves near Dunhuang”.",
        "uz": "caves. 6 xatbosh: rohiblar ipak buyumlarni Dunxuang yaqinidagi «g‘orlarga» yashirgan.",
        "highlights": [
          "banners and textiles in caves near Dunhuang"
        ],
        "paraphraseMap": [
          {
            "q": "were hidden inside",
            "p": "had sealed",
            "uz": "yashirilgan"
          }
        ]
      },
      "8": {
        "correctAnswerDisplay": "TRUE",
        "en": "TRUE. Paragraph 7: “so startled by the bright silken banners of the enemy that they fled in panic”.",
        "uz": "TRUE. 7 xatbosh: Rim askarlari ipak bayroqlardan «qo‘rqib, vahima ichida qochgan».",
        "highlights": [
          "so startled by the bright silken banners of the enemy that they fled in panic"
        ],
        "paraphraseMap": [
          {
            "q": "created fear",
            "p": "startled … fled in panic",
            "uz": "qo‘rquv"
          }
        ]
      },
      "9": {
        "correctAnswerDisplay": "NOT GIVEN",
        "en": "NOT GIVEN. Paragraph 7: “widely worn by the rich and noble families of Rome” — nothing about differences in quality.",
        "uz": "NOT GIVEN. 7 xatbosh: ipak Rim zodagonlari orasida keng tarqalgan, lekin sifati har xil bo‘lgani aytilmagan.",
        "highlights": [
          "widely worn by the rich and noble families of Rome"
        ],
        "paraphraseMap": [
          {
            "q": "quality … varied widely",
            "p": "(not mentioned)",
            "uz": "sifat — yo‘q"
          }
        ]
      },
      "10": {
        "correctAnswerDisplay": "FALSE",
        "en": "FALSE. Paragraph 9: “silkworm eggs they had obtained secretly, hidden in hollow bamboo walking sticks” — two monks brought them secretly, not the Chinese emperor.",
        "uz": "FALSE. 9 xatbosh: tuxumlarni ikki rohib bambuk tayoqlarda «yashirincha» olib kelgan — Xitoy imperatoridan emas.",
        "highlights": [
          "silkworm eggs they had obtained secretly, hidden in hollow bamboo walking sticks"
        ],
        "paraphraseMap": [
          {
            "q": "acquired … from the Chinese emperor",
            "p": "obtained secretly",
            "uz": "yashirincha olingan"
          }
        ]
      },
      "11": {
        "correctAnswerDisplay": "FALSE",
        "en": "FALSE. Paragraph 9: “high-quality Chinese textiles continued to achieve high prices in the West” — only ordinary-grade silk was undercut.",
        "uz": "FALSE. 9 xatbosh: yuqori sifatli xitoy matolari G‘arbda «qimmat narxda sotilishda davom etgan».",
        "highlights": [
          "high-quality Chinese textiles continued to achieve high prices in the West"
        ],
        "paraphraseMap": [
          {
            "q": "price … fell",
            "p": "continued to achieve high prices",
            "uz": "narx tushmagan"
          }
        ]
      },
      "12": {
        "correctAnswerDisplay": "TRUE",
        "en": "TRUE. Paragraph 9: “It was not until the 13th century that Italy began silk production” — the Middle East started around 550 AD.",
        "uz": "TRUE. 9 xatbosh: Yaqin Sharq ~550-yilda boshlagan, Italiya esa faqat «XIII asrda».",
        "highlights": [
          "It was not until the 13th century that Italy began silk production"
        ],
        "paraphraseMap": [
          {
            "q": "several centuries before",
            "p": "Around 550 AD … not until the 13th century",
            "uz": "bir necha asr oldin"
          }
        ]
      },
      "13": {
        "correctAnswerDisplay": "FALSE",
        "en": "FALSE. Paragraph 10: “World silk production approximately doubled during the last 30 years”.",
        "uz": "FALSE. 10 xatbosh: so‘nggi 30 yilda ipak ishlab chiqarish «taxminan ikki baravar oshgan».",
        "highlights": [
          "World silk production approximately doubled during the last 30 years"
        ],
        "paraphraseMap": [
          {
            "q": "declined",
            "p": "approximately doubled",
            "uz": "kamaygan — aksincha"
          }
        ]
      }
    }
  },
  {
    "id": "history-of-the-chicken",
    "title": "The History of the Chicken",
    "subtitle": "The story begins 10,000 years ago in a jungle in Asia and ends today in kitchens all over the world",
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
    "durationMins": 20,
    "difficulty": "Part 1 · Foundation",
    "questionTypesSummary": [
      "True / False / Not Given",
      "Sentence Completion"
    ],
    "paragraphs": [
      {
        "text": "The story begins 10,000 years ago in a jungle in Asia and ends today in kitchens all over the world"
      },
      {
        "text": "Chicken as the universal food of our era, crossing cultural boundaries with ease. With its mild taste and uniform texture, chicken presents a blank canvas for the national flavours of almost any cuisine. However, until the introduction of large-scale industrial production in the 20th century, the economic and nutritional contribution of chickens was small. Chickens were considered as domestic birds that were useful to humanity, but unlike other animals such as the horse or the ox, they did little to change the course of history. Nonetheless, the chicken has inspired contributions to culture, art, cuisine, science and religion over the millennia. Chickens were, and still are, a sacred animal in some cultures. The hen is a worldwide symbol of nurturing and fertility. The rooster is a universal sign of masculinity."
      },
      {
        "text": "The domesticated chicken has a complicated family tree, stretching back 10,000 years. Recent DNA testing has shown that the chicken’s wild ancestor is the red junglefowl. The bird’s resemblance to modern chickens is seen in the red feathers on top of its head, the red flesh around its mouth, and its distinctive call in the morning. The females of this breed protect their eggs in the same way modern-day chickens do, and they make the same clucking sounds. In its habitat, which stretches from northeastern India to the Philippines, the red junglefowl looks on the forest floor for insects, seeds and fruit and flies up to nest in the trees at night. That’s about as much flying as it can manage, a trait that made it relatively easy for humans to capture and domesticate it. But the red junglefowl is not the sole ancestor of the modern chicken. Scientists have identified three closely related species that might have bred with the red junglefowl. Precisely how much genetic material these other birds contributed to the DNA of domesticated chickens is unknown. However, recent research suggests that modern chickens inherited at least one trait, their yellow skin, from the grey junglefowl of southern India."
      },
      {
        "text": "Once chickens were domesticated, cultural contacts, trade, migration and territorial conquest resulted in their introduction to different regions around the world over several thousand years. Chickens arrived in Egypt in around 1750 BC, as fighting birds and additions to zoos. Drawings of the birds decorated royal tombs, which contained the treasures that the kings and queens would take to the afterlife. Yet it would be another 100 years before the bird became popular among ordinary Egyptians."
      },
      {
        "text": "It was in that era that Egyptians mastered the technique of artificial incubation, which freed hens to lay more eggs. This was not easy. Most chicken eggs will hatch in three weeks, but only if the temperature remains at around 38 degrees Celsius. The eggs must also be turned three to five times a day, and the humidity must remain stable at about 55 percent, otherwise physical deformities can result, or the eggs won’t hatch. The Egyptians constructed vast complexes of large rooms, which were essentially ovens, and these were connected to a series of corridors and vents that allowed attendants to regulate the heat from fires. The egg attendants kept their methods a secret from outsiders for centuries."
      },
      {
        "text": "Around the Mediterranean, archaeologists have uncovered chicken bones from about 800 BC. Chickens were a delicacy among the Romans, whose culinary innovations included the omelette, and the practice of stuffing birds for cooking. European farmers began developing methods to fatten the birds, such as feeding them bread which had been soaked in wine. But the chicken’s status in Europe appears to have diminished with the collapse of Rome. In the period after the fall of the Roman Empire, chicken farms vanished and the birds returned to the size they had been 1,000 years earlier."
      },
      {
        "text": "Well into the 20th century chickens, although valued as a source of eggs, played a relatively minor role in diet and the economy. Long after cattle had entered the industrial age of centralized and mechanized large-scale production, chicken production was still mostly a small-scale local enterprise. The breakthrough that made today’s huge bird farms possible was the inclusion of antibiotics, along with a mixture of different vitamins, in the food chickens ate. This allowed chickens to be raised indoors and be protected from cold temperatures and heavy rain as well as predators. This factory farming represents the chicken’s final step in its transformation into a big protein-producing business."
      },
      {
        "text": "Factory farms turning out an increasing amount of chicken have resulted in an increasing demand. Modern chickens are cogs in a system designed to convert grain into protein with staggering efficiency. It takes less than 1 kilogram of feed to produce 400 grams of chicken. By comparison, around 3 kilograms of feed are required to produce 400 grams of beef. A day-old chick can be turned into a 2 kilogram bird in six weeks — half the time it took two generations ago."
      },
      {
        "text": "Chickens also make wonderful pets, as breeders will tell you. They are as colourful as tropical fish but more affectionate, as cute as guinea pigs and better at catching mice than cats. In the USA, exotic and heritage breeds of chicken are being sold for considerable sums of money as the fashion for keeping chickens in the backyard becomes more popular."
      },
      {
        "text": "All in all, the globe-spanning chicken is an epic story of evolutionary, agricultural and culinary success, outnumbering human beings on the planet by nearly three to one."
      }
    ],
    "sections": [
      {
        "id": "chicken-s1",
        "type": "tfng",
        "title": "Questions 1–7",
        "instruction": "Do the following statements agree with the information given in Reading Passage 1? In boxes 1–7 on your answer sheet, write <b>TRUE</b> if the statement agrees with the information, <b>FALSE</b> if the statement contradicts the information, <b>NOT GIVEN</b> if there is no information on this.",
        "tfItems": [
          {
            "id": 1,
            "statement": "Chicken is globally popular because it can be used for different styles of cooking.",
            "answer": "TRUE"
          },
          {
            "id": 2,
            "statement": "Chickens have poor capacity for flight compared to junglefowl.",
            "answer": "FALSE"
          },
          {
            "id": 3,
            "statement": "Scientists believe that the domestic chicken has more than one ancestor.",
            "answer": "TRUE"
          },
          {
            "id": 4,
            "statement": "A modern chicken has the same skin colour as the grey junglefowl.",
            "answer": "TRUE"
          },
          {
            "id": 5,
            "statement": "After the Roman Empire ended, chicken consumption in Europe declined.",
            "answer": "TRUE"
          },
          {
            "id": 6,
            "statement": "Some people criticise the methods involved in factory farming chickens.",
            "answer": "NOT GIVEN"
          },
          {
            "id": 7,
            "statement": "In the USA, fewer people are keeping expensive breeds of chicken at home.",
            "answer": "FALSE"
          }
        ]
      },
      {
        "id": "chicken-s2",
        "type": "sentence",
        "title": "Questions 8–13",
        "instruction": "Complete the sentences below. Choose <b>NO MORE THAN TWO WORDS</b> from the passage for each answer. Write your answers in boxes 8–13 on your answer sheet.",
        "wordLimit": 2,
        "textItems": [
          {
            "id": 8,
            "before": "Chickens were seen as",
            "after": "in some ancient societies, such as in religious or symbolic contexts.",
            "answer": "sacred animals|sacred animal",
            "displayAnswer": "sacred animals"
          },
          {
            "id": 9,
            "before": "The red junglefowl sleeps in trees at night and eats",
            "after": "and small animals during the day.",
            "answer": "insects seeds|insects, seeds|seeds insects|seeds, insects",
            "displayAnswer": "insects seeds"
          },
          {
            "id": 10,
            "before": "In Egypt, chickens were used as both zoo animals and",
            "after": ".",
            "answer": "fighting birds",
            "displayAnswer": "fighting birds"
          },
          {
            "id": 11,
            "before": "The Roman method of cooking chicken included stuffing and making an",
            "after": ".",
            "answer": "omelette|omelet",
            "displayAnswer": "omelette"
          },
          {
            "id": 12,
            "before": "The use of antibiotics and vitamins helped chickens survive",
            "after": "and predators.",
            "answer": "cold temperatures",
            "displayAnswer": "cold temperatures"
          },
          {
            "id": 13,
            "before": "Chicken meat is more efficient to produce than beef, requiring less",
            "after": ".",
            "answer": "feed",
            "displayAnswer": "feed"
          }
        ]
      }
    ],
    "explanations": {
      "1": {
        "correctAnswerDisplay": "TRUE",
        "en": "TRUE. Paragraph 1: chicken “crossing cultural boundaries with ease” and “presents a blank canvas for the national flavours of almost any cuisine” — it suits many different styles of cooking, which is why it is popular everywhere.",
        "uz": "TRUE. 1-xatboshi: tovuq go’shti «deyarli har qanday milliy taomga mos keladigan bo’sh kanvas» — ya’ni turli oshpazlik uslublarida ishlatiladi, shuning uchun hamma joyda mashhur.",
        "highlights": [
          "crossing cultural boundaries with ease",
          "presents a blank canvas for the national flavours of almost any cuisine"
        ],
        "paraphraseMap": [
          {
            "q": "different styles of cooking",
            "p": "the national flavours of almost any cuisine",
            "uz": "deyarli har qanday milliy taom"
          }
        ]
      },
      "2": {
        "correctAnswerDisplay": "FALSE",
        "en": "FALSE. The passage treats the red junglefowl as the poor flier: it “flies up to nest in the trees at night. That’s about as much flying as it can manage”. The ancestor is no better in the air than the modern bird, so the claim that chickens are worse than junglefowl is contradicted. Note: the comparison itself is never stated outright, so some keys give NOT GIVEN here.",
        "uz": "FALSE. Matnda yomon uchadigan qush — qizil junglefowl: «kechasi daraxtga uchib chiqadi, uning ucha oladigani shu». Ya’ni ajdodi ham zamonaviy tovuqdan yaxshi ucholmaydi, demak «tovuqlar junglefowl’dan yomonroq uchadi» degan fikr matnga qarshi. Diqqat: taqqoslash matnda to’g’ridan-to’g’ri aytilmagani uchun ba’zi kalitlarda NOT GIVEN deb beriladi.",
        "highlights": [
          "flies up to nest in the trees at night. That’s about as much flying as it can manage"
        ],
        "paraphraseMap": [
          {
            "q": "poor capacity for flight",
            "p": "about as much flying as it can manage",
            "uz": "ucha oladigani shu"
          }
        ]
      },
      "3": {
        "correctAnswerDisplay": "TRUE",
        "en": "TRUE. “the red junglefowl is not the sole ancestor of the modern chicken. Scientists have identified three closely related species that might have bred with the red junglefowl” — more than one ancestor.",
        "uz": "TRUE. «qizil junglefowl yagona ajdod emas. Olimlar u bilan chatishgan bo’lishi mumkin bo’lgan uchta yaqin turni aniqladi» — bittadan ko’p ajdod.",
        "highlights": [
          "the red junglefowl is not the sole ancestor of the modern chicken. Scientists have identified three closely related species that might have bred with the red junglefowl"
        ],
        "paraphraseMap": [
          {
            "q": "more than one ancestor",
            "p": "not the sole ancestor … three closely related species",
            "uz": "yagona ajdod emas"
          }
        ]
      },
      "4": {
        "correctAnswerDisplay": "TRUE",
        "en": "TRUE. “modern chickens inherited at least one trait, their yellow skin, from the grey junglefowl of southern India” — the same skin colour, inherited from that bird.",
        "uz": "TRUE. «zamonaviy tovuqlar kamida bitta xususiyatni — sariq terisini — janubiy Hindiston kulrang junglefowl’idan olgan».",
        "highlights": [
          "modern chickens inherited at least one trait, their yellow skin, from the grey junglefowl of southern India"
        ],
        "paraphraseMap": [
          {
            "q": "the same skin colour",
            "p": "inherited … their yellow skin",
            "uz": "sariq terisini olgan"
          }
        ]
      },
      "5": {
        "correctAnswerDisplay": "TRUE",
        "en": "TRUE. “the chicken’s status in Europe appears to have diminished with the collapse of Rome”, and after the fall “chicken farms vanished” — consumption went down.",
        "uz": "TRUE. «Rim qulashi bilan tovuqning Yevropadagi o’rni pasaygan», «tovuq fermalari yo’qolib ketdi».",
        "highlights": [
          "the chicken’s status in Europe appears to have diminished with the collapse of Rome",
          "chicken farms vanished"
        ],
        "paraphraseMap": [
          {
            "q": "chicken consumption … declined",
            "p": "status … diminished … chicken farms vanished",
            "uz": "o’rni pasaygan, fermalar yo’qoldi"
          }
        ]
      },
      "6": {
        "correctAnswerDisplay": "NOT GIVEN",
        "en": "NOT GIVEN. Factory farming is described only in terms of how it works and what it produced: “the chicken’s final step in its transformation into a big protein-producing business”. No criticism of its methods is mentioned anywhere.",
        "uz": "NOT GIVEN. Zavod fermerligi faqat qanday ishlashi va natijasi haqida yozilgan; uning usullarini kimdir tanqid qilgani haqida hech narsa yo’q.",
        "highlights": [
          "the chicken’s final step in its transformation into a big protein-producing business"
        ],
        "paraphraseMap": [
          {
            "q": "criticise the methods",
            "p": "(no criticism anywhere in the passage)",
            "uz": "tanqid haqida matnda yo’q"
          }
        ]
      },
      "7": {
        "correctAnswerDisplay": "FALSE",
        "en": "FALSE. The opposite is stated: expensive breeds are “sold for considerable sums of money as the fashion for keeping chickens in the backyard becomes more popular” — more people, not fewer.",
        "uz": "FALSE. Teskarisi aytilgan: qimmat zotlar «hovlida tovuq boqish modasi ommalashgani sari katta pulga sotilmoqda» — odamlar kamaymagan, ko’paygan.",
        "highlights": [
          "sold for considerable sums of money as the fashion for keeping chickens in the backyard becomes more popular"
        ],
        "paraphraseMap": [
          {
            "q": "fewer people are keeping expensive breeds",
            "p": "the fashion … becomes more popular",
            "uz": "moda ommalashmoqda"
          }
        ]
      },
      "8": {
        "correctAnswerDisplay": "sacred animals",
        "en": "sacred animals. “Chickens were, and still are, a sacred animal in some cultures” — the religious and symbolic role the sentence asks about.",
        "uz": "sacred animals. «Tovuqlar ba’zi madaniyatlarda muqaddas hayvon bo’lgan va hanuz shunday».",
        "highlights": [
          "Chickens were, and still are, a sacred animal in some cultures"
        ],
        "paraphraseMap": [
          {
            "q": "in religious or symbolic contexts",
            "p": "a sacred animal in some cultures",
            "uz": "muqaddas hayvon"
          }
        ]
      },
      "9": {
        "correctAnswerDisplay": "insects seeds",
        "en": "insects seeds. The junglefowl “looks on the forest floor for insects, seeds and fruit”; “small animals” in the sentence covers the insects, so the two words needed are insects and seeds.",
        "uz": "insects seeds. Junglefowl «o’rmon yerida hasharot, urug’ va meva izlaydi»; gapdagi «small animals» hasharotlarni anglatadi, demak javob insects seeds.",
        "highlights": [
          "looks on the forest floor for insects, seeds and fruit",
          "insects seeds"
        ],
        "paraphraseMap": [
          {
            "q": "eats … and small animals",
            "p": "looks on the forest floor for insects, seeds and fruit",
            "uz": "hasharot, urug’ va meva izlaydi"
          }
        ]
      },
      "10": {
        "correctAnswerDisplay": "fighting birds",
        "en": "fighting birds. “Chickens arrived in Egypt in around 1750 BC, as fighting birds and additions to zoos” — “additions to zoos” is the zoo-animal use, so the other one is fighting birds.",
        "uz": "fighting birds. «Tovuqlar Misrga mil. av. 1750-yillarda jangovar qush va hayvonot bog’lari uchun kelgan».",
        "highlights": [
          "Chickens arrived in Egypt in around 1750 BC, as fighting birds and additions to zoos",
          "fighting birds"
        ],
        "paraphraseMap": [
          {
            "q": "zoo animals",
            "p": "additions to zoos",
            "uz": "hayvonot bog’lari uchun"
          }
        ]
      },
      "11": {
        "correctAnswerDisplay": "omelette",
        "en": "omelette. The Romans, “whose culinary innovations included the omelette, and the practice of stuffing birds for cooking”.",
        "uz": "omelette. Rimliklarning «oshpazlik yangiliklari orasida omlet bor edi».",
        "highlights": [
          "whose culinary innovations included the omelette, and the practice of stuffing birds for cooking"
        ],
        "paraphraseMap": [
          {
            "q": "The Roman method of cooking",
            "p": "culinary innovations included the omelette",
            "uz": "rimliklarning oshpazlik yangiliklari"
          }
        ]
      },
      "12": {
        "correctAnswerDisplay": "cold temperatures",
        "en": "cold temperatures. Antibiotics and vitamins allowed chickens “to be raised indoors and be protected from cold temperatures and heavy rain as well as predators”.",
        "uz": "cold temperatures. Antibiotik va vitaminlar tovuqlarni «sovuq harorat, kuchli yomg’ir va yirtqichlardan himoyalashga» imkon berdi.",
        "highlights": [
          "to be raised indoors and be protected from cold temperatures and heavy rain as well as predators"
        ],
        "paraphraseMap": [
          {
            "q": "helped chickens survive",
            "p": "be protected from",
            "uz": "himoyalashga imkon berdi"
          }
        ]
      },
      "13": {
        "correctAnswerDisplay": "feed",
        "en": "feed. “It takes less than 1 kilogram of feed to produce 400 grams of chicken. By comparison, around 3 kilograms of feed are required to produce 400 grams of beef” — chicken needs less feed.",
        "uz": "feed. «400 g tovuq uchun 1 kg dan kam yem, 400 g mol go’shti uchun esa 3 kg yem kerak».",
        "highlights": [
          "It takes less than 1 kilogram of feed to produce 400 grams of chicken. By comparison, around 3 kilograms of feed are required to produce 400 grams of beef"
        ],
        "paraphraseMap": [
          {
            "q": "more efficient to produce than beef",
            "p": "less than 1 kilogram … around 3 kilograms … beef",
            "uz": "1 kg dan kam / 3 kg"
          }
        ]
      }
    }
  },
  {
    "id": "origins-of-tennis",
    "title": "The origins of tennis",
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
    "durationMins": 20,
    "difficulty": "Part 1 · Foundation",
    "questionTypesSummary": [
      "True / False / Not Given",
      "Note Completion"
    ],
    "paragraphs": [
      {
        "text": "The game of tennis has a very long history. It is officially still known as ‘lawn tennis’, partly because it was originally only played on grass, and also to distinguish it from the older game known as ‘real tennis’, from which the modern game developed. Some people believe that the ancient Egyptians, Greeks, and Romans played various versions of tennis. No drawings or descriptions of any tennis-like games have been discovered, but a couple of Arabic words dating from ancient Egyptian times are cited as evidence. The theory goes that the name ‘tennis’ is derived from the Egyptian town of Tinnis alongside the Nile, and the word ‘racquet’ evolved from the Arabic word for the palm of the hand, ‘rahat’."
      },
      {
        "text": "Aside from these two Arabic words, there is no other evidence for any form of tennis prior to the year 1000. Most historians believe the origins of the game date back to 11th- and 12th-century France. It is thought that French monks were the first to play a basic game of handball against their monastery buildings, or over a rope strung across a courtyard. Those who dispute more ancient origins argue that the name ‘tennis’ is derived from the French ‘tenez’, which meant something to the effect of ‘take this’, said as one player would serve to the other."
      },
      {
        "text": "This game took on the name ‘jeu de paume’, which means ‘game of the hand or palm’. But as they found playing with bare hands quite uncomfortable, players began using a simple glove, and later either a glove with webbing between the fingers or a solid paddle, similar to the ones used in table tennis today. Wooden racquets were not invented until much later."
      },
      {
        "text": "The French nobility learned the game from the monks, and some accounts report as many as 1,800 tennis courts in France by the 13th century. The game, which remained exclusive to the upper classes, gained more popularity over the 14th and 15th centuries. As it became increasingly fashionable, outdoor courtyards were modified into indoor courts. The game became such a widespread diversion among the aristocracy that both the pope and the French king tried to ban it. By the 16th century, the game had spread to England, where it became known as ‘tennis’. Both kings Henry VII and Henry VIII were avid players who promoted the building of courts, and it also became a very fashionable game among the English upper classes."
      },
      {
        "text": "An example of one of these early ‘real tennis’ courts can be seen at the royal palace of Hampton Court near London. It was built in 1525 and is still used today. Only a handful of such courts remain. It is a tall, narrow indoor court, bearing more resemblance to a squash court than the type of tennis courts we are familiar with today. ‘Real tennis’ is a remarkably fast and difficult game as the ball can be bounced off any of the surfaces, some of which are slanted at odd angles. The net is just over 1.5 metres high at each end, but drops to just under a metre in the middle."
      },
      {
        "text": "Until the 19th century, the ball was either constructed from a wad of hair, wool, or cork wrapped in string and cloth or leather. Then a major development took place when Charles Goodyear invented vulcanisation, a process that allows rubber to withstand heat and cold. This led to the development of rubber tennis balls. During the 1850s, players began to experiment with these new balls, which bounced easily on outdoor grass courts."
      },
      {
        "text": "In 1874 a Welshman, Major Walter C. Wingfield, known as ‘the father of lawn tennis’, had the idea of devising rules, which he published. He also introduced standardised equipment, including racquets, balls, posts, and a net, which he patented and sold in sets. The game quickly became a very popular and sociable open-air pursuit for the English middle classes. People also started playing tennis in countries such as the United States, Russia, India, Canada, and China."
      },
      {
        "text": "However, not all of Wingfield’s ideas ultimately survived. Inspired by his knowledge of Greek, he called his version of tennis ‘Sphairistike’ – a name which never caught on. Interestingly, his original court had the shape of an hourglass, with the net across its narrowest section."
      },
      {
        "text": "A major tennis tournament took place for the first time in Wimbledon, London in 1877, and its organising committee came up with a rectangular court and a modified set of rules that are essentially the same as for the game we know today. The net was still high at the sides, a carryover from the game’s indoor ancestor. But by 1882, the specifications for the size of the court, the equipment, and the rules had evolved to their current form."
      }
    ],
    "sections": [
      {
        "id": "tennis-s1",
        "type": "tfng",
        "title": "Questions 1–6",
        "instruction": "Do the following statements agree with the information given in Reading Passage 1? In boxes 1–6 on your answer sheet write <b>TRUE</b> if the statement agrees with the information, <b>FALSE</b> if the statement contradicts the information, <b>NOT GIVEN</b> if there is no information on this.",
        "tfItems": [
          {
            "id": 1,
            "statement": "There are a few surviving documents which show that a game similar to tennis was played in the ancient world.",
            "answer": "FALSE"
          },
          {
            "id": 2,
            "statement": "An early form of tennis involved players hitting a ball with just their hand.",
            "answer": "TRUE"
          },
          {
            "id": 3,
            "statement": "The game of table tennis developed around the same time as tennis.",
            "answer": "NOT GIVEN"
          },
          {
            "id": 4,
            "statement": "Tennis became popular with all sections of French society in the 14th and 15th centuries.",
            "answer": "FALSE"
          },
          {
            "id": 5,
            "statement": "The indoor courts created in the 14th and 15th centuries were larger than the outdoor courtyards.",
            "answer": "NOT GIVEN"
          },
          {
            "id": 6,
            "statement": "There were attempts to prevent French aristocrats from playing tennis.",
            "answer": "TRUE"
          }
        ]
      },
      {
        "id": "tennis-s2",
        "type": "notes",
        "title": "Questions 7–13",
        "instruction": "Complete the notes below. Choose <b>ONE WORD ONLY</b> from the passage for each answer. Write your answers in boxes 7–13 on your answer sheet.",
        "wordLimit": 1,
        "notesTitle": "The development of tennis in England",
        "noteLines": [
          {
            "indent": true,
            "prefix": "‘Real tennis’ court at Hampton Court: the ball may be hit against the ",
            "qId": 7,
            "suffix": " around the court."
          },
          {
            "indent": true,
            "prefix": "The ",
            "qId": 8,
            "suffix": " is lower in the centre."
          },
          {
            "indent": true,
            "prefix": "1850s: balls made out of ",
            "qId": 9,
            "suffix": " started to be used."
          },
          {
            "indent": true,
            "prefix": "1874, Major Walter C. Wingfield: published written ",
            "qId": 10,
            "suffix": " for the game."
          },
          {
            "indent": true,
            "prefix": "Produced complete sets of tennis ",
            "qId": 11,
            "suffix": " for sale."
          },
          {
            "indent": true,
            "prefix": "Introduced a name for the game which was never adopted, and designed an unusual ",
            "qId": 12,
            "suffix": " for the court."
          },
          {
            "indent": true,
            "prefix": "1877: the first large ",
            "qId": 13,
            "suffix": " was held."
          }
        ],
        "blankAnswers": {
          "7": {
            "answer": "surfaces",
            "displayAnswer": "surfaces"
          },
          "8": {
            "answer": "net",
            "displayAnswer": "net"
          },
          "9": {
            "answer": "rubber",
            "displayAnswer": "rubber"
          },
          "10": {
            "answer": "rules",
            "displayAnswer": "rules"
          },
          "11": {
            "answer": "equipment",
            "displayAnswer": "equipment"
          },
          "12": {
            "answer": "shape",
            "displayAnswer": "shape"
          },
          "13": {
            "answer": "tournament",
            "displayAnswer": "tournament"
          }
        }
      }
    ],
    "explanations": {
      "1": {
        "correctAnswerDisplay": "FALSE",
        "en": "FALSE. The passage states the opposite: “No drawings or descriptions of any tennis-like games have been discovered”. The only evidence offered is two Arabic words, not documents showing the game being played.",
        "uz": "FALSE. Matn aksini aytadi: «Tennisga o’xshash o’yinlar haqida hech qanday rasm yoki tavsif topilmagan». Yagona dalil — ikkita arabcha so’z.",
        "highlights": [
          "No drawings or descriptions of any tennis-like games have been discovered"
        ],
        "paraphraseMap": [
          {
            "q": "a few surviving documents",
            "p": "no drawings or descriptions … have been discovered",
            "uz": "hech qanday rasm yoki tavsif topilmagan"
          }
        ]
      },
      "2": {
        "correctAnswerDisplay": "TRUE",
        "en": "TRUE. The game was called jeu de paume, ‘game of the hand or palm’, and players turned to gloves only “as they found playing with bare hands quite uncomfortable” — so at first the hand alone was used.",
        "uz": "TRUE. O’yin jeu de paume — «qo’l yoki kaft o’yini» deb atalgan; qo’lqopga faqat «yalang qo’l bilan o’ynash noqulay bo’lgani uchun» o’tilgan.",
        "highlights": [
          "jeu de paume",
          "as they found playing with bare hands quite uncomfortable"
        ],
        "paraphraseMap": [
          {
            "q": "hitting a ball with just their hand",
            "p": "game of the hand or palm",
            "uz": "qo’l yoki kaft o’yini"
          }
        ]
      },
      "3": {
        "correctAnswerDisplay": "NOT GIVEN",
        "en": "NOT GIVEN. Table tennis appears only as a comparison: the paddle was “similar to the ones used in table tennis today”. When table tennis itself developed is never mentioned.",
        "uz": "NOT GIVEN. Stol tennisi faqat taqqoslash uchun eslatiladi; uning qachon paydo bo’lgani aytilmagan.",
        "highlights": [
          "similar to the ones used in table tennis today"
        ],
        "paraphraseMap": [
          {
            "q": "developed around the same time",
            "p": "similar to the ones used in table tennis today",
            "uz": "bugungi stol tennisidagiga o’xshash"
          }
        ]
      },
      "4": {
        "correctAnswerDisplay": "FALSE",
        "en": "FALSE. “The game, which remained exclusive to the upper classes”, gained popularity in those two centuries — the opposite of all sections of society.",
        "uz": "FALSE. «O’yin yuqori tabaqaga xos bo’lib qolgan» — jamiyatning barcha qatlamlariga emas.",
        "highlights": [
          "The game, which remained exclusive to the upper classes"
        ],
        "paraphraseMap": [
          {
            "q": "all sections of French society",
            "p": "remained exclusive to the upper classes",
            "uz": "yuqori tabaqaga xos bo’lib qolgan"
          }
        ]
      },
      "5": {
        "correctAnswerDisplay": "NOT GIVEN",
        "en": "NOT GIVEN. We are told only that “outdoor courtyards were modified into indoor courts”. Nothing is said about the size of either.",
        "uz": "NOT GIVEN. Faqat hovlilar yopiq kortlarga aylantirilgani aytiladi; o’lchamlari haqida hech narsa yo’q.",
        "highlights": [
          "outdoor courtyards were modified into indoor courts"
        ],
        "paraphraseMap": [
          {
            "q": "were larger than the outdoor courtyards",
            "p": "outdoor courtyards were modified into indoor courts",
            "uz": "hovlilar yopiq kortlarga aylantirilgan"
          }
        ]
      },
      "6": {
        "correctAnswerDisplay": "TRUE",
        "en": "TRUE. The game was so popular among the aristocracy that “both the pope and the French king tried to ban it”.",
        "uz": "TRUE. O’yin shu qadar ommalashganki, «papa ham, Fransiya qiroli ham uni taqiqlashga uringan».",
        "highlights": [
          "both the pope and the French king tried to ban it"
        ],
        "paraphraseMap": [
          {
            "q": "attempts to prevent … from playing",
            "p": "tried to ban it",
            "uz": "taqiqlashga urinishgan"
          }
        ]
      },
      "7": {
        "correctAnswerDisplay": "surfaces",
        "en": "surfaces. Real tennis is fast and difficult “as the ball can be bounced off any of the surfaces, some of which are slanted at odd angles”.",
        "uz": "surfaces. «To’pni istalgan sirtdan qaytarish mumkin», ba’zilari g’alati burchak ostida qiya.",
        "highlights": [
          "as the ball can be bounced off any of the surfaces, some of which are slanted at odd angles"
        ],
        "paraphraseMap": [
          {
            "q": "may be hit against the … around the court",
            "p": "bounced off any of the surfaces",
            "uz": "istalgan sirtdan qaytadi"
          }
        ]
      },
      "8": {
        "correctAnswerDisplay": "net",
        "en": "net. “The net is just over 1.5 metres high at each end, but drops to just under a metre in the middle” — lower in the centre.",
        "uz": "net. «To’r ikki chetida 1,5 metrdan sal baland, o’rtada esa bir metrdan pastroq».",
        "highlights": [
          "The net is just over 1.5 metres high at each end, but drops to just under a metre in the middle"
        ],
        "paraphraseMap": [
          {
            "q": "lower in the centre",
            "p": "drops to just under a metre in the middle",
            "uz": "o’rtada bir metrdan pastroq"
          }
        ]
      },
      "9": {
        "correctAnswerDisplay": "rubber",
        "en": "rubber. Goodyear’s vulcanisation “led to the development of rubber tennis balls”, which players took up during the 1850s.",
        "uz": "rubber. Vulkanizatsiya «kauchuk tennis to’plari yaratilishiga olib keldi».",
        "highlights": [
          "led to the development of rubber tennis balls"
        ],
        "paraphraseMap": [
          {
            "q": "balls made out of …",
            "p": "the development of rubber tennis balls",
            "uz": "kauchuk to’plar"
          }
        ]
      },
      "10": {
        "correctAnswerDisplay": "rules",
        "en": "rules. In 1874 Wingfield “had the idea of devising rules, which he published”.",
        "uz": "rules. 1874-yilda Wingfield «qoidalar tuzib, ularni nashr etgan».",
        "highlights": [
          "had the idea of devising rules, which he published"
        ],
        "paraphraseMap": [
          {
            "q": "published written …",
            "p": "devising rules, which he published",
            "uz": "qoidalar tuzib nashr etgan"
          }
        ]
      },
      "11": {
        "correctAnswerDisplay": "equipment",
        "en": "equipment. “He also introduced standardised equipment, including racquets, balls, posts, and a net, which he patented and sold in sets”.",
        "uz": "equipment. «U standart jihozlarni — raketka, to’p, ustun va to’rni — joriy etib, to’plam holida sotgan».",
        "highlights": [
          "He also introduced standardised equipment, including racquets, balls, posts, and a net, which he patented and sold in sets"
        ],
        "paraphraseMap": [
          {
            "q": "complete sets of tennis … for sale",
            "p": "standardised equipment … sold in sets",
            "uz": "to’plam holida sotilgan standart jihozlar"
          }
        ]
      },
      "12": {
        "correctAnswerDisplay": "shape",
        "en": "shape. “his original court had the shape of an hourglass, with the net across its narrowest section” — an unusual shape.",
        "uz": "shape. «Uning dastlabki korti qum soati shaklida bo’lgan».",
        "highlights": [
          "his original court had the shape of an hourglass, with the net across its narrowest section"
        ],
        "paraphraseMap": [
          {
            "q": "an unusual … for the court",
            "p": "the shape of an hourglass",
            "uz": "qum soati shakli"
          }
        ]
      },
      "13": {
        "correctAnswerDisplay": "tournament",
        "en": "tournament. “A major tennis tournament took place for the first time in Wimbledon, London in 1877”.",
        "uz": "tournament. «Birinchi yirik tennis turniri 1877-yilda Uimbldonda o’tkazilgan».",
        "highlights": [
          "A major tennis tournament took place for the first time in Wimbledon, London in 1877"
        ],
        "paraphraseMap": [
          {
            "q": "the first large … was held",
            "p": "a major tennis tournament took place for the first time",
            "uz": "birinchi yirik turnir"
          }
        ]
      }
    }
  },
  {
    "id": "lean-production",
    "title": "Lean Production – innovation in manufacturing systems",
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
    "durationMins": 20,
    "difficulty": "Part 2 · Standard",
    "questionTypesSummary": [
      "Matching Headings",
      "Note Completion"
    ],
    "paragraphs": [
      {
        "letter": "A",
        "text": "After the First World War, car makers Henry Ford and Arthur Sloan of General Motors moved world manufacturing from centuries of craft production into the age of mass production. Largely as a result of this, the United States soon dominated the world economy. After the Second World War, and approximately a hundred years after Japan opened up to the modern world, Eiji Toyoda and Taiichi Ohno pioneered the concept of lean production at the Toyota car company. And now, although superimposing the method on existing mass production systems causes pain and upheaval, manufacturers around the world are trying to embrace this innovative system."
      },
      {
        "letter": "B",
        "text": "Perhaps the best way to describe lean production is to compare it with the two other major manufacturing systems: craft production and mass production. The craft producer uses highly skilled workers and simple but flexible tools to make exactly what the customer asks for – one item at a time. A present day example of this method is the customised production of a few exotic sports cars. The concept of craft production remains very popular, but the problem with it is obvious. Goods produced by the craft method – as cars once exclusively were – cost too much for most of us to afford. So at the beginning of the twentieth century, mass production was developed as an alternative method. The mass producer uses narrowly skilled professionals to design products which are then made by unskilled or semi-skilled workers, using expensive, single-purpose machines. These churn out standardised products in very high volumes. Because the machinery costs so much, and is so intolerant of disruption, the mass producer keeps standard designs in production for as long as possible. The result is that the customer gets lower costs, but at the expense of variety, and by means of work methods which most employees find boring and dispiriting. By contrast, the lean production system combines the advantages of craft and mass production, while avoiding the high cost of the former and the rigidity of the latter. Towards this end, companies appoint teams of multi-skilled workers to all levels of the organisation, and use highly flexible and increasingly automated machines to produce goods in enormous volume and variety."
      },
      {
        "letter": "C",
        "text": "Lean production is so called because, compared with mass production, it uses less of everything – half the human effort in the factory, half the manufacturing space, half the investment in tools, and half the engineering hours to develop the new product. It also results in far fewer defects."
      },
      {
        "letter": "D",
        "text": "Perhaps the most striking contrast between mass and lean production systems lies in their production standards. Mass producers set a limited goal for themselves: ‘good enough’, which translates into an acceptable number of defects, a maximum acceptable number of inventories, and a narrow range of standardised products. Lean producers, on the other hand, are unwilling to compromise standards in any of these areas."
      },
      {
        "letter": "E",
        "text": "Although cost reduction is the primary objective of the lean production system, it must meet three other intermediate objectives in order to achieve this: quantity control, quality assurance and respect for humanity. Firstly, the system must be able to adapt to daily and monthly fluctuations in demand. Secondly, each separate process must supply only good units to the subsequent process. Thirdly, in as far as the system uses human resources to attain its cost objectives, respect for human needs must be cultivated. It should be emphasised that none of these three objectives can be achieved separately."
      },
      {
        "letter": "F",
        "text": "The continuous flow of lean manufacturing production relies on two practical mechanisms: just-in-time and autonomation. Just-in-time means, for example, that in the process of assembling the parts to build a car, components from the preceding process should arrive at the next part of the line at exactly the right time and in the correct quantities. If just-in-time is fully realised throughout the company, then superfluous inventories are completely eliminated from the factory, making stores or warehouses unnecessary. However, relying solely on a central planning approach to control schedules for all stages of the production process simultaneously is very difficult in the case of cars, which consist of thousands of parts. So the lean system looks at the production flow in reverse; in other words, employees go to the preceding process to withdraw the necessary quantity of units at the appropriate time. The preceding process must produce only sufficient quantities of units to replace those that have been withdrawn, and in turn withdraws the requisite number of components from the process that precedes it."
      },
      {
        "letter": "G",
        "text": "Autonomation is the automatic checking for abnormalities in the production process. In order to realise just-in-time perfectly, only units which are in perfect condition must be allowed to flow to the next process, and this flow must be regular and uninterrupted. In other words, quality control must coexist with just-in-time procedures throughout the system. Autonomation involves building in a mechanism to prevent the multiplication of defects in machines or product lines. For example, in Toyota factories almost all the machines have been fitted with stopping devices, and the concept of autonomation has been extended to manual production lines. If something abnormal happens there, the worker pushes a button to stop the whole line, and lights, which are hung so high in the factory that they are visible to everyone, indicate the position of the problem."
      }
    ],
    "sections": [
      {
        "id": "lean-s1",
        "type": "matching-headings",
        "title": "Questions 14–20",
        "instruction": "Reading Passage 2 has seven paragraphs, <b>A–G</b>. Choose the correct heading for each paragraph from the list of headings below. Write the correct number, <b>i–x</b>, in boxes 14–20 on your answer sheet.",
        "headings": [
          {
            "id": "i",
            "text": "Global resistance to lean manufacturing"
          },
          {
            "id": "ii",
            "text": "The historical context"
          },
          {
            "id": "iii",
            "text": "Procedures for controlling quality"
          },
          {
            "id": "iv",
            "text": "The pros and cons of different production systems"
          },
          {
            "id": "v",
            "text": "The impact on profits"
          },
          {
            "id": "vi",
            "text": "Procedures for controlling supply"
          },
          {
            "id": "vii",
            "text": "The origin of the term"
          },
          {
            "id": "viii",
            "text": "A crucial difference in levels of quality"
          },
          {
            "id": "ix",
            "text": "Working conditions"
          },
          {
            "id": "x",
            "text": "Interdependent strategies for controlling expenditure"
          }
        ],
        "headingSlots": [
          {
            "letter": "A",
            "qNum": 14,
            "answer": "ii"
          },
          {
            "letter": "B",
            "qNum": 15,
            "answer": "iv"
          },
          {
            "letter": "C",
            "qNum": 16,
            "answer": "vii"
          },
          {
            "letter": "D",
            "qNum": 17,
            "answer": "viii"
          },
          {
            "letter": "E",
            "qNum": 18,
            "answer": "x"
          },
          {
            "letter": "F",
            "qNum": 19,
            "answer": "vi"
          },
          {
            "letter": "G",
            "qNum": 20,
            "answer": "iii"
          }
        ]
      },
      {
        "id": "lean-s2",
        "type": "notes",
        "title": "Questions 21–26",
        "instruction": "Complete the sentences below. Choose <b>NO MORE THAN THREE WORDS</b> from the passage for each answer. Write your answers in boxes 21–26 on your answer sheet.",
        "wordLimit": 3,
        "noteLines": [
          {
            "indent": true,
            "prefix": "A small number of unusual cars are still produced by the ",
            "qId": 21,
            "suffix": " method."
          },
          {
            "indent": true,
            "prefix": "Lean production requires staff who are ",
            "qId": 22,
            "suffix": " ."
          },
          {
            "indent": true,
            "prefix": "Lean production employs fewer people, and uses less ",
            "qId": 23,
            "suffix": " , equipment and time."
          },
          {
            "indent": true,
            "prefix": "Storage facilities are not needed if a procedure known as ",
            "qId": 24,
            "suffix": " is implemented in the lean production method."
          },
          {
            "indent": true,
            "prefix": "Autonomation is a procedure for spotting any ",
            "qId": 25,
            "suffix": " in the products on a production line."
          },
          {
            "indent": true,
            "prefix": "At Toyota factories, ",
            "qId": 26,
            "suffix": " are suspended above manual production lines in order to show where production has to be halted."
          }
        ],
        "blankAnswers": {
          "21": {
            "answer": "craft",
            "displayAnswer": "craft"
          },
          "22": {
            "answer": "multi-skilled|multi skilled|multiskilled",
            "displayAnswer": "multi-skilled"
          },
          "23": {
            "answer": "manufacturing space",
            "displayAnswer": "manufacturing space"
          },
          "24": {
            "answer": "just-in-time|just in time",
            "displayAnswer": "just-in-time"
          },
          "25": {
            "answer": "abnormalities",
            "displayAnswer": "abnormalities"
          },
          "26": {
            "answer": "lights",
            "displayAnswer": "lights"
          }
        }
      }
    ],
    "explanations": {
      "14": {
        "correctAnswerDisplay": "ii",
        "en": "ii. Paragraph A is a history: Ford and Sloan “moved world manufacturing from centuries of craft production into the age of mass production”, then Toyoda and Ohno pioneered lean production. That is the historical context.",
        "uz": "ii. A xatboshi tarix haqida: Ford va Sloan «jahon ishlab chiqarishini hunarmandchilikdan ommaviy ishlab chiqarish davriga olib o’tdi», keyin Toyoda va Ohno lean tizimini boshlab berdi.",
        "highlights": [
          "moved world manufacturing from centuries of craft production into the age of mass production"
        ],
        "paraphraseMap": [
          {
            "q": "the historical context",
            "p": "after the First World War … after the Second World War",
            "uz": "Birinchi va Ikkinchi jahon urushidan keyin"
          }
        ]
      },
      "15": {
        "correctAnswerDisplay": "iv",
        "en": "iv. Paragraph B weighs the three systems against each other — craft costs too much, mass production costs variety and morale, and “the lean production system combines the advantages of craft and mass production”. Pros and cons throughout.",
        "uz": "iv. B xatboshi uchala tizimni qiyoslaydi: hunarmandchilik qimmat, ommaviy ishlab chiqarish xilma-xillikni yo’qotadi, lean esa «ikkalasining afzalliklarini birlashtiradi».",
        "highlights": [
          "the lean production system combines the advantages of craft and mass production"
        ],
        "paraphraseMap": [
          {
            "q": "pros and cons",
            "p": "combines the advantages … while avoiding the high cost",
            "uz": "afzalliklarni birlashtirib, qimmatchilikdan qochadi"
          }
        ]
      },
      "16": {
        "correctAnswerDisplay": "vii",
        "en": "vii. Paragraph C explains the name: “Lean production is so called because, compared with mass production, it uses less of everything”.",
        "uz": "vii. C xatboshi nomning kelib chiqishini tushuntiradi: «u hamma narsadan kamroq ishlatgani uchun shunday ataladi».",
        "highlights": [
          "Lean production is so called because, compared with mass production, it uses less of everything"
        ],
        "paraphraseMap": [
          {
            "q": "the origin of the term",
            "p": "is so called because",
            "uz": "shuning uchun shunday ataladi"
          }
        ]
      },
      "17": {
        "correctAnswerDisplay": "viii",
        "en": "viii. Paragraph D: “Perhaps the most striking contrast between mass and lean production systems lies in their production standards” — mass producers accept ‘good enough’, lean producers do not.",
        "uz": "viii. D xatboshi: «eng yaqqol farq ishlab chiqarish standartlarida» — ommaviy ishlab chiqaruvchilar «yetarlicha yaxshi»ga rozi, lean esa yo’q.",
        "highlights": [
          "Perhaps the most striking contrast between mass and lean production systems lies in their production standards"
        ],
        "paraphraseMap": [
          {
            "q": "a crucial difference in levels of quality",
            "p": "the most striking contrast … in their production standards",
            "uz": "ishlab chiqarish standartlaridagi farq"
          }
        ]
      },
      "18": {
        "correctAnswerDisplay": "x",
        "en": "x. Paragraph E: cost reduction is the primary objective, but “it must meet three other intermediate objectives in order to achieve this”, and “none of these three objectives can be achieved separately” — interdependent strategies for controlling spending.",
        "uz": "x. E xatboshi: asosiy maqsad xarajatni kamaytirish, lekin buning uchun «yana uchta oraliq maqsadga erishish kerak» va ular bir-birisiz amalga oshmaydi.",
        "highlights": [
          "it must meet three other intermediate objectives in order to achieve this",
          "none of these three objectives can be achieved separately"
        ],
        "paraphraseMap": [
          {
            "q": "interdependent strategies",
            "p": "none of these three objectives can be achieved separately",
            "uz": "uchala maqsad alohida amalga oshmaydi"
          }
        ]
      },
      "19": {
        "correctAnswerDisplay": "vi",
        "en": "vi. Paragraph F is about just-in-time: “components from the preceding process should arrive at the next part of the line at exactly the right time and in the correct quantities” — controlling supply.",
        "uz": "vi. F xatboshi just-in-time haqida: «qismlar keyingi bosqichga aynan kerakli vaqtda va miqdorda yetib kelishi kerak» — ta’minotni boshqarish.",
        "highlights": [
          "components from the preceding process should arrive at the next part of the line at exactly the right time and in the correct quantities"
        ],
        "paraphraseMap": [
          {
            "q": "controlling supply",
            "p": "arrive at the next part of the line at exactly the right time",
            "uz": "aynan kerakli vaqtda yetib keladi"
          }
        ]
      },
      "20": {
        "correctAnswerDisplay": "iii",
        "en": "iii. Paragraph G is about autonomation, where “quality control must coexist with just-in-time procedures throughout the system”.",
        "uz": "iii. G xatboshi avtonomatsiya haqida: «sifat nazorati just-in-time bilan birga yurishi kerak».",
        "highlights": [
          "quality control must coexist with just-in-time procedures throughout the system"
        ],
        "paraphraseMap": [
          {
            "q": "controlling quality",
            "p": "quality control must coexist with just-in-time",
            "uz": "sifat nazorati birga yurishi kerak"
          }
        ]
      },
      "21": {
        "correctAnswerDisplay": "craft",
        "en": "craft. Paragraph B: “A present day example of this method is the customised production of a few exotic sports cars”, and the method being described is craft production.",
        "uz": "craft. B xatboshi: «bugungi misol — bir nechta ekzotik sport avtomobilining buyurtma asosida ishlab chiqarilishi».",
        "highlights": [
          "A present day example of this method is the customised production of a few exotic sports cars"
        ],
        "paraphraseMap": [
          {
            "q": "a small number of unusual cars",
            "p": "a few exotic sports cars",
            "uz": "bir nechta ekzotik sport avtomobili"
          }
        ]
      },
      "22": {
        "correctAnswerDisplay": "multi-skilled",
        "en": "multi-skilled. Paragraph B: “companies appoint teams of multi-skilled workers to all levels of the organisation”.",
        "uz": "multi-skilled. B xatboshi: «kompaniyalar barcha bosqichlarga ko’p ko’nikmali ishchilar jamoasini tayinlaydi».",
        "highlights": [
          "companies appoint teams of multi-skilled workers to all levels of the organisation"
        ],
        "paraphraseMap": [
          {
            "q": "staff who are …",
            "p": "teams of multi-skilled workers",
            "uz": "ko’p ko’nikmali ishchilar"
          }
        ]
      },
      "23": {
        "correctAnswerDisplay": "manufacturing space",
        "en": "manufacturing space. Paragraph C: lean production uses “half the human effort in the factory, half the manufacturing space, half the investment in tools, and half the engineering hours” — people, space, equipment, time.",
        "uz": "manufacturing space. C xatboshi: lean «zavoddagi mehnatning yarmi, ishlab chiqarish maydonining yarmi»ni ishlatadi.",
        "highlights": [
          "half the human effort in the factory, half the manufacturing space, half the investment in tools, and half the engineering hours"
        ],
        "paraphraseMap": [
          {
            "q": "uses less …, equipment and time",
            "p": "half the manufacturing space, half the investment in tools",
            "uz": "maydon va asboblarning yarmi"
          }
        ]
      },
      "24": {
        "correctAnswerDisplay": "just-in-time",
        "en": "just-in-time. Paragraph F: if just-in-time is fully realised, “superfluous inventories are completely eliminated from the factory, making stores or warehouses unnecessary”.",
        "uz": "just-in-time. F xatboshi: just-in-time to’liq joriy etilsa, «ombor va saqlash joylari keraksiz bo’lib qoladi».",
        "highlights": [
          "superfluous inventories are completely eliminated from the factory, making stores or warehouses unnecessary"
        ],
        "paraphraseMap": [
          {
            "q": "storage facilities are not needed",
            "p": "making stores or warehouses unnecessary",
            "uz": "omborlar keraksiz bo’ladi"
          }
        ]
      },
      "25": {
        "correctAnswerDisplay": "abnormalities",
        "en": "abnormalities. Paragraph G opens: “Autonomation is the automatic checking for abnormalities in the production process”.",
        "uz": "abnormalities. G xatboshi boshi: «Avtonomatsiya — ishlab chiqarishdagi nosozliklarni avtomatik tekshirish».",
        "highlights": [
          "Autonomation is the automatic checking for abnormalities in the production process"
        ],
        "paraphraseMap": [
          {
            "q": "spotting any … in the products",
            "p": "automatic checking for abnormalities",
            "uz": "nosozliklarni avtomatik tekshirish"
          }
        ]
      },
      "26": {
        "correctAnswerDisplay": "lights",
        "en": "lights. Paragraph G: “lights, which are hung so high in the factory that they are visible to everyone, indicate the position of the problem”.",
        "uz": "lights. G xatboshi: «hammaga ko’rinadigan balandlikka osilgan chiroqlar muammo joyini ko’rsatadi».",
        "highlights": [
          "lights, which are hung so high in the factory that they are visible to everyone, indicate the position of the problem"
        ],
        "paraphraseMap": [
          {
            "q": "are suspended above manual production lines",
            "p": "hung so high in the factory that they are visible to everyone",
            "uz": "hammaga ko’rinadigan balandlikka osilgan"
          }
        ]
      }
    }
  },
  {
    "id": "marine-diversity",
    "title": "Marine Diversity",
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
    "durationMins": 20,
    "difficulty": "Part 3 · Advanced",
    "questionTypesSummary": [
      "Matching Information",
      "Choose Three Letters",
      "Summary Completion"
    ],
    "heroImage": "/assets/reading/marine-hero.jpg",
    "paragraphs": [
      {
        "text": "Everybody knows that global fish stocks are heading for collapse, That is why governments try to limit the amount of fish taken out of the sea. But recent research suggests that the world is going about it in the wrong way - that fish stocks would fare better if effort were made to protect entire ecosystems rather than individual species."
      },
      {
        "letter": "A",
        "text": "There is plenty of data to prove the importance of diversity on dry land until recently. However, there was little evidence that the same was the case in the oceans, which make up 90% of the biosphere, and on which a billion people rely for their livelihoods. In order to establish whether diversity matters in the sea, as well as on land, 11 marine biologists and three economists have spent the past three years crunching all the numbers they could lay their hands on. These ranged from the current United Nations Food and Agriculture Organization's database, to information hundreds of years old, gleaned from kitchen records and archaeology. The results of their comprehensive analysis have been published in a report in the journal Science."
      },
      {
        "letter": "B",
        "text": "According to this report, marine biodiversity matters because it is variety per se that delivers services - such as maintaining water quality and processing nutrients to humans. as well as the goods people reap from the sea. It also ensures these goods and services recover relatively rapidly after an accident or natural disturbance. The report is silent on exactly how biodiversity protects these things - merely showing that it does. Earlier work though has shown some possible mechanisms. One example from a study in Jamaica showed that continually removing algae-grazers from a reef allowed the algae to overwhelm the coral."
      },
      {
        "letter": "C",
        "text": "The most recent study which is referred to in the report was led by Dr Boris Worm of Dalhousie University, in Halifax, Canada, Dr Worm divided the available material into four separate sets. He and his team of marine ecologists found the same results from different sets of data, in different types of marine ecosystems and at different scales. In the first set. the team re-examined 32 small-scale experiments in which researchers had altered the variety of sea life and recorded what happened. Overall, each of the six ecosystem processes examined - which included the maintenance of stability and the improvement of water quality-worked better when there were more species than when there were fewer. This is not as obvious as it may seem. Until now, some scientists have thought that many individuals of the same species with certain talents could perform specific tasks better than the same number of individuals from different species. For example, one type of seagrass may process nutrients more effectively than other types, so a bed devoted entirely to the talented seagrass might be expected to conduct the processing better than a mixed area. Dr Worm's research suggests this is not so."
      },
      {
        "letter": "D",
        "text": "Secondly, Dr Worm considered a set of data about estuaries, areas where rivers meet the sea. Although marine extinctions are uncovered slowly on a global scale, local disappearances in estuaries are much more readily apparent. In the study, they collected long-term records from the last 2000 years from 12 coastal areas in Europe and North America, including information on the Roman elimination of the Dalmatian pelican from the Wadden Sea and the removal of the Atlantic sturgeon from Chesapeake Bay and Delaware Bay. Analysing this data revealed, for example, that estuaries and coastlines are less able to maintain water quality as the number of species falls. People desert the beaches, coastlines become more liable to flooding and blooms of algae are more likely to gain a footing."
      },
      {
        "letter": "E",
        "text": "This theory regarding water quality was tested on a third set of data - records kept by the United Nations from 1950 to 2003 of the fish and invertebrates caught in large expanses of the ocean all around the world. This data makes up 83% of all records of all catches of fish over the past half-century. Dr Worm and his colleagues discovered that the more species an ocean region has, the more robustly it seems to cope with over-exploitation."
      },
      {
        "letter": "F",
        "text": "The findings suggest that governments should rethink the way they try to control fisheries. Marine reserves are common in the tropics, but policymakers in temperate countries tend to focus on one species at a time to control numbers of that species caught. They might do better to spend more time thinking about ecosystems and less haggling over fishing quotas. Some governments claim to have already come round to the idea. In America, Britain and Canada, officials are considering how to redraft fisheries policy. Scientists hope that the move will push the inevitable compromise between their proposals and fishermen's aspirations closer to their way."
      },
      {
        "letter": "G",
        "text": "Dr Worm's fourth analysis showed that the damage could be reversed. In it, he pooled data from areas where fishing had been banned, either because stocks had collapsed or because the space had been designated as a marine reserve. These included Georges Bank off the east coast of America and Canada, where disastrous overfishing for cod threatened to cause the collapse of stocks. On average, the number of species in the 44 sites increased by 23% after the ban. In the areas around the protected regions fishermen reported catching, on average four times as many fish per trip as previously. The researchers also examined whether the recovery was sufficient to make the protected areas more resilient to storms and changes in temperature, but the results were not statistically significant, Dr Worm concludes that unless urgent measures are taken, commercial fish stocks will collapse completely by 2048. The date may be spuriously precise, but the danger is there."
      }
    ],
    "sections": [
      {
        "id": "marine-s1",
        "type": "matching-grid",
        "title": "Questions 27–31",
        "instruction": "Reading Passage 3 has seven paragraphs, A - G<br>Which paragraph contains the following information?<br>Write the correct letter, A - G, in boxes 27-31 on your answer sheet",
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
            "id": 27,
            "statement": "mention of the area of the world covered by seas",
            "answer": "A"
          },
          {
            "id": 28,
            "statement": "a recommendation regarding future planning of an industry that is reliant on the sea",
            "answer": "F"
          },
          {
            "id": 29,
            "statement": "findings that contradict existing beliefs about marine life diversity",
            "answer": "C"
          },
          {
            "id": 30,
            "statement": "a reference to something that has not been stated in the new research",
            "answer": "B"
          },
          {
            "id": 31,
            "statement": "an effect of changes in marine life on human use of seaside areas.",
            "answer": "D"
          }
        ]
      },
      {
        "id": "marine-s2",
        "type": "mcq-multi",
        "title": "Questions 32–34",
        "instruction": "Choose <b>THREE</b> letters, A-G.<br>Write the correct letters in boxes 32-34 on your answer sheet.",
        "multiItems": [
          {
            "questionIds": [
              32,
              33,
              34
            ],
            "prompt": "Which THREE of the following statements are true of the research led by Dr Worm?",
            "maxSelect": 3,
            "options": [
              {
                "letter": "A",
                "text": "It relied on data produced specifically for the study"
              },
              {
                "letter": "B",
                "text": "It produced consistent results from all sets of data that were analysed."
              },
              {
                "letter": "C",
                "text": "The availability of research personnel limited the areas that could be studied"
              },
              {
                "letter": "D",
                "text": "It found that the greater the number of species, the better it is for the marine ecology."
              },
              {
                "letter": "E",
                "text": "It took into account historical data."
              },
              {
                "letter": "F",
                "text": "It took considerable time for the researchers to obtain fish from all over the Globe for the study."
              },
              {
                "letter": "G",
                "text": "Marine reserves were established in the tropics as a result."
              }
            ],
            "answers": [
              "B",
              "D",
              "E"
            ]
          }
        ]
      },
      {
        "id": "marine-s3",
        "type": "notes",
        "title": "Questions 35–40",
        "instruction": "Complete the summary below.<br>Choose <b>ONE WORD ONLY</b> from the passage for each answer Write your answers in boxes 35-40 on your answer sheet.",
        "wordLimit": 1,
        "noteLines": [
          {
            "indent": true,
            "prefix": "The findings of Dr Worm's research"
          },
          {
            "indent": true,
            "prefix": "Dr Worm's research has implications for governments who have the responsibility to manage ",
            "qId": 35,
            "suffix": " ."
          },
          {
            "indent": true,
            "prefix": "More attention should be paid to ",
            "qId": 36,
            "suffix": " and biodiversity rather than to protecting particular species."
          },
          {
            "indent": true,
            "prefix": "In fact any agreement between fishermen and marine scientists is likely to be a ",
            "qId": 37,
            "suffix": " ."
          },
          {
            "indent": true,
            "prefix": "Worm's fourth analysis demonstrated that restricting fishing in an area can allow any negative impacts from species loss to be ",
            "qId": 38,
            "suffix": " ."
          },
          {
            "indent": true,
            "prefix": "But it is not clear whether an area that has been ",
            "qId": 39,
            "suffix": " is then less at risk from climate and weather alterations."
          },
          {
            "indent": true,
            "prefix": "If no action is taken, Dr Worm predicts that within 50 years there will be a total ",
            "qId": 40,
            "suffix": " of fish stocks."
          }
        ],
        "blankAnswers": {
          "35": {
            "answer": "fisheries",
            "displayAnswer": "fisheries"
          },
          "36": {
            "answer": "ecosystems",
            "displayAnswer": "ecosystems"
          },
          "37": {
            "answer": "compromise",
            "displayAnswer": "compromise"
          },
          "38": {
            "answer": "reversed",
            "displayAnswer": "reversed"
          },
          "39": {
            "answer": "protected",
            "displayAnswer": "protected"
          },
          "40": {
            "answer": "collapse",
            "displayAnswer": "collapse"
          }
        }
      }
    ],
    "explanations": {
      "27": {
        "correctAnswerDisplay": "A",
        "en": "A. This information is in paragraph A: “These ranged from the current United Nations Food and Agriculture Organization's database, to information hundreds of years old, gleaned from kitchen records and archaeology.”",
        "uz": "A. Bu ma’lumot A xatboshida: «These ranged from the current United Nations Food and Agriculture Organization's database, to information hundreds of years old, gleaned from kitchen records and archaeology.»",
        "highlights": [
          "These ranged from the current United Nations Food and Agriculture Organization's database, to information hundreds of years old, gleaned from kitchen records and archaeology."
        ],
        "paraphraseMap": []
      },
      "28": {
        "correctAnswerDisplay": "F",
        "en": "F. This information is in paragraph F: “The findings suggest that governments should rethink the way they try to control fisheries.”",
        "uz": "F. Bu ma’lumot F xatboshida: «The findings suggest that governments should rethink the way they try to control fisheries.»",
        "highlights": [
          "The findings suggest that governments should rethink the way they try to control fisheries."
        ],
        "paraphraseMap": []
      },
      "29": {
        "correctAnswerDisplay": "C",
        "en": "C. This information is in paragraph C: “In the first set. the team re-examined 32 small-scale experiments in which researchers had altered the variety of sea life and recorded what happened.”",
        "uz": "C. Bu ma’lumot C xatboshida: «In the first set. the team re-examined 32 small-scale experiments in which researchers had altered the variety of sea life and recorded what happened.»",
        "highlights": [
          "In the first set. the team re-examined 32 small-scale experiments in which researchers had altered the variety of sea life and recorded what happened."
        ],
        "paraphraseMap": []
      },
      "30": {
        "correctAnswerDisplay": "B",
        "en": "B. This information is in paragraph B: “Earlier work though has shown some possible mechanisms.”",
        "uz": "B. Bu ma’lumot B xatboshida: «Earlier work though has shown some possible mechanisms.»",
        "highlights": [
          "Earlier work though has shown some possible mechanisms."
        ],
        "paraphraseMap": []
      },
      "31": {
        "correctAnswerDisplay": "D",
        "en": "D. This information is in paragraph D: “Secondly, Dr Worm considered a set of data about estuaries, areas where rivers meet the sea.”",
        "uz": "D. Bu ma’lumot D xatboshida: «Secondly, Dr Worm considered a set of data about estuaries, areas where rivers meet the sea.»",
        "highlights": [
          "Secondly, Dr Worm considered a set of data about estuaries, areas where rivers meet the sea."
        ],
        "paraphraseMap": []
      },
      "32": {
        "correctAnswerDisplay": "B",
        "en": "B. The passage says: “He and his team of marine ecologists found the same results from different sets of data, in different types of marine ecosystems and at different scales.” This supports option B: It produced consistent results from all sets of data that were analysed..",
        "uz": "B. Matnda: «He and his team of marine ecologists found the same results from different sets of data, in different types of marine ecosystems and at different scales.». Bu B variantini tasdiqlaydi: It produced consistent results from all sets of data that were analysed..",
        "highlights": [
          "He and his team of marine ecologists found the same results from different sets of data, in different types of marine ecosystems and at different scales."
        ],
        "paraphraseMap": []
      },
      "33": {
        "correctAnswerDisplay": "D",
        "en": "D. The passage says: “Until now, some scientists have thought that many individuals of the same species with certain talents could perform specific tasks better than the same number of individuals from different species.” This supports option D: It found that the greater the number of species, the better it is for the marine ecology..",
        "uz": "D. Matnda: «Until now, some scientists have thought that many individuals of the same species with certain talents could perform specific tasks better than the same number of individuals from different species.». Bu D variantini tasdiqlaydi: It found that the greater the number of species, the better it is for the marine ecology..",
        "highlights": [
          "Until now, some scientists have thought that many individuals of the same species with certain talents could perform specific tasks better than the same number of individuals from different species."
        ],
        "paraphraseMap": []
      },
      "34": {
        "correctAnswerDisplay": "E",
        "en": "E. The passage says: “The most recent study which is referred to in the report was led by Dr Boris Worm of Dalhousie University, in Halifax, Canada, Dr Worm divided the available material into four separate sets.” This supports option E: It took into account historical data..",
        "uz": "E. Matnda: «The most recent study which is referred to in the report was led by Dr Boris Worm of Dalhousie University, in Halifax, Canada, Dr Worm divided the available material into four separate sets.». Bu E variantini tasdiqlaydi: It took into account historical data..",
        "highlights": [
          "The most recent study which is referred to in the report was led by Dr Boris Worm of Dalhousie University, in Halifax, Canada, Dr Worm divided the available material into four separate sets."
        ],
        "paraphraseMap": []
      },
      "35": {
        "correctAnswerDisplay": "fisheries",
        "en": "fisheries. The answer comes from this sentence: “The findings suggest that governments should rethink the way they try to control fisheries.”",
        "uz": "fisheries. Javob shu gapdan olinadi: «The findings suggest that governments should rethink the way they try to control fisheries.»",
        "highlights": [
          "The findings suggest that governments should rethink the way they try to control fisheries."
        ],
        "paraphraseMap": []
      },
      "36": {
        "correctAnswerDisplay": "ecosystems",
        "en": "ecosystems. The answer comes from this sentence: “But recent research suggests that the world is going about it in the wrong way - that fish stocks would fare better if effort were made to protect entire ecosystems rather than individual species.”",
        "uz": "ecosystems. Javob shu gapdan olinadi: «But recent research suggests that the world is going about it in the wrong way - that fish stocks would fare better if effort were made to protect entire ecosystems rather than individual species.»",
        "highlights": [
          "But recent research suggests that the world is going about it in the wrong way - that fish stocks would fare better if effort were made to protect entire ecosystems rather than individual species."
        ],
        "paraphraseMap": []
      },
      "37": {
        "correctAnswerDisplay": "compromise",
        "en": "compromise. The answer comes from this sentence: “Scientists hope that the move will push the inevitable compromise between their proposals and fishermen's aspirations closer to their way.”",
        "uz": "compromise. Javob shu gapdan olinadi: «Scientists hope that the move will push the inevitable compromise between their proposals and fishermen's aspirations closer to their way.»",
        "highlights": [
          "Scientists hope that the move will push the inevitable compromise between their proposals and fishermen's aspirations closer to their way."
        ],
        "paraphraseMap": []
      },
      "38": {
        "correctAnswerDisplay": "reversed",
        "en": "reversed. The answer comes from this sentence: “Dr Worm's fourth analysis showed that the damage could be reversed.”",
        "uz": "reversed. Javob shu gapdan olinadi: «Dr Worm's fourth analysis showed that the damage could be reversed.»",
        "highlights": [
          "Dr Worm's fourth analysis showed that the damage could be reversed."
        ],
        "paraphraseMap": []
      },
      "39": {
        "correctAnswerDisplay": "protected",
        "en": "protected. The answer comes from this sentence: “The researchers also examined whether the recovery was sufficient to make the protected areas more resilient to storms and changes in temperature, but the results were not statistically significant, Dr Worm concludes that unless urgent measures are taken, commercial fish stocks will collapse completely by 2048.”",
        "uz": "protected. Javob shu gapdan olinadi: «The researchers also examined whether the recovery was sufficient to make the protected areas more resilient to storms and changes in temperature, but the results were not statistically significant, Dr Worm concludes that unless urgent measures are taken, commercial fish stocks will collapse completely by 2048.»",
        "highlights": [],
        "paraphraseMap": []
      },
      "40": {
        "correctAnswerDisplay": "collapse",
        "en": "collapse. The answer comes from this sentence: “The researchers also examined whether the recovery was sufficient to make the protected areas more resilient to storms and changes in temperature, but the results were not statistically significant, Dr Worm concludes that unless urgent measures are taken, commercial fish stocks will collapse completely by 2048.”",
        "uz": "collapse. Javob shu gapdan olinadi: «The researchers also examined whether the recovery was sufficient to make the protected areas more resilient to storms and changes in temperature, but the results were not statistically significant, Dr Worm concludes that unless urgent measures are taken, commercial fish stocks will collapse completely by 2048.»",
        "highlights": [],
        "paraphraseMap": []
      }
    }
  },
  {
    "id": "mark-strizic",
    "title": "Mark Strizic: A Career of an Australian Photographer",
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
    "durationMins": 20,
    "difficulty": "Part 3 · Advanced",
    "questionTypesSummary": [
      "Matching Features",
      "Yes / No / Not Given"
    ],
    "heroImage": "/assets/reading/strizic-hero.jpg",
    "paragraphs": [
      {
        "text": "Mark Strizic, who passed away in December last year, was the last representative of a remarkable generation of European émigré photographers who settled in Australia after the Second World War. Alongside Wolfgang Sievers and Henry Talbot, Strizic contributed significantly to the visual culture of his adopted country. Yet, unlike many of his contemporaries, whose reputations were largely based on industrial or commercial photography, Strizic developed a career that was unusually complex. Over a span of five decades, he explored multiple photographic styles, experimented with new printing processes, engaged in book design, produced largescale murals, and participated actively in teaching the next generation of photographers."
      },
      {
        "text": "After his arrival in Melbourne from Zagreb in 1950, Strizic initially studied science, but soon turned to photography. From the mid-1950s he began to establish himself, not only through individual works but also through collaborations. One of his most enduring achievements was his partnership with the critic and historian David Saunders, with whom he produced Melbourne: A Portrait in 1960. The book was distinctive for its use of offset printing, a relatively new process at the time, which allowed photographs and text to be integrated seamlessly on the page. Strizic, as both photographer and designer, arranged his images so that one composition flowed into the next, often leaving areas of blank space or floating lines of text to balance the spreads. The result was a visually coherent book, which also carried an ambitious cultural agenda: Saunders’ text was printed in Italian and German as well as English, suggesting an international readership. The book’s bright and cheerful cover, designed by Leonard French, contributed to its appeal. In 1961 it was awarded Book of the Year, recognition not only of the photographs themselves but of the integrated design of the whole publication."
      },
      {
        "text": "Strizic later admitted that the idea for Melbourne: A Portrait had been shaped by his father’s earlier work. His father, an architect in Zagreb, had published Light and Shade in 1955, a reflective “city book” in the European style, which contrasted sharply with the more commercial boosterism of contemporary Australian publications. Strizic deliberately sought to emulate this contemplative approach, presenting Melbourne as a modern yet cultured metropolis."
      },
      {
        "text": "During the 1960s and 70s, Strizic continued to photograph the rapid transformation of Melbourne. His distinctive technique often involved pointing the camera directly into the sunlight, creating stark contrasts in which buildings and figures were reduced to silhouettes. Many of his images juxtapose old Victorian facades with newly constructed skyscrapers, capturing a city in the midst of radical expansion. Cars, highways and office towers dominate the frame, while human figures are frequently marginalised, squeezed into the bottom corners or overshadowed by the built environment. By the late 1970s, Strizic’s vision of Melbourne had grown darker. Using experimental methods, such as printing black-and-white negatives on colour paper or duplicating them onto high-contrast lithographic film, he produced cityscapes that glowed with intense, sometimes psychedelic colours, giving Melbourne an almost hallucinatory quality."
      },
      {
        "text": "Collaboration remained central to Strizic’s career. In 1967 he worked with Sun Books, a small but ambitious publishing house, on several innovative projects. For Tim Burstall’s film 2000 Weeks he 1 created a photo-roman, a paperback-sized publication in which his stills from the film were combined with dialogue. Although the film was produced in a European art-house style and tackled existential themes, it failed at the box office, and Strizic’s book met a similar fate. Nevertheless, the project demonstrated his willingness to experiment with new formats."
      },
      {
        "text": "A more prestigious venture was Involvement (1968), a limited-edition art book edited by Andrew Grimwade. The concept was to pair Strizic’s photographic portraits with paintings by the artist Clifton Pugh. The accompanying text, written by Geoffrey Dutton, sought to place the collaboration in a grand cultural framework. Yet the book was widely regarded as unsatisfactory, largely because of its design. Unlike Melbourne: A Portrait, Strizic did not design the volume himself, and the layout by Les Gray failed to balance the colour plates of Pugh’s paintings with the black-and-white photographs. Despite this, Strizic’s portraits attracted attention for their originality. He employed experimental methods such as “pushing” his 35mm film to increase contrast and grain, and often shot his sitters against dominant backgrounds or with objects intruding into the foreground. The effect was to highlight their individuality and resistance to their surroundings. His portrait of Sir Charles Moses, head of the ABC, shows him through a haze of cigar smoke, while Barry Humphries appears surrounded by eccentric antiques in his London flat. These images were exhibited in 1968 at the National Gallery of Victoria under the title Some Australian Personalities, marking the institution’s first solo exhibition devoted to photography."
      },
      {
        "text": "Strizic’s collaborative spirit extended into many other areas. He documented the sculptor John Davis and the furniture designer Schulim Krimper for monographs commissioned in the 1980s, but his connection with Krimper went back to 1959. He also worked with avant-garde artists such as Asher Bilu, producing the only surviving photographic record of Bilu’s interactive electronic work Sculptron (1967). This task required considerable technical skill, since Strizic had to balance the exposure for glowing cathode-ray tubes with the surrounding sculptural elements. In the field of murals, he developed large-scale photographic works for government buildings and corporate headquarters, sometimes combining his “photochromes” with paintings. A notable example was his collaboration with Stanislav Ostoja-Kotkowski in 1970 on a twelve-metre mural for the Ciba-Geigy building in Preston, which merged infrared photography with Strizic’s experimental prints."
      },
      {
        "text": "That same year, Strizic worked with the influential architect Robin Boyd on Living in Australia, a book which sought to articulate Boyd’s design philosophy. Strizic’s photography reinforced Boyd’s arguments, presenting domestic architecture through dramatic diagonal compositions and sharp contrasts. The book was recently republished, confirming its continuing relevance."
      },
      {
        "text": "In later years, Strizic combined his artistic practice with teaching in Melbourne’s new photography departments during the boom of the 1970s. In 1988 he returned to his earliest negatives of Melbourne, staging an exhibition that highlighted his long-standing interest in the city’s changing urban landscape. Since then, he has often been remembered as a nostalgic chronicler of “old Melbourne” or “disappearing Melbourne.” Yet such a label oversimplifies his contribution. His career was marked by continuous experimentation, by fruitful collaborations with artists, writers and designers, and by a willingness to engage with both traditional and avant-garde practices. In this sense, he occupies a significant though sometimes under-recognised position in the development of Australian visual culture."
      }
    ],
    "sections": [
      {
        "id": "strizic-s1",
        "type": "matching-grid",
        "title": "Questions 27–32",
        "instruction": "Look at the following statements (Questions 27–32) and the list of people below. Match each statement with the correct person, <b>A–F</b>. Write the correct letter, <b>A–F</b>, in boxes 27–32 on your answer sheet.",
        "gridColumns": [
          "A",
          "B",
          "C",
          "D",
          "E",
          "F"
        ],
        "legendTitle": "List of people",
        "legend": [
          {
            "key": "A",
            "label": "David Saunders"
          },
          {
            "key": "B",
            "label": "Andrew Grimwade"
          },
          {
            "key": "C",
            "label": "Leonard French"
          },
          {
            "key": "D",
            "label": "Strizic’s father"
          },
          {
            "key": "E",
            "label": "Stanislav Ostoja-Kotkowski"
          },
          {
            "key": "F",
            "label": "Geoffrey Dutton"
          }
        ],
        "gridItems": [
          {
            "id": 27,
            "statement": "Strizic worked with him to produce a book about Melbourne.",
            "answer": "A"
          },
          {
            "id": 28,
            "statement": "He edited the art book Involvement.",
            "answer": "B"
          },
          {
            "id": 29,
            "statement": "He designed the cover of Melbourne: A Portrait.",
            "answer": "C"
          },
          {
            "id": 30,
            "statement": "His book on Zagreb inspired Strizic’s Melbourne: A Portrait.",
            "answer": "D"
          },
          {
            "id": 31,
            "statement": "He collaborated with Strizic to combine photochromes with infrared photography.",
            "answer": "E"
          },
          {
            "id": 32,
            "statement": "He wrote the text for Involvement, which was considered pretentious.",
            "answer": "F"
          }
        ]
      },
      {
        "id": "strizic-s2",
        "type": "ynng",
        "title": "Questions 33–37",
        "instruction": "Do the following statements agree with the claims of the writer in Reading Passage 3? In boxes 33–37 on your answer sheet, write<br><b>YES</b> if the statement agrees with the claims of the writer<br><b>NO</b> if the statement contradicts the claims of the writer<br><b>NOT GIVEN</b> if it is impossible to say what the writer thinks about this",
        "tfItems": [
          {
            "id": 33,
            "statement": "2000 Weeks and its accompanying photo-roman were successful with the public.",
            "answer": "NO"
          },
          {
            "id": 34,
            "statement": "Strizic’s portraits in Involvement were exhibited at the National Gallery of Victoria in 1968.",
            "answer": "YES"
          },
          {
            "id": 35,
            "statement": "Strizic was one of the first to document the interactive artwork Sculptron.",
            "answer": "NOT GIVEN"
          },
          {
            "id": 36,
            "statement": "Strizic’s photographic murals were produced with the help of advanced digital technology.",
            "answer": "NO"
          },
          {
            "id": 37,
            "statement": "Strizic is best remembered solely as a nostalgic photographer of Melbourne.",
            "answer": "NO"
          }
        ]
      },
      {
        "id": "strizic-s3",
        "type": "matching-grid",
        "title": "Questions 38–40",
        "instruction": "Look at the following statements (Questions 38–40) and the list of dates below. Match each statement with the correct date, <b>A–D</b>. Write the correct letter, <b>A–D</b>, in boxes 38–40 on your answer sheet.",
        "gridColumns": [
          "A",
          "B",
          "C",
          "D"
        ],
        "legendTitle": "List of dates",
        "legend": [
          {
            "key": "A",
            "label": "1961"
          },
          {
            "key": "B",
            "label": "1968"
          },
          {
            "key": "C",
            "label": "1970"
          },
          {
            "key": "D",
            "label": "1988"
          }
        ],
        "gridItems": [
          {
            "id": 38,
            "statement": "Melbourne: A Portrait received the Book of the Year award.",
            "answer": "A"
          },
          {
            "id": 39,
            "statement": "Strizic collaborated with Robin Boyd on Living in Australia.",
            "answer": "C"
          },
          {
            "id": 40,
            "statement": "Strizic returned to his early negatives of Melbourne streets for an exhibition.",
            "answer": "D"
          }
        ]
      }
    ],
    "explanations": {
      "27": {
        "correctAnswerDisplay": "A",
        "en": "A. Paragraph 2: “his partnership with the critic and historian David Saunders, with whom he produced Melbourne: A Portrait in 1960”.",
        "uz": "A. 2 xatbosh: Strizic David Saunders bilan birga «Melbourne: A Portrait» kitobini yaratgan.",
        "highlights": [
          "his partnership with the critic and historian David Saunders, with whom he produced Melbourne: A Portrait in 1960"
        ],
        "paraphraseMap": [
          {
            "q": "worked with him to produce a book",
            "p": "partnership … with whom he produced",
            "uz": "hamkorlikda yaratgan"
          }
        ]
      },
      "28": {
        "correctAnswerDisplay": "B",
        "en": "B. Paragraph 6: “a limited-edition art book edited by Andrew Grimwade”.",
        "uz": "B. 6 xatbosh: «Involvement» kitobini Andrew Grimwade «tahrir qilgan».",
        "highlights": [
          "a limited-edition art book edited by Andrew Grimwade"
        ],
        "paraphraseMap": [
          {
            "q": "edited",
            "p": "edited by",
            "uz": "tahrir qilgan"
          }
        ]
      },
      "29": {
        "correctAnswerDisplay": "C",
        "en": "C. Paragraph 2: “The book’s bright and cheerful cover, designed by Leonard French”.",
        "uz": "C. 2 xatbosh: kitobning yorqin muqovasini Leonard French «yaratgan».",
        "highlights": [
          "The book’s bright and cheerful cover, designed by Leonard French"
        ],
        "paraphraseMap": [
          {
            "q": "designed the cover",
            "p": "cover, designed by",
            "uz": "muqova dizayni"
          }
        ]
      },
      "30": {
        "correctAnswerDisplay": "D",
        "en": "D. Paragraph 3: “the idea for Melbourne: A Portrait had been shaped by his father’s earlier work” — his father’s Zagreb city book Light and Shade.",
        "uz": "D. 3 xatbosh: g‘oya otasining Zagreb haqidagi «Light and Shade» kitobidan «shakllangan».",
        "highlights": [
          "the idea for Melbourne: A Portrait had been shaped by his father’s earlier work"
        ],
        "paraphraseMap": [
          {
            "q": "inspired",
            "p": "had been shaped by",
            "uz": "ilhomlantirgan"
          }
        ]
      },
      "31": {
        "correctAnswerDisplay": "E",
        "en": "E. Paragraph 7: “his collaboration with Stanislav Ostoja-Kotkowski in 1970 on a twelve-metre mural” — it merged infrared photography with Strizic’s experimental prints.",
        "uz": "E. 7 xatbosh: Ostoja-Kotkowski bilan murals: infraqizil fotografiya va Strizicning tajriba nashrlari birlashtirilgan.",
        "highlights": [
          "his collaboration with Stanislav Ostoja-Kotkowski in 1970 on a twelve-metre mural"
        ],
        "paraphraseMap": [
          {
            "q": "combine photochromes with infrared photography",
            "p": "merged infrared photography with Strizic’s experimental prints",
            "uz": "birlashtirish"
          }
        ]
      },
      "32": {
        "correctAnswerDisplay": "F",
        "en": "F. Paragraph 6: “The accompanying text, written by Geoffrey Dutton, sought to place the collaboration in a grand cultural framework” — a ‘grand framework’ suggests pretension.",
        "uz": "F. 6 xatbosh: matnni Geoffrey Dutton «yozgan» — u hamkorlikni ulkan madaniy doiraga joylashtirmoqchi bo‘lgan.",
        "highlights": [
          "The accompanying text, written by Geoffrey Dutton, sought to place the collaboration in a grand cultural framework"
        ],
        "paraphraseMap": [
          {
            "q": "pretentious",
            "p": "sought to place … in a grand cultural framework",
            "uz": "dabdabali"
          }
        ]
      },
      "33": {
        "correctAnswerDisplay": "NO",
        "en": "NO. Paragraph 5: “it failed at the box office, and Strizic’s book met a similar fate”.",
        "uz": "NO. 5 xatbosh: film kassada «muvaffaqiyatsiz» bo‘lgan, kitob ham shunday.",
        "highlights": [
          "it failed at the box office, and Strizic’s book met a similar fate"
        ],
        "paraphraseMap": [
          {
            "q": "successful with the public",
            "p": "failed at the box office",
            "uz": "muvaffaqiyatsiz"
          }
        ]
      },
      "34": {
        "correctAnswerDisplay": "YES",
        "en": "YES. Paragraph 6: “These images were exhibited in 1968 at the National Gallery of Victoria”.",
        "uz": "YES. 6 xatbosh: bu portretlar 1968-yilda Viktoriya Milliy galereyasida «ko‘rgazmaga qo‘yilgan».",
        "highlights": [
          "These images were exhibited in 1968 at the National Gallery of Victoria"
        ],
        "paraphraseMap": [
          {
            "q": "were exhibited",
            "p": "were exhibited",
            "uz": "ko‘rgazmaga qo‘yilgan"
          }
        ]
      },
      "35": {
        "correctAnswerDisplay": "NOT GIVEN",
        "en": "NOT GIVEN. Paragraph 7: “producing the only surviving photographic record of Bilu’s interactive electronic work Sculptron” — we are not told whether he was one of the first to record it.",
        "uz": "NOT GIVEN. 7 xatbosh: uning surati «saqlanib qolgan yagona» yozuv, lekin u birinchilardan bo‘lganmi — aytilmagan.",
        "highlights": [
          "producing the only surviving photographic record of Bilu’s interactive electronic work Sculptron"
        ],
        "paraphraseMap": [
          {
            "q": "one of the first",
            "p": "the only surviving",
            "uz": "birinchi — yo‘q"
          }
        ]
      },
      "36": {
        "correctAnswerDisplay": "NO",
        "en": "NO. Paragraph 7: “which merged infrared photography with Strizic’s experimental prints” — the murals used photographic and experimental print methods, not digital technology (answer as given in the key).",
        "uz": "NO. 7 xatbosh: murallar infraqizil fotografiya va tajriba nashrlari bilan yaratilgan, raqamli texnologiya emas.",
        "highlights": [
          "which merged infrared photography with Strizic’s experimental prints"
        ],
        "paraphraseMap": [
          {
            "q": "advanced digital technology",
            "p": "infrared photography … experimental prints",
            "uz": "raqamli emas"
          }
        ]
      },
      "37": {
        "correctAnswerDisplay": "NO",
        "en": "NO. Paragraph 9: “Yet such a label oversimplifies his contribution”.",
        "uz": "NO. 9 xatbosh: uni faqat «eski Melburn» fotografi deyish uning hissasini «haddan tashqari soddalashtiradi».",
        "highlights": [
          "Yet such a label oversimplifies his contribution"
        ],
        "paraphraseMap": [
          {
            "q": "solely as a nostalgic photographer",
            "p": "such a label oversimplifies",
            "uz": "soddalashtirish"
          }
        ]
      },
      "38": {
        "correctAnswerDisplay": "A",
        "en": "A. Paragraph 2: “In 1961 it was awarded Book of the Year”.",
        "uz": "A. 2 xatbosh: 1961-yilda kitob «Yil kitobi» mukofotini olgan.",
        "highlights": [
          "In 1961 it was awarded Book of the Year"
        ],
        "paraphraseMap": [
          {
            "q": "received the … award",
            "p": "was awarded",
            "uz": "mukofot oldi"
          }
        ]
      },
      "39": {
        "correctAnswerDisplay": "C",
        "en": "C. Paragraph 8: “That same year, Strizic worked with the influential architect Robin Boyd on Living in Australia” — ‘that same year’ = 1970, the year of the Ciba-Geigy mural.",
        "uz": "C. 8 xatbosh: «o‘sha yili» — ya’ni 1970-yilda Robin Boyd bilan ishlagan.",
        "highlights": [
          "That same year, Strizic worked with the influential architect Robin Boyd on Living in Australia"
        ],
        "paraphraseMap": [
          {
            "q": "collaborated with",
            "p": "worked with",
            "uz": "hamkorlik"
          }
        ]
      },
      "40": {
        "correctAnswerDisplay": "D",
        "en": "D. Paragraph 9: “In 1988 he returned to his earliest negatives of Melbourne, staging an exhibition”.",
        "uz": "D. 9 xatbosh: 1988-yilda u ilk negativlariga «qaytib», ko‘rgazma o‘tkazgan.",
        "highlights": [
          "In 1988 he returned to his earliest negatives of Melbourne, staging an exhibition"
        ],
        "paraphraseMap": [
          {
            "q": "returned to his early negatives",
            "p": "returned to his earliest negatives",
            "uz": "ilk negativlar"
          }
        ]
      }
    }
  }
];
