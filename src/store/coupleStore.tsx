import React, { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import {
  CHAPTERS,
  KITCHEN_BASES,
  KITCHEN_TOPPINGS,
  MIND_SYNC_SPECTRUMS,
  MOODS,
  ROOM_DECOR_CATALOG,
  SURPRISE_DROP_CATALOG,
} from '../data/catalog';
import { INITIAL_PROMPTS } from '../data/prompts';
import { sfx } from '../lib/sound';
import type {
  ChapterId,
  CookedDish,
  CoupleState,
  MemoryKeepsake,
  MindSyncRound,
  MoodId,
  PartnerId,
  ToastNotice,
} from '../types/nook';

const STORAGE_KEY = 'nook_prototype_state_v2';

export function getOtherPartner(partner: PartnerId): PartnerId {
  return partner === 'maya' ? 'alex' : 'maya';
}

function formatTodayShort(): string {
  return new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function createFreshMindSyncRound(setter: PartnerId, indexSeed = 0): MindSyncRound {
  const spec = MIND_SYNC_SPECTRUMS[indexSeed % MIND_SYNC_SPECTRUMS.length];
  const target = 18 + Math.floor(Math.random() * 64);
  return {
    id: `ms_${Date.now()}_${indexSeed}`,
    leftLabel: spec.left,
    rightLabel: spec.right,
    setter,
    guesser: getOtherPartner(setter),
    targetValue: target,
    clue: null,
    guessValue: null,
    score: null,
    verdict: null,
    completedAt: null,
  };
}

function evaluateKitchenDish(
  baseIds: string[],
  toppingId: string,
  avgTiming: number
): Omit<CookedDish, 'id' | 'cookedAt'> {
  const bases = baseIds
    .map((id) => KITCHEN_BASES.find((b) => b.id === id))
    .filter(Boolean) as typeof KITCHEN_BASES;
  const topping = KITCHEN_TOPPINGS.find((t) => t.id === toppingId) ?? KITCHEN_TOPPINGS[0];

  const vibes = [...bases.map((b) => b.vibe), topping.vibe];
  const hasSweet = vibes.includes('sweet');
  const hasSavory = vibes.includes('savory');
  const hasChaos = vibes.includes('chaos');

  const isCursed = hasChaos || (hasSweet && hasSavory) || avgTiming < 48;
  const names = [...bases.map((b) => b.name), topping.name];

  if (isCursed) {
    const cursedTitles = [
      'Radioactive Regret Soup',
      '3AM Goblin Concoction',
      'Charred Chaos Bowl',
      'Cursed Midnight Experiment',
    ];
    const title = cursedTitles[(baseIds.length + Math.round(avgTiming)) % cursedTitles.length];
    return {
      name: title,
      emoji: '💀',
      stars: avgTiming < 30 ? 1 : 2,
      isCursed: true,
      ingredients: names,
      mochiReview:
        avgTiming < 48
          ? 'Mochi fanned away the smoke with a tiny towel. "Smells... bold! Saved to Hall of Shame."'
          : 'Mochi took one brave bite and dramatically fainted. "Sweet + savory chaos! Iconic."',
    };
  }

  if (hasSweet) {
    return {
      name: avgTiming >= 82 ? 'Velvet Cloud Parfait' : 'Cozy Café Treat',
      emoji: '🍰',
      stars: avgTiming >= 82 ? 5 : 4,
      isCursed: false,
      ingredients: names,
      mochiReview:
        'Mochi did three tiny backflips! "5-star bakery energy — save me a corner!"',
    };
  }

  return {
    name: avgTiming >= 82 ? '3AM Golden Tonkotsu' : 'Late-Night Comfort Bowl',
    emoji: '🍜',
    stars: avgTiming >= 82 ? 5 : 4,
    isCursed: false,
    ingredients: names,
    mochiReview:
      'Mochi slurped happily with rosy cheeks! "Better than any restaurant. Peak teamwork."',
  };
}

export function createInitialCoupleState(): CoupleState {
  // Pre-seed Mind Sync with Alex's clue ALREADY set so Maya can play the exhilarating dial guess immediately on first open!
  const starterMindSync: MindSyncRound = {
    id: 'ms_welcome_1',
    leftLabel: MIND_SYNC_SPECTRUMS[0].left,
    rightLabel: MIND_SYNC_SPECTRUMS[0].right,
    setter: 'alex',
    guesser: 'maya',
    targetValue: 74,
    clue: 'Watching our show ahead by 1 episode',
    guessValue: null,
    score: null,
    verdict: null,
    completedAt: null,
  };

  return {
    coupleId: 'cpl_maya_alex_01',
    inviteCode: 'NK74MP',
    coupleName: 'Maya & Alex',
    daysTogether: 214,
    nextMeetDays: 11,
    isLdrMode: true,
    streakCount: 12,
    sunlightBalance: 95,
    bondXp: 78,
    psychicSyncAvg: 84,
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
        pos: { x: 27, y: 74 },
        speechBubble: 'Ready to play?',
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
        moodUpdatedAt: '5m ago',
        avatarBg: '#D8E3D5',
        accentColor: '#6F8F72',
        comfortFood: 'Spicy Tonkotsu Ramen',
        pos: { x: 74, y: 73 },
        speechBubble: 'Try my Mind Sync clue! 📻',
      },
    },
    mochi: {
      fedBy: { maya: false, alex: false },
      synergyCompletedToday: false,
      lastSynergyAt: null,
      moodLabel: 'Playful & hungry for snacks',
      petCount: 0,
    },
    goodnight: {
      tuckedIn: { maya: false, alex: false },
      lightsOff: false,
      streakAwardedTonight: false,
    },
    ownedDecorIds: ['tea-set', 'woven-rug'],
    placedDecorIds: ['tea-set', 'woven-rug'],
    decorOffsets: {},
    gifts: [],
    coupons: [
      {
        id: 'cpn_welcome_1',
        title: 'Emergency Late-Night Drive',
        fromPartner: 'alex',
        toPartner: 'maya',
        note: 'Good for one guilt-free snack run whenever we’re back in the same city.',
        icon: '🚗',
        redeemedAt: null,
      },
    ],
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
    mindSync: starterMindSync,
    mindSyncHistory: [],
    kitchen: {
      phase: 'idle',
      starter: null,
      starterIngredients: [],
      starterTimingScore: 0,
      finisher: null,
      finisherTopping: null,
      finisherTimingScore: 0,
      lastDish: null,
    },
    cookbook: [],
    doodles: [
      {
        id: 'ddl_seed_1',
        author: 'alex',
        imageDataUrl: null,
        caption: '11 days till airport hug!!',
        sticker: '✈️',
        createdAt: 'Earlier today',
      },
    ],
    fridgeMagnets: [
      {
        id: 'mag_1',
        text: '11 days until Seattle weekend!',
        category: 'countdown',
        color: '#FBE4D8',
        done: false,
        author: 'maya',
      },
      {
        id: 'mag_2',
        text: 'Watch Spirited Away on Teleparty',
        category: 'date',
        color: '#E4EFE2',
        done: false,
        author: 'alex',
      },
      {
        id: 'mag_3',
        text: 'Try homemade chili oil ramen',
        category: 'date',
        color: '#FBF0D6',
        done: true,
        author: 'maya',
      },
    ],
    couplePlus: {
      isPro: false,
      plan: null,
      giftedBy: null,
      activatedAt: null,
      partnerCelebrationSeen: true,
      streakShields: 0,
    },
    lastPartnerPing: {
      from: 'alex',
      message: 'Alex set a Mind Sync clue on the Radio! Tap the 📻 Radio to guess.',
      timestamp: new Date().toISOString(),
    },
  };
}

type Action =
  | { type: 'MOVE_AVATAR'; partnerId: PartnerId; x: number; y: number }
  | { type: 'POKE_PARTNER'; fromPartner: PartnerId }
  | { type: 'PET_MOCHI'; partnerId: PartnerId }
  | { type: 'FEED_MOCHI'; partnerId: PartnerId }
  | { type: 'ADD_DEV_XP'; amount: number }
  | { type: 'SET_MOOD'; partnerId: PartnerId; mood: MoodId }
  | { type: 'TOGGLE_LDR' }
  | { type: 'SELECT_CHAPTER'; chapterId: ChapterId }
  | { type: 'TOGGLE_GOODNIGHT'; partnerId: PartnerId }
  | { type: 'SUBMIT_PROMPT'; partnerId: PartnerId; text: string }
  | { type: 'NEXT_PROMPT' }
  | { type: 'SET_MINDSYNC_CLUE'; partnerId: PartnerId; clue: string }
  | { type: 'SUBMIT_MINDSYNC_GUESS'; partnerId: PartnerId; guessValue: number }
  | { type: 'START_NEW_MINDSYNC'; setter: PartnerId }
  | {
      type: 'KITCHEN_START';
      partnerId: PartnerId;
      ingredients: string[];
      timingScore: number;
    }
  | {
      type: 'KITCHEN_FINISH';
      partnerId: PartnerId;
      toppingId: string;
      timingScore: number;
    }
  | { type: 'KITCHEN_RESET' }
  | { type: 'SAVE_DOODLE'; author: PartnerId; imageDataUrl: string | null; caption: string; sticker: string }
  | { type: 'ADD_MAGNET'; author: PartnerId; text: string; category: 'date' | 'countdown' | 'todo' }
  | { type: 'TOGGLE_MAGNET'; id: string }
  | { type: 'BUY_OR_TOGGLE_DECOR'; itemId: string }
  | { type: 'SET_DECOR_OFFSET'; itemId: string; x: number; y: number }
  | { type: 'SEND_FREE_CARE'; fromPartner: PartnerId; kind: 'tea' | 'blanket' | 'dance' }
  | { type: 'SEND_SURPRISE_DROP'; fromPartner: PartnerId; dropId: string; note: string }
  | { type: 'OPEN_GIFT'; giftId: string; openedBy: PartnerId; forgiveChoice?: 'forgiven' | 'teased' }
  | { type: 'REDEEM_COUPON'; couponId: string; byPartner: PartnerId }
  | { type: 'GIFT_COUPLE_PLUS'; fromPartner: PartnerId; plan: 'monthly' | 'annual' }
  | { type: 'DISMISS_PLUS_CELEBRATION' }
  | { type: 'RESET_ALL' };

function computeXpGain(base: number, isPro: boolean): number {
  return isPro ? Math.round(base * 1.5) : base;
}

const POKE_REACTIONS = [
  'HEY!! Stop poking me 😂',
  'Wait till I get my hands on you 👀',
  'Boop received! Sending one back 💛',
  'Excuse me I was being cozy!!',
  'Ok fine, you got my attention ✨',
];

function coupleReducer(state: CoupleState, action: Action): CoupleState {
  switch (action.type) {
    case 'MOVE_AVATAR': {
      const clampedX = Math.max(12, Math.min(88, action.x));
      const clampedY = Math.max(58, Math.min(86, action.y));
      return {
        ...state,
        partners: {
          ...state.partners,
          [action.partnerId]: {
            ...state.partners[action.partnerId],
            pos: { x: clampedX, y: clampedY },
          },
        },
      };
    }

    case 'POKE_PARTNER': {
      const target = getOtherPartner(action.fromPartner);
      const reaction = POKE_REACTIONS[Math.floor(Math.random() * POKE_REACTIONS.length)];
      const senderName = state.partners[action.fromPartner].name;
      return {
        ...state,
        bondXp: state.bondXp + 2,
        partners: {
          ...state.partners,
          [action.fromPartner]: {
            ...state.partners[action.fromPartner],
            speechBubble: '*boop!* 👉',
          },
          [target]: {
            ...state.partners[target],
            speechBubble: reaction,
          },
        },
        lastPartnerPing: {
          from: action.fromPartner,
          message: `${senderName} booped you across the living room!`,
          timestamp: new Date().toISOString(),
        },
      };
    }

    case 'PET_MOCHI': {
      const nextCount = state.mochi.petCount + 1;
      return {
        ...state,
        bondXp: state.bondXp + (nextCount % 3 === 0 ? 3 : 1),
        mochi: {
          ...state.mochi,
          petCount: nextCount,
          moodLabel: 'Purring like a tiny warm engine ✨',
        },
      };
    }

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
                note: `Both Maya & Alex tossed treats to Mochi today! (+${xpGain} Bond XP)`,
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
            ...state.mochi,
            fedBy: updatedFedBy,
            synergyCompletedToday: true,
            lastSynergyAt: new Date().toISOString(),
            moodLabel: 'Beaming with golden Synergy sparkles!',
          },
          partners: {
            ...state.partners,
            [partnerId]: {
              ...state.partners[partnerId],
              speechBubble: 'Synergy burst!! ✨',
            },
          },
          lastPartnerPing: {
            from: partnerId,
            message: `${partnerName} caught the second treat — Co-op Synergy Burst (+${xpGain} XP)!`,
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
          moodLabel: `50% full — waiting for ${state.partners[other].name}'s snack toss!`,
        },
        partners: {
          ...state.partners,
          [partnerId]: {
            ...state.partners[partnerId],
            speechBubble: 'Catch, Mochi! 🐟',
          },
        },
        lastPartnerPing: {
          from: partnerId,
          message: `${partnerName} tossed Mochi a snack (50%) — your turn for Synergy!`,
          timestamp: new Date().toISOString(),
        },
      };
    }

    case 'ADD_DEV_XP': {
      return {
        ...state,
        bondXp: state.bondXp + action.amount,
        sunlightBalance: state.sunlightBalance + 40,
      };
    }

    case 'SET_MOOD': {
      const { partnerId, mood } = action;
      const moodMeta = MOODS.find((m) => m.id === mood);
      const partnerName = state.partners[partnerId].name;
      const bubble =
        mood === 'pouty'
          ? 'hmph. ⛈️'
          : mood === 'rough'
            ? 'need a blanket...'
            : mood === 'hungry'
              ? `craving ${state.partners[partnerId].comfortFood}!`
              : mood === 'missing'
                ? 'miss u 🌙'
                : 'feeling cozy ☕';

      return {
        ...state,
        partners: {
          ...state.partners,
          [partnerId]: {
            ...state.partners[partnerId],
            currentMood: mood,
            moodUpdatedAt: 'Just now',
            speechBubble: bubble,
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

      if (state.goodnight.lightsOff) {
        return {
          ...state,
          goodnight: {
            tuckedIn: { maya: false, alex: false },
            lightsOff: false,
            streakAwardedTonight: state.goodnight.streakAwardedTonight,
          },
          partners: {
            ...state.partners,
            [partnerId]: { ...state.partners[partnerId], speechBubble: 'Morning sunshine ☀️' },
          },
          lastPartnerPing: {
            from: partnerId,
            message: `${partnerName} opened the curtains for a bright morning.`,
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
          partners: {
            ...state.partners,
            maya: { ...state.partners.maya, speechBubble: 'goodnight 🌙' },
            alex: { ...state.partners.alex, speechBubble: 'sweet dreams ✨' },
          },
          lastPartnerPing: {
            from: partnerId,
            message: `${partnerName} climbed in and turned off the Goodnight Lamp!`,
            timestamp: new Date().toISOString(),
          },
        };
      }

      return {
        ...state,
        goodnight: { ...state.goodnight, tuckedIn: nextTucked, lightsOff: false },
        partners: {
          ...state.partners,
          [partnerId]: {
            ...state.partners[partnerId],
            speechBubble: nextTucked[partnerId] ? 'saving your side 🛏️' : null,
          },
        },
        lastPartnerPing: nextTucked[partnerId]
          ? {
              from: partnerId,
              message: `${partnerName} dimmed the Goodnight Lamp — half the bed is waiting.`,
              timestamp: new Date().toISOString(),
            }
          : state.lastPartnerPing,
      };
    }

    case 'SET_MINDSYNC_CLUE': {
      const trimmed = action.clue.trim();
      if (!trimmed) return state;
      const senderName = state.partners[action.partnerId].name;
      return {
        ...state,
        mindSync: {
          ...state.mindSync,
          clue: trimmed,
        },
        partners: {
          ...state.partners,
          [action.partnerId]: {
            ...state.partners[action.partnerId],
            speechBubble: 'Lock in your guess! 📻',
          },
        },
        lastPartnerPing: {
          from: action.partnerId,
          message: `${senderName} dropped a Mind Sync clue: "${trimmed}" — guess on the dial!`,
          timestamp: new Date().toISOString(),
        },
      };
    }

    case 'SUBMIT_MINDSYNC_GUESS': {
      const dist = Math.abs(state.mindSync.targetValue - action.guessValue);
      let score = 20;
      let verdict = 'SLEEPING ON THE COUCH TONIGHT 😭';
      let xpBase = 10;
      let sunGain = 10;

      if (dist <= 7) {
        score = 100;
        verdict = 'TELEPATHIC SOULMATES! 🎯';
        xpBase = 45;
        sunGain = 35;
      } else if (dist <= 16) {
        score = 80;
        verdict = 'DANGEROUSLY IN SYNC 🔥';
        xpBase = 30;
        sunGain = 25;
      } else if (dist <= 28) {
        score = 55;
        verdict = 'CLOSE ENOUGH FOR A HUG 💛';
        xpBase = 18;
        sunGain = 15;
      }

      const completedRound: MindSyncRound = {
        ...state.mindSync,
        guessValue: action.guessValue,
        score,
        verdict,
        completedAt: formatTodayShort(),
      };

      const nextHistory = [completedRound, ...state.mindSyncHistory].slice(0, 10);
      const avg = Math.round(
        nextHistory.reduce((acc, r) => acc + (r.score ?? 50), 0) / nextHistory.length
      );

      const xpGain = computeXpGain(xpBase, state.couplePlus.isPro);
      const newKeepsake: MemoryKeepsake = {
        id: `ks-ms-${completedRound.id}`,
        title: `Mind Sync: ${score}%`,
        dateLabel: formatTodayShort(),
        note: `Clue "${completedRound.clue}" (${completedRound.leftLabel} ↔ ${completedRound.rightLabel}) — ${verdict}`,
        icon: 'radio',
        accent: score >= 80 ? '#E88D67' : '#636B9E',
        source: 'mindsync',
      };

      return {
        ...state,
        bondXp: state.bondXp + xpGain,
        sunlightBalance: state.sunlightBalance + sunGain,
        psychicSyncAvg: avg,
        mindSync: completedRound,
        mindSyncHistory: nextHistory,
        keepsakes: [...state.keepsakes, newKeepsake].slice(-12),
        partners: {
          ...state.partners,
          [action.partnerId]: {
            ...state.partners[action.partnerId],
            speechBubble: score >= 80 ? 'WE ARE PSYCHIC!! 🎯' : 'WAIT EXPLAIN YOURSELF 😂',
          },
        },
        lastPartnerPing: {
          from: action.partnerId,
          message: `${state.partners[action.partnerId].name} scored ${score}% on Mind Sync — ${verdict}`,
          timestamp: new Date().toISOString(),
        },
      };
    }

    case 'START_NEW_MINDSYNC': {
      return {
        ...state,
        mindSync: createFreshMindSyncRound(action.setter, state.mindSyncHistory.length + 1),
      };
    }

    case 'KITCHEN_START': {
      const partnerName = state.partners[action.partnerId].name;
      return {
        ...state,
        kitchen: {
          phase: 'awaiting-partner',
          starter: action.partnerId,
          starterIngredients: action.ingredients,
          starterTimingScore: action.timingScore,
          finisher: null,
          finisherTopping: null,
          finisherTimingScore: 0,
          lastDish: state.kitchen.lastDish,
        },
        partners: {
          ...state.partners,
          [action.partnerId]: {
            ...state.partners[action.partnerId],
            speechBubble: 'Stove is sizzling! 🍳',
          },
        },
        lastPartnerPing: {
          from: action.partnerId,
          message: `${partnerName} started cooking in Midnight Kitchen! Jump in to add the final topping before it burns!`,
          timestamp: new Date().toISOString(),
        },
      };
    }

    case 'KITCHEN_FINISH': {
      const avgTiming = Math.round(
        (state.kitchen.starterTimingScore + action.timingScore) / 2
      );
      const evalResult = evaluateKitchenDish(
        state.kitchen.starterIngredients,
        action.toppingId,
        avgTiming
      );
      const dish: CookedDish = {
        ...evalResult,
        id: `dish_${Date.now()}`,
        cookedAt: formatTodayShort(),
      };

      const xpGain = computeXpGain(dish.isCursed ? 22 : 38, state.couplePlus.isPro);
      const sunGain = dish.isCursed ? 15 : 30;

      const keepsake: MemoryKeepsake = {
        id: `ks-dish-${dish.id}`,
        title: `${dish.emoji} ${dish.name}`,
        dateLabel: formatTodayShort(),
        note: `${dish.stars}★ (${dish.ingredients.join(' + ')}) — ${dish.mochiReview}`,
        icon: 'noodle',
        accent: dish.isCursed ? '#7A5980' : '#D98E54',
        source: 'kitchen',
      };

      return {
        ...state,
        bondXp: state.bondXp + xpGain,
        sunlightBalance: state.sunlightBalance + sunGain,
        kitchen: {
          phase: 'done',
          starter: state.kitchen.starter,
          starterIngredients: state.kitchen.starterIngredients,
          starterTimingScore: state.kitchen.starterTimingScore,
          finisher: action.partnerId,
          finisherTopping: action.toppingId,
          finisherTimingScore: action.timingScore,
          lastDish: dish,
        },
        cookbook: [dish, ...state.cookbook].slice(0, 12),
        keepsakes: [...state.keepsakes, keepsake].slice(-12),
        partners: {
          ...state.partners,
          [action.partnerId]: {
            ...state.partners[action.partnerId],
            speechBubble: dish.isCursed ? 'WHO LET US COOK 💀' : 'CHEF KISS!! 🍜✨',
          },
        },
        lastPartnerPing: {
          from: action.partnerId,
          message: `You cooked "${dish.name}" (${dish.stars}★)! Check the Couple Cookbook.`,
          timestamp: new Date().toISOString(),
        },
      };
    }

    case 'KITCHEN_RESET': {
      return {
        ...state,
        kitchen: {
          phase: 'idle',
          starter: null,
          starterIngredients: [],
          starterTimingScore: 0,
          finisher: null,
          finisherTopping: null,
          finisherTimingScore: 0,
          lastDish: state.kitchen.lastDish,
        },
      };
    }

    case 'SAVE_DOODLE': {
      const note = {
        id: `ddl_${Date.now()}`,
        author: action.author,
        imageDataUrl: action.imageDataUrl,
        caption: action.caption.trim() || 'Thinking of you 💛',
        sticker: action.sticker,
        createdAt: 'Just now',
      };
      const senderName = state.partners[action.author].name;
      return {
        ...state,
        bondXp: state.bondXp + computeXpGain(12, state.couplePlus.isPro),
        sunlightBalance: state.sunlightBalance + 10,
        doodles: [note, ...state.doodles].slice(0, 8),
        partners: {
          ...state.partners,
          [action.author]: {
            ...state.partners[action.author],
            speechBubble: 'Pinned a doodle! 🎨',
          },
        },
        lastPartnerPing: {
          from: action.author,
          message: `${senderName} pinned a fresh doodle to your Lock Screen Widget & Fridge!`,
          timestamp: new Date().toISOString(),
        },
      };
    }

    case 'ADD_MAGNET': {
      const colors = ['#FBE4D8', '#E4EFE2', '#FBF0D6', '#EAEBF9'];
      const newMag = {
        id: `mag_${Date.now()}`,
        text: action.text.trim(),
        category: action.category,
        color: colors[state.fridgeMagnets.length % colors.length],
        done: false,
        author: action.author,
      };
      if (!newMag.text) return state;
      return {
        ...state,
        fridgeMagnets: [newMag, ...state.fridgeMagnets],
      };
    }

    case 'TOGGLE_MAGNET': {
      return {
        ...state,
        fridgeMagnets: state.fridgeMagnets.map((m) =>
          m.id === action.id ? { ...m, done: !m.done } : m
        ),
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
            ? `${partnerName} unlocked the Blind Reveal (+30 Sunlight)!`
            : `${partnerName} sealed today's Blind Prompt! Answer to unblur.`,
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

    case 'SET_DECOR_OFFSET': {
      return {
        ...state,
        decorOffsets: {
          ...state.decorOffsets,
          [action.itemId]: { x: action.x, y: action.y },
        },
      };
    }

    case 'SEND_FREE_CARE': {
      const toPartner = getOtherPartner(action.fromPartner);
      const senderName = state.partners[action.fromPartner].name;
      const copy =
        action.kind === 'tea'
          ? { bubble: 'Warm chamomile delivered 🍵', msg: `${senderName} brewed you a warm cup of tea!` }
          : action.kind === 'blanket'
            ? { bubble: 'Tucked you in tight 🧣', msg: `${senderName} wrapped you in an extra-warm blanket!` }
            : { bubble: '*awkward apology dance* 🕺', msg: `${senderName} performed a dramatic apology dance for you!` };

      return {
        ...state,
        bondXp: state.bondXp + computeXpGain(12, state.couplePlus.isPro),
        partners: {
          ...state.partners,
          [action.fromPartner]: {
            ...state.partners[action.fromPartner],
            speechBubble: copy.bubble,
          },
          [toPartner]: {
            ...state.partners[toPartner],
            speechBubble: 'ok that was kinda cute 💛',
          },
        },
        lastPartnerPing: {
          from: action.fromPartner,
          message: copy.msg,
          timestamp: new Date().toISOString(),
        },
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
        forgivenStatus: drop.roomVisual === 'white-flag' ? ('pending' as const) : undefined,
      };

      const xpGain = computeXpGain(25, state.couplePlus.isPro);

      return {
        ...state,
        bondXp: state.bondXp + xpGain,
        gifts: [...state.gifts, newGift],
        partners: {
          ...state.partners,
          [fromPartner]: {
            ...state.partners[fromPartner],
            speechBubble: 'Sent a secret wrapped gift! 🎁',
          },
        },
        lastPartnerPing: {
          from: fromPartner,
          message: `${senderName} dropped a wrapped surprise right on your living room rug!`,
          timestamp: new Date().toISOString(),
        },
      };
    }

    case 'OPEN_GIFT': {
      const target = state.gifts.find((g) => g.id === action.giftId);
      if (!target || target.openedAt) return state;

      const drop = SURPRISE_DROP_CATALOG.find((d) => d.id === target.dropId);
      const senderName = state.partners[target.fromPartner].name;
      const openerName = state.partners[action.openedBy].name;

      const updatedGifts = state.gifts.map((g) =>
        g.id === action.giftId
          ? { ...g, openedAt: new Date().toISOString(), forgivenStatus: action.forgiveChoice }
          : g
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

      // If Comfort Craving IOU Drop, mint a redeemable real-life coupon into the Coupon Wallet!
      let nextCoupons = state.coupons;
      if (drop?.roomVisual === 'boba-iou') {
        nextCoupons = [
          {
            id: `cpn_${Date.now()}`,
            title: `Free ${state.partners[action.openedBy].comfortFood}`,
            fromPartner: target.fromPartner,
            toPartner: action.openedBy,
            note: target.note,
            icon: '🧋',
            redeemedAt: null,
          },
          ...state.coupons,
        ];
      }

      const openerMood = state.partners[action.openedBy].currentMood;
      const softenMood =
        drop?.kind === 'peace-offering' &&
        (openerMood === 'rough' || openerMood === 'pouty') &&
        action.forgiveChoice !== 'teased';

      return {
        ...state,
        gifts: updatedGifts,
        coupons: nextCoupons,
        keepsakes: [...state.keepsakes, newKeepsake].slice(-12),
        partners: {
          ...state.partners,
          [action.openedBy]: {
            ...state.partners[action.openedBy],
            currentMood: softenMood ? 'cozy' : openerMood,
            moodUpdatedAt: softenMood ? 'Just now' : state.partners[action.openedBy].moodUpdatedAt,
            speechBubble:
              action.forgiveChoice === 'teased'
                ? 'Hmm... throw in boba too 😤'
                : 'Aww okay fine, come here 💛',
          },
        },
        lastPartnerPing: {
          from: action.openedBy,
          message:
            action.forgiveChoice === 'teased'
              ? `${openerName} opened White Flag Mochi and said: "Try harder! Throw in ${state.partners[action.openedBy].comfortFood} 😤"`
              : `${openerName} unboxed your ${drop?.name ?? 'gift'} and smiled! 💛`,
          timestamp: new Date().toISOString(),
        },
      };
    }

    case 'REDEEM_COUPON': {
      const target = state.coupons.find((c) => c.id === action.couponId);
      if (!target || target.redeemedAt) return state;
      return {
        ...state,
        coupons: state.coupons.map((c) =>
          c.id === action.couponId ? { ...c, redeemedAt: formatTodayShort() } : c
        ),
        lastPartnerPing: {
          from: action.byPartner,
          message: `${state.partners[action.byPartner].name} just REDEEMED "${target.title}"! Time to deliver 🧋`,
          timestamp: new Date().toISOString(),
        },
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
  soundOn: boolean;
  toggleSound: () => void;
  toast: ToastNotice | null;
  showToast: (title: string, subtitle?: string, tone?: ToastNotice['tone']) => void;
  moveMyAvatar: (x: number, y: number) => void;
  pokePartner: () => void;
  petMochi: () => void;
  feedMochi: () => void;
  addDevXp: (amount?: number) => void;
  setMood: (mood: MoodId) => void;
  toggleLdrMode: () => void;
  selectChapter: (chapterId: ChapterId) => void;
  toggleGoodnightLamp: () => void;
  submitPromptAnswer: (text: string) => void;
  cycleNextPrompt: () => void;
  setMindSyncClue: (clue: string) => void;
  submitMindSyncGuess: (guessValue: number) => void;
  startNewMindSync: () => void;
  startKitchen: (ingredients: string[], timingScore: number) => void;
  finishKitchen: (toppingId: string, timingScore: number) => void;
  resetKitchen: () => void;
  saveDoodle: (imageDataUrl: string | null, caption: string, sticker: string) => void;
  addMagnet: (text: string, category: 'date' | 'countdown' | 'todo') => void;
  toggleMagnet: (id: string) => void;
  buyOrToggleDecor: (itemId: string) => void;
  setDecorOffset: (itemId: string, x: number, y: number) => void;
  sendFreeCare: (kind: 'tea' | 'blanket' | 'dance') => void;
  sendSurpriseDrop: (dropId: string, note: string) => void;
  openGift: (giftId: string, forgiveChoice?: 'forgiven' | 'teased') => void;
  redeemCoupon: (couponId: string) => void;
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
    if (!parsed || !parsed.mindSync || !parsed.kitchen || !parsed.doodles) {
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
  const [soundOn, setSoundOn] = useState(true);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  useEffect(() => {
    sfx.enabled = soundOn;
  }, [soundOn]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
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

    // 1. Unopened wrapped gifts
    count += state.gifts.filter((g) => g.toPartner === forPartner && !g.openedAt).length;

    // 2. Mind Sync waiting for this partner's guess
    if (
      state.mindSync.guesser === forPartner &&
      state.mindSync.clue &&
      state.mindSync.guessValue === null
    ) {
      count += 1;
    }

    // 3. Midnight Kitchen sizzling & waiting for this partner to plate
    if (
      state.kitchen.phase === 'awaiting-partner' &&
      state.kitchen.starter === other
    ) {
      count += 1;
    }

    // 4. Mochi 50% fed waiting for Synergy
    if (state.mochi.fedBy[other] && !state.mochi.fedBy[forPartner]) {
      count += 1;
    }

    // 5. Blind Prompt waiting
    const activePrompt = state.prompts[state.activePromptIndex];
    if (activePrompt?.answers[other] && !activePrompt.answers[forPartner]) {
      count += 1;
    }

    // 6. Goodnight Lamp half-dimmed
    if (
      state.goodnight.tuckedIn[other] &&
      !state.goodnight.tuckedIn[forPartner] &&
      !state.goodnight.lightsOff
    ) {
      count += 1;
    }

    // 7. Couple Plus Hero Celebration waiting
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
      setActivePartner: (p) => {
        sfx.pop();
        setActivePartner(p);
      },
      soundOn,
      toggleSound: () => setSoundOn((prev) => !prev),
      toast,
      showToast,
      moveMyAvatar: (x, y) => {
        sfx.tick();
        dispatch({ type: 'MOVE_AVATAR', partnerId: activePartner, x, y });
      },
      pokePartner: () => {
        sfx.boop();
        dispatch({ type: 'POKE_PARTNER', fromPartner: activePartner });
        showToast(
          `Booped ${state.partners[otherPartner].name}! 👉`,
          'They jumped right off the rug (+2 XP)',
          'warm'
        );
      },
      petMochi: () => {
        sfx.purr();
        dispatch({ type: 'PET_MOCHI', partnerId: activePartner });
      },
      feedMochi: () => {
        const otherFed = state.mochi.fedBy[otherPartner];
        const alreadyFed = state.mochi.fedBy[activePartner];
        if (alreadyFed) {
          sfx.pop();
          showToast(
            'You already tossed Mochi a snack!',
            `Switch to ${state.partners[otherPartner].name}'s phone for Co-op Synergy.`,
            'gentle'
          );
          return;
        }
        dispatch({ type: 'FEED_MOCHI', partnerId: activePartner });
        if (otherFed) {
          sfx.celebrate();
          const xp = computeXpGain(40, state.couplePlus.isPro);
          showToast(
            'Co-op Synergy Burst! ✨',
            `+${xp} Bond XP & +25 Sunlight — Keepsake pinned!`,
            'synergy'
          );
        } else {
          sfx.toss();
          showToast(
            'Nice catch! (50% Care)',
            `${state.partners[otherPartner].name}'s turn to trigger Co-op Synergy!`,
            'warm'
          );
        }
      },
      addDevXp: (amount = 80) => {
        sfx.celebrate();
        dispatch({ type: 'ADD_DEV_XP', amount });
        showToast(`Dev Boost: +${amount} Bond XP`, '+40 Sunlight added!', 'plus');
      },
      setMood: (mood) => {
        const meta = MOODS.find((m) => m.id === mood);
        if (meta?.isStormy) sfx.thunder();
        else sfx.pop();
        dispatch({ type: 'SET_MOOD', partnerId: activePartner, mood });
        if (meta) {
          showToast(
            `Mood: ${meta.label} ${meta.emoji}`,
            meta.isStormy
              ? `Storm clouds rolled in! ${state.partners[otherPartner].name} was alerted.`
              : `${state.partners[otherPartner].name} can see your vibe.`,
            meta.isStormy ? 'gentle' : 'warm'
          );
        }
      },
      toggleLdrMode: () => {
        sfx.pop();
        dispatch({ type: 'TOGGLE_LDR' });
      },
      selectChapter: (chapterId) => {
        const chapter = CHAPTERS.find((c) => c.id === chapterId);
        if (!chapter) return;
        if (chapter.requiresPlus && !state.couplePlus.isPro) {
          showToast('Kyoto Rain Loft is a Couple Plus chapter', 'Gift Plus to unlock for both!', 'plus');
          return;
        }
        if (state.bondXp < chapter.minXp) {
          showToast(`Unlocks at ${chapter.minXp} Bond XP`, 'Play Mind Sync / Kitchen or tap +80 XP!', 'gentle');
          return;
        }
        sfx.celebrate();
        dispatch({ type: 'SELECT_CHAPTER', chapterId });
        showToast(`Moved into ${chapter.name}`, chapter.subtitle, 'warm');
      },
      toggleGoodnightLamp: () => {
        const partnerTucked = state.goodnight.tuckedIn[otherPartner];
        const alreadyLightsOff = state.goodnight.lightsOff;
        dispatch({ type: 'TOGGLE_GOODNIGHT', partnerId: activePartner });
        if (alreadyLightsOff) {
          sfx.purr();
          showToast('Good morning! ☀️', 'Curtains open, sunlight back.', 'warm');
        } else if (partnerTucked && !state.goodnight.tuckedIn[activePartner]) {
          sfx.celebrate();
          showToast('Goodnight, you two 🌙', 'Starry night mode on + Streak credit!', 'synergy');
        } else {
          sfx.pop();
          showToast('Bedside lamp dimmed', `${state.partners[otherPartner].name} sees half the bed waiting.`, 'gentle');
        }
      },
      submitPromptAnswer: (text) => {
        const current = state.prompts[state.activePromptIndex];
        const partnerAnswered = Boolean(current?.answers[otherPartner]);
        dispatch({ type: 'SUBMIT_PROMPT', partnerId: activePartner, text });
        if (partnerAnswered) {
          sfx.celebrate();
          showToast('Blind Reveal Unlocked! 💌', '+30 Sunlight & Keepsake saved.', 'synergy');
        } else {
          sfx.pop();
          showToast('Answer sealed!', `Frosted on ${state.partners[otherPartner].name}'s phone until they answer.`, 'warm');
        }
      },
      cycleNextPrompt: () => {
        sfx.pop();
        dispatch({ type: 'NEXT_PROMPT' });
      },
      setMindSyncClue: (clue) => {
        sfx.purr();
        dispatch({ type: 'SET_MINDSYNC_CLUE', partnerId: activePartner, clue });
        showToast(
          'Clue transmitted! 📻',
          `Switch to ${state.partners[otherPartner].name}'s phone to guess on the dial!`,
          'warm'
        );
      },
      submitMindSyncGuess: (guessValue) => {
        const dist = Math.abs(state.mindSync.targetValue - guessValue);
        if (dist <= 16) sfx.celebrate();
        else sfx.fail();
        dispatch({ type: 'SUBMIT_MINDSYNC_GUESS', partnerId: activePartner, guessValue });
      },
      startNewMindSync: () => {
        sfx.pop();
        dispatch({ type: 'START_NEW_MINDSYNC', setter: activePartner });
      },
      startKitchen: (ingredients, timingScore) => {
        sfx.sizzleDing();
        dispatch({ type: 'KITCHEN_START', partnerId: activePartner, ingredients, timingScore });
        showToast(
          'Pan is sizzling! 🍳',
          `Switch to ${state.partners[otherPartner].name}'s phone to add the final topping!`,
          'warm'
        );
      },
      finishKitchen: (toppingId, timingScore) => {
        const avg = Math.round((state.kitchen.starterTimingScore + timingScore) / 2);
        if (avg >= 55) sfx.celebrate();
        else sfx.fail();
        dispatch({ type: 'KITCHEN_FINISH', partnerId: activePartner, toppingId, timingScore });
      },
      resetKitchen: () => {
        sfx.pop();
        dispatch({ type: 'KITCHEN_RESET' });
      },
      saveDoodle: (imageDataUrl, caption, sticker) => {
        sfx.celebrate();
        dispatch({ type: 'SAVE_DOODLE', author: activePartner, imageDataUrl, caption, sticker });
        showToast(
          'Pinned to Fridge & Lock Screen! 🎨',
          `${state.partners[otherPartner].name}'s widget updated live (+10 ☀️).`,
          'synergy'
        );
      },
      addMagnet: (text, category) => {
        sfx.pop();
        dispatch({ type: 'ADD_MAGNET', author: activePartner, text, category });
      },
      toggleMagnet: (id) => {
        sfx.pop();
        dispatch({ type: 'TOGGLE_MAGNET', id });
      },
      buyOrToggleDecor: (itemId) => {
        const item = ROOM_DECOR_CATALOG.find((d) => d.id === itemId);
        if (!item) return;
        const owned = state.ownedDecorIds.includes(itemId);
        if (!owned && state.sunlightBalance < item.costSunlight) {
          sfx.fail();
          showToast('Need more Sunlight!', 'Play Mind Sync or Midnight Kitchen to earn ☀️.', 'gentle');
          return;
        }
        sfx.celebrate();
        dispatch({ type: 'BUY_OR_TOGGLE_DECOR', itemId });
        if (!owned) showToast(`Placed ${item.name}!`, 'Visible in both Nooks right now.', 'warm');
      },
      setDecorOffset: (itemId, x, y) => {
        dispatch({ type: 'SET_DECOR_OFFSET', itemId, x, y });
      },
      sendFreeCare: (kind) => {
        sfx.purr();
        dispatch({ type: 'SEND_FREE_CARE', fromPartner: activePartner, kind });
        showToast('Warmth delivered! 💛', `${state.partners[otherPartner].name} felt that right away (+12 XP).`, 'warm');
      },
      sendSurpriseDrop: (dropId, note) => {
        sfx.celebrate();
        const drop = SURPRISE_DROP_CATALOG.find((d) => d.id === dropId);
        dispatch({ type: 'SEND_SURPRISE_DROP', fromPartner: activePartner, dropId, note });
        showToast(
          `Wrapped ${drop?.name ?? 'Gift'} dropped! 🎁`,
          `Switch to ${state.partners[otherPartner].name}'s phone to unbox (zero price shown).`,
          'synergy'
        );
      },
      openGift: (giftId, forgiveChoice) => {
        sfx.celebrate();
        dispatch({ type: 'OPEN_GIFT', giftId, openedBy: activePartner, forgiveChoice });
        showToast('Memory saved to your Nook! ✨', 'Check your Wall Shelf or Coupon Wallet.', 'warm');
      },
      redeemCoupon: (couponId) => {
        sfx.celebrate();
        dispatch({ type: 'REDEEM_COUPON', couponId, byPartner: activePartner });
        showToast('IOU Coupon Redeemed! 🧋', `${state.partners[otherPartner].name} has been notified to pay up!`, 'synergy');
      },
      giftCouplePlus: (plan) => {
        sfx.celebrate();
        dispatch({ type: 'GIFT_COUPLE_PLUS', fromPartner: activePartner, plan });
        showToast(
          'Couple Plus Gifted! ✨',
          `Switch to ${state.partners[otherPartner].name}'s phone for their Hero Celebration!`,
          'plus'
        );
      },
      dismissPlusCelebration: () => {
        sfx.celebrate();
        dispatch({ type: 'DISMISS_PLUS_CELEBRATION' });
      },
      resetPrototype: () => {
        sfx.pop();
        localStorage.removeItem(STORAGE_KEY);
        dispatch({ type: 'RESET_ALL' });
        setActivePartner('maya');
        showToast('Fresh Nook reset', 'Alex already left a Mind Sync clue on the Radio!', 'gentle');
      },
      getUnreadBadgeCount,
    }),
    [state, activePartner, otherPartner, soundOn, toast]
  );

  return <CoupleContext.Provider value={value}>{children}</CoupleContext.Provider>;
};

export function useCouple(): CoupleContextValue {
  const ctx = useContext(CoupleContext);
  if (!ctx) throw new Error('useCouple must be used within CoupleProvider');
  return ctx;
}
