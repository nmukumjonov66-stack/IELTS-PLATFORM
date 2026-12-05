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

export const LISTENING_MOCK_SCRIPTS_BATCH2_A: Record<string, ListeningScriptPart[]> = {
  // =========================================================================
  // MOCK 7: Bicycle Rental / Hamilton Car Centre / Geography Field Trip / Food Technology
  // =========================================================================
  'lmock-7': [
    {
      partNumber: 1,
      title: 'Part 1 – Bicycle Rental',
      lines: [
        sLine(
          'm7p1-0',
          [{ text: 'This is the IELTS Listening test. You will hear four different recordings, and you will have to answer questions on what you hear. There will be time for you to read the instructions and questions, and you will have a chance to check your work. You will hear each recording once only. The test is in four parts. At the end of the test, you will be given two minutes to check all of your answers.' }],
          undefined,
          true
        ),
        sLine(
          'm7p1-1',
          [{ text: 'Part 1. You will hear a telephone conversation between a man and a bicycle rental shop assistant. Now look at questions 1 to 10.' }],
          undefined,
          true
        ),
        sLine('m7p1-2', [{ text: 'Hello, Fast Cycle Rentals. This is Molly speaking. How can I assist you today?' }], 'Molly'),
        sLine('m7p1-3', [{ text: "Hi, Molly. I’m planning to explore the city over the weekend and thought renting a bike would be convenient. Could you tell me what options you have?" }], 'Man'),
        sLine(
          'm7p1-4',
          [
            { text: 'Absolutely. For casual city rides, ' },
            { text: 'we usually recommend the classic bicycle', qNums: [1] },
            { text: ". It’s a basic model, lightweight and easy to pedal on flat surfaces. Unless you’re tackling hills or rough terrain, you won’t need a mountain or hybrid bike." },
          ],
          'Molly'
        ),
        sLine('m7p1-5', [{ text: "No, I’ll just be sticking to the main roads and paths. The classic one sounds fine." }], 'Man'),
        sLine(
          'm7p1-6',
          [
            { text: 'Perfect. You’re in luck. We currently have a promotional offer. ' },
            { text: 'The rental fee is £52 for the day', qNums: [2] },
            { text: ', which is a reduction from our usual rate of £65.' },
          ],
          'Molly'
        ),
        sLine('m7p1-7', [{ text: 'That’s reasonable. Do I need to leave a deposit or anything like that?' }], 'Man'),
        sLine(
          'm7p1-8',
          [
            { text: 'Yes, we do require a £40 deposit', qNums: [3] },
            { text: ". It’s fully refundable as long as the bike comes back undamaged. So you’d be paying £92 up front, but 40 of that comes back when you return it." },
          ],
          'Molly'
        ),
        sLine('m7p1-9', [{ text: 'Got it. And what’s included in that price?' }], 'Man'),
        sLine(
          'm7p1-10',
          [
            { text: 'Well, several things. First of all, ' },
            { text: 'we offer insurance that covers damage', qNums: [4] },
            { text: ", so you’re protected if the frame gets scratched or the gears get slightly bent. That won’t apply to theft or major accidents, though – only minor wear and tear." },
          ],
          'Molly'
        ),
        sLine('m7p1-11', [{ text: 'That’s good to know. Is any safety equipment included?' }], 'Man'),
        sLine(
          'm7p1-12',
          [
            { text: 'A helmet isn’t part of the standard package', qNums: [6] },
            { text: ", but you can rent one for £7 if needed. It’s not mandatory, but we recommend it for your own safety, especially if you’re riding in traffic." },
          ],
          'Molly'
        ),
        sLine('m7p1-13', [{ text: "Right. I’ll probably get one just to be safe." }], 'Man'),
        sLine(
          'm7p1-14',
          [
            { text: "As part of the rental, we’ll give you a city map, which marks all the cycle-friendly streets and scenic routes. Also, " },
            { text: 'the bike will come with lights at both the front and rear', qNums: [5] },
            { text: " – very important if you’re planning to ride in the evening." },
          ],
          'Molly'
        ),
        sLine('m7p1-15', [{ text: 'That’s very helpful. Do you have anything for repairs in case something goes wrong?' }], 'Man'),
        sLine(
          'm7p1-16',
          [
            { text: 'Yes, ' },
            { text: 'we do offer an optional repair kit', qNums: [7] },
            { text: '. It’s a small pouch with basic tools, a mini-pump, tyre patches and a spanner, ' },
            { text: 'and we rent it out for just three pounds', qNums: [7] },
            { text: ". It’s particularly useful if you’re riding outside the city centre." },
          ],
          'Molly'
        ),
        sLine('m7p1-17', [{ text: "I’ll take that too, just in case. Do you offer any kind of loyalty scheme or return customer benefit?" }], 'Man'),
        sLine(
          'm7p1-18',
          [
            { text: 'Actually, yes. ' },
            { text: 'If you rent from us again, we’ll apply a reduction on your future hire', qNums: [8] },
            { text: '. We really value returning clients.' },
          ],
          'Molly'
        ),
        sLine('m7p1-19', [{ text: 'That’s a great incentive. Also, what time do you close tomorrow?' }], 'Man'),
        sLine(
          'm7p1-20',
          [
            { text: 'Normally we shut the shop at 5.30, but ' },
            { text: 'tomorrow we’ll be extending our hours and closing at 6.15 instead', qNums: [9] },
            { text: ". We’re expecting more visitors due to the local weekend market." },
          ],
          'Molly'
        ),
        sLine('m7p1-21', [{ text: "Great. I’ll try to come by before that. And what’s your address?" }], 'Man'),
        sLine(
          'm7p1-22',
          [
            { text: 'Sure. We’re at number 28 Clifton Street. ' },
            { text: 'That’s spelled C-L-I-F-F-T-O-N', qNums: [10] },
            { text: ". It’s just off the main square, right next to the post office. You can’t miss it." },
          ],
          'Molly'
        ),
        sLine('m7p1-23', [{ text: 'Perfect. Thanks so much for all the info, Molly.' }], 'Man'),
        sLine('m7p1-24', [{ text: "No problem at all. We’ll have everything ready when you arrive. See you soon." }], 'Molly'),
        sLine('m7p1-25', [{ text: 'You now have one minute to check your answers to Part 1.' }], undefined, true),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – The Hamilton Car Centre',
      lines: [
        sLine('m7p2-0', [{ text: 'Part 2. First, you have some time to look at questions 11 to 15. Now listen carefully and answer questions 11 to 15.' }], undefined, true),
        sLine(
          'm7p2-1',
          [
            { text: "Good afternoon, everyone, and welcome to my talk about the Hamilton Car Sale, one of the largest community events of its kind in the region. I’d like to begin with a few general points before we move on to the layout of the sale grounds. In earlier years, the Hamilton Car Sale attracted around 950 people each week, but that figure belongs to the past. " },
            { text: 'At present, the number has grown to approximately 1,500 visitors weekly', qNums: [11] },
            { text: ', showing how popular the event has become. In fact, if the trend continues, we expect attendance to rise by another 500 people next year.' },
          ],
          'Official'
        ),
        sLine(
          'm7p2-2',
          [
            { text: 'Now, turning to the matter of fees. ' },
            { text: 'The entry fee varies depending on the type of vehicle, with certain categories charged at a higher rate', qNums: [12] },
            { text: ". Of course, there is also a separate fee for sellers, which is set differently from what buyers pay, so it’s not the same for both groups. And while some people assume the cost somehow links back to whether or not the vehicle is successfully sold, that’s not the case here." },
          ],
          'Official'
        ),
        sLine(
          'm7p2-3',
          [
            { text: "Another important rule concerns information displayed on the vehicles. Every vehicle that comes onto the grounds is expected to display the proper information. Some people think it’s enough to put a sticker showing the price, but that doesn’t meet the regulations. Others simply attach a ‘for sale’ sign, yet that alone isn’t acceptable either. " },
            { text: 'What’s actually required is a full detail sheet placed on the vehicle', qNums: [13] },
            { text: ', so buyers can see all the essential information at a glance.' },
          ],
          'Official'
        ),
        sLine(
          'm7p2-4',
          [
            { text: "Alongside that, you’ll also hear about the information report. Visitors sometimes assume this is mainly about the status of the vehicle, but that isn’t what it’s for. " },
            { text: 'Its real purpose is to confirm that the car is genuinely owned by the person offering it for sale', qNums: [14] },
            { text: ", giving buyers peace of mind. Some also believe it lists how many previous owners a vehicle has had, yet that’s not part of the document." },
          ],
          'Official'
        ),
        sLine(
          'm7p2-5',
          [
            { text: "Finally, a word of advice for anyone completing a sale. The main piece of guidance we give is that once you’ve successfully sold your vehicle, " },
            { text: 'you should take steps right away to record the transfer of ownership', qNums: [15] },
            { text: ", so the legal responsibility clearly passes to the new driver. We strongly advise people not to accompany a buyer on a test drive, since that can raise issues of liability. And while some assume the key point is about collecting the money, that isn’t the official emphasis here." },
          ],
          'Official'
        ),
        sLine(
          'm7p2-6',
          [
            { text: 'Let me now describe the layout of the sale areas so you can find your way around the grounds. ' },
            { text: 'To reach the section reserved for cars priced under $5,000, start at the main entrance and walk directly north along the central path. After reaching the end of this street, you’ll need to make a left turn', qNums: [16] },
            { text: '. Keep following this route, and as you go, pay attention to the surroundings. ' },
            { text: 'Just before you come to the trees area, you’ll notice the lot for budget cars clearly marked on your right-hand side', qNums: [16] },
            { text: ". That’s the place where all vehicles under $5,000 are displayed." },
          ],
          'Official'
        ),
        sLine(
          'm7p2-7',
          [
            { text: 'To find the section for cars in the $5,000 to $10,000 range, begin once again at the main entrance and head north along the main pathway. ' },
            { text: 'Keep walking until you notice an office building on your left-hand side, which is the point where you need to turn left. From there, simply continue straight ahead in the same direction. As you approach the river at the edge of the grounds, the area for vehicles in this price range will come into view right in front of you', qNums: [17] },
            { text: '.' },
          ],
          'Official'
        ),
        sLine(
          'm7p2-8',
          [
            { text: 'To reach the display area for cars priced over $10,000, start once again from the main entrance and walk straight ahead along the central route. Continue on this path until you come across the office building. ' },
            { text: 'Opposite the office, you’ll notice a short side road leading away from the main path. Take this road and follow it straight through to the very end', qNums: [18] },
            { text: ', where the section for higher-priced vehicles is clearly set out.' },
          ],
          'Official'
        ),
        sLine(
          'm7p2-9',
          [
            { text: 'To locate the section for caravans, ' },
            { text: 'look carefully towards the north-west corner of the grounds. It’s positioned just beneath the bridge that crosses New North Road', qNums: [19] },
            { text: ", making it very easy to identify. This spot is also right next to the north gate, so if you approach from there, you’ll find the caravan area almost immediately." },
          ],
          'Official'
        ),
        sLine(
          'm7p2-10',
          [
            { text: 'To find the section set aside for motorbikes, ' },
            { text: 'begin at the main entrance and head directly north, continuing straight all the way to the end of the central path. When you reach the far side, make a right turn. As you follow this road, keep an eye to your right-hand side, because the motorbike area is located partway along', qNums: [20] },
            { text: ', right in the middle of that stretch of road.' },
          ],
          'Official'
        ),
        sLine('m7p2-11', [{ text: 'That brings us to the end of the overview. I hope this guide will help you navigate the Hamilton Car Sale more easily and make the most of your visit.' }], 'Official'),
        sLine('m7p2-12', [{ text: 'You now have 45 seconds to check your answers to Part 2.' }], undefined, true),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Report on Geography Field Trip',
      lines: [
        sLine('m7p3-0', [{ text: 'Part 3. You will hear a tutor discussing a report on a geography field trip with a student called Charlotte. First, you have some time to look at questions 21 to 26. Now listen carefully and answer questions 21 to 26.' }], undefined, true),
        sLine('m7p3-1', [{ text: 'Hello, Charlotte. Come in. I just wanted to go through the first draft of your report on the field trip to the coastal sand dunes.' }], 'Tutor'),
        sLine('m7p3-2', [{ text: "Thank you. I’d really like some feedback. I found it quite hard to do." }], 'Charlotte'),
        sLine(
          'm7p3-3',
          [
            { text: "Yes, but these reports are really important. You did a great presentation on the planning of the trip before you went, and we’ve already decided to include that in your portfolio. But writing up the report’s equally important, because " },
            { text: 'if you can identify an area that’s caught your interest, you may decide to choose that as your speciality for next term', qNums: [21] },
            { text: '.' },
          ],
          'Tutor'
        ),
        sLine('m7p3-4', [{ text: 'OK. So, what do you think of this first draft?' }], 'Charlotte'),
        sLine(
          'm7p3-5',
          [
            { text: "Well, there’s one problem, but it’s something that can be easily remedied. " },
            { text: 'Did you download the template for reports from the website?', qNums: [22] },
          ],
          'Tutor'
        ),
        sLine('m7p3-6', [{ text: "I didn’t know there was one." }], 'Charlotte'),
        sLine(
          'm7p3-7',
          [
            { text: 'Look on the course site under Report Writing. The homepage is a bit confusing, but ' },
            { text: 'once you’ve got that template, you’ll see what we’re expecting from a report', qNums: [22] },
            { text: ". Other than that, I think you’ll easily meet the word count, as you collected lots of data. Now, first tell me, how did your group go about choosing the exact location? It’s important to explain that in the report." },
          ],
          'Tutor'
        ),
        sLine(
          'm7p3-8',
          [
            { text: "We didn’t want to influence our results in any way, so instead of studying a map and choosing an area that looked as if it would provide useful data, " },
            { text: 'we listed six possible locations and then we just tossed a dice', qNums: [23] },
            { text: '. We ended up with an area just south of the jetty, nice and easy to get to.' },
          ],
          'Charlotte'
        ),
        sLine('m7p3-9', [{ text: 'And what did you personally see as your main aim during the field trip?' }], 'Tutor'),
        sLine(
          'm7p3-10',
          [
            { text: "Well, we were looking at coastal sand dunes and analysing whether there’s any marked change in vegetation type and coverage as you go inland. And although we’d been told that one of the main objectives was to use the fieldwork techniques we’d learnt about, " },
            { text: 'I wanted to look at soil structure', qNums: [24] },
            { text: '. The others were focusing on things like the range of species and the density of the vegetation.' },
          ],
          'Charlotte'
        ),
        sLine('m7p3-11', [{ text: 'Interesting.' }], 'Tutor'),
        sLine('m7p3-12', [{ text: 'And in the group I was working in, there were people from another college. Can I include their data in my report?' }], 'Charlotte'),
        sLine('m7p3-13', [{ text: 'Well, what are the advantages of doing that?' }], 'Tutor'),
        sLine(
          'm7p3-14',
          [
            { text: "Well, we all looked at the same area of land, so they didn’t collect any different data. But " },
            { text: 'by adding theirs, it gives me a bigger sample, and that must make the results more reliable', qNums: [25] },
            { text: ". That’s how you can really test a hypothesis, I think." },
          ],
          'Charlotte'
        ),
        sLine('m7p3-15', [{ text: 'Good point. So include it. Now, let’s look at the introduction in a bit more detail. Your reasons for carrying out the study are fully described, as are the ways you collected your information. Then you go on to the measurements you took. Was that easy to do?' }], 'Tutor'),
        sLine(
          'm7p3-16',
          [
            { text: 'Some of them took longer than others – for example, getting the proportion of sand to vegetation. But ' },
            { text: 'I soon got used to the equipment and could get the elevation of the sand dunes quite quickly', qNums: [26] },
            { text: '. It was funny to see some people trying to measure how high plants were as the plants waved about in the wind.' },
          ],
          'Charlotte'
        ),
        sLine('m7p3-17', [{ text: 'I can imagine.' }], 'Tutor'),
        sLine('m7p3-18', [{ text: 'Before you hear the rest of the discussion, you have some time to look at questions 27 to 30. Now listen and answer questions 27 to 30.' }], undefined, true),
        sLine('m7p3-19', [{ text: "OK. Now, we’d like to have your feedback on the trip, as we’re keen to make any necessary improvements for future trips." }], 'Tutor'),
        sLine('m7p3-20', [{ text: 'OK.' }], 'Charlotte'),
        sLine('m7p3-21', [{ text: 'So first, the equipment. Was it easy to use?' }], 'Tutor'),
        sLine(
          'm7p3-22',
          [
            { text: 'It was once you got used to it. ' },
            { text: 'It would have been good if we could have found out how to use it at college before we went', qNums: [27] },
            { text: ", though. It’s not exactly simple to use." },
          ],
          'Charlotte'
        ),
        sLine(
          'm7p3-23',
          [
            { text: 'I’ve noted that down. Now, the data collection sheets you used – ' },
            { text: 'I wonder if they could be made more user-friendly by cutting down the number of columns on each page?', qNums: [28] },
          ],
          'Tutor'
        ),
        sLine('m7p3-24', [{ text: 'Yes. I think the information would still be clearly organised.' }], 'Charlotte'),
        sLine('m7p3-25', [{ text: 'And what did you think of the reference materials?' }], 'Tutor'),
        sLine('m7p3-26', [{ text: 'Well, we had problems identifying some vegetation.' }], 'Charlotte'),
        sLine(
          'm7p3-27',
          [{ text: 'Was that because you didn’t get a full picture from the books you were using?', qNums: [29] }],
          'Tutor'
        ),
        sLine('m7p3-28', [{ text: 'Yes, I think so.' }], 'Charlotte'),
        sLine('m7p3-29', [{ text: 'And finally, how did you feel about working with people you didn’t know in your group?' }], 'Tutor'),
        sLine(
          'm7p3-30',
          [
            { text: 'Well, you probably need to discuss this with everyone, but for me it meant I learnt a lot from others too, ' },
            { text: 'so I think that’s a pattern you should stick to', qNums: [30] },
            { text: '.' },
          ],
          'Charlotte'
        ),
        sLine('m7p3-31', [{ text: 'That is the end of Part 3. You now have 30 seconds to check your answers to Part 3.' }], undefined, true),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – Diploma Course in Food Technology',
      lines: [
        sLine('m7p4-0', [{ text: 'Part 4. You will hear an introduction to a food technology course. First, you have some time to look at questions 31 to 40. Now listen carefully and answer questions 31 to 40.' }], undefined, true),
        sLine(
          'm7p4-1',
          [
            { text: "It’s my pleasure to welcome all new students to our Food Technology programme. Our diploma course equips you with the know-how and skills to take part in every aspect of food production. And in fact, we now go beyond production, and " },
            { text: "for the first time this year, we’re also including a module on distribution", qNums: [31] },
            { text: ", so that the whole chain is covered. This will give you an even more comprehensive understanding of the industry. You’ll work not only on established food lines, but you’ll also be able to participate in the development of new foods. However, " },
            { text: 'throughout the course, the emphasis is first and foremost on food safety', qNums: [32] },
            { text: '. This is an area the industry is tightening up on.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm7p4-2',
          [
            { text: 'I should also mention that ' },
            { text: 'you are able to choose an extra option, that is, storage', qNums: [33] },
            { text: ". Many students find that they’re interested in taking this add-on, as it gives them more time to go into this very important area. It means more hours of lectures, but I’m sure you’ll find it very worthwhile." },
          ],
          'Lecturer'
        ),
        sLine(
          'm7p4-3',
          [
            { text: 'Now, it may seem premature, but I would like to mention career opportunities, because there has been quite a shift in recent years. Previously, many of our graduates typically became food production managers, but now ' },
            { text: 'both government bodies and private agencies are in need of inspectors to see that exacting standards are being met', qNums: [34] },
            { text: ". So that’s something you may wish to bear in mind as you go through the course." },
          ],
          'Lecturer'
        ),
        sLine(
          'm7p4-4',
          [
            { text: 'Now, going back to the course itself, what are the most useful subjects to have studied before you begin? Well, many students come to us with a strong background in chemistry and physics, though ' },
            { text: 'it’s actually the former that most students feel gives them an edge in the first year', qNums: [35] },
            { text: ". It’s a building block, if you like." },
          ],
          'Lecturer'
        ),
        sLine(
          'm7p4-5',
          [
            { text: 'So, let me give you a brief overview of the three-year course. In year one, you develop your understanding of the core scientific disciplines underpinning food technology, including biology and maths. In year two, you go into more detail. This is where we begin to look at real-world applications of what you studied in year one. ' },
            { text: 'In particular, we focus on food processing', qNums: [36] },
            { text: ', which involves studying the properties of raw materials. This will be supported by practical experiments in our small-scale production facility. Year two also covers the theoretical aspects of dehydration, one of the most commonly used methods of preserving foods. ' },
            { text: 'You’ll also look at packaging', qNums: [37] },
            { text: ' and how it can keep products such as coffee and salad fresh. Nowadays, new regulations demand we inform people about exactly what’s in every food product, so ' },
            { text: 'we devote time on the course to studying labels', qNums: [38] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm7p4-6',
          [
            { text: 'In year three, you are encouraged to develop further your particular interests and expertise in food technology through a research project. Recent projects have included an investigation into the effects of heat treatment on acidified dairy products, and ' },
            { text: 'combined heat and pressure treatment on proteins', qNums: [39] },
            { text: '. We will support you in your choice of project as far as possible.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm7p4-7',
          [
            { text: "Before I finish, I’d just like to say a few words about our industry partners. We wouldn’t be able to offer such dynamic courses if it weren’t for several large companies. " },
            { text: 'Together, they provide us with the backing to finance research', qNums: [40] },
            { text: ', and this has allowed us to invest our own funds in new buildings and machinery for the college. I believe that I can also say that our alliance is of mutual benefit, in that some of the ideas that our students have worked on have been taken up by several of our industry partners. Thank you.' },
          ],
          'Lecturer'
        ),
        sLine('m7p4-8', [{ text: 'That is the end of Part 4. You now have one minute to check your answers to Part 4. That is the end of the listening test.' }], undefined, true),
      ],
    },
  ],

  // =========================================================================
  // MOCK 8: Home Maintenance / Desert Holidays / Sports Stadiums / Fruit Fly (49 Qs)
  // =========================================================================
  'lmock-8': [
    {
      partNumber: 1,
      title: 'Part 1 – Home Maintenance Services',
      lines: [
        sLine('m8p1-0', [{ text: 'Part 1. You will hear a telephone conversation between Jenny Smith and a home maintenance coordinator about repair jobs around her house. Listen carefully and answer questions 1 to 13.' }], undefined, true),
        sLine('m8p1-1', [{ text: 'HandyHome Maintenance Services, Mark speaking. How can I help?' }], 'Mark'),
        sLine('m8p1-2', [{ text: "Hi Mark, my name is Jenny Smith and I've got a list of outside and inside jobs I need priced up." }], 'Jenny'),
        sLine(
          'm8p1-3',
          [
            { text: "Certainly, Jenny. Let me take your address first—21 what street in West Hill?" },
          ],
          'Mark'
        ),
        sLine(
          'm8p1-4',
          [
            { text: "It’s 21 " },
            { text: 'Groother Street—spelled G-R-O-O-T-H-E-R', qNums: [1] },
            { text: '. And my mobile number is ' },
            { text: '0218790538', qNums: [2] },
            { text: '.' },
          ],
          'Jenny'
        ),
        sLine('m8p1-5', [{ text: 'Got it. Now let’s talk about the outdoor work first.' }], 'Mark'),
        sLine(
          'm8p1-6',
          [
            { text: 'We originally thought about erecting a wooden fence, but we really need privacy from the alley, so we’ve decided on ' },
            { text: 'building a garden wall', qNums: [3] },
            { text: ' instead. It isn’t along the front—it goes right at the ' },
            { text: 'back of the property', qNums: [4] },
            { text: '. Rather than poured concrete or stone, I’d like it constructed in standard red ' },
            { text: 'brick to match the main house', qNums: [5] },
            { text: '.' },
          ],
          'Jenny'
        ),
        sLine('m8p1-7', [{ text: 'No problem at all. And what about jobs inside the house?' }], 'Mark'),
        sLine(
          'm8p1-8',
          [
            { text: 'First, several floor tiles cracked beside the washing machine, so we need tiles replaced in the ' },
            { text: 'laundry', qNums: [6] },
            { text: '. Next, in my home office upstairs, the hinges dropped and it scrapes the frame, so it needs help ' },
            { text: 'fixing the door', qNums: [7] },
            { text: '. We also want several rooms redecorated—not wallpapering, just ' },
            { text: 'painting the walls and ceilings', qNums: [8] },
            { text: '. Could your crew start with the ' },
            { text: 'kitchen first', qNums: [9] },
            { text: ', before tackling the bedrooms? Finally, there’s a blank alcove in the living room where we’d love ' },
            { text: 'some fitted shelves built', qNums: [10] },
            { text: ' for our books.' },
          ],
          'Jenny'
        ),
        sLine('m8p1-9', [{ text: 'All clear. When would you like our tradespeople to start?' }], 'Mark'),
        sLine(
          'm8p1-10',
          [
            { text: "August is tricky because we’re away camping, so I’m happy for work to begin from early " },
            { text: 'September', qNums: [11] },
            { text: '. By the way, I heard glowing things about your company—not from an online ad, but from a ' },
            { text: 'neighbour across the street', qNums: [12] },
            { text: '. Once you finish here, I’d gladly write an honest ' },
            { text: 'review for your website', qNums: [13] },
            { text: '.' },
          ],
          'Jenny'
        ),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – Desert Holidays with Naomi',
      lines: [
        sLine('m8p2-0', [{ text: 'Part 2. You will hear a travel writer called Naomi talking about desert adventure holidays. Listen carefully and answer questions 14 to 23.' }], undefined, true),
        sLine(
          'm8p2-1',
          [
            { text: "People assume I fell in love with deserts because of my husband’s childhood tales or a dramatic sandstorm rescue, yet what truly hooked me years ago was " },
            { text: 'a breathtaking sunrise view of endless apricot dunes—simply a beautiful sight I once saw from a desert ridge', qNums: [14] },
            { text: '.' },
          ],
          'Naomi'
        ),
        sLine(
          'm8p2-2',
          [
            { text: "For first-time desert travellers, packing layers and offline maps helps, of course, but my biggest piece of advice is mental: " },
            { text: 'keep an open mind when plans shift with wind and heat', qNums: [15] },
            { text: '. On month-long treks with the same small crew, evening jokes and swapped life stories are fun, yet the greatest reward is ' },
            { text: 'the deep feeling of mutual trust that gradually builds up among everyone', qNums: [16] },
            { text: '.' },
          ],
          'Naomi'
        ),
        sLine(
          'm8p2-3',
          [
            { text: 'Now let me outline what makes seven iconic desert destinations special. High in northern Chile’s ' },
            { text: 'Atacama Desert, local ranches arrange spectacular guided horseback riding across salt flats', qNums: [17] },
            { text: '. Down in southern Africa along Namibia’s ' },
            { text: 'Skeleton Coast, rugged coastal ranges attract visitors keen to go mountain climbing above the mist', qNums: [18] },
            { text: '. Meanwhile, crossing Morocco’s ' },
            { text: 'Sahara puts guests in atmospheric tented accommodation woven from camel wool', qNums: [19] },
            { text: '.' },
          ],
          'Naomi'
        ),
        sLine(
          'm8p2-4',
          [
            { text: 'In southern Spain’s sun-baked ' },
            { text: 'Almeria semi-desert, guests follow western film trails on Andalusian mounts to go horseback riding', qNums: [20] },
            { text: '. Further east in Mongolia’s vast ' },
            { text: 'Gobi, expeditions focus on desert wildlife—tracking wild camels and snow leopards', qNums: [21] },
            { text: '. Similarly, India’s golden ' },
            { text: 'Thar Desert offers jeep and camel trips specifically designed to spot rare gazelles and desert birdlife', qNums: [22] },
            { text: '. Finally, in central Australia at ' },
            { text: 'Uluru-Kata Tjuta, luxury eco-camps let travellers stay in comfortable tented accommodation overlooking the sacred red monoliths', qNums: [23] },
            { text: '.' },
          ],
          'Naomi'
        ),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Urban Impact of Sports Stadiums',
      lines: [
        sLine('m8p3-0', [{ text: 'Part 3. You will hear two urban planning students, Mia and Sam, reviewing case studies of sports stadiums for a seminar assignment. Listen carefully and answer questions 24 to 36.' }], undefined, true),
        sLine('m8p3-1', [{ text: 'Sam, let’s match each of our seven case-study stadiums to the main local impact shown in the council reports.' }], 'Mia'),
        sLine(
          'm8p3-2',
          [
            { text: 'Sure. Starting with ' },
            { text: 'Westway Stadium: redevelopment cleaned up the old docks and local house prices climbed sharply', qNums: [24] },
            { text: '. At ' },
            { text: 'Crenley Arena, training grants forced contractors to hire locally, which successfully created lasting jobs for residents', qNums: [25] },
            { text: '. Surprisingly, around ' },
            { text: 'Stockfield Park, upgraded floodlighting and CCTV caused street crime rates to fall significantly', qNums: [26] },
            { text: '.' },
          ],
          'Sam'
        ),
        sLine(
          'm8p3-3',
          [
            { text: 'By contrast, opening ' },
            { text: 'Thornton Dome turned a sleepy steel town into a weekend break hotspot, so coastal tourism increased', qNums: [27] },
            { text: '. At ' },
            { text: 'Banford Ground, construction jobs vanished within a year—proving those economic benefits were purely temporary', qNums: [28] },
            { text: '. Worse still, ' },
            { text: 'Greydon Bowl included massive chain food courts inside the concourse, so nearby independent businesses suffered badly', qNums: [29] },
            { text: '. And despite promised rail links, ' },
            { text: 'Ravenswood Stadium overwhelmed narrow approach roads and traffic congestion became a major headache', qNums: [30] },
            { text: '.' },
          ],
          'Mia'
        ),
        sLine('m8p3-4', [{ text: 'Beyond local impact, what makes a stadium genuinely profitable year after year?' }], 'Sam'),
        sLine(
          'm8p3-5',
          [
            { text: 'Frequent buses or shiny seats aren’t decisive on their own. The two critical profit drivers are ' },
            { text: 'prime central location with nearby hospitality districts', qNums: [31] },
            { text: ', and ' },
            { text: 'the kind of sport played there—since leagues with forty home games outperform occasional athletics', qNums: [32] },
            { text: '.' },
          ],
          'Mia'
        ),
        sLine('m8p3-6', [{ text: 'Agreed. For our own written assignment, which two core sections must we include?' }], 'Sam'),
        sLine(
          'm8p3-7',
          [
            { text: 'Let’s skip architectural design evolution and international mega-events—those distract. We definitely need ' },
            { text: 'an examination of how stadiums are funded between public tax and private debt', qNums: [33] },
            { text: ', plus ' },
            { text: 'a comparative evaluation of sports stadiums across different cities', qNums: [34] },
            { text: '.' },
          ],
          'Sam'
        ),
        sLine(
          'm8p3-8',
          [
            { text: 'One caution from reading the academic literature: there are plenty of reports out there, and many are quite narrow, yet ' },
            { text: 'several influential economic studies rely on 1990s figures that are completely out of date', qNums: [35] },
            { text: ', while other glowing impact papers turn out to be ' },
            { text: 'paid for directly by big corporate stadium developers', qNums: [36] },
            { text: '.' },
          ],
          'Mia'
        ),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – Queensland Fruit Fly Biology and Control',
      lines: [
        sLine('m8p4-0', [{ text: 'Part 4. You will hear an agricultural entomology lecture on the Queensland fruit fly. Listen carefully and answer questions 37 to 49.' }], undefined, true),
        sLine(
          'm8p4-1',
          [
            { text: 'The Queensland fruit fly remains Australia’s most destructive horticultural pest. Besides short-distance flights, it spreads rapidly across state borders through interstate ' },
            { text: 'transportation of infested fruit', qNums: [37] },
            { text: '. Female flies pierce soft-skinned orchard crops like peaches and tomatoes, though they ignore tough-rind citrus varieties and cannot lay eggs inside thick-shelled ' },
            { text: 'nuts', qNums: [38] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm8p4-2',
          [
            { text: 'Under humid conditions in warm ' },
            { text: 'summer weather, the entire four-stage life cycle speeds up to roughly two weeks', qNums: [39] },
            { text: '. Eggs hatch beneath the skin, and hungry larvae tunnel inwards directly towards the juicy ' },
            { text: 'centre of the fruit', qNums: [40] },
            { text: '. Once the spoiled fruit drops to the ground, mature larvae crawl out and burrow down into the damp ' },
            { text: 'soil to form tough pupal cocoons', qNums: [41] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm8p4-3',
          [
            { text: 'In the past, blanket chemical spraying kept orchards clean, yet stricter health rules and concern to protect vital crop-pollinating ' },
            { text: 'bees have sharply curbed insecticide use', qNums: [42] },
            { text: '. Backyard gardeners have long used safe DIY bottle traps baited with fermenting yeast, ordinary ' },
            { text: 'sugar, and water', qNums: [43] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm8p4-4',
          [
            { text: 'Modern commercial orchards combine cleaner tools. In Male Annihilation Technique—or MAT—male flies are lured by a synthetic raspberry-like ' },
            { text: 'smell inside poisoned wicks', qNums: [44] },
            { text: '. Meanwhile, females and males alike are killed in bait stations mixing attractant with toxic ' },
            { text: 'protein droplets', qNums: [45] },
            { text: '. Organic growers simply slip a breathable protective ' },
            { text: 'bag woven from natural fibres around ripening bunches', qNums: [46] },
            { text: '. Crucially, area-wide success demands disciplined regional ' },
            { text: 'cooperation across every neighbouring grower', qNums: [47] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm8p4-5',
          [
            { text: 'Looking ahead, laboratories in South Australia mass-breed millions of sterile male fruit flies for release. To eliminate females cheaply before hatching, geneticists insert a conditional gene that causes female embryos to die above a specific trigger ' },
            { text: 'temperature', qNums: [48] },
            { text: '. Another promising strain sorts pupae automatically on optical conveyor belts because male and female cocoons show a distinct ' },
            { text: 'colour difference', qNums: [49] },
            { text: '.' },
          ],
          'Lecturer'
        ),
      ],
    },
  ],

  // =========================================================================
  // MOCK 9: Ohope Holiday Park / Riding for the Disabled / Outdoor Play / Heat Pumps
  // =========================================================================
  'lmock-9': [
    {
      partNumber: 1,
      title: 'Part 1 – Ohope Holiday Park Booking',
      lines: [
        sLine('m9p1-0', [{ text: 'Part 1. You will hear a woman telephoning Ohope Holiday Park in New Zealand to inquire about family cabin accommodation. Listen carefully and answer questions 1 to 10.' }], undefined, true),
        sLine('m9p1-1', [{ text: 'Kia ora, Ohope Holiday Park. How can I help?' }], 'Receptionist'),
        sLine('m9p1-2', [{ text: "Hi there! We're looking at booking cabin accommodation for twelve nights. Could you talk me through your cabin types?" }], 'Caller'),
        sLine(
          'm9p1-3',
          [
            { text: 'Certainly! Our $35-a-night Basic cabins sit right next to the swimming pool. They have no oven, just a sink, fridge, and small ' },
            { text: 'microwave', qNums: [1] },
            { text: '. Stepping up to $55, our Standard cabins sit conveniently close to ' },
            { text: 'reception near the front gate', qNums: [2] },
            { text: ', with a fully-equipped kitchen and private en-suite ' },
            { text: 'shower', qNums: [3] },
            { text: '. Our top Standard Plus cabins aren’t oceanfront, they’re quietly positioned facing the ' },
            { text: 'lake, complete with a private spa pool', qNums: [4] },
            { text: '. Since you’re staying over ten nights, you qualify for an automatic discount of ' },
            { text: 'eighteen percent', qNums: [5] },
            { text: '.' },
          ],
          'Receptionist'
        ),
        sLine('m9p1-4', [{ text: 'Eighteen percent off sounds great! What activities are around for our children?' }], 'Caller'),
        sLine(
          'm9p1-5',
          [
            { text: 'Plenty! We don’t charge guests for court hire, so the kids can play ' },
            { text: 'tennis free of charge whenever a court is open', qNums: [6] },
            { text: '. Guests also hire rods and tackle for afternoon ' },
            { text: 'fishing down by the estuary', qNums: [7] },
            { text: '. Every Saturday and Sunday morning, children love feeding lambs at the local petting ' },
            { text: 'farm ten minutes down the road', qNums: [8] },
            { text: '. In the evenings, conservation rangers lead quiet glow-worm and kiwi walks through the native ' },
            { text: 'forest at dusk', qNums: [9] },
            { text: '.' },
          ],
          'Receptionist'
        ),
        sLine('m9p1-6', [{ text: 'Wonderful. Who should I address my deposit confirmation email to?' }], 'Caller'),
        sLine(
          'm9p1-7',
          [
            { text: 'Ask for Ms ' },
            { text: 'Arataki—that’s spelled A-R-A-T-A-K-I', qNums: [10] },
            { text: '—and we’ll lock your cabin in right away.' },
          ],
          'Receptionist'
        ),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – Riding for the Disabled (Interview with Joan)',
      lines: [
        sLine('m9p2-0', [{ text: 'Part 2. You will hear a radio interview with Joan, local chairperson of the Riding for the Disabled Association. Listen carefully and answer questions 11 to 20.' }], undefined, true),
        sLine('m9p2-1', [{ text: 'Welcome, Joan! People imagine farm volunteers wake at half past five, don’t they?' }], 'Interviewer'),
        sLine(
          'm9p2-2',
          [
            { text: 'Haha, in winter maybe, though ordinarily my alarm goes off at ' },
            { text: '6.30 a.m. sharp', qNums: [11] },
            { text: '. Before I touch the stables or clean tack, my very first priority every morning is getting breakfast ready to ' },
            { text: 'organize my teenage son for the school bus', qNums: [12] },
            { text: '.' },
          ],
          'Joan'
        ),
        sLine('m9p2-3', [{ text: 'You serve as volunteer chairperson for your Riding for the Disabled district—how big is your local branch now?' }], 'Interviewer'),
        sLine(
          'm9p2-4',
          [
            { text: 'We currently welcome twenty-two disabled riders each week. On paper we have ' },
            { text: '40 generous helpers signed up on our volunteer register, although in practice about 25', qNums: [13, 14] },
            { text: ' turn up consistently every Tuesday and Thursday morning.' },
          ],
          'Joan'
        ),
        sLine('m9p2-5', [{ text: 'Which parts of the chairperson job do you enjoy most—or dread?' }], 'Interviewer'),
        sLine(
          'm9p2-6',
          [
            { text: 'Well, answering letters and routine ' },
            { text: 'correspondence? I don’t really mind it—cup of tea in hand, it’s fine', qNums: [15] },
            { text: '. On the other hand, begging businesses for donations and running ' },
            { text: 'fund-raising stalls? Honestly, I hate it', qNums: [16] },
            { text: '! What genuinely lights up my week is ' },
            { text: 'calling our riders on the phone to match them with horses—I really love doing that', qNums: [17] },
            { text: '. Conversely, balancing spreadsheets and ' },
            { text: 'organizing the annual financial accounts? Dreadful—I truly hate every minute of bookkeeping', qNums: [18] },
            { text: '.' },
          ],
          'Joan'
        ),
        sLine('m9p2-7', [{ text: 'Looking forward, what are the top two improvements the RDA nationally needs most?' }], 'Interviewer'),
        sLine(
          'm9p2-8',
          [
            { text: 'We already have plenty of dedicated arenas and qualified instructors, so rather than building centres, first we desperately need strategies for ' },
            { text: 'making community fund-raising far more professional and effective', qNums: [19] },
            { text: '. Second, riding schools everywhere need better training in ' },
            { text: 'recognizing the specific physical and sensory difficulties faced by disabled riders', qNums: [20] },
            { text: '.' },
          ],
          'Joan'
        ),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Children’s Outdoor Play Research',
      lines: [
        sLine('m9p3-0', [{ text: 'Part 3. You will hear an education student, Ravi, discussing his assignment on children’s outdoor play with his tutor, Dr Chang. Listen carefully and answer questions 21 to 30.' }], undefined, true),
        sLine('m9p3-1', [{ text: 'Ravi, let’s check your opening claim: why do kids today spend so much less time playing outdoors?' }], 'Dr Chang'),
        sLine(
          'm9p3-2',
          [
            { text: 'Wait—we shouldn’t just blame video games or assume parks closed. Surveys show parents keep children indoors mainly due to heavy ' },
            { text: 'concerns about speeding neighbourhood traffic', qNums: [21] },
            { text: ', combined with a sharp ' },
            { text: 'reduction in unscheduled free time after homework and clubs', qNums: [22] },
            { text: '.' },
          ],
          'Ravi'
        ),
        sLine(
          'm9p3-3',
          [
            { text: 'I agree completely on both counts. Inside your main body, which two specific benefits of outdoor play are you highlighting?' },
          ],
          'Dr Chang'
        ),
        sLine(
          'm9p3-4',
          [
            { text: 'First, climbing trees and uneven rocks teaches children ' },
            { text: 'how to judge and evaluate real physical risk for themselves', qNums: [23] },
            { text: '. Second, and less obvious in standard textbooks, active outdoor running stimulates gut motility and literally ' },
            { text: 'improves young children’s digestion', qNums: [24] },
            { text: '.' },
          ],
          'Ravi'
        ),
        sLine('m9p3-5', [{ text: 'Interesting angle. How else does outdoor play today contrast with their parents’ generation?' }], 'Dr Chang'),
        sLine(
          'm9p3-6',
          [
            { text: 'Kids still invent chasing games with big groups, yet outdoor play sessions now ' },
            { text: 'usually last a much shorter continuous time', qNums: [25] },
            { text: ' because outings are strictly timed, and because parents supply commercial toys, there are ' },
            { text: 'far fewer imaginative made-up games invented from sticks and stones', qNums: [26] },
            { text: '.' },
          ],
          'Ravi'
        ),
        sLine('m9p3-7', [{ text: 'Why should anxious parents care if children stay inside comfortably?' }], 'Dr Chang'),
        sLine(
          'm9p3-8',
          [
            { text: 'Even if childhood still looks happy indoors, longitudinal medical cohorts confirm inactivity early on ' },
            { text: 'leads directly to chronic obesity and cardiovascular health problems later in adulthood', qNums: [27] },
            { text: '. Meanwhile, primary schools keep tightening test scores—they don’t necessarily need huge budgets, they simply need to ' },
            { text: 'revise their core educational aims to value unstructured breaktime', qNums: [28] },
            { text: '.' },
          ],
          'Ravi'
        ),
        sLine(
          'm9p3-9',
          [
            { text: 'You cited Smith and Barker’s countryside survey, too. Ironically, rural kids don’t roam freely as myths suggest: modern industrial equipment means ' },
            { text: 'children are increasingly banned from working farmland', qNums: [29] },
            { text: '. Still, bear in mind one critical flaw when quoting Smith and Barker—their findings aren’t outdated or unclear, simply ' },
            { text: 'their sampling focus was strictly limited to two small villages', qNums: [30] },
            { text: '.' },
          ],
          'Dr Chang'
        ),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – Heat Pump Technology Field Trial',
      lines: [
        sLine('m9p4-0', [{ text: 'Part 4. You will hear an engineering lecture on a UK national field trial of heat pump technology. Listen carefully and answer questions 31 to 40.' }], undefined, true),
        sLine(
          'm9p4-1',
          [
            { text: 'To meet climate targets, the UK government aims to slash carbon emissions from energy consumed inside residential ' },
            { text: 'homes by around twenty-five percent', qNums: [31] },
            { text: '. Among renewable options for households, the most widely recognised green technology remains domestic ' },
            { text: 'solar panels', qNums: [32] },
            { text: '. By contrast, heat pumps still see sluggish adoption across Britain largely because local plumbers and homeowners lack practical ' },
            { text: 'experience in installing and operating them', qNums: [33] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm9p4-2',
          [
            { text: 'How does a heat pump work? Technically, it serves the exact same everyday purpose in heating hot water and rooms as a traditional gas ' },
            { text: 'boiler', qNums: [34] },
            { text: '. Instead of burning fossil fuel, however, most units extract low-grade warmth directly from underground earth loops or ambient outside ' },
            { text: 'air', qNums: [35] },
            { text: '. Domestic hot water cylinders are periodically boosted to sixty degrees Celsius specifically to destroy harmful ' },
            { text: 'bacteria such as Legionella', qNums: [36] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm9p4-3',
          [
            { text: 'In a major field trial across eighty-three UK dwellings, engineers monitored both traditional wall ' },
            { text: 'radiators and modern under-floor heating circuits', qNums: [37] },
            { text: '. The trial yielded four clear recommendations. First, sloppy pipe insulation hurt efficiency, proving installers need far better hands-on ' },
            { text: 'training in pump-fitting techniques', qNums: [38] },
            { text: '. Second, overly complex hybrid controls confused occupants, whereas straightforward ' },
            { text: 'simple system designs consistently performed best', qNums: [39] },
            { text: '. Third, residents needed plain instructions on regulating wall thermostats rather than switching systems off nightly. Finally, multi-trade retrofits routinely stalled without a single site ' },
            { text: 'supervisor to co-ordinate the entire installation', qNums: [40] },
            { text: '.' },
          ],
          'Lecturer'
        ),
      ],
    },
  ],

  // =========================================================================
  // MOCK 10: Friedberg Insurance / Hospitality Courses / Music Experiment / Migration
  // =========================================================================
  'lmock-10': [
    {
      partNumber: 1,
      title: 'Part 1 – Friedberg Insurance Accident Claim',
      lines: [
        sLine('m10p1-0', [{ text: 'Part 1. You will hear a policyholder calling Friedberg Insurance to report accidental water damage at home. Listen carefully and answer questions 1 to 10.' }], undefined, true),
        sLine('m10p1-1', [{ text: 'Friedberg Insurance Claims Desk, good morning. Could I start with your household policy reference number?' }], 'Agent'),
        sLine(
          'm10p1-2',
          [
            { text: 'Yes, my name is Rose Maynard and the policy reference is ' },
            { text: 'CWX576884', qNums: [1] },
            { text: '.' },
          ],
          'Rose'
        ),
        sLine('m10p1-3', [{ text: 'Thank you, Ms Maynard. Have you filed any previous claim with us recently?' }], 'Agent'),
        sLine(
          'm10p1-4',
          [
            { text: 'Yes—about ' },
            { text: '9 months ago', qNums: [2] },
            { text: ' when storm wind shattered our greenhouse glass. My address is 120, ' },
            { text: 'Middle Street', qNums: [4] },
            { text: ', Gosport, and the postcode is ' },
            { text: 'GO19 4KE', qNums: [3] },
            { text: '.' },
          ],
          'Rose'
        ),
        sLine('m10p1-5', [{ text: 'Got that. Tell me exactly what was damaged and what caused it.' }], 'Agent'),
        sLine(
          'm10p1-6',
          [
            { text: "Fortunately our kitchen tiles survived, and it wasn’t carpet—the damage is to the dining area floor covering, which is solid " },
            { text: 'wood parquet', qNums: [5] },
            { text: '. A split supply hose released a pool of hot ' },
            { text: 'water straight from the washing machine', qNums: [6] },
            { text: '.' },
          ],
          'Rose'
        ),
        sLine('m10p1-7', [{ text: 'What steps did you take as soon as you spotted the leak?' }], 'Agent'),
        sLine(
          'm10p1-8',
          [
            { text: 'I immediately ' },
            { text: 'switched off the washing machine at the mains', qNums: [7] },
            { text: ' and mopped up what I could. Right after mopping the floor, instead of phoning an emergency plumber myself, I called the manufacturer’s ' },
            { text: 'engineer to inspect the faulty valve', qNums: [8] },
            { text: '.' },
          ],
          'Rose'
        ),
        sLine('m10p1-9', [{ text: 'Good thinking. Our loss adjuster needs to visit next week—Monday or Wednesday morning?' }], 'Agent'),
        sLine(
          'm10p1-10',
          [
            { text: 'Wait—Monday I’m at the hospital, so let’s schedule the inspection on ' },
            { text: 'Tuesday next week', qNums: [9] },
            { text: '. Please tell the inspector the house number is faded on our wooden gate, so the easiest landmark is that our house sits directly opposite the village ' },
            { text: 'post office', qNums: [10] },
            { text: '.' },
          ],
          'Rose'
        ),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – Hospitality Training Courses (College Plan)',
      lines: [
        sLine('m10p2-0', [{ text: 'Part 2. You will hear a hospitality trainer speaking at a college information day about courses and workshop locations. Listen carefully and answer questions 11 to 20.' }], undefined, true),
        sLine(
          'm10p2-1',
          [
            { text: "People assume twenty years in hospitality thrills me because I’ve worked across five continents or bounced between weird roles, but what I’ve genuinely enjoyed most is " },
            { text: 'the extraordinary range of people I have worked alongside', qNums: [11] },
            { text: '—from apprentice bakers to hotel directors.' },
          ],
          'Trainer'
        ),
        sLine(
          'm10p2-2',
          [
            { text: 'Let’s be realistic about entry-level kitchen assistant roles: wages match standard awards and shifts are fairly predictable, yet chopping vegetables for three hours can be ' },
            { text: 'quite boring and repetitive at times', qNums: [12] },
            { text: '. Even more overlooked is the hotel ' },
            { text: 'porter—people treat porters as invisible, yet they are undervalued', qNums: [13] },
            { text: ' even though they manage luggage logistics and VIP arrivals. Similarly, starting at a hotel reception desk doesn’t automatically teach new languages, though greeting varied guests teaches strong diplomacy and helps staff ' },
            { text: 'get promoted into a better managerial job eventually', qNums: [14] },
            { text: '. As for interview skills? Nothing mysterious there—confident ' },
            { text: 'interview skills are surprisingly easy to learn if you get structured practice', qNums: [15] },
            { text: '.' },
          ],
          'Trainer'
        ),
        sLine(
          'm10p2-3',
          [
            { text: 'Look at your College Plan to find today’s five afternoon workshops. Starting in the south-eastern corner below the Library and directly east of the main Office, ' },
            { text: 'room J hosts our Restaurant Service workshop', qNums: [16] },
            { text: '. Across the central Square on the northern side just south of the Gym block sit two twin rooms: ' },
            { text: 'room C on the left holds Kitchen Hands', qNums: [17] },
            { text: '.' },
          ],
          'Trainer'
        ),
        sLine(
          'm10p2-4',
          [
            { text: 'High along the northern wing right at the eastern far end past room A, ' },
            { text: 'room B is hosting Porters, Cleaners, and Dishwashers', qNums: [18] },
            { text: '. Heading over to the far east wing across the corridor from the First Aid Room, ' },
            { text: 'the top corner room marked E is set up for Receptionists', qNums: [19] },
            { text: '. Finally, framing the entire western side of the Square between the trees, ' },
            { text: 'the long building marked F runs our Interview Skills clinic', qNums: [20] },
            { text: '.' },
          ],
          'Trainer'
        ),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Music Experiment & Lesson Ideas',
      lines: [
        sLine('m10p3-0', [{ text: 'Part 3. You will hear two music education students, Maya and Sam, reviewing animal music experiments and planning school lessons. Listen carefully and answer questions 21 to 30.' }], undefined, true),
        sLine('m10p3-1', [{ text: 'Maya, did you read that paper debunking the famous “Mozart Effect” claim about IQ?' }], 'Sam'),
        sLine(
          'm10p3-2',
          [
            { text: 'Yes! Newspaper headlines distorted a tiny spatial test result into “Mozart makes babies smarter”—and while no journalist got fired, that hype sparked ' },
            { text: 'increased sales of classical music albums worldwide', qNums: [21] },
            { text: '.' },
          ],
          'Maya'
        ),
        sLine('m10p3-3', [{ text: 'Crazy. What about that elephant zoo experiment we read?' }], 'Sam'),
        sLine(
          'm10p3-4',
          [
            { text: 'Keepers played ambient tunes and saw less swaying, yet ' },
            { text: 'it remained completely unclear why the elephants reacted to the music', qNums: [22] },
            { text: '—was it pitch or keeper routine? Still, we have to drop the elephant study from our seminar talk because ' },
            { text: 'that magazine article isn’t from a peer-reviewed academic source', qNums: [23] },
            { text: '.' },
          ],
          'Maya'
        ),
        sLine(
          'm10p3-5',
          [
            { text: 'Instead let’s cite Charles Snowdon’s study on cotton-top tamarin monkeys! Normal cello music left them indifferent regardless of volume, yet playing specially composed ' },
            { text: 'human music built with monkey-like alarm and calming calls triggered the biggest emotional response', qNums: [24] },
            { text: '. And speaking of dedication, I was most impressed by Dr Taylor’s acoustics fieldwork—not his speed or documentary film, just ' },
            { text: 'his sheer hard work and determination over years of rejections', qNums: [25] },
            { text: '.' },
          ],
          'Sam'
        ),
        sLine('m10p3-6', [{ text: 'Now let’s critique the five primary-school lesson ideas on our draft plan.' }], 'Maya'),
        sLine(
          'm10p3-7',
          [
            { text: 'If children start ' },
            { text: 'making musical instruments with rubber bands and tins, noise spikes and it becomes difficult to control the class', qNums: [26] },
            { text: '. Passing out the ' },
            { text: 'musical preference survey feels exactly like last week’s graphs—it’s too similar to other lessons', qNums: [27] },
            { text: '. Ten-year-olds roll their eyes at ' },
            { text: 'simple music word games; the students might simply be bored', qNums: [28] },
            { text: '. Meanwhile, gathering buckets and brushes for ' },
            { text: 'music and painting requires far too much preparation beforehand', qNums: [29] },
            { text: '. And running just ten trivia questions for a ' },
            { text: 'music quiz won’t last long enough to fill a forty-minute period', qNums: [30] },
            { text: '.' },
          ],
          'Maya'
        ),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – Early Human Migration to the Americas',
      lines: [
        sLine('m10p4-0', [{ text: 'Part 4. You will hear an anthropology lecture on theories of the earliest human migration to the Americas. Listen carefully and answer questions 31 to 40.' }], undefined, true),
        sLine(
          'm10p4-1',
          [
            { text: 'During the last Ice Age, falling sea levels exposed a wide grassy corridor called Beringia linking Northern Asia to Alaska across a vast land bridge. Spanning up to two thousand square kilometres of dry steppe, winter gales were fiercely cold yet curiously remained largely free from deep ' },
            { text: 'ice sheets', qNums: [31] },
            { text: '. The first hunter-gatherers did not march blindly eastward—they followed migrating herds of ' },
            { text: 'animals into Alaska', qNums: [32] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm10p4-2',
          [
            { text: 'Supporting biological evidence comes from dental anthropology: scientists discovered uniquely shovel-shaped ' },
            { text: 'teeth common to both ancient populations in Northern Asia and indigenous groups across North America', qNums: [33] },
            { text: '. Tracing campsites further south is tough because massive glaciers scoured the landscape, making it hard to uncover physical ' },
            { text: 'resources left behind', qNums: [34] },
            { text: '. Key surviving clues consist of finely fluted stone points used as ' },
            { text: 'weapons for big-game hunting', qNums: [35] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm10p4-3',
          [
            { text: 'An alternative “kelp highway” theory argues early settlers paddled down the Pacific coast from north to south—yet skeptics note no intact wooden ' },
            { text: 'boats from that distant era have been found beneath rising seas to prove it', qNums: [36] },
            { text: '. Excavations at coastal hearths revealed dozens of residents camping by freshwater streams while harvesting nutritious marine ' },
            { text: 'plants such as edible seaweed', qNums: [37] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm10p4-4',
          [
            { text: 'Still, several archaeologists doubt people crossed overland via subarctic Alaska at all, insisting the bitter glacial ' },
            { text: 'climate was simply too hostile for family groups to survive', qNums: [38] },
            { text: '. Critics pushing trans-oceanic rafts face doubts too—specifically whether Stone Age mariners possessed advanced ' },
            { text: 'navigational skills for open-water voyages', qNums: [39] },
            { text: '. Supporters reply that deliberate steering was unnecessary because a powerful east-flowing ocean ' },
            { text: 'current across the North Pacific naturally carried vessels towards America', qNums: [40] },
            { text: '.' },
          ],
          'Lecturer'
        ),
      ],
    },
  ],
};
