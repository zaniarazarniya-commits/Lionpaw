// All text on the site, in Swedish and English.
// Rules for this file: nothing invented (no prices, dates, reviews or numbers that
// are not on Lion Paw's own labels or in the founder's own brief), and no claims
// about what a product does for the body. Mind, Body and Spirit stay in English
// in both languages: they are the brand's three parts.

export type Lang = 'sv' | 'en'

export const PHONE_TEL = '+46735149824'
export const PHONE_DISPLAY = '073-514 98 24'
export const PHONE_DISPLAY_INTL = '+46 73 514 98 24'
export const INSTAGRAM_URL = 'https://www.instagram.com/lion_paw.se/'
export const INSTAGRAM_HANDLE = '@lion_paw.se'

export type Chapter = 'mind' | 'body' | 'spirit'

export interface Item {
  name: string
  text: string
}

export interface ProductGroup {
  title: string
  items: Item[]
}

export interface Content {
  meta: {
    home: string
    mind: string
    spirit: string
    founder: string
    description: string
  }
  nav: {
    founder: string
    other: string
    otherLabel: string
    home: string
    menu: string
    start: string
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
    tiles: Record<Chapter, string>
    intro: { heading: string; statement: string; text: string }
    founder: { heading: string; text: string; link: string }
  }
  /** What each photograph and film shows, for visitors who cannot see it. */
  pics: {
    beach: string
    beachClose: string
    moon: string
    stream: string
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
  contact: { heading: string; text: string; call: string; instagram: string; logoAlt: string }
  footer: { tagline: string; place: string; credits: string; rights: string }
}

const sv: Content = {
  meta: {
    home: 'Zen & Mindfulness: meditation och kurser i Lysekil | Lion Paw',
    mind: 'Mind: meditation och mindfulness | Lion Paw',
    spirit: 'Spirit: zen, rastafari och växtkunskap | Lion Paw',
    founder: 'Jonas Risp, grundare | Lion Paw',
    description:
      'Lion Paw i Lysekil: kurser i meditation och mindfulness, roots tonics bryggda på örter, sjömossa och texter om ett medvetet liv.',
  },
  nav: {
    founder: 'Jonas',
    other: 'English',
    otherLabel: 'Switch to English',
    home: 'Lion Paw, till Zen & Mindfulness',
    menu: 'Meny',
    start: 'Till valsidan',
  },
  choose: {
    title: 'Lion Paw i Lysekil: Roots & Herbs och Zen & Mindfulness',
    description:
      'Lion Paw i Lysekil har två delar. Roots & Herbs: roots tonics, örter och sjömossa. Zen & Mindfulness: meditation, kurser och texter om ett medvetet liv.',
    go: 'Gå in',
    pause: 'Pausa filmerna',
    play: 'Spela filmerna',
    roots: {
      lead: 'Roots tonics, örter och sjömossa. Gjorda i Lysekil med örtkunskap från Jamaica.',
      list: ['Produkter', 'Ingredienser', 'Vår story'],
    },
    zen: {
      lead: 'Meditation, kurser och texter om ett medvetet liv. Med Jonas Risp i Lysekil.',
      list: ['Kurser och pass', 'Mind', 'Spirit', 'Jonas'],
    },
  },
  home: {
    lead: 'Lion Paw i Lysekil: meditation, roots tonics och texter om ett medvetet liv.',
    courseLink: 'Se kursen i meditation',
    tiles: {
      mind: 'Meditation, mindfulness och zenyoga',
      body: 'Roots tonics, örter och sjömossa',
      spirit: 'Zen, rastafari och växtkunskap',
    },
    intro: {
      heading: 'Rötter, natur och ett medvetet liv',
      statement:
        'Lion Paw började med roots tonics, långsamt bryggda på örter. I dag är det tre delar: meditation för sinnet, örtdrycker för kroppen och tankar om hur man vill leva.',
      text: 'Bryggtraditionen kommer från Jamaica, där roots tonics görs på rötter, bark och örter. Stillheten kommer från zen. Allt görs i liten skala i Lysekil på västkusten.',
    },
    founder: {
      heading: 'Jonas bakom Lion Paw',
      text: 'Jonas Risp har följt två spår: Jamaicas örttradition och rastafarikultur, och zen. Han har utbildat sig till lärare i meditation och mindfulness hos Zenways, med Daizan Skinner Roshi som lärare.',
      link: 'Läs om Jonas',
    },
  },
  pics: {
    beach: 'Jonas sitter i meditation på en strand och ser ut över havet',
    beachClose: 'Jonas sitter med korslagda ben i sanden, vänd mot vågorna',
    moon: 'Jonas sitter vid havet, med månen på den ljusa himlen',
    stream: 'En bäck som rinner över mörka stenar, med gröna blad i kanten',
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
    lead: 'Grundare av Lion Paw. Brygger roots tonics och lär ut meditation i Lysekil.',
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
    heading: 'Beställ eller fråga',
    text: 'Ring Jonas om produkter och kurser. Du kan också skriva till Lion Paw på Instagram.',
    call: `Ring ${PHONE_DISPLAY}`,
    instagram: 'Skriv på Instagram',
    logoAlt: 'Lion Paws logga: ett lejonhuvud och en tass bland gröna blad',
  },
  footer: {
    tagline: 'Roots & Herbs',
    place: 'Lysekil, Sverige',
    credits: 'Foto och film: Lion Paw.',
    rights: 'Lion Paw Roots & Herbs',
  },
}

const en: Content = {
  meta: {
    home: 'Zen & Mindfulness: meditation and courses in Lysekil | Lion Paw',
    mind: 'Mind: meditation and mindfulness | Lion Paw',
    spirit: 'Spirit: Zen, Rastafari and plant knowledge | Lion Paw',
    founder: 'Jonas Risp, founder | Lion Paw',
    description:
      'Lion Paw in Lysekil, Sweden: courses in meditation and mindfulness, roots tonics brewed with herbs, sea moss and writing on conscious living.',
  },
  nav: {
    founder: 'Jonas',
    other: 'Svenska',
    otherLabel: 'Byt till svenska',
    home: 'Lion Paw, to Zen & Mindfulness',
    menu: 'Menu',
    start: 'To the first page',
  },
  choose: {
    title: 'Lion Paw in Lysekil: Roots & Herbs and Zen & Mindfulness',
    description:
      'Lion Paw in Lysekil, Sweden, has two parts. Roots & Herbs: roots tonics, herbs and sea moss. Zen & Mindfulness: meditation, courses and writing on conscious living.',
    go: 'Enter',
    pause: 'Pause the films',
    play: 'Play the films',
    roots: {
      lead: 'Roots tonics, herbs and sea moss. Made in Lysekil, Sweden, with herbal knowledge from Jamaica.',
      list: ['Products', 'Ingredients', 'Our story'],
    },
    zen: {
      lead: 'Meditation, courses and writing on conscious living. With Jonas Risp in Lysekil, Sweden.',
      list: ['Courses and sessions', 'Mind', 'Spirit', 'Jonas'],
    },
  },
  home: {
    lead: 'Lion Paw in Lysekil, Sweden: meditation, roots tonics and writing on conscious living.',
    courseLink: 'See the meditation course',
    tiles: {
      mind: 'Meditation, mindfulness and Zen yoga',
      body: 'Roots tonics, herbs and sea moss',
      spirit: 'Zen, Rastafari and plant knowledge',
    },
    intro: {
      heading: 'Roots. Nature. Conscious living.',
      statement:
        'Lion Paw began with roots tonics, slowly brewed with herbs. Today it has three parts: meditation for the mind, herbal drinks for the body and thoughts on how to live.',
      text: 'The brewing tradition comes from Jamaica, where roots tonics are made from roots, bark and herbs. The stillness comes from Zen. Everything is made on a small scale in Lysekil on the Swedish west coast.',
    },
    founder: {
      heading: 'Jonas behind Lion Paw',
      text: 'Jonas Risp has followed two paths: the herbal tradition and Rastafari culture of Jamaica, and Zen. He trained as a meditation and mindfulness teacher with Zenways, under Daizan Skinner Roshi.',
      link: 'Read about Jonas',
    },
  },
  pics: {
    beach: 'Jonas sitting in meditation on a beach, looking out over the sea',
    beachClose: 'Jonas sitting cross-legged in the sand, facing the waves',
    moon: 'Jonas sitting by the sea, with the moon in the pale sky',
    stream: 'A stream running over dark rocks, with green leaves at the edge',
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
    lead: 'Founder of Lion Paw. Brews roots tonics and teaches meditation in Lysekil.',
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
    heading: 'Order or ask',
    text: 'Call Jonas about products and courses. You can also write to Lion Paw on Instagram.',
    call: `Call ${PHONE_DISPLAY_INTL}`,
    instagram: 'Write on Instagram',
    logoAlt: 'The Lion Paw logo: a lion’s head and a paw among green leaves',
  },
  footer: {
    tagline: 'Roots & Herbs',
    place: 'Lysekil, Sweden',
    credits: 'Photos and film: Lion Paw.',
    rights: 'Lion Paw Roots & Herbs',
  },
}

const content: Record<Lang, Content> = { sv, en }

export function getContent(lang: Lang): Content {
  return content[lang]
}
