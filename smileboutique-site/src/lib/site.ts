/**
 * Datele centrale ale site-ului Smile Boutique — Clinică Dentară Călărași.
 *
 * Sursa de adevăr: ../BRIEF-CLINICA-SMILE-BOUTIQUE.md (extragere 20.07.2026 din
 * pagina de Facebook a clinicii + directoare medicale publice).
 *
 * ⚠️ NU inventați date. Câmpurile marcate TODO_CLIENT conțin valori care nu au
 * putut fi verificate din surse publice și trebuie confirmate cu clinica înainte
 * de lansare.
 */

export const site = {
  name: 'Smile Boutique',
  nameFull: 'Smile Boutique — Clinică Dentară Călărași',
  tagline: 'Implantologie, estetică dentară și protetică pe zirconiu',
  /** „A confident smile is priceless." — folosit de clinică în materialele proprii. */
  taglineEn: 'A confident smile is priceless.',
  signature: 'By Dr. Cristina Paraschiv',

  // TODO_CLIENT: denumirea juridică exactă, CUI și nr. Reg. Com. lipsesc din sursele
  // publice. Obligatorii în footer — de cerut clinicii înainte de publicare.
  legalName: 'Cabinet Stomatologic Smile Boutique',
  cui: '',
  regCom: '',

  phone: '0724 761 608',
  phoneHref: 'tel:+40724761608',
  whatsappHref: 'https://wa.me/40724761608',
  email: 'dr.paraschiv.cristina@gmail.com',

  address: 'Str. Luceafărului, Bl. E3, Sc. A, Ap. 2, Parter, Călărași',
  addressShort: 'Str. Luceafărului, Bl. E3 — Călărași',
  addressHint: 'La parter, cu intrare din stradă',

  /** Program conform listării medici-stomatologi.ro (ture alternante dimineață/după-amiază). */
  schedule: 'Luni – Vineri, pe intervale',
  scheduleNote: 'Sună-ne pentru confirmarea disponibilității',
  scheduleDays: [
    { day: 'Luni', hours: '15:00 – 20:00' },
    { day: 'Marți', hours: '09:00 – 14:00' },
    { day: 'Miercuri', hours: '15:00 – 20:00' },
    { day: 'Joi', hours: '15:00 – 20:00' },
    { day: 'Vineri', hours: '09:00 – 17:00' },
    { day: 'Sâmbătă', hours: 'Închis' },
    { day: 'Duminică', hours: 'Închis' },
  ],

  rating: '4,8',
  reviewCount: 89,

  facebook: 'https://www.facebook.com/stomatologiecalarasismileboutique',
  // TODO_CLIENT: clinica are Instagram (a postat logo-ul), dar URL-ul nu e public.
  instagram: '',

  mapsQuery:
    'https://www.google.com/maps/search/?api=1&query=Cabinet+Stomatologic+Smile+Boutique+Strada+Luceafarului+Calarasi',
  mapsEmbed:
    'https://www.google.com/maps?q=Cabinet+Stomatologic+Smile+Boutique+Strada+Luceafarului+Calarasi&output=embed',
} as const

/* ─────────────────────────────── Servicii ─────────────────────────────── */

export type Service = {
  slug: string
  title: string
  menuTitle: string
  short: string
  image: string
  imageAlt: string
}

export const services: Service[] = [
  {
    slug: 'implantologie',
    title: 'Implantologie dentară',
    menuTitle: 'Implantologie',
    short:
      'Îți redăm dinții lipsă cu implanturi și lucrări protetice fixe — de la un singur dinte până la reabilitarea unei arcade întregi.',
    image: '/media/cases/reabilitare-implanturi-1.jpg',
    imageAlt: 'Caz clinic Smile Boutique: reabilitare orală cu implanturi și coroane din zirconiu',
  },
  {
    slug: 'estetica-dentara',
    title: 'Estetică dentară & fațete',
    menuTitle: 'Estetică dentară',
    short:
      'Fațete din ceramică, coroane și transformări complete de zâmbet, planificate pentru un rezultat armonios și natural.',
    image: '/media/cases/fatete-ceramica-punte.jpg',
    imageAlt: 'Fațete din ceramică pe incisivii centrali — caz clinic Smile Boutique',
  },
  {
    slug: 'protetica-zirconiu',
    title: 'Protetică & zirconiu monolit',
    menuTitle: 'Coroane zirconiu',
    short:
      'Coroane și punți din zirconiu monolit sau zirconiu stratificat cu ceramică: rezistente, precise, cu aspect natural.',
    image: '/media/cases/zirconiu-monolit.jpg',
    imageAlt: 'Lucrare protetică din zirconiu monolit realizată la Smile Boutique',
  },
  {
    slug: 'endodontie-microscop',
    title: 'Endodonție la microscop',
    menuTitle: 'Endodonție la microscop',
    short:
      'Tratamente de canal realizate la microscop — precizie acolo unde ochiul liber nu ajunge.',
    image: '/media/clinic/microscop.jpg',
    imageAlt: 'Medic din echipa Smile Boutique lucrând la microscopul operator',
  },
  {
    slug: 'ortodontie',
    title: 'Ortodonție',
    menuTitle: 'Ortodonție',
    short:
      'Alinierea dinților și corectarea mușcăturii, cu un plan de tratament adaptat vârstei și situației tale.',
    image: '/media/services/ortodontie.jpg',
    imageAlt: 'Tânără cu aparat dentar ortodontic',
  },
  {
    slug: 'stomatologie-copii',
    title: 'Stomatologie pentru copii',
    menuTitle: 'Stomatologie copii',
    short:
      'Pedodonție: primele vizite fără frică, cu răbdare și blândețe, ca relația celui mic cu dentistul să înceapă bine.',
    image: '/media/team/echipa-candid.jpg',
    imageAlt: 'Echipa Smile Boutique într-un moment relaxat în cabinet',
  },
  {
    slug: 'chirurgie-orala',
    title: 'Chirurgie orală și maxilo-facială',
    menuTitle: 'Chirurgie orală (OMF)',
    short:
      'Extracții simple și complexe și intervențiile chirurgicale care pregătesc terenul pentru implant.',
    image: '/media/services/radiografie-mare.jpg',
    imageAlt: 'Radiografie dentară folosită în planificarea unei intervenții chirurgicale',
  },
  {
    slug: 'parodontologie',
    title: 'Parodontologie',
    menuTitle: 'Parodontologie',
    short:
      'Tratăm gingiile care sângerează și afecțiunile parodontale — fundația pe care stau dinții tăi.',
    image: '/media/services/parodontologie.jpg',
    imageAlt: 'Gingie inflamată — semn al unei afecțiuni parodontale',
  },
  {
    slug: 'igienizare',
    title: 'Igienizare & profilaxie',
    menuTitle: 'Igienizare & air-flow',
    short:
      'Detartraj, air-flow și periaj profesional. Ședința care face restul stomatologiei mult mai simplă.',
    image: '/media/services/educational-irigator.jpg',
    imageAlt: 'Material educațional Smile Boutique despre igiena orală',
  },
  {
    slug: 'radiologie-dentara',
    title: 'Radiologie dentară',
    menuTitle: 'Radiologie dentară',
    short:
      'Radiografii realizate în clinică — diagnosticul corect începe cu imaginea corectă, fără drumuri în plus.',
    image: '/media/services/radiografie-1.jpg',
    imageAlt: 'Radiografie retroalveolară realizată în clinica Smile Boutique',
  },
  {
    slug: 'stomatologie-generala',
    title: 'Stomatologie generală',
    menuTitle: 'Stomatologie generală',
    short:
      'Carii, obturații din compozit, dureri apărute peste noapte — stomatologia de zi cu zi, făcută atent.',
    image: '/media/clinic/cabinet-unit-dentar.jpg',
    imageAlt: 'Cabinet stomatologic Smile Boutique cu unit dentar modern',
  },
]

/* ──────────────────────────────── Echipa ──────────────────────────────── */

export type TeamMember = {
  slug: string
  name: string
  role: string
  photo: string
  bio: string
  areas: string[]
  quote?: string
  quoteAuthor?: string
}

/**
 * ⚠️ Doar Dr. Cristina Paraschiv, Dr. Moraru Roxana și Dr. Tofan Dan au putut fi
 * identificați din surse publice (directoare medicale + ecusoane din fotografii).
 * Restul echipei apare în fotografii, dar fără nume — vezi `unnamedTeam`.
 */
export const doctors: TeamMember[] = [
  {
    slug: 'dr-cristina-paraschiv',
    name: 'Dr. Cristina Paraschiv',
    role: 'Medic stomatolog · Fondatoare',
    photo: '/media/team/dr-cristina-paraschiv.jpg',
    bio: 'Dr. Cristina Paraschiv a fondat Smile Boutique și conduce echipa clinicii din Călărași. Competențele ei acoperă implantologia, endodonția, estetica dentară, radiologia și pedodonția — practic tot drumul unui pacient, de la primul consult până la lucrarea finală. Numele ei apare constant în recenziile pacienților, alături de cuvinte ca „profesionalism", „încredere" și „empatie".',
    areas: ['Implantologie', 'Endodonție', 'Estetică dentară', 'Radiologie dentară', 'Pedodonție'],
    quote: 'Profesionalism, încredere și empatie!',
    quoteAuthor: 'Carmen, recenzie pacient',
  },
  {
    slug: 'dr-moraru-roxana',
    name: 'Dr. Moraru Roxana',
    role: 'Medic stomatolog',
    // TODO_CLIENT: specializările și biografia detaliată — de cerut clinicii.
    photo: '/media/team/dr-moraru-roxana.jpg',
    bio: 'Face parte din echipa medicală Smile Boutique, alături de care tratează pacienții clinicii din Călărași.',
    areas: [],
  },
  {
    slug: 'dr-tofan-dan',
    name: 'Dr. Tofan Dan',
    role: 'Medic specialist chirurgie',
    // TODO_CLIENT: specializarea completă e parțial lizibilă pe ecuson („Medic Specialist Chi…").
    photo: '/media/team/dr-tofan-dan.jpg',
    bio: 'Medic specialist în cadrul echipei Smile Boutique, implicat în intervențiile chirurgicale ale clinicii.',
    areas: [],
  },
]

/** Membri ai echipei prezenți în fotografii, dar ale căror nume nu sunt publice. */
export const unnamedTeam = [
  {
    slug: 'medic-2',
    photo: '/media/team/medic-portret-2.jpg',
    alt: 'Membră a echipei medicale Smile Boutique',
  },
  {
    slug: 'asistenta-1',
    photo: '/media/team/asistenta-1.jpg',
    alt: 'Asistentă medicală din echipa Smile Boutique',
  },
  {
    slug: 'asistenta-2',
    photo: '/media/team/asistenta-2.jpg',
    alt: 'Colegă din echipa Smile Boutique',
  },
] as const

/* ───────────────────────────── Testimoniale ───────────────────────────── */

export type Testimonial = {
  text: string
  author: string
  source: string
}

/**
 * Recenzii reale, preluate din agregatoarele publice (Google via citymaps.ro,
 * medici-stomatologi.ro, recomanddentist.ro). Textele sunt redate fidel;
 * diacriticele au fost normalizate acolo unde lipseau în original.
 */
export const testimonials: Testimonial[] = [
  { text: 'Profesionalism, încredere și empatie!', author: 'Carmen', source: 'medici-stomatologi.ro' },
  { text: 'Servicii de nota 10. Foarte amabili și cinstiți.', author: 'Pacient Smile Boutique', source: 'Google' },
  { text: 'Calitate și profesionalism!! Recomand.', author: 'Pacient Smile Boutique', source: 'Google' },
  { text: 'Servicii de calitate, și un personal foarte prietenos și amabil!', author: 'Alina Z.', source: 'Google' },
  { text: 'Servicii de calitate! Recomand cu încredere!', author: 'Pacient Smile Boutique', source: 'Google' },
  { text: 'Profesioniști la prețuri foarte bune.', author: 'Pacient Smile Boutique', source: 'Google' },
  { text: 'Cei mai buni doctori, recomand!!!!', author: 'Pacient Smile Boutique', source: 'Google' },
  {
    text: 'Cea mai minunată și excelentă interacțiune cu medicul stomatolog.',
    author: 'Pacient Smile Boutique',
    source: 'recomanddentist.ro',
  },
]

/* ─────────────────────────────── Statistici ───────────────────────────── */

export const stats = [
  { value: '4,8★', label: `din ${site.reviewCount} de recenzii Google` },
  { value: '11', label: 'specialități sub același acoperiș' },
  { value: '2.400', label: 'de oameni ne urmăresc pe Facebook' },
  { value: 'Călărași', label: 'în centru, pe Strada Luceafărului' },
] as const
