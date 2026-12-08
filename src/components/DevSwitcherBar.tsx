import React from 'react';
import { CloudMoon, RotateCcw, Smartphone, Sparkles } from 'lucide-react';
import { useCouple } from '../store/coupleStore';
import type { PartnerId } from '../types/nook';

export const DevSwitcherBar: React.FC = () => {
  const {
    state,
    activePartner,
    setActivePartner,
    addDevXp,
    toggleLdrMode,
    resetPrototype,
    getUnreadBadgeCount,
  } = useCouple();

  const partners: { id: PartnerId; label: string; city: string; dot: string }[] = [
    { id: 'maya', label: "Maya's Phone", city: state.partners.maya.city, dot: '#E88D67' },
    { id: 'alex', label: "Alex's Phone", city: state.partners.alex.city, dot: '#6F8F72' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#E3D5C4] bg-[#FAF6F0]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2.5 px-4 py-2.5">
        {/* Brand pill */}
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E88D67] font-serif-display text-base font-bold text-white shadow-xs">
            N
          </span>
          <div className="leading-tight">
            <p className="font-serif-display text-sm font-semibold text-[#3B2F2F]">
              Nook <span className="font-sans text-[11px] font-bold text-[#9A8174]">• Prototype M1</span>
            </p>
            <p className="text-[10px] font-semibold text-[#8A7469]">
              Live two-partner local sync
            </p>
          </div>
        </div>

        {/* Live Perspective Switcher */}
        <div className="flex items-center gap-1 rounded-2xl border border-[#E4D6C5] bg-[#EFE6DA] p-1">
          {partners.map((p) => {
            const isActive = activePartner === p.id;
            const badge = getUnreadBadgeCount(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActivePartner(p.id)}
                className={`relative flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                  isActive
                    ? 'bg-[#FFFDF9] text-[#3B2F2F] shadow-xs'
                    : 'text-[#7A665C] hover:text-[#3B2F2F]'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: p.dot }}
                />
                <Smartphone className="h-3.5 w-3.5 opacity-70" />
                <span>{p.label}</span>
                {badge > 0 && (
                  <span className="ml-0.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#E88D67] px-1 text-[10px] font-extrabold text-white shadow-xs">
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Dev Playtest Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleLdrMode}
            className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-extrabold transition ${
              state.isLdrMode
                ? 'border-[#C8CEE6] bg-[#EEF0FA] text-[#42487A]'
                : 'border-[#E4D6C5] bg-[#FFFDF9] text-[#6D5B55]'
            }`}
            title="Toggle Split-Sky LDR window"
          >
            <CloudMoon className="h-3.5 w-3.5" />
            {state.isLdrMode ? 'LDR Split-Sky' : 'Same City'}
          </button>

          <button
            type="button"
            onClick={() => addDevXp(80)}
            className="inline-flex items-center gap-1 rounded-xl bg-[#3B2F2F] px-2.5 py-1.5 text-[11px] font-extrabold text-[#FCE29C] shadow-xs transition hover:bg-[#4F3F3F] active:scale-95"
            title="Boost Bond XP to preview Mochi stages & Starlit Balcony"
          >
            <Sparkles className="h-3.5 w-3.5" />
            +80 Bond XP
          </button>

          <button
            type="button"
            onClick={resetPrototype}
            className="inline-flex items-center justify-center rounded-xl border border-[#E4D6C5] bg-[#FFFDF9] p-1.5 text-[#7D6A62] transition hover:bg-[#F5ECE2]"
            title="Reset prototype state"
            aria-label="Reset prototype state"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
