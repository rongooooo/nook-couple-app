import React, { useState } from 'react';
import { Check, Gift, Heart, Sparkles, Sun } from 'lucide-react';
import { ROOM_DECOR_CATALOG, SURPRISE_DROP_CATALOG } from '../../data/catalog';
import { useCouple } from '../../store/coupleStore';
import type { SurpriseDropItem } from '../../types/nook';

interface ShopViewProps {
  initialSection?: 'sunlight' | 'drops';
  onOpenPlusPaywall: () => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  initialSection = 'sunlight',
  onOpenPlusPaywall,
}) => {
  const {
    state,
    otherPartner,
    buyOrToggleDecor,
    sendSurpriseDrop,
  } = useCouple();

  const [section, setSection] = useState<'sunlight' | 'drops'>(initialSection);
  const [selectedDrop, setSelectedDrop] = useState<SurpriseDropItem | null>(null);
  const [note, setNote] = useState('');

  const partner = state.partners[otherPartner];

  const openComposer = (drop: SurpriseDropItem) => {
    setSelectedDrop(drop);
    setNote(drop.defaultNote);
  };

  const handleSendDrop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDrop) return;
    sendSurpriseDrop(selectedDrop.id, note);
    setSelectedDrop(null);
    setNote('');
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Header + Sunlight Balance */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A8174]">
            Nook Boutique
          </p>
          <h1 className="font-serif-display text-xl font-semibold text-[#3B2F2F]">
            Decor & Surprises
          </h1>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-[#EADCCB] bg-[#FFFDF9] px-3 py-1.5 text-xs font-extrabold text-[#9A6814] shadow-xs">
          <Sun className="h-3.5 w-3.5 fill-[#F4B942] text-[#F4B942]" />
          <span>{state.sunlightBalance} Sunlight</span>
        </div>
      </div>

      {/* Hero Upgrade Banner ("Gift Plus to both of you") */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2B2F54] via-[#3A3F6D] to-[#564A75] p-4 text-[#FAF6F0] shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/14 px-2.5 py-0.5 text-[10px] font-extrabold text-[#FCE29C]">
              <Sparkles className="h-3 w-3" />
              ONE PLAN COVERS BOTH
            </span>
            <h2 className="mt-1.5 font-serif-display text-base font-semibold">
              {state.couplePlus.isPro
                ? 'Couple Plus is Active for Both of You'
                : `Gift Couple Plus to you & ${partner.name}`}
            </h2>
            <p className="mt-1 text-[11px] leading-relaxed text-[#DDDDF2]">
              {state.couplePlus.isPro
                ? '1.5× Bond XP, glowing Streak Shields & Kyoto Rain Loft unlocked.'
                : 'Unlocks 1.5× Bond XP, Streak Shields & Kyoto Rain Loft. Zero price tag shown to your partner.'}
            </p>
          </div>
        </div>
        {!state.couplePlus.isPro && (
          <button
            type="button"
            onClick={onOpenPlusPaywall}
            className="mt-3 w-full rounded-xl bg-[#F4B942] py-2 text-xs font-extrabold text-[#2B2214] shadow-xs transition hover:brightness-105 active:scale-[0.98]"
          >
            See Couple Plus ($6.99/mo • Covers Both)
          </button>
        )}
      </div>

      {/* Segmented Tabs */}
      <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#EAE0D3] bg-[#F2E9DE] p-1">
        <button
          type="button"
          onClick={() => setSection('sunlight')}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition ${
            section === 'sunlight'
              ? 'bg-[#FFFDF9] text-[#3B2F2F] shadow-xs'
              : 'text-[#7C685E]'
          }`}
        >
          <Sun className="h-3.5 w-3.5 text-[#E5A324]" />
          Sunlight Shop (Free)
        </button>
        <button
          type="button"
          onClick={() => setSection('drops')}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition ${
            section === 'drops'
              ? 'bg-[#FFFDF9] text-[#3B2F2F] shadow-xs'
              : 'text-[#7C685E]'
          }`}
        >
          <Gift className="h-3.5 w-3.5 text-[#E88D67]" />
          Secret Drops
        </button>
      </div>

      {/* SECTION 1: SUNLIGHT SHOP (FREE EARNED CURRENCY) */}
      {section === 'sunlight' && (
        <div className="grid grid-cols-2 gap-2.5">
          {ROOM_DECOR_CATALOG.map((item) => {
            const owned = state.ownedDecorIds.includes(item.id);
            const placed = state.placedDecorIds.includes(item.id);
            const canAfford = state.sunlightBalance >= item.costSunlight;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-3 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF2E8] text-lg">
                      {item.slot === 'rug'
                        ? '🧶'
                        : item.slot === 'plant'
                          ? '🪴'
                          : item.slot === 'lights'
                            ? '✨'
                            : item.slot === 'tea'
                              ? '🫖'
                              : item.slot === 'vinyl'
                                ? '🎵'
                                : '🧢'}
                    </span>
                    {item.badge && (
                      <span className="rounded-full bg-[#F9E7DB] px-2 py-0.5 text-[9px] font-extrabold text-[#B55C38]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-xs font-extrabold text-[#3B2F2F]">{item.name}</h3>
                  <p className="mt-0.5 text-[10.5px] leading-snug text-[#7D6A62]">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => buyOrToggleDecor(item.id)}
                  className={`mt-3 flex w-full items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-extrabold transition active:scale-95 ${
                    placed
                      ? 'bg-[#E3ECE1] text-[#436444]'
                      : owned
                        ? 'bg-[#EFE6DB] text-[#5C4942]'
                        : canAfford
                          ? 'bg-[#E88D67] text-white hover:bg-[#D27049]'
                          : 'bg-[#F3ECE4] text-[#A28F85]'
                  }`}
                >
                  {placed ? (
                    <>
                      <Check className="h-3 w-3" /> In Room
                    </>
                  ) : owned ? (
                    'Place in Room'
                  ) : (
                    <>
                      <Sun className="h-3 w-3 fill-current" /> {item.costSunlight}
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* SECTION 2: SECRET SURPRISE DROPS ($1.99–$3.99, ZERO PRICE TO RECIPIENT) */}
      {section === 'drops' && (
        <div className="space-y-3">
          <div className="rounded-2xl border border-[#F0D3C3] bg-[#FFF4EC] px-3.5 py-2.5 text-[11px] font-semibold text-[#8A4E33]">
            💛 <strong>Ethical Gift Law:</strong> {partner.name} will NEVER see a price tag—only a bouncing wrapped box in the Nook and your personal note.
          </div>

          {SURPRISE_DROP_CATALOG.map((drop) => (
            <div
              key={drop.id}
              className="rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-3.5 shadow-xs"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF0E6] text-2xl">
                  {drop.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-[#3B2F2F]">{drop.name}</h3>
                    <span className="rounded-full bg-[#F5ECE2] px-2.5 py-0.5 text-[11px] font-extrabold text-[#5C4942]">
                      ${drop.priceUsd.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-[10.5px] font-bold text-[#C26842]">{drop.tagline}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#7D6A62]">
                    {drop.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openComposer(drop)}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#E88D67] py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#D27049] active:scale-[0.98]"
              >
                <Gift className="h-3.5 w-3.5" />
                Wrap & Send to {partner.name}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Inline Gift Note Composer Drawer */}
      {selectedDrop && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2A201C]/45 p-4 backdrop-blur-[2px]">
          <form
            onSubmit={handleSendDrop}
            className="w-full max-w-[360px] rounded-[28px] border border-[#EADBC9] bg-[#FAF6F0] p-5 shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFFDF9] text-2xl shadow-xs">
                {selectedDrop.icon}
              </span>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#B65632]">
                  Secret Wrapped Drop • ${selectedDrop.priceUsd.toFixed(2)}
                </p>
                <h3 className="font-serif-display text-base font-semibold text-[#3B2F2F]">
                  {selectedDrop.name}
                </h3>
              </div>
            </div>

            <label className="mt-4 block text-xs font-extrabold text-[#5C4942]">
              Write your note for {partner.name}
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="mt-1.5 w-full resize-none rounded-xl border border-[#E5D7C6] bg-white p-3 text-sm text-[#3B2F2F] focus:border-[#E88D67] focus:outline-none"
            />
            <p className="mt-1.5 text-[10.5px] font-semibold text-[#8A756A]">
              Simulated IAP in Web Prototype • {partner.name} sees zero dollar amounts.
            </p>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedDrop(null)}
                className="flex-1 rounded-xl border border-[#E5D7C6] bg-[#FFFDF9] py-2.5 text-xs font-extrabold text-[#6D5B55]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex flex-[1.5] items-center justify-center gap-1.5 rounded-xl bg-[#E88D67] py-2.5 text-xs font-extrabold text-white shadow-xs hover:bg-[#D27049]"
              >
                <Heart className="h-3.5 w-3.5 fill-current" />
                Send Wrapped Gift
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
