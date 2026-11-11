/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { GameProvider, useGame } from './store/gameStore';
import { TopHud, BottomTabBar } from './components/Hud';
import { ZitounaWidget } from './components/ZitounaWidget';
import { TutorialModal } from './components/TutorialModal';
import { SettingsCreditsModal } from './components/SettingsCreditsModal';
import { CarteScreen } from './screens/CarteScreen';
import { AtelierScreen } from './screens/AtelierScreen';
import { StockScreen } from './screens/StockScreen';
import { DefiScreen } from './screens/DefiScreen';
import { ArcadeScreen } from './screens/ArcadeScreen';
import { sound } from './audio/sound';
import { haptics } from './audio/haptics';

const LaunchSplashScreen: React.FC<{
  lang: 'fr' | 'ar';
  onFinish: () => void;
}> = ({ lang, onFinish }) => {
  const [progress, setProgress] = useState(0);
  const isLoaded = progress >= 100;

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(stepTimer);
          return 100;
        }
        const increment = prev < 40 ? 12 : prev < 80 ? 14 : 10;
        return Math.min(100, prev + increment);
      });
    }, 160);

    return () => {
      clearInterval(stepTimer);
    };
  }, []);

  const getLoadingStageText = () => {
    if (progress < 35) {
      return lang === 'fr'
        ? 'Initialisation de la carte de Tunisie...'
        : 'جاري تحميل خريطة تونس...';
    }
    if (progress < 70) {
      return lang === 'fr'
        ? 'Activation des 9 Éco-Usines & Recettes...'
        : 'تجهيز المصانع الإيكولوجية...';
    }
    if (progress < 100) {
      return lang === 'fr'
        ? 'Préparation du tapis de tri & défis...'
        : 'تحضير حزام الفرز والتحديات...';
    }
    return lang === 'fr'
      ? 'Chargement terminé · 100%'
      : 'إكتمل التحميل · 100%';
  };

  const handleStartTap = () => {
    if (!isLoaded) return;
    sound.initOnGesture();
    sound.playFanfare();
    try {
      const orient = (window.screen as unknown as {
        orientation?: { lock?: (mode: string) => Promise<void> };
      })?.orientation;
      if (orient && typeof orient.lock === 'function') {
        orient.lock('portrait').catch(() => {});
      }
    } catch {
      // Orientation lock is optional on browsers that don't support it
    }
    onFinish();
  };

  return (
    <div
      onClick={handleStartTap}
      role={isLoaded ? 'button' : undefined}
      tabIndex={isLoaded ? 0 : -1}
      onKeyDown={(e) => {
        if (isLoaded && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleStartTap();
        }
      }}
      className={`absolute inset-0 z-50 flex flex-col items-center justify-between px-6 safe-top safe-bottom py-8 bg-gradient-to-b from-[#042f2e] via-[#064e3b] to-[#022c22] text-white select-none overflow-hidden ${
        isLoaded ? 'cursor-pointer' : 'cursor-wait'
      }`}
    >
      {/* Glowing radial aura behind the game icon */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-80 h-80 rounded-full bg-emerald-400/25 blur-3xl animate-pulse" />
        <div className="absolute w-64 h-64 rounded-full bg-lime-300/20 blur-2xl" />
      </div>

      {/* Top Hackathon / Team Crest */}
      <div className="relative z-10 flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-emerald-950/80 border-2 border-emerald-400/40 shadow-lg">
        <span className="w-2.5 h-2.5 rounded-full bg-lime-400 animate-ping" />
        <span className="text-xs font-black tracking-wider uppercase text-lime-200">
          Vaga Team · ISET Béja & ISLAIB Béja
        </span>
      </div>

      {/* Center Hero: Official TuniGrön 3D App Icon */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto">
        <div
          className={`relative p-2.5 rounded-[40px] bg-gradient-to-b from-amber-300 via-emerald-400 to-teal-700 shadow-[0_22px_55px_rgba(16,185,129,0.55)] border-4 border-b-8 border-emerald-950 animate-float transition-transform duration-300 ${
            isLoaded ? 'scale-105' : 'scale-100'
          }`}
        >
          <img
            src="/assets/aistudio/01_TuniGron_App_Icon_1x1_HD_55ddb068.png"
            alt="TuniGrön App Icon"
            referrerPolicy="no-referrer"
            className="w-48 h-48 sm:w-52 sm:h-52 rounded-[30px] object-cover shadow-inner"
          />
          {/* Glossy corner star badge */}
          <div className="absolute -top-3 -right-3 w-12 h-12 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 border-2 border-b-4 border-amber-900 flex items-center justify-center shadow-lg rotate-12">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L14.9 8.2L21.7 9.1L16.7 13.8L17.9 20.6L12 17.3L6.1 20.6L7.3 13.8L2.3 9.1L9.1 8.2L12 2Z"
                fill="#fef08a"
                stroke="#78350f"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* Ready checkmark badge when loading finishes */}
          {isLoaded && (
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-xl bg-lime-400 border-2 border-emerald-950 text-emerald-950 font-black text-[11px] uppercase tracking-wider shadow-lg whitespace-nowrap animate-tier-celebration">
              {lang === 'fr' ? 'Prêt à jouer !' : 'جاهز للعب !'}
            </div>
          )}
        </div>

        <h1 className="mt-7 text-3xl font-black tracking-tight text-white drop-shadow-[0_4px_0_rgba(2,44,34,0.9)]">
          TuniGrön
        </h1>
        <p className="mt-1 text-base font-extrabold text-lime-300">
          {lang === 'fr'
            ? 'Sauve la Décharge · Verdis la Tunisie !'
            : 'أنقذ المصبّ · خضّر خريطة تونس !'}
        </p>
      </div>

      {/* Bottom Loading Bar & "Taper pour commencer" Prompt */}
      <div className="relative z-10 w-full max-w-[330px] flex flex-col items-center gap-3 min-h-[108px] justify-end">
        {/* Progress header + percentage */}
        <div className="w-full flex items-center justify-between text-xs font-black px-1">
          <span className="text-emerald-200 truncate">
            {getLoadingStageText()}
          </span>
          <span className="text-amber-300 tabular-nums ml-2">{progress}%</span>
        </div>

        {/* Loading Bar */}
        <div className="relative w-full h-5 rounded-full bg-emerald-950 border-2 border-emerald-400/70 p-0.5 overflow-hidden shadow-inner">
          <div
            className="relative h-full rounded-full bg-gradient-to-r from-lime-400 via-emerald-400 to-amber-300 transition-all duration-150 overflow-hidden"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-tier-shimmer" />
          </div>
        </div>

        {/* Once loading reaches 100%, reveal "Taper pour commencer" */}
        {isLoaded ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleStartTap();
            }}
            className="btn-game mt-1 w-full min-h-[54px] rounded-2xl bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 border-2 border-b-4 border-amber-900 text-amber-950 font-black text-lg tracking-wide uppercase shadow-[0_10px_28px_rgba(245,158,11,0.5)] flex items-center justify-center gap-2.5 animate-tier-celebration"
          >
            {/* Touch / Tap SVG Icon */}
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              className="animate-bounce"
            >
              <path
                d="M12 3a4 4 0 0 1 4 4v4.5l1.8.9a2 2 0 0 1 1.1 2.1l-.8 5.2A2 2 0 0 1 16.1 21H9.5a2 2 0 0 1-1.7-.9L5 15.8a1.5 1.5 0 0 1 2.1-2l1.9 1.2V7a3 3 0 0 1 3-3Z"
                fill="#78350f"
              />
              <circle
                cx="12"
                cy="6"
                r="5"
                stroke="#78350f"
                strokeWidth="1.8"
                strokeDasharray="2 2"
              />
            </svg>
            <span className="animate-pulse">
              {lang === 'fr' ? 'Taper pour commencer' : 'إضغط للبدء · Taper pour commencer'}
            </span>
          </button>
        ) : (
          <div className="min-h-[54px] flex items-center justify-center text-xs font-extrabold text-emerald-300/80 tracking-wide uppercase">
            {lang === 'fr' ? 'Chargement en cours...' : 'جاري التحميل...'}
          </div>
        )}
      </div>
    </div>
  );
};

const GameShell: React.FC = () => {
  const { state } = useGame();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  // Resume Web Audio synthesizer on first user gesture & trigger tactile haptics on button presses
  useEffect(() => {
    const unlockAudio = () => {
      sound.initOnGesture();
    };
    const onGlobalPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest('button, [role="button"]') as
        | HTMLButtonElement
        | null;
      if (btn && !btn.disabled) {
        haptics.tap();
      }
    };
    window.addEventListener('pointerdown', unlockAudio, { once: true });
    window.addEventListener('keydown', unlockAudio, { once: true });
    window.addEventListener('pointerdown', onGlobalPointerDown, {
      passive: true,
    });
    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      window.removeEventListener('pointerdown', onGlobalPointerDown);
    };
  }, []);

  const isPlayingArcade = Boolean(state.activeGame);

  return (
    <div
      dir={state.lang === 'ar' ? 'rtl' : 'ltr'}
      className="w-full h-dvh bg-slate-950 flex items-center justify-center overflow-hidden"
    >
      {/* Strict Portrait 9:16 Mobile Container (full-width on phones, max-width 430px on larger screens, height 100dvh) */}
      <main className="relative w-full max-w-full sm:max-w-[430px] h-dvh flex flex-col justify-between overflow-hidden bg-amber-50 sm:border-x-2 sm:border-emerald-900/60 shadow-[0_0_60px_rgba(16,185,129,0.22)]">
        {/* Game Icon Launch Splash Screen on Startup */}
        {showSplash && (
          <LaunchSplashScreen
            lang={state.lang}
            onFinish={() => setShowSplash(false)}
          />
        )}

        {isPlayingArcade ? (
          /* Hide global HUD on the full-screen conveyor belt arcade game */
          <ArcadeScreen />
        ) : (
          <>
            <TopHud onOpenSettings={() => setSettingsOpen(true)} />

            <div className="relative flex-1 flex flex-col overflow-hidden">
              {state.activeTab === 'carte' && <CarteScreen />}
              {state.activeTab === 'atelier' && <AtelierScreen />}
              {state.activeTab === 'stock' && <StockScreen />}
              {state.activeTab === 'defi' && <DefiScreen />}

              {/* Contextual Zitouna Tip Widget in bottom corner of hub screens */}
              <ZitounaWidget />
            </div>

            <BottomTabBar />
          </>
        )}

        {/* 3-Step Onboarding Tutorial Modal */}
        <TutorialModal />

        {/* Settings, Demo Mode, Reset & Credits Modal */}
        <SettingsCreditsModal
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
        />
      </main>
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <GameShell />
    </GameProvider>
  );
}
