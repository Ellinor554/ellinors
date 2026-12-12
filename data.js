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
//   bild        — valfri, t.ex. 'bilder/brakhoppet.png'
//                 Ta en skärmdump i 16:10 och spara i mappen bilder/
//                 Utan bild visas ett automatiskt omslag med typ + titel.
//
// Resurser i eget repo → ange GitHub Pages-URL (https://ellinor554.github.io/repo/)
// Nya resurser utan eget repo → lägg filen i resurser/namn/ och ange url: 'resurser/namn/'
//
var AMNEN = [
  { id:'matematik', namn:'Matematik', kategorier:[
    { id:'koordinatsystem', namn:'Koordinatsystem', resurser:[
      { titel:'Sänka skepp – Koordinatoperationen', typ:'spel',
        url:'https://ellinor554.github.io/koordinatoperationen/',
        beskrivning:'Öva koordinater i ett sjöslag-spel med algebra och koordinatoperationer.',
        bild:'bilder/koordinatoperationen.png' }
    ]},
    { id:'brak-och-procent', namn:'Bråk och procent', resurser:[
      { titel:'Bråkhoppet – kapitel 2', typ:'spel',
        url:'https://ellinor554.github.io/brakhoppet/',
        beskrivning:'Plattformsspel där du övar bråk och procent.',
        bild:'bilder/brakhoppet.png' }
    ]},
    { id:'traning', namn:'Träning & verktyg', resurser:[
      { titel:'Matematik – Träning & Övning', typ:'verktyg',
        url:'https://ellinor554.github.io/matematik/',
        beskrivning:'Interaktiva övningar i matematik.',
        bild:'bilder/matematik.png' },
      { titel:'Matematikutforskaren', typ:'verktyg',
        url:'http://matematikutforskaren.ellinors.com/',
        beskrivning:'Interaktiva matematikverktyg för elever.',
        bild:'bilder/matematikutforskaren.png' }
    ]}
  ]},
  { id:'svenska', namn:'Svenska', kategorier:[
    { id:'jul', namn:'Jul & Advent', resurser:[
      { titel:'Rädda julen!', typ:'escaperoom',
        url:'https://ellinor554.github.io/escaperoom/radda-julen/',
        beskrivning:'Jultemad escape room – hjälp tomten rädda julen!',
        bild:'bilder/radda-julen.png' },
      { titel:'Knorres frusna rike', typ:'escaperoom',
        url:'https://ellinor554.github.io/escaperoom/knorres-frusna-rike/',
        beskrivning:'Escape room med adventsstämning i Knorres frusna rike.',
        bild:'bilder/knorres-frusna-rike.png' }
    ]}
  ]},
  { id:'engelska', namn:'Engelska', kategorier:[] },
  { id:'naturvetenskap', namn:'Naturvetenskap', kategorier:[
    { id:'biologi', namn:'Biologi', resurser:[] },
    { id:'kemi', namn:'Kemi', resurser:[
      { titel:'Fossila och förnybara bränslen', typ:'visualisering',
        url:'https://ellinor554.github.io/kemibranseln/',
        beskrivning:'Interaktiv genomgång av fossila och förnybara bränslen och deras miljöpåverkan.',
        bild:'bilder/kemibranseln.png' }
    ]},
    { id:'fysik', namn:'Fysik', resurser:[] }
  ]},
  { id:'teknik', namn:'Teknik', kategorier:[
    { id:'konstruktion', namn:'Konstruktion', resurser:[
      { titel:'Teknik – Flipbook', typ:'visualisering',
        url:'https://ellinor554.github.io/teknik_flipbook/',
        beskrivning:'Interaktiv flipbook om teknik och konstruktion.',
        bild:'bilder/teknik_flipbook.png' }
    ]}
  ]},
];

// === FÖRSLAG FÖR DIG ===
// Resurser som visas direkt på startsidan.
// Ange amne-id, kategori-id och exakt titel som ovan.
//
var FORSLAG = [
  { amne:'matematik', kategori:'koordinatsystem', titel:'Sänka skepp – Koordinatoperationen' },
  { amne:'matematik', kategori:'brak-och-procent', titel:'Bråkhoppet – kapitel 2' },
  { amne:'naturvetenskap', kategori:'kemi', titel:'Fossila och förnybara bränslen' }
];
