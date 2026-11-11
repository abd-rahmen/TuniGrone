import React, { useState } from 'react';
import { useGame } from '../store/gameStore';
import { STRINGS } from '../i18n/strings';
import { ZitounaMascot } from '../art/zitouna';
import { sound } from '../audio/sound';

export const ZitounaWidget: React.FC = () => {
  const { state } = useGame();
  const [tipIndex, setTipIndex] = useState(0);
  const [bubbleOpen, setBubbleOpen] = useState(true);

  const tips = STRINGS[state.lang].zitounaTips[state.activeTab];
  const currentTip = tips[tipIndex % tips.length];

  const handleTapMascot = () => {
    sound.playTap();
    if (!bubbleOpen) {
      setBubbleOpen(true);
    } else {
      setTipIndex((prev) => (prev + 1) % tips.length);
    }
  };

  return (
    <div className="pointer-events-none absolute bottom-2 inset-x-2.5 z-20 flex items-end justify-end gap-1.5">
      {bubbleOpen && (
        <div
          onClick={handleTapMascot}
          className="pointer-events-auto cursor-pointer flex-1 max-w-[285px] bg-amber-50/95 border-2 border-b-4 border-emerald-800 rounded-2xl p-2.5 shadow-lg transition-transform duration-200"
        >
          <div className="flex items-center justify-between gap-2 mb-0.5">
            <span className="inline-block bg-amber-400 text-amber-950 text-[11px] font-black px-2 py-0.5 rounded-md border border-amber-700">
              Zitouna · {(tipIndex % tips.length) + 1}/{tips.length}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                sound.playTap();
                setBubbleOpen(false);
              }}
              className="min-w-[28px] min-h-[28px] flex items-center justify-center text-slate-600 hover:text-slate-900"
              aria-label="Close tip"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <p className="text-sm font-bold text-emerald-950 leading-snug">
            {currentTip}
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={handleTapMascot}
        aria-label="Zitouna Conseil"
        className="pointer-events-auto btn-game shrink-0 flex flex-col items-center group"
      >
        <div className="animate-float">
          <ZitounaMascot mood="happy" size={68} />
        </div>
        <span className="-mt-2 bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full border-b-2 border-emerald-900 shadow">
          Zitouna
        </span>
      </button>
    </div>
  );
};
