import React, { useState } from 'react';
import { Check, Shield, Sparkles, X } from 'lucide-react';

interface CouplePlusModalProps {
  partnerName: string;
  isAlreadyPro: boolean;
  onGiftPlus: (plan: 'monthly' | 'annual') => void;
  onClose: () => void;
}

export const CouplePlusModal: React.FC<CouplePlusModalProps> = ({
  partnerName,
  isAlreadyPro,
  onGiftPlus,
  onClose,
}) => {
  const [plan, setPlan] = useState<'annual' | 'monthly'>('annual');

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1A1C33]/60 p-4 backdrop-blur-[3px]">
      <div className="relative w-full max-w-[360px] overflow-hidden rounded-[30px] border border-[#5B5F97] bg-gradient-to-b from-[#282C50] to-[#3B3961] p-5 text-[#FAF6F0] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[#FAF6F0] hover:bg-white/20"
          aria-label="Close paywall"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="inline-flex items-center gap-1 rounded-full bg-[#F4B942]/20 px-3 py-1 text-[10px] font-extrabold tracking-wider text-[#FCE29C]">
          <Sparkles className="h-3 w-3" />
          ONE PLAN COVERS BOTH
        </span>

        <h2 className="mt-2.5 font-serif-display text-2xl font-semibold leading-snug">
          Gift Couple Plus to both of you
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-[#D8D8F0]">
          Only one partner needs to subscribe. {partnerName} gets a warm celebration modal with <strong>zero price tags</strong> shown.
        </p>

        <ul className="mt-4 space-y-2 text-xs">
          {[
            'Unlock Kyoto Rain Loft exclusive chapter',
            '1.5× Bond XP for faster Mochi evolutions',
            '3 Glowing Streak Shields for busy weeks',
            'AI Partner Wingman & Private Cheat Sheet (Milestone 3)',
          ].map((perk) => (
            <li key={perk} className="flex items-center gap-2">
              <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#F4B942]/25 text-[#FCE29C]">
                <Check className="h-3 w-3" />
              </span>
              <span className="font-semibold text-[#F5F1FA]">{perk}</span>
            </li>
          ))}
        </ul>

        {isAlreadyPro ? (
          <div className="mt-5 rounded-2xl bg-white/12 p-3.5 text-center text-xs font-extrabold text-[#FCE29C]">
            <Shield className="mx-auto mb-1 h-5 w-5" />
            Couple Plus is already active for both of you!
          </div>
        ) : (
          <>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPlan('annual')}
                className={`relative rounded-2xl border p-3 text-left transition ${
                  plan === 'annual'
                    ? 'border-[#F4B942] bg-[#F4B942]/18 ring-2 ring-[#F4B942]/40'
                    : 'border-white/15 bg-white/5'
                }`}
              >
                <span className="absolute -top-2 right-2 rounded-full bg-[#F4B942] px-2 py-0.5 text-[9px] font-extrabold text-[#2B2214]">
                  SAVE 52%
                </span>
                <p className="text-[11px] font-bold text-[#DCDCF2]">Annual</p>
                <p className="mt-0.5 text-base font-extrabold">$39.99</p>
                <p className="text-[10px] text-[#CFCFE8]">$3.33/mo • both phones</p>
              </button>

              <button
                type="button"
                onClick={() => setPlan('monthly')}
                className={`rounded-2xl border p-3 text-left transition ${
                  plan === 'monthly'
                    ? 'border-[#F4B942] bg-[#F4B942]/18 ring-2 ring-[#F4B942]/40'
                    : 'border-white/15 bg-white/5'
                }`}
              >
                <p className="text-[11px] font-bold text-[#DCDCF2]">Monthly</p>
                <p className="mt-0.5 text-base font-extrabold">$6.99</p>
                <p className="text-[10px] text-[#CFCFE8]">Cancel anytime</p>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onGiftPlus(plan);
                onClose();
              }}
              className="mt-4 w-full rounded-2xl bg-[#F4B942] py-3 text-xs font-extrabold text-[#2B2214] shadow-md transition hover:brightness-105 active:scale-[0.98]"
            >
              Gift Plus to Me & {partnerName} ✨
            </button>
            <p className="mt-2 text-center text-[10px] text-[#C8C8E4]">
              Simulated RevenueCat shared entitlement for local playtesting.
            </p>
          </>
        )}
      </div>
    </div>
  );
};
