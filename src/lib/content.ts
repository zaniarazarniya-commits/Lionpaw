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
    body: string
    spirit: string
    founder: string
    description: string
  }
  nav: {
    founder: string
    order: string
    other: string
    otherLabel: string
    home: string
    menu: string
  }
  order: { heading: string; body: string; hint: string; close: string }
  home: {
    lead: string
    courseLink: string
    tiles: Record<Chapter, string>
    intro: { heading: string; statement: string; text: string; filmAlt: string }
    parts: {
      heading: string
      rows: Record<Chapter, { text: string; points: string[]; link: string; alt: string }>
    }
    range: { heading: string; text: string; link: string }
    founder: { heading: string; text: string; link: string; alt: string }
  }
  course: {
    heading: string
    text: string
    facts: string[]
    action: string
    alt: string
  }
  mind: {
    lead: string
    heroAlt: string
    offer: { heading: string; items: Item[] }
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
    training: { heading: string; text: string; items: string[]; alt: string }
  }
  body: {
    lead: string
    heroAlt: string
    products: { heading: string; text: string; groups: ProductGroup[] }
    labels: { heading: string; text: string; alts: [string, string, string] }
    order: { heading: string; text: string }
    note: string
    training: { heading: string; text: string; items: string[] }
  }
  spirit: {
    lead: string
    heroAlt: string
    themes: { heading: string; items: Item[] }
    texts: { heading: string; text: string; action: string; alt: string }
  }
  founder: {
    title: string
    lead: string
    heroAlt: string
    story: { heading: string; paragraphs: string[] }
    roots: { heading: string; items: Item[] }
    photos: { heading: string; captions: [string, string, string] }
  }
  contact: { heading: string; text: string; call: string; instagram: string; logoAlt: string }
  footer: { tagline: string; place: string; credits: string; rights: string }
}

const sv: Content = {
  meta: {
    home: 'Lion Paw i Lysekil: mind, body, spirit',
    mind: 'Mind: meditation och mindfulness | Lion Paw',
    body: 'Body: roots tonics, örter och sjömossa | Lion Paw',
    spirit: 'Spirit: zen, rastafari och växtkunskap | Lion Paw',
    founder: 'Jonas Risp, grundare | Lion Paw',
    description:
      'Lion Paw i Lysekil: kurser i meditation och mindfulness, roots tonics bryggda på örter, sjömossa och texter om ett medvetet liv.',
  },
  nav: {
    founder: 'Jonas',
    order: 'Beställ',
    other: 'English',
    otherLabel: 'Switch to English',
    home: 'Lion Paw, till startsidan',
    menu: 'Meny',
  },
  order: {
    heading: 'Beställ per telefon',
    body: 'Ring så hjälper Jonas dig med din beställning.',
    hint: 'Tryck på numret för att ringa.',
    close: 'Stäng',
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
      heading: 'Roots. Nature. Conscious living.',
      statement:
        'Lion Paw började med roots tonics, långsamt bryggda på örter. I dag är det tre delar som hör ihop: ett stilla sinne, en kropp som tas om hand och ett liv med öppna ögon.',
      text: 'Bryggtraditionen kommer från Jamaica, där roots tonics görs på rötter, bark och örter. Stillheten kommer från zen. Allt görs i liten skala i Lysekil på västkusten.',
      filmAlt: 'En bäck som rinner över stenar, med gröna blad i kanten',
    },
    parts: {
      heading: 'Tre delar som hör ihop',
      rows: {
        mind: {
          text: 'Kurser och pass i meditation, mindfulness, zenyoga, qigong och tai chi.',
          points: ['Åtta veckors kurs', 'Enskilda pass', 'Meditation i grupp'],
          link: 'Allt om Mind',
          alt: 'Jonas leder ett pass, deltagarna står på ett ben med armarna ut',
        },
        body: {
          text: 'Roots tonics, örter, ringblomssalva och gel på sjömossa. Beställs per telefon.',
          points: ['Roots tonics', 'Örter', 'Sjömossa'],
          link: 'Allt om Body',
          alt: 'Etiketten till Damiana Roots Tonic',
        },
        spirit: {
          text: 'Tankar om zen, rastafari, växtkunskap och att leva medvetet.',
          points: ['Zen', 'Rastafari', 'Växtkunskap'],
          link: 'Allt om Spirit',
          alt: 'Jonas sitter på golvet och skriver i ett block',
        },
      },
    },
    range: {
      heading: 'Ur sortimentet',
      text: 'Tre hyllor: roots tonics, örter och sjömossa. Du beställer per telefon.',
      link: 'Se hela sortimentet',
    },
    founder: {
      heading: 'Jonas bakom Lion Paw',
      text: 'Jonas Risp har följt två spår: Jamaicas örttradition och rastafarikultur, och zen. Han har utbildat sig till lärare i meditation och mindfulness hos Zenways, för Daizan Skinner Roshi.',
      link: 'Läs om Jonas',
      alt: 'Två män i svarta träningskläder på ett trädäck, Jonas till vänster',
    },
  },
  course: {
    heading: 'Åtta veckor meditation',
    text: 'Kursen heter Meditation & Mindfulness for Health and Wellbeing och kommer från Zenways, där Jonas utbildade sig till lärare. Den går över åtta veckor och är Lion Paws första kurs.',
    facts: ['Åtta veckor', 'Program från Zenways', 'Lärare: Jonas Risp'],
    action: 'Ring och fråga om nästa start',
    alt: 'Jonas sitter i meditation på en strand och ser ut över havet',
  },
  mind: {
    lead: 'Meditation, mindfulness och rörelse i stillhet. Kurser, grupper och enskilda pass med Jonas.',
    heroAlt: 'Jonas sitter i meditation på en strand i gryningen',
    offer: {
      heading: 'Det här kan du göra',
      items: [
        { name: 'Åtta veckors kurs', text: 'Meditation & Mindfulness for Health and Wellbeing, programmet från Zenways.' },
        { name: 'Enskilda pass', text: 'Du och Jonas, i din takt.' },
        { name: 'Meditation i grupp', text: 'Vi sitter tillsammans.' },
        { name: 'Workshops i mindfulness', text: 'En första introduktion.' },
        { name: 'Zenyoga', text: 'Yoga med rötter i zen.' },
        { name: 'Qigong och tai chi', text: 'Långsamma rörelser, stående och i steg.' },
        { name: 'Onlinekurser', text: 'På gång.' },
      ],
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
      left: (s) => `${s} sekunder kvar`,
    },
    training: {
      heading: 'Jonas utbildning',
      text: 'Jonas har tränat hos Zenways för Daizan Skinner Roshi.',
      items: [
        'Lärarutbildning i meditation och mindfulness, Zenways',
        'Lärare för åttaveckorskursen Meditation & Mindfulness for Health and Wellbeing',
        'Zenyoga',
        'Sensing Yoga och Sensing Hatha',
        'Qigong',
        'Tai chi',
      ],
      alt: 'Jonas tar emot sitt intyg efter lärarutbildningen',
    },
  },
  body: {
    lead: 'Roots tonics, örter och sjömossa. Tillverkat av Lion Paw i Lysekil, efter jamaicansk tradition.',
    heroAlt: 'En bäck som rinner över mörka stenar',
    products: {
      heading: 'Sortimentet',
      text: 'Fråga efter storlek, pris och vad som finns hemma när du ringer.',
      groups: [
        {
          title: 'Roots tonics',
          items: [
            { name: 'Roots Tonic 9 Herbs', text: 'Nio örter efter jamaicansk tradition. Naturligt fermenterad, 200 ml.' },
            { name: 'Damiana Tonic', text: 'Damiana, vatten, ingefära, kardemumma, muskotnöt, kanel och vanilj.' },
            { name: 'Green Queen Tonic', text: 'Fråga efter innehållet när du ringer.' },
            { name: 'Fermenta Femina', text: 'Fermenterad örttonic med hallonblad, rödklöver och daggkåpa, smaksatt med ingefära, kardemumma och kanel. 200 ml.' },
          ],
        },
        {
          title: 'Örter',
          items: [
            { name: 'Prunus Africana', text: 'Bark av afrikanskt körsbärsträd, i kapslar.' },
            { name: 'Mulondo', text: 'Roten Mondia whitei, i kapslar.' },
            { name: 'Ringblomssalva', text: 'Salva på ringblomma.' },
            { name: 'Jamaican Chewstick Toothpaste', text: 'Tandkräm med jamaicansk chewstick.' },
          ],
        },
        {
          title: 'Sjömossa',
          items: [
            { name: 'Golden Sea Moss Gel', text: 'Gel på gyllene sjömossa.' },
            { name: 'Purple Sea Moss Gel', text: 'Gel på lila sjömossa.' },
            { name: 'Jamaican Sea Moss', text: 'Vildskördad sjömossa från Jamaica.' },
          ],
        },
      ],
    },
    labels: {
      heading: 'Etiketterna',
      text: 'Varje flaska och burk har sin egen etikett, med innehållet utskrivet.',
      alts: [
        'Etiketten till Damiana Roots Tonic med innehållsförteckning',
        'Etiketten till Fermenta Femina, en akvarell av berg och granar i dimma',
        'Etiketten till Irish Seamoss Golden',
      ],
    },
    order: {
      heading: 'Så beställer du',
      text: 'Ring Jonas och säg vad du vill ha. Du kan också skriva på Instagram.',
    },
    note: 'Kosttillskott ersätter inte en varierad kost. Gravida och ammande bör rådgöra med läkare först.',
    training: {
      heading: 'Träning, längre fram',
      text: 'Body ska också rymma fysisk träning. Det här är på gång:',
      items: ['Funktionell träning', 'Styrka och kondition', 'Rörlighet', 'Personlig träning'],
    },
  },
  spirit: {
    lead: 'Texter om zen, rastafari, växtkunskap och att leva medvetet.',
    heroAlt: 'Jonas sitter på en röd kudde på trägolvet och skriver',
    themes: {
      heading: 'Det här skriver Jonas om',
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
      text: 'De första texterna publiceras här. Till dess skriver Jonas på Instagram.',
      action: 'Följ Lion Paw på Instagram',
      alt: 'Jonas sitter vid havet i gryningen, med månen på himlen',
    },
  },
  founder: {
    title: 'Jonas Risp',
    lead: 'Grundare av Lion Paw. Brygger roots tonics och undervisar i meditation, i Lysekil.',
    heroAlt: 'Två män i svarta träningskläder på ett trädäck, Jonas till vänster',
    story: {
      heading: 'Två traditioner',
      paragraphs: [
        'Jonas väg går genom Jamaicas örttradition och rastafarikulturen, genom traditionell växtmedicin och västerländsk och kinesisk örtlära, och genom zen.',
        'Meditationen har han tränat hos Zenways för Daizan Skinner Roshi. Där utbildade han sig också till lärare i meditation och mindfulness. Till det kommer zenyoga, qigong och tai chi.',
        'Lion Paw är platsen där de två traditionerna möts: det som bryggs och det som övas.',
      ],
    },
    roots: {
      heading: 'Det Lion Paw bygger på',
      items: [
        { name: 'Jamaica', text: 'Örttraditionen och rastafarikulturen.' },
        { name: 'Växtmedicin', text: 'Traditionell kunskap, västerländsk och kinesisk örtlära.' },
        { name: 'Zen', text: 'Filosofi och meditation, hos Zenways och Daizan Skinner Roshi.' },
        { name: 'Rörelse', text: 'Zenyoga, qigong och tai chi.' },
      ],
    },
    photos: {
      heading: 'Från utbildningen',
      captions: [
        'Intyget efter lärarutbildningen.',
        'Ett pass i balans.',
        'Anteckningar på golvet.',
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
    home: 'Lion Paw in Lysekil: mind, body, spirit',
    mind: 'Mind: meditation and mindfulness | Lion Paw',
    body: 'Body: roots tonics, herbs and sea moss | Lion Paw',
    spirit: 'Spirit: Zen, Rastafari and plant knowledge | Lion Paw',
    founder: 'Jonas Risp, founder | Lion Paw',
    description:
      'Lion Paw in Lysekil, Sweden: courses in meditation and mindfulness, roots tonics brewed on herbs, sea moss and writing on conscious living.',
  },
  nav: {
    founder: 'Jonas',
    order: 'Order',
    other: 'Svenska',
    otherLabel: 'Byt till svenska',
    home: 'Lion Paw, to the start page',
    menu: 'Menu',
  },
  order: {
    heading: 'Order by phone',
    body: 'Call and Jonas will help you with your order.',
    hint: 'Tap the number to call.',
    close: 'Close',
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
        'Lion Paw began with roots tonics, slowly brewed on herbs. Today it is three parts that belong together: a still mind, a body that is cared for and a life lived with open eyes.',
      text: 'The brewing tradition comes from Jamaica, where roots tonics are made from roots, bark and herbs. The stillness comes from Zen. Everything is made on a small scale in Lysekil on the Swedish west coast.',
      filmAlt: 'A stream running over rocks, with green leaves at the edge',
    },
    parts: {
      heading: 'Three parts that belong together',
      rows: {
        mind: {
          text: 'Courses and sessions in meditation, mindfulness, Zen yoga, qigong and tai chi.',
          points: ['Eight-week course', 'Individual sessions', 'Group meditation'],
          link: 'All about Mind',
          alt: 'Jonas leading a class, the students standing on one leg with their arms out',
        },
        body: {
          text: 'Roots tonics, herbs, calendula salve and sea moss gel. Ordered by phone.',
          points: ['Roots tonics', 'Herbs', 'Sea moss'],
          link: 'All about Body',
          alt: 'The label of Damiana Roots Tonic',
        },
        spirit: {
          text: 'Thoughts on Zen, Rastafari, plant knowledge and living consciously.',
          points: ['Zen', 'Rastafari', 'Plant knowledge'],
          link: 'All about Spirit',
          alt: 'Jonas sitting on the floor, writing in a notebook',
        },
      },
    },
    range: {
      heading: 'From the range',
      text: 'Three shelves: roots tonics, herbs and sea moss. You order by phone.',
      link: 'See the whole range',
    },
    founder: {
      heading: 'Jonas behind Lion Paw',
      text: 'Jonas Risp has followed two paths: the herbal tradition and Rastafari culture of Jamaica, and Zen. He trained as a meditation and mindfulness teacher with Zenways, under Daizan Skinner Roshi.',
      link: 'Read about Jonas',
      alt: 'Two men in black training clothes on a wooden deck, Jonas on the left',
    },
  },
  course: {
    heading: 'Eight weeks of meditation',
    text: 'The course is called Meditation & Mindfulness for Health and Wellbeing and comes from Zenways, where Jonas trained as a teacher. It runs for eight weeks and is the first course at Lion Paw.',
    facts: ['Eight weeks', 'Programme from Zenways', 'Teacher: Jonas Risp'],
    action: 'Call and ask about the next start',
    alt: 'Jonas sitting in meditation on a beach, looking out over the sea',
  },
  mind: {
    lead: 'Meditation, mindfulness and movement in stillness. Courses, groups and individual sessions with Jonas.',
    heroAlt: 'Jonas sitting in meditation on a beach at dawn',
    offer: {
      heading: 'What you can do',
      items: [
        { name: 'Eight-week course', text: 'Meditation & Mindfulness for Health and Wellbeing, the programme from Zenways.' },
        { name: 'Individual sessions', text: 'You and Jonas, at your pace.' },
        { name: 'Group meditation', text: 'We sit together.' },
        { name: 'Mindfulness workshops', text: 'A first introduction.' },
        { name: 'Zen yoga', text: 'Yoga with its roots in Zen.' },
        { name: 'Qigong and tai chi', text: 'Slow movements, standing and in steps.' },
        { name: 'Online courses', text: 'On the way.' },
      ],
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
      left: (s) => `${s} seconds left`,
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
      alt: 'Jonas receiving his certificate after the teacher training',
    },
  },
  body: {
    lead: 'Roots tonics, herbs and sea moss. Made by Lion Paw in Lysekil, in the Jamaican tradition.',
    heroAlt: 'A stream running over dark rocks',
    products: {
      heading: 'The range',
      text: 'Ask about size, price and what is in stock when you call.',
      groups: [
        {
          title: 'Roots tonics',
          items: [
            { name: 'Roots Tonic 9 Herbs', text: 'Nine herbs in the Jamaican tradition. Naturally fermented, 200 ml.' },
            { name: 'Damiana Tonic', text: 'Damiana, water, ginger, cardamom, nutmeg, cinnamon and vanilla.' },
            { name: 'Green Queen Tonic', text: 'Ask about the ingredients when you call.' },
            { name: 'Fermenta Femina', text: 'Fermented herbal tonic with raspberry leaf, red clover and lady’s mantle, flavoured with ginger, cardamom and cinnamon. 200 ml.' },
          ],
        },
        {
          title: 'Herbs',
          items: [
            { name: 'Prunus Africana', text: 'African cherry bark, in capsules.' },
            { name: 'Mulondo', text: 'The root Mondia whitei, in capsules.' },
            { name: 'Calendula salve', text: 'A salve made on calendula.' },
            { name: 'Jamaican Chewstick Toothpaste', text: 'Toothpaste with Jamaican chewstick.' },
          ],
        },
        {
          title: 'Sea moss',
          items: [
            { name: 'Golden Sea Moss Gel', text: 'Gel made from golden sea moss.' },
            { name: 'Purple Sea Moss Gel', text: 'Gel made from purple sea moss.' },
            { name: 'Jamaican Sea Moss', text: 'Wild-harvested sea moss from Jamaica.' },
          ],
        },
      ],
    },
    labels: {
      heading: 'The labels',
      text: 'Every bottle and jar has its own label, with the ingredients written out.',
      alts: [
        'The label of Damiana Roots Tonic, with its list of ingredients',
        'The label of Fermenta Femina, a watercolour of hills and spruces in mist',
        'The label of Irish Seamoss Golden',
      ],
    },
    order: {
      heading: 'How to order',
      text: 'Call Jonas and say what you would like. You can also write on Instagram.',
    },
    note: 'Food supplements do not replace a varied diet. If you are pregnant or breastfeeding, talk to a doctor first.',
    training: {
      heading: 'Training, further ahead',
      text: 'Body will also hold physical training. This is on the way:',
      items: ['Functional training', 'Strength and conditioning', 'Mobility', 'Personal training'],
    },
  },
  spirit: {
    lead: 'Writing on Zen, Rastafari, plant knowledge and living consciously.',
    heroAlt: 'Jonas sitting on a red cushion on the wooden floor, writing',
    themes: {
      heading: 'What Jonas writes about',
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
      text: 'The first pieces will be published here. Until then, Jonas writes on Instagram.',
      action: 'Follow Lion Paw on Instagram',
      alt: 'Jonas sitting by the sea at dawn, with the moon in the sky',
    },
  },
  founder: {
    title: 'Jonas Risp',
    lead: 'Founder of Lion Paw. Brews roots tonics and teaches meditation, in Lysekil.',
    heroAlt: 'Two men in black training clothes on a wooden deck, Jonas on the left',
    story: {
      heading: 'Two traditions',
      paragraphs: [
        'Jonas’s path runs through the herbal tradition and Rastafari culture of Jamaica, through traditional plant medicine and Western and Chinese herbalism, and through Zen.',
        'He has trained in meditation with Zenways under Daizan Skinner Roshi. That is also where he trained as a teacher of meditation and mindfulness. Add to that Zen yoga, qigong and tai chi.',
        'Lion Paw is where the two traditions meet: what is brewed and what is practised.',
      ],
    },
    roots: {
      heading: 'What Lion Paw is built on',
      items: [
        { name: 'Jamaica', text: 'The herbal tradition and Rastafari culture.' },
        { name: 'Plant medicine', text: 'Traditional knowledge, Western and Chinese herbalism.' },
        { name: 'Zen', text: 'Philosophy and meditation, with Zenways and Daizan Skinner Roshi.' },
        { name: 'Movement', text: 'Zen yoga, qigong and tai chi.' },
      ],
    },
    photos: {
      heading: 'From the training',
      captions: [
        'The certificate after the teacher training.',
        'A session on balance.',
        'Notes on the floor.',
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
