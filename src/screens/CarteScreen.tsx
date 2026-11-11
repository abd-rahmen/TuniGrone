import React, { useEffect, useRef, useState } from 'react';
import {
  interpolateGreenColor,
  REGION_ANCHORS,
  REGION_LEVELS,
  REGION_PATHS,
  RegionId,
} from '../data/items';
import { useGame } from '../store/gameStore';
import { STRINGS } from '../i18n/strings';
import {
  CoinIcon,
  FlameIcon,
  LeafIcon,
  LockIcon,
  PlayIcon,
  StarIcon,
} from '../art/icons';
import { sound } from '../audio/sound';

export const CarteScreen: React.FC = () => {
  const { state, dispatch } = useGame();
  const [selectedRegion, setSelectedRegion] = useState<RegionId | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [sparklingRegions, setSparklingRegions] = useState<
    Record<RegionId, boolean>
  >({
    nord: false,
    centre: false,
    sud: false,
  });

  const [showLoopGuide, setShowLoopGuide] = useState<boolean>(
    () => (state.totalSortedCount || 0) === 0
  );
  const prevRegionsRef = useRef(state.regions);
  const t = STRINGS[state.lang];
  const builtMega = state.megaProjects || [];

  // Trigger celebratory sparkle whenever a region's % grows
  useEffect(() => {
    const prev = prevRegionsRef.current;
    const grown: Partial<Record<RegionId, boolean>> = {};
    let hasGrowth = false;
    (['nord', 'centre', 'sud'] as RegionId[]).forEach((r) => {
      if (state.regions[r] > prev[r]) {
        grown[r] = true;
        hasGrowth = true;
      }
    });
    prevRegionsRef.current = state.regions;

    if (hasGrowth) {
      setSparklingRegions((s) => ({ ...s, ...grown }));
      const timer = setTimeout(() => {
        setSparklingRegions({ nord: false, centre: false, sud: false });
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [state.regions]);

  const handleSelectRegion = (r: RegionId) => {
    sound.playTap();
    setSelectedRegion(r);
    const unlocked = state.regionUnlockedLevel[r] || 1;
    setSelectedLevel(unlocked);
  };

  const handleLaunchMission = (r: RegionId, lvl: number) => {
    sound.playFanfare();
    dispatch({
      type: 'START_GAME',
      mode: 'mission',
      region: r,
      regionLevel: lvl,
    });
  };

  const nordPct = state.regions.nord;
  const centrePct = state.regions.centre;
  const sudPct = state.regions.sud;

  const getRegionTotalStars = (r: RegionId) => {
    const map = state.regionLevelStars[r] || {};
    return [1, 2, 3, 4, 5].reduce((acc, l) => acc + (map[l] || 0), 0);
  };

  const getRegionStatusText = (pct: number) => {
    if (state.lang === 'ar') {
      if (pct >= 80) return 'تمّ التخضير بالكامل !';
      if (pct >= 20) return `في طور الإحياء · ${Math.round(pct)}%`;
      return `للإحياء · ${Math.round(pct)}%`;
    }
    if (pct >= 80) return 'Entièrement restauré';
    if (pct >= 20) return `En restauration · ${Math.round(pct)}%`;
    return `À restaurer · ${Math.round(pct)}%`;
  };

  const activeLevelCfg =
    selectedRegion !== null
      ? REGION_LEVELS[selectedRegion].find((l) => l.level === selectedLevel) ||
        REGION_LEVELS[selectedRegion][0]
      : null;

  const isSelectedLevelUnlocked =
    selectedRegion !== null &&
    selectedLevel <= (state.regionUnlockedLevel[selectedRegion] || 1);

  // Coordinates for the 5 competitive city nodes per region on the 406x838 map
  const CITY_NODES: Record<
    RegionId,
    Array<{ level: number; x: number; y: number; nameFr: string; nameAr: string }>
  > = {
    nord: [
      { level: 1, x: 145, y: 92, nameFr: 'Béja', nameAr: 'باجة' },
      { level: 2, x: 185, y: 42, nameFr: 'Bizerte', nameAr: 'بنزرت' },
      { level: 3, x: 222, y: 84, nameFr: 'Tunis', nameAr: 'تونس' },
      { level: 4, x: 266, y: 96, nameFr: 'Nabeul', nameAr: 'نابل' },
      { level: 5, x: 108, y: 76, nameFr: 'Tabarka', nameAr: 'طبرقة' },
    ],
    centre: [
      { level: 1, x: 196, y: 210, nameFr: 'Kairouan', nameAr: 'القيروان' },
      { level: 2, x: 252, y: 198, nameFr: 'Sousse', nameAr: 'سوسة' },
      { level: 3, x: 274, y: 228, nameFr: 'Monastir', nameAr: 'المنستير' },
      { level: 4, x: 252, y: 318, nameFr: 'Sfax', nameAr: 'صفاقس' },
      { level: 5, x: 118, y: 268, nameFr: 'Kasserine', nameAr: 'القصرين' },
    ],
    sud: [
      { level: 1, x: 205, y: 418, nameFr: 'Gabès', nameAr: 'قابس' },
      { level: 2, x: 132, y: 368, nameFr: 'Gafsa', nameAr: 'قفصة' },
      { level: 3, x: 82, y: 424, nameFr: 'Tozeur', nameAr: 'توزر' },
      { level: 4, x: 282, y: 432, nameFr: 'Djerba', nameAr: 'جربة' },
      { level: 5, x: 215, y: 585, nameFr: 'Tataouine', nameAr: 'تطاوين' },
    ],
  };

  return (
    <div className="relative flex-1 w-full h-full overflow-hidden bg-gradient-to-b from-[#6ec3f4] via-[#a2dcf7] to-[#d8f3dc] flex flex-col items-center justify-center">
      {/* Atmospheric Sea, Fluffy Clouds & Western Atlas Silhouette */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full"
        viewBox="0 0 430 780"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="medSeaGrad" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="38%" stopColor="#38bdf8" />
            <stop offset="75%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
          <radialGradient id="coastalLagoon" cx="55%" cy="42%" r="48%">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#22d3ee" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="430" height="780" fill="url(#medSeaGrad)" />
        <ellipse cx="235" cy="360" rx="195" ry="340" fill="url(#coastalLagoon)" />

        {/* Neighboring Western Landmass & Sahara Horizon */}
        <g>
          <path
            d="M0,105 L82,125 L92,215 L90,305 L82,340 L22,420 L38,490 L92,580 L162,630 L210,780 L0,780 Z"
            fill="#d6d3d1"
            opacity="0.55"
          />
          <path
            d="M0,450 L45,495 L98,582 L168,635 L215,780 L0,780 Z"
            fill="#e7cba9"
            opacity="0.45"
          />
        </g>

        {/* Soft 3D Clouds */}
        <g opacity="0.88">
          <ellipse cx="48" cy="88" rx="52" ry="18" fill="#ffffff" />
          <ellipse cx="28" cy="76" rx="34" ry="14" fill="#f0f9ff" />
          <ellipse cx="385" cy="112" rx="56" ry="19" fill="#ffffff" />
          <ellipse cx="402" cy="98" rx="36" ry="15" fill="#f0f9ff" />
          <ellipse cx="395" cy="290" rx="48" ry="16" fill="#ffffff" opacity="0.75" />
          <ellipse cx="38" cy="540" rx="55" ry="19" fill="#f8fafc" opacity="0.75" />
        </g>

        {/* Sea Shimmer Waves */}
        <g
          stroke="#e0f2fe"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.5"
          fill="none"
        >
          <path d="M295 72 Q315 65 335 72 T375 72" />
          <path d="M325 195 Q348 187 370 195 T412 195" />
          <path d="M330 355 Q352 347 375 355 T418 355" />
          <path d="M335 495 Q358 487 380 495 T420 495" />
        </g>
      </svg>

      {/* Top-Left ? Loop Guide Toggle + Top-Right Projets TND Shortcut (keeps bottom clear for Zitouna & speech bubble) */}
      <button
        type="button"
        onClick={() => {
          sound.playTap();
          setShowLoopGuide((v) => !v);
        }}
        className="btn-game absolute top-2 left-2.5 z-30 min-h-[34px] px-2.5 py-1 rounded-2xl bg-white/95 border-2 border-b-4 border-emerald-700 text-emerald-950 font-black text-xs flex items-center gap-1 shadow-md"
      >
        <span className="w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] flex items-center justify-center font-black">
          ?
        </span>
        <span>{state.lang === 'fr' ? 'Guide 1-2-3' : 'دليل اللعب'}</span>
      </button>

      <button
        type="button"
        onClick={() => {
          sound.playTap();
          dispatch({ type: 'SET_TAB', tab: 'stock' });
        }}
        className="btn-game absolute top-2 right-2.5 z-30 min-h-[34px] px-2.5 py-1 rounded-2xl bg-gradient-to-b from-amber-300 to-orange-500 border-2 border-b-4 border-amber-900 text-amber-950 font-black text-xs flex items-center gap-1.5 shadow-lg"
      >
        <CoinIcon size={15} />
        <span>
          {state.lang === 'fr'
            ? `Projets TND (${builtMega.length}/3)`
            : `مشاريع (${builtMega.length}/3)`}
        </span>
      </button>

      {/* Dismissible 3-Step Zitouna Onboarding Loop Banner */}
      {showLoopGuide && (
        <div className="absolute top-12 inset-x-3 z-30 rounded-2xl bg-amber-50/95 border-2 border-b-4 border-emerald-700 p-2.5 shadow-xl text-slate-900 flex items-center justify-between gap-2">
          <div className="text-[11px] font-black leading-snug space-y-0.5">
            <div className="text-emerald-800 uppercase text-[10px]">
              {state.lang === 'fr'
                ? 'Comment jouer à TuniGrön :'
                : 'كيف تلعب تونيقرون :'}
            </div>
            <div>
              {state.lang === 'fr'
                ? '1. Touche une région (Nord) pour trier les déchets'
                : '1. المس منطقة (الشمال) لفرز النفايات'}
            </div>
            <div>
              {state.lang === 'fr'
                ? '2. Fabrique et livre dans Éco-Île pour gagner des TND'
                : '2. صنّع وسلّم في الجزيرة البيئية لربح الدينارات'}
            </div>
            <div>
              {state.lang === 'fr'
                ? '3. Finance les Grands Projets TND dans Stock !'
                : '3. موّل المشاريع الكبرى بالدينار !'}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              setShowLoopGuide(false);
            }}
            className="btn-game shrink-0 px-2.5 py-1.5 rounded-xl bg-emerald-600 text-white font-black text-xs"
          >
            OK
          </button>
        </div>
      )}

      {/* Interactive 3D Map of Tunisia (Exact REGION_PATHS, viewBox "0 0 406 838") */}
      <div className="relative z-10 w-full h-full flex items-center justify-center p-1.5 pb-14">
        <svg
          viewBox="0 0 406 838"
          className="w-full h-full max-h-full select-none"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Dynamic Gradients for Nord, Centre, Sud */}
            <linearGradient id="nordSurfaceGrad" x1="0" y1="0" x2="0.3" y2="1">
              <stop
                offset="0%"
                stopColor={
                  nordPct >= 20 ? '#a3e635' : interpolateGreenColor(nordPct)
                }
              />
              <stop offset="55%" stopColor={interpolateGreenColor(nordPct)} />
              <stop
                offset="100%"
                stopColor={
                  nordPct >= 20 ? '#15803d' : interpolateGreenColor(nordPct)
                }
              />
            </linearGradient>

            <linearGradient id="centreSurfaceGrad" x1="0" y1="0" x2="0.4" y2="1">
              <stop
                offset="0%"
                stopColor={
                  centrePct >= 20 ? '#84cc16' : interpolateGreenColor(centrePct)
                }
              />
              <stop offset="55%" stopColor={interpolateGreenColor(centrePct)} />
              <stop
                offset="100%"
                stopColor={
                  centrePct >= 20 ? '#166534' : interpolateGreenColor(centrePct)
                }
              />
            </linearGradient>

            <linearGradient id="sudSurfaceGrad" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop
                offset="0%"
                stopColor={
                  sudPct >= 25
                    ? interpolateGreenColor(sudPct)
                    : '#a8a29e'
                }
              />
              <stop offset="50%" stopColor={interpolateGreenColor(sudPct)} />
              <stop
                offset="100%"
                stopColor={
                  sudPct >= 40
                    ? '#15803d'
                    : '#78716c'
                }
              />
            </linearGradient>

            {/* 3D Cliff Extrusion Gradient */}
            <linearGradient id="mapCliffGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#92400e" />
              <stop offset="50%" stopColor="#5c2c12" />
              <stop offset="100%" stopColor="#291509" />
            </linearGradient>

            {/* 3D Tree Canopy Gradients */}
            <radialGradient id="mapTreeLight" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#ecfccb" />
              <stop offset="50%" stopColor="#84cc16" />
              <stop offset="100%" stopColor="#365314" />
            </radialGradient>
            <radialGradient id="mapTreeDark" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="50%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#14532d" />
            </radialGradient>
          </defs>

          {/* 1. Outer Coastal Turquoise Reef Glow */}
          <g transform="translate(0, 4)" opacity="0.55">
            {(['nord', 'centre', 'sud'] as RegionId[]).map((r) => (
              <path
                key={`reef-${r}`}
                d={REGION_PATHS[r]}
                fillRule="evenodd"
                fill="none"
                stroke="#67e8f9"
                strokeWidth="18"
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* 2. Deep 3D Rock Cliff Base (Lower Extrusion Layer) */}
          <g transform="translate(3, 15)">
            {(['nord', 'centre', 'sud'] as RegionId[]).map((r) => (
              <path
                key={`cliff-deep-${r}`}
                d={REGION_PATHS[r]}
                fillRule="evenodd"
                fill="url(#mapCliffGrad)"
                stroke="#271206"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* 3. Mid-Tone Terracotta Cliff Bevel Layer */}
          <g transform="translate(1.5, 8)">
            {(['nord', 'centre', 'sud'] as RegionId[]).map((r) => (
              <path
                key={`cliff-mid-${r}`}
                d={REGION_PATHS[r]}
                fillRule="evenodd"
                fill={state.regions[r] >= 25 ? '#3f6212' : '#78350f'}
              />
            ))}
          </g>

          {/* 4. Interactive Region Polygons */}
          {(['nord', 'centre', 'sud'] as RegionId[]).map((r) => {
            const isSelected = selectedRegion === r;
            const gradId =
              r === 'nord'
                ? 'url(#nordSurfaceGrad)'
                : r === 'centre'
                ? 'url(#centreSurfaceGrad)'
                : 'url(#sudSurfaceGrad)';

            return (
              <g
                key={r}
                onClick={() => handleSelectRegion(r)}
                className="cursor-pointer group"
              >
                <path
                  d={REGION_PATHS[r]}
                  fillRule="evenodd"
                  fill={gradId}
                  stroke={isSelected ? '#fde047' : '#ecfccb'}
                  strokeWidth={isSelected ? 5.5 : 2.8}
                  strokeLinejoin="round"
                />
              </g>
            );
          })}

          {/* 5. 3D Sculptural Landmarks, Forests, Wind Turbines & Oasis Biomes */}
          <g className="pointer-events-none">
              {/* --- NORD LANDMARKS & FORESTS --- */}
              {/* Iconic Clock Tower (Tunis / Béja Heritage) */}
              <g transform="translate(124, 24)">
                <g
                  className="animate-map-pop"
                  style={{ animationDelay: '320ms' }}
                >
                  <ellipse cx="14" cy="54" rx="14" ry="5" fill="#052e16" opacity="0.35" />
                  <rect
                    x="6"
                    y="14"
                    width="16"
                    height="40"
                    rx="2"
                    fill="#d6b288"
                    stroke="#5c2c12"
                    strokeWidth="2"
                  />
                  <polygon
                    points="4,14 14,2 24,14"
                    fill="#b45309"
                    stroke="#5c2c12"
                    strokeWidth="2"
                  />
                  <circle
                    cx="14"
                    cy="24"
                    r="4.5"
                    fill="#fef08a"
                    stroke="#78350f"
                    strokeWidth="1.5"
                  />
                  <line x1="14" y1="24" x2="14" y2="21.5" stroke="#78350f" strokeWidth="1.2" />
                  <line x1="14" y1="24" x2="16" y2="24" stroke="#78350f" strokeWidth="1.2" />
                  <rect x="11" y="38" width="6" height="14" rx="3" fill="#78350f" />
                </g>
              </g>

              {/* Lush Northern Forests & Cypress Trees */}
              <g
                className="animate-map-pop"
                style={{ animationDelay: '360ms' }}
              >
                <circle cx="195" cy="36" r="11" fill="url(#mapTreeDark)" />
                <circle cx="212" cy="40" r="9.5" fill="url(#mapTreeLight)" />
                <circle cx="102" cy="112" r="11.5" fill="url(#mapTreeDark)" />
                <circle cx="116" cy="122" r="9.5" fill="url(#mapTreeLight)" />
                {/* Cap Bon Cypress Trees */}
                <polygon points="274,78 281,52 288,78" fill="#15803d" />
                <polygon points="288,86 294,62 300,86" fill="#166534" />
                {nordPct >= 20 && (
                  <>
                    <circle cx="164" cy="72" r="11" fill="url(#mapTreeLight)" />
                    <circle cx="242" cy="118" r="10" fill="url(#mapTreeDark)" />
                  </>
                )}
              </g>

              {/* --- CENTRE LANDMARKS: KAIROUAN RIBAT, WIND TURBINES & GREENING AURA --- */}
              {/* Kairouan / Sahel Golden Dome Ribat */}
              <g transform="translate(232, 146)">
                <g
                  className="animate-map-pop"
                  style={{ animationDelay: '400ms' }}
                >
                  <ellipse cx="18" cy="28" rx="18" ry="6" fill="#052e16" opacity="0.3" />
                  <rect
                    x="4"
                    y="12"
                    width="28"
                    height="16"
                    rx="2"
                    fill="#e7cba9"
                    stroke="#78350f"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M9 12 C9 3 23 3 23 12 Z"
                    fill="#f59e0b"
                    stroke="#78350f"
                    strokeWidth="1.6"
                  />
                  <rect
                    x="25"
                    y="2"
                    width="6"
                    height="16"
                    rx="1"
                    fill="#d6b288"
                    stroke="#78350f"
                    strokeWidth="1.5"
                  />
                </g>
              </g>

              {/* Western Kasserine / Centre Wind Turbines */}
              {[
                { x: 96, y: 245 },
                { x: 118, y: 235 },
              ].map((wt, idx) => (
                <g key={idx} transform={`translate(${wt.x}, ${wt.y})`}>
                  <g
                    className="animate-map-pop"
                    style={{ animationDelay: `${420 + idx * 45}ms` }}
                  >
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="-28"
                      stroke="#f8fafc"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <g transform="translate(0, -28)">
                      <circle cx="0" cy="0" r="2.8" fill="#f43f5e" />
                      <path
                        d="M0,0 L-12,-8 M0,0 L12,-8 M0,0 L0,14"
                        stroke="#ffffff"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                </g>
              ))}

              {/* Water Droplet Badges on Eastern Sahel Coast */}
              <g transform="translate(256, 202)">
                <g
                  className="animate-map-pop"
                  style={{ animationDelay: '450ms' }}
                >
                  <path
                    d="M8 0 C8 0 16 9 16 14 A8 8 0 1 1 0 14 C0 9 8 0 8 0 Z"
                    fill="#38bdf8"
                    stroke="#0369a1"
                    strokeWidth="1.8"
                  />
                  <circle cx="5.5" cy="13" r="2" fill="#e0f2fe" />
                </g>
              </g>

              {/* Centre Olive Trees */}
              <g
                className="animate-map-pop"
                style={{ animationDelay: '470ms' }}
              >
                <circle cx="212" cy="295" r="11" fill="url(#mapTreeDark)" />
                <circle cx="228" cy="302" r="9.5" fill="url(#mapTreeLight)" />
                {centrePct >= 25 && (
                  <>
                    <circle cx="152" cy="298" r="10.5" fill="url(#mapTreeLight)" />
                    <circle cx="166" cy="308" r="8.5" fill="url(#mapTreeDark)" />
                  </>
                )}
              </g>

              {/* --- SUD BIOME: DESERT CRACKS / DUNES -> LUSH OASIS RECOVERY --- */}
              {sudPct < 60 && (
                <g
                  className="animate-map-fade"
                  style={{ animationDelay: '490ms' }}
                >
                  <g opacity={Math.max(0.2, 1 - sudPct / 70)}>
                    {/* Earthen Desert Rock Outcrop & Dry Cracks */}
                    <polygon
                      points="162,482 182,462 198,476 210,466 225,485 192,495"
                      fill="#a89078"
                      stroke="#57534e"
                      strokeWidth="2"
                    />
                    <path
                      d="M235 452 L252 462 L268 456 M252 462 L248 478 L264 488"
                      stroke="#44403c"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </g>
                </g>
              )}

              {/* SUD OASIS RECOVERY MILESTONES (>=10%, >=33%, >=66%, 100%) */}
              {sudPct >= 10 && (
                <g
                  className="animate-map-pop"
                  style={{ animationDelay: '520ms' }}
                >
                  {/* First Southern Sprouts */}
                  <circle cx="195" cy="405" r="8" fill="url(#mapTreeLight)" />
                  {sudPct >= 33 && (
                    <g transform="translate(125, 455)">
                      <ellipse
                        cx="18"
                        cy="26"
                        rx="18"
                        ry="6"
                        fill="#052e16"
                        opacity="0.35"
                      />
                      <path
                        d="M4 24C4 12 10 6 18 6C26 6 32 12 32 24Z"
                        fill="#10b981"
                        stroke="#064e3b"
                        strokeWidth="2.5"
                      />
                      <rect
                        x="13"
                        y="15"
                        width="10"
                        height="9"
                        rx="2"
                        fill="#ecfdf5"
                      />
                    </g>
                  )}

                  {sudPct >= 66 && (
                    <g transform="translate(215, 465)">
                      <ellipse
                        cx="20"
                        cy="30"
                        rx="22"
                        ry="8"
                        fill="#38bdf8"
                        stroke="#0284c7"
                        strokeWidth="2"
                      />
                      <path
                        d="M18 28 Q20 14 16 4"
                        stroke="#78350f"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <path
                        d="M16 4 C6 2 2 10 8 12 M16 4 C26 2 30 10 24 12 M16 4 C10 -4 22 -4 16 4"
                        stroke="#16a34a"
                        strokeWidth="4"
                        strokeLinecap="round"
                        fill="#22c55e"
                      />
                    </g>
                  )}

                  {sudPct >= 100 && (
                    <g transform="translate(175, 585)">
                      <ellipse
                        cx="26"
                        cy="32"
                        rx="28"
                        ry="10"
                        fill="#22c55e"
                        opacity="0.5"
                      />
                      <path
                        d="M16 30 Q14 15 10 5"
                        stroke="#78350f"
                        strokeWidth="4"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <path
                        d="M34 30 Q36 15 40 5"
                        stroke="#78350f"
                        strokeWidth="4"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <circle cx="10" cy="5" r="9" fill="#16a34a" />
                      <circle cx="40" cy="5" r="9" fill="#22c55e" />
                    </g>
                  )}
                </g>
              )}
              {/* --- FUNDED NATIONAL MEGA-PROJECTS ON THE 3D MAP --- */}
              {builtMega.includes('bizerte_marine') && (
                <g transform="translate(152, 24)">
                  <ellipse cx="18" cy="18" rx="22" ry="8" fill="#38bdf8" opacity="0.7" />
                  <polygon points="4,16 32,16 27,24 9,24" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
                  <rect x="13" y="8" width="10" height="8" rx="2" fill="#f8fafc" stroke="#0284c7" strokeWidth="1.2" />
                  <circle cx="18" cy="4" r="3" fill="#fde047" />
                </g>
              )}
              {builtMega.includes('kairouan_green') && (
                <g transform="translate(132, 198)">
                  <ellipse cx="20" cy="22" rx="24" ry="9" fill="#4ade80" opacity="0.55" />
                  <circle cx="12" cy="14" r="9" fill="#16a34a" stroke="#fef08a" strokeWidth="1.5" />
                  <circle cx="26" cy="14" r="9" fill="#22c55e" stroke="#fef08a" strokeWidth="1.5" />
                  <circle cx="19" cy="8" r="10" fill="#84cc16" stroke="#fef08a" strokeWidth="1.5" />
                </g>
              )}
              {builtMega.includes('tozeur_solar') && (
                <g transform="translate(92, 412)">
                  <ellipse cx="22" cy="20" rx="26" ry="9" fill="#fde047" opacity="0.45" />
                  <rect x="4" y="8" width="16" height="11" rx="2" fill="#1d4ed8" stroke="#fef08a" strokeWidth="1.5" transform="skewX(-12)" />
                  <rect x="24" y="8" width="16" height="11" rx="2" fill="#1d4ed8" stroke="#fef08a" strokeWidth="1.5" transform="skewX(-12)" />
                </g>
              )}
          </g>

          {/* First-Time Player Pulsing Pointer Above Nord */}
          {(state.totalSortedCount || 0) === 0 && (
            <g
              transform="translate(203, 58)"
              onClick={() => handleSelectRegion('nord')}
              className="cursor-pointer"
            >
              <rect
                x="-68"
                y="-16"
                width="136"
                height="24"
                rx="12"
                fill="#facc15"
                stroke="#78350f"
                strokeWidth="2"
              />
              <text
                x="0"
                y="0"
                textAnchor="middle"
                fill="#451a03"
                fontSize="10.5"
                fontWeight="900"
              >
                {state.lang === 'fr' ? '▼ Clique ici pour commencer !' : '▼ اضغط هنا للبدء !'}
              </text>
            </g>
          )}

          {/* 6. Clean, Compact Region Badges at Exact Anchors */}
          {(['nord', 'centre', 'sud'] as RegionId[]).map((r) => {
            const anchor = REGION_ANCHORS[r];
            const pct = Math.round(state.regions[r]);
            const unlockedLvl = state.regionUnlockedLevel[r] || 1;
            const isSparkling = sparklingRegions[r];

            return (
              <g
                key={`label-${r}`}
                transform={`translate(${anchor.x}, ${anchor.y})`}
                onClick={() => handleSelectRegion(r)}
                className="cursor-pointer"
              >
                {/* Celebratory Sparkle Burst when % grows */}
                {isSparkling && (
                  <g className="animate-sparkle">
                    <circle cx="0" cy="0" r="52" fill="#fde047" opacity="0.4" />
                  </g>
                )}

                {/* Soft Drop Shadow */}
                <rect
                  x="-64"
                  y="-20"
                  width="128"
                  height="48"
                  rx="18"
                  fill="#052e16"
                  opacity="0.38"
                />

                {/* Clean Pill Frame */}
                <rect
                  x="-64"
                  y="-24"
                  width="128"
                  height="46"
                  rx="18"
                  fill="#fffbeb"
                  stroke={pct >= 20 ? '#15803d' : '#78716c'}
                  strokeWidth="3.5"
                />

                {/* Top Level Badge Pill */}
                <rect
                  x="-32"
                  y="-35"
                  width="64"
                  height="16"
                  rx="8"
                  fill="#15803d"
                  stroke="#fef08a"
                  strokeWidth="1.5"
                />
                <text
                  x="0"
                  y="-24"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="9.5"
                  fontWeight="900"
                >
                  Niv. {unlockedLvl}/5
                </text>

                {/* Region Name + Percentage on One Clean Line */}
                <text
                  x="0"
                  y="-2"
                  textAnchor="middle"
                  fill="#14532d"
                  fontSize="16"
                  fontWeight="900"
                >
                  {t.regions[r]} · {pct}%
                </text>

                {/* Slim Greening Bar */}
                <rect
                  x="-48"
                  y="6"
                  width="96"
                  height="6"
                  rx="3"
                  fill="#e2e8f0"
                />
                <rect
                  x="-48"
                  y="6"
                  width={Math.max(6, Math.round((96 * pct) / 100))}
                  height="6"
                  rx="3"
                  fill="#22c55e"
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Clean, Streamlined 5-Level Mission Modal when a region is tapped */}
      {selectedRegion && activeLevelCfg && (
        <div
          onClick={() => setSelectedRegion(null)}
          className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-slate-950/65 p-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[385px] rounded-3xl bg-amber-50 border-4 border-b-8 border-emerald-700 p-4 shadow-2xl text-slate-900"
          >
            {/* Header: Region Name + Close */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-xl bg-emerald-600 text-white font-black text-sm">
                  {t.regions[selectedRegion]}
                </span>
                <span className="text-xs font-extrabold text-emerald-900">
                  {Math.round(state.regions[selectedRegion])}% · ★ {getRegionTotalStars(selectedRegion)}/15
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  sound.playTap();
                  setSelectedRegion(null);
                }}
                aria-label={t.missions.close}
                className="btn-game w-9 h-9 flex items-center justify-center rounded-xl bg-amber-200 text-amber-950 font-black text-sm shrink-0"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* 5 Levels Selector Row */}
            <div className="grid grid-cols-5 gap-1.5 mb-3">
              {REGION_LEVELS[selectedRegion].map((lvlItem) => {
                const unlocked =
                  lvlItem.level <= (state.regionUnlockedLevel[selectedRegion] || 1);
                const isActive = selectedLevel === lvlItem.level;
                const starsEarned =
                  state.regionLevelStars[selectedRegion]?.[lvlItem.level] || 0;

                return (
                  <button
                    key={lvlItem.level}
                    type="button"
                    onClick={() => {
                      sound.playTap();
                      setSelectedLevel(lvlItem.level);
                    }}
                    className={`btn-game min-h-[54px] rounded-2xl border-2 border-b-4 p-1 flex flex-col items-center justify-between text-center ${
                      isActive
                        ? 'bg-gradient-to-b from-amber-300 to-amber-500 border-amber-800 text-amber-950 shadow scale-105'
                        : unlocked
                        ? 'bg-white border-emerald-500 text-emerald-950'
                        : 'bg-slate-200/80 border-slate-400 text-slate-500'
                    }`}
                  >
                    <span className="text-xs font-black">
                      Niv.{lvlItem.level}
                    </span>
                    {unlocked ? (
                      <div className="flex items-center justify-center gap-0.5 my-0.5">
                        {[1, 2, 3].map((s) => (
                          <StarIcon
                            key={s}
                            size={10}
                            filled={starsEarned >= s}
                          />
                        ))}
                      </div>
                    ) : (
                      <LockIcon size={14} />
                    )}
                    <span className="text-[9px] font-bold opacity-85">
                      x{lvlItem.speedMultiplier}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Single Clean Mission Info Pill */}
            <div className="flex items-center justify-between gap-2 rounded-2xl bg-white border-2 border-amber-300 px-3 py-2.5 mb-3">
              <div className="min-w-0">
                <div className="text-sm font-black text-emerald-950 truncate">
                  {state.lang === 'fr'
                    ? activeLevelCfg.cityFr
                    : activeLevelCfg.cityAr}{' '}
                  · {activeLevelCfg.totalItems} {t.missions.itemsCount.toLowerCase()}
                </div>
                <div className="text-[11px] font-bold text-slate-600 flex items-center gap-2">
                  <span className="inline-flex items-center gap-0.5 text-orange-700 font-black">
                    <FlameIcon size={12} />
                    {t.missions.speedLabel} x{activeLevelCfg.speedMultiplier}
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-100 border border-amber-400 text-xs font-black text-amber-900 shrink-0">
                <CoinIcon size={14} />+{activeLevelCfg.rewardTnd} TND
              </span>
            </div>

            {/* Play or Locked CTA */}
            {isSelectedLevelUnlocked ? (
              <button
                type="button"
                onClick={() =>
                  handleLaunchMission(selectedRegion, activeLevelCfg.level)
                }
                className="btn-game w-full min-h-[50px] rounded-2xl bg-gradient-to-b from-lime-400 to-emerald-600 border-b-4 border-emerald-900 text-white font-black text-base flex items-center justify-center gap-2 shadow-lg"
              >
                <PlayIcon size={20} />
                <span>
                  {t.missions.play} {activeLevelCfg.level} (
                  {state.lang === 'fr'
                    ? activeLevelCfg.cityFr
                    : activeLevelCfg.cityAr}
                  )
                </span>
              </button>
            ) : (
              <div className="w-full min-h-[48px] rounded-2xl bg-slate-200 border-2 border-slate-400 px-3 py-2 flex items-center justify-center gap-2 text-slate-700 font-black text-xs text-center">
                <LockIcon size={16} />
                <span>{t.missions.lockedLevelHint}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

