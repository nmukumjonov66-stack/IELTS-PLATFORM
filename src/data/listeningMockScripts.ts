import type { ListeningScriptLine, ListeningScriptPart } from './listeningTypes';

const sLine = (
  id: string,
  segments: ListeningScriptLine['segments'],
  speaker?: string,
  italic?: boolean
): ListeningScriptLine => ({
  id,
  ...(speaker ? { speaker } : {}),
  ...(italic ? { italic: true } : {}),
  segments,
});

export const LISTENING_MOCK_SCRIPTS: Record<string, ListeningScriptPart[]> = {
  // =========================================================================
  // MOCK 1: Campground Information / Bankside / Animal Life / Māori Middens
  // =========================================================================
  'lmock-1': [
    {
      partNumber: 1,
      title: 'Part 1 – Campground Information',
      lines: [
        sLine(
          'm1p1-0',
          [
            {
              text: 'Part 1. You will hear a man who wants information about campgrounds talking to a woman who works for national parks. First, you have some time to look at questions 1 to 3. Now listen carefully and answer questions 1 to 3.',
            },
          ],
          undefined,
          true
        ),
        sLine('m1p1-1', [{ text: 'Hello, welcome to National Parks. How can I help you?' }], 'Woman'),
        sLine('m1p1-2', [{ text: "Oh, hi. I've recently moved to the area, and I'd love to go camping. Can you suggest any good campgrounds?" }], 'Man'),
        sLine('m1p1-3', [{ text: "Sure. So there are three I'd recommend. They're all quite different. Have you got a pen?" }], 'Woman'),
        sLine('m1p1-4', [{ text: 'Yes.' }], 'Man'),
        sLine('m1p1-5', [{ text: 'Well, the nearest one is called Diamond Head Campground.' }], 'Woman'),
        sLine('m1p1-6', [{ text: "OK. Where's that?" }], 'Man'),
        sLine('m1p1-7', [{ text: 'The location is fantastic – just across the road from Diamond Beach. You can walk there.' }], 'Woman'),
        sLine('m1p1-8', [{ text: 'Great.' }], 'Man'),
        sLine('m1p1-9', [{ text: 'It has all the standard things, like powered sites, toilets, hot showers.' }], 'Woman'),
        sLine('m1p1-10', [{ text: 'Sounds nice. Anything special?' }], 'Man'),
        sLine(
          'm1p1-11',
          [
            { text: "Yes. Of course, there's no need for a swimming pool, given its location, but " },
            { text: "behind the main gate, just as you go in, you'll find a lovely café", qNums: [1] },
            { text: '. Perfect for an afternoon ice cream.' },
          ],
          'Woman'
        ),
        sLine('m1p1-12', [{ text: 'OK.' }], 'Man'),
        sLine('m1p1-13', [{ text: "And there's always something to do. It's all outdoors. It's a lovely atmosphere." }], 'Woman'),
        sLine('m1p1-14', [{ text: "Great. So I guess the campsite's very popular with families, then?" }], 'Man'),
        sLine('m1p1-15', [{ text: "Yes. Actually, that's something to note about Diamond Head. It gets very busy." }], 'Woman'),
        sLine('m1p1-16', [{ text: 'I can imagine. How far ahead would I need to book?' }], 'Man'),
        sLine(
          'm1p1-17',
          [
            { text: 'Most of the time, four weeks ahead is fine. But come summertime, when school finishes, at that time of year ' },
            { text: "you'd probably need to book six months or so before", qNums: [2] },
            { text: ". Otherwise, you'll never get a spot." },
          ],
          'Woman'
        ),
        sLine('m1p1-18', [{ text: "I see. What about operating the showers? We'll have to bring " }, { text: 'coins', qNums: [3] }, { text: '?' }], 'Man'),
        sLine(
          'm1p1-19',
          [
            { text: 'Yes, but not for the showers. ' },
            { text: "You'll need them for the washing machines and the laundry", qNums: [3] },
            { text: '.' },
          ],
          'Woman'
        ),
        sLine(
          'm1p1-20',
          [{ text: 'Before you hear the rest of the conversation, you have some time to look at questions 4 to 10. Now listen and answer questions 4 to 10.' }],
          undefined,
          true
        ),
        sLine('m1p1-21', [{ text: 'All right. So what other campsites are there?' }], 'Man'),
        sLine('m1p1-22', [{ text: 'Well, Cedar Grove is a favourite of mine.' }], 'Woman'),
        sLine('m1p1-23', [{ text: "OK. Where's that?" }], 'Man'),
        sLine(
          'm1p1-24',
          [
            { text: "It's quite a distance away – about a three-hour drive along the coast road, and then you turn inland for a couple of hours. " },
            { text: "It's right next to a small river", qNums: [4] },
            { text: ". There's lots of shade and plenty to do." },
          ],
          'Woman'
        ),
        sLine('m1p1-25', [{ text: 'Is it suitable for children?' }], 'Man'),
        sLine(
          'm1p1-26',
          [
            { text: 'Definitely. And if they get tired of swimming, ' },
            { text: 'they can investigate the huge cave', qNums: [5] },
            { text: ". It's really dark and full of interesting things to look at with torches. They'll have a lot of fun." },
          ],
          'Woman'
        ),
        sLine('m1p1-27', [{ text: 'Great. And what about facilities?' }], 'Man'),
        sLine('m1p1-28', [{ text: "Oh, that's something I need to tell you. They're a bit limited." }], 'Woman'),
        sLine('m1p1-29', [{ text: 'What? No toilets?' }], 'Man'),
        sLine(
          'm1p1-30',
          [
            { text: 'It has those, yes. But ' },
            { text: "it doesn't have any sheltered cooking areas", qNums: [6] },
            { text: ". Most people who choose this campsite are quite experienced campers, so that doesn't bother them." },
          ],
          'Woman'
        ),
        sLine('m1p1-31', [{ text: "OK. Thanks. I'll note that down. So what will we have to bring? What about " }, { text: 'water', qNums: [7] }, { text: '?' }], 'Man'),
        sLine('m1p1-32', [{ text: "Yes, you'll need to bring that. It's not safe otherwise", qNums: [7] }, { text: '.' }], 'Woman'),
        sLine('m1p1-33', [{ text: "OK. I could bring some from home. So what about the third campsite? What's it like?" }], 'Man'),
        sLine(
          'm1p1-34',
          [
            { text: "It's called Wattle Ridge. It's situated in quite a remote spot. " },
            { text: "If you've heard of Wattle Mountain, it's up near there", qNums: [8] },
            { text: '. Beautiful place. Such gorgeous scenery.' },
          ],
          'Woman'
        ),
        sLine('m1p1-35', [{ text: 'Is there much to do?' }], 'Man'),
        sLine('m1p1-36', [{ text: "Oh, yes. The park's special features relate to the nature in and around it." }], 'Woman'),
        sLine('m1p1-37', [{ text: 'Sounds good.' }], 'Man'),
        sLine('m1p1-38', [{ text: 'Yeah, the park rangers conduct guided tours.' }], 'Woman'),
        sLine('m1p1-39', [{ text: 'I see. So the main disadvantage of this campsite would be the distance. Is that right?' }], 'Man'),
        sLine('m1p1-40', [{ text: "Yes, I'd say so." }], 'Woman'),
        sLine('m1p1-41', [{ text: 'How far is it from the city?' }], 'Man'),
        sLine(
          'm1p1-42',
          [
            { text: "It's 275 kilometres", qNums: [9] },
            { text: ', but the campsite is probably only about 25 kilometres from the nearest town.' },
          ],
          'Woman'
        ),
        sLine('m1p1-43', [{ text: 'Oh, OK. So what else is there to do around there?' }], 'Man'),
        sLine('m1p1-44', [{ text: "There's actually a beautiful waterfall, Coolaby Falls. That's well worth seeing." }], 'Woman'),
        sLine('m1p1-45', [{ text: 'How do you spell that?' }], 'Man'),
        sLine('m1p1-46', [{ text: 'C-O-O-L-A-B-Y', qNums: [10] }, { text: '.' }], 'Woman'),
        sLine('m1p1-47', [{ text: "Sounds good. Thanks for all your help. I think I'll have a..." }], 'Man'),
        sLine('m1p1-48', [{ text: 'That is the end of Part 1. You now have one minute to check your answers to Part 1.' }], undefined, true),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – Bankside Cultural Complex',
      lines: [
        sLine(
          'm1p2-0',
          [
            {
              text: 'Part 2. You will hear a guide talking to a group of visitors at the opening of a cultural complex, including a museum and an art gallery. First, you have some time to look at questions 11 to 14. Now listen carefully and answer questions 11 to 14.',
            },
          ],
          undefined,
          true
        ),
        sLine(
          'm1p2-1',
          [{ text: "G'day everyone, and welcome to the reopening of our cultural complex here at Bankside. We've got the newly refurbished museum and art gallery, along with some wonderful attractions." }],
          'Guide'
        ),
        sLine(
          'm1p2-2',
          [{ text: "In the museum, we've completely rebuilt the dinosaur exhibit. Some of you may remember climbing over dinosaur models in the past. Our models are now life-size, so this is no longer possible, for insurance purposes." }]
        ),
        sLine(
          'm1p2-3',
          [
            { text: 'One fantastic new activity is to star in your own dinosaur film', qNums: [11, 12] },
            { text: ". Just act in front of our green screen. We'll add some digital dinosaur co-stars, and you keep the result." },
          ]
        ),
        sLine(
          'm1p2-4',
          [
            { text: "Sadly, the mechanical dinosaurs that moved around and roared still need a little bit of work, so come back and see them in a month. Instead, we've opened our technical workshop, where you can sit and watch how scientists and technicians build new dinosaur models. " },
            { text: 'One great family activity for the brave is to spend the night in the exhibit', qNums: [11, 12] },
            { text: '. Bring a sleeping bag and dinner.' },
          ]
        ),
        sLine(
          'm1p2-5',
          [{ text: "Make sure you catch our annual international art exhibition at the gallery. Although none of the artists themselves are here in person, there'll be video displays of them talking about their work. In the last exhibition, we had a truly magnificent collection of sculptures. This year it's purely paintings, with canvases of all styles and sizes." }]
        ),
        sLine(
          'm1p2-6',
          [
            { text: "Now, while most public galleries don't allow artworks to be purchased, " },
            { text: "we've been persuaded by the artists themselves to allow this. If you like any of the work, it could be yours to take home", qNums: [13, 14] },
            { text: ' once the exhibition is over. ' },
            { text: 'Photography has also been allowed', qNums: [13, 14] },
            { text: ", but please don't use a flash." },
          ]
        ),
        sLine(
          'm1p2-7',
          [{ text: "One final thing: we haven't reinstated the People's Choice Award yet, because we're waiting for a sponsor. This was where visitors could choose their favourite piece of art, and there was a prize for the overall winner." }]
        ),
        sLine(
          'm1p2-8',
          [{ text: 'Before you hear the rest of the talk, you have some time to look at questions 15 to 20. Now listen and answer questions 15 to 20.' }],
          undefined,
          true
        ),
        sLine(
          'm1p2-9',
          [{ text: "OK, let me talk you through the map we've given you today. The Grey Street entrance, where most people come in, is just here at the bottom of the map." }],
          'Guide'
        ),
        sLine(
          'm1p2-10',
          [
            { text: "If you have any questions during your visit, go to the information centre. It used to be in the building directly to the right of the main entrance, but it's moved. " },
            { text: "It's now the square building just north of the plaza", qNums: [15] },
            { text: '.' },
          ]
        ),
        sLine(
          'm1p2-11',
          [
            { text: 'Now, to find the library, you have to go to the far end of the complex. You can see there are two buildings near the river. ' },
            { text: 'The library is the long, narrow one not far from the passenger ferry', qNums: [16] },
            { text: '.' },
          ]
        ),
        sLine(
          'm1p2-12',
          [
            { text: 'Many of you will want to visit the museum. ' },
            { text: "Go north from the Grey Street entrance here and take the second path to the left off the plaza. Walk along that path and go over the pond. It's the big building next to the Riverbank Lane entrance", qNums: [17] },
            { text: '.' },
          ]
        ),
        sLine(
          'm1p2-13',
          [
            { text: 'Make sure you visit our art gallery. It really is fantastic. ' },
            { text: 'From the main entrance, turn right at the plaza and head east. Take the second path on your left and follow it to the end', qNums: [18] },
            { text: ". It's a beautiful building." },
          ]
        ),
        sLine(
          'm1p2-14',
          [
            { text: 'I can thoroughly recommend the restaurant. ' },
            { text: "It's in the corner of the complex, next to the river. It has a deck on the back", qNums: [19] },
            { text: ', where you can have a snack or a meal with a fabulous view of the river.' },
          ]
        ),
        sLine(
          'm1p2-15',
          [
            { text: 'For those of you who have brought your own food, we have a great barbecue area in the grounds. ' },
            { text: "Go along the winding path that leads off the plaza, and beside the swimming pool you'll see an oval area", qNums: [20] },
            { text: '.' },
          ]
        ),
        sLine('m1p2-16', [{ text: 'That is the end of Part 2. You now have 30 seconds to check your answers to Part 2.' }], undefined, true),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Lesson Plans: Animal Life',
      lines: [
        sLine(
          'm1p3-0',
          [
            {
              text: 'Part 3. You will hear two students called Andrew and Molly, who are training to be elementary school teachers, discussing lesson plans with their professor. First, you have some time to look at questions 21 to 25. Now listen carefully and answer questions 21 to 25.',
            },
          ],
          undefined,
          true
        ),
        sLine('m1p3-1', [{ text: 'Hello. Come on in.' }], 'Professor'),
        sLine('m1p3-2', [{ text: 'Thanks.' }], 'Andrew'),
        sLine('m1p3-3', [{ text: 'How are things?' }], 'Professor'),
        sLine('m1p3-4', [{ text: 'Fine, thanks.' }], 'Molly'),
        sLine('m1p3-5', [{ text: "Good. Well, you're going into a school for your first experience of classroom teaching next week, aren't you? And you've been planning a series of lessons?" }], 'Professor'),
        sLine('m1p3-6', [{ text: "Yes, we've done that." }], 'Andrew'),
        sLine('m1p3-7', [{ text: 'Good. What topic have you chosen?' }], 'Professor'),
        sLine('m1p3-8', [{ text: "Animal life. We've grouped the lessons around three key concepts – that's predators and prey, the food chain and biological adaptation." }], 'Molly'),
        sLine('m1p3-9', [{ text: "Fine. Now, you've planned for four lessons in total, is that right?" }], 'Professor'),
        sLine('m1p3-10', [{ text: 'Yes.' }], 'Andrew'),
        sLine('m1p3-11', [{ text: 'Do you want to run through those, then?' }], 'Professor'),
        sLine('m1p3-12', [{ text: "Well, first we're going to take the children on a field trip to introduce our topic areas. We thought we'd take them to look at a pond." }], 'Andrew'),
        sLine('m1p3-13', [{ text: "You've checked out one in the area, have you?" }], 'Professor'),
        sLine(
          'm1p3-14',
          [
            { text: "Yes, it's not far away from the school – about ten minutes' walk – and " },
            { text: "we've already asked the landowner if he'd allow us to go there, and that's fine", qNums: [21] },
            { text: '.' },
          ],
          'Molly'
        ),
        sLine('m1p3-15', [{ text: "OK. I assume you've looked up the health and safety guidelines too?" }], 'Professor'),
        sLine('m1p3-16', [{ text: "The class teacher's going to do that for us. She's also going to get the secretary to type up a letter for the parents. Then, if you approve our plan, she'll send it out." }], 'Andrew'),
        sLine('m1p3-17', [{ text: 'Excellent. Back to the field trip.' }], 'Professor'),
        sLine('m1p3-18', [{ text: "We'll get the children to observe the animals and insects that visit the pond." }], 'Molly'),
        sLine('m1p3-19', [{ text: 'How will you focus their attention?' }], 'Professor'),
        sLine(
          'm1p3-20',
          [
            { text: 'We were going to give them worksheets – that seemed to be what most teachers do – but then we decided not to. ' },
            { text: 'We wanted to get away from structured classroom-type activities', qNums: [22] },
            { text: '.' },
          ],
          'Andrew'
        ),
        sLine('m1p3-21', [{ text: "That's fair enough." }], 'Professor'),
        sLine('m1p3-22', [{ text: 'OK. They can tell each other what they already know about pond life. We thought that some of them might have collected things like tadpoles with their parents.' }], 'Molly'),
        sLine('m1p3-23', [{ text: 'And is that one lesson or two?' }], 'Professor'),
        sLine('m1p3-24', [{ text: "That's a double lesson, so we'll have plenty of time. Then for the third lesson, which is the following day, Molly's drawn some big pictures of pond creatures." }], 'Andrew'),
        sLine(
          'm1p3-25',
          [
            { text: "We're going to get the children to talk about them and guess what eats what. We'll stick the pictures up on the board in a random way and then get individual kids coming out to the front in turns and " },
            { text: 'trying to put them in the order of the food chain', qNums: [23] },
            { text: ". The class can give feedback, and we hope that with a little help, they'll eventually come up with the right sequence." },
          ],
          'Molly'
        ),
        sLine('m1p3-26', [{ text: 'Sounds good. And is there any follow-up activity?' }], 'Professor'),
        sLine('m1p3-27', [{ text: "We hadn't planned one." }], 'Andrew'),
        sLine(
          'm1p3-28',
          [
            { text: 'You might just give them a parallel activity with a different set of animals. ' },
            { text: 'It would provide a change of focus', qNums: [24] },
            { text: '. The pupils could work individually and be writing instead of listening and talking.' },
          ],
          'Professor'
        ),
        sLine('m1p3-29', [{ text: "I think that's a good idea. I could do some pictures of big mammals. They're more likely to know about them, aren't they?" }], 'Molly'),
        sLine('m1p3-30', [{ text: 'OK. What about the last lesson? What have you got planned for that?' }], 'Professor'),
        sLine('m1p3-31', [{ text: "In the last lesson, we want to get the kids thinking about adaptation. So we've got a movie about chameleons." }], 'Andrew'),
        sLine('m1p3-32', [{ text: "You didn't think of bringing in a live animal to observe? A toad or something?" }], 'Professor'),
        sLine(
          'm1p3-33',
          [
            { text: "We did think of it. We knew that'd be more interesting for the kids than watching a movie. Real animals have more of an impact. But " },
            { text: 'we just decided the movie would be easier to manage', qNums: [25] },
            { text: '.' },
          ],
          'Molly'
        ),
        sLine('m1p3-34', [{ text: "That's true." }], 'Professor'),
        sLine(
          'm1p3-35',
          [{ text: 'Before you hear the rest of the discussion, you have some time to look at questions 26 to 30. Now listen and answer questions 26 to 30.' }],
          undefined,
          true
        ),
        sLine('m1p3-36', [{ text: 'OK. So in the last lesson, the whole class watches the movie. And what happens after that, then?' }], 'Professor'),
        sLine(
          'm1p3-37',
          [{ text: "After that, we'll give the children a chance to talk to each other about the movie. We'll put them into groups of three or four, and they can exchange ideas about what they've learned and what they liked and so on. And we'll be walking around the room and listening to what they're saying." }],
          'Andrew'
        ),
        sLine(
          'm1p3-38',
          [
            { text: "And after that, we'll get the class together again and then introduce the concept of adaptation. " },
            { text: "This is really the only real direct teacher input, where they just have to sit and listen to what we're saying", qNums: [26] },
            { text: ". We'll use the example of the chameleon's long tongue and how it's designed to catch flying prey." },
          ],
          'Molly'
        ),
        sLine('m1p3-39', [{ text: 'Fine.' }], 'Professor'),
        sLine(
          'm1p3-40',
          [
            { text: "Then we thought we'd " },
            { text: 'divide the class up again into twos and get them to list other adaptive features', qNums: [27] },
            { text: ", things they noticed in the movie. And we'll go around helping them if necessary." },
          ],
          'Andrew'
        ),
        sLine('m1p3-41', [{ text: 'Yes.' }], 'Professor'),
        sLine(
          'm1p3-42',
          [
            { text: 'Then ' },
            { text: "we'll get the whole class together again so they can tell us their ideas", qNums: [28] },
            { text: ", and we'll write them up on the board. After that, " },
            { text: "we're going to give each child a table to fill in. They'll do that by themselves", qNums: [29] },
            { text: ", and we'll collect the worksheets in to look at later. There are three columns. They've got different physical features that chameleons have for hunting, defence and so on." },
          ],
          'Molly'
        ),
        sLine(
          'm1p3-43',
          [{ text: "If I were you, I'd give the kids the features, so they only have to sort and copy them, and they'll be able to concentrate on the key ideas instead of worrying about spelling." }],
          'Professor'
        ),
        sLine('m1p3-44', [{ text: 'Right.' }], 'Andrew'),
        sLine('m1p3-45', [{ text: 'Is that it?' }], 'Professor'),
        sLine(
          'm1p3-46',
          [
            { text: "If there's a spare five minutes at the end of the lesson, " },
            { text: 'we want the children to copy a picture of a chameleon', qNums: [30] },
            { text: ', just to wrap up the lesson.' },
          ],
          'Molly'
        ),
        sLine('m1p3-47', [{ text: "OK. All right. That's fine." }], 'Professor'),
        sLine('m1p3-48', [{ text: 'That is the end of Part 3. You now have 30 seconds to check your answers to Part 3.' }], undefined, true),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – Māori Middens',
      lines: [
        sLine(
          'm1p4-0',
          [
            {
              text: 'Part 4. You will hear part of a lecture about archaeological diggings in New Zealand. First, you have some time to look at questions 31 to 40. Now listen carefully and answer questions 31 to 40.',
            },
          ],
          undefined,
          true
        ),
        sLine(
          'm1p4-1',
          [{ text: "Good morning, everyone, and welcome to the lecture. Today I'm going to be asking the question: what can archaeologists learn from studying middens? Midden is an old English word meaning a domestic rubbish dump." }],
          'Lecturer'
        ),
        sLine(
          'm1p4-2',
          [
            { text: 'By way of providing a local New Zealand example, let me tell you about an ancient midden I excavated recently that was made by the Māori people in this country. It consisted primarily of leftovers from meals, particularly a great quantity of shells from seafood. ' },
            { text: 'I also came across something very exciting: an axe that had been discarded because it was damaged', qNums: [31] },
            { text: '.' },
          ]
        ),
        sLine(
          'm1p4-3',
          [
            { text: 'Finds of this kind are of great interest because they tell us about the technologies developed by people in the past. For the same reason, I was most pleased to unearth several fish hooks, another item commonly found in Māori middens. ' },
            { text: 'Their hooks were manufactured using bone', qNums: [32] },
            { text: ', which is a durable material that can last for hundreds of years in the right conditions.' },
          ]
        ),
        sLine(
          'm1p4-4',
          [
            { text: "But why is rubbish like this important, you might well ask? Well, the reason archaeologists are fascinated by rubbish is that it provides information about ordinary life, and written history doesn't always do that. Now, having whetted your appetite for middens, I should just mention that they are protected by law. " },
            { text: 'If you wish to make any excavation at a midden, you must first obtain a permit from the Historic Places Trust', qNums: [33] },
            { text: '. It is an offence to work on a midden without doing this.' },
          ]
        ),
        sLine(
          'm1p4-5',
          [
            { text: 'So, how can you find a midden? The best place is on the beach or among sand dunes. Look for low mounds of shells. Some sort of erosion is often important, because middens were usually buried. For this reason, ' },
            { text: "it's not uncommon to find a midden where a road is being constructed", qNums: [34] },
            { text: ' and the contractors are digging into the land.' },
          ]
        ),
        sLine(
          'm1p4-6',
          [
            { text: "Now, in the past, we could only make rough estimates regarding the age of a midden. But with modern radiocarbon dating techniques, archaeologists can accurately ascertain the date it was made. It's even possible to establish what season of the year the midden was created. This may not sound like useful information at first, but " },
            { text: 'it actually gives us an insight into Māori migration – when and where they travelled', qNums: [35] },
            { text: '.' },
          ]
        ),
        sLine(
          'm1p4-7',
          [
            { text: 'What else can we discover from middens? Well, we can learn a great deal about diet. For example, the study of middens has revealed that ' },
            { text: 'the Māori people who lived here before Europeans arrived first concentrated their hunting on giant birds, which were rich in fat', qNums: [36] },
            { text: '. But later, as this resource became scarce, they had to find an alternative, so mostly turned to fish, which of course has a much lower fat content. This kind of discovery is most useful, because it allows us to speculate about how healthy people were, and also what life expectancy the population could look forward to at different stages of its history.' },
          ]
        ),
        sLine(
          'm1p4-8',
          [
            { text: "Well, I'm now going to talk about different varieties of middens. The most common type in this country are those made up of shells, which of course are found close to beaches. The other thing to remember with shell middens is that New Zealand has several species of freshwater mussels, as well as the much more common saltwater varieties. This means that " },
            { text: 'small middens made up of these shells are occasionally found beside lakes', qNums: [37] },
            { text: ', which can be hundreds of kilometres from the sea, in quite mountainous areas.' },
          ]
        ),
        sLine(
          'm1p4-9',
          [
            { text: 'Middens containing no shell material have occasionally been discovered in various regions of the South Island, particularly central Otago and on the East Coast. However, the thing to emphasise here is that ' },
            { text: 'they are extremely rare', qNums: [38] },
            { text: ". I don't know of any new discoveries in the last ten years." },
          ]
        ),
        sLine(
          'm1p4-10',
          [
            { text: "Finally, middens dating from the early European period of New Zealand's history are also fascinating. How can we distinguish European and Māori middens? Well, " },
            { text: 'certain items are only found in European middens, notably things made of glass', qNums: [39] },
            { text: ', which was a material unknown to Māori. But in other respects, the two types are often remarkably similar, suggesting that in many ways the first European settlers adapted to the Māori way of life.' },
          ]
        ),
        sLine(
          'm1p4-11',
          [
            { text: 'One other distinguishing feature I should just mention is that the two types of middens tend to be found in different locations. Historic European middens are less restricted to the coastlines, and ' },
            { text: 'particularly large ones have been left behind in places where soldiers had their camps', qNums: [40] },
            { text: ". Well, that's it..." },
          ]
        ),
        sLine('m1p4-12', [{ text: 'That is the end of Part 4. You now have one minute to check your answers to Part 4.' }], undefined, true),
      ],
    },
  ],

  // =========================================================================
  // MOCK 2: Residential Workshop / Johnson Jones / Debate / Crisis Theory
  // =========================================================================
  'lmock-2': [
    {
      partNumber: 1,
      title: 'Part 1 – Booking a Residential Workshop',
      lines: [
        sLine(
          'm2p1-0',
          [{ text: 'Part 1. You will hear a woman called Jan telephoning a man about booking a place on a residential workshop. First, you have some time to look at questions 1 to 5. Now listen carefully and answer questions 1 to 5.' }],
          undefined,
          true
        ),
        sLine('m2p1-1', [{ text: 'Hello, Creative Centre.' }], 'Receptionist'),
        sLine('m2p1-2', [{ text: "Hello there. I'm phoning to book a place on your next two-day drama workshop." }], 'Jan'),
        sLine('m2p1-3', [{ text: "OK, let me just check. Yes, we've still got room on that course." }], 'Receptionist'),
        sLine('m2p1-4', [{ text: 'Great.' }], 'Jan'),
        sLine('m2p1-5', [{ text: 'Can I have your full name?' }], 'Receptionist'),
        sLine('m2p1-6', [{ text: "Yes, it's Jan Creswick. That's " }, { text: 'C-R-E-S-W-I-C-K', qNums: [1] }, { text: '.' }], 'Jan'),
        sLine('m2p1-7', [{ text: 'Thanks, Jan. And are you coming on your own?' }], 'Receptionist'),
        sLine('m2p1-8', [{ text: 'Yes.' }], 'Jan'),
        sLine('m2p1-9', [{ text: 'And have you done any of our courses before?' }], 'Receptionist'),
        sLine('m2p1-10', [{ text: 'Yes, I did one a couple of years ago.' }], 'Jan'),
        sLine('m2p1-11', [{ text: 'Great. So you may be on our computer records. Which course did you do?' }], 'Receptionist'),
        sLine('m2p1-12', [{ text: 'The Writing for the ' }, { text: 'Theatre', qNums: [2] }, { text: ' course.' }], 'Jan'),
        sLine('m2p1-13', [{ text: "OK, right. Yes, here we are. Oh, so that's 20 Gregory Avenue." }], 'Receptionist'),
        sLine('m2p1-14', [{ text: 'Gregory ' }, { text: 'Place', qNums: [3] }, { text: ', actually.' }], 'Jan'),
        sLine('m2p1-15', [{ text: "OK, I'll correct that on the computer. And can I ask if you work?" }], 'Receptionist'),
        sLine('m2p1-16', [{ text: "Yes. I want to be an actor, but I'm working as a " }, { text: 'waitress', qNums: [4] }, { text: ' at the moment.' }], 'Jan'),
        sLine('m2p1-17', [{ text: "After this course, who knows? Right, back to the paperwork. So we're enrolling you on the two-day course that starts tomorrow, the 30th of May." }], 'Receptionist'),
        sLine('m2p1-18', [{ text: 'Oh, sorry, no – on the ' }, { text: '13th of June', qNums: [5] }, { text: '. I meant the one starting in two weeks. Is that still all right?' }], 'Jan'),
        sLine('m2p1-19', [{ text: "Oh, that's fine." }], 'Receptionist'),
        sLine('m2p1-20', [{ text: 'Before you hear the rest of the conversation, you have some time to look at questions 6 to 10. Now listen and answer questions 6 to 10.' }], undefined, true),
        sLine('m2p1-21', [{ text: 'Can you tell me something about accommodation?' }], 'Jan'),
        sLine('m2p1-22', [{ text: 'Yes. People usually come the evening before the course starts. The cost of the course includes accommodation for two nights.' }], 'Receptionist'),
        sLine('m2p1-23', [{ text: "Well, I'll make sure I'm there in good time so I can meet the others that evening and settle in. Is " }, { text: '5.30', qNums: [6] }, { text: ' too early to arrive?' }], 'Jan'),
        sLine('m2p1-24', [{ text: "No, that's fine. And you'll finish no later than 5.00 on the last day." }], 'Receptionist'),
        sLine('m2p1-25', [{ text: 'Right.' }], 'Jan'),
        sLine('m2p1-26', [{ text: 'OK, right. Just a few other things. Any dietary information we should know? All the food is provided, and we use organic produce as often as we can.' }], 'Receptionist'),
        sLine('m2p1-27', [{ text: "Oh, that sounds great, but I don't eat anything that's made from " }, { text: 'milk', qNums: [7] }, { text: '. I know that can be difficult.' }], 'Jan'),
        sLine('m2p1-28', [{ text: "Oh, it's not a problem. What about meat? Do you eat that?" }], 'Receptionist'),
        sLine('m2p1-29', [{ text: "I don't eat much of it, but that's fine. You don't need to note that." }], 'Jan'),
        sLine('m2p1-30', [{ text: 'Sure.' }], 'Receptionist'),
        sLine('m2p1-31', [{ text: 'Yes. Hey, I am really looking forward to this.' }], 'Jan'),
        sLine('m2p1-32', [{ text: "Great. I don't know if you know this, but we may divide into two groups in the afternoon if we have more than 16 people on the course. If we do that, there'll be a choice of doing " }, { text: 'comic', qNums: [8] }, { text: ' or what we call classic work.' }], 'Receptionist'),
        sLine('m2p1-33', [{ text: "Oh, I'd always go with comedy. I'm much more interested in that now." }], 'Jan'),
        sLine('m2p1-34', [{ text: 'How did you find out about this course? Was it the adverts in the Sunday newspaper?' }], 'Receptionist'),
        sLine('m2p1-35', [{ text: 'No. In fact, I looked for drama courses on the ' }, { text: 'internet', qNums: [9] }, { text: ', and I saw that you were doing one. When I read about it, I just thought, hey, why not?' }], 'Jan'),
        sLine('m2p1-36', [{ text: 'OK.' }], 'Receptionist'),
        sLine('m2p1-37', [{ text: 'I saw that you send out some pre-course material.' }], 'Jan'),
        sLine('m2p1-38', [{ text: 'Yes.' }], 'Receptionist'),
        sLine('m2p1-39', [{ text: "I don't have much time to read any of the books you're recommending, but I'd be grateful for your " }, { text: 'leaflet', qNums: [10] }, { text: ' – the one you mentioned in your publicity.' }], 'Jan'),
        sLine('m2p1-40', [{ text: "Sure. I'll put a copy in the post to you." }], 'Receptionist'),
        sLine('m2p1-41', [{ text: "Thanks a lot. I can't wait." }], 'Jan'),
        sLine('m2p1-42', [{ text: 'Wait till you see what we have in store.' }], 'Receptionist'),
        sLine('m2p1-43', [{ text: 'That is the end of Part 1. You now have one minute to check your answers to Part 1.' }], undefined, true),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – Working for Johnson Jones',
      lines: [
        sLine(
          'm2p2-0',
          [{ text: 'Part 2. You will hear a manager called Mark Bergin, who works for a large retailer called Johnson Jones, giving a talk at a recruitment fair. First, you have some time to look at questions 11 to 15. Now listen carefully and answer questions 11 to 15.' }],
          undefined,
          true
        ),
        sLine(
          'm2p2-1',
          [{ text: "Good morning. My name's Mark Bergin. I'm a human resources manager at Johnson Jones, and I'm here to tell you about what it's like working for one of the country's best employers. The company has 225 department stores and owns a further 150 supermarkets. At our latest store opening, we had over 9,000 applicants for 750 posts." }],
          'Mark'
        ),
        sLine(
          'm2p2-2',
          [
            { text: "So why do so many people want to work for us? Well, the first thing that attracts them isn't so much the salary, although that is a little above average. " },
            { text: "It's the idea of getting a massive 25% off everything", qNums: [11] },
            { text: ', from washing machines to designer handbags. People are prepared to put in long hours to get those kinds of perks.' },
          ]
        ),
        sLine(
          'm2p2-3',
          [
            { text: "Johnson Jones has been going strong for nearly 150 years and has outlived many of its strongest competitors. Of course, this has something to do with the high-quality products that we sell and our motto 'Better for less', which means customers know they are getting good value for money. But we're not alone in that. Where we are different is in our approach to making a profit. Other companies think in the short term, whereas " },
            { text: 'we always take a more strategic view, looking three or five years ahead', qNums: [12] },
            { text: '.' },
          ]
        ),
        sLine(
          'm2p2-4',
          [
            { text: "The company isn't owned by a family or shareholders. It's a partnership, which means it's owned by its full-time employees, who are all partners and have a share in the company in return for the very generous benefits they get. They're expected to put in extra effort and " },
            { text: 'take an active role in running the company', qNums: [13] },
            { text: ". This means they're involved in things like making decisions about pension contributions, for example." },
          ]
        ),
        sLine(
          'm2p2-5',
          [
            { text: 'Another very attractive reason for working for us is the annual bonus, which we get as a percentage of our salary. ' },
            { text: "Last year it was 15% – about two months' salary, which is pretty standard", qNums: [14] },
            { text: ". It can go down to 8%, but that's unusual, and a couple of times it's even been above 20%. Some people use it to pay off loans; others save it for a deposit on a house." },
          ]
        ),
        sLine(
          'm2p2-6',
          [
            { text: 'The most popular benefit for partners are the subsidised holiday centres, which are owned by the company. Once a year, partners can book in for up to two weeks. It\'s for anyone, from cleaners to directors, ' },
            { text: "with a minimum of three months' service", qNums: [15] },
            { text: ". After six months' service, partners are entitled to a further subsidy on the cost of their stay." },
          ]
        ),
        sLine('m2p2-7', [{ text: 'Before you hear the rest of the talk, you have some time to look at questions 16 to 20. Now listen and answer questions 16 to 20.' }], undefined, true),
        sLine(
          'm2p2-8',
          [
            { text: "Let me just give you an idea of what's on offer at the holiday centres. The Grange, which is the largest of the holiday centres, is used for conferences by the company, and " },
            { text: 'the board of directors always have their annual meeting there', qNums: [16] },
            { text: ". It's all very informal – not like a normal conference centre." },
          ],
          'Mark'
        ),
        sLine(
          'm2p2-9',
          [
            { text: "Meadow House is located in Kent, which is famous for its apples and other fruit, and it's a large country house. What's unusual about it is that unlike other hotels, you have access to the kitchen, so " },
            { text: 'it feels more like staying with a friend', qNums: [17] },
            { text: '.' },
          ]
        ),
        sLine(
          'm2p2-10',
          [
            { text: 'Coombe Manor is a working farm. There are loads of cows and sheep, none of which actually end up on our supermarket shelves. ' },
            { text: "It's a paradise for kids", qNums: [18] },
            { text: ", as there's plenty of space to run wild and also an indoor pool. You can choose to stay in cottages or camp by the lake." },
          ]
        ),
        sLine(
          'm2p2-11',
          [
            { text: 'The Barn is where ' },
            { text: 'I recently celebrated my 25th wedding anniversary. You can rent the whole place out for a large group of up to 40 friends', qNums: [19] },
            { text: '. We got all our food delivered from the nearest Johnson Jones supermarket, so there was no cooking to be done. Perfect. All that was missing was the spa, which should be opening next year.' },
          ]
        ),
        sLine(
          'm2p2-12',
          [
            { text: "The Stable is often hard to get into because it's so popular. That's partly because it's right on the beach, with beautiful sea views, and only an hour by train from London – " },
            { text: 'ideal for weekends', qNums: [20] },
            { text: ". The company sailing club is located there, which was started by the company's founder in 1885. So I'm sure you'll all agree..." },
          ]
        ),
        sLine('m2p2-13', [{ text: 'That is the end of Part 2. You now have half a minute to check your answers.' }], undefined, true),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Organising a Debate',
      lines: [
        sLine('m2p3-0', [{ text: 'Now turn to Part 3. Now listen carefully and answer questions 21 to 26.' }], undefined, true),
        sLine('m2p3-1', [{ text: 'Right, now you wanted to organise a formal discussion of some sort in the class. Is that right, Daniel?' }], 'Tutor'),
        sLine('m2p3-2', [{ text: "Yes. We thought it would be really good to end our psychology course with a formal debate. You know, where there's a statement and people argue for or against it." }], 'Daniel'),
        sLine('m2p3-3', [{ text: 'Good idea. Where did the enthusiasm come from? Have either of you organised debates before, Fiona?' }], 'Tutor'),
        sLine(
          'm2p3-4',
          [
            { text: 'No, but ' },
            { text: 'one of my friends did in his last year at secondary school, and he says he got a lot out of doing it', qNums: [21] },
            { text: '. And I know they have debates in lots of other departments here at the university.' },
          ],
          'Fiona'
        ),
        sLine('m2p3-5', [{ text: 'I see. So what do you think the students – you and the others – would get out of this?' }], 'Tutor'),
        sLine(
          'm2p3-6',
          [
            { text: "Well, a debate will encourage people to study all sides of the subject matter. And I also think listening to other people's ideas can have a focusing effect on your own. " },
            { text: "Sometimes you kind of don't know what you truly believe until you hear something you disagree with", qNums: [22] },
            { text: '.' },
          ],
          'Fiona'
        ),
        sLine('m2p3-7', [{ text: 'OK. What about the topic for the debate?' }], 'Tutor'),
        sLine(
          'm2p3-8',
          [
            { text: "We've got three to choose from. We'll show you in a minute to check they're OK. At first we thought we'd ask the other students to suggest something, but we were afraid we'd get 30 different topics. So instead " },
            { text: "we brainstormed some, just the two of us, then made a shortlist, and we'll get them to vote for the one they like best", qNums: [23] },
            { text: '.' },
          ],
          'Daniel'
        ),
        sLine('m2p3-9', [{ text: 'Right.' }], 'Tutor'),
        sLine('m2p3-10', [{ text: "But the thing is, if people don't know how debates work, they could feel at a disadvantage. I mean, it wouldn't affect their grades or anything, but it could put them off." }], 'Fiona'),
        sLine('m2p3-11', [{ text: "So we thought we should have a meeting beforehand to make sure everyone's clear about what's involved in a debate and how to prepare for it." }], 'Daniel'),
        sLine('m2p3-12', [{ text: "I think that's a good idea." }], 'Tutor'),
        sLine(
          'm2p3-13',
          [
            { text: "And we thought we could establish some key points of a successful debate there, like that debates are effective methods for considering an issue, and that you need to understand both sides of an argument in order to support one side effectively. " },
            { text: "We think it'll be best if we can use an issue that the students already have strong opinions about", qNums: [24] },
            { text: '.' },
          ],
          'Fiona'
        ),
        sLine('m2p3-14', [{ text: 'Then some people will be happy to speak in support of it, and others to oppose it.' }], 'Daniel'),
        sLine('m2p3-15', [{ text: 'Right. What else do you want to do at the meeting?' }], 'Tutor'),
        sLine(
          'm2p3-16',
          [
            { text: "Well, we've got to think about how people will do the background research for the debate. We could organise everyone into two teams. " },
            { text: "That should save time for the main speakers – they won't have to do it on their own", qNums: [25] },
            { text: '.' },
          ],
          'Daniel'
        ),
        sLine('m2p3-17', [{ text: "And we'll need to decide on some rules, like how long each person speaks for, and to select a chair for the debate – someone who's really confident." }], 'Fiona'),
        sLine(
          'm2p3-18',
          [{ text: "Fine. Now, I think you should have some sort of follow-up to the debate. After it's over, I'd like you to get everyone to write a short essay focusing on what they gained from participating in it, and in turn, that can feed into the work we've been doing on learning and motivation." }],
          'Tutor'
        ),
        sLine('m2p3-19', [{ text: 'Would you be willing to read them and report back? I mean, give some feedback on them', qNums: [26] }, { text: '.' }], 'Daniel'),
        sLine('m2p3-20', [{ text: "I wouldn't have made the suggestion if I wasn't." }], 'Tutor'),
        sLine('m2p3-21', [{ text: 'Thanks.' }], 'Daniel'),
        sLine('m2p3-22', [{ text: 'Before you hear the rest of the discussion, you have some time to look at questions 27 to 30. Now listen and answer questions 27 to 30.' }], undefined, true),
        sLine('m2p3-23', [{ text: "OK, now let's think a bit more about the meeting. You need to decide exactly how you'll introduce the students to different features of a debate." }], 'Tutor'),
        sLine('m2p3-24', [{ text: 'Well, first of all, we need to inform everyone about what actually happens at a debate – the procedures and so on. We could talk about that and write the main information on the board.' }], 'Fiona'),
        sLine('m2p3-25', [{ text: 'Or instead of that, ' }, { text: 'we could make a summary of the main stages and hand that out', qNums: [27] }, { text: ', then talk it through.' }], 'Daniel'),
        sLine('m2p3-26', [{ text: "Yes, OK, that's better." }], 'Fiona'),
        sLine('m2p3-27', [{ text: 'But we do need to talk about body language as well.' }], 'Daniel'),
        sLine(
          'm2p3-28',
          [
            { text: "Yes, that's a very important tool. " },
            { text: "I've got an interesting article on that", qNums: [28] },
            { text: ', with some good diagrams of techniques for things like eye contact. ' },
            { text: "I'll make some copies for you to give out", qNums: [28] },
            { text: '.' },
          ],
          'Tutor'
        ),
        sLine('m2p3-29', [{ text: "Great. Then we need to think about where people will find the information on the debate topic, so they'll need to know where to look for the information. We could compile a list of sources – textbooks and articles and so on." }], 'Fiona'),
        sLine(
          'm2p3-30',
          [
            { text: 'We could, but ' },
            { text: "couldn't people offer their own suggestions and advice on that at the meeting instead?", qNums: [29] },
          ],
          'Daniel'
        ),
        sLine('m2p3-31', [{ text: 'Yes, get everyone involved.' }], 'Fiona'),
        sLine('m2p3-32', [{ text: 'Right.' }], 'Tutor'),
        sLine('m2p3-33', [{ text: "What about preparation for asking and answering questions? We could try to demonstrate that, but I'm not sure how." }], 'Daniel'),
        sLine('m2p3-34', [{ text: 'Maybe ' }, { text: 'we could put up a list of points on the board, then discuss them', qNums: [30] }, { text: '.' }], 'Tutor'),
        sLine('m2p3-35', [{ text: 'Yes, that sounds better. Thanks.' }], 'Daniel'),
        sLine('m2p3-36', [{ text: "OK, well, let's meet up again..." }], 'Tutor'),
        sLine('m2p3-37', [{ text: 'That is the end of Part 3. You now have 30 seconds to check your answers to Part 3.' }], undefined, true),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – Crisis Communication Theory',
      lines: [
        sLine(
          'm2p4-0',
          [{ text: 'Part 4. You will hear part of a lecture to business management students about what managers should do when their organisation faces a crisis. First, you have some time to look at questions 31 to 40. Now listen carefully and answer questions 31 to 40.' }],
          undefined,
          true
        ),
        sLine(
          'm2p4-1',
          [{ text: 'Today I want to talk about how organisations can respond to a crisis, which happens when a serious problem occurs suddenly and must be dealt with quickly. I will talk about a theory that tells crisis managers how to communicate in different kinds of crises.' }],
          'Lecturer'
        ),
        sLine(
          'm2p4-2',
          [
            { text: 'Some people ask why we need theory in crisis communication. ' },
            { text: "Isn't logic the answer?", qNums: [31] },
            { text: ' Yes, it is, sometimes. But organisations often handle crisis communication badly. What we find is that in reality, ' },
            { text: 'much of the advice that organisations receive on how to respond to a crisis is just a guess', qNums: [32] },
            { text: ". Theory and research allow us to take those suggestions and test them. Then managers can be given advice based on actual evidence of what works and what doesn't." },
          ]
        ),
        sLine(
          'm2p4-3',
          [
            { text: 'Crisis theory has categorised three general types of crises. One type is a crisis where the organisation is a victim and has very little responsibility. For example, ' },
            { text: 'this kind of crisis could be caused by a rumour', qNums: [33] },
            { text: ". The second kind is accidental. There isn't much responsibility, because there are other outside factors that contributed to it. And the third one, and the most difficult to actually manage, is a preventable crisis. In this kind of crisis, " },
            { text: 'those affected believe strongly that a mistake was made within the organisation', qNums: [34] },
            { text: '. The type of crisis is important, because the more people think the organisation is responsible for the crisis, the angrier they become at the organisation.' },
          ]
        ),
        sLine(
          'm2p4-4',
          [
            { text: "The theory begins by suggesting a two-part basic response that can be used in all kinds of crisis. The first part is to provide information to those affected so that they can protect themselves from further harm. Many crises pose a risk to people. For example, if there is a chemical release, people might have to evacuate an area. Or if there's a product which could be harmful, people need to be told about it so they don't buy it, or so, if they have bought it, they can return it. " },
            { text: 'The second part of the basic response is to communicate the action the organisation is planning', qNums: [35] },
            { text: ' in order to prevent another crisis. This is important because those affected by a crisis are often concerned that it is going to happen again.' },
          ]
        ),
        sLine(
          'm2p4-5',
          [
            { text: 'Beyond this basic response, crisis managers also have other tools to shape how people think about the crisis. Crisis managers can use several strategies to do this. One strategy is to diminish the crisis. ' },
            { text: 'If crisis managers have proof which is convincing, they can argue that a crisis is not as bad as people think', qNums: [36] },
            { text: '. If they can argue this successfully, the harmful effects are reduced. Another way to shape thinking is to give excuses which emphasise a lack of intent. Therefore, people will see the crisis as an accident. This is important because an accidental crisis is much easier to manage than an intentional crisis.' },
          ]
        ),
        sLine(
          'm2p4-6',
          [
            { text: "Crisis managers can also protect the organisation's reputation when there is a major crisis. " },
            { text: 'Their first goal is to reduce the negative opinions generated by the crisis', qNums: [37] },
            { text: '. This can be done by presenting new positive facts and figures about the organisation, or by reminding people of past good works done by the organisation.' },
          ]
        ),
        sLine(
          'm2p4-7',
          [
            { text: 'Rebuild strategies are useful for preventable crises, or when there has been a series of accidental crises, ' },
            { text: 'as these crises present a severe threat to the perceived reliability of the organisation', qNums: [38] },
            { text: '. For example, a crisis where the organisation is clearly at fault or broke a law can be very damaging and can result in loss of business. Rebuild strategies can also be used to reduce the impact of the crisis. To do this, crisis managers say and do things to benefit those affected by the crisis.' },
          ]
        ),
        sLine(
          'm2p4-8',
          [
            { text: 'So the reputation of the organisation can also be protected in practical ways. ' },
            { text: 'The problem can sometimes be addressed by offering an apology to those affected by the crisis', qNums: [39] },
            { text: '. This may be sufficient action when the problem is relatively minor. However, ' },
            { text: 'if the crisis is very severe, the most common strategy is to offer compensation to those affected', qNums: [40] },
            { text: '.' },
          ]
        ),
        sLine(
          'm2p4-9',
          [{ text: 'So, to summarise, crisis communication theory is interesting to managers as it gives positive guidance on how to respond. It can help them figure out which strategy...' }]
        ),
        sLine('m2p4-10', [{ text: 'That is the end of Part 4. You now have half a minute to check your answers. That is the end of the listening test.' }], undefined, true),
      ],
    },
  ],

  // =========================================================================
  // MOCK 3: Interstate Moves / Josef Nakash / Green Innovations / Peer Obs
  // =========================================================================
  'lmock-3': [
    {
      partNumber: 1,
      title: 'Part 1 – Interstate Moves Made Easy',
      lines: [
        sLine(
          'm3p1-0',
          [{ text: 'Part 1. You will hear a telephone conversation between a representative of a moving company and a customer. First, you have some time to look at questions 1 to 3. Now listen carefully and answer questions 1 to 3.' }],
          undefined,
          true
        ),
        sLine('m3p1-1', [{ text: 'Good morning, Interstate Moves Made Easy. Can I help you?' }], 'Agent'),
        sLine('m3p1-2', [{ text: "Yes, my husband is being transferred to Sydney, and I'm wondering if you could help me find suitable rental accommodation." }], 'Anne'),
        sLine('m3p1-3', [{ text: 'Certainly. Now let me just get a form, then I can get some details. Can you give me a name, please?' }], 'Agent'),
        sLine('m3p1-4', [{ text: "Yes, it's Anne Jones." }], 'Anne'),
        sLine('m3p1-5', [{ text: "And what's your number at home?" }], 'Agent'),
        sLine('m3p1-6', [{ text: '6621 8047.' }], 'Anne'),
        sLine('m3p1-7', [{ text: 'And do you have a mobile number?' }], 'Agent'),
        sLine('m3p1-8', [{ text: 'No, but I can give you my ' }, { text: 'work', qNums: [1] }, { text: " number. It's 0427 139 684." }], 'Anne'),
        sLine('m3p1-9', [{ text: 'Fine. And you said you were planning to move to Sydney, is that right?' }], 'Agent'),
        sLine('m3p1-10', [{ text: 'Yes.' }], 'Anne'),
        sLine('m3p1-11', [{ text: "Ah, how exciting. It's a lovely city. And where are you living now?" }], 'Agent'),
        sLine('m3p1-12', [{ text: "We're over in Western Australia, in a place called Somerton." }], 'Anne'),
        sLine('m3p1-13', [{ text: 'Can you spell that, please?' }], 'Agent'),
        sLine('m3p1-14', [{ text: "Yes, it's " }, { text: 'S-O-M-E-R-T-O-N', qNums: [2] }, { text: '.' }], 'Anne'),
        sLine('m3p1-15', [{ text: "That's going to be a big move for you, isn't it?" }], 'Agent'),
        sLine('m3p1-16', [{ text: "Yes. Well, we've been here in Western Australia for a few years now, so it seems like a good time to move." }], 'Anne'),
        sLine('m3p1-17', [{ text: "OK, so it's you, your husband and any children?" }], 'Agent'),
        sLine('m3p1-18', [{ text: "Yes, just one child, Ben. He's two, but he's going to be " }, { text: 'three', qNums: [3] }, { text: ' next week.' }], 'Anne'),
        sLine('m3p1-19', [{ text: 'OK.' }], 'Agent'),
        sLine('m3p1-20', [{ text: 'Before you hear the rest of the conversation, you have some time to look at questions 4 to 10. Now listen and answer questions 4 to 10.' }], undefined, true),
        sLine('m3p1-21', [{ text: "Right, so let's think about accommodation first of all. What kind of place are you looking for? Presumably something large enough for your whole family." }], 'Agent'),
        sLine('m3p1-22', [{ text: "Yes. We're in a lovely big house at the moment, but I realise we won't be able to afford that in Sydney. So I'd be happy in a " }, { text: 'flat', qNums: [4] }, { text: ', as long as there is enough space.' }], 'Anne'),
        sLine('m3p1-23', [{ text: "Yes, I think it's a lot easier to find a flat here at the moment. Do you have any idea what sort of area you'd like to be in?" }], 'Agent'),
        sLine('m3p1-24', [{ text: "I'd prefer the " }, { text: 'north', qNums: [5] }, { text: " to the south, but I've heard it's a lot more expensive. Is that right?" }], 'Anne'),
        sLine('m3p1-25', [{ text: 'Yes, it can be more expensive, but there are some lovely flats there.' }], 'Agent'),
        sLine('m3p1-26', [{ text: 'Well, that would be my first choice then.' }], 'Anne'),
        sLine('m3p1-27', [{ text: 'Great. And how many bedrooms do you want?' }], 'Agent'),
        sLine('m3p1-28', [{ text: 'Well, there are only three of us, but I would like an extra room for visitors and one for an office, so four would be great.' }], 'Anne'),
        sLine('m3p1-29', [{ text: 'Of course. Now, what about special facilities? Is there anything that you particularly require?' }], 'Agent'),
        sLine('m3p1-30', [{ text: "Well, of course we'll miss our big garden, and I realise that is out of the question, but it has to be near a " }, { text: 'park', qNums: [6] }, { text: '.' }], 'Anne'),
        sLine('m3p1-31', [{ text: "OK, I'll put that on the form. And is there anything else? What about a shopping centre?" }], 'Agent'),
        sLine('m3p1-32', [{ text: "I'm not much of a shopper, but we're very keen on keeping fit, and I'm teaching Ben to swim, so a " }, { text: 'pool', qNums: [7] }, { text: ' would be great. Would that be possible?' }], 'Anne'),
        sLine('m3p1-33', [{ text: "Well, it all depends on how much you're prepared to pay, but I'll put it down as one of your requirements anyway. Now, what about rent? How much do you want to spend per week?" }], 'Agent'),
        sLine('m3p1-34', [{ text: 'What sort of prices are properties like these?' }], 'Anne'),
        sLine('m3p1-35', [{ text: "Usually in the region of $500, and up to $1,000 for the really luxurious ones. But I'd say for " }, { text: '$650', qNums: [8] }, { text: ' a week you could get a really nice flat with everything you want.' }], 'Agent'),
        sLine('m3p1-36', [{ text: "OK, let's say up to that, then." }], 'Anne'),
        sLine('m3p1-37', [{ text: 'Great. Now, last of all, when are you planning to move over here?' }], 'Agent'),
        sLine('m3p1-38', [{ text: "We're fairly flexible about when we get over there, but we've got to move out of our house by the 1st of December. We're planning on travelling around a little to visit friends and family, but we would definitely like to move into our new house by " }, { text: 'December 15th', qNums: [9] }, { text: ', ready for Christmas.' }], 'Anne'),
        sLine('m3p1-39', [{ text: "Right, I'll put that down as your moving-in date. We can always alter it later. Is there anything else I can do? Obviously you don't need to find a school yet." }], 'Agent'),
        sLine('m3p1-40', [{ text: "No, but I'd like to fly to Sydney next month, on the 31st of August, to check out some properties." }], 'Anne'),
        sLine('m3p1-41', [{ text: "That's a great idea. Would you like me to book your flight or a hotel for you?" }], 'Agent'),
        sLine('m3p1-42', [{ text: "Actually, I've already booked my flight, but we do need a " }, { text: 'hotel', qNums: [10] }, { text: ". Somewhere near to the properties would be great. I'll be travelling with Ben, and we'll just stay overnight." }], 'Anne'),
        sLine('m3p1-43', [{ text: "That's fine. I'll organise that as soon as I can. Well, I look forward to seeing you soon, Anne." }], 'Agent'),
        sLine('m3p1-44', [{ text: 'That is the end of Part 1. You now have one minute to check your answers to Part 1.' }], undefined, true),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – Photographer: Josef Nakash',
      lines: [
        sLine('m3p2-0', [{ text: 'Part 2. You will hear an art gallery guide talking to a group of visitors about the work of a photographer called Josef Nakash. First you have some time to look at questions 11 to 16. Now listen carefully and answer questions 11 to 16.' }], undefined, true),
        sLine(
          'm3p2-1',
          [
            { text: "As some of you may know, here in the art gallery, we have an impressive collection of the work of the photographer Josef Nakash. Just to give you a little background: Nakash was born in Turkey and then emigrated to Syria. Two years later, his father got a job in Canada, so the whole family, including Josef's brother and two sisters, moved again. " },
            { text: "Nakash's uncle, who had also emigrated to Canada, saw great potential in the boy, and arranged for him to work as an apprentice in a photography studio", qNums: [11] },
            { text: ', and the rest, as they say, is history.' },
          ],
          'Guide'
        ),
        sLine(
          'm3p2-2',
          [
            { text: "We've had a substantial body of Nakash's work in the gallery for about ten years now, and I always wondered what it was that made his photos different. Only quite recently, I was amazed to discover that when photographing people, " },
            { text: "he invariably used a very strong light to bring out the qualities of a person's hands", qNums: [12] },
            { text: ". And it's this that makes his portraits so identifiable, because whether they're taken at night or during the day, they all use this technique." },
          ]
        ),
        sLine(
          'm3p2-3',
          [
            { text: "You'll see many of his portraits here, and I think you'll agree that " },
            { text: 'they demonstrate that he was able to show the deeper personality of the individual', qNums: [13] },
            { text: ". They are never just a pose for the camera. He wasn't interested in people who only wanted to show a glorified image of themselves looking beautiful. Not all of the people he worked with found him a very calming influence." },
          ]
        ),
        sLine(
          'm3p2-4',
          [
            { text: "He'd been working away in relative obscurity " },
            { text: 'until he took a photo of a government minister. This image brought him to international prominence', qNums: [14] },
            { text: ', and he went on to photograph many world-famous movie stars, as well as a Canadian Olympic gold medallist.' },
          ]
        ),
        sLine(
          'm3p2-5',
          [
            { text: "I met him only once, and he told me how his daughter had wanted to leave school at an early age to become a photographer, and how he told her that she had the eyes of a 15-year-old, and that if she left, she'd always just have the eyes of a 15-year-old. But " },
            { text: 'if she finished her schooling, she might become a great photographer, and she would definitely always be a well-rounded, interesting person', qNums: [15] },
            { text: '.' },
          ]
        ),
        sLine(
          'm3p2-6',
          [
            { text: "You'll see in the gallery examples not only of his portraits, but also some landscapes and photographs of iconic architecture. " },
            { text: 'In my view, the scenes of cornfields are where he has excelled', qNums: [16] },
            { text: ', but most people regard his portraits as among the best in the world.' },
          ]
        ),
        sLine('m3p2-7', [{ text: 'Before you hear the rest of the talk, you have some time to look at questions 17 to 20. Now listen and answer questions 17 to 20.' }], undefined, true),
        sLine(
          'm3p2-8',
          [
            { text: "You'll see that we've grouped his photographs according to subject. The first group you'll come across is a series of photos showing children by a lake collecting wildflowers. That's near the house where he lived. But " },
            { text: "what you really shouldn't miss, I think, is the ones of the city squares and alleys of Quebec and Ottawa", qNums: [17, 18] },
            { text: ". They're amazing for their details, " },
            { text: 'as are the ones showing geese and swans flying off into the distance', qNums: [17, 18] },
            { text: ". Then there's a group showing people with their pets. We think some may be a family member's, but we haven't been able to identify them, so they're of limited interest." },
          ],
          'Guide'
        ),
        sLine(
          'm3p2-9',
          [
            { text: 'We hope you like the exhibition of his work. I have to admit we did have a couple of problems when we first got the photographs. First, we sorted them into groups and allocated rooms to house them all – there are hundreds. ' },
            { text: 'Because our building is built mainly of glass and steel, we had the challenge of making sure the photographs would be protected from the sun.', qNums: [19, 20] },
            { text: ' But actually, we got these blinds, and they seem to have done the trick. Then, when we were framing the photographs, ' },
            { text: 'we realised that some were in bad condition, and we had to do a fair amount of research to figure out how best to preserve them', qNums: [19, 20] },
            { text: ' and prevent further deterioration.' },
          ]
        ),
        sLine('m3p2-10', [{ text: "Well, I'll now leave you to wander around the collection at leisure." }]),
        sLine('m3p2-11', [{ text: 'That is the end of Part 2. You now have 30 seconds to check your answers to Part 2.' }], undefined, true),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Green Innovations',
      lines: [
        sLine('m3p3-0', [{ text: 'Part 3. You will hear two development studies students called Paul and Emily discussing examples of green technology in preparation for a seminar presentation. First you have some time to look at questions 21 to 25. Now listen carefully and answer questions 21 to 25.' }], undefined, true),
        sLine('m3p3-1', [{ text: "Hi Paul. Can we just go over the stuff we're presenting at next week's green technology seminar?" }], 'Emily'),
        sLine('m3p3-2', [{ text: 'Yes, fine by me, Emily.' }], 'Paul'),
        sLine('m3p3-3', [{ text: "I know we've chosen the innovations that we want to focus on, but Dr Stevens said we should consider the main impact of each one, rather than simply describing the design. So can we discuss that?" }], 'Emily'),
        sLine('m3p3-4', [{ text: 'OK.' }], 'Paul'),
        sLine('m3p3-5', [{ text: 'What about the solar-powered water pump? Is it safer, or easier to operate?' }], 'Emily'),
        sLine('m3p3-6', [{ text: "I shouldn't think so, but it does extend the farmer's growing season, because they can bring up groundwater in the drier months." }], 'Paul'),
        sLine('m3p3-7', [{ text: 'Right. And that would have the effect of ' }, { text: 'allowing them to earn more', qNums: [21] }, { text: '.' }], 'Emily'),
        sLine('m3p3-8', [{ text: 'Shall we highlight that impact, then?' }], 'Paul'),
        sLine('m3p3-9', [{ text: 'Yes, OK. Did you see that design for a new school building?' }], 'Emily'),
        sLine('m3p3-10', [{ text: 'Yes. I really like the look of that. It\'s simple, but very attractive.' }], 'Paul'),
        sLine('m3p3-11', [{ text: "Right, but the main thing about that is it's constructed entirely from local materials, so " }, { text: 'it avoids the need to transport stuff from other countries', qNums: [22] }, { text: '.' }], 'Emily'),
        sLine('m3p3-12', [{ text: "Yes, that's really good, isn't it?" }], 'Paul'),
        sLine('m3p3-13', [{ text: 'Next, the new type of cooking stove. I think the main benefit of that is that it keeps the air cleaner.' }], 'Emily'),
        sLine('m3p3-14', [{ text: 'Right, so ' }, { text: "it doesn't cause coughs and colds", qNums: [23] }, { text: '. And as far as I know, it cooks food just as quickly too. I think it looks nice as well.' }], 'Paul'),
        sLine('m3p3-15', [{ text: 'Then the treadle pump. That was a really useful invention. ' }, { text: "People who own one don't have to spend ages every day getting water", qNums: [24] }, { text: ' for washing and cooking. They can simply pump up well water.' }], 'Emily'),
        sLine('m3p3-16', [{ text: "And if they don't have to waste energy on that, they can do more productive things instead. And the solar light – " }, { text: "that's much better than a traditional lamp, because it's less of a fire hazard", qNums: [25] }, { text: '.' }], 'Paul'),
        sLine('m3p3-17', [{ text: 'Yes. I bet schoolchildren love it. They can do their homework more easily.' }], 'Emily'),
        sLine('m3p3-18', [{ text: 'Before you hear the rest of the discussion, you have some time to look at questions 26 to 30. Now listen and answer questions 26 to 30.' }], undefined, true),
        sLine('m3p3-19', [{ text: "Right. Well, the other thing we've got to do is prepare some PowerPoint slides about that new irrigation machine." }], 'Paul'),
        sLine('m3p3-20', [{ text: "OK. Well, let's start with a simple overview. You know, that it's designed to draw water from under the ground, either to spray straight onto farm crops or to store for later use. Those are the main points. Oh, plus that it can be moved around the fields easily because it's very light." }], 'Emily'),
        sLine('m3p3-21', [{ text: "Yes, that's good. Then we definitely need some images. I've downloaded some photos, but I think we should show this diagram too. It's clearer." }], 'Paul'),
        sLine('m3p3-22', [{ text: "Oh yes, that looks good. Let's put some labels on, shall we? Let's start with the inlet pipe for the water. Is it the one on the left of the diagram?" }], 'Emily'),
        sLine('m3p3-23', [{ text: 'No, ' }, { text: "it's the one with the right-angled bend in it, on the bottom right", qNums: [26] }, { text: ". It's what the water's sucked up into." }], 'Paul'),
        sLine('m3p3-24', [{ text: 'Oh yes, of course. Then when you want to use the water straight away, you can attach a water sprinkler, can\'t you?' }], 'Emily'),
        sLine('m3p3-25', [{ text: 'Yes, and ' }, { text: 'that sprinkler fits onto the end of the short horizontal pipe on the left', qNums: [27] }, { text: '.' }], 'Paul'),
        sLine('m3p3-26', [{ text: 'Oh, OK. And how does the pump action work?' }], 'Emily'),
        sLine('m3p3-27', [{ text: 'Well, you have to push down the piston.' }], 'Paul'),
        sLine('m3p3-28', [{ text: "That's that thin vertical rod? The one on the right?" }], 'Emily'),
        sLine('m3p3-29', [{ text: 'No, ' }, { text: 'the one near the middle of the diagram', qNums: [28] }, { text: '.' }], 'Paul'),
        sLine('m3p3-30', [{ text: "OK. Where's the cylinder, then? Is that " }, { text: 'the drum-shaped container', qNums: [29] }, { text: '?' }], 'Emily'),
        sLine('m3p3-31', [{ text: "Yes. There are two of them, but you can't really see the other one very well from this angle. When the piston's moved, it creates a vacuum inside it, and the water is sucked in. And the whole machine is operated by foot. Apparently, it's built in such a way that you don't have to press very hard to work it." }], 'Paul'),
        sLine('m3p3-32', [{ text: 'Yes, and ' }, { text: 'the pedals are those two long planks at the top', qNums: [30] }, { text: '. Someone would stand on those to work the machine.' }], 'Emily'),
        sLine('m3p3-33', [{ text: "Look, it's smaller than you think, isn't it?" }], 'Paul'),
        sLine('m3p3-34', [{ text: "Oh, yes. Good. Well, I think we're just about ready to..." }], 'Emily'),
        sLine('m3p3-35', [{ text: 'That is the end of Part 3. You now have 30 seconds to check your answers to Part 3.' }], undefined, true),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – Language teaching: peer observation project',
      lines: [
        sLine('m3p4-0', [{ text: 'Part 4. You will hear a language teacher from a university in Scotland talking at a conference about a classroom research project that she did with a teacher in China. First you have some time to look at questions 31 to 40. Now listen carefully and answer questions 31 to 40.' }], undefined, true),
        sLine(
          'm3p4-1',
          [{ text: "I'd like to tell you about a piece of classroom research I took part in. I got involved in this research through a social media group I belong to, which was basically a forum for language teachers in different countries to share ideas, and they wanted to recruit teachers to take part in a project where pairs of teachers working in different countries would observe and review each other's teaching – a kind of peer observation project." }],
          'Speaker'
        ),
        sLine(
          'm3p4-2',
          [{ text: "I was interested in this because a lot of the students we train in Scotland come from overseas to study, and they're often well prepared for university in terms of their academic knowledge, but the need for them to find out more about the culture of their prospective host nation sometimes gets overlooked. And yet this is important, because it will affect the way they learn and their whole educational experience." }]
        ),
        sLine(
          'm3p4-3',
          [
            { text: "So I got involved last year, and I'm lucky I had lots of support from my " },
            { text: 'manager', qNums: [31] },
            { text: ', who encouraged me in various ways. He was also quite impressed when he realised I could basically get on and do it myself, without needing to ask my colleagues to help out or anything.' },
          ]
        ),
        sLine(
          'm3p4-4',
          [
            { text: 'So let me tell you a bit about the method we used. My institution has direct links with universities in China and other countries, so I teamed up with a teacher from a Chinese university to work with. As a way of breaking the ice, we each sent an initial ' },
            { text: 'email', qNums: [32] },
            { text: " to each other, as the time difference meant that phone calls weren't really practical. It's surprising just how much we learned about one another from that." },
          ]
        ),
        sLine(
          'm3p4-5',
          [
            { text: 'For the next stage, the plan was that we would put a ' },
            { text: 'video', qNums: [33] },
            { text: " of our lesson up on a password-protected website. Technical difficulties initially slowed us down, but in the end it worked well. As for choosing what to observe, we agreed it made sense to both focus on the same skill, whether writing, listening or whichever. We opted for " },
            { text: 'reading', qNums: [34] },
            { text: ' classes as our focus in the end, having decided that to record our speaking classes would be impractical, due to the difficulty of listening to individual voices during an oral group task.' },
          ]
        ),
        sLine(
          'm3p4-6',
          [
            { text: "So once we'd taught the lesson and the other had had a chance to review it, we'd talk through our findings. These discussions took from 50 to 60 minutes and were on a fairly ad hoc basis. We discussed all sorts of things, but one theme we kept coming back to was how effective or otherwise the " },
            { text: 'materials', qNums: [35] },
            { text: ' that we used for teaching were. And the other thing, no matter if the class size was large or small, is that we both often felt rather constrained by the ' },
            { text: 'timetable', qNums: [36] },
            { text: ", which remained fixed throughout the year, regardless of what term it was. This affected us both, and yet as teachers, we didn't really have much say in it." },
          ]
        ),
        sLine(
          'm3p4-7',
          [
            { text: "For me, it was fascinating to think about the differences between my classes in Scotland and my Chinese colleague's. There were so many, even things like the seating arrangements. My class were arranged in a " },
            { text: 'circle', qNums: [37] },
            { text: ", in contrast to my colleague's students, who sat in rows. And there was a platform in some of the classrooms for the teacher." },
          ]
        ),
        sLine(
          'm3p4-8',
          [
            { text: 'And the content of the classes – well, my group in Scotland was made up of a group of Chinese students. I do speak some Chinese, and actually I found I was more likely to exploit ' },
            { text: 'translation', qNums: [38] },
            { text: ' than my colleague in China was. My students found this really useful, especially when dealing with grammatical problems. We found we both spent the same amount of time on pronunciation, but I found that my colleague in China spent a significant amount of time on ' },
            { text: 'spelling', qNums: [39] },
            { text: '. She spent about twice as long on that as I did.' },
          ]
        ),
        sLine(
          'm3p4-9',
          [
            { text: "Anyway, to conclude, I'm convinced that this research, which involves getting feedback from an overseas colleague, is worthwhile. It's imperative that there's " },
            { text: 'trust', qNums: [40] },
            { text: " between the teachers involved, as otherwise the project could do more harm than good. But in my case, I'm confident it all paid off." },
          ]
        ),
        sLine('m3p4-10', [{ text: 'That is the end of Part 4. You now have one minute to check your answers to Part 4. That is the end of the listening test.' }], undefined, true),
      ],
    },
  ],

  // =========================================================================
  // MOCK 4: Medical Consultation / Oceanic Island / Food Research / Fossil Park
  // =========================================================================
  'lmock-4': [
    {
      partNumber: 1,
      title: 'Part 1 – Medical Consultation',
      lines: [
        sLine('m4p1-0', [{ text: 'Part 1. You will hear a woman talking to a doctor about the problem with her eyes. First, you have some time to look at questions 1 to 4. Now listen carefully and answer questions 1 to 4.' }], undefined, true),
        sLine('m4p1-1', [{ text: 'Good afternoon. Take a seat.' }], 'Doctor'),
        sLine('m4p1-2', [{ text: 'Oh, thank you, Dr Jackson.' }], 'Anu'),
        sLine('m4p1-3', [{ text: 'How can I help you?' }], 'Doctor'),
        sLine('m4p1-4', [{ text: "I'm feeling a bit unwell these days. I hope you can give me some advice." }], 'Anu'),
        sLine('m4p1-5', [{ text: 'OK, could we start off with some basic details so that I can fill in the patient form?' }], 'Doctor'),
        sLine('m4p1-6', [{ text: 'Sure.' }], 'Anu'),
        sLine('m4p1-7', [{ text: "First of all, what's your full name, please?" }], 'Doctor'),
        sLine('m4p1-8', [{ text: "It's Anu Atkinson." }], 'Anu'),
        sLine('m4p1-9', [{ text: 'Could you spell your family name?' }], 'Doctor'),
        sLine('m4p1-10', [{ text: 'A-T-K-I-N-S-O-N', qNums: [1] }, { text: '.' }], 'Anu'),
        sLine('m4p1-11', [{ text: 'Atkinson. Do you know your postcode?' }], 'Doctor'),
        sLine('m4p1-12', [{ text: "Yes. I think it's E-L-2-1-4-F-B. Let me check... Oh sorry, it's actually " }, { text: 'EL14 2BF', qNums: [2] }, { text: '.' }], 'Anu'),
        sLine('m4p1-13', [{ text: 'Thanks. And where are you living now?' }], 'Doctor'),
        sLine('m4p1-14', [{ text: "At the moment I'm living with my parents on " }, { text: "Queen's", qNums: [3] }, { text: ' Avenue.' }], 'Anu'),
        sLine('m4p1-15', [{ text: 'OK, got that. And your date of birth?' }], 'Doctor'),
        sLine('m4p1-16', [{ text: 'October 1st, ' }, { text: '1986', qNums: [4] }, { text: '.' }], 'Anu'),
        sLine('m4p1-17', [{ text: "Oh, what a coincidence. It's my birthday too, but I was born in 1984. Do you have a telephone number that I can contact you on?" }], 'Doctor'),
        sLine('m4p1-18', [{ text: "Yes, it's 875934, but I'm out and about a lot in the afternoon and evening." }], 'Anu'),
        sLine('m4p1-19', [{ text: 'So the best time to ring you is in the morning?' }], 'Doctor'),
        sLine('m4p1-20', [{ text: 'Yes.' }], 'Anu'),
        sLine('m4p1-21', [{ text: 'Fine, got that.' }], 'Doctor'),
        sLine('m4p1-22', [{ text: 'Before you hear the rest of the conversation, you have some time to look at questions 5 to 10. Now listen carefully and answer questions 5 to 10.' }], undefined, true),
        sLine('m4p1-23', [{ text: 'Now, what exactly brings you here?' }], 'Doctor'),
        sLine('m4p1-24', [{ text: 'Well, my eyes seem to have some problems whenever I spend more than half an hour reading books or working on the computer.' }], 'Anu'),
        sLine('m4p1-25', [{ text: 'Hmm, I see. Is this a new problem or an old one? I mean, has it been happening for a long time?' }], 'Doctor'),
        sLine('m4p1-26', [{ text: 'No, it started just three days ago. Oh no, I think it was ' }, { text: 'five', qNums: [5] }, { text: ' days ago, in the gym, after I played badminton.' }], 'Anu'),
        sLine('m4p1-27', [{ text: 'So it was after you played badminton. What is the symptom exactly?' }], 'Doctor'),
        sLine('m4p1-28', [{ text: 'I see these ' }, { text: 'flashing', qNums: [6] }, { text: " lights. I can't figure out what happened. Do you know what it is?" }], 'Anu'),
        sLine('m4p1-29', [{ text: "I don't know that either at the moment. What was the condition of the room where you played badminton? Was it very dark?" }], 'Doctor'),
        sLine('m4p1-30', [{ text: 'Oh, it was very ' }, { text: 'bright', qNums: [7] }, { text: ". Sometimes I couldn't even open my eyes. Since then I haven't been able to see things clearly." }], 'Anu'),
        sLine('m4p1-31', [{ text: 'Oh, that might be the reason. And have you ever been treated before for anything like dizziness?' }], 'Doctor'),
        sLine('m4p1-32', [{ text: 'Well, I went into ' }, { text: 'Central', qNums: [8] }, { text: " Hospital last month because of a severe headache, and they kept me in for observation for a couple of days, but they couldn't find anything wrong." }], 'Anu'),
        sLine('m4p1-33', [{ text: "OK, I'll make a note of that too." }], 'Doctor'),
        sLine('m4p1-34', [{ text: 'Thank you.' }], 'Anu'),
        sLine(
          'm4p1-35',
          [
            { text: "I think I've got all the information I need right now, and there are two suggestions for you. One is that you should take a good rest. If you find yourself looking at a " },
            { text: 'screen', qNums: [9] },
            { text: ' for too long, you should look away. Focus on a point in the distance for approximately 10 to 20 seconds, and then focus on something closer to you. Repeating this a few times should keep your eyes from getting tired.' },
          ],
          'Doctor'
        ),
        sLine('m4p1-36', [{ text: 'Thanks. And what about the second one?' }], 'Anu'),
        sLine(
          'm4p1-37',
          [
            { text: "I'll give you some eye drops. You can use them before bed. That should reduce levels of eye " },
            { text: 'strain', qNums: [10] },
            { text: ". Here's the prescription. If the situation doesn't improve in a week, come back and see me again." },
          ],
          'Doctor'
        ),
        sLine('m4p1-38', [{ text: 'I see. Thank you for your advice. I will give it a try. Goodbye.' }], 'Anu'),
        sLine('m4p1-39', [{ text: 'Bye.' }], 'Doctor'),
        sLine('m4p1-40', [{ text: 'That is the end of Part 1. You now have one minute to check your answers to Part 1.' }], undefined, true),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – Oceanic Island Travelling',
      lines: [
        sLine('m4p2-0', [{ text: 'Part 2. You will hear a man sharing his experiences with Oceanic Island Travelling. First, you have some time to look at questions 11 to 17. Now listen carefully and answer questions 11 to 17.' }], undefined, true),
        sLine('m4p2-1', [{ text: 'Hello. My name is Damon, and I would like to share my experiences of Oceanic Island Travelling.' }], 'Damon'),
        sLine(
          'm4p2-2',
          [
            { text: "First of all, some of you have been asking me how Oceanic Island Travelling keeps its tour group members updated while they're on the trip. Please note that the information board is updated daily, and we encourage you to check it every morning before you begin your day on the beach, in the cottage, or participating in any of the many activities offered. So please remember to check it at the " },
            { text: 'reception area', qNums: [11] },
            { text: ' in the front of the visitor centre of the resort.' },
          ]
        ),
        sLine(
          'm4p2-3',
          [
            { text: 'You are probably aware of the many different activities offered on our trips. There is something you should know before booking. Reservations are not necessary for most activities, such as sand soccer, beach volleyball and even scuba diving. However, if you are planning to participate in our ' },
            { text: 'water-skiing', qNums: [12] },
            { text: ' activity, we encourage you to book that activity at least 48 hours beforehand, as we hire an outside group to conduct this activity and we need to notify them of how many participants will be involved.' },
          ]
        ),
        sLine(
          'm4p2-4',
          [
            { text: "One of the many activities available to guests is the Mystery Cave Tour. Some people interested in participating in these tours don't know what the ticket price includes. The ticket price includes transportation to the caves. All participants are required to wear a " },
            { text: 'safety helmet', qNums: [13] },
            { text: ' inside the caves, and the ticket has covered that for you. If you are joining this tour, you will need to wear some comfortable shoes, as there will be some walking involved. If you are interested in seeing a map of the Mystery Cave in advance of your trip, you can see it on the Oceanic Island Travelling website. Of course, we will offer you a map of the cave if you need it during the tour, but it will cost an extra fee.' },
          ]
        ),
        sLine(
          'm4p2-5',
          [
            { text: 'For those of you interested in visiting the Davison Wildlife Park, you should know that the park is an excellent site for ' },
            { text: 'families', qNums: [14] },
            { text: ', though it does attract a lot of zoologists to do some research. Again, transportation to the park is included in your ticket price, and please note that children aged 12 and under receive a discounted ticket price.' },
          ]
        ),
        sLine(
          'm4p2-6',
          [
            { text: 'In the wildlife park, children can often watch elephant shows, which are a real attraction, but now some elephants are ill and they need some time to recover. Still, there is another activity that should entertain kids: they are allowed to ' },
            { text: 'feed the animals', qNums: [15] },
            { text: '. This activity is extremely popular with kids.' },
          ]
        ),
        sLine(
          'm4p2-7',
          [
            { text: 'Among the most popular animals at the zoo is our collection of red kangaroos. The size of these kangaroos is similar to that of black bears, but generally they are bigger than ' },
            { text: 'adults', qNums: [16] },
            { text: ". If you're lucky, you might even be able to see some baby kangaroos while you are visiting." },
          ]
        ),
        sLine(
          'm4p2-8',
          [
            { text: 'The crocodiles are also very popular at the wildlife park. These prehistoric animals have a lifespan of over ' },
            { text: '50 years', qNums: [17] },
            { text: ". A male crocodile can even be expected to live to the age of 80. You won't get as close to the crocodiles as you will to some of the other animals in the park, as they are somewhat dangerous; you will be able to view these animals from a distance in their natural habitats." },
          ]
        ),
        sLine('m4p2-9', [{ text: 'Before you hear the rest of the talk, you have some time to look at questions 18 to 20. Now listen and answer questions 18 to 20.' }], undefined, true),
        sLine('m4p2-10', [{ text: 'For those of you that have previously participated in this tour, please know that some of the activities which were previously available are no longer available and have been replaced with new activities.' }], 'Damon'),
        sLine(
          'm4p2-11',
          [
            { text: 'The barbecue and the bonfire are now restricted by ordinance due to fire precautions in the area. Instead of going hiking on the hills, most of our tourists prefer to visit many of the gift shops in the area to ' },
            { text: 'buy souvenirs', qNums: [18, 19, 20] },
            { text: ' for themselves or for family and friends who are not on the tour.' },
          ]
        ),
        sLine(
          'm4p2-12',
          [
            { text: 'The emu farm, which has previously been a popular place to visit, is now temporarily closed for business. But newly available to you is a popular trip offered to the Nelson ' },
            { text: 'Cheese Factory', qNums: [18, 19, 20] },
            { text: ', in which visitors can take a tour and learn all about the process of manufacturing cheese.' },
          ]
        ),
        sLine(
          'm4p2-13',
          [
            { text: "And finally, a visit to the St John's Fruit Farm is another very popular day trip. The fruit farm is within walking distance of our cottages, and you can get there by minibus at this time, but we'll have a few nature trails that go past the cottages in the future. At the farm, you will be able to " },
            { text: 'pick strawberries and apples', qNums: [18, 19, 20] },
            { text: " in the farm's orchards and fields. Many tourists enjoy this activity a lot." },
          ]
        ),
        sLine('m4p2-14', [{ text: "We don't have hill hiking in the area, but we do have tours that involve hiking in other destinations. Contact me if you are interested." }]),
        sLine('m4p2-15', [{ text: 'That is the end of Part 2. You now have half a minute to check your answers.' }], undefined, true),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Research on Food',
      lines: [
        sLine('m4p3-0', [{ text: 'Part 3. You will hear Jack and his tutor discussing a research project on food. First, you have some time to look at questions 21 to 25. Now listen carefully and answer questions 21 to 25.' }], undefined, true),
        sLine('m4p3-1', [{ text: 'Jack, how is your research into food additives and ingredients going?' }], 'Tutor'),
        sLine('m4p3-2', [{ text: "My project is going well, although I haven't quite finished. There are a few remaining points I need to research and some data to compile." }], 'Jack'),
        sLine('m4p3-3', [{ text: "I'm happy to hear it's coming along well. I understand you collaborated with a partner on some aspects of this project. Sometimes it's worth teaming up with a fellow student, especially if you've worked together before and you know you can perform well as a team." }], 'Tutor'),
        sLine(
          'm4p3-4',
          [
            { text: 'Originally I thought the research material would be complicated, so I should ask a friend to help interpret the results. However, it was not as complicated as I imagined. But it turned out having a partner was beneficial, because ' },
            { text: 'there was a lot of research that needed doing', qNums: [21] },
            { text: " and I wouldn't have had the time to do it on my own." },
          ],
          'Jack'
        ),
        sLine('m4p3-5', [{ text: "It's usually a benefit when conducting a research project to interview people that deal with your topic of study regularly. Have you thought about who you could include in your interviewing process? Perhaps supermarket managers would be a good starting point." }], 'Tutor'),
        sLine(
          'm4p3-6',
          [
            { text: "Yeah, it's true that supermarket managers could be important subjects for a survey like this, but I have decided to start with " },
            { text: 'consumers', qNums: [22] },
            { text: " and take down their opinions on what they're eating. Then what I'm going to do is to conduct some surveys with food manufacturers. It's also necessary to know what food manufacturers think." },
          ],
          'Jack'
        ),
        sLine('m4p3-7', [{ text: 'Just remember, you will have to get permission from management before you begin. What information have you found useful for your project so far?' }], 'Tutor'),
        sLine('m4p3-8', [{ text: "I've been examining labels on frequently purchased products, especially ready-made meals, to understand what manufacturers are required to disclose. I found the results interesting. I thought the weight of the product and ingredients would have to be stated on the packaging." }], 'Jack'),
        sLine('m4p3-9', [{ text: 'What did you find instead?' }], 'Tutor'),
        sLine(
          'm4p3-10',
          [
            { text: 'It seems ' },
            { text: 'the price of the food item is the most important consideration', qNums: [23] },
            { text: " of the manufacturers, rather than the consumers' awareness of what they're eating regarding food items that contain the list of ingredients." },
          ],
          'Jack'
        ),
        sLine('m4p3-11', [{ text: 'Was there anything you found particularly surprising, such as which foods are most popular?' }], 'Tutor'),
        sLine(
          'm4p3-12',
          [
            { text: "Unfortunately I couldn't find out much about the popularity of foods from the labels, but I suspect the most frequently bought items would be from the fast food aisle. What really surprised me was " },
            { text: 'the amount of artificial ingredients these foods contain', qNums: [24] },
            { text: ". We're taking in vast amounts of additives every day. As the cost of food goes up, we'll see additives listed in the ingredients more often, as it's cheaper to produce chemicals than grow the natural products." },
          ],
          'Jack'
        ),
        sLine('m4p3-13', [{ text: 'Do you have any concerns over how your project is going? Is it hard to get respondents?' }], 'Tutor'),
        sLine(
          'm4p3-14',
          [
            { text: "That's the easy part. My partner on the project worries that we have much more essential data to collect, but I'm more concerned with the fact that " },
            { text: "we're running out of time", qNums: [25] },
            { text: ' to complete the project.' },
          ],
          'Jack'
        ),
        sLine('m4p3-15', [{ text: 'Before you hear the rest of the discussion, you have some time to look at questions 26 to 30. Now listen and answer questions 26 to 30.' }], undefined, true),
        sLine(
          'm4p3-16',
          [
            { text: 'I have some tips to assist you. You must have a great deal of recorded content to interpret. It may be difficult to compile, so ' },
            { text: 'continuing to work with your partner', qNums: [26] },
            { text: ' is a good option.' },
          ],
          'Tutor'
        ),
        sLine('m4p3-17', [{ text: "Those handheld recorders worked really well. I think I'll use them again for interviewing next time. I've also got to collect some data specific to consumer preferences. It's difficult to find the time." }], 'Jack'),
        sLine(
          'm4p3-18',
          [
            { text: "There's no harm in " },
            { text: 'asking someone else to collect it', qNums: [27] },
            { text: ' and even analyse it. You just need the results. Some of the first-year students would be glad to have the experience.' },
          ],
          'Tutor'
        ),
        sLine('m4p3-19', [{ text: "That would be fantastic. I've got some specific research to do on the ingredients of well-done beef. It's a controversial issue." }], 'Jack'),
        sLine(
          'm4p3-20',
          [
            { text: 'Perhaps you could read some articles on the subject beforehand, although there is not much information available. I understand why you want to include this in your project, but I think you need to weigh up its worth against the time it would take. ' },
            { text: "It wouldn't be worth it", qNums: [28] },
            { text: '.' },
          ],
          'Tutor'
        ),
        sLine('m4p3-21', [{ text: 'True. I still have those interviews in the shopping centre to conduct.' }], 'Jack'),
        sLine(
          'm4p3-22',
          [
            { text: 'I suggest before you begin that ' },
            { text: 'you do some training', qNums: [29] },
            { text: ". Most shopping centre managers want interviewers to act professionally, so you might need to find out some specific information first. You don't want to harass customers." },
          ],
          'Tutor'
        ),
        sLine('m4p3-23', [{ text: "OK, I'll think about that. I've also got to decide on the layout of the results and format it into a logical presentation." }], 'Jack'),
        sLine('m4p3-24', [{ text: 'You can work on that ' }, { text: "once you've gathered all your data", qNums: [30] }, { text: '.' }], 'Tutor'),
        sLine('m4p3-25', [{ text: 'Great. Thanks for your help.' }], 'Jack'),
        sLine('m4p3-26', [{ text: 'That is the end of Part 3. You now have half a minute to check your answers.' }], undefined, true),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – Study of Fossil Park',
      lines: [
        sLine('m4p4-0', [{ text: 'Part 4. You will hear part of a lecture about a fossil park. First, you have some time to look at questions 31 to 40. Now listen carefully and answer questions 31 to 40.' }], undefined, true),
        sLine(
          'm4p4-1',
          [{ text: 'Welcome, students, to the daily talk on the fossils found here at Green Mountain Fossil Park. First, I will tell you a little about the history of our park. The park is designed to educate you on what the environment was like in this area around 5 million years ago, when most of the area was at sea level and near water bodies such as lakes and seas. These bodies of water provided moisture and significant plant and animal variety, which has resulted in the fantastic collection of fossils which you will see today. The fossils here were discovered by mine workers during the 1960s, and the park itself was opened to tourists and students back in 1985.' }],
          'Guide'
        ),
        sLine(
          'm4p4-2',
          [
            { text: "We have three types of fossils here in the park. The first are transitional fossils. These are rare fossils that appear to exhibit traits of an animal's evolutionary ancestors and its descendants, such as an animal showing both dinosaur and bird-like features. Next, we have " },
            { text: 'preserved', qNums: [31] },
            { text: ' fossils, which are more common fossilised remains. These are fossils in which the structure of an animal or plant remains intact, and you can clearly see something like a plant or a fish. Thirdly, we have fossils which indirectly show the activities of animals, such as their tracks and burrows, and we refer to these as ' },
            { text: 'trace', qNums: [32] },
            { text: ' fossils.' },
          ]
        ),
        sLine(
          'm4p4-3',
          [
            { text: 'You may wonder how fossils are formed. Well, many people think it happens when organisms are caught in a volcanic eruption and are trapped in ash, but in reality these formations are rare. The most common way a fossil is formed is through petrifaction. An animal dies and becomes ' },
            { text: 'buried', qNums: [33] },
            { text: ' under mud or silt. Over time the mud hardens around the bones of the animal. Eventually the bones also decay and are replaced by ' },
            { text: 'minerals', qNums: [34] },
            { text: ', which form the shape of the fossil in stone. You will see many of this kind of fossil today.' },
          ]
        ),
        sLine(
          'm4p4-4',
          [
            { text: "After you finish today's tour, you may wish to take home a souvenir. We encourage you to do so. There is a shop outside the park, but you can also make purchases from our " },
            { text: 'exhibitions', qNums: [35] },
            { text: ". The money raised helps to fund our work of preserving this wonderful site. Of course, you can also buy fossils and take them home. Please don't think that all fossils are expensive to buy. The majority are small and " },
            { text: 'affordable', qNums: [36] },
            { text: " samples that are as wonderful as the larger ones. Don't forget to check them out." },
          ]
        ),
        sLine(
          'm4p4-5',
          [
            { text: 'As you can see, you all have some worksheets to go through here today. These will help you to learn as much as you can from your visit. There are also some tools you will find as you go around the site. For example, there are tape measures available beside each fossil, so that you can note the ' },
            { text: 'dimensions', qNums: [37] },
            { text: ' of each fossil. This can help us to identify different species. We also encourage you to use your specially designed notebook to record as many different types of ' },
            { text: 'rocks', qNums: [38] },
            { text: ' as you can. Geology forms an important part of the study of fossils, and so we want you to focus on the types.' },
          ]
        ),
        sLine(
          'm4p4-6',
          [
            { text: "If you brought a camera along with you today, don't hesitate to use it, as the " },
            { text: 'images', qNums: [39] },
            { text: ' of the fossils will be worth reviewing later. You may wish to experiment with the settings to see what they are like. Here in the information centre you can pick up an information sheet, which contains some useful tips on how to do that.' },
          ]
        ),
        sLine(
          'm4p4-7',
          [
            { text: 'Last of all, you can practise using a compass. Even though you cannot locate the fossils themselves using the compass, it will help you find the ' },
            { text: 'sediments', qNums: [40] },
            { text: ', which are the key to the location of the fossils. These are very soft, so to protect the delicate fossils, trails and plastic covers are needed. You will find these throughout the site. Please use them.' },
          ]
        ),
        sLine('m4p4-8', [{ text: 'Please feel free to ask any of our staff as you tour around, and enjoy your day. We hope you leave us today with a greater passion to study fossils further.' }]),
        sLine('m4p4-9', [{ text: 'That is the end of Part 4. You now have one minute to check your answers to Part 4. That is the end of the listening test.' }], undefined, true),
      ],
    },
  ],

  // =========================================================================
  // MOCK 5: Asia-Pacific Tours / Dancing Course / Env Solutions / Maple Syrup
  // =========================================================================
  'lmock-5': [
    {
      partNumber: 1,
      title: 'Part 1 – Asia-Pacific Tours Activity Holidays',
      lines: [
        sLine('m5p1-0', [{ text: 'Section 1. You will hear a telephone conversation between a woman who is looking for information about holidays and an agent for a tour company. First, you have some time to look at questions 1 to 7.' }], undefined, true),
        sLine('m5p1-1', [{ text: 'Asia Pacific Tours, can I help you?' }], 'Agent'),
        sLine('m5p1-2', [{ text: "Yes, I've been looking at your website, and I'd like some more information about your activity holidays." }], 'Caller'),
        sLine('m5p1-3', [{ text: 'Certainly. You know, of course, the prices of the tours include stays in three-star hotels, and they include airfares.' }], 'Agent'),
        sLine('m5p1-4', [{ text: 'Great. What about your tour of Vietnam? My sister went there last year and loved it.' }], 'Caller'),
        sLine('m5p1-5', [{ text: 'Now we shall begin. Listen carefully and answer questions 1 to 7.' }], undefined, true),
        sLine('m5p1-6', [{ text: "Yes, it's a really beautiful place, and probably our fastest-growing destination. Now that package includes several opportunities to take courses." }], 'Agent'),
        sLine('m5p1-7', [{ text: "Don't you have a cookery course of some kind?" }], 'Caller'),
        sLine(
          'm5p1-8',
          [
            { text: 'We certainly do. If you love eating out in Vietnam like most people do, and want to know how to prepare a meal, you can learn how from a master in a five-star hotel. On another day, you have a choice of two activities. The first is instruction in ' },
            { text: 'diving', qNums: [1] },
            { text: " in the South China Sea. Not a certificate course, but just an introduction. Most people think it's wonderful. Or, if you want to stay dry, but still want some exercise, you can spend the day on a trek through the " },
            { text: 'jungle', qNums: [2] },
            { text: " near the beach. It's not difficult, and everyone seems to enjoy it." },
          ],
          'Agent'
        ),
        sLine('m5p1-9', [{ text: 'Anything cultural on offer?' }], 'Caller'),
        sLine('m5p1-10', [{ text: "We used to take people to a Vietnamese opera, but that didn't prove so popular. So now we include a " }, { text: 'dance', qNums: [3] }, { text: ' show, and our clients all rave about that. They say the colours are just magnificent.' }], 'Agent'),
        sLine('m5p1-11', [{ text: "What's the cost?" }], 'Caller'),
        sLine('m5p1-12', [{ text: "I've just noticed it's now a special price. The holiday used to be £1,600, but it's just been reduced to " }, { text: '£1,450', qNums: [4] }, { text: ', so you do save quite a bit, and as I said, it seems to be our up-and-coming tour.' }], 'Agent'),
        sLine('m5p1-13', [{ text: "Well, let's see. Perhaps you could tell me a little about the Hong Kong tour. I notice it includes a walk in the hills of one of their country parks, where you have the chance to see " }, { text: 'birds', qNums: [5] }, { text: ' of all sorts.' }], 'Caller'),
        sLine(
          'm5p1-14',
          [
            { text: "Yes, that's a very popular activity. People don't realise that Hong Kong isn't just a crowded city. That's a half-day activity, and you go with a trained escort, and it includes " },
            { text: 'dinner', qNums: [6] },
            { text: " in a monastery where you end your day. And then we wouldn't want you to miss out altogether on shopping, so there's another day when we take you round an " },
            { text: 'electronics', qNums: [7] },
            { text: " factory. Now, that might sound like an odd thing to do, but it's actually really fascinating, and not like your usual ceramics factory. And you can buy their products there quite cheaply. Now, the whole Hong Kong package is just £1,320 per person." },
          ],
          'Agent'
        ),
        sLine('m5p1-15', [{ text: 'Sounds interesting.' }], 'Caller'),
        sLine('m5p1-16', [{ text: 'Before you hear the rest of the conversation, you have some time to look at questions 8 to 10. Now listen and answer questions 8 to 10.' }], undefined, true),
        sLine('m5p1-17', [{ text: "But let me find out about one more place. I've always wanted to go to Korea, but not on this trip. And I've been to Thailand, which I loved, but what about your " }, { text: 'Japan', qNums: [8] }, { text: ' package?' }], 'Caller'),
        sLine('m5p1-18', [{ text: 'Good choice. Well, that tour includes a terrific trip to a museum of traditional ' }, { text: 'costume', qNums: [9] }, { text: ". The exhibits are gorgeous. They've got an absolutely priceless collection." }], 'Agent'),
        sLine('m5p1-19', [{ text: "And I think the website says you take your clients to a market, don't you? A crafts market, I think." }], 'Caller'),
        sLine('m5p1-20', [{ text: "Well, we do go to a market, but it's one that sells " }, { text: 'fish', qNums: [10] }, { text: ", and it's one of the largest in the world. And you have the chance to sample the wares in a little restaurant nearby. We also give you plenty of free time to wander around the city with our guides if you want." }], 'Agent'),
        sLine('m5p1-21', [{ text: "And what's the cost of all that?" }], 'Caller'),
        sLine('m5p1-22', [{ text: '£1,800.' }], 'Agent'),
        sLine('m5p1-23', [{ text: "Well, you've been ever so helpful. I've noted all the details down, and I'll get back to you when I've made up my mind." }], 'Caller'),
        sLine('m5p1-24', [{ text: 'If we can give you any more help, do ring back.' }], 'Agent'),
        sLine('m5p1-25', [{ text: 'Thanks, I will.' }], 'Caller'),
        sLine('m5p1-26', [{ text: 'That is the end of Section 1. You now have half a minute to check your answers.' }], undefined, true),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – Weekend Dancing Course',
      lines: [
        sLine('m5p2-0', [{ text: 'Section 2. You will hear the organiser of a weekend dancing course for adults welcoming a group of participants to the community centre where the course is being held. First, you have some time to look at questions 11 to 14. Now listen carefully and answer questions 11 to 14.' }], undefined, true),
        sLine('m5p2-1', [{ text: "Hello everyone and welcome to this weekend dancing course. Nice that you're here safely. Since you've all just arrived, I'd like to tell you firstly a bit about today's programme and secondly how to get around this community centre." }], 'Organiser'),
        sLine(
          'm5p2-2',
          [
            { text: "Firstly, straight after this talk you'll go off to the office where you should check in at the registration desk. Make sure you're wearing the name tags that we posted you out in the mail last week. The staff there will give you each a " },
            { text: 'cloth bag as a little present from us to keep your dancing shoes in', qNums: [11, 12] },
            { text: " for the weekend. Other things useful to take to class each day will be a bottle of water, hopefully you've all brought one with you, and a towel for your face if it's hot and you feel you need one. Also at registration " },
            { text: "you can pick up a list for the level class that you're in", qNums: [11, 12] },
            { text: " so you can start learning people's names." },
          ]
        ),
        sLine(
          'm5p2-3',
          [
            { text: "After checking in, this first afternoon is free for everyone. You could use this time to start thinking about your costumes for the final show, but we won't be making them until tomorrow. For those of you who are interested, " },
            { text: "there's a lecture this afternoon in the main hall on the history of dance", qNums: [13, 14] },
            { text: ", or you could practise for Sunday's concert in the music room. " },
            { text: 'There is also an informal gathering planned for tonight consisting of mainly easy dances', qNums: [13, 14] },
            { text: " where you can get to know each other. The tests of different levels won't be held until the final afternoon, so there's no need to worry about those yet." },
          ]
        ),
        sLine('m5p2-4', [{ text: 'Before you hear the rest of the talk, you have some time to look at questions 15 to 20. Now listen and answer questions 15 to 20.' }], undefined, true),
        sLine(
          'm5p2-5',
          [
            { text: "Now, I said I would tell you how to find your way around the community centre. Well, we're standing at the south end of the site. I'll tell you where the bathrooms are first. That's the most important thing. " },
            { text: "Walk straight ahead from here past this first big block on your left and you'll find the bathrooms on your left just after it", qNums: [15] },
            { text: '.' },
          ],
          'Organiser'
        ),
        sLine(
          'm5p2-6',
          [
            { text: "Now, equally important, of course, is where you'll sleep. So " },
            { text: "the bunkrooms are just here on our left. You can see them beside where we're standing now", qNums: [16] },
            { text: '.' },
          ]
        ),
        sLine(
          'm5p2-7',
          [
            { text: "Now, we also have a games room where you can entertain yourself during your free time. Well, you'll get there if you go straight ahead from where we're standing now, take the first turning right and carry on to the second building. " },
            { text: "It's on your right just before the bike racks", qNums: [17] },
            { text: ". Games and books are in the cupboard there and there's a ping pong table, air hockey, things like that. Good for a rainy day." },
          ]
        ),
        sLine(
          'm5p2-8',
          [
            { text: "OK, what else? The hall is where we'll be for class photos. " },
            { text: 'You can find that in the middle of the site just south of the music room', qNums: [18] },
            { text: ". The medical room, in case any of you get injured while you're dancing, can be found in the centre of the site also. " },
            { text: "Go straight on from here past two pathways and it's on your right beside the music room", qNums: [19] },
            { text: ". The nurse there is very good with sports injuries, so don't hesitate to visit her if you need to." },
          ]
        ),
        sLine(
          'm5p2-9',
          [
            { text: "Any questions? Oh yes, the reception office, of course. You'll need to go over there after this talk to register. That's quite a long walk away from here. " },
            { text: 'Go straight ahead and take the third turning on your right, then you will find that the office is the second building on your left', qNums: [20] },
            { text: ". The staff there are very friendly and if you have any problems during the weekend, go to see them and they'll help you out." },
          ]
        ),
        sLine('m5p2-10', [{ text: 'That is the end of Section 2. You now have half a minute to check your answers.' }], undefined, true),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Innovative Environmental Solutions',
      lines: [
        sLine('m5p3-0', [{ text: 'Section 3. You will hear two environmental science students called Dominic and Ella discussing some ways of solving environmental problems. First, you have some time to look at questions 21 to 25. Now listen carefully and answer questions 21 to 25.' }], undefined, true),
        sLine('m5p3-1', [{ text: "Okay, everyone, get into pairs and look at the innovative environmental solutions we've been reading about this week. Discuss some of the pros and cons of each one." }], 'Tutor'),
        sLine('m5p3-2', [{ text: 'You want to work together, Ella?' }], 'Dominic'),
        sLine('m5p3-3', [{ text: 'Sure, Dominic. Which solution do you want to look at first?' }], 'Ella'),
        sLine('m5p3-4', [{ text: "I think the supermarket garden project's interesting." }], 'Dominic'),
        sLine('m5p3-5', [{ text: "That's where the supermarket grows fruit and vegetables in the store and sells them." }], 'Ella'),
        sLine('m5p3-6', [{ text: "Yes. Understandably, only a few shops have decided to adopt this idea. It's hard to set up." }], 'Dominic'),
        sLine('m5p3-7', [{ text: "What's the reaction from customers?" }], 'Ella'),
        sLine('m5p3-8', [{ text: "Well, of course they love the idea. One thing I didn't expect though." }], 'Dominic'),
        sLine('m5p3-9', [{ text: 'What was that?' }], 'Ella'),
        sLine('m5p3-10', [{ text: 'The idea is hugely popular with local chefs', qNums: [21] }, { text: ' and many of them are finding new ways to use the plants and all their different stages of growth.' }], 'Dominic'),
        sLine('m5p3-11', [{ text: 'I see. I found the solar car park idea to be really practical.' }], 'Ella'),
        sLine('m5p3-12', [{ text: 'I know what you mean. Putting solar panels on the roofs of car parks to generate electricity might be a cost-effective way to power a whole shopping centre.' }], 'Dominic'),
        sLine('m5p3-13', [{ text: 'The difficulty could be finding space to put all the panels', qNums: [22] }, { text: ". Some smaller shopping centres probably don't have covered car parks." }], 'Ella'),
        sLine('m5p3-14', [{ text: "That's right. It's a shame because the technology seems to be all there and ready to go if the conditions are right." }], 'Dominic'),
        sLine('m5p3-15', [{ text: 'What do you think of the wildlife crossing solution? You know, when a bridge or a tunnel is built over or under a major roadway so that animals can cross.' }], 'Ella'),
        sLine('m5p3-16', [{ text: "That idea has become very popular and has so many benefits. A lot of research has been done, hasn't it?" }], 'Dominic'),
        sLine('m5p3-17', [{ text: "Yes. It's not surprising that the data reveals a huge drop in the number of road accidents in areas where there are wildlife crossings." }], 'Ella'),
        sLine('m5p3-18', [{ text: "That's one of the predicted outcomes." }], 'Dominic'),
        sLine(
          'm5p3-19',
          [
            { text: "Something I read about in the research, which I'd never considered before, was how the animal populations in these areas are affected. Naturally more of them survive, but because their habitat is not interrupted too much by the roads, " },
            { text: 'the genetic diversity of local species has improved', qNums: [23] },
            { text: '.' },
          ],
          'Ella'
        ),
        sLine('m5p3-20', [{ text: "That's true. It's worth the huge cost of building them if the result is a win-win for people and animals. I found the 100% renewable energy campaign, like solar and wind energy, to be really impressive." }], 'Dominic'),
        sLine(
          'm5p3-21',
          [
            { text: "Yes, it's not so much the size of the movement, I mean only a few countries are involved, as " },
            { text: 'the amount of support offered once a community joins', qNums: [24] },
            { text: '. Considering the sheer amount of time and planning it takes for a city to convert completely to renewables, the organisers of the movement would need to do that. Did you read about carrot mobbing as an environmental movement?' },
          ],
          'Ella'
        ),
        sLine('m5p3-22', [{ text: "What's that?" }], 'Dominic'),
        sLine('m5p3-23', [{ text: "It's where huge numbers of people learn through the internet about where to shop at stores that use the profits to support environmental projects." }], 'Ella'),
        sLine('m5p3-24', [{ text: "So they stop buying products that aren't eco-friendly, like a boycott?" }], 'Dominic'),
        sLine(
          'm5p3-25',
          [
            { text: "No, actually, it's the opposite of that. " },
            { text: 'It allows businesses to fund initiatives to help protect the environment', qNums: [25] },
            { text: " by boosting their profiles. It's a pity that most participants don't get to know each other personally. It's all through online notices." },
          ],
          'Ella'
        ),
        sLine('m5p3-26', [{ text: 'Before you hear the rest of the discussion, you have some time to look at questions 26 to 30. Now listen and answer questions 26 to 30.' }], undefined, true),
        sLine('m5p3-27', [{ text: "Now everyone, let's look at one particular environmental innovation, aerial reforestation. With your partner, discuss the process involved in this idea." }], 'Tutor'),
        sLine('m5p3-28', [{ text: 'So, aerial reforestation is where they drop mixtures from planes to sow vegetation.' }], 'Ella'),
        sLine('m5p3-29', [{ text: "Let's see. What are the steps?" }], 'Dominic'),
        sLine(
          'm5p3-30',
          [
            { text: "Well, the first step is choosing the right area. Whatever size land you're working on, " },
            { text: "ensuring there's enough light is crucial", qNums: [26] },
            { text: ". The next step, whatever you're planting, is to make sure you have " },
            { text: 'the right seeds', qNums: [27] },
            { text: '. To give them a better chance against the competition from other plants, you need to use a lot. So then you make a mixture with decent quality, ' },
            { text: 'durable compost', qNums: [28] },
            { text: ' for nourishment.' },
          ],
          'Ella'
        ),
        sLine('m5p3-31', [{ text: 'Then do they infuse it with insecticide?' }], 'Dominic'),
        sLine(
          'm5p3-32',
          [
            { text: "That's not necessary in this model. The next step is pressing the whole thing into " },
            { text: 'a small chunk of clay', qNums: [29] },
            { text: ' to make a ball. This may then be covered in an outer material such as paper.' },
          ],
          'Ella'
        ),
        sLine('m5p3-33', [{ text: 'Right. That way, when it lands, ' }, { text: 'it will add balanced nutrients to the mixture', qNums: [30] }, { text: '.' }], 'Dominic'),
        sLine('m5p3-34', [{ text: 'Yes. And it may also protect it from insects and other plants. So a few days before they release it from the plane onto the land below, the final step is dipping it in water, just enough to get the germination process started.' }], 'Ella'),
        sLine('m5p3-35', [{ text: 'Yes. And after that...' }], 'Dominic'),
        sLine('m5p3-36', [{ text: 'That is the end of Section 3. You now have half a minute to check your answers.' }], undefined, true),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – Canadian Maple Syrup',
      lines: [
        sLine('m5p4-0', [{ text: 'Section 4. You will hear a lecture on a very popular Canadian food product called maple syrup. First, you have some time to look at questions 31 to 40. Now listen carefully and answer questions 31 to 40.' }], undefined, true),
        sLine(
          'm5p4-1',
          [
            { text: "Maple syrup can be described as very sweet. Canadians pour it generously over things like pancakes for breakfast. The syrup is produced from the maple tree, and it actually comes from the tree's sap, which is the watery substance that comes out of the trunk of the tree when this is cut. In order for enough sap to be produced, very special climate conditions are needed. In spring, the temperatures need to drop to well below zero at night, but then they need to rise sharply during the day, so they're hugely " },
            { text: 'different', qNums: [31] },
            { text: " over a 24-hour period. And that's exactly what happens in northeastern Canada every spring." },
          ],
          'Lecturer'
        ),
        sLine(
          'm5p4-2',
          [
            { text: 'The indigenous peoples of North America, known as the First Nations, discovered the maple secret long before the Europeans arrived. Early folk stories say it was first discovered by a chief who threw his tomahawk, which is similar to an axe, into the trunk of a tree. Clear sap started to run from the cut. His wife used this sap to boil ' },
            { text: 'meat', qNums: [32] },
            { text: ', and the heat turned it into a sweet syrup, which they found delicious.' },
          ]
        ),
        sLine(
          'm5p4-3',
          [
            { text: 'Whether or not that story is true, we do know that the maple tree was very important to First Nations peoples for hundreds of years. Collecting the sap each spring became a ' },
            { text: 'tradition', qNums: [33] },
            { text: ' among them. Whole families would migrate to the areas where the maple trees grew and set up camp there. They collected the sap from the trees using buckets. Then they needed to concentrate the sap, removing some of the water from it to create syrup. They had two ways of doing this. One way was to drop hot stones from a fire into the buckets to create ' },
            { text: 'steam', qNums: [34] },
            { text: '. If repeated often enough, this would eventually concentrate the syrup. Another method that they used to concentrate the syrup was to leave the sap outside overnight, exposed to freezing temperatures. This would mean that a thick layer of ' },
            { text: 'ice', qNums: [35] },
            { text: ' would form on top, which could be discarded, leaving the sugary sap below. Again, this process could be repeated over several days, and eventually a sweet brown syrup was produced.' },
          ]
        ),
        sLine(
          'm5p4-4',
          [{ text: 'The First Nations people had various uses for the sap and syrup. They drank the sap fresh from the tree as a tonic, knowing that it was an important source of energy. But for the most part, they reduced the syrup further and then cooled it so that it crystallised into sugar. This was easy to carry and kept indefinitely.' }]
        ),
        sLine(
          'm5p4-5',
          [
            { text: 'European settlers who arrived in Canada began to learn about the syrup from First Nations peoples and further expanded its uses. For example, they incorporated it into ' },
            { text: 'medicine', qNums: [36] },
            { text: ' of different kinds. They also discovered that by adding yeast to the sap, they could make a maple drink. And by throwing the hot syrup into the snow, they could make a toffee-like candy. But, like the First Nations, they turned most of their sap into maple sugar. For most people, it was the only type of sugar they could afford, since the only alternative was the sugar imported from the Caribbean, which was made from sugar cane, and this was very expensive. However, after 1880, the Canadian government decided to stop charging ' },
            { text: 'tax', qNums: [37] },
            { text: " on Caribbean sugar, and this made it much cheaper. That meant it was no longer cost-effective to produce maple sugar, and so syrup-making became the only viable industry remaining for Canadians, and that's what we've been doing ever since." },
          ]
        ),
        sLine(
          'm5p4-6',
          [
            { text: 'At present, maple syrup is enjoying a boom. In the last two decades, production has doubled in Canada. However, serious threats remain. Like any agricultural product, the harvest is subject to such things as major storms or the arrival of invasive ' },
            { text: 'insects', qNums: [38] },
            { text: ', both of which have happened, and these could destroy everything. It is predicted with some certainty that, in the longer term, climate change will also have an adverse effect on the sap run.' },
          ]
        ),
        sLine(
          'm5p4-7',
          [
            { text: "Then there are the social factors. Producing maple syrup is a very labour-intensive process, making it an expensive purchase. And of equal concern is the fact that nowadays there's a lot of " },
            { text: 'competition', qNums: [39] },
            { text: " from cheaper, artificially flavoured brands. Furthermore, we're at a time when obesity is a major issue, making a product that is 67% sugar increasingly difficult to sell." },
          ]
        ),
        sLine(
          'm5p4-8',
          [
            { text: "Nevertheless, there are reasons to be optimistic. Producers are developing markets abroad. Our syrup is currently being exported to over 50 countries. Back here at home, chefs use it enthusiastically. It's certainly high in calories, but it also contains proteins, minerals and antioxidants. As such, it is still relatively " },
            { text: 'healthy', qNums: [40] },
            { text: ' when you compare it with sugar or corn syrup.' },
          ]
        ),
        sLine(
          'm5p4-9',
          [{ text: "Canadians are proud of maple syrup and its deep roots in our history and geography. However, the primary reason for maple syrup's success around the world remains its taste. There's nothing quite like it." }]
        ),
        sLine('m5p4-10', [{ text: 'That is the end of Section 4. You now have half a minute to check your answers. That is the end of the listening test.' }], undefined, true),
      ],
    },
  ],

  // =========================================================================
  // MOCK 6: Building Work / Stanley Island / University Course / History of Umbrella
  // (Complete Cambridge-style full transcript aligned with all 40 official answers)
  // =========================================================================
  'lmock-6': [
    {
      partNumber: 1,
      title: 'Part 1 – Building Work at 15 Hill Street',
      lines: [
        sLine(
          'm6p1-0',
          [{ text: 'Part 1. You will hear a homeowner named Sally talking to a builder about renovation work she wants done at her house. First, you have some time to look at questions 1 to 10. Now listen carefully and answer questions 1 to 10.' }],
          undefined,
          true
        ),
        sLine('m6p1-1', [{ text: "Good morning, Hargreaves Building Services. You're enquiring about some house alterations at 15 Hill Street?" }], 'Builder'),
        sLine('m6p1-2', [{ text: "Yes, that's right. My name is Sally Keyworth. Let me spell my surname for your job sheet: " }, { text: 'K-E-Y-W-O-R-T-H', qNums: [1] }, { text: ', and my phone number is 027 584 6613.' }], 'Sally'),
        sLine('m6p1-3', [{ text: 'Thanks, Sally. So let us go room by room. You mentioned the kitchen first — wanting a larger window installed?' }], 'Builder'),
        sLine(
          'm6p1-4',
          [
            { text: "Yes, the old frame barely opens, and whenever I bake or cook, the kitchen gets unbearably warm. Could we fit an extractor " },
            { text: 'fan', qNums: [2] },
            { text: ' as well to keep the heat down?' },
          ],
          'Sally'
        ),
        sLine('m6p1-5', [{ text: "Certainly, a wall-mounted extractor fan is easy to add while we're working in there. And what about the bathroom?" }], 'Builder'),
        sLine(
          'm6p1-6',
          [
            { text: "At the moment there's just an old bathtub, and it takes ages to fill. We'd like you to put a walk-in " },
            { text: 'shower', qNums: [3] },
            { text: " on the back wall. Also, we're buying small decorative tiles for the splashback, though we'll decide the " },
            { text: 'colour', qNums: [4] },
            { text: ' later once we see samples in natural light.' },
          ],
          'Sally'
        ),
        sLine('m6p1-7', [{ text: 'No problem — you can confirm the colour before tiling starts. Anything needed outside in the yard?' }], 'Builder'),
        sLine(
          'm6p1-8',
          [
            { text: 'Quite a few things actually. Our dog keeps jumping over into the alley, so we need a higher ' },
            { text: 'gate', qNums: [5] },
            { text: ' in the garden, rather than replacing the whole fence. And the garage door latch keeps sticking, so please put a new ' },
            { text: 'lock', qNums: [6] },
            { text: ' on it.' },
          ],
          'Sally'
        ),
        sLine('m6p1-9', [{ text: "Right, I'll include that. Did you say there was a leak on the roof too?" }], 'Builder'),
        sLine(
          'm6p1-10',
          [
            { text: 'Yes, two ridge tiles shifted last month during a heavy ' },
            { text: 'storm', qNums: [7] },
            { text: '. And the rain gutter along the side wall is rusted right through. We originally thought about cast iron or aluminium, but the roofer advised us to fit a gutter made of ' },
            { text: 'plastic', qNums: [8] },
            { text: " because it won't corrode." },
          ],
          'Sally'
        ),
        sLine('m6p1-11', [{ text: "Sensible choice — PVC guttering lasts well and is lighter to install. When would you like us to begin? We have an opening around the 2nd of May." }], 'Builder'),
        sLine(
          'm6p1-12',
          [
            { text: "We'll still have guests staying that first weekend, so let's make the start date the " },
            { text: '8th of May', qNums: [9] },
            { text: '. And in case I am at work when your crew arrives, the front porch keypad security code is ' },
            { text: 'AG4176', qNums: [10] },
            { text: '.' },
          ],
          'Sally'
        ),
        sLine('m6p1-13', [{ text: "Got it — AG4176. I'll send the written quote over tonight." }], 'Builder'),
        sLine('m6p1-14', [{ text: 'That is the end of Part 1. You now have one minute to check your answers to Part 1.' }], undefined, true),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – Stanley Island Visitor Briefing',
      lines: [
        sLine(
          'm6p2-0',
          [{ text: 'Part 2. You will hear a tourism guide introducing visitors to facilities, coastal attractions, and safety advice on Stanley Island. First, you have some time to look at questions 11 to 20. Now listen carefully and answer questions 11 to 20.' }],
          undefined,
          true
        ),
        sLine(
          'm6p2-1',
          [
            { text: "Welcome everyone to our travel briefing on Stanley Island, one of the region's unspoilt coastal gems. Getting there takes a little planning. A few years ago, tourists could fly directly onto a small airstrip on the ridge, and there was briefly a fast hovercraft service from Port Bay. Today, however, the airstrip is closed for conservation and the hovercraft has been retired, so at the present time the island can only be reached by " },
            { text: 'ferry', qNums: [11] },
            { text: ', which sails twice daily from Harbour Pier.' },
          ],
          'Guide'
        ),
        sLine(
          'm6p2-2',
          [
            { text: "Once you arrive, you'll notice the island's facilities are grouped carefully by coast. If you're keen on sport, head over to the sunny East Coast — that's " },
            { text: 'where our two championship golf courses are laid out overlooking the cliffs', qNums: [12] },
            { text: '. Families travelling with young children usually stay along the gentle sandy bays of ' },
            { text: 'the South Coast, where all the large family hotels with supervised kids’ clubs are located', qNums: [13] },
            { text: '.' },
          ]
        ),
        sLine(
          'm6p2-3',
          [
            { text: 'If you prefer cooking your own meals rather than dining out every evening, you will find plenty of ' },
            { text: 'self-catering flats near the harbour on the East Coast', qNums: [14] },
            { text: ', convenient for the local grocery market. Meanwhile, ' },
            { text: 'the rugged North Coast has virtually no commercial development and is preserved for guided nature walks', qNums: [15] },
            { text: ' through pine woodland and seabird sanctuaries.' },
          ]
        ),
        sLine(
          'm6p2-4',
          [
            { text: 'Before you pack, please take note of a few practical tips. There is only a tiny clinic near the pier, so remember to bring any prescription ' },
            { text: 'medication', qNums: [16] },
            { text: ' you need alongside your insect spray. Also bear in mind that signal coverage is patchy in the hills, so you probably will not be able to get reception on your ' },
            { text: 'mobile phone', qNums: [17] },
            { text: ' in the western area.' },
          ]
        ),
        sLine(
          'm6p2-5',
          [
            { text: 'Always carry bottled water when hiking: however clear the island streams look, do not drink water from ' },
            { text: 'rivers', qNums: [18] },
            { text: ', as mineral runoff can upset your stomach. In the forest reserve, stay alert around ' },
            { text: 'monkeys', qNums: [19] },
            { text: ' — they look tame, especially when tourists hold snacks, but they will grab bags and occasionally bite. Finally, treat yourself at the harbour taverns in the evening: the island is famous for freshly caught ' },
            { text: 'seafood', qNums: [20] },
            { text: ', grilled straight off the boats.' },
          ]
        ),
        sLine('m6p2-6', [{ text: 'That is the end of Part 2. You now have half a minute to check your answers to Part 2.' }], undefined, true),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Choosing a University Course',
      lines: [
        sLine(
          'm6p3-0',
          [{ text: 'Part 3. You will hear a student called Millie talking to her academic adviser, Professor Fraser, about choosing an undergraduate degree course. First, you have some time to look at questions 21 to 30. Now listen carefully and answer questions 21 to 30.' }],
          undefined,
          true
        ),
        sLine('m6p3-1', [{ text: 'Come in, Millie. Have a seat. So, you wanted to narrow down your course choices for next semester?' }], 'Prof. Fraser'),
        sLine(
          'm6p3-2',
          [
            { text: 'Yes, Professor Fraser. I looked at the Clinical Nursing programme first, because I like hospital work, but honestly I have ruled it out — everyone says it is an overwhelmingly ' },
            { text: 'challenging', qNums: [21] },
            { text: ' course with twenty-four-hour shift rotations in the first year.' },
          ],
          'Millie'
        ),
        sLine(
          'm6p3-3',
          [
            { text: 'Fair enough — it is demanding. What about Occupational Therapy? Keep in mind that before you start the clinical modules, it is essential to study human ' },
            { text: 'biology', qNums: [22] },
            { text: ' as a foundation.' },
          ],
          'Prof. Fraser'
        ),
        sLine(
          'm6p3-4',
          [
            { text: 'I did see that prerequisite. I also looked at Sociology. The admissions tutor mentioned that the cohort tends to consist mostly of ' },
            { text: 'younger', qNums: [23] },
            { text: ' people straight out of high school, which gives seminars a lively dynamic.' },
          ],
          'Millie'
        ),
        sLine(
          'm6p3-5',
          [
            { text: 'And career-wise, graduates from that strand frequently move into community support roles where they assist people living with ' },
            { text: 'disabilities', qNums: [24] },
            { text: ' to access housing and employment.' },
          ],
          'Prof. Fraser'
        ),
        sLine(
          'm6p3-6',
          [
            { text: 'So I was thinking of taking Health and Social Care alongside Occupational Therapy as a joint honours degree. What do you think?' },
          ],
          'Millie'
        ),
        sLine(
          'm6p3-7',
          [
            { text: 'Honestly, Millie, combining two heavy practical degrees leaves very little breathing room. My strong recommendation is that you ' },
            { text: 'focus on just one course', qNums: [25] },
            { text: ' rather than splitting your timetable across two departments.' },
          ],
          'Prof. Fraser'
        ),
        sLine(
          'm6p3-8',
          [
            { text: 'That makes sense. Between the two, I keep leaning back toward Health and Social Care — mainly because ' },
            { text: 'the subject itself genuinely fascinates me', qNums: [26] },
            { text: ', even more than the research funding available or who is teaching it.' },
          ],
          'Millie'
        ),
        sLine(
          'm6p3-9',
          [
            { text: "Don't dismiss Occupational Therapy too quickly, though. Did you know the core course " },
            { text: 'textbook was authored by one of our own senior lecturers right here on campus', qNums: [27] },
            { text: '? That means the syllabus and reading pack align closely. Also, ' },
            { text: 'the university recently invested heavily in upgrading the infrastructure for the Department of Medicine', qNums: [28] },
            { text: ', including shared anatomy labs.' },
          ],
          'Prof. Fraser'
        ),
        sLine(
          'm6p3-10',
          [
            { text: 'Sounds impressive. Should I read through the online syllabus tonight, or speak to final-year students?' },
          ],
          'Millie'
        ),
        sLine(
          'm6p3-11',
          [
            { text: 'Both help, but the single most useful step is to ' },
            { text: 'meet and interact directly with the course tutor', qNums: [29] },
            { text: ' before Friday so you can ask about assessment weighting.' },
          ],
          'Prof. Fraser'
        ),
        sLine(
          'm6p3-12',
          [
            { text: "I'll email them straight after this meeting. Honestly, hearing the pros and cons of both options means I " },
            { text: "still haven't made up my mind which single course I'll pick", qNums: [30] },
            { text: ', so that conversation with the tutor will really help.' },
          ],
          'Millie'
        ),
        sLine('m6p3-13', [{ text: 'That is the end of Part 3. You now have half a minute to check your answers to Part 3.' }], undefined, true),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – The History of the Umbrella',
      lines: [
        sLine(
          'm6p4-0',
          [{ text: 'Part 4. You will hear part of a design history lecture about the origins and evolution of the umbrella. First, you have some time to look at questions 31 to 40. Now listen carefully and answer questions 31 to 40.' }],
          undefined,
          true
        ),
        sLine(
          'm6p4-1',
          [
            { text: 'Good morning. Today we examine an everyday object whose history stretches back over four thousand years: the umbrella. In ancient Egypt, Assyria, and Persia, the earliest parasols were never carried by ordinary citizens against rain; instead, holding a decorated canopy over a king served as a ceremonial symbol of the ' },
            { text: 'power', qNums: [31] },
            { text: ' of rulers.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm6p4-2',
          [
            { text: 'When the fashion spread west into the classical world, attitudes remained surprisingly status-conscious. In ancient Rome, men regarded carrying a sunshade as overly delicate, so only wealthy Roman ' },
            { text: 'women', qNums: [32] },
            { text: ' were commonly permitted to own one. Across Asia, craftsmanship varied greatly by region: in imperial China, parasols were crafted from painted silk, whereas early Indian artisans combined carved ivory or bone handles with woven cane and dyed ' },
            { text: 'earth', qNums: [33] },
            { text: ' finishes.' },
          ]
        ),
        sLine(
          'm6p4-3',
          [
            { text: 'Gradually, inventors began adapting sunshades for wet climates. Early waterproof experiments treated canopies with natural oil and layered pressed ' },
            { text: 'leaves', qNums: [34] },
            { text: ' or resin to shed water rather than absorb it. By the eighteenth century in northern Europe, a heavier oiled-canvas canopy coated with ' },
            { text: 'wax', qNums: [35] },
            { text: ' could reliably shield a pedestrian from heavy rain and stormy weather.' },
          ]
        ),
        sLine(
          'm6p4-4',
          [
            { text: 'Even then, carrying one in public took courage. When the English traveller Jonas Hanway carried a wet-weather umbrella through London in the 1750s, coachmen ridiculed it as a clumsy novelty — people treated early umbrellas much like oversized ' },
            { text: 'gloves', qNums: [36] },
            { text: ', purely utilitarian outer gear. Yet practical improvements soon made them indispensable: compact ribs allowed an umbrella to fold neatly into a carriage compartment alongside handbags or whale ' },
            { text: 'bones', qNums: [37] },
            { text: ' used in clothing and stays.' },
          ]
        ),
        sLine(
          'm6p4-5',
          [
            { text: 'Prior to the 1850s, wet umbrellas were notoriously heavy and smelled unpleasant when damp, partly because canopies were woven from dense oiled ' },
            { text: 'wool', qNums: [38] },
            { text: ' and mounted on thick wooden or whalebone spokes. Everything changed in 1852 when Samuel Fox of Sheffield invented the fluted U-section ' },
            { text: 'steel', qNums: [39] },
            { text: ' rib frame, slashing weight while boosting wind resistance.' },
          ]
        ),
        sLine(
          'm6p4-6',
          [
            { text: 'Finally, in the late 1920s, the German engineer Hans Haupt patented a telescopic folding mechanism paired with lightweight synthetic ' },
            { text: 'nylon', qNums: [40] },
            { text: ' fabric — creating the very first pocket umbrella, a design almost identical to the one in your bag today.' },
          ]
        ),
        sLine('m6p4-7', [{ text: 'That is the end of Part 4. You now have one minute to check your answers to Part 4. That is the end of the listening test.' }], undefined, true),
      ],
    },
  ],
};
