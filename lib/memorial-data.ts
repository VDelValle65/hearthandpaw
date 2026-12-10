export type OfferingCategory = 'portraits' | 'keepsakes' | 'digital'

export type Offering = {
  id: string
  title: string
  category: OfferingCategory
  description: string
  startingPrice: number
  turnaround: string
  image: string
  imageAlt: string
}

export const categoryLabels: Record<OfferingCategory, string> = {
  portraits: 'Fine-Art Portraits',
  keepsakes: 'Keepsake Urns',
  digital: 'Digital Tributes',
}

export const offerings: Offering[] = [
  {
    id: 'oil-portrait',
    title: 'Heirloom Oil Portrait',
    category: 'portraits',
    description: 'Painted by hand on linen canvas from your favorite photographs, framed in solid oak.',
    startingPrice: 480,
    turnaround: '5–6 weeks',
    image: '/images/portrait-cat.png',
    imageAlt: 'Framed watercolor portrait of a grey tabby cat on an alabaster wall',
  },
  {
    id: 'urn-ceramic',
    title: 'Sage Stoneware Urn',
    category: 'keepsakes',
    description: 'Wheel-thrown stoneware with a hand-engraved paw and a gently sealing lid.',
    startingPrice: 260,
    turnaround: '3–4 weeks',
    image: '/images/urn-ceramic.png',
    imageAlt: 'Matte sage green ceramic urn with an engraved paw print beside dried eucalyptus',
  },
  {
    id: 'tribute-book',
    title: 'Linen Tribute Book',
    category: 'digital',
    description: 'A designed, printed, and linen-bound book of photographs, stories, and letters.',
    startingPrice: 190,
    turnaround: '2–3 weeks',
    image: '/images/tribute-book.png',
    imageAlt: 'Open linen-bound memorial book with photographs of a dog beside a cup of tea',
  },
  {
    id: 'charcoal-portrait',
    title: 'Charcoal Study',
    category: 'portraits',
    description: 'An intimate graphite and charcoal drawing on archival cotton paper.',
    startingPrice: 340,
    turnaround: '3–4 weeks',
    image: '/images/portrait-charcoal.png',
    imageAlt: 'Charcoal drawing of a border collie framed in light oak on a linen table',
  },
  {
    id: 'urn-walnut',
    title: 'Walnut Keepsake Box',
    category: 'keepsakes',
    description: 'Hand-turned American walnut with an engraved brass nameplate.',
    startingPrice: 220,
    turnaround: '3 weeks',
    image: '/images/urn-wood.png',
    imageAlt: 'Walnut wood keepsake box with a brass nameplate beside dried lavender',
  },
  {
    id: 'digital-memorial',
    title: 'Living Memorial Page',
    category: 'digital',
    description: 'A private, shareable tribute page where family can add photos and memories.',
    startingPrice: 120,
    turnaround: '7–10 days',
    image: '/images/tribute-digital.png',
    imageAlt: 'Tablet displaying a digital memorial page for a cat beside dried flowers',
  },
  {
    id: 'urn-travertine',
    title: 'Travertine Vessel',
    category: 'keepsakes',
    description: 'A small vessel carved from a single block of honed travertine.',
    startingPrice: 310,
    turnaround: '4–5 weeks',
    image: '/images/urn-stone.png',
    imageAlt: 'Pale travertine stone urn with a rounded lid beside an olive branch',
  },
  {
    id: 'keepsake-journal',
    title: 'Memory Journal',
    category: 'digital',
    description: 'A designed keepsake journal with guided prompts and a pressed-flower cover.',
    startingPrice: 95,
    turnaround: '10–14 days',
    image: '/images/tribute-journal.png',
    imageAlt: 'Sage green embossed journal with a pressed flower beside a framed photo of a rabbit',
  },
]

export type Testimonial = {
  quote: string
  name: string
  petName: string
  tribute: string
  image: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'They captured the way Biscuit tilted his head when he heard the leash. I didn’t expect a painting to give him back to me, but it did.',
    name: 'Maren L.',
    petName: 'Biscuit, beagle, 14 years',
    tribute: 'Heirloom Oil Portrait',
    image: '/images/pet-biscuit.png',
  },
  {
    quote:
      'Every page of Juniper’s book felt like sitting in the sun with her again. The studio was patient with every story we wanted to tell.',
    name: 'Daniel & Priya R.',
    petName: 'Juniper, tabby, 17 years',
    tribute: 'Linen Tribute Book',
    image: '/images/pet-juniper.png',
  },
  {
    quote:
      'Otis’s walnut box sits on the mantel where his bed used to be. It’s quiet and beautiful, the way he was.',
    name: 'Sam K.',
    petName: 'Otis, labrador, 12 years',
    tribute: 'Walnut Keepsake Box',
    image: '/images/pet-otis.png',
  },
]
