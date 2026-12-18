// The site.config.ts contract. Every field is documented in docs/CONFIG_REFERENCE.md — keep the two in sync.
import { z } from 'zod'

export const PRESET_IDS = ['salon', 'barber', 'nails', 'lashbrow', 'tattoo', 'pilates', 'physio', 'pets', 'carwash', 'restaurant', 'generic'] as const
export const SECTION_IDS = ['hero', 'marquee', 'highlights', 'story', 'services', 'gallery', 'beforeAfter', 'team', 'testimonials', 'hours', 'faq', 'social', 'policies', 'locations', 'closing'] as const
export const HERO_LAYOUTS = ['collage', 'poster', 'centered', 'split', 'framed', 'panorama', 'fullbleed'] as const
export const FRAMES = ['rounded', 'arch', 'blob', 'sign', 'tilt'] as const
export const SERVICE_LAYOUTS = ['menu', 'board', 'flash', 'numbered', 'cards', 'tiers'] as const
export const GALLERY_LAYOUTS = ['masonry', 'grid', 'strip'] as const
export const TESTIMONIAL_LAYOUTS = ['wall', 'spotlight', 'row'] as const
export const SCENES = ['smoke', 'orbs', 'ribbons', 'bubbles', 'none'] as const
export const TREATMENTS = ['none', 'duotone', 'mono', 'warm', 'cool'] as const
export const SIGNATURES = ['none', 'peony', 'scissors', 'braid', 'crown', 'brush', 'bubbles', 'arches', 'wave', 'leaf', 'paw', 'steam', 'pole'] as const
export const FONT_KEYS = [
  'fraunces', 'dmSans', 'exo2', 'barlow', 'playfairSc', 'imFell', 'workSans', 'archivoBlack', 'manrope', 'dancingScript', 'poppins',
  'dmSerif', 'nunitoSans', 'cormorant', 'jost', 'marcellus', 'plexMono', 'oswald', 'sourceSans', 'italiana', 'mulish', 'montserrat',
  'figtree', 'bricolage', 'outfit', 'bodoni', 'josefin', 'barlowCondensed', 'anton', 'baloo', 'playfair', 'tenor', 'syne', 'spaceGrotesk', 'lora', 'inter',
] as const

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'must be a 6-digit hex colour like "#1a2b3c"')
const photo = z.string().regex(/^[a-z0-9][a-z0-9-]*$/, 'must be a photo file name without its extension, lowercase-with-dashes (e.g. "studio-wide")')
const day = z.union([z.literal('closed'), z.string().regex(/^([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d$/, 'use "09:00-17:00" (24h) or "closed"')])
const url = z.string().regex(/^https?:\/\//, 'must start with http:// or https://')
const text = (max: number) => z.string().trim().min(1).max(max)

const extraField = z.discriminatedUnion('type', [
  z.strictObject({ id: z.string(), label: z.string(), type: z.enum(['text', 'textarea']), placeholder: z.string().optional(), required: z.boolean().optional(), wide: z.boolean().optional() }),
  z.strictObject({ id: z.string(), label: z.string(), type: z.literal('select'), options: z.array(z.string()).min(2), required: z.boolean().optional(), wide: z.boolean().optional() }),
  z.strictObject({ id: z.string(), label: z.string(), type: z.literal('confirm'), required: z.boolean().optional(), wide: z.boolean().optional() }),
])

export const siteSchema = z.strictObject({
  slug: z.string().regex(/^[a-z0-9][a-z0-9-]*$/, 'lowercase letters, digits and dashes only; must equal the folder name'),
  preset: z.enum(PRESET_IDS),
  demo: z.boolean().default(true),
  // Fictional business for the Botha Digital portfolio: banner says so; implies demo.
  sample: z.boolean().default(false),

  business: z.strictObject({
    name: text(60),
    shortName: text(24).optional(),
    trade: text(60).optional(),
    tagline: text(90),
    area: text(60),
    address: text(160),
    mapUrl: url.optional(),
    mapQuery: z.string().optional(),
    phone: z.string().regex(/^(0\d{2} \d{3} \d{4})?$/, 'use "082 123 4567", or "" when the business lists no phone').default(''),
    whatsapp: z.string().regex(/^(27\d{9})?$/, 'international format without + (e.g. "27821234567"), or "" for none').default(''),
    email: z.string().email().optional(),
    socials: z.array(z.strictObject({ type: z.enum(['instagram', 'facebook', 'tiktok', 'booksy', 'fresha', 'other']), url, label: z.string().optional() })).default([]),
    rating: z.strictObject({ value: z.number().min(1).max(5), count: z.number().int().min(1), source: z.string().default('Google') }).optional(),
    externalBooking: z.strictObject({ label: z.string(), url }).optional(),
    wordmark: z.strictObject({ text: text(24), accent: z.string().max(24).optional(), sub: z.string().max(40).optional() }).optional(),
    timezone: z.string().default('Africa/Johannesburg'),
    url: url.optional(),
    priceRange: z.enum(['R', 'RR', 'RRR']).default('RR'),
    // Mobile / service-area business: the street address is never shown (Google's rule for service-area profiles);
    // `label` replaces it on the page and `regions` become areaServed in the structured data.
    serviceArea: z.strictObject({ label: text(60), regions: z.array(text(40)).min(1).max(12) }).optional(),
  }),

  design: z.strictObject({
    palette: z.strictObject({
      bg: hex, surface: hex, text: hex, muted: hex, accent: hex, accentFg: hex,
      surfaceAlt: hex.optional(), border: hex.optional(), accent2: hex.optional(), accent2Fg: hex.optional(), deep: hex.optional(), deepFg: hex.optional(),
    }),
    fonts: z.strictObject({ display: z.enum(FONT_KEYS), body: z.enum(FONT_KEYS) }).optional(),
    signature: z.enum(SIGNATURES).optional(),
    treatment: z.enum(TREATMENTS).optional(),
    grain: z.boolean().optional(),
    motion: z.enum(['calm', 'standard', 'lively']).optional(),
    three: z.enum(SCENES).optional(),
    layout: z.strictObject({
      hero: z.enum(HERO_LAYOUTS).optional(),
      frame: z.enum(FRAMES).optional(),
      services: z.enum(SERVICE_LAYOUTS).optional(),
      gallery: z.enum(GALLERY_LAYOUTS).optional(),
      testimonials: z.enum(TESTIMONIAL_LAYOUTS).optional(),
    }).default({}),
    heading: z.strictObject({
      case: z.enum(['normal', 'upper']).optional(),
      weight: z.number().int().min(100).max(900).optional(),
      tracking: z.string().optional(),
      italic: z.boolean().optional(),
      scale: z.number().min(0.6).max(1.3).optional(),
    }).default({}),
  }),

  sections: z.array(z.enum(SECTION_IDS)).optional(),

  copy: z.strictObject({
    kicker: z.string().max(70).optional(),
    heroTitle: z.array(text(28)).min(1).max(3),
    heroBody: text(320),
    cta: z.string().max(24).optional(),
    story: z.strictObject({ title: text(60), body: z.array(text(600)).min(1).max(4) }).optional(),
    highlights: z.array(z.strictObject({ title: text(40), body: text(140) })).max(6).default([]),
    stats: z.array(z.strictObject({ value: text(10), label: text(40) })).max(4).default([]),
    marquee: z.array(text(40)).max(12).default([]),
    servicesNote: z.string().max(300).optional(),
    policies: z.array(text(200)).max(8).default([]),
    labels: z.record(z.string(), z.string()).default({}),
    whatsappText: z.string().max(160).optional(), // pre-filled WhatsApp message for the main button
    // Pre-filled WhatsApp message on a location page: {location} {business} {trade} are filled in.
    whatsappLocationText: z.string().max(200).optional(),
  }),

  hours: z.strictObject({ mon: day, tue: day, wed: day, thu: day, fri: day, sat: day, sun: day }),
  hoursNote: z.string().max(120).optional(),
  headerPhone: z.boolean().default(false), // true = phone number in the sticky header (call button on phones)
  showHours: z.boolean().default(true), // false = hours not on Google: hide them in the footer (also leave 'hours' out of sections)
  showDurations: z.boolean().default(true), // false = hide "45 min" on the price list (hire / product businesses)

  categories: z.array(z.strictObject({ id: z.string(), label: text(40), blurb: z.string().max(120).default('') })).min(1),
  services: z.array(z.strictObject({
    id: z.string().regex(/^[a-z0-9-]+$/),
    category: z.string(),
    name: text(60),
    description: z.string().max(160).default(''),
    price: z.union([z.number().int().min(0), z.record(z.string(), z.number().int().min(0)), z.literal('request')]),
    from: z.boolean().default(false),
    minutes: z.number().int().min(5).max(600).default(60),
    featured: z.boolean().default(false),
  })).min(1),
  variant: z.strictObject({ title: z.string(), options: z.array(z.strictObject({ id: z.string(), label: z.string(), hint: z.string().optional() })).min(2) }).optional(),

  team: z.array(z.strictObject({ name: text(40), role: text(80), bio: z.string().max(240).optional(), photo: photo.optional() })).default([]),
  testimonials: z.array(z.strictObject({ name: text(40), text: text(420), stars: z.number().int().min(1).max(5).default(5), source: z.string().default('Google') })).default([]),
  faq: z.array(z.strictObject({ q: text(120), a: text(500) })).default([]),

  // Location landing pages (local SEO): one real page per town / airport served, at /<slug>/<location slug>.
  locations: z.array(z.strictObject({
    slug: z.string().regex(/^[a-z0-9][a-z0-9-]*$/, 'lowercase-with-dashes'),
    name: text(60),
    short: text(28).optional(),
    kind: z.enum(['Airport', 'City', 'Place']).default('Place'),
    icao: z.string().regex(/^[A-Z]{4}$/).optional(),
    iata: z.string().regex(/^[A-Z]{3}$/).optional(),
    region: text(40),
    title: text(70).optional(),
    intro: text(320),
    body: z.array(text(600)).max(4).default([]),
    points: z.array(text(140)).max(8).default([]),
    photos: z.array(photo).max(4).default([]),
    faq: z.array(z.strictObject({ q: text(120), a: text(500) })).max(6).default([]),
  })).default([]),

  photos: z.strictObject({
    hero: z.array(photo).min(1).max(4),
    story: photo.optional(),
    gallery: z.array(photo).default([]),
    beforeAfter: z.array(z.strictObject({ before: photo, after: photo, label: z.string().max(60).optional() })).default([]),
    social: z.array(photo).default([]),
    og: photo.optional(),
    untreated: z.array(photo).default([]),
    focus: z.record(z.string(), z.string().regex(/^\d{1,3}% \d{1,3}%$/, 'use "50% 30%" (x y)')).default({}),
    alt: z.record(z.string(), text(160)),
  }),

  booking: z.strictObject({
    slotMinutes: z.number().int().min(5).max(240).default(30),
    capacity: z.number().int().min(1).default(1),
    minNoticeHours: z.number().min(0).default(2),
    windowDays: z.number().int().min(1).max(365).default(60),
    refPrefix: z.string().regex(/^[A-Z0-9]{2,4}$/).optional(),
    intro: z.string().max(200).optional(),
    bookedTitle: z.string().max(60).optional(),
    bookedBody: z.string().max(200).optional(),
    extraFields: z.array(extraField).default([]),
    demoBookings: z.array(z.strictObject({ name: z.string(), phone: z.string(), serviceId: z.string(), variant: z.string().optional(), extra: z.record(z.string(), z.union([z.string(), z.boolean()])).default({}) })).default([]),
  }).optional(),

  seo: z.strictObject({ title: z.string().max(70).optional(), description: z.string().max(170).optional() }).default({}),
})

export type SiteInput = z.input<typeof siteSchema>
export type SiteData = z.output<typeof siteSchema>

// Typed helper for sites/<slug>/site.config.ts — gives autocomplete; validation happens in engine/resolve.ts.
export const defineSite = (config: SiteInput) => config
