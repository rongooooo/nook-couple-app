import React, { useEffect, useRef, useState } from 'react';
import { getMochiStage } from '../../data/catalog';
import { sfx } from '../../lib/sound';
import { useCouple } from '../../store/coupleStore';
import type { MemoryKeepsake, PlacedGift } from '../../types/nook';
import { ChibiAvatarSvg } from './ChibiAvatarSvg';
import { MochiSvg } from './MochiSvg';

interface Particle {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

interface TossedItem {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

interface InteractiveNookStageProps {
  onOpenMindSync: () => void;
  onOpenKitchen: () => void;
  onOpenDoodle: () => void;
  onOpenGift: (gift: PlacedGift) => void;
  onOpenKeepsake: (keepsake: MemoryKeepsake) => void;
}

export const InteractiveNookStage: React.FC<InteractiveNookStageProps> = ({
  onOpenMindSync,
  onOpenKitchen,
  onOpenDoodle,
  onOpenGift,
  onOpenKeepsake,
}) => {
  const {
    state,
    activePartner,
    otherPartner,
    moveMyAvatar,
    pokePartner,
    petMochi,
    feedMochi,
    toggleGoodnightLamp,
  } = useCouple();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const [mochiPos, setMochiPos] = useState({ x: 50, y: 78 });
  const [mochiBounce, setMochiBounce] = useState(false);
  const [boopedPartner, setBoopedPartner] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [tossedItem, setTossedItem] = useState<TossedItem | null>(null);
  const particleIdRef = useRef(1);

  const stageMeta = getMochiStage(state.bondXp);
  const { activeChapter, placedDecorIds, isLdrMode, goodnight, partners, gifts, keepsakes } = state;

  const me = partners[activePartner];
  const partner = partners[otherPartner];

  const isNight = goodnight.lightsOff || activeChapter === 'starlit-balcony';
  const isHalfDimmed =
    !goodnight.lightsOff && (goodnight.tuckedIn.maya || goodnight.tuckedIn.alex);

  const hasRug = placedDecorIds.includes('woven-rug');
  const hasPlant = placedDecorIds.includes('monstera-plant');
  const hasFairyLights = placedDecorIds.includes('fairy-lights');
  const hasTea = placedDecorIds.includes('tea-set');
  const hasVinyl = placedDecorIds.includes('vinyl-corner');
  const hasBeret = placedDecorIds.includes('mochi-beret');

  const openedRoses = gifts.filter((g) => g.dropId === 'glass-dome-rose' && g.openedAt);
  const hasFireflies = gifts.some((g) => g.dropId === 'firefly-jar' && g.openedAt);
  const hasBlanketFort = gifts.some((g) => g.dropId === 'blanket-fort-pass' && g.openedAt);
  const unopenedGiftForMe =
    gifts.find((g) => g.toPartner === activePartner && !g.openedAt) ?? null;

  const mindSyncWaitingForMe =
    state.mindSync.guesser === activePartner &&
    Boolean(state.mindSync.clue) &&
    state.mindSync.guessValue === null;

  const kitchenWaitingForMe =
    state.kitchen.phase === 'awaiting-partner' && state.kitchen.starter === otherPartner;

  const stormyPartner =
    partners.maya.currentMood === 'rough' || partners.maya.currentMood === 'pouty'
      ? partners.maya
      : partners.alex.currentMood === 'rough' || partners.alex.currentMood === 'pouty'
        ? partners.alex
        : null;

  const latestDoodle = state.doodles[0] ?? null;

  // Mochi gently wanders around the rug every few seconds when awake
  useEffect(() => {
    if (goodnight.lightsOff) return;
    const interval = window.setInterval(() => {
      if (tossedItem) return;
      setMochiPos((prev) => ({
        x: Math.max(26, Math.min(74, prev.x + (Math.random() * 24 - 12))),
        y: Math.max(70, Math.min(84, prev.y + (Math.random() * 8 - 4))),
      }));
    }, 5200);
    return () => window.clearInterval(interval);
  }, [goodnight.lightsOff, tossedItem]);

  const spawnBurst = (x: number, y: number, emojis: string[]) => {
    const created: Particle[] = emojis.map((emoji, idx) => ({
      id: particleIdRef.current++,
      x: x + (idx - 1) * 5 + (Math.random() * 4 - 2),
      y: y - Math.random() * 4,
      emoji,
    }));
    setParticles((prev) => [...prev, ...created]);
    window.setTimeout(() => {
      const ids = new Set(created.map((p) => p.id));
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 1200);
  };

  const handleFloorClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    // Only walk on the floor area (y >= 54%)
    if (yPct >= 54) {
      moveMyAvatar(xPct, yPct);
      spawnBurst(xPct, yPct, ['🐾']);
    }
  };

  const handlePetMochi = (e: React.MouseEvent) => {
    e.stopPropagation();
    petMochi();
    setMochiBounce(true);
    spawnBurst(mochiPos.x, mochiPos.y - 10, ['💛', '✨', '💕']);
    window.setTimeout(() => setMochiBounce(false), 380);
  };

  const handleTossToy = (kind: 'snack' | 'yarn') => {
    const targetX = 22 + Math.random() * 56;
    const targetY = 70 + Math.random() * 14;
    const emoji = kind === 'snack' ? '🐟' : '🧶';

    sfx.toss();
    setTossedItem({ id: Date.now(), x: targetX, y: targetY, emoji });
    // Mochi sprints right to the landed toy/snack!
    window.setTimeout(() => {
      setMochiPos({ x: targetX, y: targetY });
      setMochiBounce(true);
    }, 180);

    window.setTimeout(() => {
      setTossedItem(null);
      setMochiBounce(false);
      spawnBurst(targetX, targetY - 8, kind === 'snack' ? ['✨', '💛', '😋'] : ['🧶', '⚡', '🐾']);
      if (kind === 'snack') {
        feedMochi();
      } else {
        petMochi();
      }
    }, 760);
  };

  const handleBoopPartner = (e: React.MouseEvent) => {
    e.stopPropagation();
    pokePartner();
    setBoopedPartner(true);
    spawnBurst(partner.pos.x, partner.pos.y - 12, ['💥', '💛', '😆']);
    window.setTimeout(() => setBoopedPartner(false), 450);
  };

  const wallPalette =
    activeChapter === 'starlit-balcony'
      ? { top: '#1E2342', bottom: '#323866', floor: '#4B455C', trim: '#5B567D' }
      : activeChapter === 'kyoto-rain-loft'
        ? { top: '#EFE4D2', bottom: '#E2D3BC', floor: '#C4B38B', trim: '#87674D' }
        : { top: '#FCF5EA', bottom: '#F1E2CE', floor: '#D9B58C', trim: '#BD946C' };

  const visibleKeepsakes = keepsakes.slice(-5);

  return (
    <div
      ref={stageRef}
      onClick={handleFloorClick}
      className="relative w-full h-full min-h-[470px] overflow-hidden select-none cursor-pointer"
    >
      {/* FULL-BLEED ILLUSTRATED LIVING ROOM SVG */}
      <svg
        viewBox="0 0 390 460"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="wallGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={wallPalette.top} />
            <stop offset="100%" stopColor={wallPalette.bottom} />
          </linearGradient>
          <linearGradient id="sunBeam2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFE8AE" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFE8AE" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lampGlow2" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFD87D" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#FFD87D" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rainSky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6D89A0" />
            <stop offset="100%" stopColor="#B1C4D2" />
          </linearGradient>
          <linearGradient id="starSky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1A2044" />
            <stop offset="100%" stopColor="#434C82" />
          </linearGradient>
          <linearGradient id="goldenSky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5B66B" />
            <stop offset="100%" stopColor="#FCE7C0" />
          </linearGradient>
        </defs>

        {/* Back Wall */}
        <rect x="0" y="0" width="390" height="270" fill="url(#wallGrad2)" />

        {/* Subtle warm wainscoting molding */}
        <rect
          x="0"
          y="214"
          width="390"
          height="56"
          fill={activeChapter === 'starlit-balcony' ? '#2B3056' : '#E9D6BE'}
          fillOpacity="0.45"
        />

        {/* Kyoto Cedar Beams */}
        {activeChapter === 'kyoto-rain-loft' && (
          <g opacity="0.88">
            <rect x="0" y="0" width="390" height="16" fill="#7A5B43" />
            <rect x="14" y="0" width="12" height="270" fill="#8B6A4F" />
            <rect x="364" y="0" width="12" height="270" fill="#8B6A4F" />
          </g>
        )}

        {/* Starlit Balcony twinkling stars */}
        {activeChapter === 'starlit-balcony' && (
          <g fill="#FFF5C4" opacity="0.85">
            <circle cx="32" cy="48" r="1.5" />
            <circle cx="90" cy="36" r="1.2" />
            <circle cx="318" cy="44" r="1.8" />
            <circle cx="352" cy="70" r="1.3" />
            <circle cx="286" cy="68" r="1.1" />
          </g>
        )}

        {/* Floor */}
        <rect x="0" y="268" width="390" height="192" fill={wallPalette.floor} />
        <line x1="0" y1="268" x2="390" y2="268" stroke={wallPalette.trim} strokeWidth="3.5" />
        {/* Floor planks / tatami */}
        {activeChapter === 'kyoto-rain-loft' ? (
          <g stroke="#9B8B68" strokeWidth="1.5" opacity="0.55">
            <line x1="130" y1="268" x2="88" y2="460" />
            <line x1="260" y1="268" x2="302" y2="460" />
            <line x1="0" y1="340" x2="390" y2="340" />
            <line x1="0" y1="412" x2="390" y2="412" />
          </g>
        ) : (
          <g stroke="#5C4230" strokeOpacity="0.14" strokeWidth="1.3">
            <line x1="0" y1="296" x2="390" y2="296" />
            <line x1="0" y1="328" x2="390" y2="328" />
            <line x1="0" y1="364" x2="390" y2="364" />
            <line x1="0" y1="404" x2="390" y2="404" />
            <line x1="0" y1="444" x2="390" y2="444" />
          </g>
        )}

        {/* SPLIT-SKY WINDOW */}
        <g transform="translate(122, 62)">
          <rect
            x="-6"
            y="-6"
            width="158"
            height="112"
            rx="15"
            fill={activeChapter === 'starlit-balcony' ? '#494E78' : '#FFFBF5'}
            stroke="#6C5547"
            strokeWidth="2.6"
          />

          {isLdrMode ? (
            <>
              <clipPath id="leftPane2">
                <rect x="0" y="0" width="72" height="100" rx="8" />
              </clipPath>
              <g clipPath="url(#leftPane2)">
                <rect x="0" y="0" width="72" height="100" fill="url(#rainSky2)" />
                <circle cx="20" cy="24" r="12" fill="#DCE6EE" opacity="0.86" />
                <circle cx="36" cy="21" r="14" fill="#DCE6EE" opacity="0.92" />
                <circle cx="54" cy="26" r="11" fill="#DCE6EE" opacity="0.82" />
                <g stroke="#E9F5FF" strokeWidth="1.6" strokeLinecap="round" className="animate-rain">
                  <line x1="16" y1="34" x2="12" y2="48" />
                  <line x1="34" y1="28" x2="30" y2="42" />
                  <line x1="52" y1="38" x2="48" y2="52" />
                  <line x1="24" y1="56" x2="20" y2="70" />
                  <line x1="58" y1="52" x2="54" y2="66" />
                </g>
                <path d="M0 100L18 74L34 100Z" fill="#5D747E" opacity="0.65" />
                <path d="M24 100L48 68L72 100Z" fill="#4E6570" opacity="0.72" />
              </g>

              <clipPath id="rightPane2">
                <rect x="74" y="0" width="72" height="100" rx="8" />
              </clipPath>
              <g clipPath="url(#rightPane2)">
                <rect x="74" y="0" width="72" height="100" fill="url(#starSky2)" />
                <path
                  d="M122 18C115 19 111 25 113 32C115 37 120 40 126 39C121 37 119 32 119 27C119 23 120 20 122 18Z"
                  fill="#FCE29C"
                />
                <circle cx="90" cy="22" r="1.5" fill="#FFF8D6" />
                <circle cx="104" cy="36" r="1.2" fill="#FFF8D6" />
                <circle cx="132" cy="46" r="1.5" fill="#FFF8D6" />
                <rect x="78" y="72" width="18" height="28" fill="#272C52" />
                <rect x="98" y="64" width="20" height="36" fill="#222749" />
                <rect x="120" y="74" width="22" height="26" fill="#2A3059" />
                <rect x="104" y="70" width="3.5" height="4.5" fill="#F8D277" />
                <rect x="110" y="79" width="3.5" height="4.5" fill="#F8D277" />
                <rect x="84" y="79" width="3.5" height="4.5" fill="#F8D277" />
              </g>
              <rect x="71" y="-2" width="4" height="104" fill="#6C5547" />
            </>
          ) : (
            <g>
              <rect
                x="0"
                y="0"
                width="146"
                height="100"
                rx="8"
                fill={isNight ? 'url(#starSky2)' : 'url(#goldenSky2)'}
              />
              {!isNight && (
                <>
                  <circle cx="104" cy="30" r="14" fill="#FFF5C7" opacity="0.92" />
                  <ellipse cx="48" cy="38" rx="20" ry="8" fill="#FFFDF7" opacity="0.82" />
                </>
              )}
              <line x1="73" y1="0" x2="73" y2="100" stroke="#6C5547" strokeWidth="2.5" />
              <line x1="0" y1="52" x2="146" y2="52" stroke="#6C5547" strokeWidth="2" />
            </g>
          )}

          {/* Windowsill */}
          <rect x="-12" y="100" width="170" height="11" rx="4.5" fill="#C79F7A" stroke="#6C5547" strokeWidth="2" />

          {/* Permanent Glass-Dome Rose(s) on Windowsill */}
          {openedRoses.length > 0 && (
            <g transform="translate(120, 68)">
              <ellipse cx="12" cy="32" rx="10" ry="3.2" fill="#7D5842" />
              <path
                d="M4 32V15C4 8 20 8 20 15V32Z"
                fill="#FFFFFF"
                fillOpacity="0.3"
                stroke="#FFF7E8"
                strokeWidth="1.5"
              />
              <line x1="12" y1="30" x2="12" y2="18" stroke="#567C57" strokeWidth="2" />
              <circle cx="12" cy="15" r="4.8" fill="#E35D6A" />
              <circle cx="12" cy="15" r="10" fill="#FF9BA4" fillOpacity="0.28" className="animate-gentle-pulse" />
            </g>
          )}
        </g>

        {/* Sunbeam */}
        {!isNight && !isHalfDimmed && !stormyPartner && (
          <polygon points="124,174 268,174 334,365 76,365" fill="url(#sunBeam2)" />
        )}

        {/* Fairy Lights */}
        {hasFairyLights && (
          <g>
            <path d="M10 52Q100 84 195 56Q290 84 380 50" stroke="#6C5547" strokeWidth="1.7" fill="none" />
            {[46, 98, 148, 195, 245, 296, 344].map((cx, i) => {
              const cy = i % 2 === 0 ? 66 : 62;
              return (
                <g key={cx}>
                  <circle cx={cx} cy={cy + 4} r="9" fill="#FFD875" fillOpacity={isNight ? 0.5 : 0.28} className="animate-gentle-pulse" />
                  <circle cx={cx} cy={cy + 4} r="3.4" fill="#FFF2B3" stroke="#D99B38" strokeWidth="1" />
                </g>
              );
            })}
          </g>
        )}

        {/* Instant Blanket Fort Canopy */}
        {hasBlanketFort && (
          <g opacity="0.94">
            <path
              d="M18 272L102 186L186 272Z"
              fill="#F7D4C0"
              stroke="#6C5547"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M102 186L84 272H120Z" fill="#5D4756" fillOpacity="0.45" />
            <circle cx="102" cy="196" r="3.5" fill="#FFE699" />
          </g>
        )}

        {/* Clickable Wall Memory Shelf (Left Wall) */}
        <g transform="translate(14, 108)">
          <rect x="0" y="34" width="90" height="8.5" rx="3.5" fill="#B98D67" stroke="#5C4942" strokeWidth="1.9" />
          <line x1="12" y1="42" x2="12" y2="51" stroke="#5C4942" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="78" y1="42" x2="78" y2="51" stroke="#5C4942" strokeWidth="2.5" strokeLinecap="round" />
          <text
            x="45"
            y="60"
            textAnchor="middle"
            fill={activeChapter === 'starlit-balcony' ? '#D6D9F2' : '#7C6254'}
            fontSize="7.5"
            fontWeight="800"
          >
            MEMORIES
          </text>
          {visibleKeepsakes.map((ks, idx) => (
            <g
              key={ks.id}
              transform={`translate(${9 + idx * 16}, 15)`}
              onClick={(e) => {
                e.stopPropagation();
                sfx.pop();
                onOpenKeepsake(ks);
              }}
              className="cursor-pointer"
            >
              <rect x="-1" y="0" width="13.5" height="18" rx="3.5" fill="#FFFBF5" stroke={ks.accent} strokeWidth="1.8" />
              <circle cx="5.7" cy="9" r="3.5" fill={ks.accent} />
            </g>
          ))}
        </g>

        {/* Kitchenette Counter (Left Floor Back) */}
        <g transform="translate(16, 206)">
          <rect x="0" y="22" width="92" height="52" rx="7" fill="#E8D8C4" stroke="#5C4942" strokeWidth="2.2" />
          <rect x="-3" y="18" width="98" height="8" rx="3" fill="#B88862" stroke="#5C4942" strokeWidth="2" />
          {/* Little stove & simmering pot */}
          <rect x="18" y="6" width="26" height="12" rx="4" fill="#D27049" stroke="#5C4942" strokeWidth="1.8" />
          <path d="M16 9H46" stroke="#5C4942" strokeWidth="2" strokeLinecap="round" />
          {state.kitchen.phase === 'awaiting-partner' && (
            <g className="animate-float-slow" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.9">
              <path d="M24 2C24 -4 28 -4 28 -10" />
              <path d="M35 2C35 -4 39 -4 39 -10" />
            </g>
          )}
          {/* Retro Fridge / Doodle Board pinned above right */}
          <rect x="54" y="28" width="30" height="40" rx="4" fill="#FFFBF5" stroke="#5C4942" strokeWidth="1.6" />
        </g>

        {/* Retro Radio Console & Goodnight Lamp Table (Right Back) */}
        <g transform="translate(284, 198)">
          <rect x="6" y="34" width="84" height="48" rx="7" fill="#C99E76" stroke="#5C4942" strokeWidth="2.2" />
          <line x1="14" y1="54" x2="82" y2="54" stroke="#8C684C" strokeWidth="1.6" />

          {/* Bedside Lamp */}
          <g
            onClick={(e) => {
              e.stopPropagation();
              toggleGoodnightLamp();
            }}
            className="cursor-pointer"
          >
            {!goodnight.lightsOff && <path d="M46 22L82 22L92 66L36 66Z" fill="url(#lampGlow2)" />}
            <rect x="61" y="20" width="6" height="14" fill="#6C5547" />
            <ellipse cx="64" cy="34" rx="10" ry="3.5" fill="#6C5547" />
            <path
              d="M52 2H76L81 20H47L52 2Z"
              fill={goodnight.lightsOff ? '#5C6188' : '#FFE7B5'}
              stroke="#5C4942"
              strokeWidth="2"
            />
            {isHalfDimmed && (
              <circle
                cx="64"
                cy="11"
                r="17"
                stroke="#F4B942"
                strokeWidth="2.2"
                strokeDasharray="3 3"
                className="animate-gentle-pulse"
              />
            )}
          </g>

          {/* Retro Mind Sync Radio */}
          <g transform="translate(10, 12)">
            <rect x="0" y="6" width="32" height="17" rx="4" fill="#E88D67" stroke="#5C4942" strokeWidth="2" />
            <line x1="26" y1="6" x2="31" y2="-4" stroke="#5C4942" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="9" cy="14.5" r="4.5" fill="#FFF7EB" stroke="#5C4942" strokeWidth="1.5" />
            <rect x="17" y="11" width="11" height="7" rx="2" fill="#FFF2C6" stroke="#5C4942" strokeWidth="1.2" />
          </g>

          {/* Chamomile Tea Set */}
          {hasTea && (
            <g transform="translate(-14, 24)">
              <rect x="0" y="10" width="13" height="11" rx="3" fill="#FFF7EE" stroke="#5C4942" strokeWidth="1.6" />
              <path d="M13 13C16 13 16 18 13 18" stroke="#5C4942" strokeWidth="1.5" fill="none" />
            </g>
          )}
        </g>

        {/* Sunlit Monstera Plant */}
        {hasPlant && (
          <g transform="translate(324, 266)">
            <path d="M16 42L12 18H44L40 42Z" fill="#E39774" stroke="#5C4942" strokeWidth="2" />
            <path d="M28 18C18 4 8 2 6 12C14 14 20 16 28 18Z" fill="#6E946C" stroke="#456144" strokeWidth="1.6" />
            <path d="M28 18C38 2 48 4 50 14C42 15 35 16 28 18Z" fill="#82AB7E" stroke="#456144" strokeWidth="1.6" />
            <path d="M28 18C22 -2 34 -4 36 10C33 13 30 16 28 18Z" fill="#5D825B" stroke="#456144" strokeWidth="1.6" />
          </g>
        )}

        {/* Lo-Fi Vinyl Corner */}
        {hasVinyl && (
          <g transform="translate(14, 274)">
            <rect x="0" y="16" width="52" height="34" rx="5" fill="#AE7E57" stroke="#5C4942" strokeWidth="2" />
            <rect x="6" y="7" width="40" height="11" rx="3" fill="#463D3B" stroke="#5C4942" strokeWidth="1.8" />
            <circle cx="24" cy="12.5" r="3.8" fill="#E88D67" />
            <text x="46" y="8" fill="#E88D67" fontSize="13" fontWeight="800" className="animate-float-slow">
              ♪
            </text>
          </g>
        )}

        {/* Woven Oatmeal Rug */}
        {hasRug && (
          <g transform="translate(76, 314)">
            <ellipse cx="118" cy="42" rx="112" ry="38" fill="#F6EBDC" stroke="#D5B89A" strokeWidth="2.6" />
            <ellipse cx="118" cy="42" rx="90" ry="27" fill="none" stroke="#E88D67" strokeWidth="2" strokeDasharray="7 6" />
          </g>
        )}

        {/* Firefly sparkles */}
        {hasFireflies && (
          <g className="animate-gentle-pulse">
            <circle cx="88" cy="214" r="3.2" fill="#FFE680" />
            <circle cx="264" cy="186" r="2.8" fill="#FFE680" />
            <circle cx="164" cy="242" r="2.5" fill="#FFE680" />
            <circle cx="298" cy="248" r="3" fill="#FFE680" />
          </g>
        )}

        {/* Stormy room overlay when Rough/Pouty */}
        {stormyPartner && (
          <g pointerEvents="none">
            <rect x="0" y="0" width="390" height="460" fill="#2B3D52" fillOpacity="0.16" />
            <g stroke="#B8D4EA" strokeWidth="1.3" strokeLinecap="round" opacity="0.5" className="animate-rain">
              <line x1="60" y1="80" x2="54" y2="105" />
              <line x1="170" y1="60" x2="164" y2="85" />
              <line x1="290" y1="90" x2="284" y2="115" />
              <line x1="340" y1="140" x2="334" y2="165" />
            </g>
          </g>
        )}

        {/* Night / Half-Dimmed Overlay */}
        {goodnight.lightsOff && (
          <rect x="0" y="0" width="390" height="460" fill="#151836" fillOpacity="0.46" pointerEvents="none" />
        )}
        {isHalfDimmed && (
          <rect x="0" y="0" width="390" height="460" fill="#262340" fillOpacity="0.18" pointerEvents="none" />
        )}
      </svg>

      {/* DIEGETIC WORLD HOTSPOT BUTTONS (Tap directly on objects in the apartment!) */}
      {/* 1. Mind Sync Radio Hotspot */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          sfx.pop();
          onOpenMindSync();
        }}
        className={`absolute right-3 top-[40%] z-10 flex items-center gap-1.5 rounded-2xl border px-2.5 py-1.5 text-[11px] font-extrabold shadow-md backdrop-blur-sm transition hover:scale-105 active:scale-95 ${
          mindSyncWaitingForMe
            ? 'animate-gift-bounce border-[#F4B942] bg-[#FFF4D6] text-[#8E5313] ring-2 ring-[#F4B942]/50'
            : 'border-[#E8D8C6] bg-[#FFFDF9]/92 text-[#3B2F2F]'
        }`}
      >
        <span className="text-sm">📻</span>
        <span>{mindSyncWaitingForMe ? 'Guess Clue!' : 'Mind Sync'}</span>
      </button>

      {/* 2. Midnight Kitchen Stove Hotspot */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          sfx.pop();
          onOpenKitchen();
        }}
        className={`absolute left-3 top-[42%] z-10 flex items-center gap-1.5 rounded-2xl border px-2.5 py-1.5 text-[11px] font-extrabold shadow-md backdrop-blur-sm transition hover:scale-105 active:scale-95 ${
          kitchenWaitingForMe
            ? 'animate-gift-bounce border-[#E88D67] bg-[#FFEFE5] text-[#A4421F] ring-2 ring-[#E88D67]/50'
            : 'border-[#E8D8C6] bg-[#FFFDF9]/92 text-[#3B2F2F]'
        }`}
      >
        <span className="text-sm">🍳</span>
        <span>{kitchenWaitingForMe ? 'Plate Now!' : 'Kitchen'}</span>
      </button>

      {/* 3. Fridge Doodle / Lock Screen Hotspot */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          sfx.pop();
          onOpenDoodle();
        }}
        className="absolute left-3 top-[52%] z-10 flex items-center gap-1.5 rounded-2xl border border-[#E8D8C6] bg-[#FFFDF9]/92 px-2.5 py-1.5 text-[11px] font-extrabold text-[#3B2F2F] shadow-md backdrop-blur-sm transition hover:scale-105 active:scale-95"
      >
        {latestDoodle?.imageDataUrl ? (
          <img
            src={latestDoodle.imageDataUrl}
            alt="Latest doodle"
            className="h-5 w-5 rounded border border-[#E5D7C6] object-cover bg-white"
          />
        ) : (
          <span className="text-sm">{latestDoodle?.sticker ?? '🎨'}</span>
        )}
        <span>Fridge & Widget</span>
      </button>

      {/* 4. Goodnight Lamp Hotspot */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggleGoodnightLamp();
        }}
        className={`absolute right-3 top-[50%] z-10 flex items-center gap-1 rounded-2xl border px-2.5 py-1.5 text-[11px] font-extrabold shadow-md backdrop-blur-sm transition hover:scale-105 active:scale-95 ${
          isHalfDimmed && !goodnight.tuckedIn[activePartner]
            ? 'animate-gentle-pulse border-[#F4B942] bg-[#262947] text-[#FCE29C]'
            : goodnight.lightsOff
              ? 'border-[#5D6294] bg-[#262947]/92 text-[#FCE29C]'
              : 'border-[#E8D8C6] bg-[#FFFDF9]/92 text-[#5C4942]'
        }`}
      >
        <span>{goodnight.lightsOff ? '☀️' : '🌙'}</span>
        <span>
          {goodnight.lightsOff
            ? 'Wake Up'
            : isHalfDimmed && !goodnight.tuckedIn[activePartner]
              ? 'Climb In'
              : 'Lamp'}
        </span>
      </button>

      {/* LIVE CHIBI AVATARS (Maya & Alex — tap floor to walk, tap partner to boop!) */}
      {(['maya', 'alex'] as const).map((pid) => {
        const p = partners[pid];
        const isMe = pid === activePartner;
        return (
          <div
            key={pid}
            onClick={isMe ? undefined : handleBoopPartner}
            style={{
              left: `${p.pos.x}%`,
              top: `${p.pos.y}%`,
            }}
            className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-700 ease-out ${
              !isMe ? 'cursor-pointer' : 'pointer-events-none'
            } ${!isMe && boopedPartner ? 'scale-125 -translate-y-[65%]' : ''}`}
          >
            {/* Live Speech Bubble */}
            {p.speechBubble && (
              <div className="mb-1 max-w-[125px] whitespace-nowrap overflow-hidden text-ellipsis rounded-full border border-[#E5D7C6] bg-[#FFFDF9]/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#3B2F2F] shadow-sm">
                {p.speechBubble}
              </div>
            )}
            <ChibiAvatarSvg
              partnerId={pid}
              mood={p.currentMood}
              isSleeping={goodnight.lightsOff}
              isActiveUser={isMe}
              className="w-16 h-20 drop-shadow-sm"
            />
            <span
              className={`-mt-1.5 rounded-full px-2 py-0.5 text-[9.5px] font-extrabold shadow-xs ${
                isMe
                  ? 'bg-[#E88D67] text-white'
                  : 'bg-[#3B2F2F]/82 text-[#FAF6F0]'
              }`}
            >
              {p.name} {isMe ? '(You)' : '• Tap to Boop'}
            </span>
          </div>
        );
      })}

      {/* PHYSICS-DRIVEN MOCHI COMPANION */}
      <button
        type="button"
        onClick={handlePetMochi}
        style={{
          left: `${mochiPos.x}%`,
          top: `${mochiPos.y}%`,
        }}
        className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-700 ease-out focus:outline-none ${
          mochiBounce ? 'scale-115 -translate-y-[60%]' : 'hover:scale-105'
        }`}
        aria-label="Pet Mochi"
      >
        <MochiSvg
          stage={stageMeta.stage}
          hasBeret={hasBeret}
          isSynergy={state.mochi.synergyCompletedToday}
          isSleeping={goodnight.lightsOff}
          showCareSign={Boolean(stormyPartner)}
          className="w-24 h-24 drop-shadow-md"
        />
        <span className="-mt-2 rounded-full bg-[#3B2F2F]/82 px-2 py-0.5 text-[9.5px] font-extrabold text-[#FAF6F0] backdrop-blur-xs">
          Mochi Lv.{stageMeta.stage}
        </span>
      </button>

      {/* TOSSED TREAT / YARN BALL IN FLIGHT */}
      {tossedItem && (
        <div
          style={{ left: `${tossedItem.x}%`, top: `${tossedItem.y}%` }}
          className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 text-2xl animate-bounce"
        >
          {tossedItem.emoji}
        </div>
      )}

      {/* BOUNCING WRAPPED GIFT BOX (Zero price tag!) */}
      {unopenedGiftForMe && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            sfx.pop();
            onOpenGift(unopenedGiftForMe);
          }}
          className="animate-gift-bounce absolute bottom-16 right-5 z-30 flex flex-col items-center focus:outline-none"
        >
          <span className="mb-1 rounded-full bg-[#E88D67] px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-md">
            Tap to Unbox!
          </span>
          <svg width="52" height="52" viewBox="0 0 56 56" fill="none">
            <ellipse cx="28" cy="50" rx="18" ry="4" fill="#3B2F2F" fillOpacity="0.2" />
            <rect x="10" y="22" width="36" height="26" rx="5" fill="#F5C3A9" stroke="#5C4942" strokeWidth="2.4" />
            <rect x="7" y="16" width="42" height="9" rx="3.5" fill="#E88D67" stroke="#5C4942" strokeWidth="2.4" />
            <rect x="24.5" y="16" width="7" height="32" fill="#FFF7EB" stroke="#5C4942" strokeWidth="1.8" />
            <path d="M28 16C22 8 15 10 18 16H28Z" fill="#FFF7EB" stroke="#5C4942" strokeWidth="2" />
            <path d="M28 16C34 8 41 10 38 16H28Z" fill="#FFF7EB" stroke="#5C4942" strokeWidth="2" />
          </svg>
        </button>
      )}

      {/* FLOATING HEART / SPARKLE PARTICLES */}
      {particles.map((pt) => (
        <span
          key={pt.id}
          style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
          className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 text-lg animate-sparkle-burst"
        >
          {pt.emoji}
        </span>
      ))}

      {/* FLOATING IN-ROOM TOY & MISCHIEF BAR (Directly on the floor!) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-3 inset-x-3 z-20 flex items-center justify-between gap-2"
      >
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleTossToy('snack')}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-extrabold shadow-md backdrop-blur-sm transition active:scale-95 ${
              !state.mochi.fedBy[activePartner]
                ? 'border-[#E88D67] bg-[#E88D67] text-white'
                : 'border-[#E5D7C6] bg-[#FFFDF9]/92 text-[#5C4942]'
            }`}
          >
            <span>🐟</span>
            <span>
              {state.mochi.synergyCompletedToday
                ? 'Synergy ✨'
                : state.mochi.fedBy[activePartner]
                  ? '50% Done'
                  : state.mochi.fedBy[otherPartner]
                    ? 'Toss for Synergy!'
                    : 'Toss Snack'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleTossToy('yarn')}
            className="inline-flex items-center gap-1 rounded-full border border-[#E5D7C6] bg-[#FFFDF9]/92 px-3 py-1.5 text-[11px] font-extrabold text-[#3B2F2F] shadow-md backdrop-blur-sm transition hover:bg-white active:scale-95"
          >
            <span>🧶</span>
            <span>Fetch</span>
          </button>
        </div>

        <span className="hidden sm:inline-block rounded-full bg-[#3B2F2F]/65 px-2.5 py-1 text-[10px] font-bold text-[#FAF6F0] backdrop-blur-xs">
          Tap floor to walk • Tap {partner.name} to boop
        </span>
      </div>

      {/* Subtle Split-Sky Weather Pills below top HUD */}
      <div className="pointer-events-none absolute top-[14%] inset-x-3 z-10 flex items-center justify-between text-[10px] font-extrabold">
        {isLdrMode ? (
          <>
            <span className="rounded-full bg-[#FAF6F0]/88 px-2 py-0.5 text-[#495F72] shadow-xs backdrop-blur-xs">
              🌧️ {partners.maya.city} {partners.maya.temperature}
            </span>
            <span className="rounded-full bg-[#262947]/88 px-2 py-0.5 text-[#FCE5A6] shadow-xs backdrop-blur-xs">
              🌙 {partners.alex.city} {partners.alex.temperature}
            </span>
          </>
        ) : (
          <span className="rounded-full bg-[#FAF6F0]/88 px-2 py-0.5 text-[#7A5438] shadow-xs">
            ☀️ Same Sky • {me.city}
          </span>
        )}
      </div>
    </div>
  );
};
