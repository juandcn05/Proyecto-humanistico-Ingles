// ===== CONTENT DATA FOR ALL TOPICS =====
const CONTENT = {
phrasal: {
  reading: {
    title: "Alex's Crazy Morning",
    text: `Alex <span class="highlight-word" title="get up = levantarse">got up</span> late on Monday. He <span class="highlight-word" title="look for = buscar">looked for</span> his keys everywhere but couldn't find them. He <span class="highlight-word" title="put on = ponerse (ropa)">put on</span> his jacket quickly and <span class="highlight-word" title="run into = encontrarse con">ran into</span> his neighbor Maria at the door.\n\n"Hey Alex! You should <span class="highlight-word" title="slow down = ir más despacio">slow down</span>," she said. "You need to <span class="highlight-word" title="calm down = calmarse">calm down</span>."\n\nAlex finally <span class="highlight-word" title="figure out = descubrir/resolver">figured out</span> that his keys were in his other jacket. He <span class="highlight-word" title="pick up = recoger">picked them up</span> and <span class="highlight-word" title="set off = salir/partir">set off</span> for work. On the bus, he <span class="highlight-word" title="come across = encontrar por casualidad">came across</span> an old friend and they <span class="highlight-word" title="catch up = ponerse al día">caught up</span> about their lives. When he finally <span class="highlight-word" title="show up = llegar/aparecer">showed up</span> at work, his boss told him not to <span class="highlight-word" title="give up = rendirse">give up</span> on being punctual!`,
    questions: [
      { q: "What does 'got up' mean in the story?", opts: ["Se levantó", "Se cayó", "Se durmió"], answer: 0 },
      { q: "What did Alex 'look for'?", opts: ["His phone", "His keys", "His wallet"], answer: 1 },
      { q: "What does 'give up' mean?", opts: ["Dar algo", "Rendirse", "Subir"], answer: 1 }
    ]
  },
  listening: [
    { text: "I usually wake up at seven, but today I got up very late because I forgot to turn on my alarm.", question: "What happened to the speaker?", opts: ["Woke up early", "Got up late", "Didn't sleep"], answer: 1 },
    { text: "Can you please turn off the lights? I'm trying to fall asleep but I can't because it's too bright in here.", question: "What does the speaker want?", opts: ["Turn on lights", "Turn off lights", "Open the window"], answer: 1 },
    { text: "My sister and I don't get along very well. We always argue about small things, but we never give up on our relationship.", question: "How is the relationship?", opts: ["Perfect", "Difficult but they try", "They don't talk"], answer: 1 }
  ],
  speaking: [
    "I always get up early in the morning.",
    "Please turn off the TV before you go to bed.",
    "She ran into her best friend at the supermarket.",
    "Don't give up on your dreams!",
    "I need to look for my homework."
  ],
  writing: [
    { prompt: 'Complete: "I need to ___ ___ (buscar) my phone." ', answer: "look for" },
    { prompt: 'Complete: "Please ___ ___ (apagar) the computer."', answer: "turn off" },
    { prompt: 'Complete: "She ___ ___ (se levantó) at 6 AM."', answer: "got up" },
    { prompt: 'Complete: "Never ___ ___ (rendirse)!"', answer: "give up" },
    { prompt: 'Complete: "I ___ ___ (me encontré con) my teacher at the mall."', answer: "ran into" }
  ],
  game: {
    type: "memory",
    pairs: [
      ["Get up", "Levantarse"], ["Turn off", "Apagar"], ["Look for", "Buscar"],
      ["Give up", "Rendirse"], ["Run into", "Encontrarse con"], ["Put on", "Ponerse"],
      ["Calm down", "Calmarse"], ["Figure out", "Descubrir"]
    ]
  },
  tests: [
    { q: "I don't ___ with my brother. We always fight.", opts: ["get along", "get up", "get in", "get over"], answer: 0 },
    { q: "'Turn off' means:", opts: ["Encender", "Girar", "Apagar", "Subir"], answer: 2 },
    { q: "She ___ her jacket because it was cold.", opts: ["put on", "put off", "put up", "put in"], answer: 0 },
    { q: "Don't ___ ! You can do it!", opts: ["give in", "give up", "give out", "give off"], answer: 1 },
    { q: "I ___ an old photo while cleaning my room.", opts: ["came across", "came up", "came in", "came off"], answer: 0 },
    { q: "We need to ___ what's wrong with the car.", opts: ["find up", "figure out", "find on", "figure in"], answer: 1 },
    { q: "Please ___ the music. It's too loud!", opts: ["turn up", "turn on", "turn down", "turn in"], answer: 2 },
    { q: "He ___ late to the meeting again.", opts: ["showed up", "showed off", "showed in", "showed on"], answer: 0 }
  ]
},
passive: {
  reading: {
    title: "The School Art Exhibition",
    text: `Last week, a special art exhibition <span class="highlight-word" title="was organized = fue organizada">was organized</span> at our school. Beautiful paintings <span class="highlight-word" title="were created = fueron creados">were created</span> by students from all grades. The main hall <span class="highlight-word" title="was decorated = fue decorado">was decorated</span> with colorful lights and flowers.\n\nThe best painting <span class="highlight-word" title="was chosen = fue elegida">was chosen</span> by three teachers. It <span class="highlight-word" title="was painted = fue pintada">was painted</span> by a 15-year-old girl named Sara. The painting showed a sunset over the ocean, and it <span class="highlight-word" title="was admired = fue admirada">was admired</span> by everyone.\n\nFood and drinks <span class="highlight-word" title="were provided = fueron proporcionados">were provided</span> by the parents' committee. Photos <span class="highlight-word" title="were taken = fueron tomadas">were taken</span> by the school photographer. The event <span class="highlight-word" title="was attended = fue atendido">was attended</span> by more than 200 people, and it <span class="highlight-word" title="was considered = fue considerado">was considered</span> a huge success!`,
    questions: [
      { q: "Who painted the best painting?", opts: ["A teacher", "Sara, a 15-year-old", "The photographer"], answer: 1 },
      { q: "What was provided by the parents?", opts: ["Paintings", "Lights", "Food and drinks"], answer: 2 },
      { q: "How many people attended?", opts: ["100", "More than 200", "50"], answer: 1 }
    ]
  },
  listening: [
    { text: "The Mona Lisa was painted by Leonardo da Vinci in the early fifteen hundreds. It is kept in the Louvre Museum in Paris and is visited by millions of tourists every year.", question: "Where is the Mona Lisa kept?", opts: ["In Italy", "In the Louvre, Paris", "In London"], answer: 1 },
    { text: "This building was designed by a famous architect. It was built in nineteen ninety-five and was renovated last year.", question: "When was the building renovated?", opts: ["In 1995", "Last year", "Last month"], answer: 1 },
    { text: "English is spoken in many countries around the world. It is taught in most schools and is considered an international language.", question: "English is considered:", opts: ["Difficult", "An international language", "Old"], answer: 1 }
  ],
  speaking: [
    "The book was written by J.K. Rowling.",
    "English is spoken all over the world.",
    "The cake was made by my mother.",
    "The movie was directed by Steven Spielberg.",
    "These songs are listened to by millions."
  ],
  writing: [
    { prompt: 'Transform to passive: "Someone broke the window."', answer: "the window was broken" },
    { prompt: 'Transform to passive: "They built this house in 1990."', answer: "this house was built in 1990" },
    { prompt: 'Transform to passive: "People speak Spanish in Mexico."', answer: "spanish is spoken in mexico" },
    { prompt: 'Transform to passive: "The teacher corrected the exams."', answer: "the exams were corrected by the teacher" }
  ],
  game: {
    type: "scramble",
    sentences: [
      { words: ["The", "cake", "was", "made", "by", "Maria"], correct: "The cake was made by Maria" },
      { words: ["English", "is", "spoken", "here"], correct: "English is spoken here" },
      { words: ["The", "letter", "was", "written", "yesterday"], correct: "The letter was written yesterday" },
      { words: ["These", "photos", "were", "taken", "in", "Paris"], correct: "These photos were taken in Paris" }
    ]
  },
  tests: [
    { q: "The homework ___ by the students every day.", opts: ["does", "is done", "did", "doing"], answer: 1 },
    { q: "The pyramids ___ thousands of years ago.", opts: ["are built", "were built", "was built", "built"], answer: 1 },
    { q: "Spanish ___ in many countries.", opts: ["speaks", "is speaking", "is spoken", "spoken"], answer: 2 },
    { q: "The song ___ by millions of people last year.", opts: ["was listened to", "listened", "is listened", "were listened"], answer: 0 },
    { q: "Passive: 'They clean the office every day.'", opts: ["The office is cleaned every day.", "The office was cleaned.", "The office cleans.", "The office cleaned."], answer: 0 },
    { q: "The movie ___ by Spielberg.", opts: ["directed", "is direct", "was directed", "were directed"], answer: 2 },
    { q: "These books ___ in 2020.", opts: ["are published", "were published", "was published", "published"], answer: 1 },
    { q: "Which is correct passive voice?", opts: ["The cat chased the mouse.", "The mouse was chased by the cat.", "The mouse chased.", "Chased the mouse."], answer: 1 }
  ]
},
modifiers: {
  reading: {
    title: "The Perfect Restaurant",
    text: `Last Friday, I went to a <span class="highlight-word" title="new = adjective">new</span> Italian restaurant downtown. The place was <span class="highlight-word" title="incredibly = adverb of degree">incredibly</span> <span class="highlight-word" title="beautiful = adjective">beautiful</span>, with <span class="highlight-word" title="soft = adjective">soft</span> lighting and <span class="highlight-word" title="comfortable = adjective">comfortable</span> chairs.\n\nThe waiter spoke <span class="highlight-word" title="politely = adverb">politely</span> and explained the menu <span class="highlight-word" title="clearly = adverb">clearly</span>. I ordered a <span class="highlight-word" title="delicious = adjective">delicious</span> pasta dish. The food arrived <span class="highlight-word" title="surprisingly = adverb">surprisingly</span> <span class="highlight-word" title="fast = adverb">fast</span>.\n\nThe pasta was <span class="highlight-word" title="absolutely = adverb of degree">absolutely</span> <span class="highlight-word" title="amazing = adjective">amazing</span>! The sauce tasted <span class="highlight-word" title="really = adverb of degree">really</span> <span class="highlight-word" title="fresh = adjective">fresh</span>. The dessert was a <span class="highlight-word" title="small = adjective">small</span> <span class="highlight-word" title="chocolate = adjective (noun as modifier)">chocolate</span> cake, and it was <span class="highlight-word" title="extremely = adverb of degree">extremely</span> <span class="highlight-word" title="sweet = adjective">sweet</span>.\n\nI <span class="highlight-word" title="highly = adverb">highly</span> recommend this restaurant. The prices are <span class="highlight-word" title="quite = adverb of degree">quite</span> <span class="highlight-word" title="reasonable = adjective">reasonable</span>, and the service is <span class="highlight-word" title="always = adverb of frequency">always</span> <span class="highlight-word" title="excellent = adjective">excellent</span>.`,
    questions: [
      { q: "In 'incredibly beautiful', what type of word is 'incredibly'?", opts: ["Adjective", "Adverb of degree", "Noun"], answer: 1 },
      { q: "What describes 'chairs' in the text?", opts: ["Soft", "Comfortable", "Fast"], answer: 1 },
      { q: "'The waiter spoke politely' — 'politely' modifies:", opts: ["Waiter (noun)", "Spoke (verb)", "The (article)"], answer: 1 }
    ]
  },
  listening: [
    { text: "The extremely tall building was carefully designed by a very famous architect. The construction was completed remarkably quickly.", question: "How was the building designed?", opts: ["Quickly", "Carefully", "Badly"], answer: 1 },
    { text: "She sings beautifully. Her voice is absolutely amazing and she always performs perfectly on stage.", question: "How does she perform?", opts: ["Terribly", "Normally", "Perfectly"], answer: 2 },
    { text: "The small, brown dog ran incredibly fast through the quiet neighborhood. It was really excited to see its old owner.", question: "How did the dog run?", opts: ["Slowly", "Incredibly fast", "Quietly"], answer: 1 }
  ],
  speaking: [
    "She speaks English very fluently.",
    "The extremely tall building is absolutely beautiful.",
    "He drives really carefully on rainy days.",
    "The food was surprisingly delicious.",
    "They worked incredibly hard last week."
  ],
  writing: [
    { prompt: 'Add a modifier: "The ___ cat sleeps." (use an adjective)', answer: "lazy" },
    { prompt: 'Add an adverb: "She sings ___."', answer: "beautifully" },
    { prompt: 'Add degree: "The movie was ___ interesting."', answer: "very" },
    { prompt: 'Is "quickly" an adjective or adverb?', answer: "adverb" }
  ],
  game: {
    type: "category",
    words: [
      { word: "Beautiful", category: "adjective" }, { word: "Quickly", category: "adverb" },
      { word: "Tall", category: "adjective" }, { word: "Carefully", category: "adverb" },
      { word: "Happy", category: "adjective" }, { word: "Slowly", category: "adverb" },
      { word: "Delicious", category: "adjective" }, { word: "Loudly", category: "adverb" },
      { word: "Small", category: "adjective" }, { word: "Perfectly", category: "adverb" }
    ]
  },
  tests: [
    { q: "Which is an adverb?", opts: ["Beautiful", "Quick", "Carefully", "Tall"], answer: 2 },
    { q: "'She runs ___.' Choose the correct adverb.", opts: ["quick", "quickly", "quicker", "quickest"], answer: 1 },
    { q: "In 'very happy', 'very' is a:", opts: ["Adjective", "Adverb of degree", "Noun", "Verb"], answer: 1 },
    { q: "Which sentence uses modifiers correctly?", opts: ["She sings beautiful.", "She sings beautifully.", "She beautiful sings.", "Beautiful she sings."], answer: 1 },
    { q: "'Extremely' modifies:", opts: ["Nouns", "Adjectives or adverbs", "Articles", "Prepositions"], answer: 1 },
    { q: "'The ___ dog barked ___.'", opts: ["loud / angry", "loudly / angrily", "big / loudly", "loud / loudly"], answer: 2 },
    { q: "Adjectives describe:", opts: ["Verbs", "Nouns", "Adverbs", "Prepositions"], answer: 1 },
    { q: "'Absolutely amazing' — 'absolutely' is:", opts: ["Adjective", "Noun", "Adverb of degree", "Verb"], answer: 2 }
  ]
},
conjugation: {
  reading: {
    title: "Maria's Journey",
    text: `Maria <span class="highlight-word" title="Past Simple">grew up</span> in a small town in Mexico. When she <span class="highlight-word" title="Past Simple">was</span> 18, she <span class="highlight-word" title="Past Simple">decided</span> to study abroad. She <span class="highlight-word" title="Past Perfect">had never traveled</span> outside her country before.\n\nNow, Maria <span class="highlight-word" title="Present Simple">lives</span> in Canada. She <span class="highlight-word" title="Present Continuous">is studying</span> engineering at a university in Toronto. She <span class="highlight-word" title="Present Perfect">has made</span> many friends from different countries and <span class="highlight-word" title="Present Simple">enjoys</span> her classes.\n\nMaria <span class="highlight-word" title="Present Perfect">has been living</span> in Canada for two years. She <span class="highlight-word" title="Present Simple">misses</span> her family, but she <span class="highlight-word" title="Present Simple">talks</span> to them every weekend.\n\nNext year, she <span class="highlight-word" title="Future Simple">will start</span> her final year. She <span class="highlight-word" title="Future Continuous">will be working</span> on her thesis project. By the time she <span class="highlight-word" title="Future Perfect">graduates</span>, she <span class="highlight-word" title="Future Perfect">will have spent</span> four years in Canada. After that, she <span class="highlight-word" title="Future Simple">will return</span> to Mexico to help her community.`,
    questions: [
      { q: "What tense is 'is studying'?", opts: ["Present Simple", "Present Continuous", "Past Simple"], answer: 1 },
      { q: "'Had never traveled' is which tense?", opts: ["Past Simple", "Past Perfect", "Present Perfect"], answer: 1 },
      { q: "What will Maria do after graduating?", opts: ["Stay in Canada", "Return to Mexico", "Travel to Europe"], answer: 1 }
    ]
  },
  listening: [
    { text: "Yesterday I walked to school because the bus didn't come. I arrived late and my teacher was already teaching the class.", question: "What tense is mostly used?", opts: ["Present", "Past Simple", "Future"], answer: 1 },
    { text: "Right now I am sitting in my room. I am listening to music and I am thinking about my vacation. I have been studying all day.", question: "What is the speaker doing right now?", opts: ["Sleeping", "Sitting and listening to music", "Cooking"], answer: 1 },
    { text: "Next summer, I will travel to Spain. I will be visiting Barcelona and Madrid. By August, I will have visited five different cities.", question: "When will this happen?", opts: ["Last summer", "Right now", "Next summer"], answer: 2 }
  ],
  speaking: [
    "I worked very hard yesterday.",
    "She is reading a book right now.",
    "We have lived here for five years.",
    "They will travel to Europe next month.",
    "He was sleeping when I called him."
  ],
  writing: [
    { prompt: 'Past Simple: "She ___ (go) to school yesterday."', answer: "went" },
    { prompt: 'Present Continuous: "I ___ (study) English right now."', answer: "am studying" },
    { prompt: 'Future Simple: "We ___ (visit) our grandma tomorrow."', answer: "will visit" },
    { prompt: 'Present Perfect: "They ___ (live) here since 2020."', answer: "have lived" }
  ],
  game: {
    type: "tense_sort",
    sentences: [
      { text: "I worked yesterday.", tense: "past" },
      { text: "She is cooking now.", tense: "present" },
      { text: "We will travel tomorrow.", tense: "future" },
      { text: "He played soccer last week.", tense: "past" },
      { text: "They are studying English.", tense: "present" },
      { text: "I will call you later.", tense: "future" },
      { text: "She wrote a letter.", tense: "past" },
      { text: "He is sleeping.", tense: "present" },
      { text: "We will have dinner at 8.", tense: "future" }
    ]
  },
  tests: [
    { q: "I ___ to school every day. (habit)", opts: ["go", "went", "am going", "will go"], answer: 0 },
    { q: "She ___ right now.", opts: ["studies", "studied", "is studying", "will study"], answer: 2 },
    { q: "They ___ the movie yesterday.", opts: ["watch", "watched", "are watching", "have watched"], answer: 1 },
    { q: "We ___ here since 2019.", opts: ["live", "lived", "are living", "have lived"], answer: 3 },
    { q: "He ___ to Paris next week.", opts: ["travels", "traveled", "is traveling", "will travel"], answer: 3 },
    { q: "I ___ when you called me.", opts: ["sleep", "slept", "was sleeping", "am sleeping"], answer: 2 },
    { q: "By next year, she ___ her degree.", opts: ["finishes", "finished", "will finish", "will have finished"], answer: 3 },
    { q: "They ___ for 3 hours before the bus came.", opts: ["wait", "waited", "had waited", "will wait"], answer: 2 }
  ]
},
modals: {
  reading: {
    title: "The Detective's Notebook",
    text: `Detective Roberts looked at the empty house. The door was open. "Someone <span class="highlight-word" title="must = 100% seguro">must</span> have entered the house," she said. "The lock is broken."\n\nShe found a red scarf on the floor. "This <span class="highlight-word" title="might = posibilidad ~50%">might</span> belong to the intruder," she noted. "Or it <span class="highlight-word" title="could = posibilidad ~50%">could</span> be the owner's."\n\nThere was food on the table, still warm. "The person <span class="highlight-word" title="must = certeza alta">must</span> have left recently. The food is still hot."\n\nShe checked the windows. They were all locked from inside. "The intruder <span class="highlight-word" title="can't = imposible">can't</span> have entered through the windows. They <span class="highlight-word" title="must = debe">must</span> have used the front door."\n\n"It <span class="highlight-word" title="could = posibilidad">could</span> be someone who has a key," said her partner. "It <span class="highlight-word" title="might = quizás">might</span> be a family member."\n\n"You <span class="highlight-word" title="may = posibilidad">may</span> be right," Roberts agreed. "But it <span class="highlight-word" title="can't = imposible">can't</span> be the owner — she's on vacation in another country."`,
    questions: [
      { q: "Why does the detective say 'must have entered'?", opts: ["She's guessing", "She's almost 100% sure (broken lock)", "She's not sure"], answer: 1 },
      { q: "Why 'can't have entered through the windows'?", opts: ["They were open", "They were locked from inside", "There were no windows"], answer: 1 },
      { q: "'Might be a family member' means:", opts: ["It's definitely a family member", "It's impossible", "It's possible but not certain"], answer: 2 }
    ]
  },
  listening: [
    { text: "Look at those dark clouds in the sky! It must be going to rain soon. You should take an umbrella with you.", question: "'Must be going to rain' means the speaker is:", opts: ["Not sure at all", "Almost certain", "Guessing randomly"], answer: 1 },
    { text: "Where is Tom? He might be at the library, or he could be at the gym. I'm not sure. But he can't be at home because I just called and nobody answered.", question: "Where can't Tom be?", opts: ["Library", "Gym", "Home"], answer: 2 },
    { text: "She's been studying all night. She must be very tired. She might need some coffee.", question: "Why must she be tired?", opts: ["She slept a lot", "She studied all night", "She exercised"], answer: 1 }
  ],
  speaking: [
    "He must be at home. His car is here.",
    "She might be sick today.",
    "That can't be true! I don't believe it.",
    "They could be at the restaurant.",
    "It must be cold outside. Everyone is wearing coats."
  ],
  writing: [
    { prompt: 'Certainty 100%: "He ___ be tired. He worked 12 hours."', answer: "must" },
    { prompt: 'Possibility 50%: "She ___ be at the library."', answer: "might" },
    { prompt: 'Impossibility 0%: "He ___ be 20 years old. He looks like a child."', answer: "can't" },
    { prompt: 'Possibility: "They ___ be on vacation. I\'m not sure."', answer: "could" }
  ],
  game: {
    type: "detective",
    scenarios: [
      { situation: "The lights in the house are all on.", clue: "Someone is inside.", options: ["must", "might", "can't"], answer: 0 },
      { situation: "You hear a noise outside at night.", clue: "You live near a forest.", options: ["must be", "could be", "can't be"], answer: 1 },
      { situation: "Your friend didn't come to the party.", clue: "She said she was feeling sick this morning.", options: ["must be", "might be", "can't be"], answer: 0 },
      { situation: "A student got 100% on the test.", clue: "He never studied.", options: ["must have cheated", "might have guessed", "can't have studied"], answer: 0 },
      { situation: "There's a jacket on the chair.", clue: "Nobody is in the room.", options: ["must have left it", "can't have left it", "didn't leave it"], answer: 0 }
    ]
  },
  tests: [
    { q: "He's been driving for 10 hours. He ___ be exhausted.", opts: ["can't", "might", "must", "shouldn't"], answer: 2 },
    { q: "She ___ be at work. It's Sunday and her office is closed.", opts: ["must", "might", "can't", "could"], answer: 2 },
    { q: "I'm not sure where he is. He ___ be at the gym.", opts: ["must", "can't", "might", "will"], answer: 2 },
    { q: "Look! He's wearing a thick coat. It ___ be cold outside.", opts: ["can't", "must", "might not", "shouldn't"], answer: 1 },
    { q: "'Could' expresses about ___% certainty.", opts: ["100%", "0%", "50%", "75%"], answer: 2 },
    { q: "She ___ have left already. Her bag is still here.", opts: ["must", "can't", "might", "should"], answer: 1 },
    { q: "That ___ be Maria. She's in another country right now.", opts: ["must", "might", "can't", "could"], answer: 2 },
    { q: "He ___ be the thief. He has no alibi.", opts: ["can't", "must not", "could", "isn't"], answer: 2 }
  ]
}
};
