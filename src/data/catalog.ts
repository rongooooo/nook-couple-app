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
    subtitle: 'A sleepy little seed warmed by your daily check-ins',
  },
  {
    stage: 2,
    name: 'Cozy Kitten',
    minXp: 100,
    maxXp: 249,
    subtitle: 'Purrs softly whenever both of you visit the Nook',
  },
  {
    stage: 3,
    name: 'Scarf & Lantern Cat',
    minXp: 250,
    maxXp: 449,
    subtitle: 'Keeps a tiny warm lantern lit between your two cities',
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
    subtitle: 'Sunbeams, oat walls & a warm window seat',
    unlockRequirement: 'Lv. 1 • Starter Home',
    minXp: 0,
    swatch: '#F3DFC8',
  },
  {
    id: 'starlit-balcony',
    name: 'Starlit Balcony',
    subtitle: 'Evening breeze, terrace plants & string lights',
    unlockRequirement: 'Lv. 2 • 150 Bond XP',
    minXp: 150,
    swatch: '#4C527D',
  },
  {
    id: 'kyoto-rain-loft',
    name: 'Kyoto Rain Loft',
    subtitle: 'Cedar beams, tatami warmth & gentle rain on glass',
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
    partnerNudge: 'is feeling cozy and settled in the Nook.',
  },
  {
    id: 'missing',
    label: 'Missing You',
    shortLabel: 'Missing You',
    emoji: '🌙',
    tint: 'bg-[#EEF0FA] text-[#444A7A]',
    border: 'border-[#D1D6EE]',
    partnerNudge: 'is missing you a little extra right now.',
  },
  {
    id: 'hungry',
    label: 'Craving Snacks',
    shortLabel: 'Hungry',
    emoji: '🧋',
    tint: 'bg-[#FDF0E9] text-[#A44D2D]',
    border: 'border-[#F2C7B3]',
    partnerNudge: 'is craving something sweet — hint hint.',
  },
  {
    id: 'rough',
    label: 'Rough Day',
    shortLabel: 'Rough Day',
    emoji: '🌧️',
    tint: 'bg-[#E9EEF2] text-[#455A6B]',
    border: 'border-[#C5D3DE]',
    isStormy: true,
    partnerNudge: 'had a rough day. A little warmth would go a long way.',
  },
  {
    id: 'pouty',
    label: 'Pouty / Mad',
    shortLabel: 'Pouty',
    emoji: '🌩️',
    tint: 'bg-[#F8EAEF] text-[#8B425B]',
    border: 'border-[#E7C2CF]',
    isStormy: true,
    partnerNudge: 'is wrapped in a blanket burrito — handle with gentle care!',
  },
];

export const ROOM_DECOR_CATALOG: RoomDecorItem[] = [
  {
    id: 'woven-rug',
    name: 'Oatmeal Woven Rug',
    description: 'Hand-tufted cream & terracotta rug right under Mochi.',
    costSunlight: 35,
    category: 'room',
    slot: 'rug',
    badge: 'Cozy Favorite',
  },
  {
    id: 'monstera-plant',
    name: 'Sunlit Monstera',
    description: 'A thriving corner monstera in a speckled ceramic pot.',
    costSunlight: 45,
    category: 'room',
    slot: 'plant',
  },
  {
    id: 'fairy-lights',
    name: 'Warm Fairy Lights',
    description: 'Twinkling amber bulbs draped gently across the wall.',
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
    id: 'glass-dome-rose',
    name: 'Glass-Dome Rose',
    tagline: 'Peace Offering • Stays on your windowsill forever',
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
    id: 'firefly-jar',
    name: 'Midnight Firefly Jar',
    tagline: 'Secret Surprise • Warm twilight magic',
    description:
      'A bottle of soft golden fireflies that illuminates the Nook whenever you miss each other.',
    priceUsd: 1.99,
    kind: 'surprise',
    icon: '✨',
    roomVisual: 'lantern-jar',
    recipientHeadline: 'A jar of pocket starlight, just for you',
    defaultNote: 'Saved a little golden light for the next time you stay up late.',
  },
  {
    id: 'craving-boba-iou',
    name: 'Comfort Craving IOU',
    tagline: 'Thoughtful Win • Pulls their saved favorite treat',
    description:
      'Sends an adorable wrapped snack surprise + an IOU promise for their favorite comfort treat on our next date.',
    priceUsd: 2.99,
    kind: 'peace-offering',
    icon: '🧋',
    roomVisual: 'boba-iou',
    recipientHeadline: 'One guilt-free comfort treat, on me',
    defaultNote: 'Next Brown Sugar Boba run is 100% on me. No arguing allowed.',
  },
  {
    id: 'blanket-fort-pass',
    name: 'Instant Blanket Fort',
    tagline: 'Hero Care Drop • Cozy fort + Movie Night invite',
    description:
      'Transforms the Nook into a fairy-lit blanket fort and invites your partner to a cozy movie night.',
    priceUsd: 3.99,
    kind: 'peace-offering',
    icon: '⛺',
    roomVisual: 'blanket-fort',
    recipientHeadline: 'Blanket fort is built — movie night tonight?',
    defaultNote: 'Snacks ready, pillows stacked. You pick the movie tonight.',
  },
];
