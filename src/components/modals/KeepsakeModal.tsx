import React from 'react';
import { X } from 'lucide-react';
import type { MemoryKeepsake } from '../../types/nook';

interface KeepsakeModalProps {
  keepsake: MemoryKeepsake;
  onClose: () => void;
}

export const KeepsakeModal: React.FC<KeepsakeModalProps> = ({ keepsake, onClose }) => {
  const iconEmoji =
    keepsake.icon === 'sprout'
      ? '🌱'
      : keepsake.icon === 'heart'
        ? '💛'
        : keepsake.icon === 'gift'
          ? '🎁'
          : keepsake.icon === 'prompt'
            ? '💌'
            : keepsake.icon === 'rose'
              ? '🌹'
              : keepsake.icon === 'radio'
                ? '📻'
                : keepsake.icon === 'noodle'
                  ? '🍜'
                  : '🌙';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#231B18]/50 p-4 backdrop-blur-[2px]">
      <div className="relative w-full max-w-[330px] rounded-[28px] border border-[#EADBC9] bg-[#FAF6F0] p-5 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#EFE6DB] text-[#6D5B55] hover:bg-[#E6D9C9]"
          aria-label="Close memory"
        >
          <X className="h-4 w-4" />
        </button>

        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl text-white shadow-xs"
          style={{ backgroundColor: keepsake.accent }}
        >
          {iconEmoji}
        </div>

        <p className="mt-3 text-[10px] font-extrabold uppercase tracking-wider text-[#9A8174]">
          Memory Shelf Keepsake • {keepsake.dateLabel}
        </p>
        <h3 className="mt-0.5 font-serif-display text-lg font-semibold text-[#3B2F2F]">
          {keepsake.title}
        </h3>

        <div className="mt-3 rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-3.5">
          <p className="text-xs leading-relaxed text-[#5C4942]">{keepsake.note}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full rounded-xl bg-[#3B2F2F] py-2.5 text-xs font-extrabold text-[#FAF6F0]"
        >
          Back to Our Nook
        </button>
      </div>
    </div>
  );
};
