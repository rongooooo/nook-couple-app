import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { SURPRISE_DROP_CATALOG } from '../../data/catalog';
import { sfx } from '../../lib/sound';
import type { PlacedGift } from '../../types/nook';

interface GiftUnboxModalProps {
  gift: PlacedGift;
  senderName: string;
  onCompleteUnbox: (giftId: string, forgiveChoice?: 'forgiven' | 'teased') => void;
  onClose: () => void;
}

export const GiftUnboxModal: React.FC<GiftUnboxModalProps> = ({
  gift,
  senderName,
  onCompleteUnbox,
  onClose,
}) => {
  const [unwrapped, setUnwrapped] = useState(false);
  const drop = SURPRISE_DROP_CATALOG.find((d) => d.id === gift.dropId);

  if (!drop) return null;

  const isWhiteFlag = drop.roomVisual === 'white-flag';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#231B18]/55 p-4 backdrop-blur-[3px]">
      <div className="relative w-full max-w-[340px] overflow-hidden rounded-[30px] border border-[#EED9C5] bg-[#FAF6F0] p-6 text-center shadow-2xl">
        {!unwrapped ? (
          <>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FBE7DA] px-3 py-1 text-[11px] font-extrabold text-[#B55C38]">
              <Sparkles className="h-3 w-3" />
              A Surprise from {senderName}
            </span>

            <div className="my-6 flex justify-center">
              <div className="animate-gift-bounce flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-[#FBE7D8] to-[#F4C4A8] shadow-inner">
                <svg width="80" height="80" viewBox="0 0 64 64" fill="none">
                  <rect x="10" y="24" width="44" height="30" rx="6" fill="#F4C2A6" stroke="#5C4942" strokeWidth="2.6" />
                  <rect x="6" y="16" width="52" height="11" rx="4" fill="#E88D67" stroke="#5C4942" strokeWidth="2.6" />
                  <rect x="28" y="16" width="8" height="38" fill="#FFF8EE" stroke="#5C4942" strokeWidth="2" />
                  <path d="M32 16C24 6 15 9 19 16H32Z" fill="#FFF8EE" stroke="#5C4942" strokeWidth="2.2" />
                  <path d="M32 16C40 6 49 9 45 16H32Z" fill="#FFF8EE" stroke="#5C4942" strokeWidth="2.2" />
                </svg>
              </div>
            </div>

            <h2 className="font-serif-display text-xl font-semibold text-[#3B2F2F]">
              {senderName} wrapped something for you
            </h2>
            <p className="mt-1.5 text-xs text-[#7D6A62]">
              Tap below to untie the silk ribbon and read their note.
            </p>

            <button
              type="button"
              onClick={() => {
                sfx.celebrate();
                setUnwrapped(true);
              }}
              className="mt-5 w-full rounded-2xl bg-[#E88D67] py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#D27049] active:scale-[0.98]"
            >
              Untie the Ribbon 🎀
            </button>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 w-full py-1.5 text-[11px] font-bold text-[#958075]"
            >
              Save for later
            </button>
          </>
        ) : (
          <>
            {/* Zero price tag shown anywhere to the recipient */}
            <div className="pointer-events-none absolute top-4 inset-x-0 flex justify-center gap-12 text-xl animate-sparkle-burst">
              <span>✨</span>
              <span>💛</span>
              <span>✨</span>
            </div>

            <div className="mx-auto mt-2 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#FFF4E0] to-[#FBE0CC] text-5xl shadow-inner ring-4 ring-white">
              {drop.icon}
            </div>

            <p className="mt-4 text-[10px] font-extrabold uppercase tracking-wider text-[#B65632]">
              From {senderName} • Just for You
            </p>
            <h2 className="mt-1 font-serif-display text-xl font-semibold text-[#3B2F2F]">
              {drop.name}
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-[#7A6358]">
              {drop.recipientHeadline}
            </p>

            <div className="mt-4 rounded-2xl border border-[#EADBC9] bg-[#FFFDF9] p-4 text-left shadow-xs">
              <p className="font-serif-display text-sm italic leading-relaxed text-[#3B2F2F]">
                “{gift.note}”
              </p>
              <p className="mt-2 text-right text-[11px] font-extrabold text-[#B65632]">
                — {senderName}
              </p>
            </div>

            {isWhiteFlag ? (
              <div className="mt-5 space-y-2">
                <button
                  type="button"
                  onClick={() => onCompleteUnbox(gift.id, 'forgiven')}
                  className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[#E88D67] py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#D27049] active:scale-[0.98]"
                >
                  <Heart className="h-3.5 w-3.5 fill-current" />
                  Okay fine, come here 💛 (Forgive)
                </button>
                <button
                  type="button"
                  onClick={() => onCompleteUnbox(gift.id, 'teased')}
                  className="w-full rounded-2xl border border-[#E5D7C6] bg-[#FFFDF9] py-2.5 text-xs font-extrabold text-[#7A5644] transition hover:bg-[#F5ECE2]"
                >
                  Hmm... throw in boba too 😤
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onCompleteUnbox(gift.id)}
                className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[#E88D67] py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#D27049] active:scale-[0.98]"
              >
                <Heart className="h-3.5 w-3.5 fill-current" />
                {drop.roomVisual === 'boba-iou'
                  ? 'Save Coupon to My Wallet 🧋'
                  : 'Keep in Our Nook & Memory Shelf'}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};
