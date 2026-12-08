import React, { useState } from 'react';
import { DevSwitcherBar } from './components/DevSwitcherBar';
import { PhoneFrame } from './components/PhoneFrame';
import { CouplePlusModal } from './components/modals/CouplePlusModal';
import { GiftUnboxModal } from './components/modals/GiftUnboxModal';
import { HeroCelebrationModal } from './components/modals/HeroCelebrationModal';
import { KeepsakeModal } from './components/modals/KeepsakeModal';
import { DailyPromptView } from './features/prompt/DailyPromptView';
import { LivingRoomView } from './features/room/LivingRoomView';
import { ShopView } from './features/shop/ShopView';
import { WorldPreviewView } from './features/world/WorldPreviewView';
import { CoupleProvider, useCouple } from './store/coupleStore';
import type { AppTab, MemoryKeepsake, PlacedGift } from './types/nook';

const NookShell: React.FC = () => {
  const {
    state,
    otherPartner,
    openGift,
    giftCouplePlus,
    dismissPlusCelebration,
    selectChapter,
  } = useCouple();

  const [activeTab, setActiveTab] = useState<AppTab>('nook');
  const [shopSection, setShopSection] = useState<'sunlight' | 'drops'>('sunlight');
  const [activeGiftModal, setActiveGiftModal] = useState<PlacedGift | null>(null);
  const [activeKeepsake, setActiveKeepsake] = useState<MemoryKeepsake | null>(null);
  const [showPlusModal, setShowPlusModal] = useState(false);

  const partner = state.partners[otherPartner];

  // Show the zero-price romantic Hero Celebration automatically on the recipient partner's phone
  const showHeroCelebration =
    state.couplePlus.isPro &&
    state.couplePlus.giftedBy === otherPartner &&
    !state.couplePlus.partnerCelebrationSeen;

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#F9F2E7_0%,_#EFE5D8_65%,_#E7DAC9_100%)] text-[#3B2F2F]">
      <DevSwitcherBar />

      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-6 lg:flex-row lg:items-start lg:justify-center lg:py-8">
        {/* Mobile Prototype Frame */}
        <PhoneFrame activeTab={activeTab} onSelectTab={setActiveTab}>
          {activeTab === 'nook' && (
            <LivingRoomView
              onOpenGift={(gift) => setActiveGiftModal(gift)}
              onOpenKeepsake={(ks) => setActiveKeepsake(ks)}
              onOpenPlusPaywall={() => setShowPlusModal(true)}
              onJumpToSurpriseShop={() => {
                setShopSection('drops');
                setActiveTab('shop');
              }}
            />
          )}

          {activeTab === 'prompt' && <DailyPromptView />}

          {activeTab === 'shop' && (
            <ShopView
              key={shopSection}
              initialSection={shopSection}
              onOpenPlusPaywall={() => setShowPlusModal(true)}
            />
          )}

          {activeTab === 'world' && <WorldPreviewView />}
        </PhoneFrame>

        {/* Side Playtest Guide Card (Desktop helper) */}
        <aside className="w-full max-w-[408px] lg:max-w-[320px] space-y-3.5">
          <div className="rounded-3xl border border-[#E5D7C6] bg-[#FAF6F0]/90 p-5 shadow-sm backdrop-blur-xs">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B65632]">
              Playtest Walkthrough
            </p>
            <h2 className="mt-1 font-serif-display text-lg font-semibold text-[#3B2F2F]">
              Try 2-Partner Live Sync
            </h2>
            <ol className="mt-3 space-y-2.5 text-xs text-[#5C4942]">
              <li className="flex gap-2">
                <span className="font-extrabold text-[#E88D67]">1.</span>
                <span>
                  <strong>Co-op Synergy:</strong> Tap Mochi on Maya’s phone (50%), then switch to <strong>Alex’s Phone</strong> and complete the other 50%.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="font-extrabold text-[#E88D67]">2.</span>
                <span>
                  <strong>Blind Reveal Prompt:</strong> Answer in the <em>Prompt</em> tab on Maya’s phone, then switch to Alex to see the frosted blur until he replies.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="font-extrabold text-[#E88D67]">3.</span>
                <span>
                  <strong>Zero-Price Surprise Drop:</strong> From Alex’s phone, open <em>Shop → Secret Drops</em> and send the Glass-Dome Rose. Switch back to Maya to untie the ribbon!
                </span>
              </li>
              <li className="flex gap-2">
                <span className="font-extrabold text-[#E88D67]">4.</span>
                <span>
                  <strong>One Plan Covers Both:</strong> Gift <em>Couple Plus</em> from one phone, then switch to the other phone for the romantic Hero Celebration modal.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="font-extrabold text-[#E88D67]">5.</span>
                <span>
                  <strong>Mochi Evolution & Chapters:</strong> Tap <em>+80 Bond XP</em> in the top bar to watch Mochi evolve through all 4 SVG stages and unlock Starlit Balcony!
                </span>
              </li>
            </ol>
          </div>

          {state.lastPartnerPing && (
            <div className="rounded-2xl border border-[#E5D7C6] bg-[#FFFDF9] p-4 shadow-xs">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#8E776C]">
                Latest Shared Sync Event
              </p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-[#3B2F2F]">
                {state.lastPartnerPing.message}
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* Modals */}
      {activeGiftModal && (
        <GiftUnboxModal
          gift={activeGiftModal}
          senderName={state.partners[activeGiftModal.fromPartner].name}
          onCompleteUnbox={(giftId) => {
            openGift(giftId);
            setActiveGiftModal(null);
          }}
          onClose={() => setActiveGiftModal(null)}
        />
      )}

      {activeKeepsake && (
        <KeepsakeModal
          keepsake={activeKeepsake}
          onClose={() => setActiveKeepsake(null)}
        />
      )}

      {showPlusModal && (
        <CouplePlusModal
          partnerName={partner.name}
          isAlreadyPro={state.couplePlus.isPro}
          onGiftPlus={(plan) => giftCouplePlus(plan)}
          onClose={() => setShowPlusModal(false)}
        />
      )}

      {showHeroCelebration && state.couplePlus.giftedBy && (
        <HeroCelebrationModal
          giftedByName={state.partners[state.couplePlus.giftedBy].name}
          onCelebrate={() => {
            dismissPlusCelebration();
            selectChapter('kyoto-rain-loft');
            setActiveTab('nook');
          }}
        />
      )}
    </div>
  );
};

export function App() {
  return (
    <CoupleProvider>
      <NookShell />
    </CoupleProvider>
  );
}

export default App;
