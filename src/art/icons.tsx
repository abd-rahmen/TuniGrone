import React from 'react';
import { BinType, CraftedItemId, RegionId } from '../data/items';

interface IconProps {
  className?: string;
  size?: number;
}

export const CoinIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <circle cx="16" cy="17" r="13" fill="#b45309" />
    <circle cx="16" cy="15" r="13" fill="#facc15" stroke="#78350f" strokeWidth="2" />
    <circle cx="16" cy="15" r="9.5" fill="#eab308" stroke="#fef08a" strokeWidth="1.5" />
    <path d="M12 11.5H20M16 11.5V19.5" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M9 9C11 6.8 14 5.8 17 6" stroke="#fef9c3" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const StarIcon: React.FC<IconProps & { filled?: boolean }> = ({
  className = '',
  size = 24,
  filled = true,
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <path
      d="M16 3.5L19.9 11.4L28.6 12.7L22.3 18.8L23.8 27.5L16 23.4L8.2 27.5L9.7 18.8L3.4 12.7L12.1 11.4L16 3.5Z"
      fill={filled ? '#facc15' : '#475569'}
      stroke={filled ? '#78350f' : '#1e293b'}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {filled && (
      <path
        d="M16 6.5L18.5 11.8L24.2 12.6"
        stroke="#fef9c3"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    )}
  </svg>
);

export const LeafIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <path
      d="M26 5C15 5 6 12 6 23C6 25 7 26 9 26C20 26 27 17 27 6C27 5.4 26.6 5 26 5Z"
      fill="#22c55e"
      stroke="#14532d"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M8 25C13 19 18 14 24 8"
      stroke="#dcfce7"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M12 13C14.5 9.5 19 7.8 23.5 7.5"
      stroke="#86efac"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const LevelBadgeIcon: React.FC<IconProps & { level: number }> = ({
  className = '',
  size = 34,
  level,
}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
    <path
      d="M20 3L35 10V22C35 30.5 28.5 36.5 20 38C11.5 36.5 5 30.5 5 22V10L20 3Z"
      fill="#16a34a"
      stroke="#052e16"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M20 6L32 11.6V21.5C32 28.2 26.8 33.2 20 34.6C13.2 33.2 8 28.2 8 21.5V11.6L20 6Z"
      fill="#22c55e"
      stroke="#86efac"
      strokeWidth="1.5"
    />
    <text
      x="20"
      y="25.5"
      textAnchor="middle"
      fill="#ffffff"
      fontSize="16"
      fontWeight="900"
      stroke="#052e16"
      strokeWidth="0.8"
    >
      {level}
    </text>
  </svg>
);

export const HeartIcon: React.FC<IconProps & { active?: boolean }> = ({
  className = '',
  size = 24,
  active = true,
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <path
      d="M16 27.5C16 27.5 4 19.8 4 11.2C4 7.2 7.2 4.2 11 4.2C13.4 4.2 15.2 5.5 16 7.2C16.8 5.5 18.6 4.2 21 4.2C24.8 4.2 28 7.2 28 11.2C28 19.8 16 27.5 16 27.5Z"
      fill={active ? '#ef4444' : '#475569'}
      stroke={active ? '#7f1d1d' : '#1e293b'}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {active && (
      <path
        d="M8 10.5C8 8.6 9.5 7.2 11.4 7.2"
        stroke="#fecaca"
        strokeWidth="2"
        strokeLinecap="round"
      />
    )}
  </svg>
);

export const FlameIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <path
      d="M17.5 3C17.5 3 26 9.5 26 18.2C26 24.2 21.5 28.5 16 28.5C10.5 28.5 6 24.2 6 18.2C6 13.8 8.8 10.2 10.5 8.5C10.5 8.5 10.2 12 12.5 13C11.8 8.5 14.5 4.8 17.5 3Z"
      fill="#f97316"
      stroke="#7c2d12"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M16 14C16 14 20.5 17.5 20.5 21.5C20.5 24.2 18.5 26.2 16 26.2C13.5 26.2 11.5 24.2 11.5 21.5C11.5 18.5 14 16 16 14Z"
      fill="#facc15"
    />
  </svg>
);

export const BinIcon: React.FC<IconProps & { bin: BinType }> = ({
  className = '',
  size = 24,
  bin,
}) => {
  if (bin === 'PLASTIQUE') {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
        <rect x="12" y="3" width="8" height="4" rx="1.5" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
        <path
          d="M10 9C10 7.5 11.5 7 13 7H19C20.5 7 22 7.5 22 9L23 26C23 27.5 21.5 29 20 29H12C10.5 29 9 27.5 9 26L10 9Z"
          fill="#ef4444"
          stroke="#7f1d1d"
          strokeWidth="2"
        />
        <path d="M12.5 14H19.5M12.5 19H19.5" stroke="#fecaca" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (bin === 'PAPIER') {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
        <path
          d="M7 5H20L25 10V27C25 28.1 24.1 29 23 29H7C5.9 29 5 28.1 5 27V7C5 5.9 5.9 5 7 5Z"
          fill="#3b82f6"
          stroke="#1e3a8a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M19 5V11H25" stroke="#1e3a8a" strokeWidth="2" strokeLinejoin="round" fill="#93c5fd" />
        <path d="M9 16H21M9 21H17" stroke="#dbeafe" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (bin === 'VERRE') {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
        <rect x="10" y="4" width="12" height="4" rx="1.5" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
        <rect
          x="8"
          y="8"
          width="16"
          height="20"
          rx="4"
          fill="#22c55e"
          stroke="#14532d"
          strokeWidth="2"
        />
        <path d="M12 12V23" stroke="#bbf7d0" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (bin === 'ORGANIQUE') {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
        <circle cx="16" cy="18" r="10" fill="#a16207" stroke="#451a03" strokeWidth="2" />
        <path d="M16 8C16 5 19 3 22 4C22 7 19 9 16 8Z" fill="#22c55e" stroke="#14532d" strokeWidth="1.8" />
        <path d="M11 15C12 12.5 14.5 11.5 17 11.5" stroke="#fde047" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  // SAUVER (Golden bread / care icon)
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
      <ellipse cx="16" cy="17" rx="12" ry="9" fill="#f59e0b" stroke="#78350f" strokeWidth="2.2" />
      <path d="M11 13L14 17M16 12L19 16M21 14L23 17" stroke="#fef3c7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

export const MapTabIcon: React.FC<IconProps> = ({ className = '', size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <path
      d="M4 8L12 5L20 8L28 5V24L20 27L12 24L4 27V8Z"
      fill="#facc15"
      stroke="#78350f"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M12 5V24M20 8V27" stroke="#a16207" strokeWidth="2" />
    <circle cx="16" cy="14" r="4" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.8" />
  </svg>
);

export const FactoryTabIcon: React.FC<IconProps> = ({ className = '', size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="facTabBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#86efac" />
        <stop offset="45%" stopColor="#22c55e" />
        <stop offset="100%" stopColor="#15803d" />
      </linearGradient>
      <linearGradient id="facTabChimney" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#fde047" />
        <stop offset="100%" stopColor="#eab308" />
      </linearGradient>
    </defs>
    {/* 3D Bottom Bevel Base */}
    <rect x="3" y="25" width="26" height="4.5" rx="2" fill="#052e16" />
    {/* Chimney Stack with Glossy Rim */}
    <rect x="20" y="7" width="6.5" height="20" rx="1.5" fill="url(#facTabChimney)" stroke="#14532d" strokeWidth="2" />
    <rect x="19" y="6" width="8.5" height="3" rx="1.2" fill="#fef08a" stroke="#14532d" strokeWidth="1.6" />
    {/* Sawtooth Factory Body */}
    <path
      d="M4 27V14L11.5 18V13.5L19.5 18V17H27.5V27H4Z"
      fill="url(#facTabBody)"
      stroke="#14532d"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Inner Specular Highlight */}
    <path d="M6 16.5L10.5 19M13.5 16L18.5 19" stroke="#dcfce7" strokeWidth="1.6" strokeLinecap="round" />
    {/* Glowing Windows */}
    <rect x="7" y="20.5" width="4.5" height="5" rx="1" fill="#fef9c3" stroke="#14532d" strokeWidth="1.5" />
    <rect x="14" y="20.5" width="4.5" height="5" rx="1" fill="#fef9c3" stroke="#14532d" strokeWidth="1.5" />
    {/* Eco Steam Puff */}
    <circle cx="23.5" cy="3.2" r="2.2" fill="#ffffff" stroke="#86efac" strokeWidth="1.2" />
    <circle cx="26.5" cy="2.2" r="1.4" fill="#dcfce7" />
  </svg>
);

export const BoxTabIcon: React.FC<IconProps> = ({ className = '', size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <path
      d="M16 4L28 10V22L16 28L4 22V10L16 4Z"
      fill="#38bdf8"
      stroke="#0c4a6e"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M4 10L16 16L28 10M16 16V28" stroke="#0c4a6e" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const TrophyTabIcon: React.FC<IconProps> = ({ className = '', size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <path
      d="M9 5H23V14C23 18 19.8 21 16 21C12.2 21 9 18 9 14V5Z"
      fill="#facc15"
      stroke="#78350f"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M9 8H5V12C5 14.5 7 16 9 16M23 8H27V12C27 14.5 25 16 23 16" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M16 21V26M11 26H21" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const WarningIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
    <path
      d="M16 4L29 27H3L16 4Z"
      fill="#facc15"
      stroke="#78350f"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path d="M16 12V19" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
    <circle cx="16" cy="23.5" r="1.6" fill="#78350f" />
  </svg>
);

export const CheckBadgeIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className}>
    <circle cx="14" cy="14" r="12" fill="#22c55e" stroke="#14532d" strokeWidth="2" />
    <path d="M8.5 14.5L12.2 18L19.5 10.5" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const LockIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className}>
    <rect x="6" y="12" width="16" height="12" rx="3" fill="#64748b" stroke="#1e293b" strokeWidth="2" />
    <path d="M9 12V9C9 6.2 11.2 4 14 4C16.8 4 19 6.2 19 9V12" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="14" cy="18" r="2" fill="#f8fafc" />
  </svg>
);

export const SoundIcon: React.FC<IconProps & { muted: boolean }> = ({
  className = '',
  size = 22,
  muted,
}) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className}>
    <path
      d="M5 11H10L16 6V22L10 17H5V11Z"
      fill={muted ? '#94a3b8' : '#38bdf8'}
      stroke="#0f172a"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {muted ? (
      <path d="M20 10L25 18M25 10L20 18" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
    ) : (
      <path
        d="M20 10C21.8 11.8 21.8 16.2 20 18M23 7.5C26 10.8 26 17.2 23 20.5"
        stroke="#0f172a"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    )}
  </svg>
);

export const GearIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className}>
    <circle cx="14" cy="14" r="9" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2.2" />
    <circle cx="14" cy="14" r="4" fill="#475569" stroke="#0f172a" strokeWidth="2" />
    <path
      d="M14 2V5M14 23V26M2 14H5M23 14H26M5.5 5.5L8 8M20 20L22.5 22.5M22.5 5.5L20 8M8 20L5.5 22.5"
      stroke="#0f172a"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

export const PauseIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className}>
    <rect x="7" y="6" width="5" height="16" rx="2" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
    <rect x="16" y="6" width="5" height="16" rx="2" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
  </svg>
);

export const PlayIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className}>
    <path
      d="M8 5L23 14L8 23V5Z"
      fill="#ffffff"
      stroke="#14532d"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const CraftedProductIcon: React.FC<IconProps & { id: CraftedItemId }> = ({
  className = '',
  size = 48,
  id,
}) => {
  if (id === 'compost') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
        <ellipse cx="32" cy="48" rx="24" ry="8" fill="#451a03" />
        <path
          d="M12 46C14 34 22 24 32 24C42 24 50 34 52 46H12Z"
          fill="#78350f"
          stroke="#451a03"
          strokeWidth="2.5"
        />
        <path
          d="M32 24V12M32 14C32 9 38 7 42 10C42 14 37 16 32 14ZM32 17C32 13 26 11 22 14C22 18 27 19 32 17Z"
          fill="#22c55e"
          stroke="#14532d"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="39" r="2.2" fill="#f59e0b" />
        <circle cx="38" cy="42" r="2" fill="#84cc16" />
      </svg>
    );
  }
  if (id === 'granules') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
        <ellipse cx="32" cy="48" rx="22" ry="7" fill="#1e3a8a" opacity="0.3" />
        {[
          { cx: 22, cy: 42, fill: '#3b82f6' },
          { cx: 32, cy: 44, fill: '#ef4444' },
          { cx: 42, cy: 42, fill: '#eab308' },
          { cx: 26, cy: 35, fill: '#38bdf8' },
          { cx: 36, cy: 35, fill: '#22c55e' },
          { cx: 31, cy: 28, fill: '#60a5fa' },
          { cx: 18, cy: 36, fill: '#f97316' },
          { cx: 45, cy: 36, fill: '#3b82f6' },
        ].map((p, idx) => (
          <circle
            key={idx}
            cx={p.cx}
            cy={p.cy}
            r="6"
            fill={p.fill}
            stroke="#0f172a"
            strokeWidth="2"
          />
        ))}
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
      <rect
        x="10"
        y="22"
        width="30"
        height="26"
        rx="4"
        fill="#d97706"
        stroke="#78350f"
        strokeWidth="2.5"
      />
      <path d="M10 30H40M25 22V48" stroke="#fef3c7" strokeWidth="2.2" />
      <rect
        x="34"
        y="26"
        width="18"
        height="24"
        rx="5"
        fill="#22c55e"
        stroke="#14532d"
        strokeWidth="2.5"
      />
      <rect x="38" y="21" width="10" height="5" rx="1.5" fill="#15803d" stroke="#14532d" strokeWidth="2" />
      <path d="M39 32V44" stroke="#dcfce7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

export interface FactoryBuildingArtProps {
  region: RegionId;
  level: number;
  readyToUpgrade?: boolean;
  size?: number;
  className?: string;
}

/**
 * Glossy, bevelled casual-game SVG factory illustration for each region (Nord, Centre, Sud)
 * with distinct visual states for Level 1, Level 2, and Level 3, plus a subtle pulsing glow
 * when ready to be upgraded.
 */
export const FactoryBuildingArt: React.FC<FactoryBuildingArtProps> = ({
  region,
  level,
  readyToUpgrade = false,
  size = 88,
  className = '',
}) => {
  const lvl = Math.max(1, Math.min(3, level));

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 110 105"
      fill="none"
      className={className}
    >
      <defs>
        {/* Pulsing Upgrade Ready Aura Gradient */}
        <radialGradient id={`upgAura-${region}-${lvl}`} cx="50%" cy="52%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#facc15" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#84cc16" stopOpacity="0" />
        </radialGradient>

        {/* Nord (Plastic Granules) Glossy Gradients */}
        <linearGradient id="nordWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="45%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="nordRoof" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>

        {/* Centre (Glass & Paper Conditioning) Glossy Gradients */}
        <linearGradient id="centreWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="50%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
        <linearGradient id="centreSilo" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#bbf7d0" />
          <stop offset="50%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#166534" />
        </linearGradient>

        {/* Sud (Organic Compost Biodigester) Glossy Gradients */}
        <radialGradient id="sudDome" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </radialGradient>
        <radialGradient id="sudGlassDome" cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#ecfccb" />
          <stop offset="55%" stopColor="#84cc16" />
          <stop offset="100%" stopColor="#3f6212" />
        </radialGradient>

        {/* Golden Level 3 Trim Gradient */}
        <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="50%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>

      {/* Subtle Pulsing Glow Behind Factory When Ready To Upgrade */}
      {readyToUpgrade && (
        <g
          className="animate-upgrade-glow"
          style={{ transformOrigin: '55px 54px' }}
        >
          <ellipse
            cx="55"
            cy="56"
            rx="50"
            ry="42"
            fill={`url(#upgAura-${region}-${lvl})`}
          />
          <ellipse
            cx="55"
            cy="64"
            rx="44"
            ry="22"
            stroke="#fde047"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
        </g>
      )}

      {/* 3D Bevelled Isometric Platform Base (Shared casual-game style, evolves with level) */}
      <g>
        {/* Deep Drop Shadow */}
        <ellipse cx="55" cy="84" rx="44" ry="15" fill="#0f172a" opacity="0.28" />
        {/* Platform Bottom Bevel Lip */}
        <ellipse
          cx="55"
          cy="80"
          rx="42"
          ry="14"
          fill={lvl === 3 ? '#b45309' : lvl === 2 ? '#15803d' : '#334155'}
          stroke="#0f172a"
          strokeWidth="2.2"
        />
        {/* Platform Top Face */}
        <ellipse
          cx="55"
          cy="76"
          rx="42"
          ry="13.5"
          fill={lvl === 3 ? '#fef08a' : lvl === 2 ? '#bbf7d0' : '#e2e8f0'}
          stroke={lvl === 3 ? '#ca8a04' : '#14532d'}
          strokeWidth="2"
        />
        {/* Inner Specular Rim on Platform */}
        <path
          d="M22 74 C32 66 78 66 88 74"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>

      {/* ==================== REGION 1: NORD (USINE PLASTIQUE) ==================== */}
      {region === 'nord' && (
        <g>
          {/* LEVEL 2 & 3 ADDITION: Right Pressurized Hydro-Polymer Silo + Pipe */}
          {lvl >= 2 && (
            <g>
              <rect
                x="66"
                y="34"
                width="20"
                height="38"
                rx="9"
                fill="url(#nordRoof)"
                stroke="#1e3a8a"
                strokeWidth="2.2"
              />
              <ellipse
                cx="76"
                cy="36"
                rx="10"
                ry="4.5"
                fill="#e0f2fe"
                stroke="#1e3a8a"
                strokeWidth="1.8"
              />
              <path d="M71 42V66" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
              {/* Connecting chrome pipe */}
              <path
                d="M58 56 H69"
                stroke="#94a3b8"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M58 55 H69"
                stroke="#f8fafc"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* LEVEL 3 ADDITION: Twin Eco-Filtration Smokestacks & Solar Wing */}
          {lvl >= 3 && (
            <g>
              <rect
                x="24"
                y="18"
                width="9"
                height="24"
                rx="2.5"
                fill="url(#goldTrim)"
                stroke="#78350f"
                strokeWidth="2"
              />
              <circle cx="28.5" cy="12" r="4" fill="#ffffff" opacity="0.9" className="animate-smoke" />
              {/* Left Mini Conveyor Hopper */}
              <path
                d="M12 68 L26 56 L26 66 L12 74 Z"
                fill="#0284c7"
                stroke="#1e3a8a"
                strokeWidth="2"
              />
              <circle cx="17" cy="67" r="2.2" fill="#facc15" />
              <circle cx="22" cy="63" r="2.2" fill="#38bdf8" />
            </g>
          )}

          {/* LEVEL 1+ CORE: Main Extrusion Hall with Glossy Bevelled Roof */}
          <rect
            x="24"
            y="38"
            width="38"
            height="36"
            rx="6"
            fill="#1e3a8a"
          />
          <rect
            x="24"
            y="35"
            width="38"
            height="36"
            rx="6"
            fill="url(#nordWall)"
            stroke="#1e3a8a"
            strokeWidth="2.4"
          />
          {/* Bevelled Roof Vat */}
          <path
            d="M21 37 L30 27 H56 L65 37 Z"
            fill="url(#nordRoof)"
            stroke="#1e3a8a"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Granule Hopper Pool on Roof */}
          <ellipse
            cx="43"
            cy="32"
            rx="11"
            ry="4"
            fill="#0284c7"
            stroke="#e0f2fe"
            strokeWidth="1.5"
          />
          <circle cx="39" cy="32" r="1.8" fill="#fef08a" />
          <circle cx="44" cy="31" r="1.8" fill="#93c5fd" />
          <circle cx="47" cy="33" r="1.8" fill="#4ade80" />

          {/* Specular Edge Highlight */}
          <path d="M28 40V64" stroke="#dbeafe" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />

          {/* Glowing Factory Windows & Extrusion Gate */}
          <rect x="32" y="43" width="9" height="8" rx="2" fill="#fef9c3" stroke="#1e3a8a" strokeWidth="1.8" />
          <rect x="45" y="43" width="9" height="8" rx="2" fill="#fef9c3" stroke="#1e3a8a" strokeWidth="1.8" />
          <rect
            x="36"
            y="56"
            width="14"
            height="15"
            rx="3"
            fill={lvl === 3 ? 'url(#goldTrim)' : '#0ea5e9'}
            stroke="#1e3a8a"
            strokeWidth="2"
          />

          {/* Level 2+ Solar Roof Panel */}
          {lvl >= 2 && (
            <g transform="translate(64, 20) skewX(-15)">
              <rect x="0" y="0" width="18" height="11" rx="2" fill="#1d4ed8" stroke="#fef08a" strokeWidth="1.6" />
              <line x1="9" y1="0" x2="9" y2="11" stroke="#93c5fd" strokeWidth="1" />
              <line x1="0" y1="5.5" x2="18" y2="5.5" stroke="#93c5fd" strokeWidth="1" />
            </g>
          )}
        </g>
      )}

      {/* ==================== REGION 2: CENTRE (FONDERIE VERRE & PAPIER) ==================== */}
      {region === 'centre' && (
        <g>
          {/* LEVEL 2 & 3 ADDITION: Left Tall Emerald Glass Silo */}
          {lvl >= 2 && (
            <g>
              <rect
                x="16"
                y="30"
                width="18"
                height="40"
                rx="8"
                fill="url(#centreSilo)"
                stroke="#14532d"
                strokeWidth="2.2"
              />
              <path d="M21 36V64" stroke="#dcfce7" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
              {/* Chimney Stack with Warm Filter Cap */}
              <rect x="21" y="18" width="8" height="14" rx="2" fill="#f97316" stroke="#7c2d12" strokeWidth="2" />
              <circle cx="25" cy="13" r="3.5" fill="#ffffff" opacity="0.85" className="animate-smoke" />
            </g>
          )}

          {/* LEVEL 3 ADDITION: Right Twin Conditioning Tower + Golden Arch */}
          {lvl >= 3 && (
            <g>
              <rect
                x="72"
                y="28"
                width="19"
                height="42"
                rx="8"
                fill="url(#centreSilo)"
                stroke="#14532d"
                strokeWidth="2.2"
              />
              <ellipse cx="81.5" cy="30" rx="9.5" ry="4" fill="url(#goldTrim)" stroke="#78350f" strokeWidth="1.8" />
              <path d="M77 36V64" stroke="#dcfce7" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            </g>
          )}

          {/* LEVEL 1+ CORE: Central Bevelled Glass Kiln & Conditioning Hall */}
          <rect
            x="32"
            y="36"
            width="42"
            height="38"
            rx="7"
            fill="#14532d"
          />
          <rect
            x="32"
            y="33"
            width="42"
            height="38"
            rx="7"
            fill="url(#centreWall)"
            stroke="#14532d"
            strokeWidth="2.4"
          />
          {/* Bevelled Arched Roof */}
          <path
            d="M30 35 C36 22 70 22 76 35 Z"
            fill={lvl === 3 ? 'url(#goldTrim)' : '#4ade80'}
            stroke="#14532d"
            strokeWidth="2.2"
          />
          <path d="M36 39V64" stroke="#dcfce7" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />

          {/* Glowing Molten Glass Furnace Arch */}
          <path
            d="M43 71 V55 C43 48 63 48 63 55 V71 Z"
            fill="#7c2d12"
            stroke="#14532d"
            strokeWidth="2"
          />
          <path
            d="M46 71 V57 C46 51.5 60 51.5 60 57 V71 Z"
            fill="#f97316"
          />
          <path
            d="M49 71 V60 C49 56 57 56 57 60 V71 Z"
            fill="#fef08a"
          />

          {/* Upper Circular Gauge Windows */}
          <circle cx="44" cy="42" r="4" fill="#fef9c3" stroke="#14532d" strokeWidth="1.8" />
          <circle cx="62" cy="42" r="4" fill="#fef9c3" stroke="#14532d" strokeWidth="1.8" />
        </g>
      )}

      {/* ==================== REGION 3: SUD (BIODIGESTEUR & DÔME ORGANIQUE) ==================== */}
      {region === 'sud' && (
        <g>
          {/* LEVEL 2 & 3 ADDITION: Left Secondary Bio-Compost Geodesic Sphere */}
          {lvl >= 2 && (
            <g>
              <path
                d="M14 70 C14 46 24 36 34 36 C44 36 54 46 54 70 Z"
                fill="url(#sudGlassDome)"
                stroke="#14532d"
                strokeWidth="2.2"
              />
              <path
                d="M20 54 H48 M34 36 V70"
                stroke="#ecfccb"
                strokeWidth="1.4"
                opacity="0.7"
              />
              {/* Bio-Gas Pipe */}
              <path d="M32 66 H46" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
            </g>
          )}

          {/* LEVEL 3 ADDITION: Right Solar-Thermal Bio-Tower & Oasis Sprout Crown */}
          {lvl >= 3 && (
            <g>
              <rect
                x="72"
                y="26"
                width="18"
                height="44"
                rx="7"
                fill="url(#goldTrim)"
                stroke="#78350f"
                strokeWidth="2.2"
              />
              <circle cx="81" cy="36" r="5" fill="#22c55e" stroke="#14532d" strokeWidth="1.6" />
              <path d="M76 46 H86 M76 54 H86" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {/* LEVEL 1+ CORE: Main Golden-Terracotta Geodesic Biodigester Dome */}
          <path
            d="M30 72 C30 40 43 28 56 28 C69 28 82 40 82 72 Z"
            fill="url(#sudDome)"
            stroke="#78350f"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Geodesic Facet Lines */}
          <path
            d="M35 52 H77 M56 28 V72 M42 35 L70 68 M70 35 L42 68"
            stroke="#fef3c7"
            strokeWidth="1.5"
            opacity="0.65"
          />
          {/* Specular Dome Highlight */}
          <path
            d="M39 46 C42 37 49 33 55 32"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Pressurized Airlock Portal */}
          <path
            d="M48 72 V57 C48 51 64 51 64 57 V72 Z"
            fill="#14532d"
            stroke="#fef08a"
            strokeWidth="2"
          />
          {/* Top Sprout Emblem */}
          <path
            d="M56 28 V19 M56 21 C56 16 62 14 65 17 C65 21 60 23 56 21 Z M56 23 C56 19 50 17 47 20 C47 24 52 25 56 23 Z"
            fill="#22c55e"
            stroke="#14532d"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* ==================== LEVEL STARS CROWN ON PLATFORM FRONT ==================== */}
      <g transform="translate(55, 84)">
        {[1, 2, 3].map((starIdx) => {
          const active = starIdx <= lvl;
          const xOffset = (starIdx - 2) * 14;
          return (
            <g key={starIdx} transform={`translate(${xOffset}, 0)`}>
              <circle
                cx="0"
                cy="0"
                r="6.5"
                fill={active ? '#facc15' : '#cbd5e1'}
                stroke={active ? '#78350f' : '#475569'}
                strokeWidth="1.6"
              />
              <path
                d="M0 -3.8 L1.1 -1.2 L3.9 -0.9 L1.8 1 L2.4 3.7 L0 2.3 L-2.4 3.7 L-1.8 1 L-3.9 -0.9 L-1.1 -1.2 Z"
                fill={active ? '#ffffff' : '#64748b'}
              />
            </g>
          );
        })}
      </g>

      {/* Floating Upgrade Arrow Badge when Ready to Upgrade */}
      {readyToUpgrade && (
        <g className="animate-float" transform="translate(86, 10)">
          <circle
            cx="10"
            cy="10"
            r="10"
            fill="#22c55e"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <path
            d="M10 4.5 L15 10 H12 V15.5 H8 V10 H5 L10 4.5 Z"
            fill="#fef08a"
            stroke="#14532d"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
};

export type AchievementEmblemId =
  | 'sprout_medal'
  | 'star_ribbon'
  | 'crown_shield'
  | 'golden_bread'
  | 'eco_gear'
  | 'delivery_wings'
  | 'factory_tower'
  | 'book_magnifier'
  | 'tunisia_leaf'
  | 'flame_trophy';

export const AchievementBadgeIcon: React.FC<{
  emblem: AchievementEmblemId;
  unlocked: boolean;
  readyToClaim?: boolean;
  size?: number;
  className?: string;
}> = ({
  emblem,
  unlocked,
  readyToClaim = false,
  size = 56,
  className = '',
}) => {
  const active = unlocked || readyToClaim;

  // Palette per emblem when active vs locked
  const theme = !active
    ? {
        outerTop: '#cbd5e1',
        outerBot: '#64748b',
        rimStroke: '#334155',
        innerTop: '#94a3b8',
        innerBot: '#475569',
        ribbonLeft: '#64748b',
        ribbonRight: '#475569',
      }
    : emblem === 'sprout_medal' || emblem === 'tunisia_leaf'
    ? {
        outerTop: '#fde047',
        outerBot: '#d97706',
        rimStroke: '#78350f',
        innerTop: '#4ade80',
        innerBot: '#15803d',
        ribbonLeft: '#22c55e',
        ribbonRight: '#15803d',
      }
    : emblem === 'star_ribbon' || emblem === 'factory_tower'
    ? {
        outerTop: '#fde047',
        outerBot: '#ca8a04',
        rimStroke: '#78350f',
        innerTop: '#60a5fa',
        innerBot: '#1d4ed8',
        ribbonLeft: '#ef4444',
        ribbonRight: '#b91c1c',
      }
    : emblem === 'crown_shield' || emblem === 'golden_bread'
    ? {
        outerTop: '#fef08a',
        outerBot: '#d97706',
        rimStroke: '#78350f',
        innerTop: '#fbbf24',
        innerBot: '#b45309',
        ribbonLeft: '#ec4899',
        ribbonRight: '#be185d',
      }
    : emblem === 'eco_gear' || emblem === 'delivery_wings'
    ? {
        outerTop: '#fde047',
        outerBot: '#d97706',
        rimStroke: '#78350f',
        innerTop: '#38bdf8',
        innerBot: '#0369a1',
        ribbonLeft: '#f59e0b',
        ribbonRight: '#b45309',
      }
    : {
        outerTop: '#fde047',
        outerBot: '#d97706',
        rimStroke: '#78350f',
        innerTop: '#e879f9',
        innerBot: '#7e22ce',
        ribbonLeft: '#facc15',
        ribbonRight: '#ca8a04',
      };

  const gradId = `ach-${emblem}-${active ? 'on' : 'off'}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id={`${gradId}-outer`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={theme.outerTop} />
          <stop offset="100%" stopColor={theme.outerBot} />
        </linearGradient>
        <linearGradient id={`${gradId}-inner`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={theme.innerTop} />
          <stop offset="100%" stopColor={theme.innerBot} />
        </linearGradient>
      </defs>

      {/* Ready-to-claim pulsing golden aura */}
      {readyToClaim && (
        <circle
          cx="32"
          cy="28"
          r="27"
          fill="#fef08a"
          opacity="0.45"
          className="animate-pulse"
        />
      )}

      {/* Twin Bottom Medal Ribbons */}
      <path
        d="M21 44 L15 59 L23 55 L27 60 L29 45 Z"
        fill={theme.ribbonLeft}
        stroke={theme.rimStroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M43 44 L49 59 L41 55 L37 60 L35 45 Z"
        fill={theme.ribbonRight}
        stroke={theme.rimStroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* 3D Shield / Medal Base Shadow */}
      <path
        d="M32 6 L51 14 V30 C51 43 42.5 51 32 54 C21.5 51 13 43 13 30 V14 L32 6 Z"
        fill={theme.rimStroke}
        transform="translate(0, 3)"
      />

      {/* Outer Metallic Bevel Shield */}
      <path
        d="M32 6 L51 14 V30 C51 43 42.5 51 32 54 C21.5 51 13 43 13 30 V14 L32 6 Z"
        fill={`url(#${gradId}-outer)`}
        stroke={theme.rimStroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Inner Glossy Core Shield */}
      <path
        d="M32 10.5 L46.5 16.8 V29.5 C46.5 39.8 39.8 46.2 32 48.8 C24.2 46.2 17.5 39.8 17.5 29.5 V16.8 L32 10.5 Z"
        fill={`url(#${gradId}-inner)`}
        stroke="#ffffff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Specular Top-Left Shine */}
      <path
        d="M21 18.5 L31 14"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.75"
      />

      {/* Emblem Centerpiece */}
      {emblem === 'sprout_medal' && (
        <g>
          <path
            d="M32 39 V24 M32 27 C32 20 40 18 42 22 C42 27 36 29 32 27 Z M32 30 C32 24 24 22 22 26 C22 30 27 32 32 30 Z"
            fill={active ? '#fef08a' : '#cbd5e1'}
            stroke={theme.rimStroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="40" r="3" fill={active ? '#fde047' : '#94a3b8'} />
        </g>
      )}

      {emblem === 'star_ribbon' && (
        <path
          d="M32 16 L35.6 23.4 L43.8 24.6 L37.8 30.3 L39.2 38.5 L32 34.6 L24.8 38.5 L26.2 30.3 L20.2 24.6 L28.4 23.4 L32 16 Z"
          fill={active ? '#fef08a' : '#cbd5e1'}
          stroke={theme.rimStroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}

      {emblem === 'crown_shield' && (
        <g>
          <path
            d="M21 36 L23 22 L28.5 27.5 L32 19 L35.5 27.5 L41 22 L43 36 H21 Z"
            fill={active ? '#ffffff' : '#cbd5e1'}
            stroke={theme.rimStroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="23" cy="20" r="2" fill="#fde047" />
          <circle cx="32" cy="17" r="2.4" fill="#fde047" />
          <circle cx="41" cy="20" r="2" fill="#fde047" />
        </g>
      )}

      {emblem === 'golden_bread' && (
        <g>
          <ellipse
            cx="32"
            cy="29"
            rx="11"
            ry="7.5"
            fill={active ? '#fef3c7' : '#cbd5e1'}
            stroke={theme.rimStroke}
            strokeWidth="2"
          />
          <path
            d="M27 26 L29.5 30 M32 25 L34.5 29 M37 26 L39 30"
            stroke={theme.rimStroke}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      )}

      {emblem === 'eco_gear' && (
        <g>
          <circle
            cx="32"
            cy="29"
            r="8.5"
            fill={active ? '#fef08a' : '#cbd5e1'}
            stroke={theme.rimStroke}
            strokeWidth="2"
          />
          <path
            d="M32 17 V20 M32 38 V41 M20 29 H23 M41 29 H44 M23.5 20.5 L25.8 22.8 M38.2 35.2 L40.5 37.5 M40.5 20.5 L38.2 22.8 M25.8 35.2 L23.5 37.5"
            stroke={active ? '#fef08a' : '#cbd5e1'}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="32" cy="29" r="3.8" fill={active ? '#22c55e' : '#64748b'} />
        </g>
      )}

      {emblem === 'delivery_wings' && (
        <g>
          <rect
            x="25"
            y="23"
            width="14"
            height="12"
            rx="2.5"
            fill={active ? '#fef08a' : '#cbd5e1'}
            stroke={theme.rimStroke}
            strokeWidth="2"
          />
          <path
            d="M25 27 H39 M32 23 V35"
            stroke={theme.rimStroke}
            strokeWidth="1.6"
          />
          <path
            d="M24 27 L19 23 M40 27 L45 23"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {emblem === 'factory_tower' && (
        <g>
          <path
            d="M23 37 V26 L29 29 V25 L35 29 V22 H41 V37 H23 Z"
            fill={active ? '#fef08a' : '#cbd5e1'}
            stroke={theme.rimStroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="26" y="31" width="3.5" height="4" rx="0.8" fill={theme.rimStroke} />
          <rect x="32" y="31" width="3.5" height="4" rx="0.8" fill={theme.rimStroke} />
        </g>
      )}

      {emblem === 'book_magnifier' && (
        <g>
          <circle
            cx="30"
            cy="27"
            r="6.5"
            fill={active ? '#e0f2fe' : '#cbd5e1'}
            stroke={theme.rimStroke}
            strokeWidth="2.2"
          />
          <path
            d="M35 32 L41 38"
            stroke={active ? '#fef08a' : '#94a3b8'}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {emblem === 'tunisia_leaf' && (
        <g>
          <path
            d="M38 20 C28 20 22 26 22 34 C22 36 23 37 25 37 C33 37 39 30 39 21 C39 20.4 38.6 20 38 20 Z"
            fill={active ? '#fef08a' : '#cbd5e1'}
            stroke={theme.rimStroke}
            strokeWidth="2"
          />
          <path
            d="M24 35 C28 31 32 27 36 23"
            stroke={theme.rimStroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      )}

      {emblem === 'flame_trophy' && (
        <g>
          <path
            d="M25 21 H39 V27 C39 31 35.8 34 32 34 C28.2 34 25 31 25 27 V21 Z"
            fill={active ? '#fef08a' : '#cbd5e1'}
            stroke={theme.rimStroke}
            strokeWidth="2"
          />
          <path
            d="M32 34 V39 M27 39 H37"
            stroke={active ? '#fef08a' : '#cbd5e1'}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Padlock Overlay if Locked */}
      {!active && (
        <g transform="translate(40, 36)">
          <rect
            x="0"
            y="6"
            width="14"
            height="11"
            rx="3"
            fill="#334155"
            stroke="#0f172a"
            strokeWidth="1.8"
          />
          <path
            d="M3.5 6 V4 C3.5 2 5 0.5 7 0.5 C9 0.5 10.5 2 10.5 4 V6"
            stroke="#0f172a"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="7" cy="11.5" r="1.6" fill="#f8fafc" />
        </g>
      )}

      {/* Check Seal if Claimed */}
      {unlocked && (
        <g transform="translate(40, 36)">
          <circle
            cx="8"
            cy="8"
            r="8"
            fill="#22c55e"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <path
            d="M4.5 8.2 L7 10.8 L11.8 5.5"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
};


