import React, { useRef, useState } from 'react';
import { Flame, Radio, RefreshCw, Sparkles, Target } from 'lucide-react';
import { MIND_SYNC_SPECTRUMS } from '../../data/catalog';
import { sfx } from '../../lib/sound';
import { useCouple } from '../../store/coupleStore';
import { DailyPromptView } from '../prompt/DailyPromptView';

function polarToCartesian(cx: number, cy: number, r: number, value0to100: number) {
  // 0 = left (180 deg), 50 = top (90 deg), 100 = right (0 deg)
  const angleRad = ((180 - (value0to100 / 100) * 180) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy - r * Math.sin(angleRad),
  };
}

function describeArcSlice(cx: number, cy: number, r: number, startVal: number, endVal: number) {
  const s = Math.max(0, Math.min(100, startVal));
  const e = Math.max(0, Math.min(100, endVal));
  const p1 = polarToCartesian(cx, cy, r, s);
  const p2 = polarToCartesian(cx, cy, r, e);
  return `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${r} ${r} 0 0 1 ${p2.x} ${p2.y} Z`;
}

export const MindSyncGame: React.FC = () => {
  const {
    state,
    activePartner,
    otherPartner,
    setMindSyncClue,
    submitMindSyncGuess,
    startNewMindSync,
  } = useCouple();

  const [mode, setMode] = useState<'mindsync' | 'prompt'>('mindsync');
  const [clueDraft, setClueDraft] = useState('');
  const [dialValue, setDialValue] = useState(50);
  const dialSvgRef = useRef<SVGSVGElement | null>(null);
  const isDraggingRef = useRef(false);

  const round = state.mindSync;
  const me = state.partners[activePartner];
  const partner = state.partners[otherPartner];

  const isSetter = round.setter === activePartner;
  const isCompleted = round.guessValue !== null;
  const isWaitingForClue = round.clue === null;
  const showTargetZone = isCompleted || isSetter;

  const matchingSpec =
    MIND_SYNC_SPECTRUMS.find(
      (s) => s.left === round.leftLabel && s.right === round.rightLabel
    ) ?? MIND_SYNC_SPECTRUMS[0];

  const updateDialFromPointer = (clientX: number, clientY: number) => {
    if (!dialSvgRef.current) return;
    const rect = dialSvgRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.86;
    const dx = clientX - cx;
    const dy = Math.max(0.001, cy - clientY);
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI; // 0 right, 180 left
    const val = Math.round(Math.max(4, Math.min(96, ((180 - angleDeg) / 180) * 100)));
    setDialValue((prev) => {
      if (Math.abs(prev - val) >= 4) sfx.tick();
      return val;
    });
  };

  const activeNeedleVal = isCompleted && round.guessValue !== null ? round.guessValue : dialValue;
  const needleTip = polarToCartesian(150, 140, 108, activeNeedleVal);

  return (
    <div className="space-y-4 pb-4">
      {/* Mode Switcher: Mind Sync Psychic Duel vs Blind-Reveal Daily Prompt */}
      <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#EAE0D3] bg-[#F2E8DC] p-1">
        <button
          type="button"
          onClick={() => {
            sfx.pop();
            setMode('mindsync');
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition ${
            mode === 'mindsync'
              ? 'bg-[#FFFDF9] text-[#3B2F2F] shadow-xs'
              : 'text-[#7C685E]'
          }`}
        >
          <Radio className="h-3.5 w-3.5 text-[#E88D67]" />
          Mind Sync Duel
        </button>
        <button
          type="button"
          onClick={() => {
            sfx.pop();
            setMode('prompt');
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition ${
            mode === 'prompt'
              ? 'bg-[#FFFDF9] text-[#3B2F2F] shadow-xs'
              : 'text-[#7C685E]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#D49724]" />
          Blind Prompt
        </button>
      </div>

      {mode === 'prompt' ? (
        <DailyPromptView />
      ) : (
        <div className="space-y-4">
          {/* Header Stats */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#B65632]">
                Psychic Spectrum Game
              </p>
              <h2 className="font-serif-display text-lg font-semibold text-[#3B2F2F]">
                Mind Sync Radio
              </h2>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-[#FBF0DC] px-3 py-1 text-xs font-extrabold text-[#9A6814]">
              <Flame className="h-3.5 w-3.5 fill-[#E88D67] text-[#E88D67]" />
              {state.psychicSyncAvg}% Sync
            </div>
          </div>

          {/* Spectrum Extremes Banner */}
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#EADBC9] bg-[#FFFDF9] px-3.5 py-2.5 shadow-xs">
            <span className="max-w-[44%] text-left text-xs font-extrabold text-[#4E6E52]">
              ← {round.leftLabel}
            </span>
            <span className="text-[10px] font-bold text-[#A58F83]">VS</span>
            <span className="max-w-[44%] text-right text-xs font-extrabold text-[#B84C35]">
              {round.rightLabel} →
            </span>
          </div>

          {/* Interactive Semicircular Wavelength Dial */}
          <div className="relative overflow-hidden rounded-[28px] border border-[#3E4370] bg-gradient-to-b from-[#23274A] to-[#323763] p-4 shadow-md">
            <svg
              ref={dialSvgRef}
              viewBox="0 0 300 164"
              className={`mx-auto w-full max-w-[290px] touch-none ${
                !isSetter && !isWaitingForClue && !isCompleted ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
              onPointerDown={(e) => {
                if (isSetter || isWaitingForClue || isCompleted) return;
                isDraggingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateDialFromPointer(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (!isDraggingRef.current) return;
                updateDialFromPointer(e.clientX, e.clientY);
              }}
              onPointerUp={() => {
                isDraggingRef.current = false;
              }}
            >
              {/* Dial Outer Backing */}
              <path
                d="M 24 140 A 126 126 0 0 1 276 140 Z"
                fill={showTargetZone ? '#FAF4EA' : '#1B1F3B'}
                stroke="#5A5F94"
                strokeWidth="3"
              />

              {/* Target Bullseye Slices (Revealed to Setter or after Guess!) */}
              {showTargetZone ? (
                <g>
                  {/* Outer warm zone (55%) */}
                  <path
                    d={describeArcSlice(150, 140, 124, round.targetValue - 24, round.targetValue + 24)}
                    fill="#F8D8C4"
                  />
                  {/* Mid hot zone (80%) */}
                  <path
                    d={describeArcSlice(150, 140, 124, round.targetValue - 14, round.targetValue + 14)}
                    fill="#E88D67"
                  />
                  {/* Golden Bullseye (100%) */}
                  <path
                    d={describeArcSlice(150, 140, 124, round.targetValue - 6, round.targetValue + 6)}
                    fill="#F4B942"
                  />
                </g>
              ) : (
                /* Secret Velvet Shutter when Guessing */
                <g>
                  <path
                    d="M 32 140 A 118 118 0 0 1 268 140 Z"
                    fill="#262B54"
                    stroke="#484E82"
                    strokeWidth="1.5"
                    strokeDasharray="5 5"
                  />
                  <text
                    x="150"
                    y="92"
                    textAnchor="middle"
                    fill="#B9BFE8"
                    fontSize="11"
                    fontWeight="800"
                    letterSpacing="1.5"
                  >
                    SECRET TARGET HIDDEN
                  </text>
                  <text
                    x="150"
                    y="108"
                    textAnchor="middle"
                    fill="#8C93C4"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    Drag the dial to guess!
                  </text>
                </g>
              )}

              {/* Subtle tick marks */}
              {[15, 30, 50, 70, 85].map((t) => {
                const p1 = polarToCartesian(150, 140, 118, t);
                const p2 = polarToCartesian(150, 140, 125, t);
                return (
                  <line
                    key={t}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke="#6D72A6"
                    strokeWidth="2"
                  />
                );
              })}

              {/* Movable Needle (shown to guesser & after reveal) */}
              {(!isSetter || isCompleted) && !isWaitingForClue && (
                <g>
                  <line
                    x1="150"
                    y1="140"
                    x2={needleTip.x}
                    y2={needleTip.y}
                    stroke="#E88D67"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <circle cx={needleTip.x} cy={needleTip.y} r="6.5" fill="#FFFDF9" stroke="#E88D67" strokeWidth="3" />
                </g>
              )}

              {/* Center Hub */}
              <circle cx="150" cy="140" r="14" fill="#E88D67" stroke="#FAF6F0" strokeWidth="3" />
            </svg>

            {/* Clue Display inside Radio */}
            {round.clue && (
              <div className="mt-2 rounded-2xl bg-white/12 px-3.5 py-2.5 text-center backdrop-blur-xs">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#FCE29C]">
                  {state.partners[round.setter].name}’s Psychic Clue
                </p>
                <p className="mt-0.5 font-serif-display text-base font-semibold text-white">
                  “{round.clue}”
                </p>
              </div>
            )}
          </div>

          {/* STATE A: COMPLETED REVEAL! */}
          {isCompleted ? (
            <div className="space-y-3 rounded-2xl border border-[#EADBC9] bg-[#FFFDF9] p-4 text-center shadow-xs">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF2D6] px-3 py-1 text-xs font-extrabold text-[#A86614]">
                <Target className="h-3.5 w-3.5" />
                {round.score}% PSYCHIC SYNC
              </div>
              <h3 className="font-serif-display text-xl font-semibold text-[#3B2F2F]">
                {round.verdict}
              </h3>
              <p className="text-xs text-[#7D6A62]">
                Target was <strong>{round.targetValue}</strong> • {state.partners[round.guesser].name} guessed{' '}
                <strong>{round.guessValue}</strong>. Memory pinned to your wall!
              </p>
              <button
                type="button"
                onClick={() => {
                  setClueDraft('');
                  setDialValue(50);
                  startNewMindSync();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E88D67] py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#D27049] active:scale-[0.98]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Play Next Round ({me.name} Sets the Clue!)
              </button>
            </div>
          ) : isSetter ? (
            /* STATE B: MY TURN TO SET A CLUE */
            isWaitingForClue ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!clueDraft.trim()) return;
                  setMindSyncClue(clueDraft);
                  setClueDraft('');
                }}
                className="space-y-3 rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-4 shadow-xs"
              >
                <div>
                  <p className="text-xs font-extrabold text-[#3B2F2F]">
                    Only you can see the golden target! 🎯
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#7D6A62]">
                    Write a punchy clue that lands right on the gold zone so {partner.name} nails it:
                  </p>
                </div>

                <input
                  type="text"
                  value={clueDraft}
                  onChange={(e) => setClueDraft(e.target.value)}
                  placeholder="Type a hilarious clue..."
                  className="w-full rounded-xl border border-[#E5D7C6] bg-[#FAF6F0] px-3.5 py-2.5 text-sm text-[#3B2F2F] focus:border-[#E88D67] focus:bg-white focus:outline-none"
                />

                <div className="flex flex-wrap gap-1.5">
                  {matchingSpec.sampleClues.map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => {
                        sfx.pop();
                        setClueDraft(sample);
                      }}
                      className="rounded-full border border-[#EAE0D3] bg-[#FAF6F0] px-2.5 py-1 text-[10.5px] font-bold text-[#6D5B55] hover:bg-[#F3E9DD]"
                    >
                      “{sample}”
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={!clueDraft.trim()}
                  className="w-full rounded-xl bg-[#E88D67] py-3 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#D27049] disabled:opacity-45"
                >
                  Transmit Clue to {partner.name} 📻
                </button>
              </form>
            ) : (
              <div className="rounded-2xl border border-[#EADBC9] bg-[#FDF2E6] p-4 text-center">
                <p className="text-xs font-extrabold text-[#9A4E2C]">
                  Clue transmitted! Waiting for {partner.name} to turn the dial.
                </p>
                <p className="mt-1 text-[11px] text-[#8A6756]">
                  Switch to <strong>{partner.name}’s Phone</strong> in the top bar to play the guess!
                </p>
              </div>
            )
          ) : isWaitingForClue ? (
            /* STATE C: WAITING FOR PARTNER TO SET CLUE */
            <div className="rounded-2xl border border-[#EADBC9] bg-[#FFFDF9] p-4 text-center">
              <p className="text-xs font-extrabold text-[#3B2F2F]">
                {partner.name} is picking a secret clue for you!
              </p>
              <p className="mt-1 text-[11px] text-[#7D6A62]">
                Switch to <strong>{partner.name}’s Phone</strong> to set a clue, or flip roles below:
              </p>
              <button
                type="button"
                onClick={startNewMindSync}
                className="mt-3 rounded-xl bg-[#EFE6DB] px-4 py-2 text-xs font-extrabold text-[#5C4942]"
              >
                Swap — Let {me.name} Set Clue Instead
              </button>
            </div>
          ) : (
            /* STATE D: MY TURN TO DRAG DIAL & LOCK IN GUESS! */
            <div className="space-y-3 rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-4 shadow-xs">
              <div className="flex items-center justify-between text-[11px] font-bold text-[#7D6A62]">
                <span>Slide or drag the dial directly</span>
                <span className="font-extrabold text-[#D27049]">Dial: {dialValue}%</span>
              </div>
              <input
                type="range"
                min={4}
                max={96}
                value={dialValue}
                onChange={(e) => {
                  sfx.tick();
                  setDialValue(Number(e.target.value));
                }}
                className="w-full accent-[#E88D67]"
              />
              <button
                type="button"
                onClick={() => submitMindSyncGuess(dialValue)}
                className="w-full rounded-xl bg-gradient-to-r from-[#E88D67] to-[#F4B942] py-3 text-xs font-extrabold text-white shadow-md transition hover:brightness-105 active:scale-[0.98]"
              >
                LOCK IN MY GUESS 🎯
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
