import React, { useState } from 'react';
import {
  Flame,
  HeartHandshake,
  Lock,
  Palette,
  Radio,
  Shield,
  ShoppingBag,
  Sparkles,
  Sun,
  UtensilsCrossed,
} from 'lucide-react';
import { DevSwitcherBar } from './components/DevSwitcherBar';
import { GameSheet } from './components/GameSheet';
import { CouplePlusModal } from './components/modals/CouplePlusModal';
import { GiftUnboxModal } from './components/modals/GiftUnboxModal';
import { HeroCelebrationModal } from './components/modals/HeroCelebrationModal';
import { KeepsakeModal } from './components/modals/KeepsakeModal';
import { InteractiveNookStage } from './components/room/InteractiveNookStage';
import { CHAPTERS, getMochiStage, MOODS } from './data/catalog';
import { CarePackageDrawer } from './features/care/CarePackageDrawer';
import { DoodleWidgetFridge } from './features/doodle/DoodleWidgetFridge';
import { MidnightKitchenGame } from './features/games/MidnightKitchenGame';
import { MindSyncGame } from './features/games/MindSyncGame';
import { ShopView } from './features/shop/ShopView';
import { sfx } from './lib/sound';
import { CoupleProvider, useCouple } from './store/coupleStore';
import type { ActiveModal, MemoryKeepsake, PlacedGift } from './types/nook';

const NookLivingGame: React.FC = () => {
  const {
    state,
    activePartner,
    otherPartner,
    toast,
    selectChapter,
    openGift,
    giftCouplePlus,
    dismissPlusCelebration,
  } = useCouple();

  const [activeSheet, setActiveSheet] = useState<ActiveModal>(null);
  const [activeGiftModal, setActiveGiftModal] = useState<PlacedGift | null>(null);
  const [activeKeepsake, setActiveKeepsake] = useState<MemoryKeepsake | null>(null);

  const partner = state.partners[otherPartner];
  const stageMeta = getMochiStage(state.bondXp);
  const partnerMoodMeta = MOODS.find((m) => m.id === partner.currentMood) ?? MOODS[0];
  const partnerIsStormy = Boolean(partnerMoodMeta.isStormy);

  const mindSyncAlert =
    state.mindSync.guesser === activePartner &&
    Boolean(state.mindSync.clue) &&
    state.mindSync.guessValue === null;

  const kitchenAlert =
    state.kitchen.phase === 'awaiting-partner' && state.kitchen.starter === otherPartner;

  const myOpenCoupons = state.coupons.filter(
    (c) => c.toPartner === activePartner && !c.redeemedAt
  ).length;

  const showHeroCelebration =
    state.couplePlus.isPro &&
    state.couplePlus.giftedBy === otherPartner &&
    !state.couplePlus.partnerCelebrationSeen;

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#EFE5D8] text-[#3B2F2F]">
      <DevSwitcherBar />

      {/* Main Layout: Full-bleed living room on mobile, framed phone + guide on wide desktop */}
      <div className="flex-1 flex flex-col lg:flex-row lg:items-center lg:justify-center lg:gap-8 lg:px-6 lg:py-6">
        {/* GAME VIEWPORT */}
        <div className="relative flex-1 flex flex-col w-full lg:flex-none lg:w-[412px] lg:h-[750px] lg:rounded-[44px] lg:border-[10px] lg:border-[#2C2421] bg-[#FAF6F0] lg:shadow-[0_28px_70px_rgba(44,36,33,0.24)] overflow-hidden">
          {/* FLOATING TOP GAME HUD */}
          <div className="pointer-events-none absolute top-2.5 inset-x-3 z-30 flex items-center justify-between gap-1.5">
            <div className="pointer-events-auto flex items-center gap-1.5">
              <div className="flex items-center gap-1 rounded-full border border-[#EADCCB] bg-[#FFFDF9]/92 px-2.5 py-1 text-[11px] font-extrabold text-[#3B2F2F] shadow-sm backdrop-blur-sm">
                <Flame className="h-3.5 w-3.5 fill-[#E88D67] text-[#E88D67]" />
                <span>{state.streakCount}d</span>
                {state.couplePlus.isPro && (
                  <Shield className="h-3 w-3 fill-[#F4B942] text-[#C88818]" />
                )}
              </div>

              <div className="flex items-center gap-1 rounded-full border border-[#EADCCB] bg-[#FFFDF9]/92 px-2.5 py-1 text-[11px] font-extrabold text-[#9A6814] shadow-sm backdrop-blur-sm">
                <Sun className="h-3.5 w-3.5 fill-[#F4B942] text-[#F4B942]" />
                <span>{state.sunlightBalance}</span>
              </div>

              <div className="flex items-center gap-1 rounded-full border border-[#EADCCB] bg-[#FFFDF9]/92 px-2.5 py-1 text-[11px] font-extrabold text-[#6D4D3D] shadow-sm backdrop-blur-sm">
                <span>Lv.{stageMeta.stage}</span>
                <span className="text-[#C4714A]">{state.bondXp} XP</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                sfx.pop();
                setActiveSheet('plus');
              }}
              className={`pointer-events-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-extrabold shadow-sm transition active:scale-95 ${
                state.couplePlus.isPro
                  ? 'bg-[#3B3F6B] text-[#FCE29C]'
                  : 'bg-[#F9E0D1]/95 text-[#A84D2B]'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              {state.couplePlus.isPro ? 'Plus ✨' : 'Plus'}
            </button>
          </div>

          {/* DEFCON 1 STORM CLOUD NUDGE BANNER */}
          {partnerIsStormy && (
            <button
              type="button"
              onClick={() => {
                sfx.pop();
                setActiveSheet('care');
              }}
              className="absolute top-12 inset-x-3 z-30 flex items-center justify-between gap-2 rounded-2xl border border-[#DFBFC9] bg-[#FFF1F5]/95 px-3 py-2 text-left shadow-md backdrop-blur-sm"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-lg">{partnerMoodMeta.emoji}</span>
                <p className="truncate text-[11px] font-extrabold text-[#573440]">
                  {partner.name} {partnerMoodMeta.partnerNudge}
                </p>
              </div>
              <span className="shrink-0 rounded-xl bg-[#E88D67] px-2.5 py-1 text-[10px] font-extrabold text-white">
                Send Care
              </span>
            </button>
          )}

          {/* LIVE TOAST OVERLAY */}
          {toast && (
            <div className="pointer-events-none absolute top-14 inset-x-4 z-40">
              <div
                className={`rounded-2xl border px-3.5 py-2.5 shadow-lg backdrop-blur-md ${
                  toast.tone === 'synergy'
                    ? 'border-[#F0C87B] bg-[#FFF8E6]/96 text-[#5C3D12]'
                    : toast.tone === 'plus'
                      ? 'border-[#656AA3] bg-[#2D3159]/96 text-[#FCE29C]'
                      : 'border-[#E6D6C4] bg-[#FFFDF9]/96 text-[#3B2F2F]'
                }`}
              >
                <p className="text-xs font-extrabold">{toast.title}</p>
                {toast.subtitle && (
                  <p className="mt-0.5 text-[11px] opacity-85">{toast.subtitle}</p>
                )}
              </div>
            </div>
          )}

          {/* FULL-BLEED INTERACTIVE LIVING ROOM */}
          <div className="relative flex-1 min-h-[480px]">
            <InteractiveNookStage
              onOpenMindSync={() => setActiveSheet('play')}
              onOpenKitchen={() => setActiveSheet('kitchen')}
              onOpenDoodle={() => setActiveSheet('doodle')}
              onOpenGift={(gift) => setActiveGiftModal(gift)}
              onOpenKeepsake={(ks) => setActiveKeepsake(ks)}
            />
          </div>

          {/* COMPACT CHAPTER STRIP ABOVE DOCK */}
          <div className="shrink-0 flex items-center justify-between gap-1.5 border-t border-[#E8DAC8] bg-[#F6EEE3] px-3 py-1.5 overflow-x-auto">
            {CHAPTERS.map((ch) => {
              const isActive = state.activeChapter === ch.id;
              const lockedPlus = Boolean(ch.requiresPlus && !state.couplePlus.isPro);
              const lockedXp = state.bondXp < ch.minXp;
              const locked = lockedPlus || lockedXp;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    if (lockedPlus) setActiveSheet('plus');
                    else selectChapter(ch.id);
                  }}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-extrabold transition ${
                    isActive
                      ? 'border-[#E88D67] bg-[#FFFDF9] text-[#3B2F2F] shadow-xs'
                      : 'border-transparent bg-[#ECE1D3]/80 text-[#7A655A]'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/15"
                    style={{ backgroundColor: ch.swatch }}
                  />
                  <span>{ch.name}</span>
                  {locked && <Lock className="h-2.5 w-2.5 opacity-70" />}
                </button>
              );
            })}
          </div>

          {/* TACTILE FLOATING GAME DOCK */}
          <nav className="shrink-0 border-t border-[#E6D8C7] bg-[#FFFDF9] px-2 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <div className="grid grid-cols-5 gap-1">
              {[
                {
                  id: 'play' as const,
                  label: 'Play',
                  icon: Radio,
                  badge: mindSyncAlert ? '!' : null,
                },
                {
                  id: 'kitchen' as const,
                  label: 'Cook',
                  icon: UtensilsCrossed,
                  badge: kitchenAlert ? '!' : null,
                },
                {
                  id: 'doodle' as const,
                  label: 'Fridge',
                  icon: Palette,
                  badge: null,
                },
                {
                  id: 'care' as const,
                  label: 'Care',
                  icon: HeartHandshake,
                  badge: myOpenCoupons > 0 ? String(myOpenCoupons) : null,
                },
                {
                  id: 'shop' as const,
                  label: 'Shop',
                  icon: ShoppingBag,
                  badge: null,
                },
              ].map((item) => {
                const Icon = item.icon;
                const active = activeSheet === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      sfx.pop();
                      setActiveSheet(item.id);
                    }}
                    className={`relative flex flex-col items-center gap-0.5 rounded-2xl py-1.5 transition active:scale-95 ${
                      active
                        ? 'bg-[#FBF0E6] text-[#D27049]'
                        : 'text-[#6D5B55] hover:bg-[#FAF4EC]'
                    }`}
                  >
                    <div className="relative">
                      <Icon className="h-5 w-5" />
                      {item.badge && (
                        <span className="absolute -top-1 -right-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E88D67] px-1 text-[9px] font-extrabold text-white ring-2 ring-[#FFFDF9]">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-extrabold">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Desktop-Only Quick Playtest Sidebar */}
        <aside className="hidden lg:block w-[320px] space-y-3.5">
          <div className="rounded-3xl border border-[#E5D7C6] bg-[#FAF6F0]/92 p-5 shadow-sm">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B65632]">
              Nook 2.0 • Living Game
            </p>
            <h2 className="mt-1 font-serif-display text-lg font-semibold text-[#3B2F2F]">
              4 Real Loops to Playtest
            </h2>
            <ol className="mt-3 space-y-2.5 text-xs text-[#5C4942]">
              <li className="flex gap-2">
                <span className="font-extrabold text-[#E88D67]">1.</span>
                <span>
                  <strong>Living Room Physics:</strong> Tap the floor to walk, tap <strong>{partner.name}</strong> to boop them, or toss 🐟 snacks / 🧶 yarn to Mochi!
                </span>
              </li>
              <li className="flex gap-2">
                <span className="font-extrabold text-[#E88D67]">2.</span>
                <span>
                  <strong>Mind Sync Duel (📻):</strong> Alex ALREADY left a secret Wavelength clue! Drag the dial to guess, then set a clue back!
                </span>
              </li>
              <li className="flex gap-2">
                <span className="font-extrabold text-[#E88D67]">3.</span>
                <span>
                  <strong>Midnight Kitchen (🍳):</strong> Nail the 60fps sizzle bar as Maya, switch to Alex to drop the secret topping — aim for 5★ or a 💀 Cursed Dish!
                </span>
              </li>
              <li className="flex gap-2">
                <span className="font-extrabold text-[#E88D67]">4.</span>
                <span>
                  <strong>Doodle → iOS Lock Screen (🎨) & Peace Offerings (💛):</strong> Draw with your finger, preview the live Lock Screen widget, or send 🏳️ White Flag Mochi!
                </span>
              </li>
            </ol>
          </div>

          {state.lastPartnerPing && (
            <div className="rounded-2xl border border-[#E5D7C6] bg-[#FFFDF9] p-4 shadow-xs">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#8E776C]">
                Latest Live Sync Event
              </p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-[#3B2F2F]">
                {state.lastPartnerPing.message}
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* GAME SHEETS (Slide up right over the living room!) */}
      {activeSheet === 'play' && (
        <GameSheet
          title="Play Together"
          subtitle="Mind Sync Psychic Duel & Blind-Reveal Prompts"
          onClose={() => setActiveSheet(null)}
        >
          <MindSyncGame />
        </GameSheet>
      )}

      {activeSheet === 'kitchen' && (
        <GameSheet
          title="Midnight Kitchen"
          subtitle="2-Step Co-op Sizzle Timing & Couple Cookbook"
          onClose={() => setActiveSheet(null)}
        >
          <MidnightKitchenGame />
        </GameSheet>
      )}

      {activeSheet === 'doodle' && (
        <GameSheet
          title="Fridge & Lock Screen"
          subtitle="Finger Doodle Pad, Live iOS Widget & Date Magnets"
          onClose={() => setActiveSheet(null)}
        >
          <DoodleWidgetFridge />
        </GameSheet>
      )}

      {activeSheet === 'care' && (
        <GameSheet
          title="Mood, Care & IOU Wallet"
          subtitle="Storm Cloud Comforts, Peace Offerings & Coupons"
          onClose={() => setActiveSheet(null)}
        >
          <CarePackageDrawer />
        </GameSheet>
      )}

      {activeSheet === 'shop' && (
        <GameSheet
          title="Nook Boutique"
          subtitle="Sunlight Room Decor & Secret Wrapped Drops"
          onClose={() => setActiveSheet(null)}
        >
          <ShopView onOpenPlusPaywall={() => setActiveSheet('plus')} />
        </GameSheet>
      )}

      {/* MODALS */}
      {activeSheet === 'plus' && (
        <CouplePlusModal
          partnerName={partner.name}
          isAlreadyPro={state.couplePlus.isPro}
          onGiftPlus={(plan) => giftCouplePlus(plan)}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {activeGiftModal && (
        <GiftUnboxModal
          gift={activeGiftModal}
          senderName={state.partners[activeGiftModal.fromPartner].name}
          onCompleteUnbox={(giftId, forgiveChoice) => {
            openGift(giftId, forgiveChoice);
            setActiveGiftModal(null);
          }}
          onClose={() => setActiveGiftModal(null)}
        />
      )}

      {activeKeepsake && (
        <KeepsakeModal keepsake={activeKeepsake} onClose={() => setActiveKeepsake(null)} />
      )}

      {showHeroCelebration && state.couplePlus.giftedBy && (
        <HeroCelebrationModal
          giftedByName={state.partners[state.couplePlus.giftedBy].name}
          onCelebrate={() => {
            dismissPlusCelebration();
            selectChapter('kyoto-rain-loft');
            setActiveSheet(null);
          }}
        />
      )}
    </div>
  );
};

export function App() {
  return (
    <CoupleProvider>
      <NookLivingGame />
    </CoupleProvider>
  );
}

export default App;
