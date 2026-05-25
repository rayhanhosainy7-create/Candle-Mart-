export interface Product {
  id: string;
  title: string;
  slogan: string;
  price: number;
  description: string;
  category: 'Scented' | 'Luxury' | 'Aromatherapy' | 'Decorative' | 'Premium Gift';
  rating: number;
  stock: number;
  image: string;
  images: string[];
}

export const products: Product[] = [
  {
    id: '1',
    title: 'Midnight Jasmine',
    slogan: 'Whispers of the night',
    price: 350,
    description: 'A deep, intoxicating jasmine blend that captures the essence of a midnight garden.',
    category: 'Scented',
    rating: 4.8,
    stock: 15,
    image: '1',
    images: ['1']
  },
  {
    id: '2',
    title: 'Velvet Oud',
    slogan: 'Royal heritage in a jar',
    price: 450,
    description: 'Rare Cambodian oud wood infused with Bulgarian rose and leather notes.',
    category: 'Luxury',
    rating: 5.0,
    stock: 8,
    image: '2',
    images: ['2']
  },
  {
    id: '3',
    title: 'Eucalyptus Zen',
    slogan: 'Breathe. Relax. Renew.',
    price: 40,
    description: 'Pure eucalyptus and cooling peppermint to clear the mind and soothe the soul.',
    category: 'Aromatherapy',
    rating: 4.7,
    stock: 25,
    image: '3',
    images: ['3']
  },
  {
    id: '4',
    title: 'Golden Marble',
    slogan: 'Sculpted for your space',
    price: 70,
    description: 'A decorative masterpiece featuring hand-poured soy wax in a reusable marble vessel.',
    category: 'Decorative',
    rating: 4.9,
    stock: 12,
    image: '4',
    images: ['4']
  },
  {
    id: '5',
    title: 'The Candle Mart Signature',
    slogan: 'Our crowning achievement',
    price: 120,
    description: 'The ultimate luxury experience. A blend of black truffle, vanilla bean, and aged cognac.',
    category: 'Premium Gift',
    rating: 5.0,
    stock: 5,
    image: '5',
    images: ['5']
  },
  {
    id: '6',
    title: 'Lavender Mist',
    slogan: 'Calm in every flicker',
    price: 42,
    description: 'Wild French lavender fields distilled into a calming, sleep-inducing aroma.',
    category: 'Scented',
    rating: 4.6,
    stock: 30,
    image: '6',
    images: ['6']
  },
  {
    id: '7',
    title: 'Silver Birch',
    slogan: 'Forest crispness',
    price: 55,
    description: 'The scent of a winter forest. Crisp air, silver birch bark, and a touch of pine needle.',
    category: 'Luxury',
    rating: 4.8,
    stock: 18,
    image: '7',
    images: ['7']
  },
  {
    id: '8',
    title: 'Bergamot Bloom',
    slogan: 'Morning citrus revitalization',
    price: 40,
    description: 'Italian bergamot paired with fresh lemon and orange blossom for an energetic start.',
    category: 'Aromatherapy',
    rating: 4.7,
    stock: 22,
    image: '8',
    images: ['8']
  },
  {
    id: '9',
    title: 'Geometric Obsidian',
    slogan: 'Darkness refined',
    price: 70,
    description: 'A sharp, geometric matte black glass vessel containing charcoal-scented black wax.',
    category: 'Decorative',
    rating: 4.9,
    stock: 10,
    image: '9',
    images: ['9']
  },
  {
    id: '10',
    title: 'The Celebration Set',
    slogan: 'Moments worth sharing',
    price: 150,
    description: 'A curated set of three miniature signature candles in a luxury velvet-lined box.',
    category: 'Premium Gift',
    rating: 5.0,
    stock: 15,
    image: '10',
    images: ['10']
  },
  {
    id: '11',
    title: 'Vanilla Bean Royale',
    slogan: 'Sweet sophistication',
    price: 48,
    description: 'Madagascan vanilla beans blended with warm caramel and a hint of sea salt.',
    category: 'Scented',
    rating: 4.9,
    stock: 28,
    image: '11',
    images: ['11']
  },
  {
    id: '12',
    title: 'Silk & Sandalwood',
    slogan: 'Soft touch of luxury',
    price: 90,
    description: 'Rich Mysore sandalwood combined with powdery musk and creamy coconut.',
    category: 'Luxury',
    rating: 4.9,
    stock: 7,
    image: '12',
    images: ['12']
  },
  {
    id: '13',
    title: 'Peppermint Revive',
    slogan: 'The ultimate wake-up call',
    price: 35,
    description: 'Pure peppermint essential oil to stimulate the senses and improve focus.',
    category: 'Aromatherapy',
    rating: 4.5,
    stock: 35,
    image: '13',
    images: ['13']
  },
  {
    id: '14',
    title: 'White Lotus',
    slogan: 'Purity in design',
    price: 58,
    description: 'A delicate white ceramic lotus flower containing a clean, linen-scented candle.',
    category: 'Decorative',
    rating: 4.8,
    stock: 20,
    image: '14',
    images: ['14']
  },
  {
    id: '15',
    title: 'Midnight Collection',
    slogan: 'Embrace the darkness',
    price: 180,
    description: 'Our complete night-themed collection: Midnight Jasmine, Velvet Oud, and Black Musk.',
    category: 'Premium Gift',
    rating: 5.0,
    stock: 10,
    image: '15',
    images: ['15']
  },
  {
    id: '16',
    title: 'Ocean Breeze',
    slogan: 'Coastal serenity',
    price: 44,
    description: 'Sea salt, driftwood, and oceanic accord. Like a walk on a private beach.',
    category: 'Scented',
    rating: 4.7,
    stock: 24,
    image: '16',
    images: ['16']
  },
  {
    id: '17',
    title: 'Cashmere & Amber',
    slogan: 'Wrap yourself in warmth',
    price: 75,
    description: 'Soft cashmere wool notes layered over a deep, golden amber base.',
    category: 'Luxury',
    rating: 4.9,
    stock: 12,
    image: '17',
    images: ['17']
  },
  {
    id: '18',
    title: 'Rosemary Focus',
    slogan: 'Clarity of mind',
    price: 36,
    description: 'Fresh rosemary and sage to enhance memory and concentration.',
    category: 'Aromatherapy',
    rating: 4.4,
    stock: 30,
    image: '18',
    images: ['18']
  },
  {
    id: '19',
    title: 'Art Deco Crystal',
    slogan: 'Vintage elegance',
    price: 95,
    description: 'A hand-cut crystal glass that refracts light beautifully, even when unlit.',
    category: 'Decorative',
    rating: 5.0,
    stock: 6,
    image: '19',
    images: ['19']
  },
  {
    id: '20',
    title: 'The Anniversary Box',
    slogan: 'A year of light',
    price: 250,
    description: '12 candles, one for each month, curated to follow the seasons of the year.',
    category: 'Premium Gift',
    rating: 5.0,
    stock: 3,
    image: '20',
    images: ['20']
  }
];
