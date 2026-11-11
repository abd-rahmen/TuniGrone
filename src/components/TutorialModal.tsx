import React, { useState } from 'react';
import { useGame } from '../store/gameStore';
import { STRINGS } from '../i18n/strings';
import { ZitounaMascot } from '../art/zitouna';
import { BinIcon } from '../art/icons';
import { sound } from '../audio/sound';

export const TutorialModal: React.FC = () => {
  const { state, dispatch } = useGame();
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const t = STRINGS[state.lang].tutorial;
  const tb = STRINGS[state.lang].binsShort;

  if (state.tutorialCompleted) return null;

  const steps = [
    {
      title: t.step1Title,
      body: t.step1Body,
      mood: 'happy' as const,
    },
    {
      title: t.step2Title,
      body: t.step2Body,
      mood: 'thinking' as const,
    },
    {
      title: t.step3Title,
      body: t.step3Body,
      mood: 'celebrating' as const,
    },
  ];

  const current = steps[step];

  const handleNext = () => {
    sound.playTap();
    if (step < 2) {
      setStep((s) => (s + 1) as 0 | 1 | 2);
    } else {
      sound.playFanfare();
      dispatch({ type: 'COMPLETE_TUTORIAL' });
    }
  };

  const handleDemo = () => {
    sound.playFanfare();
    dispatch({ type: 'SEED_DEMO_MODE' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
      <div className="w-full max-w-[380px] rounded-3xl bg-gradient-to-b from-amber-50 to-amber-100 border-4 border-b-8 border-emerald-700 p-5 shadow-2xl text-center">
        {/* Top language switch inside tutorial */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex gap-1.5">
            {[0, 1, 2].map((idx) => (
              <span
                key={idx}
                className={`h-2.5 rounded-full transition-all ${
                  idx === step ? 'w-7 bg-emerald-600' : 'w-2.5 bg-amber-300'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              dispatch({
                type: 'SET_LANG',
                lang: state.lang === 'fr' ? 'ar' : 'fr',
              });
            }}
            className="btn-game px-2.5 py-1 rounded-xl bg-emerald-700 text-white text-xs font-black"
          >
            {state.lang === 'fr' ? 'العربية' : 'Français'}
          </button>
        </div>

        <div className="flex justify-center my-2">
          <ZitounaMascot mood={current.mood} size={108} className="animate-float" />
        </div>

        <h2 className="text-xl font-black text-emerald-950 mb-2">
          {current.title}
        </h2>
        <p className="text-sm font-semibold text-amber-950 leading-relaxed mb-4">
          {current.body}
        </p>

        {step === 1 && (
          <div className="grid grid-cols-5 gap-1.5 mb-4 bg-white/80 p-2 rounded-2xl border border-amber-300">
            {(
              [
                { bin: 'PAPIER', color: 'bg-blue-600' },
                { bin: 'PLASTIQUE', color: 'bg-red-600' },
                { bin: 'VERRE', color: 'bg-emerald-600' },
                { bin: 'ORGANIQUE', color: 'bg-amber-800' },
                { bin: 'SAUVER', color: 'bg-amber-500' },
              ] as const
            ).map(({ bin, color }) => (
              <div
                key={bin}
                className={`${color} text-white rounded-xl py-1.5 px-1 flex flex-col items-center justify-center`}
              >
                <BinIcon bin={bin} size={20} />
                <span className="text-[10px] font-black mt-0.5 truncate w-full">
                  {tb[bin]}
                </span>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={handleNext}
          className="btn-game w-full min-h-[48px] rounded-2xl bg-gradient-to-b from-lime-400 to-emerald-600 border-b-4 border-emerald-900 text-white font-black text-base shadow-lg mb-2.5"
        >
          {step < 2 ? t.next : t.start}
        </button>

        <button
          type="button"
          onClick={handleDemo}
          className="btn-game w-full min-h-[42px] rounded-xl bg-amber-200/90 hover:bg-amber-300 border-b-2 border-amber-600 text-amber-950 font-extrabold text-xs"
        >
          {t.skipDemo}
        </button>
      </div>
    </div>
  );
};
