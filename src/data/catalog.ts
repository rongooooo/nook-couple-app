import type {
  ChapterId,
  MochiStageMeta,
  MoodId,
  RoomDecorItem,
  SurpriseDropItem,
} from '../types/nook';

export const MOCHI_STAGES: MochiStageMeta[] = [
  {
    stage: 1,
    name: 'Dewdrop Sproutling',
    minXp: 0,
    maxXp: 99,
    subtitle: 'A sleepy seed warmed by your games & midnight snacks',
  },
  {
    stage: 2,
    name: 'Cozy Kitten',
    minXp: 100,
    maxXp: 249,
    subtitle: 'Chases yarn balls & purrs whenever both of you visit',
  },
  {
    stage: 3,
    name: 'Scarf & Lantern Cat',
    minXp: 250,
    maxXp: 449,
    subtitle: 'Keeps a warm amber lantern glowing between your two cities',
  },
  {
    stage: 4,
    name: 'Moonlit Guardian',
    minXp: 450,
    maxXp: null,
    subtitle: 'A luminous spirit watching over every shared chapter',
  },
];

export function getMochiStage(bondXp: number): MochiStageMeta {
  if (bondXp >= 450) return MOCHI_STAGES[3];
  if (bondXp >= 250) return MOCHI_STAGES[2];
  if (bondXp >= 100) return MOCHI_STAGES[1];
  return MOCHI_STAGES[0];
}

export interface ChapterMeta {
  id: ChapterId;
  name: string;
  subtitle: string;
  unlockRequirement: string;
  minXp: number;
  requiresPlus?: boolean;
  swatch: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'studio-nook',
    name: 'Studio Nook',
    subtitle: 'Sunbeams, oak floorboards & cozy mischief',
    unlockRequirement: 'Lv. 1 • Starter Home',
    minXp: 0,
    swatch: '#F3DFC8',
  },
  {
    id: 'starlit-balcony',
    name: 'Starlit Balcony',
    subtitle: 'Evening breeze, terrace plants & glowing stars',
    unlockRequirement: 'Lv. 2 • 150 Bond XP',
    minXp: 150,
    swatch: '#4C527D',
  },
  {
    id: 'kyoto-rain-loft',
    name: 'Kyoto Rain Loft',
    subtitle: 'Cedar beams, tatami warmth & rain on glass',
    unlockRequirement: 'Couple Plus Exclusive',
    minXp: 0,
    requiresPlus: true,
    swatch: '#7B9382',
  },
];

export interface MoodMeta {
  id: MoodId;
  label: string;
  shortLabel: string;
  emoji: string;
  tint: string;
  border: string;
  isStormy?: boolean;
  partnerNudge: string;
}

export const MOODS: MoodMeta[] = [
  {
    id: 'cozy',
    label: 'Cozy & Warm',
    shortLabel: 'Cozy',
    emoji: '☕',
    tint: 'bg-[#FBF1E4] text-[#7A5438]',
    border: 'border-[#EBD2B4]',
    partnerNudge: 'is vibing cozily in the Nook.',
  },
  {
    id: 'missing',
    label: 'Missing You',
    shortLabel: 'Missing You',
    emoji: '🌙',
    tint: 'bg-[#EEF0FA] text-[#444A7A]',
    border: 'border-[#D1D6EE]',
    partnerNudge: 'is missing you extra hard right now.',
  },
  {
    id: 'hungry',
    label: 'Craving Snacks',
    shortLabel: 'Hungry',
    emoji: '🧋',
    tint: 'bg-[#FDF0E9] text-[#A44D2D]',
    border: 'border-[#F2C7B3]',
    partnerNudge: 'is hungry — start Midnight Kitchen together!',
  },
  {
    id: 'rough',
    label: 'Rough Day',
    shortLabel: 'Rough Day',
    emoji: '🌧️',
    tint: 'bg-[#E9EEF2] text-[#455A6B]',
    border: 'border-[#C5D3DE]',
    isStormy: true,
    partnerNudge: 'had a rough day. Deploy a Care Package!',
  },
  {
    id: 'pouty',
    label: 'Pouty / Mad',
    shortLabel: 'Pouty',
    emoji: '🌩️',
    tint: 'bg-[#F8EAEF] text-[#8B425B]',
    border: 'border-[#E7C2CF]',
    isStormy: true,
    partnerNudge: 'is in DEFCON 1 Blanket Burrito mode! Handle w/ care.',
  },
];

export const ROOM_DECOR_CATALOG: RoomDecorItem[] = [
  {
    id: 'woven-rug',
    name: 'Oatmeal Woven Rug',
    description: 'Hand-tufted cream & terracotta rug for the living room.',
    costSunlight: 35,
    category: 'room',
    slot: 'rug',
    badge: 'Cozy Favorite',
  },
  {
    id: 'monstera-plant',
    name: 'Sunlit Monstera',
    description: 'A leafy monstera in a speckled terracotta pot.',
    costSunlight: 45,
    category: 'room',
    slot: 'plant',
  },
  {
    id: 'fairy-lights',
    name: 'Warm Fairy Lights',
    description: 'Twinkling amber bulbs draped gently across the ceiling.',
    costSunlight: 55,
    category: 'room',
    slot: 'lights',
    badge: 'Glows at Night',
  },
  {
    id: 'tea-set',
    name: 'Chamomile Tea Tray',
    description: 'Two steaming stoneware mugs waiting on the side table.',
    costSunlight: 40,
    category: 'room',
    slot: 'tea',
  },
  {
    id: 'vinyl-corner',
    name: 'Lo-Fi Vinyl Player',
    description: 'Spinning warm Sunday records beside your window.',
    costSunlight: 65,
    category: 'room',
    slot: 'vinyl',
  },
  {
    id: 'mochi-beret',
    name: 'Acorn Felt Beret',
    description: 'A tiny hand-stitched beret for Mochi to wear proudly.',
    costSunlight: 30,
    category: 'mochi',
    slot: 'mochi-hat',
    badge: 'Mochi Wear',
  },
];

export const SURPRISE_DROP_CATALOG: SurpriseDropItem[] = [
  {
    id: 'white-flag-mochi',
    name: 'White Flag Mochi',
    tagline: 'Playful Peace Treaty • Interactive Forgive Buttons',
    description:
      'Mochi waddles over waving a white flag + chocolates! Your partner gets playful "Forgive (for now)" or "Try harder 😤" buttons.',
    priceUsd: 1.99,
    kind: 'peace-offering',
    icon: '🏳️',
    roomVisual: 'white-flag',
    recipientHeadline: 'Mochi brings a formal peace treaty & chocolates',
    defaultNote: 'I surrender unconditionally. Can I trade you hugs & snacks for a truce?',
  },
  {
    id: 'glass-dome-rose',
    name: 'Glass-Dome Rose',
    tagline: 'Permanent Keepsake • Stays on your Windowsill',
    description:
      'Lands wrapped with a silk ribbon. When opened, a glowing rose takes a permanent spot on your windowsill.',
    priceUsd: 1.99,
    kind: 'peace-offering',
    icon: '🌹',
    roomVisual: 'rose-vase',
    recipientHeadline: 'A glowing rose for your windowsill',
    defaultNote: 'No matter how loud the day gets, I am always on your side.',
  },
  {
    id: 'craving-boba-iou',
    name: 'Comfort Craving IOU',
    tagline: 'Redeemable Coupon • Pulls their saved favorite treat',
    description:
      'Sends a wrapped treat + a redeemable Real-Life IOU Coupon stored in their Coupon Wallet.',
    priceUsd: 2.99,
    kind: 'peace-offering',
    icon: '🧋',
    roomVisual: 'boba-iou',
    recipientHeadline: 'One guilt-free comfort treat, on me',
    defaultNote: 'Next Brown Sugar Boba run is 100% on me. Tap Redeem anytime!',
  },
  {
    id: 'blanket-fort-pass',
    name: 'Instant Blanket Fort',
    tagline: 'Room Transformation • Fairy-lit fort + Movie Night',
    description:
      'Transforms the Nook into a fairy-lit blanket fort and sends a one-tap Movie Night invite.',
    priceUsd: 3.99,
    kind: 'peace-offering',
    icon: '⛺',
    roomVisual: 'blanket-fort',
    recipientHeadline: 'Blanket fort built — movie night tonight?',
    defaultNote: 'Snacks ready, pillows stacked. You pick the movie tonight.',
  },
  {
    id: 'firefly-jar',
    name: 'Midnight Firefly Jar',
    tagline: 'Secret Surprise • Floating room starlight',
    description:
      'Releases soft golden fireflies that drift across the Nook whenever you miss each other.',
    priceUsd: 1.99,
    kind: 'surprise',
    icon: '✨',
    roomVisual: 'lantern-jar',
    recipientHeadline: 'A jar of pocket starlight, just for you',
    defaultNote: 'Saved a little golden light for the next time you stay up late.',
  },
];

/** Mind Sync (Wavelength-style) curated couple spectrums */
export interface MindSyncSpectrum {
  left: string;
  right: string;
  sampleClues: string[];
}

export const MIND_SYNC_SPECTRUMS: MindSyncSpectrum[] = [
  {
    left: 'Totally Forgivable',
    right: 'Sleeping on the Couch',
    sampleClues: [
      'Eating the last fry without asking',
      'Watching our show ahead by 1 episode',
      'Saying "I don’t care" for dinner then vetoing 5 places',
    ],
  },
  {
    left: '100% Cozy Chill',
    right: 'Pure Chaotic Energy',
    sampleClues: [
      '3AM Ikea trip for meatballs',
      'Rainy Sunday blanket burrito',
      'Spontaneous airport ticket with zero plan',
    ],
  },
  {
    left: 'Green Flag 💚',
    right: 'Unhinged Red Flag 🚩',
    sampleClues: [
      'Texts "home safe?" every single time',
      'Claps when the plane lands',
      'Bites string cheese instead of peeling it',
    ],
  },
  {
    left: '0% Us',
    right: '100% Us Lore',
    sampleClues: [
      'Sending 14 TikToks at midnight then saying goodnight',
      'Sharing one iced coffee and pretending it’s enough',
      'Rating every dog we walk past out of 10',
    ],
  },
  {
    left: 'Budget Cute Date',
    right: 'Main Character Splurge',
    sampleClues: [
      '7-Eleven parking lot ramen',
      'Sunset rooftop pasta in Kyoto',
      'Bookstore wander + boba',
    ],
  },
];

/** Midnight Kitchen Ingredients & Toppings */
export interface KitchenIngredient {
  id: string;
  name: string;
  emoji: string;
  vibe: 'savory' | 'sweet' | 'chaos';
}

export const KITCHEN_BASES: KitchenIngredient[] = [
  { id: 'ramen', name: 'Tonkotsu Ramen', emoji: '🍜', vibe: 'savory' },
  { id: 'matcha', name: 'Matcha Cream', emoji: '🍵', vibe: 'sweet' },
  { id: 'dumpling', name: 'Crispy Dumplings', emoji: '🥟', vibe: 'savory' },
  { id: 'pancake', name: 'Soufflé Pancake', emoji: '🥞', vibe: 'sweet' },
  { id: 'pickles', name: 'Jar of Pickles', emoji: '🥒', vibe: 'chaos' },
  { id: 'cheese', name: 'Midnight Cheese', emoji: '🧀', vibe: 'savory' },
];

export const KITCHEN_TOPPINGS: KitchenIngredient[] = [
  { id: 'soft-egg', name: 'Jammy Soft Egg', emoji: '🥚', vibe: 'savory' },
  { id: 'boba', name: 'Brown Sugar Boba', emoji: '🧋', vibe: 'sweet' },
  { id: 'chili', name: 'Volcano Chili Oil', emoji: '🌶️', vibe: 'savory' },
  { id: 'strawberry', name: 'Fresh Strawberries', emoji: '🍓', vibe: 'sweet' },
  { id: 'glitter', name: 'Mystery Midnight Dust', emoji: '✨', vibe: 'chaos' },
];
