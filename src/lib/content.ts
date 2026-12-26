// All text on the site, in Swedish and English.
// Rules for this file: nothing invented (no prices, dates, reviews or numbers that
// are not on Lion Paw's own labels or in the founder's own brief), and no claims
// about what a product or a massage does for the body. The massage prices were set
// on 26 December 2026 and stand in PRICES below, in one place for both languages. Mind, Body and Spirit stay in English
// in both languages: they are the brand's three parts.

export type Lang = 'sv' | 'en'

export const PHONE_TEL = '+46735149824'
export const PHONE_DISPLAY = '073-514 98 24'
export const PHONE_DISPLAY_INTL = '+46 73 514 98 24'
export const INSTAGRAM_URL = 'https://www.instagram.com/lion_paw.se/'
export const INSTAGRAM_HANDLE = '@lion_paw.se'

/** Massage, in minutes and Swedish kronor, VAT included. The same price for every kind. */
export const PRICES = [
  { minutes: 30, kr: 550 },
  { minutes: 45, kr: 750 },
  { minutes: 60, kr: 950 },
  { minutes: 90, kr: 1350 },
] as const

const NBSP = '\u00a0'
const SHORTEST = PRICES[0]
const LONGEST = PRICES[PRICES.length - 1]

/** 1350 becomes "1 350" in Swedish and "1,350" in English. The space never breaks. */
export function amount(kr: number, lang: Lang): string {
  return String(kr).replace(/\B(?=(\d{3})+$)/g, lang === 'sv' ? NBSP : ',')
}

export type Chapter = 'mind' | 'body' | 'spirit'

export interface Item {
  name: string
  text: string
}

export interface Content {
  meta: {
    home: string
    mind: string
    massage: string
    massageDescription: string
    spirit: string
    founder: string
    description: string
  }
  nav: {
    mind: string
    massage: string
    founder: string
    other: string
    otherLabel: string
    home: string
    menu: string
    close: string
    start: string
    skip: string
  }
  /** The first page, where the visitor chooses between the two sites. */
  choose: {
    title: string
    description: string
    go: string
    pause: string
    play: string
    roots: { lead: string; list: string[] }
    zen: { lead: string; list: string[] }
  }
  home: {
    lead: string
    courseLink: string
    /** The two buttons on the first screen. */
    seeCourse: string
    seeMassage: string
    chapters: Record<Chapter, string>
    massage: string
    founder: { heading: string; text: string; link: string }
  }
  /** What each photograph and film shows, for visitors who cannot see it. */
  pics: {
    beach: string
    beachClose: string
    moon: string
    stream: string
    paw: string
    depth: string
    teaching: string
    writing: string
    certificate: string
    certificate2: string
    deck: string
  }
  film: { pause: string; play: string }
  course: {
    heading: string
    text: string
    facts: string[]
    action: string
  }
  massage: {
    title: string
    tagline: string
    lead: string
    book: string
    /** From the lightest to the deepest: the sand above them follows the same order. */
    kinds: { heading: string; lead: string; items: [Item, Item, Item, Item] }
    prices: { heading: string; lead: string; minutes: (n: number) => string; currency: string }
    visit: { heading: string; steps: Item[] }
  }
  mind: {
    lead: string
    offer: { heading: string; items: string[]; note: string }
    sit: {
      heading: string
      text: string
      start: string
      stop: string
      again: string
      breatheIn: string
      breatheOut: string
      done: string
      left: (s: number) => string
    }
    training: { heading: string; text: string; items: string[] }
  }
  spirit: {
    lead: string
    themes: { heading: string; items: Item[] }
    texts: { heading: string; text: string; action: string }
  }
  founder: {
    title: string
    lead: string
    story: { heading: string; paragraphs: string[] }
    roots: { heading: string; items: Item[] }
    photos: { heading: string; captions: [string, string, string] }
  }
  contact: { heading: string; call: string; instagram: string; logoAlt: string }
  footer: { place: string; credits: string; rights: string }
}

const sv: Content = {
  meta: {
    home: 'Zen & Mindfulness: meditation och massage i Lysekil | Lion Paw',
    mind: 'Mind: meditation och mindfulness | Lion Paw',
    massage: `Massage i Lysekil, från ${SHORTEST.kr} kr | Lion Paw`,
    massageDescription: `Massage med Jonas Risp i Lysekil: skönhetsmassage, avslappnande, klassisk och djupgående. ${SHORTEST.minutes} till ${LONGEST.minutes} minuter, från ${SHORTEST.kr} kr.`,
    spirit: 'Spirit: zen, rastafari och växtkunskap | Lion Paw',
    founder: 'Jonas Risp, grundare | Lion Paw',
    description:
      'Lion Paw i Lysekil: massage, kurser i meditation och mindfulness och texter om ett medvetet liv. Med Jonas Risp.',
  },
  nav: {
    mind: 'Meditation',
    massage: 'Massage',
    founder: 'Jonas',
    other: 'English',
    otherLabel: 'Switch to English',
    home: 'Lion Paw, till Zen & Mindfulness',
    menu: 'Meny',
    close: 'Stäng',
    start: 'Till valsidan',
    skip: 'Hoppa till innehållet',
  },
  choose: {
    title: 'Lion Paw i Lysekil: Roots & Herbs och Zen & Mindfulness',
    description:
      'Lion Paw i Lysekil har två delar. Roots & Herbs: roots tonics, örter och sjömossa. Zen & Mindfulness: meditation, massage och texter om ett medvetet liv.',
    go: 'Gå in',
    pause: 'Pausa filmerna',
    play: 'Spela filmerna',
    roots: {
      lead: 'Roots tonics, örter och sjömossa. Gjorda i Lysekil med örtkunskap från Jamaica.',
      list: ['Produkter', 'Ingredienser', 'Vår story'],
    },
    zen: {
      lead: 'Meditation, massage och texter om ett medvetet liv. Med Jonas Risp i Lysekil.',
      list: ['Meditation', 'Massage', 'Spirit', 'Jonas'],
    },
  },
  home: {
    lead: 'Meditation, massage och texter om ett medvetet liv. Med Jonas Risp i Lysekil.',
    courseLink: 'Se kursen i meditation',
    seeCourse: 'Se kursen',
    seeMassage: 'Se massagen',
    chapters: {
      mind: 'Meditation, zenyoga och en kurs på åtta veckor',
      body: 'Massage, från mjuk tass till djupa tag',
      spirit: 'Zen, rastafari och växtkunskap',
    },
    massage: `Massage i ${SHORTEST.minutes} till ${LONGEST.minutes} minuter, från ${SHORTEST.kr}${NBSP}kr. Du väljer hur djupt.`,
    founder: {
      heading: 'Jonas Risp',
      text: 'Jonas brygger roots tonics, lär ut meditation och ger massage i Lysekil. Han har följt två spår: Jamaicas örttradition och zen.',
      link: 'Läs om Jonas',
    },
  },
  pics: {
    beach: 'Jonas sitter i meditation på en strand och ser ut över havet',
    beachClose: 'Jonas sitter med korslagda ben i sanden, vänd mot vågorna',
    moon: 'Jonas sitter vid havet, med månen på den ljusa himlen',
    stream: 'En bäck som rinner över mörka stenar, med gröna blad i kanten',
    paw: 'Ett avtryck av en lejontass i krattad sand',
    depth: 'Krattad sand, med grunda spår till vänster som blir djupare åt höger',
    teaching: 'Jonas leder ett pass, deltagarna står på ett ben med armarna ut',
    writing: 'Jonas sitter på en röd kudde på trägolvet och skriver i ett block',
    certificate: 'Jonas tar emot sitt intyg efter lärarutbildningen',
    certificate2: 'Jonas skakar hand och tar emot sitt intyg i ett gult rum med träbjälkar',
    deck: 'Två män i svarta träningskläder på ett trädäck, Jonas till vänster',
  },
  film: { pause: 'Pausa filmen', play: 'Spela filmen' },
  course: {
    heading: 'Åtta veckor meditation',
    text: 'Kursen heter Meditation & Mindfulness for Health and Wellbeing och kommer från Zenways, där Jonas utbildade sig till lärare. Den går över åtta veckor och är Lion Paws första kurs.',
    facts: ['Åtta veckor', 'Program från Zenways', 'Lärare: Jonas Risp'],
    action: 'Ring och anmäl intresse',
  },
  massage: {
    title: 'Massage',
    tagline: 'Från mjuk tass till djupa tag',
    lead: `${SHORTEST.minutes} till ${LONGEST.minutes} minuter, från${NBSP}${SHORTEST.kr}${NBSP}kr. Med Jonas i Lysekil.`,
    book: 'Ring och boka',
    kinds: {
      heading: 'Välj hur djupt',
      lead: 'Fyra sorters massage. Säg till när som helst om du vill ha det lättare eller hårdare.',
      items: [
        { name: 'Skönhetsmassage', text: 'Ansikte, hals och hårbotten. Lätta, långsamma drag.' },
        { name: 'Avslappnande', text: 'Hela kroppen i lugnt tempo, med mjukt tryck.' },
        { name: 'Klassisk', text: 'Strykningar och knådning. Rygg, nacke och axlar, eller hela kroppen.' },
        { name: 'Djupgående', text: 'Långsamt och med tyngd, för dig som vill känna trycket.' },
      ],
    },
    prices: {
      heading: 'Du betalar för tiden',
      lead: 'Samma pris vilken massage du än väljer.',
      minutes: (n) => `${n}${NBSP}min`,
      currency: 'kr',
    },
    visit: {
      heading: 'Först en minut stilla',
      steps: [
        { name: 'Landa', text: 'Du och Jonas sitter ner och andas i en minut, som i meditationen.' },
        { name: 'Massagen', text: 'Du väljer sort och tid. Jonas börjar lätt och går djupare när du är redo.' },
        { name: 'Ligg kvar', text: 'Du får en stund för dig själv innan du reser dig.' },
      ],
    },
  },
  mind: {
    lead: 'Meditation, mindfulness och rörelse i stillhet. Kurser, grupper och enskilda pass med Jonas.',
    offer: {
      heading: 'Kurser och pass',
      items: [
        'Åtta veckors kurs',
        'Enskilda pass',
        'Meditation i grupp',
        'Workshops i mindfulness',
        'Zenyoga',
        'Qigong och tai chi',
      ],
      note: 'Ring Jonas om tider, plats och pris.',
    },
    sit: {
      heading: 'Prova en minut',
      text: 'Sätt dig bekvämt och tryck på Börja. Följ ringen och andningen i en minut.',
      start: 'Börja',
      stop: 'Avbryt',
      again: 'En minut till',
      breatheIn: 'Andas in',
      breatheOut: 'Andas ut',
      done: 'En minut. Så enkelt är det att börja.',
      left: (s) => (s === 1 ? '1 sekund kvar' : `${s} sekunder kvar`),
    },
    training: {
      heading: 'Jonas utbildning',
      text: 'Jonas har utbildat sig hos Zenways, med Daizan Skinner Roshi som lärare.',
      items: [
        'Lärarutbildning i meditation och mindfulness, Zenways',
        'Lärare för åttaveckorskursen Meditation & Mindfulness for Health and Wellbeing',
        'Zenyoga',
        'Sensing Yoga och Sensing Hatha',
        'Qigong',
        'Tai chi',
      ],
    },
  },
  spirit: {
    lead: 'Texter om zen, rastafari, växtkunskap och att leva medvetet.',
    themes: {
      heading: 'Teman',
      items: [
        { name: 'Zen', text: 'Filosofin bakom att sitta still.' },
        { name: 'Rastafari', text: 'Kulturen och historien som Lion Paws rötter kommer ur.' },
        { name: 'Att leva medvetet', text: 'Val i vardagen, stora och små.' },
        { name: 'Traditionell växtkunskap', text: 'Det människor har vetat om rötter, bark och örter i generationer.' },
        { name: 'Personlig utveckling', text: 'Övning, tålamod och vana.' },
        { name: 'Natur och andlighet', text: 'Havet, skogen och stillheten.' },
      ],
    },
    texts: {
      heading: 'Texterna',
      text: 'Just nu skriver Jonas på Instagram. Längre texter kommer hit.',
      action: 'Följ Lion Paw på Instagram',
    },
  },
  founder: {
    title: 'Jonas Risp',
    lead: 'Grundare av Lion Paw. Brygger roots tonics, lär ut meditation och ger massage i Lysekil.',
    story: {
      heading: 'Två traditioner',
      paragraphs: [
        'Jonas väg går genom Jamaicas örttradition och rastafarikulturen, genom traditionell örtkunskap och västerländsk och kinesisk örtlära, och genom zen.',
        'Meditation har han övat hos Zenways, med Daizan Skinner Roshi som lärare. Där utbildade han sig också till lärare i meditation och mindfulness. Till det kommer zenyoga, qigong och tai chi.',
      ],
    },
    roots: {
      heading: 'Det Lion Paw bygger på',
      items: [
        { name: 'Jamaica', text: 'Örttraditionen och rastafarikulturen.' },
        { name: 'Örtkunskap', text: 'Traditionell kunskap, västerländsk och kinesisk örtlära.' },
        { name: 'Zen', text: 'Filosofi och meditation, hos Zenways och Daizan Skinner Roshi.' },
        { name: 'Rörelse', text: 'Zenyoga, qigong och tai chi.' },
      ],
    },
    photos: {
      heading: 'Från utbildningen',
      captions: [
        'Intyget efter lärarutbildningen.',
        'Ett pass i balans.',
        'Ute på trädäcket.',
      ],
    },
  },
  contact: {
    heading: 'Ring Jonas',
    call: 'Ring och boka',
    instagram: 'Skriv på Instagram',
    logoAlt: 'Lion Paws logga: ett lejonhuvud och en tass bland gröna blad',
  },
  footer: {
    place: 'Lysekil',
    credits: 'Foto och film: Lion Paw.',
    rights: 'Lion Paw Roots & Herbs',
  },
}

const en: Content = {
  meta: {
    home: 'Zen & Mindfulness: meditation and massage in Lysekil | Lion Paw',
    mind: 'Mind: meditation and mindfulness | Lion Paw',
    massage: `Massage in Lysekil, from ${SHORTEST.kr} SEK | Lion Paw`,
    massageDescription: `Massage with Jonas Risp in Lysekil, Sweden: beauty massage, relaxing, classic and deep. ${SHORTEST.minutes} to ${LONGEST.minutes} minutes, from ${SHORTEST.kr} SEK.`,
    spirit: 'Spirit: Zen, Rastafari and plant knowledge | Lion Paw',
    founder: 'Jonas Risp, founder | Lion Paw',
    description:
      'Lion Paw in Lysekil, Sweden: massage, courses in meditation and mindfulness and writing on conscious living. With Jonas Risp.',
  },
  nav: {
    mind: 'Meditation',
    massage: 'Massage',
    founder: 'Jonas',
    other: 'Svenska',
    otherLabel: 'Byt till svenska',
    home: 'Lion Paw, to Zen & Mindfulness',
    menu: 'Menu',
    close: 'Close',
    start: 'To the first page',
    skip: 'Skip to content',
  },
  choose: {
    title: 'Lion Paw in Lysekil: Roots & Herbs and Zen & Mindfulness',
    description:
      'Lion Paw in Lysekil, Sweden, has two parts. Roots & Herbs: roots tonics, herbs and sea moss. Zen & Mindfulness: meditation, massage and writing on conscious living.',
    go: 'Enter',
    pause: 'Pause the films',
    play: 'Play the films',
    roots: {
      lead: 'Roots tonics, herbs and sea moss. Made in Lysekil, Sweden, with herbal knowledge from Jamaica.',
      list: ['Products', 'Ingredients', 'Our story'],
    },
    zen: {
      lead: 'Meditation, massage and writing on conscious living. With Jonas Risp in Lysekil, Sweden.',
      list: ['Meditation', 'Massage', 'Spirit', 'Jonas'],
    },
  },
  home: {
    lead: 'Meditation, massage and writing on conscious living. With Jonas Risp in Lysekil, Sweden.',
    courseLink: 'See the meditation course',
    seeCourse: 'See course',
    seeMassage: 'See massage',
    chapters: {
      mind: 'Meditation, Zen yoga and an eight-week course',
      body: 'Massage, from a soft paw to a deep press',
      spirit: 'Zen, Rastafari and plant knowledge',
    },
    massage: `Massage for ${SHORTEST.minutes} to ${LONGEST.minutes} minutes, from ${SHORTEST.kr}${NBSP}SEK. You choose how deep.`,
    founder: {
      heading: 'Jonas Risp',
      text: 'Jonas brews roots tonics, teaches meditation and gives massage in Lysekil. He has followed two paths: the herbal tradition of Jamaica, and Zen.',
      link: 'Read about Jonas',
    },
  },
  pics: {
    beach: 'Jonas sitting in meditation on a beach, looking out over the sea',
    beachClose: 'Jonas sitting cross-legged in the sand, facing the waves',
    moon: 'Jonas sitting by the sea, with the moon in the pale sky',
    stream: 'A stream running over dark rocks, with green leaves at the edge',
    paw: 'The print of a lion’s paw in raked sand',
    depth: 'Raked sand, with shallow lines on the left that grow deeper towards the right',
    teaching: 'Jonas leading a class, the students standing on one leg with their arms out',
    writing: 'Jonas sitting on a red cushion on the wooden floor, writing in a notebook',
    certificate: 'Jonas receiving his certificate after the teacher training',
    certificate2: 'Jonas shaking hands and receiving his certificate in a yellow room with wooden beams',
    deck: 'Two men in black training clothes on a wooden deck, Jonas on the left',
  },
  film: { pause: 'Pause the film', play: 'Play the film' },
  course: {
    heading: 'Eight weeks of meditation',
    text: 'The course is called Meditation & Mindfulness for Health and Wellbeing and comes from Zenways, where Jonas trained as a teacher. It runs for eight weeks and is the first course at Lion Paw.',
    facts: ['Eight weeks', 'Programme from Zenways', 'Teacher: Jonas Risp'],
    action: 'Call to register your interest',
  },
  massage: {
    title: 'Massage',
    tagline: 'From a soft paw to a deep press',
    lead: `${SHORTEST.minutes} to ${LONGEST.minutes} minutes, from${NBSP}${SHORTEST.kr}${NBSP}SEK. With Jonas in Lysekil, Sweden.`,
    book: 'Call to book',
    kinds: {
      heading: 'Choose how deep',
      lead: 'Four kinds of massage. Say so at any time if you want it lighter or firmer.',
      items: [
        { name: 'Beauty massage', text: 'Face, neck and scalp. Light, slow strokes.' },
        { name: 'Relaxing', text: 'The whole body at a calm pace, with soft pressure.' },
        { name: 'Classic', text: 'Long strokes and kneading. Back, neck and shoulders, or the whole body.' },
        { name: 'Deep', text: 'Slow and with weight, for those who want to feel the pressure.' },
      ],
    },
    prices: {
      heading: 'You pay for the time',
      lead: 'The same price whichever massage you choose.',
      minutes: (n) => `${n}${NBSP}min`,
      currency: 'SEK',
    },
    visit: {
      heading: 'First, one quiet minute',
      steps: [
        { name: 'Arrive', text: 'You and Jonas sit down and breathe for one minute, as in the meditation.' },
        { name: 'The massage', text: 'You choose the kind and the time. Jonas starts lightly and goes deeper when you are ready.' },
        { name: 'Stay a while', text: 'You get a moment to yourself before you get up.' },
      ],
    },
  },
  mind: {
    lead: 'Meditation, mindfulness and movement in stillness. Courses, groups and individual sessions with Jonas.',
    offer: {
      heading: 'Courses and sessions',
      items: [
        'Eight-week course',
        'Individual sessions',
        'Group meditation',
        'Mindfulness workshops',
        'Zen yoga',
        'Qigong and tai chi',
      ],
      note: 'Call Jonas about times, place and price.',
    },
    sit: {
      heading: 'Try one minute',
      text: 'Sit comfortably and press Begin. Follow the ring and your breath for one minute.',
      start: 'Begin',
      stop: 'Stop',
      again: 'One more minute',
      breatheIn: 'Breathe in',
      breatheOut: 'Breathe out',
      done: 'One minute. That is how simple it is to begin.',
      left: (s) => (s === 1 ? '1 second left' : `${s} seconds left`),
    },
    training: {
      heading: 'Jonas’s training',
      text: 'Jonas has trained with Zenways under Daizan Skinner Roshi.',
      items: [
        'Meditation & Mindfulness Teacher Training, Zenways',
        'Teacher of the eight-week course Meditation & Mindfulness for Health and Wellbeing',
        'Zen yoga',
        'Sensing Yoga and Sensing Hatha',
        'Qigong',
        'Tai chi',
      ],
    },
  },
  spirit: {
    lead: 'Writing on Zen, Rastafari, plant knowledge and living consciously.',
    themes: {
      heading: 'Themes',
      items: [
        { name: 'Zen', text: 'The philosophy behind sitting still.' },
        { name: 'Rastafari', text: 'The culture and history that Lion Paw’s roots grow from.' },
        { name: 'Conscious living', text: 'Everyday choices, large and small.' },
        { name: 'Traditional plant knowledge', text: 'What people have known about roots, bark and herbs for generations.' },
        { name: 'Personal development', text: 'Practice, patience and habit.' },
        { name: 'Nature and spirituality', text: 'The sea, the forest and the stillness.' },
      ],
    },
    texts: {
      heading: 'The writing',
      text: 'For now, Jonas writes on Instagram. Longer pieces will come here.',
      action: 'Follow Lion Paw on Instagram',
    },
  },
  founder: {
    title: 'Jonas Risp',
    lead: 'Founder of Lion Paw. Brews roots tonics, teaches meditation and gives massage in Lysekil.',
    story: {
      heading: 'Two traditions',
      paragraphs: [
        'Jonas’s path runs through the herbal tradition and Rastafari culture of Jamaica, through traditional plant knowledge and Western and Chinese herbalism, and through Zen.',
        'He has trained in meditation with Zenways under Daizan Skinner Roshi. That is also where he trained as a teacher of meditation and mindfulness. Add to that Zen yoga, qigong and tai chi.',
      ],
    },
    roots: {
      heading: 'What Lion Paw is built on',
      items: [
        { name: 'Jamaica', text: 'The herbal tradition and Rastafari culture.' },
        { name: 'Herbal knowledge', text: 'Traditional knowledge, Western and Chinese herbalism.' },
        { name: 'Zen', text: 'Philosophy and meditation, with Zenways and Daizan Skinner Roshi.' },
        { name: 'Movement', text: 'Zen yoga, qigong and tai chi.' },
      ],
    },
    photos: {
      heading: 'From the training',
      captions: [
        'The certificate after the teacher training.',
        'A session on balance.',
        'Out on the deck.',
      ],
    },
  },
  contact: {
    heading: 'Call Jonas',
    call: 'Call to book',
    instagram: 'Write on Instagram',
    logoAlt: 'The Lion Paw logo: a lion’s head and a paw among green leaves',
  },
  footer: {
    place: 'Lysekil, Sweden',
    credits: 'Photos and film: Lion Paw.',
    rights: 'Lion Paw Roots & Herbs',
  },
}

const content: Record<Lang, Content> = { sv, en }

export function getContent(lang: Lang): Content {
  return content[lang]
}
