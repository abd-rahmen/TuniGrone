import React, { useEffect, useState } from 'react';
import {
  buildDynamicCityOrders,
  calculateOrderReward,
  CraftedItemId,
  FACTORIES,
  RECIPES,
  REGION_PATHS,
  RegionId,
} from '../data/items';
import { useGame } from '../store/gameStore';
import { STRINGS } from '../i18n/strings';
import {
  BinIcon,
  CoinIcon,
  CraftedProductIcon,
  FactoryBuildingArt,
  LeafIcon,
  LockIcon,
} from '../art/icons';
import { sound } from '../audio/sound';

export interface MapFactoryNode {
  id: string;
  region: RegionId;
  visualVariant: RegionId;
  isPrimaryHub?: boolean;
  x: number;
  y: number;
  scale: number;
  cityFr: string;
  cityAr: string;
  nameFr: string;
  nameAr: string;
  specFr: string;
  specAr: string;
  producesFr: string;
  producesAr: string;
}

const ATELIER_MAP_FACTORIES: MapFactoryNode[] = [
  // === NORD (3 USINES) ===
  {
    id: 'nord-bizerte',
    region: 'nord',
    visualVariant: 'centre',
    x: 195,
    y: 72,
    scale: 0.84,
    cityFr: 'Bizerte',
    cityAr: 'بنزرت',
    nameFr: 'Papeterie & Carton Vert Bizerte',
    nameAr: 'مصنع الورق والكرتون ببنزرت',
    specFr: 'Papier & Carton',
    specAr: 'ورق و كرتون',
    producesFr: 'Bobines de papier recyclé & cartons éco',
    producesAr: 'لفائف ورق مرسكل و كرتون بيئي',
  },
  {
    id: 'nord-beja',
    region: 'nord',
    visualVariant: 'nord',
    isPrimaryHub: true,
    x: 132,
    y: 148,
    scale: 0.96,
    cityFr: 'Béja',
    cityAr: 'باجة',
    nameFr: 'Éco-Usine Plastique & Polymères Béja',
    nameAr: 'مصنع البلاستيك والبوليمر بباجة',
    specFr: 'Plastique & PET',
    specAr: 'بلاستيك و حبيبات',
    producesFr: 'Granulés PET & PEHD haute pureté',
    producesAr: 'حبيبات بلاستيك عالية الجودة',
  },
  {
    id: 'nord-capbon',
    region: 'nord',
    visualVariant: 'sud',
    x: 268,
    y: 134,
    scale: 0.84,
    cityFr: 'Tunis & Nabeul',
    cityAr: 'تونس و نابل',
    nameFr: 'Bio-Station Anti-Gaspi Cap Bon',
    nameAr: 'محطة التسميد ومقاومة التبذير بنابل',
    specFr: 'Tri & Anti-Gaspi',
    specAr: 'فرز و ضد التبذير',
    producesFr: 'Compost agrumicole & valorisation pain',
    producesAr: 'سماد القوارص و تثمين الخبز',
  },

  // === CENTRE (3 USINES) ===
  {
    id: 'centre-kairouan',
    region: 'centre',
    visualVariant: 'centre',
    isPrimaryHub: true,
    x: 154,
    y: 244,
    scale: 0.96,
    cityFr: 'Kairouan',
    cityAr: 'القيروان',
    nameFr: 'Fonderie & Reconditionnement Verre',
    nameAr: 'مسبك و تعقيم الزجاج بالقيروان',
    specFr: 'Verre & Bocaux',
    specAr: 'زجاج و برطمانات',
    producesFr: 'Bocaux lavés & verre culinaire refondu',
    producesAr: 'برطمانات معقمة و زجاج مصهور',
  },
  {
    id: 'centre-sahel',
    region: 'centre',
    visualVariant: 'nord',
    x: 278,
    y: 224,
    scale: 0.84,
    cityFr: 'Sousse & Monastir',
    cityAr: 'سوسة و المنستير',
    nameFr: 'Complexe Éco-Pack du Sahel',
    nameAr: 'مركب إيكو-باك الساحل بسوسة',
    specFr: 'Éco-Packs Littoral',
    specAr: 'تغليف بيئي ساحلي',
    producesFr: 'Emballages hôteliers 100% recyclés',
    producesAr: 'معلبات سياحية مرسكلة 100%',
  },
  {
    id: 'centre-sfax',
    region: 'centre',
    visualVariant: 'nord',
    x: 238,
    y: 332,
    scale: 0.88,
    cityFr: 'Sfax',
    cityAr: 'صفاقس',
    nameFr: 'Pôle Industriel de Recyclage Sfax',
    nameAr: 'القطب الصناعي للرسكلة بصفاقس',
    specFr: 'Plasturgie & Verre',
    specAr: 'بلاستيك و زجاج صناعي',
    producesFr: 'Granulés industriels & verre oléicole',
    producesAr: 'حبيبات صناعية و قوارير زيت الزيتون',
  },

  // === SUD (3 USINES) ===
  {
    id: 'sud-tozeur',
    region: 'sud',
    visualVariant: 'sud',
    x: 108,
    y: 430,
    scale: 0.86,
    cityFr: 'Tozeur & Gafsa',
    cityAr: 'توزر و قفصة',
    nameFr: 'Biodigesteur des Palmeraies du Jérid',
    nameAr: 'محطة الغاز الحيوي بواحات الجريد',
    specFr: 'Compost Palme',
    specAr: 'سماد الواحات',
    producesFr: 'Amendement organique pour palmeraies',
    producesAr: 'سماد طبيعي خصب لواحات النخيل',
  },
  {
    id: 'sud-gabes',
    region: 'sud',
    visualVariant: 'sud',
    isPrimaryHub: true,
    x: 244,
    y: 462,
    scale: 0.96,
    cityFr: 'Gabès & Djerba',
    cityAr: 'قابس و جربة',
    nameFr: 'Dôme Organique & Oasis Maritime',
    nameAr: 'القبة العضوية بالواحة البحرية قابس',
    specFr: 'Compost & Oasis',
    specAr: 'سماد و واحات',
    producesFr: 'Compost d’oasis & biogaz vert',
    producesAr: 'سماد الواحات و غاز حيوي',
  },
  {
    id: 'sud-tataouine',
    region: 'sud',
    visualVariant: 'centre',
    x: 206,
    y: 636,
    scale: 0.86,
    cityFr: 'Tataouine & Douz',
    cityAr: 'تطاوين و دوز',
    nameFr: 'Éco-Station Solaire du Grand Sud',
    nameAr: 'المحطة الشمسية للرسكلة بتطاوين',
    specFr: 'Éco-Verre Solaire',
    specAr: 'فرز و طاقة شمسية',
    producesFr: 'Verre recyclé solaire & briques éco',
    producesAr: 'زجاج شمسي مرسكل و قوالب بيئية',
  },
];

export const AtelierScreen: React.FC = () => {
  const { state, dispatch } = useGame();
  const [subTab, setSubTab] = useState<'island' | 'recipes'>('island');
  const [inspectedRegion, setInspectedRegion] = useState<RegionId | null>(null);
  const [inspectedFactoryId, setInspectedFactoryId] = useState<string | null>(
    null
  );
  const [craftingId, setCraftingId] = useState<CraftedItemId | null>(null);
  const [selectedOrderWave, setSelectedOrderWave] = useState<0 | 1 | 2 | 3>(0);
  const [orderSortBy, setOrderSortBy] = useState<
    'distance_asc' | 'distance_desc' | 'reward_desc'
  >('distance_asc');
  const [nowTs, setNowTs] = useState(() => Date.now());

  const t = STRINGS[state.lang].atelier;
  const tr = STRINGS[state.lang].regions;

  // Live 1-second timer to update 60-second order regeneration countdowns
  useEffect(() => {
    const interval = setInterval(() => {
      setNowTs(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Automatically advance to the newly unlocked 3-command wave when a player unlocks a new tier
  const totalDelivered = state.totalOrdersDelivered || 0;
  const unlockedWaveCount = Math.min(4, 1 + Math.floor(totalDelivered / 3));
  useEffect(() => {
    const latestWave = (unlockedWaveCount - 1) as 0 | 1 | 2 | 3;
    setSelectedOrderWave(latestWave);
  }, [unlockedWaveCount]);

  const handleCraft = (recipeId: CraftedItemId) => {
    sound.playTap();
    setCraftingId(recipeId);
    setTimeout(() => {
      dispatch({ type: 'CRAFT_RECIPE', recipeId });
      setCraftingId(null);
    }, 320);
  };

  const handleDeliver = (orderId: string) => {
    sound.playFanfare();
    dispatch({ type: 'DELIVER_ORDER', orderId });
  };

  const getFactoryUpgradeCost = (lvl: number) => (lvl === 1 ? 300 : 600);

  const isFactoryReady = (region: RegionId) => {
    const lvl = state.factories[region] || 1;
    return lvl < 3 && state.dinars >= getFactoryUpgradeCost(lvl);
  };

  const activeMapFactory = inspectedFactoryId
    ? ATELIER_MAP_FACTORIES.find((f) => f.id === inspectedFactoryId) || null
    : null;

  const activeFactoryCfg = inspectedRegion
    ? FACTORIES.find((f) => f.id === inspectedRegion)!
    : null;
  const activeFactoryLevel = inspectedRegion
    ? state.factories[inspectedRegion] || 1
    : 1;
  const upgradeCost = getFactoryUpgradeCost(activeFactoryLevel);
  const canUpgrade = inspectedRegion !== null && isFactoryReady(inspectedRegion);

  const handleInspectRegion = (r: RegionId, factoryId?: string) => {
    sound.playTap();
    setInspectedRegion(r);
    if (factoryId) {
      setInspectedFactoryId(factoryId);
    } else {
      const primary = ATELIER_MAP_FACTORIES.find(
        (f) => f.region === r && f.isPrimaryHub
      );
      setInspectedFactoryId(primary ? primary.id : null);
    }
  };

  const anyFactoryReady =
    isFactoryReady('nord') || isFactoryReady('centre') || isFactoryReady('sud');

  return (
    <div className="relative flex-1 w-full h-full flex flex-col overflow-hidden bg-gradient-to-b from-[#0ea5e9] via-[#38bdf8] to-[#bae6fd]">
      {/* Top Sub-view Switcher: Réseau Éco-Usines vs Atelier & Commandes */}
      <div className="shrink-0 z-20 px-3 pt-2 pb-1 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => {
            sound.playTap();
            setSubTab('island');
          }}
          className={`btn-game relative flex-1 min-h-[44px] rounded-2xl border-b-4 font-black text-sm px-3 py-1.5 shadow-md ${
            subTab === 'island'
              ? 'bg-gradient-to-b from-lime-400 to-emerald-600 border-emerald-900 text-white'
              : 'bg-white/95 border-amber-300 text-emerald-950'
          }`}
        >
          {t.subTabIsland}
          {anyFactoryReady && (
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-white animate-upgrade-glow" />
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            sound.playTap();
            setSubTab('recipes');
          }}
          className={`btn-game flex-1 min-h-[44px] rounded-2xl border-b-4 font-black text-sm px-3 py-1.5 shadow-md ${
            subTab === 'recipes'
              ? 'bg-gradient-to-b from-amber-400 to-orange-500 border-amber-800 text-white'
              : 'bg-white/95 border-amber-300 text-emerald-950'
          }`}
        >
          {t.subTabRecipes}
        </button>
      </div>

      {/* SUB-VIEW A: CARTE ÉCO-INDUSTRIELLE DE TUNISIE (Identical 3D Map Geometry as CarteScreen) */}
      {subTab === 'island' ? (
        <div className="relative flex-1 w-full h-full flex items-center justify-center overflow-hidden pb-12">
          <svg
            viewBox="0 0 406 838"
            className="w-full h-full max-h-[82dvh] select-none"
            aria-label="Carte Éco-Industrielle de la Tunisie"
          >
            <defs>
              {/* Nord Terrain Gradient (Lush Mediterranean & Industrial Eco-Hub) */}
              <linearGradient id="atelierTerrainNord" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#a3e635" />
                <stop offset="55%" stopColor="#4ade80" />
                <stop offset="100%" stopColor="#16a34a" />
              </linearGradient>

              {/* Centre Terrain Gradient (Olive Groves & Glass Eco-Basin) */}
              <linearGradient id="atelierTerrainCentre" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#bef264" />
                <stop offset="50%" stopColor="#84cc16" />
                <stop offset="100%" stopColor="#15803d" />
              </linearGradient>

              {/* Sud Terrain Gradient (Golden Oasis & Compost Bio-Dome Terrain) */}
              <linearGradient id="atelierTerrainSud" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#86efac" />
                <stop offset="42%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>

              {/* 3D Cliff Wall Gradients */}
              <linearGradient id="atelierCliffWall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#b45309" />
                <stop offset="50%" stopColor="#78350f" />
                <stop offset="100%" stopColor="#451a03" />
              </linearGradient>
              <linearGradient id="atelierCliffLip" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#15803d" />
                <stop offset="100%" stopColor="#14532d" />
              </linearGradient>

              {/* Factory Plaque Gradients */}
              <linearGradient id="plaqueBlue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#eff6ff" />
                <stop offset="100%" stopColor="#bfdbfe" />
              </linearGradient>
              <linearGradient id="plaqueGreen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f0fdf4" />
                <stop offset="100%" stopColor="#bbf7d0" />
              </linearGradient>
              <linearGradient id="plaqueAmber" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fffbeb" />
                <stop offset="100%" stopColor="#fde68a" />
              </linearGradient>
            </defs>

            {/* ================= MEDITERRANEAN SEA & SKY ATMOSPHERE ================= */}
            <g opacity="0.55" pointerEvents="none">
              <ellipse cx="215" cy="435" rx="185" ry="375" fill="#7dd3fc" opacity="0.24" />
              {/* Sea Wave Highlights */}
              <path
                d="M20 130 Q40 123 60 130 T100 130"
                fill="none"
                stroke="#e0f2fe"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M325 180 Q345 173 365 180 T395 180"
                fill="none"
                stroke="#e0f2fe"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M325 350 Q345 343 365 350 T395 350"
                fill="none"
                stroke="#e0f2fe"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M320 560 Q340 553 360 560 T390 560"
                fill="none"
                stroke="#e0f2fe"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M35 660 Q55 653 75 660 T115 660"
                fill="none"
                stroke="#e0f2fe"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Compass Rose in Top-Right Sea */}
              <g transform="translate(352, 86)">
                <circle cx="0" cy="0" r="22" fill="#0284c7" opacity="0.28" stroke="#bae6fd" strokeWidth="1.5" />
                <polygon points="0,-18 4,-4 0,-7 -4,-4" fill="#fef08a" />
                <polygon points="0,18 4,4 0,7 -4,4" fill="#bae6fd" />
                <polygon points="-18,0 -4,-4 -7,0 -4,4" fill="#bae6fd" />
                <polygon points="18,0 4,-4 7,0 4,4" fill="#bae6fd" />
                <circle cx="0" cy="0" r="3" fill="#ffffff" />
              </g>
            </g>

            {/* ================= 1. COASTAL SHALLOW REEF GLOW ================= */}
            <g pointerEvents="none">
              {(['sud', 'centre', 'nord'] as RegionId[]).map((r) => (
                <path
                  key={`reef-${r}`}
                  d={REGION_PATHS[r]}
                  fill="#67e8f9"
                  stroke="#a5f3fc"
                  strokeWidth="12"
                  strokeLinejoin="round"
                  opacity="0.48"
                />
              ))}
            </g>

            {/* ================= 2. 3D EXTRUDED ROCKY CLIFF WALLS ================= */}
            <g pointerEvents="none">
              {(['sud', 'centre', 'nord'] as RegionId[]).map((r) => (
                <g key={`cliff-${r}`}>
                  <path
                    d={REGION_PATHS[r]}
                    transform="translate(3, 15)"
                    fill="url(#atelierCliffWall)"
                    stroke="#451a03"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  <path
                    d={REGION_PATHS[r]}
                    transform="translate(1.5, 8)"
                    fill="url(#atelierCliffLip)"
                    stroke="#78350f"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                </g>
              ))}
            </g>

            {/* ================= 3. TOP SURFACE OF TUNISIA REGIONS ================= */}
            {(['sud', 'centre', 'nord'] as RegionId[]).map((r) => {
              const isSelected = inspectedRegion === r;
              const fillUrl =
                r === 'nord'
                  ? 'url(#atelierTerrainNord)'
                  : r === 'centre'
                  ? 'url(#atelierTerrainCentre)'
                  : 'url(#atelierTerrainSud)';
              return (
                <g
                  key={`surface-${r}`}
                  onClick={() => handleInspectRegion(r)}
                  className="cursor-pointer transition-opacity"
                >
                  <path
                    d={REGION_PATHS[r]}
                    fill={fillUrl}
                    stroke={isSelected ? '#fef08a' : '#ecfccb'}
                    strokeWidth={isSelected ? 4.5 : 3}
                    strokeLinejoin="round"
                  />
                  <path
                    d={REGION_PATHS[r]}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                    opacity="0.45"
                    pointerEvents="none"
                  />
                </g>
              );
            })}

            {/* ================= 4. REGIONAL ECO-INFRASTRUCTURE & NATURE PROPS ================= */}
            <g pointerEvents="none">
              {/* --- NORD: Medjerda Eco-River, Wind Turbines, Solar Array & Pines --- */}
              <path
                d="M118 145 C155 135, 195 152, 248 128"
                fill="none"
                stroke="#0284c7"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.45"
              />
              <path
                d="M118 145 C155 135, 195 152, 248 128"
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {[
                { x: 145, y: 74, s: 0.85 },
                { x: 170, y: 62, s: 0.95 },
                { x: 282, y: 112, s: 0.85 },
              ].map((wt, i) => (
                <g key={`wt-${i}`} transform={`translate(${wt.x}, ${wt.y}) scale(${wt.s})`}>
                  <ellipse cx="0" cy="2" rx="7" ry="3" fill="#15803d" opacity="0.45" />
                  <path d="M-2 0 L-1 -26 L1 -26 L2 0 Z" fill="#f8fafc" stroke="#64748b" strokeWidth="1" />
                  <g transform="translate(0, -26)">
                    <g className="animate-spin-slow">
                      <path d="M0 0 L-2 -14 L2 -14 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="0.8" />
                      <path
                        d="M0 0 L-2 -14 L2 -14 Z"
                        fill="#e0f2fe"
                        stroke="#0284c7"
                        strokeWidth="0.8"
                        transform="rotate(120)"
                      />
                      <path
                        d="M0 0 L-2 -14 L2 -14 Z"
                        fill="#e0f2fe"
                        stroke="#0284c7"
                        strokeWidth="0.8"
                        transform="rotate(240)"
                      />
                    </g>
                    <circle cx="0" cy="0" r="2.8" fill="#0284c7" stroke="#ffffff" strokeWidth="1" />
                  </g>
                </g>
              ))}
              {[
                { x: 126, y: 105 },
                { x: 150, y: 100 },
              ].map((sp, i) => (
                <g key={`sp-${i}`} transform={`translate(${sp.x}, ${sp.y})`}>
                  <rect
                    x="-10"
                    y="-6"
                    width="20"
                    height="12"
                    rx="2"
                    fill="#1d4ed8"
                    stroke="#bae6fd"
                    strokeWidth="1.2"
                    transform="skewX(-12)"
                  />
                  <line x1="-10" y1="0" x2="10" y2="0" stroke="#93c5fd" strokeWidth="0.8" transform="skewX(-12)" />
                  <line x1="0" y1="-6" x2="0" y2="6" stroke="#93c5fd" strokeWidth="0.8" transform="skewX(-12)" />
                </g>
              ))}
              {[
                { x: 118, y: 152 },
                { x: 266, y: 152 },
                { x: 234, y: 88 },
              ].map((tree, i) => (
                <g key={`ntree-${i}`} transform={`translate(${tree.x}, ${tree.y})`}>
                  <ellipse cx="0" cy="5" rx="8" ry="3.5" fill="#14532d" opacity="0.35" />
                  <rect x="-2" y="-3" width="4" height="8" rx="1" fill="#78350f" />
                  <circle cx="0" cy="-9" r="8" fill="#15803d" />
                  <circle cx="-2" cy="-11" r="5.5" fill="#4ade80" />
                </g>
              ))}

              {/* --- CENTRE: Terraced Olive Groves & Eco-Farms --- */}
              <g transform="translate(125, 255)">
                <rect
                  x="-22"
                  y="-12"
                  width="44"
                  height="24"
                  rx="5"
                  fill="#78350f"
                  stroke="#d97706"
                  strokeWidth="1.5"
                  opacity="0.85"
                />
                {[-14, -5, 4, 13].map((ry, idx) => (
                  <g key={idx} transform={`translate(${ry}, 0)`}>
                    <circle cx="0" cy="-5" r="3.2" fill="#4ade80" />
                    <circle cx="0" cy="0" r="3.2" fill="#22c55e" />
                    <circle cx="0" cy="5" r="3.2" fill="#4ade80" />
                  </g>
                ))}
              </g>
              {[
                { x: 138, y: 318 },
                { x: 258, y: 245 },
                { x: 242, y: 342 },
              ].map((tree, i) => (
                <g key={`ctree-${i}`} transform={`translate(${tree.x}, ${tree.y})`}>
                  <ellipse cx="0" cy="5" rx="8" ry="3.5" fill="#14532d" opacity="0.32" />
                  <rect x="-2" y="-3" width="4" height="8" rx="1" fill="#78350f" />
                  <circle cx="0" cy="-8" r="7.5" fill="#16a34a" />
                  <circle cx="2" cy="-10" r="5" fill="#86efac" />
                </g>
              ))}

              {/* --- SUD: Chott El Djerid Turquoise Oasis Lagoon, Dunes & Date Palms --- */}
              <g transform="translate(132, 468)">
                <ellipse cx="0" cy="0" rx="34" ry="15" fill="#06b6d4" stroke="#a5f3fc" strokeWidth="2.5" opacity="0.85" />
                <ellipse cx="-6" cy="-3" rx="20" ry="7" fill="#67e8f9" opacity="0.65" />
              </g>
              <path
                d="M110 595 Q148 575 186 595 Q218 612 248 592"
                fill="none"
                stroke="#d97706"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.55"
              />
              <path
                d="M140 650 Q175 632 210 650"
                fill="none"
                stroke="#b45309"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.45"
              />
              {[
                { x: 96, y: 458 },
                { x: 168, y: 465 },
                { x: 235, y: 555 },
              ].map((palm, i) => (
                <g key={`spalm-${i}`} transform={`translate(${palm.x}, ${palm.y})`}>
                  <ellipse cx="0" cy="6" rx="8" ry="3" fill="#78350f" opacity="0.3" />
                  <path d="M-2 6 Q1 -4 0 -12" fill="none" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M0 -12 Q-10 -15 -13 -8" fill="none" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M0 -12 Q10 -15 13 -8" fill="none" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M0 -12 Q-7 -20 -2 -22" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M0 -12 Q7 -20 2 -22" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
                </g>
              ))}
            </g>

            {/* ================= 5. NATIONAL ECO-LOGISTICS HIGHWAY CONNECTING ALL 9 FACTORIES ================= */}
            <g pointerEvents="none">
              {/* Main 3D Asphalt & Animated Green Logistics Spine (Bizerte -> Béja -> Kairouan -> Sfax -> Gabès -> Tataouine) */}
              <path
                d="M195 72 L132 148 L268 134 L278 224 L154 244 L238 332 L108 430 L244 462 L206 636"
                fill="none"
                stroke="#1e293b"
                strokeWidth="8.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.68"
              />
              <path
                d="M195 72 L132 148 L268 134 L278 224 L154 244 L238 332 L108 430 L244 462 L206 636"
                fill="none"
                stroke="#475569"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M195 72 L132 148 L268 134 L278 224 L154 244 L238 332 L108 430 L244 462 L206 636"
                fill="none"
                stroke="#fef08a"
                strokeWidth="1.9"
                strokeDasharray="6 6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Eco Delivery Trucks Moving Along the Inter-Factory Network */}
              <g transform="translate(200, 141)">
                <rect x="-8" y="-5" width="11" height="8" rx="2" fill="#22c55e" stroke="#ffffff" strokeWidth="1.1" />
                <rect x="3" y="-3.5" width="5" height="6" rx="1.2" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
                <circle cx="-4" cy="3.5" r="2" fill="#0f172a" />
                <circle cx="5" cy="3.5" r="2" fill="#0f172a" />
              </g>
              <g transform="translate(196, 288)">
                <rect x="-8" y="-5" width="11" height="8" rx="2" fill="#10b981" stroke="#ffffff" strokeWidth="1.1" />
                <rect x="3" y="-3.5" width="5" height="6" rx="1.2" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
                <circle cx="-4" cy="3.5" r="2" fill="#0f172a" />
                <circle cx="5" cy="3.5" r="2" fill="#0f172a" />
              </g>
              <g transform="translate(225, 548)">
                <rect x="-8" y="-5" width="11" height="8" rx="2" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.1" />
                <rect x="3" y="-3.5" width="5" height="6" rx="1.2" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
                <circle cx="-4" cy="3.5" r="2" fill="#0f172a" />
                <circle cx="5" cy="3.5" r="2" fill="#0f172a" />
              </g>
            </g>

            {/* ================= 6. 9 INTERACTIVE 3D ECO-FACTORIES ACROSS TUNISIA (3 NORD, 3 CENTRE, 3 SUD) ================= */}
            {ATELIER_MAP_FACTORIES.map((fac) => {
              const r = fac.region;
              const lvl = state.factories[r] || 1;
              const ready = isFactoryReady(r);
              const isSelected =
                inspectedFactoryId === fac.id ||
                (inspectedFactoryId === null &&
                  inspectedRegion === r &&
                  fac.isPrimaryHub);

              const theme =
                r === 'nord'
                  ? {
                      ring: '#2563eb',
                      glow: '#60a5fa',
                      plaqueFill: 'url(#plaqueBlue)',
                      plaqueStroke: '#1d4ed8',
                      titleFill: '#1e3a8a',
                      subFill: '#1d4ed8',
                      badgeBg: '#2563eb',
                    }
                  : r === 'centre'
                  ? {
                      ring: '#16a34a',
                      glow: '#4ade80',
                      plaqueFill: 'url(#plaqueGreen)',
                      plaqueStroke: '#15803d',
                      titleFill: '#14532d',
                      subFill: '#15803d',
                      badgeBg: '#16a34a',
                    }
                  : {
                      ring: '#d97706',
                      glow: '#fbbf24',
                      plaqueFill: 'url(#plaqueAmber)',
                      plaqueStroke: '#b45309',
                      titleFill: '#78350f',
                      subFill: '#b45309',
                      badgeBg: '#d97706',
                    };

              return (
                <g
                  key={fac.id}
                  transform={`translate(${fac.x}, ${fac.y}) scale(${fac.scale})`}
                  onClick={() => handleInspectRegion(r, fac.id)}
                  className="cursor-pointer"
                >
                  <g>
                    {/* Ready-to-Upgrade Pulsing Halo */}
                    {ready && (
                      <ellipse
                        cx="0"
                        cy="6"
                        rx="56"
                        ry="25"
                        fill="none"
                        stroke="#fde047"
                        strokeWidth="4"
                        strokeDasharray="7 5"
                        className="animate-pulse"
                      />
                    )}

                    {/* 3D Isometric Industrial Base Pedestal */}
                    <ellipse
                      cx="0"
                      cy="12"
                      rx="48"
                      ry="18"
                      fill="#334155"
                      stroke="#0f172a"
                      strokeWidth="2.4"
                    />
                    <ellipse
                      cx="0"
                      cy="7"
                      rx="46"
                      ry="16"
                      fill="#f8fafc"
                      stroke={isSelected ? '#fde047' : theme.ring}
                      strokeWidth={isSelected ? 4 : 2.8}
                    />
                    <ellipse
                      cx="0"
                      cy="6"
                      rx="38"
                      ry="12"
                      fill={theme.glow}
                      opacity="0.25"
                    />

                    {/* Detailed 3D Glossy Factory Art centered on Pedestal */}
                    <g transform="translate(-39, -58)">
                      <FactoryBuildingArt
                        region={fac.visualVariant}
                        level={lvl}
                        readyToUpgrade={ready}
                        size={78}
                      />
                    </g>

                    {/* Upgrade Arrow Badge if Ready */}
                    {ready && (
                      <g transform="translate(38, -38)">
                        <circle
                          cx="0"
                          cy="0"
                          r="12"
                          fill="#f59e0b"
                          stroke="#ffffff"
                          strokeWidth="2.2"
                        />
                        <path
                          d="M0 -6 L6 1 L2.5 1 L2.5 6 L-2.5 6 L-2.5 1 L-6 1 Z"
                          fill="#ffffff"
                        />
                      </g>
                    )}

                    {/* Compact Single-Line Pill (City + Level) */}
                    <g transform="translate(0, 26)">
                      <rect
                        x="-42"
                        y="-10"
                        width="84"
                        height="20"
                        rx="10"
                        fill={theme.plaqueFill}
                        stroke={theme.plaqueStroke}
                        strokeWidth="2"
                      />
                      <text
                        x="0"
                        y="3.5"
                        textAnchor="middle"
                        fill={theme.titleFill}
                        fontSize="9.5"
                        fontWeight="900"
                      >
                        {state.lang === 'ar' ? fac.cityAr : fac.cityFr} · N{lvl}
                      </text>
                    </g>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        /* SUB-VIEW B: ATELIER DE RECYCLAGE (3 Factories Strip + 3 Recipes + 3 Regional Orders) */
        <div className="flex-1 overflow-y-auto no-scrollbar px-3 pb-24 space-y-3 text-slate-900">
          {/* Section 0: 3 Regional Factories Quick-Upgrade Strip with Distinct Level Visuals */}
          <div className="rounded-3xl bg-amber-50/95 border-3 border-b-6 border-emerald-800 p-2.5 shadow-md">
            <div className="grid grid-cols-3 gap-2">
              {FACTORIES.map((fac) => {
                const lvl = state.factories[fac.id] || 1;
                const ready = isFactoryReady(fac.id);
                return (
                  <button
                    key={fac.id}
                    type="button"
                    onClick={() => {
                      sound.playTap();
                      setInspectedRegion(fac.id);
                    }}
                    className={`btn-game relative rounded-2xl border-2 border-b-4 p-1.5 flex flex-col items-center text-center transition-transform ${
                      ready
                        ? 'bg-gradient-to-b from-amber-50 to-amber-100 border-amber-500 shadow-md'
                        : 'bg-white border-emerald-300'
                    }`}
                  >
                    {ready && (
                      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-amber-400 animate-upgrade-glow" />
                    )}
                    <FactoryBuildingArt
                      region={fac.id}
                      level={lvl}
                      readyToUpgrade={ready}
                      size={58}
                    />
                    <div className="text-[11px] font-black text-emerald-950 leading-tight mt-0.5">
                      {tr[fac.id]} · Lv.{lvl}
                    </div>
                    <div className="text-[10px] font-extrabold text-emerald-700">
                      +{lvl * 10}% TND
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 1: 3 Recipes ("Fabriquer") */}
          <div className="rounded-3xl bg-amber-50/95 border-3 border-b-6 border-amber-700 p-3 shadow-md">
            <h3 className="text-sm font-black text-amber-950 uppercase tracking-wide mb-2 text-center">
              {t.recipesTitle}
            </h3>

            <div className="grid grid-cols-3 gap-2">
              {RECIPES.map((recipe) => {
                const canCraft = Object.entries(recipe.cost).every(
                  ([mat, qty]) =>
                    (state.stock[mat as keyof typeof state.stock] || 0) >=
                    (qty || 0)
                );
                const isCrafting = craftingId === recipe.id;
                const currentCount = state.crafted[recipe.id] || 0;

                return (
                  <div
                    key={recipe.id}
                    className="rounded-2xl bg-white border-2 border-b-4 border-amber-300 p-2 flex flex-col items-center justify-between text-center"
                  >
                    <div className="w-full flex items-center justify-between text-[11px] font-black text-amber-900 px-1">
                      <span>{t.inStock}</span>
                      <span className="bg-amber-200 px-1.5 py-0.5 rounded-md tabular-nums">
                        {currentCount}
                      </span>
                    </div>

                    <div
                      className={`my-1 transition-transform duration-300 ${
                        isCrafting ? 'scale-125 rotate-12' : ''
                      }`}
                    >
                      <CraftedProductIcon id={recipe.id} size={46} />
                    </div>

                    <div className="text-xs font-black text-slate-900 leading-tight mb-1">
                      {state.lang === 'fr' ? recipe.nameFr : recipe.nameAr}
                    </div>

                    {/* Ingredients Required */}
                    <div className="flex items-center justify-center gap-1 mb-2 flex-wrap">
                      {Object.entries(recipe.cost).map(([mat, qty]) => {
                        const bin = mat as keyof typeof state.stock;
                        const have = state.stock[bin] || 0;
                        const enough = have >= (qty || 0);
                        return (
                          <span
                            key={mat}
                            className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[11px] font-black border ${
                              enough
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                : 'bg-red-50 border-red-300 text-red-700'
                            }`}
                          >
                            <BinIcon bin={bin} size={12} />
                            {have}/{qty}
                          </span>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      disabled={!canCraft || isCrafting}
                      onClick={() => handleCraft(recipe.id)}
                      className={`btn-game w-full min-h-[44px] rounded-xl border-b-4 font-black text-xs shadow ${
                        canCraft
                          ? 'bg-gradient-to-b from-lime-400 to-emerald-600 border-emerald-900 text-white'
                          : 'bg-slate-200 border-slate-400 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {isCrafting ? t.crafting : t.craftBtn}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Progressive 3-by-3 Tunisian City Lot Requests with Distance-Based Rewards */}
          {(() => {
            const dynamicOrders = buildDynamicCityOrders(
              state.orderRotationSeed || 0,
              state.orderCitySeeds || {}
            );

            // Partition the 12 regional orders into 4 progressive waves of 3 commands each
            // Each wave has 1 Nord + 1 Centre + 1 Sud city so only 3 commands are available at the start
            const nordOrders = dynamicOrders.filter((o) => o.region === 'nord');
            const centreOrders = dynamicOrders.filter(
              (o) => o.region === 'centre'
            );
            const sudOrders = dynamicOrders.filter((o) => o.region === 'sud');

            const wavesOfThree = ([0, 1, 2, 3] as const).map((waveIdx) => {
              const batch = [
                nordOrders[waveIdx],
                centreOrders[waveIdx],
                sudOrders[waveIdx],
              ].filter(Boolean);
              return {
                waveIdx,
                requiredDeliveries: waveIdx * 3,
                isUnlocked: waveIdx < unlockedWaveCount,
                orders: batch,
              };
            });

            const isOrderReady = (o: (typeof dynamicOrders)[number]) => {
              const cd = state.orderCooldowns[o.id] || 0;
              if (cd > nowTs) return false;
              return (Object.entries(o.items) as [CraftedItemId, number][]).every(
                ([cId, qty]) => (state.crafted[cId] || 0) >= qty
              );
            };

            const activeWave = wavesOfThree[selectedOrderWave] || wavesOfThree[0];
            const nextLockedWave = wavesOfThree.find((w) => !w.isUnlocked);
            const nextUnlockTarget = nextLockedWave
              ? nextLockedWave.requiredDeliveries
              : 9;
            const waveProgressPct = nextLockedWave
              ? Math.min(
                  100,
                  Math.round(
                    ((totalDelivered - (nextUnlockTarget - 3)) / 3) * 100
                  )
                )
              : 100;

            const activeWaveOrders = [...activeWave.orders].sort((a, b) => {
              if (orderSortBy === 'distance_asc') {
                return a.distanceKm - b.distanceKm;
              }
              if (orderSortBy === 'distance_desc') {
                return b.distanceKm - a.distanceKm;
              }
              const rewardA = calculateOrderReward(
                a,
                state.factories[a.region] || 1
              ).totalTnd;
              const rewardB = calculateOrderReward(
                b,
                state.factories[b.region] || 1
              ).totalTnd;
              return rewardB - rewardA;
            });

            const remainingForActiveWave = Math.max(
              0,
              activeWave.requiredDeliveries - totalDelivered
            );

            return (
              <div className="rounded-3xl bg-amber-50/95 border-3 border-b-6 border-emerald-800 p-3 shadow-md">
                {/* Title + Dynamic Refresh Button */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-black text-emerald-950 uppercase tracking-wide truncate">
                        {t.ordersTitle}
                      </h3>
                      <span className="shrink-0 text-[10px] font-black text-emerald-950 bg-lime-300 px-1.5 py-0.5 rounded-lg border border-emerald-700">
                        3 / 3
                      </span>
                      <span className="shrink-0 text-[11px] font-extrabold text-amber-900 bg-amber-200 px-1.5 py-0.5 rounded-lg border border-amber-400">
                        {t.demoBadge}
                      </span>
                    </div>
                    <p className="text-[11px] font-extrabold text-emerald-800">
                      {t.waveSubtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => dispatch({ type: 'REFRESH_ORDERS' })}
                    className="btn-game shrink-0 min-h-[38px] px-2.5 py-1 rounded-xl bg-gradient-to-b from-sky-400 to-blue-600 border-b-3 border-blue-900 text-white text-xs font-black flex items-center gap-1 shadow-sm"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M20 11A8 8 0 0 0 6.3 6.3L4 8.5M4 4v4.5h4.5M4 13a8 8 0 0 0 13.7 4.7L20 15.5M20 20v-4.5h-4.5"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{t.refreshOrdersBtn}</span>
                  </button>
                </div>

                {/* Éco-Hub Béja Distance Explanation Banner */}
                <div className="mb-2.5 rounded-2xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 px-3 py-2 text-white border-b-3 border-emerald-950 flex items-center gap-2 shadow-inner">
                  <div className="shrink-0 w-8 h-8 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center font-black shadow">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 21C16 16.8 19 13.4 19 9.5A7 7 0 1 0 5 9.5C5 13.4 8 16.8 12 21Z"
                        fill="#f59e0b"
                        stroke="#78350f"
                        strokeWidth="2.2"
                      />
                      <circle cx="12" cy="9.5" r="2.5" fill="#fffbeb" />
                    </svg>
                  </div>
                  <p className="text-xs font-extrabold leading-snug text-emerald-50">
                    {t.hubOriginBanner}
                  </p>
                </div>

                {/* Progressive 3-by-3 Wave Unlock Progress Bar */}
                <div className="mb-2.5 rounded-2xl bg-white border-2 border-emerald-700/40 px-3 py-2 shadow-sm">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-black text-emerald-950 mb-1">
                    <span>
                      {nextLockedWave
                        ? t.waveProgressHint
                            .replace('{count}', String(totalDelivered))
                            .replace('{target}', String(nextUnlockTarget))
                        : t.allWavesUnlocked}
                    </span>
                    <span className="shrink-0 px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-300 tabular-nums">
                      {unlockedWaveCount * 3} / 12
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-amber-100 border border-amber-300 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-lime-400 to-emerald-600 transition-all duration-300"
                      style={{ width: `${waveProgressPct}%` }}
                    />
                  </div>
                </div>

                {/* 4 Waves of 3 Commands Selector Tabs (3 par 3) */}
                <div className="grid grid-cols-4 gap-1.5 mb-2">
                  {wavesOfThree.map((wave) => {
                    const isSelected = selectedOrderWave === wave.waveIdx;
                    const readyInWave = wave.orders.filter(isOrderReady).length;
                    return (
                      <button
                        key={wave.waveIdx}
                        type="button"
                        onClick={() => {
                          sound.playTap();
                          setSelectedOrderWave(wave.waveIdx);
                        }}
                        className={`btn-game relative min-h-[42px] rounded-xl border-b-3 px-2 py-1 text-xs font-black flex flex-col items-center justify-center transition-all ${
                          isSelected
                            ? wave.isUnlocked
                              ? 'bg-emerald-600 border-emerald-900 text-white shadow-sm'
                              : 'bg-slate-700 border-slate-950 text-white shadow-sm'
                            : wave.isUnlocked
                            ? 'bg-white border-amber-300 text-emerald-950'
                            : 'bg-slate-200/90 border-slate-400 text-slate-600'
                        }`}
                      >
                        <div className="flex items-center gap-1">
                          {!wave.isUnlocked && <LockIcon size={12} />}
                          <span>
                            {t.waveLabel} {wave.waveIdx + 1}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-extrabold ${
                            isSelected
                              ? 'text-emerald-100'
                              : wave.isUnlocked
                              ? 'text-emerald-700'
                              : 'text-slate-500'
                          }`}
                        >
                          {wave.isUnlocked
                            ? `3 villes · ${readyInWave} prête(s)`
                            : `${wave.requiredDeliveries} livr.`}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Sort By Distance / Reward Pills for the 3 Active Wave Commands */}
                <div className="grid grid-cols-3 gap-1.5 mb-2.5">
                  {(
                    [
                      { id: 'distance_asc', label: t.sortDistanceAsc },
                      { id: 'distance_desc', label: t.sortDistanceDesc },
                      { id: 'reward_desc', label: t.sortRewardDesc },
                    ] as const
                  ).map((sortOpt) => {
                    const active = orderSortBy === sortOpt.id;
                    return (
                      <button
                        key={sortOpt.id}
                        type="button"
                        onClick={() => {
                          sound.playTap();
                          setOrderSortBy(sortOpt.id);
                        }}
                        className={`btn-game min-h-[34px] rounded-xl border-b-2 px-2 py-1 text-[11px] font-black transition-all ${
                          active
                            ? 'bg-amber-400 border-amber-700 text-amber-950 shadow-sm'
                            : 'bg-amber-100/80 border-amber-300 text-amber-900'
                        }`}
                      >
                        {sortOpt.label}
                      </button>
                    );
                  })}
                </div>

                {/* Locked Wave Notice Banner if user inspects a future batch of 3 commands */}
                {!activeWave.isUnlocked && (
                  <div className="mb-2.5 rounded-2xl bg-slate-800 border-b-4 border-slate-950 px-3 py-2 text-white flex items-center gap-2 shadow">
                    <div className="shrink-0 w-7 h-7 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center">
                      <LockIcon size={16} />
                    </div>
                    <p className="text-xs font-extrabold leading-snug text-amber-100">
                      {t.lockedWaveBanner.replace(
                        '{remaining}',
                        String(remainingForActiveWave)
                      )}
                    </p>
                  </div>
                )}

                {/* 3 Commands List for the Selected Wave */}
                <div className="space-y-2.5">
                  {activeWaveOrders.map((order, idx) => {
                    const isWaveUnlocked = activeWave.isUnlocked;
                    const itemEntries = Object.entries(order.items) as [
                      CraftedItemId,
                      number,
                    ][];
                    const primaryCraftedId = itemEntries[0]?.[0] || 'compost';
                    const cooldownUntil = state.orderCooldowns[order.id] || 0;
                    const remainingSec = Math.max(
                      0,
                      Math.ceil((cooldownUntil - nowTs) / 1000)
                    );
                    const onCooldown = remainingSec > 0;
                    const hasAllItems = itemEntries.every(
                      ([cId, qty]) => (state.crafted[cId] || 0) >= qty
                    );
                    const canDeliver =
                      isWaveUnlocked && !onCooldown && hasAllItems;

                    const factoryLvl = state.factories[order.region] || 1;
                    const {
                      baseTnd,
                      distanceBonusTnd,
                      factoryBonusTnd,
                      totalTnd,
                    } = calculateOrderReward(order, factoryLvl);

                    const tierLabel =
                      order.tier === 'major'
                        ? t.tierMajor
                        : order.tier === 'express'
                        ? t.tierExpress
                        : t.tierStandard;

                    const tierColorClass =
                      order.tier === 'major'
                        ? 'bg-purple-100 text-purple-900 border-purple-300'
                        : order.tier === 'express'
                        ? 'bg-sky-100 text-sky-900 border-sky-300'
                        : 'bg-emerald-100 text-emerald-900 border-emerald-300';

                    const distColorClass =
                      order.distanceKm >= 330
                        ? 'bg-rose-100 text-rose-900 border-rose-300'
                        : order.distanceKm >= 160
                        ? 'bg-amber-100 text-amber-950 border-amber-300'
                        : 'bg-teal-100 text-teal-900 border-teal-300';

                    return (
                      <div
                        key={order.id}
                        style={{ animationDelay: `${idx * 90}ms` }}
                        className={`animate-map-rise rounded-2xl border-2 border-b-4 p-2.5 flex items-center justify-between gap-2 shadow-sm transition-all ${
                          !isWaveUnlocked
                            ? 'bg-slate-100/90 border-slate-300 opacity-80'
                            : canDeliver
                            ? 'bg-white border-emerald-500 ring-2 ring-emerald-300/60'
                            : 'bg-white border-amber-300'
                        }`}
                      >
                        <div className="flex items-start gap-2.5 min-w-0 flex-1">
                          <div className="relative shrink-0 mt-0.5">
                            <CraftedProductIcon
                              id={primaryCraftedId}
                              size={42}
                              className="shrink-0"
                            />
                            {itemEntries.length > 1 && (
                              <span className="absolute -bottom-1 -right-1 px-1.5 py-0.2 rounded-md bg-amber-400 border border-amber-800 text-[10px] font-black text-amber-950">
                                +{itemEntries.length - 1}
                              </span>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            {/* City + Distance (km) + Distance Bonus + Tier Ribbon */}
                            <div className="flex flex-wrap items-center gap-1 mb-0.5">
                              <span className="px-1.5 py-0.5 rounded-md bg-emerald-900 text-white text-[11px] font-black">
                                {state.lang === 'fr' ? order.cityFr : order.cityAr}
                              </span>
                              <span
                                className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md border text-[10px] font-black ${distColorClass}`}
                              >
                                <svg
                                  width="11"
                                  height="11"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                >
                                  <path
                                    d="M3 17h18M6 14l3-7h6l3 7"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                                {order.distanceKm} km · +{order.distanceBonusPct}%
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded-md border text-[10px] font-black ${tierColorClass}`}
                              >
                                {tierLabel}
                              </span>
                            </div>

                            <div className="text-sm font-black text-emerald-950 leading-tight">
                              {state.lang === 'fr' ? order.titleFr : order.titleAr}
                            </div>
                            <div className="text-[11px] font-bold text-slate-500 mb-1">
                              {state.lang === 'fr'
                                ? order.clientFr
                                : order.clientAr}
                            </div>

                            {/* Specific Product Requirements */}
                            <div className="flex flex-wrap gap-1.5 my-1">
                              {itemEntries.map(([cId, qty]) => {
                                const rec = RECIPES.find((r) => r.id === cId)!;
                                const have = state.crafted[cId] || 0;
                                const enough = have >= qty;
                                return (
                                  <span
                                    key={cId}
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-xs font-extrabold ${
                                      enough
                                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                        : 'bg-rose-50 border-rose-200 text-rose-900'
                                    }`}
                                  >
                                    <CraftedProductIcon id={cId} size={16} />
                                    <span>
                                      {qty}x{' '}
                                      {state.lang === 'fr'
                                        ? rec.nameFr
                                        : rec.nameAr}
                                    </span>
                                    <span
                                      className={`font-black ${
                                        enough
                                          ? 'text-emerald-700'
                                          : 'text-rose-600'
                                      }`}
                                    >
                                      ({have}/{qty})
                                    </span>
                                  </span>
                                );
                              })}
                            </div>

                            {/* Distance + Factory Reward Breakdown */}
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mt-1 text-xs font-black">
                              <span className="inline-flex items-center gap-0.5 text-amber-700">
                                <CoinIcon size={14} />+{totalTnd} TND
                              </span>
                              <span className="text-[10px] font-extrabold text-amber-900 bg-amber-100 px-1.5 py-0.5 rounded border border-amber-300">
                                {baseTnd} + {distanceBonusTnd} ({t.distanceBonusLabel}) + {factoryBonusTnd} ({t.factoryBonusIncluded})
                              </span>
                              <span className="inline-flex items-center gap-0.5 text-emerald-700">
                                <LeafIcon size={14} />+{order.greenGain}%{' '}
                                {tr[order.region]}
                              </span>
                            </div>
                          </div>
                        </div>

                        {!isWaveUnlocked ? (
                          <div className="shrink-0 px-2.5 py-2 rounded-xl bg-slate-200 border border-slate-400 text-center flex flex-col items-center gap-0.5">
                            <LockIcon size={14} />
                            <div className="text-[10px] font-black text-slate-700">
                              {t.lockedOrderBtn.replace(
                                '{req}',
                                String(activeWave.requiredDeliveries)
                              )}
                            </div>
                          </div>
                        ) : onCooldown ? (
                          <div className="shrink-0 px-2.5 py-2 rounded-xl bg-amber-100 border border-amber-300 text-center">
                            <div className="text-[11px] font-bold text-amber-900">
                              {t.regenerating}
                            </div>
                            <div className="text-xs font-black text-amber-950 tabular-nums">
                              {remainingSec}s
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={!canDeliver}
                            onClick={() => handleDeliver(order.id)}
                            className={`btn-game shrink-0 min-h-[44px] px-3.5 rounded-xl border-b-4 font-black text-xs shadow ${
                              canDeliver
                                ? 'bg-gradient-to-b from-lime-400 to-emerald-600 border-emerald-900 text-white'
                                : 'bg-slate-200 border-slate-400 text-slate-500 cursor-not-allowed'
                            }`}
                          >
                            {t.deliverBtn}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Modal Inspector when any of the 9 Factories / Eco-Stations is tapped */}
      {inspectedRegion && activeFactoryCfg && (
        <div
          onClick={() => {
            setInspectedRegion(null);
            setInspectedFactoryId(null);
          }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/65 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[390px] rounded-3xl bg-amber-50 border-4 border-b-8 border-emerald-800 p-4 shadow-2xl text-slate-900"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2.5">
                <FactoryBuildingArt
                  region={
                    activeMapFactory
                      ? activeMapFactory.visualVariant
                      : inspectedRegion
                  }
                  level={activeFactoryLevel}
                  readyToUpgrade={canUpgrade}
                  size={64}
                  className="shrink-0"
                />
                <div>
                  <span className="text-xs font-black text-emerald-700 uppercase">
                    {activeMapFactory
                      ? `${tr[inspectedRegion]} · ${
                          state.lang === 'fr'
                            ? activeMapFactory.cityFr
                            : activeMapFactory.cityAr
                        }`
                      : state.lang === 'fr'
                      ? activeFactoryCfg.locationFr
                      : activeFactoryCfg.locationAr}
                  </span>
                  <h3 className="text-base font-black text-emerald-950 leading-tight">
                    {activeMapFactory
                      ? state.lang === 'fr'
                        ? activeMapFactory.nameFr
                        : activeMapFactory.nameAr
                      : state.lang === 'fr'
                      ? activeFactoryCfg.nameFr
                      : activeFactoryCfg.nameAr}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  sound.playTap();
                  setInspectedRegion(null);
                  setInspectedFactoryId(null);
                }}
                aria-label="Close"
                className="btn-game min-w-[44px] min-h-[44px] rounded-xl bg-amber-200 text-amber-950 flex items-center justify-center shrink-0"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {/* Switcher between the 3 Factories within the Inspected Region */}
            <div className="grid grid-cols-3 gap-1.5 mb-2.5">
              {ATELIER_MAP_FACTORIES.filter(
                (f) => f.region === inspectedRegion
              ).map((fac) => {
                const isCurrentFac = activeMapFactory?.id === fac.id;
                return (
                  <button
                    key={fac.id}
                    type="button"
                    onClick={() => {
                      sound.playTap();
                      setInspectedFactoryId(fac.id);
                    }}
                    className={`btn-game min-h-[34px] rounded-xl border-b-2 px-2 py-1 text-[11px] font-black truncate ${
                      isCurrentFac
                        ? 'bg-emerald-700 border-emerald-950 text-white shadow-sm'
                        : 'bg-white border-amber-300 text-emerald-950'
                    }`}
                  >
                    {state.lang === 'fr' ? fac.cityFr : fac.cityAr}
                  </button>
                );
              })}
            </div>

            {/* 3-Level Visual Evolution Strip (Lv.1 -> Lv.2 -> Lv.3) */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[1, 2, 3].map((lvlStep) => {
                const isCurrent = activeFactoryLevel === lvlStep;
                const isUnlocked = activeFactoryLevel >= lvlStep;
                const isNextReady =
                  lvlStep === activeFactoryLevel + 1 && canUpgrade;

                return (
                  <div
                    key={lvlStep}
                    className={`relative rounded-2xl border-2 p-1.5 flex flex-col items-center text-center ${
                      isCurrent
                        ? 'bg-emerald-100 border-emerald-600 shadow-sm'
                        : isNextReady
                        ? 'bg-amber-100/90 border-amber-500'
                        : isUnlocked
                        ? 'bg-white border-emerald-200'
                        : 'bg-slate-100/80 border-slate-300 opacity-75'
                    }`}
                  >
                    {isNextReady && (
                      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-amber-400 animate-upgrade-glow" />
                    )}
                    <FactoryBuildingArt
                      region={
                        activeMapFactory
                          ? activeMapFactory.visualVariant
                          : inspectedRegion
                      }
                      level={lvlStep}
                      readyToUpgrade={isNextReady}
                      size={54}
                    />
                    <span className="text-[11px] font-black text-emerald-950 mt-0.5">
                      {t.factoryLevel} {lvlStep}
                    </span>
                    <span className="text-[10px] font-extrabold text-emerald-700">
                      +{lvlStep * 10}% TND
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mb-3 flex items-center justify-between bg-white rounded-2xl p-2.5 border-2 border-amber-300">
              <div>
                <div className="text-xs font-bold text-slate-500">
                  {t.produces}
                </div>
                <div className="text-sm font-black text-emerald-950">
                  {activeMapFactory
                    ? state.lang === 'fr'
                      ? activeMapFactory.producesFr
                      : activeMapFactory.producesAr
                    : state.lang === 'fr'
                    ? activeFactoryCfg.producesFr
                    : activeFactoryCfg.producesAr}
                </div>
              </div>
              <span className="px-3 py-1 rounded-xl bg-emerald-700 text-white font-black text-xs shrink-0">
                {t.factoryLevel} {activeFactoryLevel}/3
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 bg-emerald-100 border-2 border-emerald-300 rounded-2xl px-3 py-2.5">
              <div>
                <div className="text-xs font-bold text-emerald-900">
                  {t.payoutBonus} ({tr[inspectedRegion]})
                </div>
                <div className="text-base font-black text-emerald-700">
                  +{activeFactoryLevel * 10}% TND
                </div>
              </div>

              {activeFactoryLevel >= 3 ? (
                <span className="px-3 py-2 rounded-xl bg-emerald-700 text-white font-black text-xs">
                  {t.maxLevel}
                </span>
              ) : (
                <button
                  type="button"
                  disabled={!canUpgrade}
                  onClick={() =>
                    dispatch({
                      type: 'UPGRADE_FACTORY',
                      region: inspectedRegion,
                    })
                  }
                  className={`btn-game relative min-h-[44px] px-4 rounded-xl border-b-4 font-black text-xs flex items-center gap-1.5 shadow ${
                    canUpgrade
                      ? 'bg-gradient-to-b from-amber-400 to-orange-500 border-amber-800 text-white'
                      : 'bg-slate-200 border-slate-400 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {canUpgrade && (
                    <span className="pointer-events-none absolute -inset-1 rounded-2xl ring-2 ring-amber-300 animate-upgrade-glow" />
                  )}
                  <span>{t.upgradeFor}</span>
                  <CoinIcon size={16} />
                  <span>{upgradeCost} TND</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
