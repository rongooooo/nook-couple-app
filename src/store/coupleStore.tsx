import React, { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { CHAPTERS, MOODS, ROOM_DECOR_CATALOG, SURPRISE_DROP_CATALOG } from '../data/catalog';
import { INITIAL_PROMPTS } from '../data/prompts';
import type {
  ChapterId,
  CoupleState,
  MemoryKeepsake,
  MoodId,
  PartnerId,
  ToastNotice,
} from '../types/nook';

const STORAGE_KEY = 'nook_prototype_state_v1';

export function getOtherPartner(partner: PartnerId): PartnerId {
  return partner === 'maya' ? 'alex' : 'maya';
}

function formatTodayShort(): string {
  return new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function createInitialCoupleState(): CoupleState {
  return {
    coupleId: 'cpl_maya_alex_01',
    inviteCode: 'NK74MP',
    coupleName: 'Maya & Alex',
    daysTogether: 214,
    isLdrMode: true,
    streakCount: 12,
    sunlightBalance: 85,
    bondXp: 72,
    activeChapter: 'studio-nook',
    partners: {
      maya: {
        id: 'maya',
        name: 'Maya',
        nickname: 'May',
        city: 'Seattle',
        localTimeLabel: '6:15 PM',
        weather: 'rainy',
        temperature: '54°F',
        currentMood: 'cozy',
        moodUpdatedAt: 'Just now',
        avatarBg: '#F6D5C3',
        accentColor: '#E88D67',
        comfortFood: 'Brown Sugar Boba',
      },
      alex: {
        id: 'alex',
        name: 'Alex',
        nickname: 'Al',
        city: 'Boston',
        localTimeLabel: '9:15 PM',
        weather: 'starry',
        temperature: '48°F',
        currentMood: 'missing',
        moodUpdatedAt: '12m ago',
        avatarBg: '#D8E3D5',
        accentColor: '#6F8F72',
        comfortFood: 'Spicy Tonkotsu Ramen',
      },
    },
    mochi: {
      fedBy: { maya: false, alex: false },
      synergyCompletedToday: false,
      lastSynergyAt: null,
      lastInteractionMessage: 'Mochi is wiggling softly — waiting for both of you today.',
    },
    goodnight: {
      tuckedIn: { maya: false, alex: false },
      lightsOff: false,
      streakAwardedTonight: false,
    },
    ownedDecorIds: ['tea-set'],
    placedDecorIds: ['tea-set'],
    gifts: [],
    keepsakes: [
      {
        id: 'ks-move-in',
        title: 'First Key to Our Nook',
        dateLabel: 'Day 1',
        note: 'Maya sent the invite link and Alex joined 40 seconds later. Mochi sprouted on the rug.',
        icon: 'sprout',
        accent: '#8EA88E',
        source: 'milestone',
      },
      {
        id: 'ks-midnight-call',
        title: '3-Hour Rainy Call',
        dateLabel: 'Day 9',
        note: 'Fell asleep with the lamp on while comparing weather across time zones.',
        icon: 'moon',
        accent: '#636B9E',
        source: 'goodnight',
      },
    ],
    prompts: INITIAL_PROMPTS,
    activePromptIndex: 0,
    couplePlus: {
      isPro: false,
      plan: null,
      giftedBy: null,
      activatedAt: null,
      partnerCelebrationSeen: true,
      streakShields: 0,
    },
    lastPartnerPing: null,
  };
}

type Action =
  | { type: 'FEED_MOCHI'; partnerId: PartnerId }
  | { type: 'ADD_DEV_XP'; amount: number }
  | { type: 'SET_MOOD'; partnerId: PartnerId; mood: MoodId }
  | { type: 'TOGGLE_LDR' }
  | { type: 'SELECT_CHAPTER'; chapterId: ChapterId }
  | { type: 'TOGGLE_GOODNIGHT'; partnerId: PartnerId }
  | { type: 'SUBMIT_PROMPT'; partnerId: PartnerId; text: string }
  | { type: 'NEXT_PROMPT' }
  | { type: 'BUY_OR_TOGGLE_DECOR'; itemId: string }
  | { type: 'SEND_SURPRISE_DROP'; fromPartner: PartnerId; dropId: string; note: string }
  | { type: 'OPEN_GIFT'; giftId: string; openedBy: PartnerId }
  | { type: 'GIFT_COUPLE_PLUS'; fromPartner: PartnerId; plan: 'monthly' | 'annual' }
  | { type: 'DISMISS_PLUS_CELEBRATION' }
  | { type: 'RESET_ALL' };

function computeXpGain(base: number, isPro: boolean): number {
  return isPro ? Math.round(base * 1.5) : base;
}

function coupleReducer(state: CoupleState, action: Action): CoupleState {
  switch (action.type) {
    case 'FEED_MOCHI': {
      const { partnerId } = action;
      if (state.mochi.fedBy[partnerId]) return state;

      const updatedFedBy = { ...state.mochi.fedBy, [partnerId]: true };
      const other = getOtherPartner(partnerId);
      const bothFed = updatedFedBy.maya && updatedFedBy.alex;
      const partnerName = state.partners[partnerId].name;

      if (bothFed && !state.mochi.synergyCompletedToday) {
        const xpGain = computeXpGain(40, state.couplePlus.isPro);
        const alreadyHasCoopKeepsake = state.keepsakes.some((k) => k.id === 'ks-coop-synergy');
        const newKeepsakes: MemoryKeepsake[] = alreadyHasCoopKeepsake
          ? state.keepsakes
          : [
              ...state.keepsakes,
              {
                id: 'ks-coop-synergy',
                title: 'Co-op Synergy Burst',
                dateLabel: formatTodayShort(),
                note: `Both Maya & Alex cared for Mochi together! Warm hearts filled the room (+${xpGain} Bond XP).`,
                icon: 'heart',
                accent: '#E88D67',
                source: 'coop',
              },
            ];

        return {
          ...state,
          bondXp: state.bondXp + xpGain,
          sunlightBalance: state.sunlightBalance + 25,
          keepsakes: newKeepsakes,
          mochi: {
            fedBy: updatedFedBy,
            synergyCompletedToday: true,
            lastSynergyAt: new Date().toISOString(),
            lastInteractionMessage: `Co-op Synergy Burst! Mochi is beaming (+${xpGain} XP & +25 Sunlight).`,
          },
          lastPartnerPing: {
            from: partnerId,
            message: `${partnerName} completed the second half of Mochi's care — Synergy Burst unlocked!`,
            timestamp: new Date().toISOString(),
          },
        };
      }

      const halfXp = computeXpGain(10, state.couplePlus.isPro);
      return {
        ...state,
        bondXp: state.bondXp + halfXp,
        sunlightBalance: state.sunlightBalance + 5,
        mochi: {
          ...state.mochi,
          fedBy: updatedFedBy,
          lastInteractionMessage: `${partnerName} filled 50% of Mochi's care! Waiting for ${state.partners[other].name} to trigger Synergy.`,
        },
        lastPartnerPing: {
          from: partnerId,
          message: `${partnerName} fed Mochi (50%) — your turn to trigger the Co-op Synergy Burst!`,
          timestamp: new Date().toISOString(),
        },
      };
    }

    case 'ADD_DEV_XP': {
      return {
        ...state,
        bondXp: state.bondXp + action.amount,
        sunlightBalance: state.sunlightBalance + 30,
      };
    }

    case 'SET_MOOD': {
      const { partnerId, mood } = action;
      const moodMeta = MOODS.find((m) => m.id === mood);
      const partnerName = state.partners[partnerId].name;
      return {
        ...state,
        partners: {
          ...state.partners,
          [partnerId]: {
            ...state.partners[partnerId],
            currentMood: mood,
            moodUpdatedAt: 'Just now',
          },
        },
        lastPartnerPing: moodMeta
          ? {
              from: partnerId,
              message: `${partnerName} ${moodMeta.partnerNudge}`,
              timestamp: new Date().toISOString(),
            }
          : state.lastPartnerPing,
      };
    }

    case 'TOGGLE_LDR': {
      return { ...state, isLdrMode: !state.isLdrMode };
    }

    case 'SELECT_CHAPTER': {
      const chapter = CHAPTERS.find((c) => c.id === action.chapterId);
      if (!chapter) return state;
      if (chapter.requiresPlus && !state.couplePlus.isPro) return state;
      if (state.bondXp < chapter.minXp) return state;
      return { ...state, activeChapter: action.chapterId };
    }

    case 'TOGGLE_GOODNIGHT': {
      const { partnerId } = action;
      const partnerName = state.partners[partnerId].name;

      // If lights are already off, tapping wakes up the room gently
      if (state.goodnight.lightsOff) {
        return {
          ...state,
          goodnight: {
            tuckedIn: { maya: false, alex: false },
            lightsOff: false,
            streakAwardedTonight: state.goodnight.streakAwardedTonight,
          },
          lastPartnerPing: {
            from: partnerId,
            message: `${partnerName} opened the curtains for a new morning.`,
            timestamp: new Date().toISOString(),
          },
        };
      }

      const nextTucked = {
        ...state.goodnight.tuckedIn,
        [partnerId]: !state.goodnight.tuckedIn[partnerId],
      };
      const bothTucked = nextTucked.maya && nextTucked.alex;

      if (bothTucked) {
        const bonusXp = state.goodnight.streakAwardedTonight
          ? 0
          : computeXpGain(20, state.couplePlus.isPro);
        const bonusStreak = state.goodnight.streakAwardedTonight ? 0 : 1;
        return {
          ...state,
          streakCount: state.streakCount + bonusStreak,
          bondXp: state.bondXp + bonusXp,
          goodnight: {
            tuckedIn: nextTucked,
            lightsOff: true,
            streakAwardedTonight: true,
          },
          lastPartnerPing: {
            from: partnerId,
            message: `${partnerName} climbed in and turned off the Goodnight Lamp. Sweet dreams!`,
            timestamp: new Date().toISOString(),
          },
        };
      }

      return {
        ...state,
        goodnight: {
          ...state.goodnight,
          tuckedIn: nextTucked,
          lightsOff: false,
        },
        lastPartnerPing: nextTucked[partnerId]
          ? {
              from: partnerId,
              message: `${partnerName} dimmed the Goodnight Lamp — half the bed is waiting for you.`,
              timestamp: new Date().toISOString(),
            }
          : state.lastPartnerPing,
      };
    }

    case 'SUBMIT_PROMPT': {
      const { partnerId, text } = action;
      const trimmed = text.trim();
      if (!trimmed) return state;

      const idx = state.activePromptIndex;
      const current = state.prompts[idx];
      if (!current || current.answers[partnerId]) return state;

      const updatedAnswers = {
        ...current.answers,
        [partnerId]: {
          partnerId,
          text: trimmed,
          submittedAt: new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
          }),
        },
      };

      const bothAnswered = Boolean(updatedAnswers.maya && updatedAnswers.alex);
      const awardNow = bothAnswered && !current.rewardClaimed;

      const updatedPrompt = {
        ...current,
        answers: updatedAnswers,
        rewardClaimed: current.rewardClaimed || awardNow,
      };

      const updatedPrompts = state.prompts.map((p, i) => (i === idx ? updatedPrompt : p));
      const partnerName = state.partners[partnerId].name;

      let nextKeepsakes = state.keepsakes;
      if (awardNow && !state.keepsakes.some((k) => k.id === `ks-prompt-${current.id}`)) {
        nextKeepsakes = [
          ...state.keepsakes,
          {
            id: `ks-prompt-${current.id}`,
            title: `Day ${current.dayNumber} Blind Reveal`,
            dateLabel: formatTodayShort(),
            note: `"${current.question}" — Both of you unlocked each other's honest answer.`,
            icon: 'prompt',
            accent: '#D98E54',
            source: 'prompt',
          },
        ];
      }

      const xpGain = awardNow ? computeXpGain(25, state.couplePlus.isPro) : 0;

      return {
        ...state,
        sunlightBalance: state.sunlightBalance + (awardNow ? 30 : 0),
        bondXp: state.bondXp + xpGain,
        prompts: updatedPrompts,
        keepsakes: nextKeepsakes,
        lastPartnerPing: {
          from: partnerId,
          message: bothAnswered
            ? `${partnerName} answered Day ${current.dayNumber}'s prompt — Blind Reveal unlocked! (+30 Sunlight)`
            : `${partnerName} answered today's prompt! Submit yours to unblur their reply.`,
          timestamp: new Date().toISOString(),
        },
      };
    }

    case 'NEXT_PROMPT': {
      return {
        ...state,
        activePromptIndex: (state.activePromptIndex + 1) % state.prompts.length,
      };
    }

    case 'BUY_OR_TOGGLE_DECOR': {
      const item = ROOM_DECOR_CATALOG.find((d) => d.id === action.itemId);
      if (!item) return state;

      const isOwned = state.ownedDecorIds.includes(item.id);
      if (isOwned) {
        const isPlaced = state.placedDecorIds.includes(item.id);
        return {
          ...state,
          placedDecorIds: isPlaced
            ? state.placedDecorIds.filter((id) => id !== item.id)
            : [...state.placedDecorIds, item.id],
        };
      }

      if (state.sunlightBalance < item.costSunlight) return state;

      return {
        ...state,
        sunlightBalance: state.sunlightBalance - item.costSunlight,
        ownedDecorIds: [...state.ownedDecorIds, item.id],
        placedDecorIds: [...state.placedDecorIds, item.id],
      };
    }

    case 'SEND_SURPRISE_DROP': {
      const { fromPartner, dropId, note } = action;
      const drop = SURPRISE_DROP_CATALOG.find((d) => d.id === dropId);
      if (!drop) return state;

      const toPartner = getOtherPartner(fromPartner);
      const senderName = state.partners[fromPartner].name;
      const newGift = {
        id: `gift_${Date.now()}`,
        dropId,
        fromPartner,
        toPartner,
        note: note.trim() || drop.defaultNote,
        sentAt: new Date().toISOString(),
        openedAt: null,
      };

      const xpGain = computeXpGain(25, state.couplePlus.isPro);

      return {
        ...state,
        bondXp: state.bondXp + xpGain,
        gifts: [...state.gifts, newGift],
        lastPartnerPing: {
          from: fromPartner,
          message: `${senderName} left a wrapped surprise waiting for you inside the Nook!`,
          timestamp: new Date().toISOString(),
        },
      };
    }

    case 'OPEN_GIFT': {
      const target = state.gifts.find((g) => g.id === action.giftId);
      if (!target || target.openedAt) return state;

      const drop = SURPRISE_DROP_CATALOG.find((d) => d.id === target.dropId);
      const senderName = state.partners[target.fromPartner].name;

      const updatedGifts = state.gifts.map((g) =>
        g.id === action.giftId ? { ...g, openedAt: new Date().toISOString() } : g
      );

      const newKeepsake: MemoryKeepsake = {
        id: `ks-gift-${target.id}`,
        title: drop ? drop.name : 'Wrapped Surprise',
        dateLabel: formatTodayShort(),
        note: `From ${senderName}: "${target.note}"`,
        icon: drop?.roomVisual === 'rose-vase' ? 'rose' : 'gift',
        accent: '#E27D60',
        source: 'gift',
      };

      // If recipient was in a stormy mood and opened a peace offering, warm their mood gently
      const openerMood = state.partners[action.openedBy].currentMood;
      const softenMood =
        drop?.kind === 'peace-offering' && (openerMood === 'rough' || openerMood === 'pouty');

      return {
        ...state,
        gifts: updatedGifts,
        keepsakes: [...state.keepsakes, newKeepsake],
        partners: softenMood
          ? {
              ...state.partners,
              [action.openedBy]: {
                ...state.partners[action.openedBy],
                currentMood: 'cozy',
                moodUpdatedAt: 'Just now',
              },
            }
          : state.partners,
      };
    }

    case 'GIFT_COUPLE_PLUS': {
      const { fromPartner, plan } = action;
      const senderName = state.partners[fromPartner].name;
      return {
        ...state,
        couplePlus: {
          isPro: true,
          plan,
          giftedBy: fromPartner,
          activatedAt: new Date().toISOString(),
          partnerCelebrationSeen: false,
          streakShields: 3,
        },
        bondXp: state.bondXp + 35,
        lastPartnerPing: {
          from: fromPartner,
          message: `${senderName} unlocked Couple Plus for both of you!`,
          timestamp: new Date().toISOString(),
        },
      };
    }

    case 'DISMISS_PLUS_CELEBRATION': {
      return {
        ...state,
        couplePlus: {
          ...state.couplePlus,
          partnerCelebrationSeen: true,
        },
      };
    }

    case 'RESET_ALL': {
      return createInitialCoupleState();
    }

    default:
      return state;
  }
}

interface CoupleContextValue {
  state: CoupleState;
  activePartner: PartnerId;
  otherPartner: PartnerId;
  setActivePartner: (partner: PartnerId) => void;
  toast: ToastNotice | null;
  showToast: (title: string, subtitle?: string, tone?: ToastNotice['tone']) => void;
  feedMochi: () => void;
  addDevXp: (amount?: number) => void;
  setMood: (mood: MoodId) => void;
  toggleLdrMode: () => void;
  selectChapter: (chapterId: ChapterId) => void;
  toggleGoodnightLamp: () => void;
  submitPromptAnswer: (text: string) => void;
  cycleNextPrompt: () => void;
  buyOrToggleDecor: (itemId: string) => void;
  sendSurpriseDrop: (dropId: string, note: string) => void;
  openGift: (giftId: string) => void;
  giftCouplePlus: (plan: 'monthly' | 'annual') => void;
  dismissPlusCelebration: () => void;
  resetPrototype: () => void;
  getUnreadBadgeCount: (forPartner: PartnerId) => number;
}

const CoupleContext = createContext<CoupleContextValue | null>(null);

function loadInitialState(): CoupleState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialCoupleState();
    const parsed = JSON.parse(raw) as CoupleState;
    if (!parsed || !parsed.partners || !parsed.mochi || !parsed.prompts) {
      return createInitialCoupleState();
    }
    return parsed;
  } catch {
    return createInitialCoupleState();
  }
}

export const CoupleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(coupleReducer, undefined, loadInitialState);
  const [activePartner, setActivePartner] = useState<PartnerId>('maya');
  const [toast, setToast] = useState<ToastNotice | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues in prototype mode
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (
    title: string,
    subtitle?: string,
    tone: ToastNotice['tone'] = 'warm'
  ) => {
    setToast({ id: `${Date.now()}`, title, subtitle, tone });
  };

  const otherPartner = getOtherPartner(activePartner);

  const getUnreadBadgeCount = (forPartner: PartnerId): number => {
    const other = getOtherPartner(forPartner);
    let count = 0;

    // 1. Unopened gifts waiting for this partner
    count += state.gifts.filter((g) => g.toPartner === forPartner && !g.openedAt).length;

    // 2. Partner completed half of Mochi care and this partner hasn't yet
    if (state.mochi.fedBy[other] && !state.mochi.fedBy[forPartner]) {
      count += 1;
    }

    // 3. Partner answered the active prompt and this partner hasn't yet (frosted blind reveal!)
    const activePrompt = state.prompts[state.activePromptIndex];
    if (activePrompt?.answers[other] && !activePrompt.answers[forPartner]) {
      count += 1;
    }

    // 4. Partner tucked in under Goodnight Lamp and waiting
    if (
      state.goodnight.tuckedIn[other] &&
      !state.goodnight.tuckedIn[forPartner] &&
      !state.goodnight.lightsOff
    ) {
      count += 1;
    }

    // 5. Partner gifted Couple Plus and celebration hasn't been seen yet
    if (
      state.couplePlus.isPro &&
      state.couplePlus.giftedBy === other &&
      !state.couplePlus.partnerCelebrationSeen
    ) {
      count += 1;
    }

    return count;
  };

  const value = useMemo<CoupleContextValue>(
    () => ({
      state,
      activePartner,
      otherPartner,
      setActivePartner,
      toast,
      showToast,
      feedMochi: () => {
        const otherFed = state.mochi.fedBy[otherPartner];
        const alreadyFed = state.mochi.fedBy[activePartner];
        if (alreadyFed) {
          showToast(
            'You already did your 50% today!',
            `Switch to ${state.partners[otherPartner].name}'s phone to trigger Co-op Synergy.`,
            'gentle'
          );
          return;
        }
        dispatch({ type: 'FEED_MOCHI', partnerId: activePartner });
        if (otherFed) {
          const xp = computeXpGain(40, state.couplePlus.isPro);
          showToast(
            'Co-op Synergy Burst! ✨',
            `+${xp} Bond XP & +25 Sunlight — Keepsake added to your Memory Shelf!`,
            'synergy'
          );
        } else {
          showToast(
            '50% Care Complete!',
            `${state.partners[otherPartner].name}'s turn to complete the Co-op Synergy.`,
            'warm'
          );
        }
      },
      addDevXp: (amount = 80) => {
        dispatch({ type: 'ADD_DEV_XP', amount });
        showToast(`Dev Boost: +${amount} Bond XP`, '+30 Sunlight added too!', 'plus');
      },
      setMood: (mood) => {
        dispatch({ type: 'SET_MOOD', partnerId: activePartner, mood });
        const meta = MOODS.find((m) => m.id === mood);
        if (meta) {
          showToast(
            `Mood set to ${meta.label} ${meta.emoji}`,
            meta.isStormy
              ? `A gentle nudge was sent to ${state.partners[otherPartner].name}.`
              : `${state.partners[otherPartner].name} can see how you're feeling.`,
            meta.isStormy ? 'gentle' : 'warm'
          );
        }
      },
      toggleLdrMode: () => {
        dispatch({ type: 'TOGGLE_LDR' });
      },
      selectChapter: (chapterId) => {
        const chapter = CHAPTERS.find((c) => c.id === chapterId);
        if (!chapter) return;
        if (chapter.requiresPlus && !state.couplePlus.isPro) {
          showToast('Kyoto Rain Loft is a Couple Plus chapter', 'Gift Plus to unlock it for both of you.', 'plus');
          return;
        }
        if (state.bondXp < chapter.minXp) {
          showToast(
            `Unlocks at ${chapter.minXp} Bond XP`,
            'Care for Mochi or use the Dev +80 XP button to preview!',
            'gentle'
          );
          return;
        }
        dispatch({ type: 'SELECT_CHAPTER', chapterId });
        showToast(`Moved into ${chapter.name}`, chapter.subtitle, 'warm');
      },
      toggleGoodnightLamp: () => {
        const partnerTucked = state.goodnight.tuckedIn[otherPartner];
        const alreadyLightsOff = state.goodnight.lightsOff;
        dispatch({ type: 'TOGGLE_GOODNIGHT', partnerId: activePartner });
        if (alreadyLightsOff) {
          showToast('Good morning!', 'The curtains are open and sunlight is back.', 'warm');
        } else if (partnerTucked && !state.goodnight.tuckedIn[activePartner]) {
          showToast(
            'Goodnight, you two 🌙',
            'Starry night mode on! Streak protected & Bond XP earned.',
            'synergy'
          );
        } else if (!state.goodnight.tuckedIn[activePartner]) {
          showToast(
            'Bedside lamp dimmed',
            `${state.partners[otherPartner].name} sees half the bed waiting.`,
            'gentle'
          );
        }
      },
      submitPromptAnswer: (text) => {
        const current = state.prompts[state.activePromptIndex];
        const partnerAnswered = Boolean(current?.answers[otherPartner]);
        dispatch({ type: 'SUBMIT_PROMPT', partnerId: activePartner, text });
        if (partnerAnswered) {
          showToast('Blind Reveal Unlocked! 💌', '+30 Sunlight & Memory Shelf keepsake added.', 'synergy');
        } else {
          showToast(
            'Answer sealed!',
            `Blurred on ${state.partners[otherPartner].name}'s phone until they answer too.`,
            'warm'
          );
        }
      },
      cycleNextPrompt: () => {
        dispatch({ type: 'NEXT_PROMPT' });
      },
      buyOrToggleDecor: (itemId) => {
        const item = ROOM_DECOR_CATALOG.find((d) => d.id === itemId);
        if (!item) return;
        const owned = state.ownedDecorIds.includes(itemId);
        if (!owned && state.sunlightBalance < item.costSunlight) {
          showToast('Not enough Sunlight yet', 'Complete a Daily Prompt or Mochi Co-op Care!', 'gentle');
          return;
        }
        dispatch({ type: 'BUY_OR_TOGGLE_DECOR', itemId });
        if (!owned) {
          showToast(`Placed ${item.name}!`, 'It now appears in both of your Nooks.', 'warm');
        }
      },
      sendSurpriseDrop: (dropId, note) => {
        const drop = SURPRISE_DROP_CATALOG.find((d) => d.id === dropId);
        dispatch({ type: 'SEND_SURPRISE_DROP', fromPartner: activePartner, dropId, note });
        showToast(
          `Wrapped ${drop?.name ?? 'Surprise'} sent! 🎁`,
          `Switch to ${state.partners[otherPartner].name}'s phone to watch them unbox it (zero price shown).`,
          'synergy'
        );
      },
      openGift: (giftId) => {
        dispatch({ type: 'OPEN_GIFT', giftId, openedBy: activePartner });
        showToast('Memory saved to your Wall Shelf!', 'Tap it anytime to reread the note.', 'warm');
      },
      giftCouplePlus: (plan) => {
        dispatch({ type: 'GIFT_COUPLE_PLUS', fromPartner: activePartner, plan });
        showToast(
          'Couple Plus Gifted to Both of You! ✨',
          `Switch to ${state.partners[otherPartner].name}'s phone to see their Hero Celebration!`,
          'plus'
        );
      },
      dismissPlusCelebration: () => {
        dispatch({ type: 'DISMISS_PLUS_CELEBRATION' });
      },
      resetPrototype: () => {
        localStorage.removeItem(STORAGE_KEY);
        dispatch({ type: 'RESET_ALL' });
        setActivePartner('maya');
        showToast('Prototype reset', 'Back to Day 14 fresh state.', 'gentle');
      },
      getUnreadBadgeCount,
    }),
    [state, activePartner, otherPartner, toast]
  );

  return <CoupleContext.Provider value={value}>{children}</CoupleContext.Provider>;
};

export function useCouple(): CoupleContextValue {
  const ctx = useContext(CoupleContext);
  if (!ctx) throw new Error('useCouple must be used within CoupleProvider');
  return ctx;
}
