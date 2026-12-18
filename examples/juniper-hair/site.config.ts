import { defineSite } from '@/engine/schema'

// Design source: SAMPLE site (fictional business) built on Pixabay stock photos. Palette = the black styling chairs and
// warm ivory walls of "hair-salon-interior-2" (#14100f, #d6cbc6) with the brass light fittings in the same photo as accent2.
// DM Serif Display = the high-contrast editorial feel of that black-and-gold room; Jost for clean body text. Signature = wave,
// echoing the loose curls in "hairdresser-styling-hair-6" and "hairdresser-styling-hair-8".
// Everything here is an example: name, address, prices and hours are made up for the Botha Digital portfolio.
export default defineSite({
  slug: 'juniper-hair',
  preset: 'salon',
  sample: true,

  business: {
    name: 'Juniper Hair Studio',
    shortName: 'Juniper',
    trade: 'Hair salon',
    tagline: 'Cuts, colour and occasion hair in a calm, light-filled studio.',
    area: 'Johannesburg',
    address: 'Johannesburg, Gauteng',
    mapQuery: 'Johannesburg, Gauteng',
    wordmark: { text: 'Juniper', sub: 'Hair Studio' },
  },

  design: {
    palette: {
      bg: '#f6f1ec', surface: '#ffffff', surfaceAlt: '#efe7df', border: '#ddd2c8',
      text: '#1b1613', muted: '#5f544d',
      accent: '#14100f', accentFg: '#f6f1ec',
      accent2: '#9d7b56', accent2Fg: '#1b1613',
      deep: '#1b1613', deepFg: '#f6f1ec',
    },
    fonts: { display: 'dmSerif', body: 'jost' },
    signature: 'wave',
    treatment: 'warm',
    layout: { hero: 'collage', frame: 'rounded', services: 'menu', gallery: 'masonry', testimonials: 'wall' },
    heading: { case: 'normal', weight: 400, tracking: '-0.01em', italic: false },
  },

  copy: {
    heroTitle: ['Hair that feels', 'like yours,', 'only better.'],
    heroBody: 'Precision cuts, lived-in colour and soft occasion styling. Unhurried appointments, honest advice and a finish you can recreate at home.',
    cta: 'Book an appointment',
    marquee: ['Precision cuts', 'Balayage', 'Gloss & toner', 'Blow-dry', 'Bridal hair', 'Treatments'],
    story: {
      title: 'A slower kind of salon',
      body: [
        'Every appointment starts with a proper consultation: what you like, what you don’t, and how much time you want to spend on your hair each morning.',
        'Then we cut and colour for the hair you actually have, and show you how to style it.',
      ],
    },
    highlights: [
      { title: 'Consultation first', body: 'Ten minutes to plan before anything is cut or coloured.' },
      { title: 'Colour that grows out well', body: 'Soft regrowth lines, so you can stretch time between visits.' },
      { title: 'Style school', body: 'We show you the round-brush trick before you leave.' },
    ],
    servicesNote: 'Colour prices depend on length and thickness; we confirm at your consultation.',
    labels: { galleryKicker: 'The studio', galleryTitle: 'Recent work', closingTitle: 'Ready for a change?', closingBody: 'Choose a service and a time that suits you.' },
  },

  hours: { mon: 'closed', tue: '09:00-17:00', wed: '09:00-17:00', thu: '09:00-19:00', fri: '09:00-17:00', sat: '08:00-14:00', sun: 'closed' },

  categories: [
    { id: 'cut', label: 'Cut & style', blurb: 'Every cut includes a wash and blow-dry.' },
    { id: 'colour', label: 'Colour', blurb: 'From a gloss refresh to a full balayage.' },
    { id: 'occasion', label: 'Occasion', blurb: 'Weddings, matric dances and big days.' },
  ],
  services: [
    { id: 'ladies-cut', category: 'cut', name: 'Cut & blow-dry', description: 'Consultation, wash, cut and finish.', price: 380, minutes: 60, featured: true },
    { id: 'restyle', category: 'cut', name: 'Restyle', description: 'A big change, with extra time to plan it.', price: 450, minutes: 75 },
    { id: 'blowdry', category: 'cut', name: 'Wash & blow-dry', description: 'Smooth or voluminous.', price: 220, minutes: 45 },
    { id: 'roots', category: 'colour', name: 'Root touch-up', description: 'Regrowth up to 2 cm.', price: 520, minutes: 90 },
    { id: 'balayage', category: 'colour', name: 'Balayage', description: 'Hand-painted lightness, toned to suit.', price: 1450, from: true, minutes: 180 },
    { id: 'gloss', category: 'colour', name: 'Gloss & toner', description: 'Shine and tone between colour visits.', price: 350, minutes: 45 },
    { id: 'updo', category: 'occasion', name: 'Up-style', description: 'Pinned, braided or soft waves.', price: 480, minutes: 60 },
    { id: 'bridal', category: 'occasion', name: 'Bridal hair', description: 'Trial and wedding-day styling.', price: 'request' },
  ],

  faq: [
    { q: 'When are you open?', a: 'Tuesday to Friday from 09:00 (Thursdays until 19:00), and Saturdays 08:00 to 14:00.' },
    { q: 'Is a consultation included?', a: 'Yes, every cut and colour starts with one.' },
  ],

  photos: {
    hero: ['hair-salon-interior-2', 'hairdresser-styling-hair-2', 'hairdresser-styling-hair-8', 'hair-color-3'],
    story: 'hair-salon-interior-7',
    gallery: ['hairdresser-styling-hair-1', 'hairdresser-styling-hair-6', 'hairdresser-styling-hair-7', 'hair-salon-interior-6', 'hair-salon-interior-4', 'hairdresser-styling-hair-4'],
    alt: {
      'hair-salon-interior-2': 'Salon interior with black styling chairs, white basins and brass lights',
      'hairdresser-styling-hair-2': 'Stylist point-cutting dark hair with scissors',
      'hairdresser-styling-hair-8': 'Stylist pinning a soft updo',
      'hair-color-3': 'Pastel pink hair in motion',
      'hair-salon-interior-7': 'Bright white salon with product shelves',
      'hairdresser-styling-hair-1': 'Stylist cutting a bob',
      'hairdresser-styling-hair-6': 'Loose curls finished with a pin',
      'hairdresser-styling-hair-7': 'Hair set in large rollers',
      'hair-salon-interior-6': 'Braided half-up occasion style',
      'hair-salon-interior-4': 'Reclining wash chair in a warm treatment room',
      'hairdresser-styling-hair-4': 'Pot of hairdressing scissors and combs',
    },
  },

  booking: {
    slotMinutes: 15, capacity: 2, refPrefix: 'JH',
    demoBookings: [
      { name: 'Lerato Mokoena', phone: '082 555 0101', serviceId: 'balayage' },
      { name: 'Anika du Plessis', phone: '083 555 0102', serviceId: 'ladies-cut' },
      { name: 'Priya Naidoo', phone: '072 555 0103', serviceId: 'gloss' },
    ],
  },
})
