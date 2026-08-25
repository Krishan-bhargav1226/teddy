/**
 * ==============================================================================
 * 🧸 GIFT & GREETINGS - CATEGORY SIZE-ACCURATE PRODUCT CATALOG
 * ==============================================================================
 * 
 * Images accurately scaled according to category size:
 * - 1 Feet: 30cm compact cuddle teddy bears
 * - 2 Feet: 61cm medium plush teddy bears
 * - 3 Feet: 91cm large giant teddy bears
 * - 4 Feet: 122cm human life-size teddy bears
 * - 5-8 Feet: Mammoth jumbo giant teddy bears
 * ==============================================================================
 */

import type { Product, ProductInput, Category } from '../types';

// Category Definitions
export const CATEGORIES: { id: Category; name: string; description: string; image: string; icon: string }[] = [
  {
    id: '1-feet-bears',
    name: '1 Feet Teddy Bears',
    description: 'Cute 30cm compact cuddle teddy bears in Brown, Pink, White, Red, Blue, Lavender & Peach.',
    image: '/images/cat_1ft_bears.png',
    icon: '🧸',
  },
  {
    id: '2-feet-bears',
    name: '2 Feet Teddy Bears',
    description: 'Adorable 61cm soft plush bears in Blush Pink, White Snow, Sky Blue, Chocolate & Purple.',
    image: '/images/cat_2ft_bears.png',
    icon: '🧸',
  },
  {
    id: '3-feet-bears',
    name: '3 Feet Teddy Bears',
    description: 'Giant 91cm plush bears in Red Valentine, Sky Blue, Peach, Chocolate, T-Shirt & Luxury Cream.',
    image: '/images/cat_3ft_bears.png',
    icon: '🧸',
  },
  {
    id: '4-feet-bears',
    name: '4 Feet Teddy Bears',
    description: 'Life-size 122cm huggable bears in Luxury Brown, Beige, White, Purple, Peach & Honey Pot.',
    image: '/images/cat_4ft_bears.png',
    icon: '🧸',
  },
  {
    id: 'feet-bears',
    name: '5 Feet to 8 Feet Bears',
    description: 'Jumbo & Mammoth giant huggable teddy bears from 5 Feet to 8 Feet size.',
    image: '/images/hero_featured_teddy.png',
    icon: '👑',
  },
  {
    id: 'couple-offers',
    name: 'Special Couple Teddy Offers',
    description: 'Discounted couple pairs with FREE Premium Heart Pillow on every purchase!',
    image: '/images/couple_teddy_offer.png',
    icon: '💖',
  },
  {
    id: 'romantic-hearts',
    name: 'Heart Pillow Velvet Bears',
    description: 'Blush pink & crimson red bears holding soft velvet heart pillows for anniversaries.',
    image: '/images/red_love_bear.png',
    icon: '❤️',
  },
  {
    id: 'themed-costume',
    name: 'Doctor, Scholar & Costume Bears',
    description: 'Doctor bears with stethoscope, graduation cap scholars, birthday hat bears, and pandas.',
    image: '/images/panda_costume_bear.png',
    icon: '🎓',
  },
  {
    id: 'vintage-knits',
    name: 'Cable Knit Sweater & Scarf Bears',
    description: 'Classic plush bears wearing hand-knit wool sweaters, scarves, and ribbons.',
    image: '/images/classic_brown_bear.png',
    icon: '🧶',
  },
  {
    id: 'flowers-chocolates',
    name: 'Fresh Flowers & Chocolates',
    description: 'Red rose bouquets, Ferrero Rocher chocolate boxes, and luxury gift combos.',
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80',
    icon: '🌹',
  },
  {
    id: 'greeting-cards',
    name: 'Printed Greeting Cards',
    description: 'Custom birthday, anniversary, love, and thank-you pop-up printed greeting cards.',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
    icon: '💌',
  },
  {
    id: 'personalized-gifts',
    name: 'Personalized Photo Gifts',
    description: 'Custom photo mugs, LED heart lamps, engraved wooden plaques, and custom cushions.',
    image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80',
    icon: '🎁',
  },
];

// Clean Local Image Assets
const IMG_1FT = '/images/cat_1ft_bears.png';
const IMG_2FT = '/images/cat_2ft_bears.png';
const IMG_3FT = '/images/cat_3ft_bears.png';
const IMG_4FT = '/images/cat_4ft_bears.png';
const IMG_GIANT = '/images/hero_featured_teddy.png';

const IMG_BROWN = '/images/classic_brown_bear.png';
const IMG_PINK = '/images/pink_teddy_bear.png';
const IMG_WHITE = '/images/white_cream_bear.png';
const IMG_RED = '/images/red_love_bear.png';
const IMG_SKY_BLUE = '/images/sky_blue_bear.png';
const IMG_PURPLE = '/images/lavender_purple_bear.png';
const IMG_PANDA = '/images/panda_costume_bear.png';
const IMG_COUPLE = '/images/couple_teddy_offer.png';

// Fallback resolver based on size category & color
function getSizeAccurateProductImage(input: ProductInput): string {
  if (input.image) return input.image;

  // Category specific size images
  if (input.category === '1-feet-bears') return IMG_1FT;
  if (input.category === '2-feet-bears') return IMG_2FT;
  if (input.category === '3-feet-bears') return IMG_3FT;
  if (input.category === '4-feet-bears') return IMG_4FT;
  if (input.category === 'feet-bears') return IMG_GIANT;
  if (input.category === 'couple-offers' || input.isCoupleOffer) return IMG_COUPLE;

  const c = input.color.toLowerCase();
  if (c.includes('pink') || c.includes('peach')) return IMG_PINK;
  if (c.includes('white') || c.includes('cream')) return IMG_WHITE;
  if (c.includes('red') || c.includes('cherry')) return IMG_RED;
  if (c.includes('blue')) return IMG_SKY_BLUE;
  if (c.includes('purple') || c.includes('lavender')) return IMG_PURPLE;
  if (c.includes('panda') || c.includes('duck')) return IMG_PANDA;

  return IMG_BROWN;
}

// Helper to auto-generate full Product objects from minimal inputs
function defineProduct(input: ProductInput, index: number): Product {
  const slug = input.slug || input.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const sku = input.sku || `SKU-${input.id}`;
  const primaryImg = getSizeAccurateProductImage(input);
  
  // Secondary hover image based on color or size
  const secondaryImgs = [IMG_1FT, IMG_2FT, IMG_3FT, IMG_4FT, IMG_GIANT, IMG_PINK, IMG_WHITE, IMG_RED];
  const altImg = secondaryImgs[(index + 1) % secondaryImgs.length];

  const images = input.images && input.images.length > 0 ? input.images : [primaryImg, altImg];
  
  const shortDescription = input.shortDescription || `${input.sizeText} ${input.color} soft plush teddy bear.`;
  const rating = input.rating ?? Number((4.6 + ((index % 4) * 0.1)).toFixed(1));
  const reviewCount = input.reviewCount ?? (42 + (index * 4));
  const tags = input.tags || [input.sizeText, input.color, input.id, 'Plush Gift'];
  const details = input.details || [
    `Size: ${input.sizeText}`,
    `Color: ${input.color}`,
    `Material: Premium Washable Soft Velvet Fur`,
    `Filling: 100% Non-Toxic PP Cotton`,
    `Origin: Sadar Bazar, Delhi Store`
  ];

  return {
    id: input.id,
    sku,
    name: input.name,
    slug,
    category: input.category,
    color: input.color,
    sizeText: input.sizeText,
    price: input.price,
    originalPrice: input.originalPrice,
    images,
    description: input.description,
    shortDescription,
    rating,
    reviewCount,
    isBestseller: input.isBestseller,
    isNew: input.isNew,
    isCoupleOffer: input.isCoupleOffer,
    isPersonalized: input.isPersonalized,
    tags,
    variants: input.variants,
    reviews: input.reviews || [],
    details,
  };
}

// Minimal Raw Product List (60 Teddy Bears + Flowers, Chocolates & Personalized Gifts)
const RAW_PRODUCTS: ProductInput[] = [
  // ==================== 1 FEET BEARS (30cm Compact Size Scale) ====================
  { id: 'TB-001', name: 'Classic Brown Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Brown', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_1FT, description: 'Classic Brown Teddy Bear 1 Feet (30 cm). Soft compact plush material filled with 100% PP Cotton. Sitting style, washable.', isBestseller: true },
  { id: 'TB-002', name: 'Cute Pink Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Pink', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_PINK, description: 'Cute Pink Teddy Bear 1 Feet (30 cm). Ultra-soft compact plush fur fabric filled with premium PP Cotton.' },
  { id: 'TB-003', name: 'Snow White Teddy Bear 1 Feet', category: '1-feet-bears', color: 'White', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_WHITE, description: 'Pure Snow White Teddy Bear 1 Feet (30 cm). Made with compact plush white fur and hypoallergenic PP Cotton.' },
  { id: 'TB-004', name: 'Cherry Red Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Red', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_RED, description: 'Vibrant Cherry Red Teddy Bear 1 Feet (30 cm). Soft plush fur with PP Cotton filling.' },
  { id: 'TB-005', name: 'Honey Bear Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Golden', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_1FT, description: 'Honey Golden Teddy Bear 1 Feet (30 cm). Warm golden plush fabric stuffed with eco PP Cotton.' },
  { id: 'TB-006', name: 'Cream Hug Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Cream', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_WHITE, description: 'Soft Cream Hug Teddy Bear 1 Feet (30 cm). Light ivory cream plush finish.' },
  { id: 'TB-007', name: 'Blue Bow Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Sky Blue', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_SKY_BLUE, description: 'Sky Blue Bow Teddy Bear 1 Feet (30 cm). Light blue plush fur with cute neck bow.' },
  { id: 'TB-008', name: 'Lavender Love Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Lavender', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_PURPLE, description: 'Charming Lavender Love Teddy Bear 1 Feet (30 cm). Pastel purple lavender plush tone.' },
  { id: 'TB-009', name: 'Peach Heart Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Peach', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_PINK, description: 'Delicate Peach Heart Teddy Bear 1 Feet (30 cm). Warm peach shade plush fur.' },
  { id: 'TB-010', name: 'Chocolate Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Dark Brown', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_BROWN, description: 'Rich Dark Brown Chocolate Teddy Bear 1 Feet (30 cm). Standing posture with durable plush fabric.' },
  { id: 'TB-011', name: 'Rainbow Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Multicolor', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_1FT, description: 'Vibrant Rainbow Pastel Teddy Bear 1 Feet (30 cm). Multi-color plush tie-dye pattern.' },
  { id: 'TB-012', name: 'Duck Costume Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Yellow/White', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_PANDA, description: 'Duck Costume Teddy Bear 1 Feet (30 cm). Yellow and white duck hoodie suit on soft plush bear.', isNew: true },
  { id: 'TB-013', name: 'Red Heart Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Brown/Red', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_RED, description: 'Brown Red Heart Teddy Bear 1 Feet (30 cm). Brown plush fur bear holding a soft red plush heart.' },
  { id: 'TB-014', name: 'Little Gentleman Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Brown', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_BROWN, description: 'Little Gentleman Brown Teddy Bear 1 Feet (30 cm). Includes bow tie accessory.' },
  { id: 'TB-015', name: 'Little Princess Teddy Bear 1 Feet', category: '1-feet-bears', color: 'Pink/White', sizeText: '1 Feet (30 cm)', price: 450, originalPrice: 699, image: IMG_PINK, description: 'Little Princess Pink/White Teddy Bear 1 Feet (30 cm). Cute pink crown bow motif on white plush fur.' },

  // ==================== 2 FEET BEARS (61cm Medium Size Scale) ====================
  { id: 'TB-016', name: 'Classic 2ft Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Brown', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_2FT, description: 'Classic 2 Feet (61 cm) Brown Teddy Bear. Stuffed with high density PP Cotton inside washable plush fur.', isBestseller: true },
  { id: 'TB-017', name: 'Blush Pink Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Pink', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_PINK, description: 'Blush Pink Teddy Bear 2 Feet (61 cm). Sweet pastel pink plush coat filled with soft PP Cotton.' },
  { id: 'TB-018', name: 'Cream Hug Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Cream', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_WHITE, description: 'Ivory Cream Hug Teddy Bear 2 Feet (61 cm). Silky smooth cream plush fur.' },
  { id: 'TB-019', name: 'White Snow Teddy Bear 2 Feet', category: '2-feet-bears', color: 'White', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_2FT, description: 'White Snow Teddy Bear 2 Feet (61 cm). Pure snowy white plush fabric filled with clean PP Cotton.' },
  { id: 'TB-020', name: 'Red Love Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Red', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_RED, description: 'Red Love Teddy Bear 2 Feet (61 cm). Brilliant red plush fur filled with PP Cotton.' },
  { id: 'TB-021', name: 'Sky Blue Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Sky Blue', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_SKY_BLUE, description: 'Sky Blue Teddy Bear 2 Feet (61 cm). Soothing sky blue plush coat.' },
  { id: 'TB-022', name: 'Purple Bow Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Purple', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_PURPLE, description: 'Purple Bow Teddy Bear 2 Feet (61 cm). Royal purple plush fur bear with ribbon bow.' },
  { id: 'TB-023', name: 'Honey Pot Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Brown', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_BROWN, description: 'Honey Pot Teddy Bear 2 Feet (61 cm). Soft brown plush fur bear holding a cute honey pot motif.' },
  { id: 'TB-024', name: 'Chocolate Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Dark Brown', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_2FT, description: 'Chocolate Teddy Bear 2 Feet (61 cm). Deep dark brown standing bear.' },
  { id: 'TB-025', name: 'Peach Heart Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Peach', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_PINK, description: 'Peach Heart Teddy Bear 2 Feet (61 cm). Gentle peach plush shade.' },
  { id: 'TB-026', name: 'Pink T-Shirt Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Pink', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_PINK, description: 'Pink T-Shirt Teddy Bear 2 Feet (61 cm). Pink plush bear wearing a cute mini t-shirt.' },
  { id: 'TB-027', name: 'Brown Bow Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Brown', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_BROWN, description: 'Brown Bow Teddy Bear 2 Feet (61 cm). Rich brown plush bear with checkered neck bow ribbon.' },
  { id: 'TB-028', name: 'Cream Love Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Cream', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_WHITE, description: 'Cream Love Teddy Bear 2 Feet (61 cm). Velvet cream fur bear with embroidered heart details.' },
  { id: 'TB-029', name: 'Red Bow Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Red', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_RED, description: 'Red Bow Teddy Bear 2 Feet (61 cm). Standing posture red plush fur bear with silk bow.' },
  { id: 'TB-030', name: 'Cute Couple Teddy Bear 2 Feet', category: '2-feet-bears', color: 'Brown/Pink', sizeText: '2 Feet (61 cm)', price: 550, originalPrice: 899, image: IMG_COUPLE, description: 'Cute Couple Teddy Bear 2 Feet (61 cm). Dual tone brown & pink couple design.', isBestseller: true },

  // ==================== 3 FEET BEARS (91cm Large Size Scale) ====================
  { id: 'TB-031', name: 'Premium 3ft Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Brown', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_3FT, description: 'Premium 3 Feet (91 cm) Brown Teddy Bear. Standing posture made with high grade fluffy fur fabric.', isBestseller: true },
  { id: 'TB-032', name: 'Giant Pink Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Pink', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_PINK, description: 'Giant Pink Teddy Bear 3 Feet (91 cm). Ultra huggable soft pink plush fur bear.' },
  { id: 'TB-033', name: 'Cream Giant Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Cream', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_WHITE, description: 'Cream Giant Teddy Bear 3 Feet (91 cm). Warm ivory cream plush coat.' },
  { id: 'TB-034', name: 'White Giant Teddy Bear 3 Feet', category: '3-feet-bears', color: 'White', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_3FT, description: 'White Giant Teddy Bear 3 Feet (91 cm). Snowy white plush bear stuffed with soft cotton.' },
  { id: 'TB-035', name: 'Red Valentine Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Red', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_RED, description: 'Red Valentine Teddy Bear 3 Feet (91 cm). Deep red fur material stuffed with PP Cotton.', isBestseller: true },
  { id: 'TB-036', name: 'Chocolate Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Dark Brown', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_BROWN, description: 'Chocolate Teddy Bear 3 Feet (91 cm). Dark brown plush fur sitting bear.' },
  { id: 'TB-037', name: 'Sky Blue Giant Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Sky Blue', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_SKY_BLUE, description: 'Sky Blue Giant Teddy Bear 3 Feet (91 cm). Beautiful sky blue plush shade.' },
  { id: 'TB-038', name: 'Purple Love Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Purple', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_PURPLE, description: 'Purple Love Teddy Bear 3 Feet (91 cm). Majestic purple plush bear.' },
  { id: 'TB-039', name: 'Peach Giant Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Peach', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_PINK, description: 'Peach Giant Teddy Bear 3 Feet (91 cm). Soft peach plush texture.' },
  { id: 'TB-040', name: 'Honey Bear Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Brown', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_BROWN, description: 'Honey Bear Teddy Bear 3 Feet (91 cm). Warm honey brown fur fabric.' },
  { id: 'TB-041', name: 'T-Shirt Giant Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Brown/White', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_3FT, description: 'T-Shirt Giant Teddy Bear 3 Feet (91 cm). Brown bear wearing a cute white cotton t-shirt.' },
  { id: 'TB-042', name: 'Heart Holding Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Brown/Red', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_RED, description: 'Heart Holding Teddy Bear 3 Feet (91 cm). Brown plush bear holding a red heart.' },
  { id: 'TB-043', name: 'Pink Bow Giant Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Pink', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_PINK, description: 'Pink Bow Giant Teddy Bear 3 Feet (91 cm). Soft baby pink plush bear with neck bow.' },
  { id: 'TB-044', name: 'Blue Bow Giant Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Blue', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_SKY_BLUE, description: 'Blue Bow Giant Teddy Bear 3 Feet (91 cm). Royal blue plush shade with ribbon bow.' },
  { id: 'TB-045', name: 'Luxury Cream Teddy Bear 3 Feet', category: '3-feet-bears', color: 'Cream', sizeText: '3 Feet (91 cm)', price: 649, originalPrice: 999, image: IMG_WHITE, description: 'Luxury Cream Teddy Bear 3 Feet (91 cm). High grade fur standing bear.' },

  // ==================== 4 FEET BEARS (122cm Life-Size Scale) ====================
  { id: 'TB-046', name: 'Luxury 4ft Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Brown', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_4FT, description: 'Luxury 4 Feet (122 cm) Brown Fur Teddy Bear. Life-size standing posture stuffed with premium PP Cotton.', isBestseller: true },
  { id: 'TB-047', name: 'Giant Pink Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Pink', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_PINK, description: 'Giant Pink Teddy Bear 4 Feet (122 cm). Soft pink plush coat in life-size standing posture.' },
  { id: 'TB-048', name: 'Cream Giant Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Cream', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_WHITE, description: 'Cream Giant Teddy Bear 4 Feet (122 cm). Silky ivory cream plush coat.' },
  { id: 'TB-049', name: 'Beige Giant Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Beige', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_4FT, description: 'Beige Giant Teddy Bear 4 Feet (122 cm). Elegant beige shade plush bear.' },
  { id: 'TB-050', name: 'Snow White Teddy Bear 4 Feet', category: '4-feet-bears', color: 'White', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_WHITE, description: 'Snow White Teddy Bear 4 Feet (122 cm). Pure snow white standing plush bear.' },
  { id: 'TB-051', name: 'Chocolate Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Dark Brown', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_BROWN, description: 'Chocolate Teddy Bear 4 Feet (122 cm). Deep dark brown plush fur bear in standing style.', isBestseller: true },
  { id: 'TB-052', name: 'Red Love Giant Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Red', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_RED, description: 'Red Love Giant Teddy Bear 4 Feet (122 cm). Passionate red fur standing bear.' },
  { id: 'TB-053', name: 'Sky Blue Giant Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Sky Blue', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_SKY_BLUE, description: 'Sky Blue Giant Teddy Bear 4 Feet (122 cm). Standing posture sky blue plush bear.' },
  { id: 'TB-054', name: 'Purple Giant Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Purple', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_PURPLE, description: 'Purple Giant Teddy Bear 4 Feet (122 cm). Rich purple plush standing bear.' },
  { id: 'TB-055', name: 'Peach Giant Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Peach', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_PINK, description: 'Peach Giant Teddy Bear 4 Feet (122 cm). Gentle peach tone standing plush bear.' },
  { id: 'TB-056', name: 'Honey Pot Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Brown', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_4FT, description: 'Honey Pot Teddy Bear 4 Feet (122 cm). Brown fur standing bear stuffed with soft cotton.' },
  { id: 'TB-057', name: 'Heart Pillow Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Brown/Red', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_RED, description: 'Heart Pillow Teddy Bear 4 Feet (122 cm). Brown plush standing bear holding red heart.' },
  { id: 'TB-058', name: 'Pink Bow Giant Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Pink', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_PINK, description: 'Pink Bow Giant Teddy Bear 4 Feet (122 cm). Standing posture pink plush bear with bow.' },
  { id: 'TB-059', name: 'Blue Bow Giant Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Blue', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_SKY_BLUE, description: 'Blue Bow Giant Teddy Bear 4 Feet (122 cm). Standing posture royal blue plush bear.' },
  { id: 'TB-060', name: 'Premium Cream Teddy Bear 4 Feet', category: '4-feet-bears', color: 'Cream', sizeText: '4 Feet (122 cm)', price: 999, originalPrice: 1499, image: IMG_WHITE, description: 'Premium Cream Teddy Bear 4 Feet (122 cm). Standing posture luxury cream fur.', isBestseller: true },

  // ==================== GIANT 5FT - 8FT BEARS (Jumbo Mammoth Scale) ====================
  { id: 'TEDDY-5FT', name: '5 Feet Jumbo Passion Red Teddy Bear', category: 'feet-bears', color: 'Red', sizeText: '5 Feet', price: 800, originalPrice: 1299, image: IMG_RED, description: 'Jumbo 5 Feet passion red plush teddy bear! Extra huggable poly-fill with neck bow.', isBestseller: true },
  { id: 'TEDDY-6FT', name: '6 Feet Giant Life-Size Ivory Cream Teddy Bear', category: 'feet-bears', color: 'Ivory Cream', sizeText: '6 Feet', price: 1000, originalPrice: 1699, image: IMG_WHITE, description: 'Mammoth 6 Feet life-size teddy bear! Fluffy plush fur with giant huggable arms.', isBestseller: true },
  { id: 'TEDDY-7FT', name: '7 Feet Royal Giant Soft Teddy Bear', category: 'feet-bears', color: 'Blush Pink', sizeText: '7 Feet', price: 1450, originalPrice: 2200, image: IMG_PINK, description: 'Enormous 7 Feet Royal Giant Teddy Bear for grand room decor & birthday surprises.' },
  { id: 'TEDDY-8FT', name: '8 Feet Supreme Mammoth Giant Teddy Bear', category: 'feet-bears', color: 'Honey Brown', sizeText: '8 Feet', price: 1900, originalPrice: 2999, image: IMG_GIANT, description: '8 Feet Supreme Mammoth Giant Bear! Largest teddy bear available with satin bow.', isBestseller: true },

  // ==================== SPECIAL COUPLE OFFERS ====================
  { id: 'TEDDY-COUPLE-1', name: 'Couple Teddy Offer 1: Perfect Pair (2.5 Feet Each)', category: 'couple-offers', color: 'Pink & Cream Pair', sizeText: '2.5 Feet Each Pair', price: 899, originalPrice: 1399, image: IMG_COUPLE, description: '2 Soft Teddy Bears (2.5 Feet Pink + 2.5 Feet Cream) + FREE Premium Red "Love" Heart Pillow!', isBestseller: true, isCoupleOffer: true },
  { id: 'TEDDY-COUPLE-2', name: 'Couple Teddy Offer 2: Double the Love (3 Feet Sweater Pair)', category: 'couple-offers', color: 'Cream & Brown Pair', sizeText: '3 Feet Each Pair', price: 1199, originalPrice: 1799, image: IMG_COUPLE, description: '2 Sweater Bears (3ft Cream Pink Sweater + 3ft Brown Grey Sweater) + FREE Heart Pillow!', isBestseller: true, isCoupleOffer: true },
  { id: 'TEDDY-COUPLE-3', name: 'Couple Teddy Offer 3: Giant Combo (6 Feet + 4 Feet)', category: 'couple-offers', color: 'Cream & Pink Duo', sizeText: '6 Feet + 4 Feet Pair', price: 1450, originalPrice: 2499, image: IMG_COUPLE, description: '1 Giant 6 Feet Ivory Cream Bear + 1 4 Feet Pink Bear + FREE Premium Red Heart Pillow!', isBestseller: true, isCoupleOffer: true },

  // ==================== FLOWERS & CHOCOLATES ====================
  { id: 'GIFT-FLOWER-1', name: 'Luxurious 50 Red Roses Velvet Bouquet', category: 'flowers-chocolates', color: 'Crimson Red', sizeText: '50 Red Roses Bouquet', price: 999, originalPrice: 1499, image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80', description: 'Freshly handpicked 50 Crimson Red Roses wrapped in luxury golden parchment paper with satin bow tie.', isBestseller: true },
  { id: 'GIFT-CHOCO-1', name: 'Ferrero Rocher & Swiss Chocolate Celebration Box', category: 'flowers-chocolates', color: 'Gold & Chocolate', sizeText: '24 Pieces Premium Box', price: 849, originalPrice: 1199, image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=800&q=80', description: '24 Pieces rich hazelnut Ferrero Rocher & imported Swiss pralines in a gold gift trunk.' },

  // ==================== GREETING CARDS ====================
  { id: 'GIFT-CARD-1', name: 'Handcrafted 3D Pop-Up Love Greeting Card', category: 'greeting-cards', color: 'Rose Red', sizeText: 'Standard A5 Pop-Up Card', price: 199, originalPrice: 349, image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80', description: 'Intricate 3D laser-cut pop-up heart greeting card with gold foil envelope and custom message print.' },

  // ==================== PERSONALIZED GIFTS ====================
  { id: 'GIFT-PHOTO-1', name: 'Personalized 3D LED Heart Acrylic Lamp', category: 'personalized-gifts', color: 'Warm Gold LED', sizeText: '7 Inches LED Lamp', price: 799, originalPrice: 1299, image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80', description: 'Custom engraved acrylic LED photo lamp with warm gold ambient light base and adapter.', isPersonalized: true, isBestseller: true }
];

// Automatically process and export all products
export const PRODUCTS: Product[] = RAW_PRODUCTS.map(defineProduct);
