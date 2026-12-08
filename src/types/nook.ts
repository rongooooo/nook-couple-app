export type PartnerId = 'maya' | 'alex';

export type ActiveModal =
  | null
  | 'play'
  | 'kitchen'
  | 'doodle'
  | 'shop'
  | 'care'
  | 'plus';

export type MoodId = 'cozy' | 'missing' | 'rough' | 'hungry' | 'pouty';

export type ChapterId = 'studio-nook' | 'starlit-balcony' | 'kyoto-rain-loft';

export type MochiStageId = 1 | 2 | 3 | 4;

export type WeatherKind = 'sunny' | 'golden' | 'rainy' | 'starry';

export interface PartnerProfile {
  id: PartnerId;
  name: string;
  nickname: string;
  city: string;
  localTimeLabel: string;
  weather: WeatherKind;
  temperature: string;
  currentMood: MoodId;
  moodUpdatedAt: string;
  avatarBg: string;
  accentColor: string;
  comfortFood: string;
  /** Live room coordinates in percentages (12..88 x, 56..86 y) */
  pos: { x: number; y: number };
  speechBubble: string | null;
}

export interface RoomDecorItem {
  id: string;
  name: string;
  description: string;
  costSunlight: number;
  category: 'room' | 'mochi';
  slot:
    | 'rug'
    | 'plant'
    | 'lights'
    | 'tea'
    | 'vinyl'
    | 'mochi-hat';
  badge?: string;
}

export interface SurpriseDropItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  priceUsd: number;
  kind: 'surprise' | 'peace-offering';
  icon: string;
  roomVisual: 'rose-vase' | 'lantern-jar' | 'boba-iou' | 'blanket-fort' | 'white-flag';
  recipientHeadline: string;
  defaultNote: string;
}

export interface PlacedGift {
  id: string;
  dropId: string;
  fromPartner: PartnerId;
  toPartner: PartnerId;
  note: string;
  sentAt: string;
  openedAt: string | null;
  forgivenStatus?: 'pending' | 'forgiven' | 'teased';
}

export interface IouCoupon {
  id: string;
  title: string;
  fromPartner: PartnerId;
  toPartner: PartnerId;
  note: string;
  icon: string;
  redeemedAt: string | null;
}

export interface MemoryKeepsake {
  id: string;
  title: string;
  dateLabel: string;
  note: string;
  icon: 'sprout' | 'heart' | 'gift' | 'prompt' | 'moon' | 'rose' | 'radio' | 'noodle';
  accent: string;
  source: 'coop' | 'prompt' | 'gift' | 'goodnight' | 'milestone' | 'mindsync' | 'kitchen';
}

export interface PromptAnswer {
  partnerId: PartnerId;
  text: string;
  submittedAt: string;
}

export interface DailyPromptEntry {
  id: string;
  dayNumber: number;
  question: string;
  theme: string;
  answers: Partial<Record<PartnerId, PromptAnswer>>;
  rewardClaimed: boolean;
}

/** Mind Sync (Wavelength-style psychic duel) */
export interface MindSyncRound {
  id: string;
  leftLabel: string;
  rightLabel: string;
  setter: PartnerId;
  guesser: PartnerId;
  /** Secret bullseye target 12..88 */
  targetValue: number;
  clue: string | null;
  guessValue: number | null;
  score: number | null;
  verdict: string | null;
  completedAt: string | null;
}

/** Midnight Kitchen (2-Step Co-op Timing Cooking) */
export interface KitchenSession {
  phase: 'idle' | 'awaiting-partner' | 'done';
  starter: PartnerId | null;
  starterIngredients: string[];
  starterTimingScore: number; // 0..100
  finisher: PartnerId | null;
  finisherTopping: string | null;
  finisherTimingScore: number;
  lastDish: CookedDish | null;
}

export interface CookedDish {
  id: string;
  name: string;
  emoji: string;
  stars: 1 | 2 | 3 | 4 | 5;
  isCursed: boolean;
  ingredients: string[];
  mochiReview: string;
  cookedAt: string;
}

/** Doodle & iOS Lock Screen Widget */
export interface DoodleNote {
  id: string;
  author: PartnerId;
  imageDataUrl: string | null;
  caption: string;
  sticker: string;
  createdAt: string;
}

export interface FridgeMagnet {
  id: string;
  text: string;
  category: 'date' | 'countdown' | 'todo';
  color: string;
  done: boolean;
  author: PartnerId;
}

export interface MochiCareState {
  fedBy: Record<PartnerId, boolean>;
  synergyCompletedToday: boolean;
  lastSynergyAt: string | null;
  moodLabel: string;
  petCount: number;
}

export interface GoodnightState {
  tuckedIn: Record<PartnerId, boolean>;
  lightsOff: boolean;
  streakAwardedTonight: boolean;
}

export interface CouplePlusState {
  isPro: boolean;
  plan: 'monthly' | 'annual' | null;
  giftedBy: PartnerId | null;
  activatedAt: string | null;
  partnerCelebrationSeen: boolean;
  streakShields: number;
}

export interface ToastNotice {
  id: string;
  title: string;
  subtitle?: string;
  tone: 'warm' | 'synergy' | 'plus' | 'gentle';
}

export interface CoupleState {
  coupleId: string;
  inviteCode: string;
  coupleName: string;
  daysTogether: number;
  nextMeetDays: number;
  isLdrMode: boolean;
  streakCount: number;
  sunlightBalance: number;
  bondXp: number;
  psychicSyncAvg: number;
  activeChapter: ChapterId;
  partners: Record<PartnerId, PartnerProfile>;
  mochi: MochiCareState;
  goodnight: GoodnightState;
  ownedDecorIds: string[];
  placedDecorIds: string[];
  /** Custom user-dragged coordinates for placed decor items */
  decorOffsets: Record<string, { x: number; y: number }>;
  gifts: PlacedGift[];
  coupons: IouCoupon[];
  keepsakes: MemoryKeepsake[];
  prompts: DailyPromptEntry[];
  activePromptIndex: number;
  mindSync: MindSyncRound;
  mindSyncHistory: MindSyncRound[];
  kitchen: KitchenSession;
  cookbook: CookedDish[];
  doodles: DoodleNote[];
  fridgeMagnets: FridgeMagnet[];
  couplePlus: CouplePlusState;
  lastPartnerPing: {
    from: PartnerId;
    message: string;
    timestamp: string;
  } | null;
}

export interface MochiStageMeta {
  stage: MochiStageId;
  name: string;
  minXp: number;
  maxXp: number | null;
  subtitle: string;
}
