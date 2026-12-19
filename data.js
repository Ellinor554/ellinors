// === LÄRARKOD ===
// Ändra koden nedan till din egen. Dela bara med elever du vill ge tillgång.
var LARAREKOD = 'gemiggodis';

// === RESURSTYPER ===
var TYPER = {
  presentation: 'Presentation',
  arbetsblad:   'Arbetsblad',
  escaperoom:   'Escaperoom',
  loop:         'Loop',
  spel:         'Spel',
  verktyg:      'Verktyg',
  visualisering:'Visualisering'
};

// === ÄMNEN, KATEGORIER & RESURSER ===
//
// En resurs: { titel, typ, url, beskrivning, bild }
//   typ         — se TYPER ovan
//   url         — länk till resursen
//   beskrivning — kort text som syns på kortet
//   bild        — valfri, t.ex. 'bilder/namn.png'
//
// Resurser i eget repo → ange GitHub Pages-URL
// Nya resurser utan eget repo → lägg i resurser/namn/ och ange url: 'resurser/namn/'
//
var AMNEN = [
  { id:'matematik', namn:'Matematik', kategorier:[
    { id:'koordinatsystem', namn:'Koordinatsystem', resurser:[
      { titel:'Sänka skepp – Koordinatoperationen', typ:'spel',
        url:'https://ellinor554.github.io/koordinatoperationen/',
        beskrivning:'Öva koordinater i ett sjöslag-spel med algebra och koordinatoperationer.',
        bild:'bilder/koordinatoperationen.png' },
      { titel:'Koordinatträning', typ:'verktyg',
        url:'resurser/koordinatraning/',
        beskrivning:'Interaktiv övning i koordinatsystemet – sätta ut och läsa av punkter på olika nivåer.',
        bild:'bilder/koordinatraning.png' }
    ]},
    { id:'brak-och-procent', namn:'Bråk och procent', resurser:[
      { titel:'Bråkhoppet', typ:'spel',
        url:'https://ellinor554.github.io/brakhoppet/',
        beskrivning:'Plattformsspel där du övar bråk och procent.',
        bild:'bilder/brakhoppet.png' },
      { titel:'Förlänga och förkorta bråk', typ:'loop',
        url:'resurser/forlanga-forkorta-loop/',
        beskrivning:'Smartboardloop som visar hur man förlänger och förkortar bråk med visuella cirklar.',
        bild:'bilder/forlanga-forkorta-loop.png' },
      { titel:'Blandad form ↔ Bråkform', typ:'loop',
        url:'resurser/blandad-till-brakform/',
        beskrivning:'Smartboardloop som visar omvandling mellan blandad form och bråkform.',
        bild:'bilder/blandad-till-brakform.png' }
    ]},
    { id:'decimaltal', namn:'Decimaltal', resurser:[
      { titel:'Pling plong decimaltal', typ:'spel',
        url:'resurser/pling-plong-decimaltal/',
        beskrivning:'Öva decimaltal på ett roligt och interaktivt sätt.',
        bild:'bilder/pling-plong-decimaltal.png', skyddad:true }
    ]},
    { id:'geometri', namn:'Geometri', resurser:[
      { titel:'Vinklar', typ:'verktyg',
        url:'resurser/vinklar/',
        beskrivning:'Utforska och öva på vinklar interaktivt.',
        bild:'bilder/vinklar.png' }
    ]},
    { id:'algebra', namn:'Algebra', resurser:[
      { titel:'Förenkla algebraiska uttryck', typ:'loop',
        url:'resurser/forenkla-uttryck-loop/',
        beskrivning:'Smartboardloop som visar hur man förenklar uttryck genom att räkna ihop likadana termer.',
        bild:'bilder/forenkla-uttryck-loop.png' },
      { titel:'Prioriteringsregler – × och ÷ före + och −', typ:'loop',
        url:'resurser/prioriteringsregler-loop/',
        beskrivning:'Smartboardloop som visar hur multiplikation och division räknas före addition och subtraktion.',
        bild:'bilder/prioriteringsregler-loop.png' },
      { titel:'Prioriteringsregler – parenteser', typ:'loop',
        url:'resurser/prioriteringsregler-paren-loop/',
        beskrivning:'Smartboardloop som visar hur parenteser alltid räknas ut först, även med tvåstegsexempel.',
        bild:'bilder/prioriteringsregler-paren-loop.png' },
      { titel:'Tomtens låsta verkstad', typ:'escaperoom',
        url:'resurser/tomtens-verkstad/',
        beskrivning:'Jultemad matteescaperoom – hjälp tomten låsa upp verkstaden. Penna och papper behövs.',
        bild:'bilder/tomtens-verkstad.png', skyddad:true, delbar:true },
      { titel:'Skogszonen', typ:'escaperoom',
        url:'resurser/skogszonen/',
        beskrivning:'Matteescaperoom med algebra, räkneregler, talföljder och ekvationer – 10 zoner att låsa upp.',
        bild:'bilder/skogszonen.png', skyddad:true, delbar:true },
      { titel:'CapyQuest – Matematikens försvunna skatt', typ:'spel',
        url:'resurser/capyquest/',
        beskrivning:'Matteäventyr med capybaran – fem världar, 250 uppgifter och en gömd skatt att hitta.',
        bild:'bilder/capyquest.png' }
    ]},
    { id:'huvudrakning', namn:'Huvudräkning', resurser:[
      { titel:'Divisionstränaren', typ:'verktyg',
        url:'resurser/divisionstranen/',
        beskrivning:'Träna division på din nivå – välj svårighetsgrad och rita hur du tänker.',
        bild:'bilder/divisionstranen.png' }
    ]},
    { id:'traning', namn:'Träning & verktyg', resurser:[
      { titel:'Räknestjärnan', typ:'verktyg',
        url:'resurser/raknestjarnan/',
        beskrivning:'Träna huvudräkning på din egen nivå – addition, subtraktion och multiplikation.',
        bild:'bilder/raknestjarnan.png' },
      { titel:'Matematik – Träning & Övning', typ:'verktyg',
        url:'https://ellinor554.github.io/matematik/',
        beskrivning:'Interaktiva övningar i matematik.',
        bild:'bilder/matematik.png' },
      { titel:'Matematikutforskaren', typ:'verktyg',
        url:'https://matematikutforskaren.ellinors.com/',
        beskrivning:'Interaktiva matematikverktyg för elever.',
        bild:'bilder/matematikutforskaren.png' },
      { titel:'Mattequiz', typ:'spel',
        url:'resurser/mattequiz/',
        beskrivning:'Testa dina matematikkunskaper med ett snabbt quiz.',
        bild:'bilder/mattequiz.png', skyddad:true }
    ]}
  ]},
  { id:'svenska', namn:'Svenska', kategorier:[
    { id:'grammatik', namn:'Grammatik', resurser:[
      { titel:'Ordklasser', typ:'spel',
        url:'resurser/ordklasser/',
        beskrivning:'Öva på att identifiera och kategorisera ordklasser.',
        bild:'bilder/ordklasser.png' },
      { titel:'Pling Plong – Ordklasser', typ:'spel',
        url:'resurser/pling-plong-ordklasser/',
        beskrivning:'Lagspel där ni tävlar om att svara rätt på frågor om ordklasser.',
        bild:'bilder/pling-plong-ordklasser.png', skyddad:true },
      { titel:'Satslära', typ:'verktyg',
        url:'resurser/satslara/',
        beskrivning:'Interaktiv övning i satslära och meningsbyggnad.',
        bild:'bilder/satslara.png' }
    ]},
    { id:'jul', namn:'Jul & Advent', resurser:[
      { titel:'Snötrollet Kylvald', typ:'escaperoom',
        url:'resurser/radda-julen-ak4/',
        beskrivning:'Julescape room med 9 rum – hjälp tomten besegra snötrollet Kylvald. Ca 45 minuter.',
        bild:'bilder/radda-julen-ak4.png', skyddad:true, delbar:true },
      { titel:'Rädda julen!', typ:'escaperoom',
        url:'https://ellinor554.github.io/escaperoom/radda-julen/',
        beskrivning:'Jultemad escape room – hjälp tomten rädda julen!',
        bild:'bilder/radda-julen.png', skyddad:true, delbar:true },
      { titel:'Knorres frusna rike', typ:'escaperoom',
        url:'https://ellinor554.github.io/escaperoom/knorres-frusna-rike/',
        beskrivning:'Escape room med adventsstämning i Knorres frusna rike.',
        bild:'bilder/knorres-frusna-rike.png', skyddad:true, delbar:true }
    ]}
  ]},
  { id:'engelska', namn:'Engelska', kategorier:[
    { id:'ordforrad', namn:'Ordförråd', resurser:[
      { titel:'BuildAword', typ:'spel',
        url:'resurser/buildaword/',
        beskrivning:'Bygg ord och bygg upp ditt engelska ordförråd.',
        bild:'bilder/buildaword.png' },
      { titel:'PairUp!', typ:'spel',
        url:'resurser/pairup/',
        beskrivning:'Para ihop engelska ord med sina betydelser.',
        bild:'bilder/pairup.png' }
    ]},
    { id:'muntlig', namn:'Muntlig kommunikation', resurser:[
      { titel:'SpeakUp!', typ:'verktyg',
        url:'resurser/speakup/',
        beskrivning:'Övningar för muntlig kommunikation på engelska.',
        bild:'bilder/speakup.png' }
    ]},
    { id:'jul', namn:'Jul & Advent', resurser:[
      { titel:'Escape from the North Pole', typ:'escaperoom',
        url:'resurser/escape-from-the-north-pole/',
        beskrivning:'Christmas escape room in English – vocabulary, grammar and reading comprehension.',
        bild:'bilder/escape-from-the-north-pole.png', skyddad:true, delbar:true },
      { titel:'Jack Frost\'s Revenge', typ:'escaperoom', niva:'Svår',
        url:'resurser/jack-frosts-revenge/',
        beskrivning:'Svårare julescaperoom på engelska – idiom, läsförståelse och grammatik. 6 dörrar, nivå 2.',
        bild:'bilder/jack-frosts-revenge.png', skyddad:true, delbar:true }
    ]}
  ]},
  { id:'naturvetenskap', namn:'Naturvetenskap', kategorier:[
    { id:'biologi', namn:'Biologi', resurser:[
      { titel:'Evolution och livets utveckling', typ:'visualisering',
        url:'resurser/evolution/',
        beskrivning:'Pluggsida om evolution och livets utveckling från encelliga organismer.',
        bild:'bilder/evolution.png' }
    ]},
    { id:'kemi', namn:'Kemi', resurser:[
      { titel:'Fossila och förnybara bränslen', typ:'visualisering',
        url:'https://ellinor554.github.io/kemibranseln/',
        beskrivning:'Interaktiv genomgång av fossila och förnybara bränslen och deras miljöpåverkan.',
        bild:'bilder/kemibranseln.png' },
      { titel:'Begrepp: Bränslen', typ:'verktyg',
        url:'https://branslen-begrepp-70-71.netlify.app/',
        beskrivning:'Träna på begrepp kopplade till bränslen och energi.',
        bild:'bilder/branslen-begrepp.png' },
      { titel:'Kolets kretslopp', typ:'visualisering',
        url:'resurser/kolets-kretslopp/',
        beskrivning:'Interaktiv visualisering av kolets kretslopp i naturen.',
        bild:'bilder/kolets-kretslopp.png' },
      { titel:'Vattendroppen', typ:'visualisering',
        url:'resurser/vattendroppen/',
        beskrivning:'Följ en vattendroppes resa genom vattnets kretslopp.',
        bild:'bilder/vattendroppen.png' },
      { titel:'Vattnets kretslopp', typ:'visualisering',
        url:'resurser/vattnets-kretslopp/',
        beskrivning:'Interaktiv genomgång av vattnets kretslopp.',
        bild:'bilder/vattnets-kretslopp.png' }
    ]},
    { id:'fysik', namn:'Fysik', resurser:[
      { titel:'Ljudvisualisering', typ:'visualisering',
        url:'resurser/ljudvisualisering/',
        beskrivning:'Visualisera och utforska hur ljud fungerar.',
        bild:'bilder/ljudvisualisering.png' },
      { titel:'Optiklab', typ:'verktyg',
        url:'resurser/optiklab/',
        beskrivning:'Experimentera med ljus och optik i ett interaktivt lab.',
        bild:'bilder/optiklab.png' }
    ]}
  ]},
  { id:'teknik', namn:'Teknik', kategorier:[
    { id:'konstruktion', namn:'Konstruktion', resurser:[
      { titel:'Floorplanner', typ:'verktyg',
        url:'https://ellinor554.github.io/floorplanner',
        beskrivning:'Rita och planera rum och planlösningar interaktivt.',
        bild:'bilder/floorplanner.png' }
    ]},
    { id:'digital', namn:'Digital teknik', resurser:[
      { titel:'Säkerhet på nätet', typ:'presentation',
        url:'resurser/sakerhet-pa-natet/',
        beskrivning:'Presentation om hur man håller sig säker på internet.',
        bild:'bilder/sakerhet-pa-natet.png' }
    ]}
  ]}
];

// === FÖRSLAG FÖR DIG ===
// Resurser som visas direkt på startsidan.
// Ange amne-id, kategori-id och exakt titel som ovan.
//
var FORSLAG = [
  { amne:'matematik', kategori:'huvudrakning',    titel:'Divisionstränaren' },
  { amne:'matematik', kategori:'traning',         titel:'Matematikutforskaren' },
  { amne:'matematik', kategori:'koordinatsystem', titel:'Sänka skepp – Koordinatoperationen' },
  { amne:'matematik', kategori:'algebra',         titel:'CapyQuest – Matematikens försvunna skatt' }
];
