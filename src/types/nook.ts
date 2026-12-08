export type PartnerId = 'maya' | 'alex';

export type AppTab = 'nook' | 'prompt' | 'shop' | 'world';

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
    | 'mochi-hat'
    | 'mochi-scarf';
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
  roomVisual: 'rose-vase' | 'lantern-jar' | 'boba-iou' | 'blanket-fort' | 'matcha-box';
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
}

export interface MemoryKeepsake {
  id: string;
  title: string;
  dateLabel: string;
  note: string;
  icon: 'sprout' | 'heart' | 'gift' | 'prompt' | 'moon' | 'rose';
  accent: string;
  source: 'coop' | 'prompt' | 'gift' | 'goodnight' | 'milestone';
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

export interface MochiCareState {
  /** Each partner can contribute 50% of daily care. Together = 100% Co-op Synergy Burst. */
  fedBy: Record<PartnerId, boolean>;
  synergyCompletedToday: boolean;
  lastSynergyAt: string | null;
  lastInteractionMessage: string;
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
  /** Tracks whether the partner who DID NOT buy it has seen the romantic Hero Celebration modal */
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
  isLdrMode: boolean;
  streakCount: number;
  sunlightBalance: number;
  bondXp: number;
  activeChapter: ChapterId;
  partners: Record<PartnerId, PartnerProfile>;
  mochi: MochiCareState;
  goodnight: GoodnightState;
  ownedDecorIds: string[];
  placedDecorIds: string[];
  gifts: PlacedGift[];
  keepsakes: MemoryKeepsake[];
  prompts: DailyPromptEntry[];
  activePromptIndex: number;
  couplePlus: CouplePlusState;
  /** Tracks the latest subtle activity banner for the other partner */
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
