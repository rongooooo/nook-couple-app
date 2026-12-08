import React, { useState } from 'react';
import { CheckCircle2, Gift, HeartHandshake, Ticket } from 'lucide-react';
import { MOODS, SURPRISE_DROP_CATALOG } from '../../data/catalog';
import { sfx } from '../../lib/sound';
import { useCouple } from '../../store/coupleStore';
import type { SurpriseDropItem } from '../../types/nook';

export const CarePackageDrawer: React.FC = () => {
  const {
    state,
    activePartner,
    otherPartner,
    setMood,
    sendFreeCare,
    sendSurpriseDrop,
    redeemCoupon,
  } = useCouple();

  const [tab, setTab] = useState<'care' | 'coupons'>('care');
  const [selectedDrop, setSelectedDrop] = useState<SurpriseDropItem | null>(null);
  const [note, setNote] = useState('');

  const me = state.partners[activePartner];
  const partner = state.partners[otherPartner];
  const partnerMood = MOODS.find((m) => m.id === partner.currentMood) ?? MOODS[0];
  const myCoupons = state.coupons.filter((c) => c.toPartner === activePartner);

  const peaceDrops = SURPRISE_DROP_CATALOG.filter((d) => d.kind === 'peace-offering');

  return (
    <div className="space-y-4 pb-4">
      {/* Sub-tabs */}
      <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#EAE0D3] bg-[#F2E8DC] p-1">
        <button
          type="button"
          onClick={() => {
            sfx.pop();
            setTab('care');
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition ${
            tab === 'care' ? 'bg-[#FFFDF9] text-[#3B2F2F] shadow-xs' : 'text-[#7C685E]'
          }`}
        >
          <HeartHandshake className="h-3.5 w-3.5 text-[#E88D67]" />
          Mood & Care
        </button>
        <button
          type="button"
          onClick={() => {
            sfx.pop();
            setTab('coupons');
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition ${
            tab === 'coupons' ? 'bg-[#FFFDF9] text-[#3B2F2F] shadow-xs' : 'text-[#7C685E]'
          }`}
        >
          <Ticket className="h-3.5 w-3.5 text-[#6F8F72]" />
          IOU Wallet ({myCoupons.filter((c) => !c.redeemedAt).length})
        </button>
      </div>

      {tab === 'coupons' ? (
        <div className="space-y-2.5">
          {myCoupons.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#DFCFBD] bg-[#FFFDF9] p-6 text-center">
              <p className="text-2xl">🎟️</p>
              <p className="mt-2 text-xs font-extrabold text-[#3B2F2F]">
                No IOU coupons in {me.name}’s wallet yet
              </p>
              <p className="mt-1 text-[11px] text-[#7D6A62]">
                When {partner.name} sends a Comfort Craving IOU Drop, your redeemable coupon appears here!
              </p>
            </div>
          ) : (
            myCoupons.map((cpn) => (
              <div
                key={cpn.id}
                className={`relative overflow-hidden rounded-2xl border-2 border-dashed p-4 shadow-xs ${
                  cpn.redeemedAt
                    ? 'border-[#D8D0C6] bg-[#F5F0EA] opacity-70'
                    : 'border-[#E88D67] bg-gradient-to-r from-[#FFF9F1] to-[#FFF1E6]'
                }`}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-2xl shadow-xs">
                      {cpn.icon}
                    </span>
                    <div>
                      <p className="text-xs font-extrabold text-[#3B2F2F]">{cpn.title}</p>
                      <p className="text-[10.5px] font-bold text-[#9A6852]">
                        From {state.partners[cpn.fromPartner].name}
                      </p>
                    </div>
                  </div>
                  {cpn.redeemedAt ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E3ECE1] px-2.5 py-1 text-[10px] font-extrabold text-[#446846]">
                      <CheckCircle2 className="h-3 w-3" />
                      Used {cpn.redeemedAt}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => redeemCoupon(cpn.id)}
                      className="rounded-xl bg-[#E88D67] px-3 py-1.5 text-[11px] font-extrabold text-white shadow-xs transition hover:bg-[#D27049] active:scale-95"
                    >
                      Redeem!
                    </button>
                  )}
                </div>
                <p className="mt-2.5 text-[11px] italic text-[#5C4942]">“{cpn.note}”</p>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Your Mood Selector */}
          <div className="rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-3.5 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-[#3B2F2F]">Set Your Room Vibe</p>
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${partnerMood.tint} ${partnerMood.border}`}
              >
                {partner.name}: {partnerMood.emoji} {partnerMood.shortLabel}
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {MOODS.map((m) => {
                const active = me.currentMood === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMood(m.id)}
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] font-bold transition ${
                      active
                        ? `${m.tint} ${m.border} ring-2 ring-[#E88D67]/35`
                        : 'border-[#EAE0D3] bg-[#FAF6F0] text-[#6D5B55]'
                    }`}
                  >
                    <span>{m.emoji}</span>
                    <span>{m.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Always-Free Instant Comforts */}
          <div className="space-y-2">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#6F8F72]">
              Always-Free Instant Comforts
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { kind: 'tea' as const, emoji: '🍵', label: 'Warm Tea' },
                { kind: 'blanket' as const, emoji: '🧣', label: 'Blanket Tuck' },
                { kind: 'dance' as const, emoji: '🕺', label: 'Apology Dance' },
              ].map((item) => (
                <button
                  key={item.kind}
                  type="button"
                  onClick={() => sendFreeCare(item.kind)}
                  className="flex flex-col items-center gap-1 rounded-2xl border border-[#DCE6D9] bg-[#F4F9F3] p-3 text-center transition hover:bg-[#EAF3E8] active:scale-95"
                >
                  <span className="text-2xl">{item.emoji}</span>
                  <span className="text-[11px] font-extrabold text-[#3A543B]">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Paid Hero Peace Offerings (Zero price to recipient!) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B65632]">
                Hero Peace Offerings
              </p>
              <span className="text-[10px] font-bold text-[#8E776C]">
                Zero price shown to {partner.name}
              </span>
            </div>

            {peaceDrops.map((drop) => (
              <div
                key={drop.id}
                className="flex items-center justify-between gap-2.5 rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-3 shadow-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF0E6] text-2xl">
                    {drop.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#3B2F2F]">{drop.name}</p>
                    <p className="truncate text-[10.5px] text-[#7D6A62]">
                      {drop.roomVisual === 'boba-iou'
                        ? `Auto-pulls ${partner.name}'s fave: ${partner.comfortFood}`
                        : drop.tagline}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sfx.pop();
                    setSelectedDrop(drop);
                    setNote(
                      drop.roomVisual === 'boba-iou'
                        ? `Next ${partner.comfortFood} run is 100% on me. Tap Redeem anytime!`
                        : drop.defaultNote
                    );
                  }}
                  className="shrink-0 rounded-xl bg-[#E88D67] px-3 py-2 text-[11px] font-extrabold text-white shadow-xs transition hover:bg-[#D27049] active:scale-95"
                >
                  ${drop.priceUsd.toFixed(2)}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Wrapped Note Composer */}
      {selectedDrop && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2A201C]/50 p-4 backdrop-blur-[2px]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendSurpriseDrop(selectedDrop.id, note);
              setSelectedDrop(null);
            }}
            className="w-full max-w-[350px] rounded-[28px] border border-[#EADBC9] bg-[#FAF6F0] p-5 shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-2xl shadow-xs">
                {selectedDrop.icon}
              </span>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#B65632]">
                  Wrapped Peace Offering • ${selectedDrop.priceUsd.toFixed(2)}
                </p>
                <h3 className="font-serif-display text-base font-semibold text-[#3B2F2F]">
                  {selectedDrop.name}
                </h3>
              </div>
            </div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="mt-3 w-full resize-none rounded-xl border border-[#E5D7C6] bg-white p-3 text-xs text-[#3B2F2F] focus:border-[#E88D67] focus:outline-none"
            />
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedDrop(null)}
                className="flex-1 rounded-xl border border-[#E5D7C6] bg-white py-2.5 text-xs font-extrabold text-[#6D5B55]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex flex-[1.5] items-center justify-center gap-1.5 rounded-xl bg-[#E88D67] py-2.5 text-xs font-extrabold text-white shadow-xs"
              >
                <Gift className="h-3.5 w-3.5" />
                Deploy Wrapped Gift
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
