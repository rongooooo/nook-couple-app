import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Flame, RefreshCw, UtensilsCrossed } from 'lucide-react';
import { KITCHEN_BASES, KITCHEN_TOPPINGS } from '../../data/catalog';
import { sfx } from '../../lib/sound';
import { useCouple } from '../../store/coupleStore';

interface TimingBarProps {
  label: string;
  buttonText: string;
  onStop: (timingScore: number) => void;
}

/** 60fps oscillating sizzle timing gauge — nail the golden center zone! */
const SizzleTimingBar: React.FC<TimingBarProps> = ({ label, buttonText, onStop }) => {
  const [pos, setPos] = useState(15);
  const posRef = useRef(15);
  const dirRef = useRef(1);

  useEffect(() => {
    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(40, now - lastTime);
      lastTime = now;
      let next = posRef.current + dirRef.current * dt * 0.13;
      if (next >= 96) {
        next = 96;
        dirRef.current = -1;
      } else if (next <= 4) {
        next = 4;
        dirRef.current = 1;
      }
      posRef.current = next;
      setPos(next);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleTap = () => {
    const dist = Math.abs(posRef.current - 50);
    // 50 is exact center gold zone (38..62 = high score)
    const score = Math.max(10, Math.round(100 - dist * 2.1));
    onStop(score);
  };

  return (
    <div className="space-y-3 rounded-2xl border border-[#3E3532] bg-[#2B2421] p-4 text-[#FAF6F0] shadow-md">
      <div className="flex items-center justify-between text-[11px] font-bold">
        <span className="text-[#FCE29C]">{label}</span>
        <span className="text-[#C7B7AE]">Hit the gold center!</span>
      </div>

      {/* Heat Track */}
      <div className="relative h-8 w-full overflow-hidden rounded-full bg-[#433935] ring-2 ring-[#5E504A]">
        {/* Good orange zone */}
        <div className="absolute inset-y-0 left-[26%] right-[26%] bg-[#E88D67]/45" />
        {/* Perfect golden flame zone */}
        <div className="absolute inset-y-0 left-[40%] right-[40%] bg-[#F4B942]" />
        {/* Moving sizzling indicator */}
        <div
          style={{ left: `${pos}%` }}
          className="absolute top-0 bottom-0 w-2.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_#FFFFFF]"
        />
      </div>

      <button
        type="button"
        onClick={handleTap}
        className="w-full rounded-xl bg-gradient-to-r from-[#E88D67] to-[#F4B942] py-3 text-xs font-extrabold text-[#2B1F16] shadow-md transition active:scale-95"
      >
        {buttonText}
      </button>
    </div>
  );
};

export const MidnightKitchenGame: React.FC = () => {
  const {
    state,
    activePartner,
    otherPartner,
    startKitchen,
    finishKitchen,
    resetKitchen,
  } = useCouple();

  const [tab, setTab] = useState<'stove' | 'cookbook'>('stove');
  const [selectedBases, setSelectedBases] = useState<string[]>(['ramen', 'cheese']);
  const [selectedTopping, setSelectedTopping] = useState<string>('soft-egg');

  const kitchen = state.kitchen;
  const partner = state.partners[otherPartner];

  const toggleBase = (id: string) => {
    sfx.pop();
    setSelectedBases((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  return (
    <div className="space-y-4 pb-4">
      {/* Sub-tabs */}
      <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#EAE0D3] bg-[#F2E8DC] p-1">
        <button
          type="button"
          onClick={() => {
            sfx.pop();
            setTab('stove');
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition ${
            tab === 'stove' ? 'bg-[#FFFDF9] text-[#3B2F2F] shadow-xs' : 'text-[#7C685E]'
          }`}
        >
          <UtensilsCrossed className="h-3.5 w-3.5 text-[#E88D67]" />
          Midnight Stove
        </button>
        <button
          type="button"
          onClick={() => {
            sfx.pop();
            setTab('cookbook');
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition ${
            tab === 'cookbook' ? 'bg-[#FFFDF9] text-[#3B2F2F] shadow-xs' : 'text-[#7C685E]'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5 text-[#6F8F72]" />
          Cookbook ({state.cookbook.length})
        </button>
      </div>

      {tab === 'cookbook' ? (
        <div className="space-y-2.5">
          {state.cookbook.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#DFCFBD] bg-[#FFFDF9] p-6 text-center">
              <p className="text-2xl">🍳</p>
              <p className="mt-2 text-xs font-extrabold text-[#3B2F2F]">
                No dishes cooked yet!
              </p>
              <p className="mt-1 text-[11px] text-[#7D6A62]">
                Cook together to unlock 5-Star Dishes — or mix wild ingredients for Cursed Hall-of-Shame disasters!
              </p>
            </div>
          ) : (
            state.cookbook.map((dish) => (
              <div
                key={dish.id}
                className={`rounded-2xl border p-3.5 shadow-xs ${
                  dish.isCursed
                    ? 'border-[#D9C7E0] bg-[#F8F2FA]'
                    : 'border-[#EAE0D3] bg-[#FFFDF9]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-2xl shadow-xs">
                      {dish.emoji}
                    </span>
                    <div>
                      <p className="text-xs font-extrabold text-[#3B2F2F]">{dish.name}</p>
                      <p className="text-[10.5px] font-bold text-[#8E776C]">
                        {dish.ingredients.join(' + ')}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      dish.isCursed
                        ? 'bg-[#6F4C7A] text-white'
                        : 'bg-[#FFF0CC] text-[#A26812]'
                    }`}
                  >
                    {dish.isCursed ? 'CURSED 💀' : `${'★'.repeat(dish.stars)}`}
                  </span>
                </div>
                <p className="mt-2 text-[11px] italic text-[#5C4942]">{dish.mochiReview}</p>
              </div>
            ))
          )}
        </div>
      ) : kitchen.phase === 'done' && kitchen.lastDish ? (
        /* DISH REVEAL! */
        <div
          className={`space-y-3 rounded-[26px] border p-5 text-center shadow-sm ${
            kitchen.lastDish.isCursed
              ? 'border-[#CEB5D8] bg-gradient-to-b from-[#F9F1FC] to-[#FFFDF9]'
              : 'border-[#F0D5B8] bg-gradient-to-b from-[#FFF6E5] to-[#FFFDF9]'
          }`}
        >
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10.5px] font-extrabold ${
              kitchen.lastDish.isCursed
                ? 'bg-[#6F4C7A] text-white'
                : 'bg-[#F4B942] text-[#2B2012]'
            }`}
          >
            {kitchen.lastDish.isCursed
              ? 'HALL OF SHAME DISASTER 💀'
              : `${'★'.repeat(kitchen.lastDish.stars)} LEGENDARY DISH`}
          </span>

          <div className="text-5xl">{kitchen.lastDish.emoji}</div>

          <h3 className="font-serif-display text-xl font-semibold text-[#3B2F2F]">
            {kitchen.lastDish.name}
          </h3>
          <p className="text-[11px] font-bold text-[#8E776C]">
            {kitchen.lastDish.ingredients.join('  •  ')}
          </p>

          <div className="rounded-2xl border border-[#EAE0D3] bg-white p-3 text-xs italic text-[#5C4942]">
            {kitchen.lastDish.mochiReview}
          </div>

          <button
            type="button"
            onClick={resetKitchen}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#E88D67] py-3 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#D27049]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Cook Another Midnight Snack
          </button>
        </div>
      ) : kitchen.phase === 'awaiting-partner' ? (
        kitchen.starter === activePartner ? (
          /* Waiting for partner to finish plating */
          <div className="space-y-3 rounded-2xl border border-[#EADBC9] bg-[#FFF4EC] p-5 text-center">
            <div className="text-4xl animate-bounce">🍳</div>
            <h3 className="font-serif-display text-lg font-semibold text-[#3B2F2F]">
              Pan is Sizzling! ({kitchen.starterTimingScore}% Sear)
            </h3>
            <p className="text-xs text-[#7D5E50]">
              Switch to <strong>{partner.name}’s Phone</strong> right now to drop the secret finishing topping and plate it before it burns!
            </p>
            <button
              type="button"
              onClick={resetKitchen}
              className="rounded-xl bg-white px-4 py-2 text-[11px] font-extrabold text-[#7A6256] border border-[#E5D7C6]"
            >
              Cancel & Start Over
            </button>
          </div>
        ) : (
          /* STEP 2: PARTNER B ADDS SECRET TOPPING & NAILS TIMING TAP */
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#F0C6AE] bg-[#FFF4EC] p-3.5">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-[#E88D67]" />
                <p className="text-xs font-extrabold text-[#3B2F2F]">
                  {partner.name} started sizzling the pan! ({kitchen.starterTimingScore}% sear)
                </p>
              </div>
              <p className="mt-1 text-[11px] text-[#7D5E50]">
                Pick your secret finishing topping — play it safe for 5 stars, or add chaos for a Cursed Dish!
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {KITCHEN_TOPPINGS.map((top) => {
                const active = selectedTopping === top.id;
                return (
                  <button
                    key={top.id}
                    type="button"
                    onClick={() => {
                      sfx.pop();
                      setSelectedTopping(top.id);
                    }}
                    className={`flex items-center gap-2 rounded-xl border p-2.5 text-left transition ${
                      active
                        ? 'border-[#E88D67] bg-[#FFF5EE] ring-2 ring-[#E88D67]/30'
                        : 'border-[#EAE0D3] bg-[#FFFDF9]'
                    }`}
                  >
                    <span className="text-xl">{top.emoji}</span>
                    <div>
                      <p className="text-[11px] font-extrabold text-[#3B2F2F] leading-tight">
                        {top.name}
                      </p>
                      <p className="text-[9.5px] font-bold uppercase text-[#9A8174]">{top.vibe}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <SizzleTimingBar
              label="STEP 2 • PLATE AT PERFECT HEAT"
              buttonText="DROP TOPPING & PLATE! ✨"
              onStop={(score) => finishKitchen(selectedTopping, score)}
            />
          </div>
        )
      ) : (
        /* STEP 1: PARTNER A PICKS 2 BASES & SEARS */
        <div className="space-y-4">
          <div>
            <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#B65632]">
              2-Player Co-op Cooking
            </p>
            <h2 className="font-serif-display text-lg font-semibold text-[#3B2F2F]">
              Pick 2 Base Ingredients
            </h2>
            <p className="text-[11px] text-[#7D6A62]">
              Match vibes for a 5-Star Dish, or mix Pickles + Sweets to unlock a Cursed Disaster!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {KITCHEN_BASES.map((base) => {
              const active = selectedBases.includes(base.id);
              return (
                <button
                  key={base.id}
                  type="button"
                  onClick={() => toggleBase(base.id)}
                  className={`flex items-center gap-2 rounded-xl border p-2.5 text-left transition ${
                    active
                      ? 'border-[#E88D67] bg-[#FFF5EE] ring-2 ring-[#E88D67]/30'
                      : 'border-[#EAE0D3] bg-[#FFFDF9]'
                  }`}
                >
                  <span className="text-xl">{base.emoji}</span>
                  <div>
                    <p className="text-[11px] font-extrabold text-[#3B2F2F] leading-tight">
                      {base.name}
                    </p>
                    <p className="text-[9.5px] font-bold uppercase text-[#9A8174]">{base.vibe}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <SizzleTimingBar
            label="STEP 1 • SEAR THE BASE"
            buttonText="SEAR NOW & PASS TO PARTNER 🔥"
            onStop={(score) => startKitchen(selectedBases, score)}
          />
        </div>
      )}
    </div>
  );
};
