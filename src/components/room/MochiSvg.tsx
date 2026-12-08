import React from 'react';
import type { MochiStageId } from '../../types/nook';

interface MochiSvgProps {
  stage: MochiStageId;
  hasBeret?: boolean;
  isSynergy?: boolean;
  isSleeping?: boolean;
  showCareSign?: boolean;
  className?: string;
}

export const MochiSvg: React.FC<MochiSvgProps> = ({
  stage,
  hasBeret = false,
  isSynergy = false,
  isSleeping = false,
  showCareSign = false,
  className = 'w-28 h-28',
}) => {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={`Mochi stage ${stage}`}
    >
      {/* Soft shadow beneath Mochi */}
      <ellipse cx="70" cy="122" rx="34" ry="8" fill="#3B2F2F" fillOpacity="0.14" />

      {/* Synergy glow aura */}
      {isSynergy && (
        <g className="animate-gentle-pulse">
          <circle cx="70" cy="76" r="46" fill="#F4B942" fillOpacity="0.18" />
          <path
            d="M32 42L34 47L39 49L34 51L32 56L30 51L25 49L30 47L32 42Z"
            fill="#F4B942"
          />
          <path
            d="M110 38L112 42L116 44L112 46L110 50L108 46L104 44L108 42L110 38Z"
            fill="#E88D67"
          />
        </g>
      )}

      {/* STAGE 1: Dewdrop Sproutling */}
      {stage === 1 && (
        <g className="animate-float-slow">
          {/* Sprout stem & leaves */}
          <path
            d="M70 50C70 40 72 34 76 28"
            stroke="#6C8C68"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M72 36C62 35 55 28 57 22C65 21 71 27 72 36Z"
            fill="#8EA88E"
            stroke="#597457"
            strokeWidth="2"
          />
          <path
            d="M75 30C84 26 91 29 90 36C83 39 76 36 75 30Z"
            fill="#A6C19F"
            stroke="#597457"
            strokeWidth="2"
          />
          {/* Glistening dewdrop */}
          <circle cx="62" cy="26" r="2.8" fill="#DDF3FF" />

          {/* Plump cream mochi body */}
          <path
            d="M36 96C36 69 49 52 70 52C91 52 104 69 104 96C104 112 91 120 70 120C49 120 36 112 36 96Z"
            fill="#FFF8EE"
            stroke="#5C4942"
            strokeWidth="2.8"
          />
          {/* Subtle warm belly shade */}
          <ellipse cx="70" cy="103" rx="22" ry="11" fill="#F8E7D5" />
        </g>
      )}

      {/* STAGE 2: Cozy Kitten */}
      {stage === 2 && (
        <g className="animate-float-slow">
          {/* Curled tail */}
          <path
            d="M98 106C113 105 119 92 112 83C108 78 102 82 104 88"
            stroke="#5C4942"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M98 106C113 105 119 92 112 83C108 78 102 82 104 88"
            stroke="#FCEBD9"
            strokeWidth="4.2"
            strokeLinecap="round"
          />

          {/* Ears */}
          <path
            d="M44 62L40 36L60 49Z"
            fill="#FFF6EB"
            stroke="#5C4942"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M46 55L44 43L55 50Z" fill="#F5BFA8" />

          <path
            d="M96 62L100 36L80 49Z"
            fill="#FFF6EB"
            stroke="#5C4942"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M94 55L96 43L85 50Z" fill="#F5BFA8" />

          {/* Round kitten body */}
          <path
            d="M36 95C36 66 49 48 70 48C91 48 104 66 104 95C104 112 90 120 70 120C50 120 36 112 36 95Z"
            fill="#FFF6EB"
            stroke="#5C4942"
            strokeWidth="2.8"
          />
          {/* Forehead tabby stripes */}
          <path d="M64 52V59M70 50V58M76 52V59" stroke="#E0B697" strokeWidth="2.4" strokeLinecap="round" />
          {/* Little paws */}
          <ellipse cx="56" cy="116" rx="8" ry="5" fill="#FFFDF9" stroke="#5C4942" strokeWidth="2.2" />
          <ellipse cx="84" cy="116" rx="8" ry="5" fill="#FFFDF9" stroke="#5C4942" strokeWidth="2.2" />
        </g>
      )}

      {/* STAGE 3: Scarf & Lantern Cat */}
      {stage === 3 && (
        <g className="animate-float-slow">
          {/* Tail */}
          <path
            d="M96 108C112 108 118 96 113 86"
            stroke="#5C4942"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            d="M96 108C112 108 118 96 113 86"
            stroke="#F9E4CC"
            strokeWidth="3.8"
            strokeLinecap="round"
          />

          {/* Ears */}
          <path
            d="M44 58L41 33L60 46Z"
            fill="#FFF5E8"
            stroke="#5C4942"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M46 52L45 40L55 47Z" fill="#F2B49A" />
          <path
            d="M96 58L99 33L80 46Z"
            fill="#FFF5E8"
            stroke="#5C4942"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M94 52L95 40L85 47Z" fill="#F2B49A" />

          {/* Body */}
          <path
            d="M37 96C37 64 49 45 70 45C91 45 103 64 103 96C103 113 90 120 70 120C50 120 37 113 37 96Z"
            fill="#FFF5E8"
            stroke="#5C4942"
            strokeWidth="2.8"
          />

          {/* Knit terracotta scarf */}
          <rect
            x="40"
            y="84"
            width="60"
            height="14"
            rx="7"
            fill="#E88D67"
            stroke="#5C4942"
            strokeWidth="2.4"
          />
          <path d="M52 85V97M64 85V97M76 85V97M88 85V97" stroke="#D27049" strokeWidth="2" />
          <path
            d="M80 95L88 112L77 114L72 97Z"
            fill="#E88D67"
            stroke="#5C4942"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Glowing warm lantern held to the side */}
          <g>
            <circle cx="24" cy="96" r="14" fill="#F4B942" fillOpacity="0.28" className="animate-gentle-pulse" />
            <path d="M38 92L24 85" stroke="#5C4942" strokeWidth="2.4" strokeLinecap="round" />
            <rect
              x="17"
              y="88"
              width="14"
              height="18"
              rx="4"
              fill="#FFE18D"
              stroke="#5C4942"
              strokeWidth="2.2"
            />
            <circle cx="24" cy="97" r="3.5" fill="#FFFDF2" />
            <path d="M16 88H32M16 106H32" stroke="#5C4942" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* STAGE 4: Moonlit Guardian */}
      {stage === 4 && (
        <g className="animate-float-slow">
          {/* Luminous crescent halo */}
          <circle cx="70" cy="64" r="46" fill="#C7C2F2" fillOpacity="0.22" className="animate-gentle-pulse" />
          <path
            d="M70 12C63 14 59 20 60 27C61 33 67 37 74 36C68 34 65 29 66 23C66 18 68 15 70 12Z"
            fill="#F6CA63"
            stroke="#5C4942"
            strokeWidth="1.6"
          />

          {/* Starry twilight cape */}
          <path
            d="M32 98C32 76 46 68 70 68C94 68 108 76 108 98C108 112 96 118 70 118C44 118 32 112 32 98Z"
            fill="#3B3F6B"
            stroke="#5C4942"
            strokeWidth="2.5"
          />
          <circle cx="44" cy="100" r="1.8" fill="#F8DB85" />
          <circle cx="96" cy="102" r="2.1" fill="#F8DB85" />
          <circle cx="52" cy="110" r="1.4" fill="#FFF8E1" />

          {/* Guardian ears */}
          <path
            d="M44 60L39 32L61 46Z"
            fill="#FFF9F2"
            stroke="#5C4942"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M46 53L44 40L55 48Z" fill="#D8C8F2" />
          <path
            d="M96 60L101 32L79 46Z"
            fill="#FFF9F2"
            stroke="#5C4942"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M94 53L96 40L85 48Z" fill="#D8C8F2" />

          {/* Luminous face & chest */}
          <path
            d="M41 92C41 64 51 46 70 46C89 46 99 64 99 92C99 109 88 118 70 118C52 118 41 109 41 92Z"
            fill="#FFF9F2"
            stroke="#5C4942"
            strokeWidth="2.6"
          />
          {/* Gold clasp */}
          <circle cx="70" cy="92" r="5" fill="#F4B942" stroke="#5C4942" strokeWidth="2" />
          {/* Floating moon orb */}
          <circle cx="114" cy="68" r="7" fill="#F8E19A" stroke="#5C4942" strokeWidth="1.8" />
          <circle cx="114" cy="68" r="12" fill="#F8E19A" fillOpacity="0.28" />
        </g>
      )}

      {/* Optional Acorn Felt Beret */}
      {hasBeret && (
        <g transform={stage === 1 ? 'translate(0, 4)' : 'translate(0, -3)'}>
          <path
            d="M52 46C55 34 85 34 88 46C88 50 52 50 52 46Z"
            fill="#C9734F"
            stroke="#5C4942"
            strokeWidth="2.2"
          />
          <path d="M70 36L72 30" stroke="#5C4942" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {/* Expressive Face (shared across stages) */}
      <g transform={stage === 1 ? 'translate(0, 6)' : 'translate(0, 0)'}>
        {/* Rosy cheeks */}
        <ellipse cx="52" cy="76" rx="5.5" ry="3.2" fill="#F29E84" fillOpacity="0.55" />
        <ellipse cx="88" cy="76" rx="5.5" ry="3.2" fill="#F29E84" fillOpacity="0.55" />

        {isSleeping ? (
          <>
            <path d="M53 69C55 72 60 72 62 69" stroke="#4D3D38" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M78 69C80 72 85 72 87 69" stroke="#4D3D38" strokeWidth="2.4" strokeLinecap="round" />
            <text x="95" y="54" fill="#A5A9D6" fontSize="12" fontWeight="700">
              zZ
            </text>
          </>
        ) : isSynergy ? (
          <>
            <path d="M53 70C56 66 60 66 62 70" stroke="#4D3D38" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M78 70C81 66 85 66 87 70" stroke="#4D3D38" strokeWidth="2.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="57" cy="69" r="3.4" fill="#3B2F2F" />
            <circle cx="58.2" cy="67.8" r="1.1" fill="#FFFFFF" />
            <circle cx="83" cy="69" r="3.4" fill="#3B2F2F" />
            <circle cx="84.2" cy="67.8" r="1.1" fill="#FFFFFF" />
          </>
        )}

        {/* Cute cat/sprout mouth */}
        <path
          d="M65 75C67 78 69 78 70 76C71 78 73 78 75 75"
          stroke="#4D3D38"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* "Handle w/ care" sign when either partner is having a rough/pouty day */}
      {showCareSign && (
        <g transform="translate(88, 72)">
          <rect
            x="2"
            y="8"
            width="46"
            height="24"
            rx="5"
            fill="#FFF7EB"
            stroke="#5C4942"
            strokeWidth="2"
          />
          <line x1="25" y1="32" x2="25" y2="48" stroke="#8C6B53" strokeWidth="3" strokeLinecap="round" />
          <text
            x="25"
            y="18"
            textAnchor="middle"
            fill="#5C4942"
            fontSize="6.4"
            fontWeight="800"
          >
            HANDLE
          </text>
          <text
            x="25"
            y="27"
            textAnchor="middle"
            fill="#D27049"
            fontSize="6.4"
            fontWeight="800"
          >
            W/ CARE
          </text>
        </g>
      )}
    </svg>
  );
};
