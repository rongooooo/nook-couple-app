import React from 'react';
import { CloudMoon, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useCouple } from '../store/coupleStore';
import type { PartnerId } from '../types/nook';

export const DevSwitcherBar: React.FC = () => {
  const {
    state,
    activePartner,
    setActivePartner,
    soundOn,
    toggleSound,
    addDevXp,
    toggleLdrMode,
    resetPrototype,
    getUnreadBadgeCount,
  } = useCouple();

  const partners: { id: PartnerId; label: string; dot: string }[] = [
    { id: 'maya', label: 'Maya', dot: '#E88D67' },
    { id: 'alex', label: 'Alex', dot: '#6F8F72' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#E3D5C4] bg-[#FAF6F0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2">
        {/* Live Maya / Alex Switcher (Compact & thumb-friendly on iPhone) */}
        <div className="flex items-center gap-1 rounded-2xl border border-[#E4D6C5] bg-[#EFE6DA] p-0.5">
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
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.dot }} />
                <span>{p.label}</span>
                {badge > 0 && (
                  <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E88D67] px-1 text-[9.5px] font-extrabold text-white">
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Playtest Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => addDevXp(80)}
            className="inline-flex items-center gap-1 rounded-xl bg-[#3B2F2F] px-2.5 py-1.5 text-[11px] font-extrabold text-[#FCE29C] shadow-xs active:scale-95"
            title="Add +80 Bond XP & +40 Sunlight"
          >
            <Sparkles className="h-3 w-3" />
            <span>+80 XP</span>
          </button>

          <button
            type="button"
            onClick={toggleLdrMode}
            className={`inline-flex items-center justify-center rounded-xl border p-1.5 transition ${
              state.isLdrMode
                ? 'border-[#C8CEE6] bg-[#EEF0FA] text-[#42487A]'
                : 'border-[#E4D6C5] bg-[#FFFDF9] text-[#6D5B55]'
            }`}
            title={state.isLdrMode ? 'LDR Split-Sky On' : 'Same City Sky'}
            aria-label="Toggle Split-Sky Weather"
          >
            <CloudMoon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={toggleSound}
            className="inline-flex items-center justify-center rounded-xl border border-[#E4D6C5] bg-[#FFFDF9] p-1.5 text-[#6D5B55]"
            title={soundOn ? 'Sound On' : 'Sound Muted'}
            aria-label="Toggle Sound"
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={resetPrototype}
            className="inline-flex items-center justify-center rounded-xl border border-[#E4D6C5] bg-[#FFFDF9] p-1.5 text-[#7D6A62]"
            title="Reset Prototype"
            aria-label="Reset Prototype"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
