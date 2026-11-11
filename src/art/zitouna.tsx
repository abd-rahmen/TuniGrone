import React from 'react';

export type ZitounaMood = 'happy' | 'sad' | 'thinking' | 'celebrating' | 'detective';

interface ZitounaProps {
  mood?: ZitounaMood;
  size?: number;
  className?: string;
}

/**
 * Cheerful 3D-looking green olive mascot in inline SVG:
 * - One leaf on its head
 * - Recycling badge on its chest
 * - Green-and-white sneakers
 * - Expressions: happy, sad, thinking, celebrating, detective (with hat & magnifying glass)
 */
export const ZitounaMascot: React.FC<ZitounaProps> = ({
  mood = 'happy',
  size = 96,
  className = '',
}) => {
  const uid = React.useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 150"
      fill="none"
      className={className}
      aria-label="Zitouna Mascotte"
    >
      <defs>
        <radialGradient id={`oliveBody-${uid}`} cx="38%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#bef264" />
          <stop offset="45%" stopColor="#65a30d" />
          <stop offset="100%" stopColor="#365314" />
        </radialGradient>
        <linearGradient id={`leafGrad-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="70" cy="141" rx="34" ry="6" fill="#022c22" opacity="0.35" />

      {/* Left & Right Legs */}
      <path d="M55 112V128" stroke="#3f6212" strokeWidth="7" strokeLinecap="round" />
      <path d="M85 112V128" stroke="#3f6212" strokeWidth="7" strokeLinecap="round" />

      {/* Green-and-white Sneakers */}
      <g>
        {/* Left Sneaker */}
        <path
          d="M40 132C40 125 48 122 57 122C62 122 65 126 65 132H40Z"
          fill="#16a34a"
          stroke="#14532d"
          strokeWidth="2.2"
        />
        <path
          d="M38 132H66C67 132 68 136 65 138H39C36 136 37 132 38 132Z"
          fill="#ffffff"
          stroke="#14532d"
          strokeWidth="2"
        />
        <path d="M46 126H54" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />

        {/* Right Sneaker */}
        <path
          d="M75 132C75 126 78 122 83 122C92 122 100 125 100 132H75Z"
          fill="#16a34a"
          stroke="#14532d"
          strokeWidth="2.2"
        />
        <path
          d="M74 132H102C103 132 104 136 101 138H75C72 136 73 132 74 132Z"
          fill="#ffffff"
          stroke="#14532d"
          strokeWidth="2"
        />
        <path d="M86 126H94" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Left Arm */}
      {mood === 'celebrating' ? (
        <path
          d="M34 74C22 64 18 48 24 38"
          stroke="#4d7c0f"
          strokeWidth="8"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M34 78C22 76 18 66 22 56"
          stroke="#4d7c0f"
          strokeWidth="8"
          strokeLinecap="round"
        />
      )}

      {/* Right Arm */}
      {mood === 'thinking' ? (
        <path
          d="M106 82C116 78 112 66 96 72"
          stroke="#4d7c0f"
          strokeWidth="8"
          strokeLinecap="round"
        />
      ) : mood === 'celebrating' ? (
        <path
          d="M106 74C118 64 122 48 116 38"
          stroke="#4d7c0f"
          strokeWidth="8"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M106 80C118 82 122 74 120 66"
          stroke="#4d7c0f"
          strokeWidth="8"
          strokeLinecap="round"
        />
      )}

      {/* 3D Olive Body */}
      <ellipse
        cx="70"
        cy="74"
        rx="39"
        ry="46"
        fill={`url(#oliveBody-${uid})`}
        stroke="#1a2e05"
        strokeWidth="2.8"
      />

      {/* Specular 3D Highlight on Olive */}
      <ellipse
        cx="53"
        cy="48"
        rx="11"
        ry="16"
        transform="rotate(-20 53 48)"
        fill="#ecfccb"
        opacity="0.45"
      />

      {/* Stem & Single Leaf on Head */}
      <path
        d="M68 28C67 20 63 14 59 11"
        stroke="#3f6212"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M69 24C74 10 92 4 108 10C102 24 86 30 69 24Z"
        fill={`url(#leafGrad-${uid})`}
        stroke="#14532d"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M73 22C82 16 92 13 102 12"
        stroke="#dcfce7"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Detective Sherlock Hat when mood === 'detective' */}
      {mood === 'detective' && (
        <g>
          <path
            d="M32 38C38 18 54 12 70 12C86 12 102 18 108 38Z"
            fill="#a16207"
            stroke="#451a03"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M24 38C42 33 98 33 116 38C104 43 36 43 24 38Z"
            fill="#ca8a04"
            stroke="#451a03"
            strokeWidth="2.2"
          />
          <path d="M52 15C50 24 50 32 52 36M88 15C90 24 90 32 88 36" stroke="#78350f" strokeWidth="2" />
          <ellipse cx="70" cy="11" rx="6" ry="3" fill="#78350f" />
        </g>
      )}

      {/* Eyebrows */}
      {mood === 'sad' ? (
        <>
          <path d="M46 50L58 54" stroke="#1a2e05" strokeWidth="3" strokeLinecap="round" />
          <path d="M94 50L82 54" stroke="#1a2e05" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : mood === 'thinking' ? (
        <>
          <path d="M46 48L58 50" stroke="#1a2e05" strokeWidth="3" strokeLinecap="round" />
          <path d="M82 46L94 44" stroke="#1a2e05" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M46 49Q53 44 59 48" stroke="#1a2e05" strokeWidth="3" strokeLinecap="round" />
          <path d="M81 48Q87 44 94 49" stroke="#1a2e05" strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {/* Expressive Big Eyes */}
      <g>
        <circle cx="54" cy="63" r="10.5" fill="#ffffff" stroke="#1a2e05" strokeWidth="2.2" />
        <circle cx="55" cy="63" r="6.5" fill="#14532d" />
        <circle cx="55" cy="63" r="3.5" fill="#052e16" />
        <circle cx="52" cy="60" r="2.6" fill="#ffffff" />

        <circle cx="86" cy="63" r="10.5" fill="#ffffff" stroke="#1a2e05" strokeWidth="2.2" />
        <circle cx="85" cy="63" r="6.5" fill="#14532d" />
        <circle cx="85" cy="63" r="3.5" fill="#052e16" />
        <circle cx="82" cy="60" r="2.6" fill="#ffffff" />
      </g>

      {/* Rosy Cheeks */}
      <ellipse cx="43" cy="74" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.65" />
      <ellipse cx="97" cy="74" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.65" />

      {/* Mouth by mood */}
      {mood === 'sad' ? (
        <path
          d="M62 82Q70 74 78 82"
          stroke="#1a2e05"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : mood === 'thinking' ? (
        <circle cx="72" cy="79" r="4" fill="#450a0a" stroke="#1a2e05" strokeWidth="2" />
      ) : (
        <g>
          <path
            d="M61 75C61 83 79 83 79 75Z"
            fill="#7f1d1d"
            stroke="#1a2e05"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M65 79C67 77 73 77 75 79" stroke="#fda4af" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {/* Recycling Badge on Chest */}
      <g transform="translate(76, 86)">
        <circle cx="10" cy="10" r="9.5" fill="#ecfccb" stroke="#365314" strokeWidth="1.8" />
        <path
          d="M10 4L14 9H6L10 4ZM5 13L9 16V11L5 13ZM15 13L11 11V16L15 13Z"
          fill="#16a34a"
        />
      </g>

      {/* Detective Magnifying Glass over Left Eye */}
      {mood === 'detective' && (
        <g>
          <line
            x1="39"
            y1="77"
            x2="24"
            y2="98"
            stroke="#78350f"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle
            cx="52"
            cy="63"
            r="16"
            fill="#bae6fd"
            fillOpacity="0.35"
            stroke="#e2e8f0"
            strokeWidth="4"
          />
          <circle
            cx="52"
            cy="63"
            r="16"
            fill="none"
            stroke="#334155"
            strokeWidth="1.5"
          />
          <path d="M43 54C46 51 50 50 54 51" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};
