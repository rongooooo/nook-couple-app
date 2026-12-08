import React from 'react';
import type { MoodId, PartnerId } from '../../types/nook';

interface ChibiAvatarSvgProps {
  partnerId: PartnerId;
  mood: MoodId;
  isSleeping?: boolean;
  isActiveUser?: boolean;
  className?: string;
}

export const ChibiAvatarSvg: React.FC<ChibiAvatarSvgProps> = ({
  partnerId,
  mood,
  isSleeping = false,
  isActiveUser = false,
  className = 'w-16 h-20',
}) => {
  const isStormy = mood === 'rough' || mood === 'pouty';
  const isMaya = partnerId === 'maya';

  return (
    <svg
      viewBox="0 0 80 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Active player soft ring under feet */}
      <ellipse
        cx="40"
        cy="86"
        rx={isActiveUser ? 22 : 17}
        ry="5.5"
        fill={isActiveUser ? '#E88D67' : '#3B2F2F'}
        fillOpacity={isActiveUser ? '0.28' : '0.16'}
      />

      {/* Floating storm cloud when Rough or Pouty */}
      {isStormy && (
        <g className="animate-float-slow">
          <circle cx="30" cy="12" r="7" fill="#8296AA" />
          <circle cx="40" cy="10" r="8.5" fill="#73889C" />
          <circle cx="50" cy="13" r="6.5" fill="#8296AA" />
          {mood === 'pouty' ? (
            <path d="M40 16L36 24H41L38 30" stroke="#F4B942" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <g stroke="#78A2C7" strokeWidth="1.6" strokeLinecap="round">
              <line x1="33" y1="20" x2="31" y2="26" />
              <line x1="45" y1="20" x2="43" y2="26" />
            </g>
          )}
        </g>
      )}

      {isStormy ? (
        /* Cozy sulking blanket burrito mode */
        <g transform="translate(0, 14)">
          <path
            d="M17 62C17 44 26 36 40 36C54 36 63 44 63 62C63 71 54 74 40 74C26 74 17 71 17 62Z"
            fill={isMaya ? '#E5B8C6' : '#B9CBD9'}
            stroke="#4E3D37"
            strokeWidth="2.4"
          />
          <path d="M24 54C32 58 48 58 56 54" stroke="#4E3D37" strokeOpacity="0.25" strokeWidth="2" />
          {/* Peek-out head */}
          <circle cx="40" cy="36" r="14" fill="#FFE6D5" stroke="#4E3D37" strokeWidth="2.3" />
          {/* Hair bangs */}
          {isMaya ? (
            <path d="M26 34C27 22 53 22 54 34C48 28 32 28 26 34Z" fill="#4B342E" />
          ) : (
            <path d="M27 32C29 21 52 21 53 32C46 27 34 27 27 32Z" fill="#362C2A" />
          )}
          {/* Pouty/tired eyes */}
          <circle cx="35" cy="37" r="1.9" fill="#3B2F2F" />
          <circle cx="45" cy="37" r="1.9" fill="#3B2F2F" />
          <path d="M37 43C39 41 41 41 43 43" stroke="#4E3D37" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ) : (
        /* Normal standing/walking chibi avatar */
        <g transform="translate(0, 8)">
          {/* Hair back (Maya has soft wavy hair) */}
          {isMaya && (
            <path
              d="M21 34C18 46 21 56 26 58H54C59 56 62 46 59 34C57 18 23 18 21 34Z"
              fill="#5A3C33"
              stroke="#3B2A25"
              strokeWidth="2.2"
            />
          )}

          {/* Little shoes/legs */}
          <rect x="31" y="69" width="7" height="10" rx="3.5" fill="#4E3D37" />
          <rect x="42" y="69" width="7" height="10" rx="3.5" fill="#4E3D37" />

          {/* Cozy Sweater / Hoodie */}
          <path
            d="M24 58C24 47 30 43 40 43C50 43 56 47 56 58L54 71H26L24 58Z"
            fill={isMaya ? '#E88D67' : '#739175'}
            stroke="#4E3D37"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Sweater collar & heart detail */}
          <path d="M34 45C37 49 43 49 46 45" stroke="#FAF6F0" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="40" cy="57" r="2.6" fill="#FAF6F0" fillOpacity="0.7" />

          {/* Head */}
          <circle cx="40" cy="31" r="16" fill="#FFE7D6" stroke="#4E3D37" strokeWidth="2.4" />

          {/* Hair front */}
          {isMaya ? (
            <>
              <path
                d="M24 30C24 16 56 16 56 30C50 24 44 22 40 25C36 22 30 24 24 30Z"
                fill="#5A3C33"
                stroke="#3B2A25"
                strokeWidth="2"
              />
              {/* Cute cream hair clip */}
              <rect x="47" y="21" width="6" height="2.8" rx="1.4" fill="#F4B942" />
            </>
          ) : (
            <path
              d="M24 29C24 15 56 14 57 28C51 22 44 21 38 24C33 21 28 24 24 29Z"
              fill="#3A2F2C"
              stroke="#2C2220"
              strokeWidth="2"
            />
          )}

          {/* Blush */}
          <ellipse cx="31" cy="36" rx="3.2" ry="1.8" fill="#F29E84" fillOpacity="0.6" />
          <ellipse cx="49" cy="36" rx="3.2" ry="1.8" fill="#F29E84" fillOpacity="0.6" />

          {/* Eyes */}
          {isSleeping ? (
            <>
              <path d="M32 32C34 34 36 34 37 32" stroke="#3B2F2F" strokeWidth="2" strokeLinecap="round" />
              <path d="M43 32C45 34 47 34 48 32" stroke="#3B2F2F" strokeWidth="2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="34.5" cy="32" r="2.2" fill="#3B2F2F" />
              <circle cx="45.5" cy="32" r="2.2" fill="#3B2F2F" />
              <circle cx="35.3" cy="31.2" r="0.7" fill="#FFFFFF" />
              <circle cx="46.3" cy="31.2" r="0.7" fill="#FFFFFF" />
            </>
          )}

          {/* Happy smile */}
          <path d="M37 38C39 40.5 41 40.5 43 38" stroke="#4E3D37" strokeWidth="1.9" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};
