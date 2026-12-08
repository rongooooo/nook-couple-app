import React from 'react';
import { Shield, Sparkles } from 'lucide-react';

interface HeroCelebrationModalProps {
  giftedByName: string;
  onCelebrate: () => void;
}

export const HeroCelebrationModal: React.FC<HeroCelebrationModalProps> = ({
  giftedByName,
  onCelebrate,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A32]/65 p-4 backdrop-blur-[3px]">
      {/* Zero price tag shown to the recipient — purely romantic celebration */}
      <div className="relative w-full max-w-[340px] overflow-hidden rounded-[30px] border border-[#5B5F97] bg-gradient-to-b from-[#2A2E54] via-[#343966] to-[#4A4369] p-6 text-center text-[#FAF6F0] shadow-2xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F4B942]/20 text-[#FCE29C] ring-4 ring-[#F4B942]/30">
          <Sparkles className="h-8 w-8" />
        </div>

        <p className="mt-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FCE29C]">
          A Special Upgrade for Both of You
        </p>
        <h2 className="mt-1.5 font-serif-display text-2xl font-semibold leading-snug">
          {giftedByName} unlocked Couple Plus!
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[#DCDCF2]">
          Your shared Nook just got even warmer. Everything is now unlocked on both of your phones automatically.
        </p>

        <div className="mt-4 space-y-2 rounded-2xl bg-white/10 p-3.5 text-left text-xs">
          <div className="flex items-center gap-2">
            <span>🌧️</span>
            <span className="font-bold">Kyoto Rain Loft chapter unlocked</span>
          </div>
          <div className="flex items-center gap-2">
            <span>✨</span>
            <span className="font-bold">1.5× Bond XP for Mochi’s evolution</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="h-3.5 w-3.5 text-[#FCE29C]" />
            <span className="font-bold">3 Glowing Streak Shields activated</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onCelebrate}
          className="mt-5 w-full rounded-2xl bg-[#F4B942] py-3 text-xs font-extrabold text-[#2B2214] shadow-md transition hover:brightness-105 active:scale-[0.98]"
        >
          Yay! Explore Kyoto Rain Loft ✨
        </button>
      </div>
    </div>
  );
};
