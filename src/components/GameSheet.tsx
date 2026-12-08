import React from 'react';
import { X } from 'lucide-react';
import { sfx } from '../lib/sound';

interface GameSheetProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const GameSheet: React.FC<GameSheetProps> = ({
  title,
  subtitle,
  onClose,
  children,
}) => {
  return (
    <div
      onClick={() => {
        sfx.pop();
        onClose();
      }}
      className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-[#1E1714]/55 p-0 sm:p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[430px] max-h-[86dvh] flex flex-col overflow-hidden rounded-t-[30px] sm:rounded-[30px] border-t sm:border border-[#EADBC9] bg-[#FAF6F0] shadow-2xl"
      >
        {/* Drag handle & Header */}
        <div className="shrink-0 border-b border-[#EFE5D8] bg-[#FAF6F0] px-5 pt-3 pb-3">
          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-[#D9C9B8] sm:hidden" />
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-serif-display text-lg font-semibold text-[#3B2F2F] leading-tight">
                {title}
              </h2>
              {subtitle && (
                <p className="text-[11px] font-semibold text-[#8A7569]">{subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                sfx.pop();
                onClose();
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFE6DA] text-[#5C4942] transition hover:bg-[#E4D6C5]"
              aria-label="Close panel"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Sheet Body */}
        <div className="nook-scroll flex-1 overflow-y-auto px-4 pt-3.5 pb-6">
          {children}
        </div>
      </div>
    </div>
  );
};
