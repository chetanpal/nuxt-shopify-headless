export const siteConfig = {
  name: 'NOCTE',
  nameAccented: 'NOCT\u00C9',
  tagline: 'Formulated for the hours you sleep.',
  description: 'Luxury night skincare backed by science. Potent formulas designed to work while you rest.',

  currency: 'USD',
  locale: 'en-US',
  freeShippingThreshold: 0,

  nav: [
    { label: 'Shop All', path: '/collections/all' },
    { label: 'Serums', path: '/collections/serums' },
    { label: 'Moisturisers', path: '/collections/moisturisers' },
    { label: 'Cleansers', path: '/collections/cleansers' },
    { label: 'Eye Care', path: '/collections/eye-care' },
    { label: 'Sets', path: '/collections/sets' },
  ],

  footer: {
    shop: [
      { label: 'Serums', path: '/collections/serums' },
      { label: 'Moisturisers', path: '/collections/moisturisers' },
      { label: 'Cleansers', path: '/collections/cleansers' },
      { label: 'Eye Care', path: '/collections/eye-care' },
      { label: 'Oils', path: '/collections/oils' },
      { label: 'Masks', path: '/collections/masks' },
      { label: 'Sets', path: '/collections/sets' },
    ],
    info: [
      { label: 'Our Story', path: '/pages/about' },
      { label: 'Ingredients', path: '/pages/ingredients' },
      { label: 'Journal', path: '/journal' },
      { label: 'Contact', path: '/pages/contact' },
    ],
    support: [
      { label: 'Shipping & Returns', path: '/pages/shipping' },
      { label: 'FAQ', path: '/pages/faq' },
      { label: 'Track Order', path: '/pages/track-order' },
      { label: 'Privacy Policy', path: '/pages/privacy-policy' },
      { label: 'Terms of Service', path: '/pages/terms' },
    ],
    social: [
      { label: 'Instagram', url: 'https://instagram.com/nocte', icon: 'instagram' },
      { label: 'TikTok', url: 'https://tiktok.com/@nocte', icon: 'tiktok' },
      { label: 'Pinterest', url: 'https://pinterest.com/nocte', icon: 'pinterest' },
    ],
  },

  announcement: 'Complimentary shipping on orders over $120 — Shop Now',

  hero: [
    {
      title: 'The Night\nIs Yours',
      subtitle: 'Potent formulas designed to work while you rest.',
      cta: { label: 'Discover Serums', path: '/collections/serums' },
      tint: '#C8A86B',
    },
    {
      title: 'Midnight\nRepair',
      subtitle: 'Clinically-proven 0.2% Retinal technology.',
      cta: { label: 'Shop Now', path: '/products/midnight-repair-serum' },
      tint: '#A18B5C',
    },
    {
      title: 'New:\nLunar Veil',
      subtitle: 'Triple-weight hyaluronic barrier complex.',
      cta: { label: 'Explore', path: '/products/lunar-veil-moisturiser' },
      tint: '#8BA1A3',
    },
  ],

  trustBadges: [
    'Dermatologist Tested',
    'Cruelty Free',
    'Vegan Formulas',
    'Clinically Proven',
    'Paraben Free',
    'Sustainable Packaging',
  ],

  categoryTiles: [
    { label: 'Serums', handle: 'serums', tint: '#C8A86B' },
    { label: 'Moisturisers', handle: 'moisturisers', tint: '#8BA1A3' },
    { label: 'Cleansers', handle: 'cleansers', tint: '#A3C4A3' },
    { label: 'Eye Care', handle: 'eye-care', tint: '#B8A9C4' },
    { label: 'Oils', handle: 'oils', tint: '#D4A574' },
    { label: 'Masks', handle: 'masks', tint: '#7EAAB4' },
  ],

  testimonials: [
    {
      name: 'Amélie R.',
      text: 'My skin has never looked this good in the morning. The Midnight Repair Serum is a game-changer.',
      rating: 5,
      product: 'Midnight Repair Serum',
    },
    {
      name: 'Priya K.',
      text: 'I\'ve tried dozens of night creams — NOCTE is the first that actually delivers visible results.',
      rating: 5,
      product: 'Lunar Veil Moisturiser',
    },
    {
      name: 'Sofia L.',
      text: 'The texture, the scent, the results. Everything about this brand feels luxurious and intentional.',
      rating: 5,
      product: 'Eclipse Cleansing Balm',
    },
  ],

  faq: [
    {
      question: 'What makes NOCTE different from other skincare brands?',
      answer: 'NOCTE formulas are specifically designed to work during your sleep cycle, when skin repair and regeneration peak. We use clinically-proven concentrations of active ingredients, not diluted marketing doses.',
    },
    {
      question: 'Are your products suitable for sensitive skin?',
      answer: 'Yes. All NOCTE products are dermatologist-tested and free from parabens, sulfates, and synthetic fragrances. We recommend patch-testing any new product before full application.',
    },
    {
      question: 'How long until I see results?',
      answer: 'Most customers report visible improvements within 2–4 weeks of consistent use. Clinical studies show significant results at the 8-week mark for our retinal-based products.',
    },
    {
      question: 'Do you offer international shipping?',
      answer: 'We currently ship to the US, Canada, UK, and EU. International orders over $120 qualify for complimentary shipping.',
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day satisfaction guarantee. If you\'re not happy with your purchase, contact us for a full refund or exchange.',
    },
  ],
} as const
