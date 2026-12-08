import React from 'react';
import { getMochiStage } from '../../data/catalog';
import type {
  CoupleState,
  MemoryKeepsake,
  PartnerId,
  PlacedGift,
} from '../../types/nook';
import { MochiSvg } from './MochiSvg';

interface CozyRoomSceneProps {
  state: CoupleState;
  activePartner: PartnerId;
  unopenedGiftForMe: PlacedGift | null;
  onTapMochi: () => void;
  onTapGift: (gift: PlacedGift) => void;
  onTapKeepsake: (keepsake: MemoryKeepsake) => void;
  onToggleGoodnight: () => void;
}

export const CozyRoomScene: React.FC<CozyRoomSceneProps> = ({
  state,
  activePartner,
  unopenedGiftForMe,
  onTapMochi,
  onTapGift,
  onTapKeepsake,
  onToggleGoodnight,
}) => {
  const stageMeta = getMochiStage(state.bondXp);
  const { activeChapter, placedDecorIds, isLdrMode, goodnight, partners, gifts, keepsakes } = state;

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

  const stormyPartner =
    partners.maya.currentMood === 'rough' || partners.maya.currentMood === 'pouty'
      ? partners.maya
      : partners.alex.currentMood === 'rough' || partners.alex.currentMood === 'pouty'
        ? partners.alex
        : null;

  const wallPalette =
    activeChapter === 'starlit-balcony'
      ? { top: '#252A4A', bottom: '#363C68', floor: '#4B455C', trim: '#59557A' }
      : activeChapter === 'kyoto-rain-loft'
        ? { top: '#EFE6D7', bottom: '#E5D8C3', floor: '#C7B892', trim: '#8A6B52' }
        : { top: '#FBF4E9', bottom: '#F2E5D3', floor: '#D9B690', trim: '#C39D77' };

  const visibleKeepsakes = keepsakes.slice(-5);

  return (
    <div className="relative w-full overflow-hidden rounded-[28px] border border-[#E5D7C6] shadow-[0_12px_30px_rgba(88,63,44,0.10)] select-none">
      {/* Main SVG Living Room Illustration */}
      <svg
        viewBox="0 0 360 280"
        className="block w-full h-auto"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={wallPalette.top} />
            <stop offset="100%" stopColor={wallPalette.bottom} />
          </linearGradient>
          <linearGradient id="sunBeam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFE9B0" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FFE9B0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lampGlow" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFD980" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFD980" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rainSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C96AB" />
            <stop offset="100%" stopColor="#B8C9D4" />
          </linearGradient>
          <linearGradient id="starSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E2347" />
            <stop offset="100%" stopColor="#464E82" />
          </linearGradient>
          <linearGradient id="goldenSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5B971" />
            <stop offset="100%" stopColor="#FCE6BE" />
          </linearGradient>
        </defs>

        {/* Back Wall */}
        <rect x="0" y="0" width="360" height="196" fill="url(#wallGrad)" />

        {/* Kyoto Cedar Beams */}
        {activeChapter === 'kyoto-rain-loft' && (
          <g opacity="0.85">
            <rect x="0" y="0" width="360" height="14" fill="#7A5B43" />
            <rect x="18" y="0" width="12" height="196" fill="#8B6A4F" />
            <rect x="330" y="0" width="12" height="196" fill="#8B6A4F" />
          </g>
        )}

        {/* Starlit Balcony Stars */}
        {activeChapter === 'starlit-balcony' && (
          <g fill="#FFF5C4" opacity="0.85">
            <circle cx="38" cy="28" r="1.5" />
            <circle cx="84" cy="18" r="1.2" />
            <circle cx="298" cy="24" r="1.7" />
            <circle cx="332" cy="42" r="1.2" />
            <circle cx="268" cy="44" r="1.1" />
          </g>
        )}

        {/* Floor */}
        <rect x="0" y="194" width="360" height="86" fill={wallPalette.floor} />
        <line x1="0" y1="194" x2="360" y2="194" stroke={wallPalette.trim} strokeWidth="3" />
        {/* Floor plank or tatami lines */}
        {activeChapter === 'kyoto-rain-loft' ? (
          <g stroke="#9F8F6D" strokeWidth="1.5" opacity="0.55">
            <line x1="120" y1="196" x2="90" y2="280" />
            <line x1="240" y1="196" x2="270" y2="280" />
            <line x1="0" y1="234" x2="360" y2="234" />
          </g>
        ) : (
          <g stroke="#5C4230" strokeOpacity="0.14" strokeWidth="1.2">
            <line x1="0" y1="214" x2="360" y2="214" />
            <line x1="0" y1="238" x2="360" y2="238" />
            <line x1="0" y1="262" x2="360" y2="262" />
          </g>
        )}

        {/* SPLIT-SKY REAL WEATHER WINDOW */}
        <g transform="translate(116, 26)">
          {/* Outer window frame */}
          <rect
            x="-6"
            y="-6"
            width="140"
            height="104"
            rx="14"
            fill={activeChapter === 'starlit-balcony' ? '#494E78' : '#FFFBF5'}
            stroke="#6C5547"
            strokeWidth="2.5"
          />

          {isLdrMode ? (
            <>
              {/* Left Pane: Maya's Seattle (Rainy) */}
              <clipPath id="leftPaneClip">
                <rect x="0" y="0" width="63" height="92" rx="8" />
              </clipPath>
              <g clipPath="url(#leftPaneClip)">
                <rect x="0" y="0" width="63" height="92" fill="url(#rainSky)" />
                {/* Soft clouds */}
                <circle cx="18" cy="22" r="11" fill="#DCE6EE" opacity="0.85" />
                <circle cx="32" cy="20" r="13" fill="#DCE6EE" opacity="0.9" />
                <circle cx="48" cy="24" r="10" fill="#DCE6EE" opacity="0.8" />
                {/* Animated raindrops */}
                <g stroke="#E9F5FF" strokeWidth="1.5" strokeLinecap="round" className="animate-rain">
                  <line x1="14" y1="32" x2="10" y2="44" />
                  <line x1="30" y1="26" x2="26" y2="38" />
                  <line x1="46" y1="36" x2="42" y2="48" />
                  <line x1="22" y1="54" x2="18" y2="66" />
                  <line x1="52" y1="50" x2="48" y2="62" />
                </g>
                {/* Distant misty pines */}
                <path d="M0 92L16 68L30 92Z" fill="#5D747E" opacity="0.65" />
                <path d="M22 92L42 64L63 92Z" fill="#4E6570" opacity="0.7" />
              </g>

              {/* Right Pane: Alex's Boston (Starry Night) */}
              <clipPath id="rightPaneClip">
                <rect x="65" y="0" width="63" height="92" rx="8" />
              </clipPath>
              <g clipPath="url(#rightPaneClip)">
                <rect x="65" y="0" width="63" height="92" fill="url(#starSky)" />
                {/* Crescent Moon */}
                <path
                  d="M107 16C101 17 97 23 99 29C100 34 105 37 111 36C106 34 104 30 104 25C104 21 105 18 107 16Z"
                  fill="#FCE29C"
                />
                <circle cx="78" cy="20" r="1.4" fill="#FFF8D6" />
                <circle cx="90" cy="34" r="1.2" fill="#FFF8D6" />
                <circle cx="116" cy="42" r="1.5" fill="#FFF8D6" />
                <circle cx="80" cy="48" r="1.1" fill="#FFF8D6" />
                {/* Distant Boston rooftops */}
                <rect x="68" y="68" width="16" height="24" fill="#272C52" />
                <rect x="86" y="60" width="18" height="32" fill="#222749" />
                <rect x="106" y="70" width="19" height="22" fill="#2A3059" />
                <rect x="91" y="66" width="3" height="4" fill="#F8D277" />
                <rect x="97" y="74" width="3" height="4" fill="#F8D277" />
                <rect x="74" y="74" width="3" height="4" fill="#F8D277" />
              </g>

              {/* Center Split Divider */}
              <rect x="62" y="-2" width="4" height="96" fill="#6C5547" />
            </>
          ) : (
            <g>
              <rect
                x="0"
                y="0"
                width="128"
                height="92"
                rx="8"
                fill={isNight ? 'url(#starSky)' : 'url(#goldenSky)'}
              />
              {isNight ? (
                <>
                  <circle cx="34" cy="24" r="1.5" fill="#FFF8D6" />
                  <circle cx="64" cy="18" r="1.2" fill="#FFF8D6" />
                  <circle cx="96" cy="26" r="1.8" fill="#FFF8D6" />
                  <path
                    d="M84 18C77 19 73 26 75 33C77 38 83 41 89 40C84 38 81 33 82 28C82 23 83 20 84 18Z"
                    fill="#FCE29C"
                  />
                </>
              ) : (
                <>
                  <circle cx="92" cy="28" r="13" fill="#FFF5C7" opacity="0.9" />
                  <ellipse cx="42" cy="34" rx="18" ry="8" fill="#FFFDF7" opacity="0.8" />
                </>
              )}
              <line x1="64" y1="0" x2="64" y2="92" stroke="#6C5547" strokeWidth="2.5" />
              <line x1="0" y1="48" x2="128" y2="48" stroke="#6C5547" strokeWidth="2" />
            </g>
          )}

          {/* Windowsill ledge */}
          <rect
            x="-12"
            y="92"
            width="152"
            height="10"
            rx="4"
            fill="#C79F7A"
            stroke="#6C5547"
            strokeWidth="2"
          />

          {/* Permanent Glass-Dome Rose on Windowsill (from Peace Offering Drop!) */}
          {openedRoses.length > 0 && (
            <g transform="translate(106, 62)">
              <ellipse cx="12" cy="30" rx="10" ry="3" fill="#7D5842" />
              <path
                d="M4 30V14C4 7 20 7 20 14V30Z"
                fill="#FFFFFF"
                fillOpacity="0.28"
                stroke="#FFF7E8"
                strokeWidth="1.5"
              />
              <line x1="12" y1="28" x2="12" y2="17" stroke="#567C57" strokeWidth="2" />
              <circle cx="12" cy="14" r="4.5" fill="#E35D6A" />
              <circle cx="12" cy="14" r="9" fill="#FF9BA4" fillOpacity="0.24" className="animate-gentle-pulse" />
            </g>
          )}
        </g>

        {/* Warm Sunbeam across floor when daytime */}
        {!isNight && !isHalfDimmed && (
          <polygon points="118,128 242,128 296,260 88,260" fill="url(#sunBeam)" />
        )}

        {/* Fairy Lights Decor (draped across top) */}
        {hasFairyLights && (
          <g>
            <path
              d="M12 22Q95 48 180 24Q265 48 348 20"
              stroke="#6C5547"
              strokeWidth="1.6"
              fill="none"
            />
            {[42, 86, 134, 180, 226, 274, 318].map((cx, i) => {
              const cy = i % 2 === 0 ? 33 : 29;
              return (
                <g key={cx}>
                  <circle
                    cx={cx}
                    cy={cy + 4}
                    r="8"
                    fill="#FFD875"
                    fillOpacity={isNight ? 0.45 : 0.25}
                    className="animate-gentle-pulse"
                  />
                  <circle cx={cx} cy={cy + 4} r="3.2" fill="#FFF2B3" stroke="#D99B38" strokeWidth="1" />
                </g>
              );
            })}
          </g>
        )}

        {/* Instant Blanket Fort Canopy (when unlocked from Hero Peace Offering) */}
        {hasBlanketFort && (
          <g opacity="0.92">
            <path
              d="M22 194L92 128L164 194Z"
              fill="#F7D4C0"
              stroke="#6C5547"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M92 128L76 194H108Z" fill="#5D4756" fillOpacity="0.45" />
            <circle cx="92" cy="136" r="3" fill="#FFE699" />
          </g>
        )}

        {/* CLICKABLE WALL MEMORY SHELF (Left Wall) */}
        <g transform="translate(16, 62)">
          <rect x="0" y="34" width="84" height="8" rx="3" fill="#B98D67" stroke="#5C4942" strokeWidth="1.8" />
          <line x1="12" y1="42" x2="12" y2="50" stroke="#5C4942" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="72" y1="42" x2="72" y2="50" stroke="#5C4942" strokeWidth="2.5" strokeLinecap="round" />
          <text
            x="42"
            y="59"
            textAnchor="middle"
            fill={activeChapter === 'starlit-balcony' ? '#D6D9F2' : '#7C6254'}
            fontSize="7.5"
            fontWeight="700"
          >
            MEMORY SHELF
          </text>

          {visibleKeepsakes.map((ks, idx) => {
            const x = 10 + idx * 15.5;
            return (
              <g
                key={ks.id}
                transform={`translate(${x}, 16)`}
                onClick={() => onTapKeepsake(ks)}
                className="cursor-pointer transition-transform hover:scale-110"
              >
                <rect
                  x="-2"
                  y="0"
                  width="13"
                  height="17"
                  rx="3.5"
                  fill="#FFFBF5"
                  stroke={ks.accent}
                  strokeWidth="1.6"
                />
                <circle cx="4.5" cy="8.5" r="3.2" fill={ks.accent} />
                <title>{ks.title} — Tap to read memory</title>
              </g>
            );
          })}
        </g>

        {/* GOODNIGHT LAMP & COZY DAYBED NOOK (Right Side) */}
        <g transform="translate(262, 114)">
          {/* Side table */}
          <rect x="14" y="42" width="50" height="44" rx="6" fill="#C99E76" stroke="#5C4942" strokeWidth="2" />
          <line x1="20" y1="58" x2="58" y2="58" stroke="#8C684C" strokeWidth="1.5" />
          <circle cx="39" cy="50" r="2.2" fill="#FFF4E3" />

          {/* Interactive Bedside Lamp */}
          <g
            onClick={onToggleGoodnight}
            className="cursor-pointer"
            role="button"
            aria-label="Toggle Goodnight Lamp"
          >
            {!goodnight.lightsOff && (
              <path d="M22 30L56 30L66 72L12 72Z" fill="url(#lampGlow)" />
            )}
            <rect x="36" y="28" width="6" height="14" fill="#6C5547" />
            <ellipse cx="39" cy="42" rx="10" ry="3.5" fill="#6C5547" />
            <path
              d="M27 10H51L56 28H22L27 10Z"
              fill={goodnight.lightsOff ? '#5C6188' : '#FFE7B5'}
              stroke="#5C4942"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Tiny pulsing ring cue when partner is waiting */}
            {isHalfDimmed && (
              <circle
                cx="39"
                cy="18"
                r="16"
                stroke="#F4B942"
                strokeWidth="2"
                strokeDasharray="3 3"
                className="animate-gentle-pulse"
              />
            )}
          </g>

          {/* Steaming Chamomile Tea Set (if placed) */}
          {hasTea && (
            <g transform="translate(-14, 28)">
              <rect x="0" y="10" width="12" height="10" rx="2.5" fill="#FFF7EE" stroke="#5C4942" strokeWidth="1.6" />
              <path d="M12 13C15 13 15 18 12 18" stroke="#5C4942" strokeWidth="1.5" fill="none" />
              <path d="M4 6C4 3 7 3 7 6" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
            </g>
          )}
        </g>

        {/* Sunlit Monstera Plant (Right Corner) */}
        {hasPlant && (
          <g transform="translate(292, 166)">
            <path d="M16 42L12 18H44L40 42Z" fill="#E39774" stroke="#5C4942" strokeWidth="2" />
            <path d="M28 18C18 4 8 2 6 12C14 14 20 16 28 18Z" fill="#6E946C" stroke="#456144" strokeWidth="1.6" />
            <path d="M28 18C38 2 48 4 50 14C42 15 35 16 28 18Z" fill="#82AB7E" stroke="#456144" strokeWidth="1.6" />
            <path d="M28 18C22 -2 34 -4 36 10C33 13 30 16 28 18Z" fill="#5D825B" stroke="#456144" strokeWidth="1.6" />
          </g>
        )}

        {/* Lo-Fi Vinyl Corner (Left Side) */}
        {hasVinyl && (
          <g transform="translate(18, 154)">
            <rect x="0" y="18" width="54" height="36" rx="5" fill="#AE7E57" stroke="#5C4942" strokeWidth="2" />
            <rect x="6" y="8" width="42" height="12" rx="3" fill="#463D3B" stroke="#5C4942" strokeWidth="1.8" />
            <circle cx="24" cy="14" r="4" fill="#E88D67" />
            <text x="48" y="8" fill="#E88D67" fontSize="12" fontWeight="700" className="animate-float-slow">
              ♪
            </text>
          </g>
        )}

        {/* Woven Oatmeal Rug */}
        {hasRug && (
          <g transform="translate(88, 208)">
            <ellipse cx="92" cy="30" rx="88" ry="25" fill="#F6EBDC" stroke="#D5B89A" strokeWidth="2.4" />
            <ellipse cx="92" cy="30" rx="70" ry="18" fill="none" stroke="#E88D67" strokeWidth="1.8" strokeDasharray="6 5" />
          </g>
        )}

        {/* Firefly Jar ambient sparkles */}
        {hasFireflies && (
          <g className="animate-gentle-pulse">
            <circle cx="94" cy="148" r="3" fill="#FFE680" />
            <circle cx="236" cy="132" r="2.6" fill="#FFE680" />
            <circle cx="152" cy="166" r="2.2" fill="#FFE680" />
            <circle cx="268" cy="162" r="2.8" fill="#FFE680" />
          </g>
        )}

        {/* Storm Cloud Blanket-Burrito Avatar when a partner is Rough/Pouty */}
        {stormyPartner && (
          <g transform="translate(26, 178)">
            {/* Floating raincloud */}
            <g className="animate-float-slow">
              <circle cx="20" cy="6" r="8" fill="#92A6B8" />
              <circle cx="30" cy="4" r="9" fill="#8499AC" />
              <circle cx="40" cy="7" r="7" fill="#92A6B8" />
              <line x1="22" y1="16" x2="20" y2="23" stroke="#6E94B5" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="34" y1="16" x2="32" y2="23" stroke="#6E94B5" strokeWidth="1.8" strokeLinecap="round" />
            </g>
            {/* Blanket burrito */}
            <ellipse cx="30" cy="44" rx="22" ry="14" fill="#D5DFE8" stroke="#5C4942" strokeWidth="2" />
            <circle cx="30" cy="38" r="9" fill="#FFE7D6" stroke="#5C4942" strokeWidth="1.8" />
            <circle cx="27" cy="37" r="1.3" fill="#3B2F2F" />
            <circle cx="33" cy="37" r="1.3" fill="#3B2F2F" />
            <path d="M27 42C29 40 31 40 33 42" stroke="#5C4942" strokeWidth="1.5" strokeLinecap="round" />
            <rect x="6" y="56" width="48" height="14" rx="7" fill="#3B2F2F" fillOpacity="0.82" />
            <text x="30" y="65.5" textAnchor="middle" fill="#FFF8EE" fontSize="7.2" fontWeight="700">
              {stormyPartner.name}
            </text>
          </g>
        )}

        {/* Dimmed / Night Atmosphere Overlay */}
        {goodnight.lightsOff && (
          <rect x="0" y="0" width="360" height="280" fill="#171A38" fillOpacity="0.42" pointerEvents="none" />
        )}
        {isHalfDimmed && (
          <rect x="0" y="0" width="360" height="280" fill="#2A2640" fillOpacity="0.16" pointerEvents="none" />
        )}
      </svg>

      {/* Top Overlay Chips: LDR Split-Sky Weather Pills */}
      <div className="pointer-events-none absolute top-2.5 inset-x-3 flex items-center justify-between gap-2 text-[10px] font-bold">
        {isLdrMode ? (
          <>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF6F0]/90 px-2.5 py-1 text-[#495F72] shadow-sm backdrop-blur-sm">
              🌧️ {partners.maya.city} • {partners.maya.temperature}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#262947]/88 px-2.5 py-1 text-[#FCE5A6] shadow-sm backdrop-blur-sm">
              🌙 {partners.alex.city} • {partners.alex.temperature}
            </span>
          </>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF6F0]/90 px-2.5 py-1 text-[#7A5438] shadow-sm backdrop-blur-sm">
            ☀️ Same Sky • Golden Hour
          </span>
        )}
      </div>

      {/* Interactive Mochi Overlay (center rug) */}
      <button
        type="button"
        onClick={onTapMochi}
        className="group absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center focus:outline-none"
        aria-label="Care for Mochi"
      >
        <MochiSvg
          stage={stageMeta.stage}
          hasBeret={hasBeret}
          isSynergy={state.mochi.synergyCompletedToday}
          isSleeping={goodnight.lightsOff}
          showCareSign={Boolean(stormyPartner)}
          className="w-28 h-28 drop-shadow-sm transition-transform duration-200 group-hover:scale-105 group-active:scale-95"
        />
        <span className="-mt-2 rounded-full bg-[#3B2F2F]/82 px-2.5 py-0.5 text-[10px] font-bold text-[#FAF6F0] backdrop-blur-xs">
          Mochi • Lv.{stageMeta.stage} {stageMeta.name}
        </span>
      </button>

      {/* Bouncing Wrapped Gift Box (ZERO price shown to recipient!) */}
      {unopenedGiftForMe && (
        <button
          type="button"
          onClick={() => onTapGift(unopenedGiftForMe)}
          className="animate-gift-bounce absolute bottom-7 right-6 flex flex-col items-center focus:outline-none"
          aria-label="Unbox wrapped surprise"
        >
          <span className="mb-1 rounded-full bg-[#E88D67] px-2 py-0.5 text-[10px] font-extrabold text-white shadow-md">
            Tap to Unbox!
          </span>
          <svg width="52" height="52" viewBox="0 0 56 56" fill="none">
            <ellipse cx="28" cy="50" rx="18" ry="4" fill="#3B2F2F" fillOpacity="0.2" />
            <rect x="10" y="22" width="36" height="26" rx="5" fill="#F5C3A9" stroke="#5C4942" strokeWidth="2.4" />
            <rect x="7" y="16" width="42" height="9" rx="3.5" fill="#E88D67" stroke="#5C4942" strokeWidth="2.4" />
            <rect x="24.5" y="16" width="7" height="32" fill="#FFF7EB" stroke="#5C4942" strokeWidth="1.8" />
            {/* Ribbon bow */}
            <path d="M28 16C22 8 15 10 18 16H28Z" fill="#FFF7EB" stroke="#5C4942" strokeWidth="2" />
            <path d="M28 16C34 8 41 10 38 16H28Z" fill="#FFF7EB" stroke="#5C4942" strokeWidth="2" />
          </svg>
        </button>
      )}

      {/* Goodnight Lamp Hint Pill */}
      {isHalfDimmed && !goodnight.tuckedIn[activePartner] && (
        <button
          type="button"
          onClick={onToggleGoodnight}
          className="absolute bottom-24 right-3 rounded-full bg-[#262947]/92 px-2.5 py-1 text-[10px] font-bold text-[#FCE29C] shadow-md ring-2 ring-[#F4B942]/50 transition hover:scale-105"
        >
          🌙 Climb in & Lights Off
        </button>
      )}
    </div>
  );
};
