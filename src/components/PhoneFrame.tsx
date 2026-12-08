import React from 'react';
import { Compass, Home, MessageCircleHeart, ShoppingBag } from 'lucide-react';
import { useCouple } from '../store/coupleStore';
import type { AppTab } from '../types/nook';

interface PhoneFrameProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  children: React.ReactNode;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  activeTab,
  onSelectTab,
  children,
}) => {
  const { state, activePartner, otherPartner, toast } = useCouple();
  const me = state.partners[activePartner];

  const activePrompt = state.prompts[state.activePromptIndex];
  const promptNeedsMyReply =
    Boolean(activePrompt?.answers[otherPartner]) && !activePrompt?.answers[activePartner];

  const hasGiftWaiting = state.gifts.some(
    (g) => g.toPartner === activePartner && !g.openedAt
  );

  const navItems: {
    id: AppTab;
    label: string;
    icon: React.FC<{ className?: string }>;
    dot?: boolean;
  }[] = [
    { id: 'nook', label: 'Nook', icon: Home, dot: hasGiftWaiting },
    { id: 'prompt', label: 'Prompt', icon: MessageCircleHeart, dot: promptNeedsMyReply },
    { id: 'shop', label: 'Shop', icon: ShoppingBag },
    { id: 'world', label: 'World', icon: Compass },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[408px] rounded-[30px] border-[4px] border-[#2C2421] bg-[#FAF6F0] shadow-[0_20px_50px_rgba(44,36,33,0.18)] overflow-hidden sm:rounded-[46px] sm:border-[10px] sm:shadow-[0_28px_70px_rgba(44,36,33,0.22)]">
      {/* iOS-style Status Bar & Dynamic Island */}
      <div className="relative flex items-center justify-between bg-[#FAF6F0] px-5 pt-2.5 pb-1.5 text-[11px] font-extrabold text-[#3B2F2F] sm:px-6 sm:pt-3 sm:pb-2">
        <span>{me.localTimeLabel}</span>
        <div className="hidden h-5 w-24 rounded-full bg-[#241E1C] sm:block" />
        <span
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold text-[#3B2F2F]"
          style={{ backgroundColor: me.avatarBg }}
        >
          {me.name}
        </span>
      </div>

      {/* Live Toast Overlay inside Phone */}
      {toast && (
        <div className="pointer-events-none fixed top-20 inset-x-4 z-40 mx-auto max-w-[360px] sm:absolute sm:top-14">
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

      {/* Main Scrollable Viewport */}
      <main className="nook-scroll min-h-[580px] px-3.5 pt-2 pb-20 sm:h-[670px] sm:overflow-y-auto sm:px-4">
        {children}
      </main>

      {/* Bottom Tab Navigation */}
      <nav className="sticky bottom-0 inset-x-0 border-t border-[#EAE0D3] bg-[#FFFDF9]/95 px-3 pt-2 pb-3 backdrop-blur-md sm:absolute">
        <div className="grid grid-cols-4 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative flex flex-col items-center gap-1 rounded-2xl py-1.5 transition ${
                  isActive
                    ? 'bg-[#FBF0E6] text-[#D27049]'
                    : 'text-[#8D796F] hover:text-[#3B2F2F]'
                }`}
              >
                <div className="relative">
                  <Icon className="h-5 w-5" />
                  {item.dot && (
                    <span className="absolute -top-0.5 -right-1 h-2.5 w-2.5 rounded-full bg-[#E88D67] ring-2 ring-[#FFFDF9]" />
                  )}
                </div>
                <span className="text-[10px] font-extrabold">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
