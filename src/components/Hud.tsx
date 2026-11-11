import React, { useState } from 'react';
import { formatTndNumber, useGame } from '../store/gameStore';
import { STRINGS, TabId } from '../i18n/strings';
import {
  BinIcon,
  BoxTabIcon,
  CoinIcon,
  FactoryTabIcon,
  GearIcon,
  LeafIcon,
  LevelBadgeIcon,
  MapTabIcon,
  SoundIcon,
  StarIcon,
  TrophyTabIcon,
} from '../art/icons';
import { sound } from '../audio/sound';

interface TopHudProps {
  onOpenSettings: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({ onOpenSettings }) => {
  const { state, dispatch, nationalGreenPct } = useGame();
  const [muted, setMuted] = useState(sound.isMuted());
  const t = STRINGS[state.lang];

  const xpNeeded = state.level * 100;
  const xpPct = Math.min(100, Math.round((state.xp / xpNeeded) * 100));

  const handleToggleLang = () => {
    sound.playTap();
    dispatch({ type: 'SET_LANG', lang: state.lang === 'fr' ? 'ar' : 'fr' });
  };

  const handleToggleMute = () => {
    const nextMuted = sound.toggleMute();
    setMuted(nextMuted);
  };

  const showStockRibbon =
    state.activeTab === 'atelier' || state.activeTab === 'stock';

  return (
    <header className="shrink-0 z-30 w-full px-2 safe-top pb-1.5 bg-gradient-to-b from-amber-50 via-amber-100/95 to-amber-200/90 border-b-3 border-amber-700/40 shadow-sm">
      {/* Main Single Row: Level, Dinars (TND), Greening %, and Controls */}
      <div className="w-full flex items-center justify-between gap-1">
        {/* Level Badge */}
        <div className="flex items-center gap-1 bg-amber-900/15 rounded-xl pe-1.5 py-0.5 border border-amber-900/20 shrink-0">
          <LevelBadgeIcon level={state.level} size={26} className="shrink-0" />
          <div className="hidden xs:block min-w-0">
            <div className="text-[10px] font-extrabold text-amber-950 leading-tight whitespace-nowrap">
              {t.level} {state.level}
            </div>
            <div className="w-9 h-1.5 bg-amber-950/25 rounded-full overflow-hidden mt-0.5">
              <div
                className="h-full bg-gradient-to-r from-lime-400 to-emerald-500 transition-transform duration-300 origin-left"
                style={{ transform: `scaleX(${xpPct / 100})` }}
              />
            </div>
          </div>
        </div>

        {/* Dinars Counter with comma (virgule) */}
        <div className="relative flex items-center gap-1 bg-amber-900/15 rounded-xl px-2 py-1 border border-amber-900/20 min-w-0 shrink">
          <CoinIcon size={17} className="shrink-0" />
          <span className="text-xs font-black text-amber-950 tabular-nums whitespace-nowrap">
            {formatTndNumber(state.dinars)}{' '}
            <span className="text-[9px] font-bold">{t.tnd}</span>
          </span>
          {state.lastIncomeDelta && (
            <span
              key={state.lastIncomeDelta.id}
              className="pointer-events-none absolute -top-2 right-1 text-[10px] font-black text-emerald-700 bg-emerald-100 px-1 py-0.5 rounded-lg border border-emerald-400 shadow animate-float-up"
            >
              +{formatTndNumber(state.lastIncomeDelta.amount)}
            </span>
          )}
        </div>

        {/* Compact National Greening Pill */}
        <div className="flex items-center gap-1 bg-emerald-950/90 text-white px-2 py-1 rounded-xl border border-emerald-700 shrink-0">
          <LeafIcon size={14} className="shrink-0" />
          <span className="text-[11px] font-black text-lime-300 tabular-nums">
            {nationalGreenPct}%
          </span>
        </div>

        {/* Top-Right Controls: Mute, Settings & FR/AR Toggle */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label="Audio"
            className="btn-game w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl bg-white/90 border-b-2 border-amber-900/30 shadow-xs shrink-0"
          >
            <SoundIcon muted={muted} size={17} />
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              onOpenSettings();
            }}
            aria-label={t.settings.title}
            title="Paramètres & QR Code"
            className="btn-game w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl bg-white/90 border-b-2 border-amber-900/30 shadow-xs shrink-0"
          >
            <GearIcon size={17} />
          </button>
          <button
            type="button"
            onClick={handleToggleLang}
            aria-label="Changer la langue FR / AR"
            className="btn-game min-w-[36px] h-8 sm:h-9 px-2 flex items-center justify-center rounded-xl bg-gradient-to-b from-emerald-500 to-emerald-700 text-white font-black text-xs border-2 border-b-3 border-emerald-950 shadow-sm shrink-0"
          >
            {state.lang === 'fr' ? 'AR' : 'FR'}
          </button>
        </div>
      </div>

      {/* Row 2 (Only shown on Éco-Île & Stock tabs where materials are crafted/viewed) */}
      {showStockRibbon && (
        <div className="mt-1 pt-1 border-t border-amber-800/15 flex items-center justify-center gap-1.5 overflow-x-auto no-scrollbar">
          {(
            [
              { bin: 'PLASTIQUE', bg: 'bg-red-100 border-red-300 text-red-950' },
              { bin: 'PAPIER', bg: 'bg-blue-100 border-blue-300 text-blue-950' },
              { bin: 'VERRE', bg: 'bg-emerald-100 border-emerald-300 text-emerald-950' },
              { bin: 'ORGANIQUE', bg: 'bg-amber-100 border-amber-300 text-amber-950' },
            ] as const
          ).map(({ bin, bg }) => (
            <div
              key={bin}
              title={t.binsShort[bin]}
              className={`flex items-center gap-1 px-2 py-0.5 rounded-lg border text-xs font-extrabold tabular-nums ${bg}`}
            >
              <BinIcon bin={bin} size={14} />
              <span>{state.stock[bin]}</span>
            </div>
          ))}
        </div>
      )}
    </header>
  );
};

export const BottomTabBar: React.FC = () => {
  const { state, dispatch } = useGame();
  const t = STRINGS[state.lang];

  const tabs: Array<{
    id: TabId;
    label: string;
    gradient: string;
    border: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'carte',
      label: t.tabs.carte,
      gradient: 'from-amber-400 to-orange-500',
      border: 'border-amber-800',
      icon: <MapTabIcon size={24} />,
    },
    {
      id: 'atelier',
      label: t.tabs.atelier,
      gradient: 'from-lime-400 to-emerald-600',
      border: 'border-emerald-900',
      icon: <FactoryTabIcon size={24} />,
    },
    {
      id: 'stock',
      label: t.tabs.stock,
      gradient: 'from-sky-400 to-blue-600',
      border: 'border-blue-900',
      icon: <BoxTabIcon size={24} />,
    },
    {
      id: 'defi',
      label: t.tabs.defi,
      gradient: 'from-fuchsia-400 to-purple-600',
      border: 'border-purple-900',
      icon: <TrophyTabIcon size={24} />,
    },
  ];

  return (
    <nav className="shrink-0 z-30 px-2.5 pt-1.5 safe-bottom bg-gradient-to-t from-amber-200 via-amber-100 to-amber-50/95 border-t-4 border-amber-700/40">
      <div className="grid grid-cols-4 gap-2">
        {tabs.map((tab) => {
          const isActive = state.activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                sound.playTap();
                dispatch({ type: 'SET_TAB', tab: tab.id });
              }}
              className={`btn-game min-h-[54px] rounded-2xl border-b-4 ${tab.border} bg-gradient-to-b ${tab.gradient} px-1.5 py-1 flex flex-col items-center justify-center shadow-md ${
                isActive
                  ? 'ring-2 ring-white -translate-y-0.5 brightness-105'
                  : 'opacity-85 hover:opacity-100'
              }`}
            >
              <div className="drop-shadow-xs">{tab.icon}</div>
              <span className="text-xs font-black text-white drop-shadow-xs whitespace-nowrap leading-tight mt-0.5">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
