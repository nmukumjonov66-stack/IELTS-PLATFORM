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

export const LISTENING_MOCK_SCRIPTS_BATCH2_B: Record<string, ListeningScriptPart[]> = {
  // =========================================================================
  // MOCK 11: Car Club Scheme / Market Manager / Community Centre / Scientific Research
  // =========================================================================
  'lmock-11': [
    {
      partNumber: 1,
      title: 'Part 1 – Car Club Scheme',
      lines: [
        sLine(
          'm11p1-0',
          [{ text: 'Part 1. You will hear a man telephoning a local Car Club Scheme to ask about membership. Listen carefully and answer questions 1 to 10.' }],
          undefined,
          true
        ),
        sLine('m11p1-1', [{ text: 'Good morning, City Car Club. Clara speaking. How can I help?' }], 'Clerk'),
        sLine('m11p1-2', [{ text: "Hi, I'm interested in joining your car-sharing scheme instead of buying a second car. Could you tell me how it works?" }], 'Caller'),
        sLine('m11p1-3', [{ text: 'Certainly! Every registered member has access to our entire fleet of cars parked across the city. Wait—whereabouts do you live so I can check your nearest pick-up bay?' }], 'Clerk'),
        sLine('m11p1-4', [{ text: "I'm on Station Avenue." }], 'Caller'),
        sLine(
          'm11p1-5',
          [
            { text: 'OK, your closest bay is just around the corner on ' },
            { text: "Islip Street — that's spelled I-S-L-I-P", qNums: [1] },
            { text: ' — in two designated spaces right ' },
            { text: 'near the primary school', qNums: [2] },
            { text: ', not far from the library.' },
          ],
          'Clerk'
        ),
        sLine('m11p1-6', [{ text: 'Oh, right by the school, I know it. And once I book a car, how do I actually unlock and start it?' }], 'Caller'),
        sLine(
          'm11p1-7',
          [
            { text: 'You hold your smart membership card against the windscreen sensor to unlock the doors, then open the glovebox and ' },
            { text: 'type your personal PIN number into the computer inside the car', qNums: [3] },
            { text: ' to release the key.' },
          ],
          'Clerk'
        ),
        sLine('m11p1-8', [{ text: 'Easy enough. What about making a booking?' }], 'Caller'),
        sLine(
          'm11p1-9',
          [
            { text: 'Reservations are free on our website or app, though ' },
            { text: 'there is a small booking fee if you ring us by phone', qNums: [4] },
            { text: '— just 50 pence per call.' },
          ],
          'Clerk'
        ),
        sLine('m11p1-10', [{ text: 'And what are the hourly hire charges?' }], 'Caller'),
        sLine(
          'm11p1-11',
          [
            { text: 'Our smallest hatchbacks are £4.50, and even our largest estate cars cost a maximum of ' },
            { text: '£5.96 an hour', qNums: [5] },
            { text: '. Better yet, ' },
            { text: 'the cost of fuel is already included', qNums: [6] },
            { text: ' in that hourly rate.' },
          ],
          'Clerk'
        ),
        sLine('m11p1-12', [{ text: 'Wow, petrol included makes a big difference. Can my wife join on my account too?' }], 'Caller'),
        sLine(
          'm11p1-13',
          [
            { text: 'Yes! Additional drivers living at the same address qualify for a ' },
            { text: 'reduced family discount on their membership', qNums: [7] },
            { text: ". Also, if anyone in the household is under twenty-five, there's a £10 monthly supplement to cover the higher price of " },
            { text: 'insurance for younger drivers', qNums: [8] },
            { text: '.' },
          ],
          'Clerk'
        ),
        sLine('m11p1-14', [{ text: 'What if I end up driving fairly often?' }], 'Caller'),
        sLine(
          'm11p1-15',
          [
            { text: 'Frequent drivers can opt for our Frequent Users Card, which lowers the hourly rate further for an extra ' },
            { text: '£12.50 a month', qNums: [9] },
            { text: '.' },
          ],
          'Clerk'
        ),
        sLine('m11p1-16', [{ text: 'Any rules I should know about, like bringing our dog along?' }], 'Caller'),
        sLine(
          'm11p1-17',
          [
            { text: "Sorry, pets aren't permitted inside the vehicles due to allergies. Lastly, because members share one fleet rather than keeping idle private cars, the scheme is great for " },
            { text: 'the environment as well as your wallet', qNums: [10] },
            { text: '.' },
          ],
          'Clerk'
        ),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – Market Manager Interview',
      lines: [
        sLine(
          'm11p2-0',
          [{ text: 'Part 2. You will hear an interview with Tracy, the manager of Mahana Market. Listen carefully and answer questions 11 to 20.' }],
          undefined,
          true
        ),
        sLine(
          'm11p2-1',
          [
            { text: "Hello everyone. People often think I got started at Mahana Market by running a stall or building their website, but in fact " },
            { text: 'I first got involved by supplying handmade jams and pickles I made at home for a friend to sell there', qNums: [11] },
            { text: '. Several years later, the council proposed selling off the land and ' },
            { text: 'the market was seriously threatened with closure, so I stepped into the manager role', qNums: [12] },
            { text: ' to help save it—even though I had no quarrel with the outgoing team.' },
          ],
          'Tracy'
        ),
        sLine(
          'm11p2-2',
          [
            { text: 'Historically the market only sold seasonal fruit and veg. To revive attendance, ' },
            { text: 'I introduced a fresh focus on locally produced crafts', qNums: [13] },
            { text: '—ceramics, textiles, and woodwork. On top of that, we have live entertainment near the fountain. Unlike stricter venues that audition every act, ' },
            { text: 'anyone is welcome to sign up and perform on the day', qNums: [14] },
            { text: ', whether solo acoustic music or juggling.' },
          ],
          'Tracy'
        ),
        sLine(
          'm11p2-3',
          [
            { text: 'Not long ago we also launched a second Sunday market. That idea came directly from ' },
            { text: 'our own regular traders at Mahana Market', qNums: [15] },
            { text: ' who wanted an extra weekend outlet, rather than the local council. One corner is dedicated to the Kids’ Market, where ' },
            { text: 'children bring along and sell their own second-hand toys, books, and possessions', qNums: [16] },
            { text: ' rather than craft items or school fundraisers.' },
          ],
          'Tracy'
        ),
        sLine(
          'm11p2-4',
          [
            { text: "Managing a bustling market has its challenges. I don't mind the 5 a.m. starts or updating our systems, and safety regulations are fairly straightforward, but what I find hardest is " },
            { text: 'mediating conflicts when neighbouring stallholders disagree over pitch space', qNums: [17] },
            { text: ', along with ' },
            { text: 'the sheer mountain of day-to-day administration and paperwork involved', qNums: [18] },
            { text: '.' },
          ],
          'Tracy'
        ),
        sLine(
          'm11p2-5',
          [
            { text: "If you're thinking of taking a stall yourself, you don't need to slash your prices at the start or panic about picking a niche market. My two golden rules are: " },
            { text: 'keep refreshing and varying your stock regularly so repeat shoppers stay curious', qNums: [19] },
            { text: ', and above all, ' },
            { text: "don't lose heart if sales are slow during your first few weeks", qNums: [20] },
            { text: '—trust takes time to build.' },
          ],
          'Tracy'
        ),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Potential Community Centre Floor Plan',
      lines: [
        sLine(
          'm11p3-0',
          [{ text: 'Part 3. You will hear two planners, Lindy and Baz, discussing how to convert a large old house into a community centre. Listen carefully and answer questions 21 to 30.' }],
          undefined,
          true
        ),
        sLine('m11p3-1', [{ text: 'Look at the ground-floor plan of the house, Baz. Starting from the entrance foyer in the middle at the bottom, we need to map out the seven rooms.' }], 'Lindy'),
        sLine(
          'm11p3-2',
          [
            { text: 'Agreed. Let’s start with the ' },
            { text: 'coffee lounge: if visitors turn left from the foyer and walk towards the rear veranda, room F overlooks the back patio', qNums: [21] },
            { text: ', right beside the kitchen.' },
          ],
          'Baz'
        ),
        sLine(
          'm11p3-3',
          [
            { text: "And right across the hallway on the right-hand side at the back, " },
            { text: 'that big corner space marked I has lots of power sockets, making it ideal for the technology room', qNums: [22] },
            { text: '.' },
          ],
          'Lindy'
        ),
        sLine(
          'm11p3-4',
          [
            { text: 'Next to the technology room, in the middle on the right wing, ' },
            { text: 'room J has thick stone walls that will block sound—perfect for the music room', qNums: [23] },
            { text: '. Then moving straight up towards the front-right wing, ' },
            { text: 'room G is darker with few windows, which works brilliantly as a TV room', qNums: [24] },
            { text: '.' },
          ],
          'Baz'
        ),
        sLine(
          'm11p3-5',
          [
            { text: 'On the opposite side, right at the front-left corner facing the street garden, ' },
            { text: 'room A gets peaceful morning sunlight, so we’ll set up the quiet reading room there', qNums: [25] },
            { text: '. Heading down that left side into the middle room, ' },
            { text: 'space E can hold a large oval table for our main meeting room', qNums: [26] },
            { text: '. Finally, right beside the front door on the right of the foyer, ' },
            { text: 'small room H is well placed as the reception office', qNums: [27] },
            { text: '.' },
          ],
          'Lindy'
        ),
        sLine(
          'm11p3-6',
          [
            { text: 'Great layout! Now, who’s doing the background tasks before next week? I’ve got time to ' },
            { text: 'visit and investigate other community centres around town', qNums: [28] },
            { text: '.' },
          ],
          'Lindy'
        ),
        sLine(
          'm11p3-7',
          [
            { text: 'Perfect, and since I used to work at the council, ' },
            { text: 'I’ll look up the local planning regulations myself', qNums: [29] },
            { text: '. What about researching the history of the old house?' },
          ],
          'Baz'
        ),
        sLine(
          'm11p3-8',
          [
            { text: 'Since the archive records are quite large, ' },
            { text: 'why don’t the two of us split the local archives and research the house history together', qNums: [30] },
            { text: '? Yes, let’s both handle that.' },
          ],
          'Lindy'
        ),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – How Ordinary People Assist in Scientific Research',
      lines: [
        sLine(
          'm11p4-0',
          [{ text: 'Part 4. You will hear a lecture about citizen science and how non-specialists contribute to scientific research. Listen carefully and answer questions 31 to 40.' }],
          undefined,
          true
        ),
        sLine(
          'm11p4-1',
          [
            { text: 'Today we explore “citizen science”—how members of the public help professional researchers gather large-scale data. Who are these ordinary contributors? They include retirees, hikers, schoolchildren, and adults ' },
            { text: 'without any formal university degree in science', qNums: [31] },
            { text: '. What unites them is a strong ' },
            { text: 'sense of curiosity about the natural world', qNums: [32] },
            { text: '. For universities, these volunteers are indispensable because researchers simply cannot secure enough ' },
            { text: 'funding to pay professional field assistants everywhere', qNums: [33] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm11p4-2',
          [
            { text: 'Let us examine three successful initiatives. First, a project called Wheel Power asked everyday commuters to log real-world driving ranges in order to compare different types of ' },
            { text: 'battery used in electric and hybrid cars', qNums: [34] },
            { text: '. Second, the Bankside Environmental Project monitored the ecological health of ' },
            { text: 'a large urban lake by asking kayakers to collect water samples', qNums: [35] },
            { text: '. Third, the Thompson Agricultural Project enlisted farmers to explain unusually high concentrations of ' },
            { text: 'soil bacteria on land where root crops grew', qNums: [36] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm11p4-3',
          [
            { text: 'A fascinating insect survey used two complementary protocols. One volunteer team used digital callipers to measure ' },
            { text: 'the exact size and span of the insects’ wings', qNums: [37] },
            { text: ', while another team set up simple pitfall and pan traps using inexpensive plastic plates painted bright ' },
            { text: 'yellow in colour, which strongly attracts pollinating flies and beetles', qNums: [38] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm11p4-4',
          [
            { text: 'Finally, at Newton National Park, citizen contributors made two memorable discoveries: a keen weekend hiker photographed an extremely rare woodland ' },
            { text: 'mushroom species not seen for fifty years', qNums: [39] },
            { text: ', and local birdwatchers spent six weeks counting newly hatched ' },
            { text: 'chicks along the cliffside nests for an avian survival study', qNums: [40] },
            { text: '.' },
          ],
          'Lecturer'
        ),
      ],
    },
  ],

  // =========================================================================
  // MOCK 12: Travel Agency / Tony Reynolds Electrical / Art Portfolio / Hospital Gardens
  // =========================================================================
  'lmock-12': [
    {
      partNumber: 1,
      title: 'Part 1 – Travel Agency Client Quotation',
      lines: [
        sLine(
          'm12p1-0',
          [{ text: 'Part 1. You will hear a woman telephoning a travel agent to arrange a family holiday quotation for Australia. Listen carefully and answer questions 1 to 10.' }],
          undefined,
          true
        ),
        sLine('m12p1-1', [{ text: 'Southern Cross Travel, how may I help you today?' }], 'Agent'),
        sLine(
          'm12p1-2',
          [
            { text: "Hi, I'd like a holiday quote for Australia this July. My surname is " },
            { text: 'Thorn—spelled T-H-O-R-N', qNums: [1] },
            { text: '.' },
          ],
          'Client'
        ),
        sLine('m12p1-3', [{ text: 'Thank you, Ms Thorn. How long are you hoping to stay in Australia?' }], 'Agent'),
        sLine(
          'm12p1-4',
          [
            { text: "Originally we thought of a week, but with flights and work schedules we can manage " },
            { text: 'five days on the ground', qNums: [2] },
            { text: ', ideally within the first fortnight of July, flying into Brisbane.' },
          ],
          'Client'
        ),
        sLine('m12p1-5', [{ text: 'And where near Brisbane would you like to base yourselves? Sunshine Coast or further south?' }], 'Agent'),
        sLine(
          'm12p1-6',
          [
            { text: 'The children have their hearts set on the ' },
            { text: 'Gold Coast', qNums: [3] },
            { text: '. And instead of a busy hotel or caravan park, we’d prefer renting ' },
            { text: 'an apartment with our own living space', qNums: [4] },
            { text: '.' },
          ],
          'Client'
        ),
        sLine('m12p1-7', [{ text: 'No problem. Which theme parks and wildlife attractions do the kids want included?' }], 'Agent'),
        sLine(
          'm12p1-8',
          [
            { text: 'They enjoyed Movieworld and Dreamworld in brochures, though since it’s warm, I’m certain their top favourite will be ' },
            { text: 'Waterworld because of the huge slides', qNums: [5] },
            { text: '. At the wildlife sanctuary, they missed holding koalas due to age limits, and the kangaroos just hop off, so they’re thrilled about getting close-up photos of ' },
            { text: 'the crocodiles at feeding time', qNums: [6] },
            { text: '.' },
          ],
          'Client'
        ),
        sLine('m12p1-9', [{ text: 'Got it. And location—right on the beachfront or close to nightlife?' }], 'Agent'),
        sLine(
          'm12p1-10',
          [
            { text: 'Neither, actually—a short walk from beaches is fine, and definitely away from noisy clubs. Most important is being right next to ' },
            { text: 'good shopping facilities for groceries and snacks', qNums: [7] },
            { text: '.' },
          ],
          'Client'
        ),
        sLine('m12p1-11', [{ text: 'Finally, which building facilities must the apartment complex have?' }], 'Agent'),
        sLine(
          'm12p1-12',
          [
            { text: "Well, we aren't renting a car so parking doesn't matter, and I'm too tired for a gym or sauna. Since we're travelling with young kids, an indoor " },
            { text: 'playroom', qNums: [8] },
            { text: ' is essential, plus ' },
            { text: 'on-site laundry equipment', qNums: [9] },
            { text: ' and a daily ' },
            { text: 'room cleaning service', qNums: [10] },
            { text: ' so I actually get a holiday too!' },
          ],
          'Client'
        ),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – Tony Reynolds Electrical Induction',
      lines: [
        sLine(
          'm12p2-0',
          [{ text: 'Part 2. You will hear an induction talk for new staff at a manufacturing firm called Tony Reynolds Electrical. Listen carefully and answer questions 11 to 20.' }],
          undefined,
          true
        ),
        sLine(
          'm12p2-1',
          [
            { text: 'Welcome aboard everyone. Before today’s tour, here is a bit of background. Tony Reynolds didn’t begin with domestic appliances—his very first business in his twenties actually manufactured ' },
            { text: 'small delivery cars and components', qNums: [11] },
            { text: '. He switched to wiring and electrical fittings when he founded Reynolds Electrical in ' },
            { text: '1928', qNums: [12] },
            { text: '.' },
          ],
          'Speaker'
        ),
        sLine(
          'm12p2-2',
          [
            { text: 'Look around the brick facade of our current headquarters: before we moved here in the 1960s, this building operated for decades as a ' },
            { text: 'neighbourhood cinema', qNums: [13] },
            { text: '! Today, shoppers choose Reynolds products not because we’re the cheapest, but because we never compromise on ' },
            { text: 'the long-term build quality of every switch and circuit', qNums: [14] },
            { text: '.' },
          ],
          'Speaker'
        ),
        sLine(
          'm12p2-3',
          [
            { text: 'To keep up with orders, we’ve just broken ground next door to build a modern automated ' },
            { text: 'factory wing', qNums: [15] },
            { text: '. And last month, the chamber of commerce presented us with a sustainability award for cutting industrial ' },
            { text: 'plastic and metal waste by forty percent', qNums: [16] },
            { text: '.' },
          ],
          'Speaker'
        ),
        sLine(
          'm12p2-4',
          [
            { text: 'Now let me run through your five-day induction schedule. On Monday morning, our floor supervisor leads workshops on possible improvements in workplace ' },
            { text: 'safety protocols', qNums: [17] },
            { text: '. Tuesday covers IT and ' },
            { text: 'ongoing website development', qNums: [18] },
            { text: ' for online trade orders. Wednesday focuses on polite, clear communication with ' },
            { text: 'our trade and retail customers', qNums: [19] },
            { text: '. Thursday discusses recruitment and getting the right staff into each unit. Finally, on Friday afternoon, finance walks you through cash flow and making sure the company always holds enough ' },
            { text: 'working money in reserve', qNums: [20] },
            { text: '.' },
          ],
          'Speaker'
        ),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Preparing an Art Portfolio',
      lines: [
        sLine(
          'm12p3-0',
          [{ text: 'Part 3. You will hear two fine arts students, Sandra and Charlie, discussing how to assemble their final-year portfolios. Listen carefully and answer questions 21 to 30.' }],
          undefined,
          true
        ),
        sLine('m12p3-1', [{ text: 'Sandra, have you finalised which pieces are going into your graduate portfolio?' }], 'Charlie'),
        sLine(
          'm12p3-2',
          [
            { text: 'Almost. Lots of students think raw quality or quirky creativity is enough, whereas to me the crucial quality assessors look for is ' },
            { text: 'clear development across your projects from rough sketches to final work', qNums: [21] },
            { text: '. What about your graphic design section?' },
          ],
          'Sandra'
        ),
        sLine(
          'm12p3-3',
          [
            { text: "Instead of those old photos or that little theatre flyer, I’ve settled on mounting " },
            { text: 'my large exhibition poster—it shows layout and typography best', qNums: [22] },
            { text: '. Oh, and I think we both ought to keep our charcoal life drawings.' },
          ],
          'Charlie'
        ),
        sLine(
          'm12p3-4',
          [
            { text: "Definitely—not so much for anatomical precision or domestic scenes, as because those dynamic dancers really showcase " },
            { text: 'how we represent rapid human movement on paper', qNums: [23] },
            { text: '. Should I keep my desert watercolours too?' },
          ],
          'Sandra'
        ),
        sLine(
          'm12p3-5',
          [
            { text: "Honestly, Sandra, they look great and fit fine size-wise, but without spoken context nobody will understand the abstract symbols—that work simply " },
            { text: 'needs too much explanation on a silent assessment sheet', qNums: [24] },
            { text: '.' },
          ],
          'Charlie'
        ),
        sLine(
          'm12p3-6',
          [
            { text: 'Fair point! Still, our tutor’s sharpest tip wasn’t about saving a finale or shocking people on page one—it was ' },
            { text: 'organising related pieces neatly in thematic groups', qNums: [25] },
            { text: '. Before Friday’s deadline, I won’t bother my parents or an intimidating critic; I’m asking ' },
            { text: 'a practising local artist I shadowed last summer to review it', qNums: [26] },
            { text: '.' },
          ],
          'Sandra'
        ),
        sLine('m12p3-7', [{ text: 'Smart move. Wait—can you double-check the short caption notes for the four remaining pieces in my folder?' }], 'Charlie'),
        sLine(
          'm12p3-8',
          [
            { text: 'Sure. Beside the ' },
            { text: 'book cover mock-up, note your hand-drawn lettering and spacing', qNums: [27] },
            { text: '. Next to the ' },
            { text: 'silver and enamel jewellery designs, highlight the extraordinary precision and degree of accuracy', qNums: [28] },
            { text: '. Your ' },
            { text: 'carved oak sculpture proves genuine originality rather than copying traditional motifs', qNums: [29] },
            { text: '. And finally, the charity ' },
            { text: 'magazine advertisement demonstrates strong communication of an emotional mood', qNums: [30] },
            { text: ' with very few colours.' },
          ],
          'Sandra'
        ),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – Therapeutic Benefits of Hospital Gardens',
      lines: [
        sLine(
          'm12p4-0',
          [{ text: 'Part 4. You will hear a landscape architecture lecture on the healing role of hospital gardens. Listen carefully and answer questions 31 to 40.' }],
          undefined,
          true
        ),
        sLine(
          'm12p4-1',
          [
            { text: 'A recent architectural survey confirms that landscaped gardens are no longer treated as cosmetic extras, but as essential clinical spaces in hospital design. Early empirical proof emerged in 1984 with Roger Schwartz’s landmark study. Looking at surgical wards, he demonstrated that views of trees not only shortened recovery after operations, but also significantly sped recovery from post-operative ' },
            { text: 'infection', qNums: [31] },
            { text: '. Specifically, patients whose windows faced foliage left days earlier and required less pain relief than identical patients looking out at a plain brick ' },
            { text: 'wall', qNums: [32] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm12p4-2',
          [
            { text: 'Follow-up European studies asked why clinical architecture felt so draining. They observed that sterile corridors and loud alarms actually made hospitals a chronic source of psychological ' },
            { text: 'stress', qNums: [33] },
            { text: '. Conversely, visual contact with natural greenery measurably alters electrical activity within the body—slowing pulse rates and steadying ' },
            { text: 'the rhythm of the heart', qNums: [34] },
            { text: '. Over time, lowered cortisol levels are directly beneficial to ' },
            { text: 'the body’s immune system', qNums: [35] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm12p4-3',
          [
            { text: 'In 1995, Cooper and Bennett evaluated forty hospital courtyards using site analysis, unobtrusive behavioural observation, and structured staff and patient ' },
            { text: 'interviews', qNums: [36] },
            { text: '. Across every ward, gardens featuring calm moving water such as a gentle ' },
            { text: 'fountain proved dramatically more popular', qNums: [37] },
            { text: ' than purely paved plazas.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm12p4-4',
          [
            { text: 'Subsequent “behavioural maps” mapped exactly how different visitors use outdoor beds and lawns. Successful gardens need secluded alcoves for private family conversation, smooth flat paving for wheelchairs, and lightweight, easily moved outdoor ' },
            { text: 'furniture so groups can arrange seats to face shade or sunlight', qNums: [38] },
            { text: '. Native shrubs and berries are vital too, offering colourful landscaping that attracts wild ' },
            { text: 'birds right outside ward windows', qNums: [39] },
            { text: '. Interestingly, age shapes garden preferences: whereas middle-aged patients primarily seek peace and quiet, elderly patients often choose sunny benches near walkways because they want to feel part of everyday ' },
            { text: 'society rather than isolated behind glass', qNums: [40] },
            { text: '.' },
          ],
          'Lecturer'
        ),
      ],
    },
  ],

  // =========================================================================
  // MOCK 13: School Registration / Brightwater Park / Changing Course / Mayan
  // =========================================================================
  'lmock-13': [
    {
      partNumber: 1,
      title: 'Part 1 – School Registration Enquiry',
      lines: [
        sLine(
          'm13p1-0',
          [{ text: 'Part 1. You will hear a parent calling an elementary school office to ask about kindergarten registration. Listen carefully and answer questions 1 to 10.' }],
          undefined,
          true
        ),
        sLine('m13p1-1', [{ text: 'Good morning, school district admissions. How can I help you?' }], 'Secretary'),
        sLine('m13p1-2', [{ text: "Hi, I'm calling to register my five-year-old daughter for kindergarten this autumn. Which school serves our street?" }], 'Parent'),
        sLine(
          'm13p1-3',
          [
            { text: 'That will be ' },
            { text: 'Monterey Heights Elementary School—spelled M-O-N-T-E-R-E-Y', qNums: [1] },
            { text: '. Registration runs Monday through Thursday from 9:00 to 1:30.' },
          ],
          'Secretary'
        ),
        sLine('m13p1-4', [{ text: 'I work mornings—can I collect the registration packet later in the day?' }], 'Parent'),
        sLine(
          'm13p1-5',
          [
            { text: 'Sure, although the main office closes at two, we leave spare packets at ' },
            { text: 'the school library desk', qNums: [2] },
            { text: ' any afternoon right up until five o’clock.' },
          ],
          'Secretary'
        ),
        sLine('m13p1-6', [{ text: 'Oh, great! What paperwork goes inside the packet?' }], 'Parent'),
        sLine(
          'm13p1-7',
          [
            { text: 'You’ll need up-to-date immunization records, signed health forms from both your family doctor and ' },
            { text: 'your child’s dentist', qNums: [3] },
            { text: ', emergency contact names, a residency verification form, and your child’s original birth certificate.' },
          ],
          'Secretary'
        ),
        sLine('m13p1-8', [{ text: 'Got it. Does the district run a school bus for kindergarteners or after-school care?' }], 'Parent'),
        sLine(
          'm13p1-9',
          [
            { text: 'Unfortunately, ' },
            { text: 'no school transportation is provided', qNums: [4] },
            { text: ' for kindergarten students—you’ll have to drive or walk. However, there is on-site licensed daycare for working ' },
            { text: 'parents', qNums: [5] },
            { text: ', which is organized by the City ' },
            { text: 'Youth Council', qNums: [6] },
            { text: '.' },
          ],
          'Secretary'
        ),
        sLine('m13p1-10', [{ text: 'How will we find out about the July Open House orientation?' }], 'Parent'),
        sLine(
          'm13p1-11',
          [
            { text: 'Once your forms are filed, we send full details both through ' },
            { text: 'regular postal mail', qNums: [7] },
            { text: ' and on the school website. At the open house, families tour the classrooms, meet ' },
            { text: 'the kindergarten teacher', qNums: [8] },
            { text: ', and book quick readiness testing.' },
          ],
          'Secretary'
        ),
        sLine('m13p1-12', [{ text: 'And when does term actually begin?' }], 'Parent'),
        sLine(
          'm13p1-13',
          [
            { text: 'The very first day of school is ' },
            { text: 'August 19th', qNums: [9] },
            { text: '. For that opening week, kindergarteners finish early from 8:00 to 12:30, then switch to the regular daily schedule from 8:00 until ' },
            { text: '2:05 in the afternoon', qNums: [10] },
            { text: '.' },
          ],
          'Secretary'
        ),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – Brightwater Adventure Park Orientation',
      lines: [
        sLine(
          'm13p2-0',
          [{ text: 'Part 2. You will hear a park supervisor briefing new seasonal staff at Brightwater Adventure Park. Listen carefully and answer questions 11 to 20.' }],
          undefined,
          true
        ),
        sLine(
          'm13p2-1',
          [
            { text: "Welcome to Brightwater Adventure Park! Look at your site map—start at the Main Gate at the bottom and follow Central Avenue north. First, parents often ask where the " },
            { text: 'toilets with baby changing facilities are: just past the picnic lawn, turn right towards the east lakeshore and you’ll see block F', qNums: [11] },
            { text: '.' },
          ],
          'Supervisor'
        ),
        sLine(
          'm13p2-2',
          [
            { text: 'Heading back towards the entrance, kids always spot our ' },
            { text: 'ice-cream shop right away—it’s kiosk B immediately to the left of the Main Gate', qNums: [12] },
            { text: ' as you walk in. Next, our ' },
            { text: 'large gift shop is tucked in the far north-eastern corner of the park at building I', qNums: [13] },
            { text: ', just past the roller coaster. And on the opposite western side above the lake, ' },
            { text: 'the dome marked D houses our 3D film theatre', qNums: [14] },
            { text: '.' },
          ],
          'Supervisor'
        ),
        sLine(
          'm13p2-3',
          [
            { text: "Make sure you memorize our ride rules. On the 'Flying Tigers' coaster, last summer's 1.3-metre bar has been lowered, so children simply need to be " },
            { text: 'over 1.1 metres tall', qNums: [15] },
            { text: ". Visitors don't get splashed or go underground on the Hidden Cove ride, though warn nervous guests that it runs completely " },
            { text: 'in total darkness for two minutes', qNums: [16] },
            { text: '.' },
          ],
          'Supervisor'
        ),
        sLine(
          'm13p2-4',
          [
            { text: "Recommend our shaded picnic area to families too—not because of the climbing frames, which are by the gate, or massive space, but because " },
            { text: 'free magic and puppet entertainment is provided there every lunchtime', qNums: [17] },
            { text: ". Note one schedule change for this Saturday night: the barbecue stays by the lake and the jazz band stays swing, whereas " },
            { text: 'the fireworks display will start one hour later than printed, at 10 p.m.', qNums: [18] },
            { text: '.' },
          ],
          'Supervisor'
        ),
        sLine(
          'm13p2-5',
          [
            { text: 'Also tell guests about this month’s promotion: no photo or lunch freebies right now, instead everyone keeping their wristband gets ' },
            { text: 'a thirty percent discount on tickets for future visits', qNums: [19] },
            { text: '. Finally, while brochures and maps sit at every kiosk, every new employee must always carry a pocket copy of ' },
            { text: 'the official park rules', qNums: [20] },
            { text: ' in case of safety queries.' },
          ],
          'Supervisor'
        ),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Changing Degree Courses',
      lines: [
        sLine(
          'm13p3-0',
          [{ text: 'Part 3. You will hear two university students, Katie and Stefan, discussing Katie’s decision to switch degree courses. Listen carefully and answer questions 21 to 30.' }],
          undefined,
          true
        ),
        sLine('m13p3-1', [{ text: 'Katie, I heard you’re leaving Environmental Biology—why are you still going to lectures?' }], 'Stefan'),
        sLine(
          'm13p3-2',
          [
            { text: "I haven't changed my mind and I don't need a tutor reference—since the module finishes in two weeks, staying lets me " },
            { text: 'earn full academic credits for this first part of the course', qNums: [21] },
            { text: ". Tonight I'm phoning home too. My parents won't object, it's just polite since " },
            { text: 'they are paying my tuition fees for the course', qNums: [22] },
            { text: '.' },
          ],
          'Katie'
        ),
        sLine(
          'm13p3-3',
          [
            { text: 'So you’re switching to Sports Education? Honestly, job prospects can be tricky everywhere, and I’m not sure about workload yet, but our university department ' },
            { text: 'has an outstanding national reputation for Sports Education', qNums: [23] },
            { text: '.' },
          ],
          'Stefan'
        ),
        sLine(
          'm13p3-4',
          [
            { text: 'That’s reassuring! Money and travel between campuses won’t change at all, though you’re right that I need to think carefully about ' },
            { text: 'the amount of missed lab work I’ll have to make up', qNums: [24] },
            { text: ' during Easter.' },
          ],
          'Katie'
        ),
        sLine(
          'm13p3-5',
          [
            { text: "Totally worth it, though. Dropping biology taught me a big lesson: university degrees aren't just tickets to a salary—they’re " },
            { text: 'only truly worthwhile if you genuinely enjoy the subject you study', qNums: [25] },
            { text: '.' },
          ],
          'Katie'
        ),
        sLine(
          'm13p3-6',
          [
            { text: 'Let’s check the five official transfer steps on the flowchart so you don’t miss a deadline. First, ' },
            { text: 'speak directly to your academic tutor about prerequisites and requirements', qNums: [26] },
            { text: ' for the new course. Second, go to ' },
            { text: 'the main administration office and give them an official transfer date', qNums: [27] },
            { text: '. Third, ' },
            { text: 'email the finance department', qNums: [28] },
            { text: ' to adjust your tuition billing. Fourth, drop by ' },
            { text: 'the university library so staff can update your department borrowing data', qNums: [29] },
            { text: '. Finally, remember to notify ' },
            { text: 'your hall of residence warden', qNums: [30] },
            { text: ' if your term end-dates shift.' },
          ],
          'Stefan'
        ),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – Translating Ancient Mayan Script',
      lines: [
        sLine(
          'm13p4-0',
          [{ text: 'Part 4. You will hear an archaeology lecture on the centuries-long effort to decipher ancient Mayan writing. Listen carefully and answer questions 31 to 40.' }],
          undefined,
          true
        ),
        sLine(
          'm13p4-1',
          [
            { text: 'In the sixteenth century, Spanish colonists arriving in Central America systematically burned almost every carved Maya manuscript. They suppressed the indigenous written language because they viewed literacy as a political ' },
            { text: 'threat to Spanish colonial control', qNums: [31] },
            { text: '. Only four bark-paper codices survived—religious handbooks originally prepared for temple priests. By the early twentieth century, scholars had cracked the Mayan counting bars and sections dealing with calendar cycles and ' },
            { text: 'astronomy', qNums: [32] },
            { text: ', yet all narrative passages remained impenetrable.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm13p4-2',
          [
            { text: 'A dramatic breakthrough came in the 1950s and 1960s. First, epigrapher Heinrich Berlin noticed recurring “emblem glyphs” on stone monuments and proved each sign identified ' },
            { text: 'one of the powerful cities within the Mayan Empire', qNums: [33] },
            { text: ', such as Tikal or Palenque. Simultaneously, Yuri Knorozov demonstrated that many Mayan signs were phonetic syllables—standing for a spoken ' },
            { text: 'sound rather than an entire standalone word', qNums: [34] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm13p4-3',
          [
            { text: 'During the 1980s, young linguists took a fresh immersive approach: living in Maya communities, learning descendants’ spoken languages alongside contemporary Maya art, ' },
            { text: 'culture, and religious traditions', qNums: [35] },
            { text: '. Suddenly, silent royal stelae came alive—not as dry calendars, but as vivid political biographies celebrating Mayan kings’ victories in rival ' },
            { text: 'wars', qNums: [36] },
            { text: '. Even so, deciphering remained painfully slow because scribes drew signs creatively, forcing researchers to study the distinct artistic ' },
            { text: 'style of each individual writer', qNums: [37] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm13p4-4',
          [
            { text: 'Technology transformed collaboration in 2003, when epigrapher David Stuart launched a specialist online ' },
            { text: 'blog that soon evolved into the global Maya Decipherment project', qNums: [38] },
            { text: '. Instead of waiting years for print journals, translators worldwide post glyph readings and receive peer feedback with astonishing ' },
            { text: 'speed', qNums: [39] },
            { text: '. This revolution completely overturned old myths: earlier historians assumed Mayans cared only for peaceful stargazing and religious ' },
            { text: 'ceremony, whereas modern translations reveal complex dynastic politics and daily life', qNums: [40] },
            { text: '.' },
          ],
          'Lecturer'
        ),
      ],
    },
  ],

  // =========================================================================
  // MOCK 14: Watertown Community Centre / Royal Nature Park / Varroa Mite / After Action Review
  // =========================================================================
  'lmock-14': [
    {
      partNumber: 1,
      title: 'Part 1 – Watertown Community Centre Programmes',
      lines: [
        sLine(
          'm14p1-0',
          [{ text: 'Part 1. You will hear a caller speaking to Maria at Watertown Community Centre about fitness and sports classes. Listen carefully and answer questions 1 to 10.' }],
          undefined,
          true
        ),
        sLine('m14p1-1', [{ text: 'Watertown Community Centre, Maria speaking. How can I help you?' }], 'Maria'),
        sLine('m14p1-2', [{ text: "Hi Maria, I'd like details on your evening exercise classes—specifically yoga to start with." }], 'Caller'),
        sLine(
          'm14p1-3',
          [
            { text: 'We offer three yoga streams. “Modern Yoga” is quite dynamic, so it’s great if your main goal is losing ' },
            { text: 'weight', qNums: [1] },
            { text: '. “Yoga and More” uses gentle stretches ideal for anyone suffering from stiffness or aches in their ' },
            { text: 'back', qNums: [2] },
            { text: '. Meanwhile, “Original Yoga” moves slowly through foundational poses, making it perfect for complete ' },
            { text: 'beginners', qNums: [3] },
            { text: '. Every class runs fifty-five minutes—just remember to bring your own ' },
            { text: 'mat, as we don’t lend those out', qNums: [4] },
            { text: '.' },
          ],
          'Maria'
        ),
        sLine('m14p1-4', [{ text: 'Got it. What about adult ballet and children’s soccer?' }], 'Caller'),
        sLine(
          'm14p1-5',
          [
            { text: 'The Wednesday ballet group tackles challenging routines and high ' },
            { text: 'jumps', qNums: [5] },
            { text: ', while Thursday’s class is busy rehearsing for next month’s regional dance ' },
            { text: 'competition', qNums: [6] },
            { text: '. In our kids’ Rookies soccer team, children learn passing and dribbling basics, and parents take turns bringing a healthy ' },
            { text: 'snack to share at half-time', qNums: [7] },
            { text: '.' },
          ],
          'Maria'
        ),
        sLine('m14p1-6', [{ text: 'Sounds lovely. Do you still run aerobics sixteen times a week?' }], 'Caller'),
        sLine(
          'm14p1-7',
          [
            { text: 'Yes! You can go morning or evening, though instructors advise attending ' },
            { text: 'before work so you feel energized rather than worn out later', qNums: [8] },
            { text: '. High-impact aerobics is especially good for building stamina and maintaining a strong ' },
            { text: 'heart', qNums: [9] },
            { text: '. Term fees are $360 for twelve weeks, and you can pay online or in person at ' },
            { text: 'reception inside the main foyer', qNums: [10] },
            { text: '.' },
          ],
          'Maria'
        ),
      ],
    },
    {
      partNumber: 2,
      title: 'Part 2 – Royal Nature Park Guide',
      lines: [
        sLine(
          'm14p2-0',
          [{ text: 'Part 2. You will hear a park ranger speaking about the history and seasonal events at Royal Nature Park. Listen carefully and answer questions 11 to 20.' }],
          undefined,
          true
        ),
        sLine(
          'm14p2-1',
          [
            { text: 'Welcome to Royal Nature Park! Our glacial lake looks calm, though swimming is restricted to the northern cove and water levels stay fairly steady. Note two intriguing facts: first, below eight metres, oxygen drops sharply so ' },
            { text: 'there is virtually no aquatic life in the deepest parts of the lake', qNums: [11] },
            { text: '; second, pollen cores from the mud bank prove ' },
            { text: 'early communities grew corn near the shore centuries ago', qNums: [12] },
            { text: '.' },
          ],
          'Ranger'
        ),
        sLine(
          'm14p2-2',
          [
            { text: 'Across the meadow stand our reconstructed First Nations longhouses. These single-storey timber homes didn’t house livestock and were safely dismantled rather than burned. Historically, ' },
            { text: 'several related families shared one longhouse', qNums: [13] },
            { text: ' around central hearths, and during our heritage reconstruction project, ' },
            { text: 'local school children helped weave bark ties and build the walls', qNums: [14] },
            { text: '.' },
          ],
          'Ranger'
        ),
        sLine(
          'm14p2-3',
          [
            { text: 'Finally, check our six annual events. In March, “Sweet Water Season” invites guests into the sugar bush to ' },
            { text: 'learn how maple syrup—a traditional First Nations food—is boiled and produced', qNums: [15] },
            { text: '. In late summer, “Season of the Harvest” lets families walk the heritage orchard and ' },
            { text: 'pick fresh apples and heirloom produce', qNums: [16] },
            { text: '.' },
          ],
          'Ranger'
        ),
        sLine(
          'm14p2-4',
          [
            { text: 'Come October, “Fall into Nature” features an open-air pavilion where visitors ' },
            { text: 'watch wildlife handlers during an interactive animal show', qNums: [17] },
            { text: ' with hawks and owls. Our November lantern event, “Moccasin Time”, lets guided groups ' },
            { text: 'take a hushed torchlit walk at night', qNums: [18] },
            { text: '. Throughout spring, kids explore the “Hide and Seek Trail” to ' },
            { text: 'spot twenty wooden carvings of endangered local species', qNums: [19] },
            { text: '. And when snow settles in January, “Pine Ridge Way” opens so skiers and snowshoers can ' },
            { text: 'follow groomed winter trails through the evergreens', qNums: [20] },
            { text: '.' },
          ],
          'Ranger'
        ),
      ],
    },
    {
      partNumber: 3,
      title: 'Part 3 – Varroa Mite & Bee Research Discussion',
      lines: [
        sLine(
          'm14p3-0',
          [{ text: 'Part 3. You will hear two entomology students, Chloe and Ben, discussing parasitic mites and bee species for their seminar presentation. Listen carefully and answer questions 21 to 30.' }],
          undefined,
          true
        ),
        sLine('m14p3-1', [{ text: 'Ben, let’s walk through the Varroa mite attack sequence first so our flowchart steps are crystal clear.' }], 'Chloe'),
        sLine(
          'm14p3-2',
          [
            { text: 'Right. First, an infested honeybee visits a blossom to forage, and ' },
            { text: 'the mite hops from the first bee directly onto a flower', qNums: [21] },
            { text: '. Next, when an uninfested foraging bee lands there, the mite climbs aboard and ' },
            { text: 'travels straight back to the healthy hive on its new host', qNums: [22] },
            { text: '.' },
          ],
          'Ben'
        ),
        sLine(
          'm14p3-3',
          [
            { text: 'Inside, the mite slips into an open honeycomb brood cell just before worker bees seal it. Guard bees usually detect intruders by scent, so ' },
            { text: 'the mite coats itself in honey and hive scent to disguise its own smell', qNums: [23] },
            { text: '. Safely hidden, ' },
            { text: 'it pierces and feeds on the blood of the developing bee larva', qNums: [24] },
            { text: ' before reproducing. Even after the mite moves on, the emerging adult bee is physically stunted and infected with ' },
            { text: 'a deadly wing-deforming virus', qNums: [25] },
            { text: '.' },
          ],
          'Chloe'
        ),
        sLine('m14p3-4', [{ text: 'Brilliant. For our second slide, what drawback did we find for each of the five alternative bee species?' }], 'Ben'),
        sLine(
          'm14p3-5',
          [
            { text: 'Starting with the ' },
            { text: 'European Bumblebee: farmers tried importing it for greenhouse tomatoes, only to learn it aggressively pollinates invasive plants and spreads weeds', qNums: [26] },
            { text: '. For the ' },
            { text: 'Australian Blue Banded Bee, the headache is a gap in field studies—not much is actually known about its colony management', qNums: [27] },
            { text: '.' },
          ],
          'Chloe'
        ),
        sLine(
          'm14p3-6',
          [
            { text: 'With the ' },
            { text: 'Africanized Bee, they’re great pollinators, yet completely impractical for commercial apiaries because they’re far too aggressive', qNums: [28] },
            { text: '. The tiny ' },
            { text: 'Australian Stingless Bee is docile and safe near schools, but utterly unsuitable outside the tropics since it needs a continuously warm climate', qNums: [29] },
            { text: '. And finally, the ' },
            { text: 'Canadian Leafcutter Bee could help orchards, except wild numbers are simply too small to meet large-scale farm demand', qNums: [30] },
            { text: '.' },
          ],
          'Ben'
        ),
      ],
    },
    {
      partNumber: 4,
      title: 'Part 4 – After Action Review Process',
      lines: [
        sLine(
          'm14p4-0',
          [{ text: 'Part 4. You will hear a management lecture on the “After Action Review” methodology in organisations. Listen carefully and answer questions 31 to 40.' }],
          undefined,
          true
        ),
        sLine(
          'm14p4-1',
          [
            { text: 'Organizations often evaluate performance only after a project finishes—when it is too late to fix mistakes. By contrast, an After Action Review—or AAR—is a rapid evaluation held during ongoing work so improvements can be applied right away. It was originally developed in the 1970s by ' },
            { text: 'the US army to sharpen field operations', qNums: [31] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm14p4-2',
          [
            { text: 'Businesses quickly realised AARs aren’t restricted to multi-million-dollar engineering projects. A ten-minute AAR works equally well right after a routine staff meeting or a minor workplace ' },
            { text: 'safety incident', qNums: [32] },
            { text: '. Crucially, it builds healthier team communication because its core emphasis is collective ' },
            { text: 'learning rather than assigning individual blame', qNums: [33] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm14p4-3',
          [
            { text: 'So what happens inside an effective AAR meeting? First, the team compares planned versus actual results and honestly examines the ' },
            { text: 'reasons why things happened as they did', qNums: [34] },
            { text: '. Second, it demands equal participation from junior and senior staff alike, fostering an atmosphere where colleagues ' },
            { text: 'trust each other enough to speak candidly', qNums: [35] },
            { text: '.' },
          ],
          'Lecturer'
        ),
        sLine(
          'm14p4-4',
          [
            { text: 'To run an AAR successfully, keep several practical rules in mind. Bring in an external facilitator so outspoken senior members cannot dominate the room. Before discussion starts, collect everyone’s initial thoughts ' },
            { text: 'in writing so quiet members are heard equally', qNums: [36] },
            { text: '. Frame the conversation using ' },
            { text: 'open questions rather than defensive yes-or-no queries', qNums: [37] },
            { text: '. Circulate actionable recommendations promptly to ' },
            { text: 'other team leaders across the company', qNums: [38] },
            { text: '. Never let agreed changes vanish—follow up directly and supply extra ' },
            { text: 'training for employees when skill gaps emerge', qNums: [39] },
            { text: '. Above all, appoint a timekeeper and check ' },
            { text: 'the time closely so sessions stay brisk and focused', qNums: [40] },
            { text: '.' },
          ],
          'Lecturer'
        ),
      ],
    },
  ],
};
