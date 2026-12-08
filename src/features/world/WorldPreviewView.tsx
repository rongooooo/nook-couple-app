import React from 'react';
import { Compass, HeartHandshake, Map, Refrigerator, Smartphone, Sparkles } from 'lucide-react';
import { useCouple } from '../../store/coupleStore';

export const WorldPreviewView: React.FC = () => {
  const { state, otherPartner } = useCouple();
  const partner = state.partners[otherPartner];

  return (
    <div className="space-y-4 pb-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A8174]">
          Expanded Nook World
        </p>
        <h1 className="font-serif-display text-xl font-semibold text-[#3B2F2F]">
          Next Milestones Preview
        </h1>
        <p className="mt-1 text-xs text-[#7D6A62]">
          Milestone 1 covers your Living Room, Mochi, Blind Reveal Prompt, Split-Sky Window, Secret Drops & Couple Plus. Here is what unlocks next:
        </p>
      </div>

      {/* Milestone 2 Card */}
      <div className="rounded-2xl border border-[#EADBC9] bg-[#FFFDF9] p-4 shadow-xs">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#FBF0DC] px-2.5 py-0.5 text-[10px] font-extrabold text-[#9A6814]">
          <Sparkles className="h-3 w-3" />
          MILESTONE 2 — READY NEXT
        </span>
        <div className="mt-3 space-y-3">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF0E6] text-[#D27049]">
              <Smartphone className="h-4.5 w-4.5" />
            </span>
            <div>
              <h3 className="text-xs font-extrabold text-[#3B2F2F]">
                Home-Screen Widget Preview & Doodle Pad
              </h3>
              <p className="text-[11px] text-[#7D6A62]">
                HTML5 canvas finger doodle + sticky note synced live onto an interactive iOS Lock/Home Screen widget preview.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E9F1E8] text-[#5B7D5C]">
              <Refrigerator className="h-4.5 w-4.5" />
            </span>
            <div>
              <h3 className="text-xs font-extrabold text-[#3B2F2F]">
                Kitchen Fridge & Weekly “Proof of Life” Polaroids
              </h3>
              <p className="text-[11px] text-[#7D6A62]">
                Colorful fridge magnets for date ideas, shared countdowns ({state.daysTogether} days together!), and pinned side-by-side sky polaroids.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8EAEF] text-[#9A4E69]">
              <HeartHandshake className="h-4.5 w-4.5" />
            </span>
            <div>
              <h3 className="text-xs font-extrabold text-[#3B2F2F]">
                Full Peace Offering Care Drawer & IOU Coupon Wallet
              </h3>
              <p className="text-[11px] text-[#7D6A62]">
                Free Tea & Blanket Tuck + White Flag Mochi (“Forgive (for now)”) and redeemable {partner.comfortFood} IOU coupons.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Milestone 3 Card */}
      <div className="rounded-2xl border border-[#EADBC9] bg-[#FFFDF9] p-4 shadow-xs">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#ECEEF9] px-2.5 py-0.5 text-[10px] font-extrabold text-[#494F80]">
          <Compass className="h-3 w-3" />
          MILESTONE 3 — WORLD & DATA MOAT
        </span>
        <div className="mt-3 space-y-3">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF0FA] text-[#494F80]">
              <Map className="h-4.5 w-4.5" />
            </span>
            <div>
              <h3 className="text-xs font-extrabold text-[#3B2F2F]">
                3-Zone Isometric World (Apartment → Street → Travel Map)
              </h3>
              <p className="text-[11px] text-[#7D6A62]">
                Unpack cardboard moving boxes, visit the Corner Cafe (watch out for Charred Ramen!), Wishing Tree Time Capsules, and drive your camper van toward Kyoto & Seoul.
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-[#FAF6F0] p-3 text-[11px] text-[#6D5B55]">
            <strong>Private Partner Cheat Sheet (Preview):</strong> {partner.name}’s comfort craving is already remembered as <span className="font-extrabold text-[#B65632]">{partner.comfortFood}</span>. Milestone 3 adds Mind Read quizzes & delayed AI Wingman nudges.
          </div>
        </div>
      </div>
    </div>
  );
};
