import React, { useMemo, useState } from 'react';
import {
  ItemCategoryRow,
  RULE_TEXTS,
  WASTE_ITEMS,
  WasteItem,
} from '../data/items';
import {
  BinIcon,
  CheckBadgeIcon,
  CoinIcon,
  FlameIcon,
  LeafIcon,
  LockIcon,
  PlayIcon,
  StarIcon,
  WarningIcon,
} from '../art/icons';
import { WasteItemArt } from '../art/wasteArt';
import { sound } from '../audio/sound';
import { STRINGS } from '../i18n/strings';
import { BoosterType, MegaProjectId, formatTndNumber, useGame } from '../store/gameStore';

const NATIONAL_MEGA_PROJECTS: Array<{
  id: MegaProjectId;
  region: 'nord' | 'centre' | 'sud';
  costTnd: number;
  greenBoost: number;
  titleFr: string;
  titleAr: string;
  descFr: string;
  descAr: string;
  badgeColor: string;
}> = [
  {
    id: 'bizerte_marine',
    region: 'nord',
    costTnd: 400,
    greenBoost: 12,
    titleFr: 'Navire Éco-Lagune de Bizerte',
    titleAr: 'سفينة تنظيف بحيرة بنزرت',
    descFr: 'Dépollue les côtes du Nord et ajoute un navire solaire sur la carte.',
    descAr: 'تنظف سواحل الشمال وتضيف سفينة شمسية على الخريطة.',
    badgeColor: 'from-sky-500 to-blue-700 border-blue-950',
  },
  {
    id: 'kairouan_green',
    region: 'centre',
    costTnd: 600,
    greenBoost: 15,
    titleFr: 'Ceinture Verte d’Oliviers à Kairouan',
    titleAr: 'الحزام الأخضر للزيتون بالقيروان',
    descFr: 'Reboise le Centre avec 5 000 oliviers bio sur la carte.',
    descAr: 'تشجير الوسط بـ 5000 شجرة زيتون على الخريطة.',
    badgeColor: 'from-lime-500 to-emerald-700 border-emerald-950',
  },
  {
    id: 'tozeur_solar',
    region: 'sud',
    costTnd: 800,
    greenBoost: 18,
    titleFr: 'Centrale Solaire Sahara de Tozeur',
    titleAr: 'محطة الطاقة الشمسية بتوزر',
    descFr: 'Alimente les oasis du Sud en énergie propre sur la carte.',
    descAr: 'تزود واحات الجنوب بالطاقة النظيفة على الخريطة.',
    badgeColor: 'from-amber-400 to-orange-600 border-amber-950',
  },
];

export const StockScreen: React.FC = () => {
  const { state, dispatch } = useGame();
  const [selectedItem, setSelectedItem] = useState<WasteItem | null>(null);
  const [subView, setSubView] = useState<'boutique' | 'guide'>('boutique');
  const [regionFilter, setRegionFilter] = useState<'all' | 'nord' | 'centre' | 'sud'>('all');

  const t = STRINGS[state.lang].stock;
  const tb = STRINGS[state.lang].bins;
  const tr = STRINGS[state.lang].regions;
  const ta = STRINGS[state.lang].arcade;

  const unlockedCount = state.unlockedItems.length;
  const totalCount = WASTE_ITEMS.length; // 62 items (44 + 18 traditional regional specialties)
  const builtMega = state.megaProjects || [];

  const rows: Array<{
    key: ItemCategoryRow;
    iconBin: 'PLASTIQUE' | 'PAPIER' | 'VERRE' | 'ORGANIQUE';
    headerBg: string;
  }> = [
    {
      key: 'PLASTIQUE',
      iconBin: 'PLASTIQUE',
      headerBg: 'from-red-500 to-red-600 border-red-900',
    },
    {
      key: 'PAPIER',
      iconBin: 'PAPIER',
      headerBg: 'from-blue-500 to-blue-600 border-blue-900',
    },
    {
      key: 'VERRE',
      iconBin: 'VERRE',
      headerBg: 'from-emerald-500 to-emerald-600 border-emerald-900',
    },
    {
      key: 'ORGANIQUE_ANTI_GASPI',
      iconBin: 'ORGANIQUE',
      headerBg: 'from-amber-600 to-amber-800 border-amber-950',
    },
  ];

  const handleStartTraining = () => {
    sound.playFanfare();
    dispatch({ type: 'START_GAME', mode: 'training', region: 'nord' });
  };

  // Compute total recycled items for Plastic, Paper, and Glass from analytics history + stock + crafted recipes
  const recyclingStats = useMemo(() => {
    const analyticsCounts: Record<'PLASTIQUE' | 'PAPIER' | 'VERRE', number> = {
      PLASTIQUE: 0,
      PAPIER: 0,
      VERRE: 0,
    };

    state.analytics.forEach((ev) => {
      if (!ev.correct) return;
      if (
        ev.binChosen === 'PLASTIQUE' ||
        ev.binChosen === 'PAPIER' ||
        ev.binChosen === 'VERRE'
      ) {
        analyticsCounts[ev.binChosen] += 1;
      }
    });

    const plasticTotal = Math.max(
      analyticsCounts.PLASTIQUE,
      (state.stock.PLASTIQUE || 0) + (state.crafted.granules || 0) * 5
    );
    const paperTotal = Math.max(
      analyticsCounts.PAPIER,
      (state.stock.PAPIER || 0) + (state.crafted.ecopack || 0) * 3
    );
    const glassTotal = Math.max(
      analyticsCounts.VERRE,
      (state.stock.VERRE || 0) + (state.crafted.ecopack || 0) * 3
    );

    const categories = [
      {
        key: 'PLASTIQUE' as const,
        label: tb.PLASTIQUE,
        count: plasticTotal,
        inStock: state.stock.PLASTIQUE || 0,
        barGradient: 'from-rose-400 via-red-500 to-red-600',
        badgeBg: 'bg-red-100 text-red-900 border-red-300',
        hexColor: '#ef4444',
        hexLight: '#fca5a5',
      },
      {
        key: 'PAPIER' as const,
        label: tb.PAPIER,
        count: paperTotal,
        inStock: state.stock.PAPIER || 0,
        barGradient: 'from-sky-400 via-blue-500 to-blue-600',
        badgeBg: 'bg-blue-100 text-blue-900 border-blue-300',
        hexColor: '#3b82f6',
        hexLight: '#93c5fd',
      },
      {
        key: 'VERRE' as const,
        label: tb.VERRE,
        count: glassTotal,
        inStock: state.stock.VERRE || 0,
        barGradient: 'from-lime-400 via-emerald-500 to-green-600',
        badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
        hexColor: '#10b981',
        hexLight: '#6ee7b7',
      },
    ];

    const maxCount = Math.max(10, ...categories.map((c) => c.count));
    const grandTotal = plasticTotal + paperTotal + glassTotal;

    return { categories, maxCount, grandTotal };
  }, [state.analytics, state.stock, state.crafted, tb]);

  return (
    <div className="relative flex-1 w-full h-full flex flex-col overflow-hidden bg-gradient-to-b from-amber-100 via-amber-50 to-emerald-100 text-slate-900">
      {/* Top 2-Tab Switcher: Projets & Boutique TND vs Guide du Tri (44) + Entraînement */}
      <div className="shrink-0 px-3 pt-2 pb-1.5 flex items-center justify-between gap-2 bg-amber-100/90 border-b-2 border-amber-300">
        <div className="flex items-center gap-1.5 flex-1">
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              setSubView('boutique');
            }}
            className={`btn-game flex-1 min-h-[40px] px-2.5 rounded-2xl border-b-4 font-black text-xs flex items-center justify-center gap-1 shadow ${
              subView === 'boutique'
                ? 'bg-gradient-to-b from-amber-400 to-orange-500 border-amber-900 text-white'
                : 'bg-white border-amber-300 text-amber-950'
            }`}
          >
            <CoinIcon size={15} />
            <span>
              {state.lang === 'fr'
                ? `Projets TND (${builtMega.length}/3)`
                : `مشاريع (${builtMega.length}/3)`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playTap();
              setSubView('guide');
            }}
            className={`btn-game flex-1 min-h-[40px] px-2.5 rounded-2xl border-b-4 font-black text-xs flex items-center justify-center gap-1 shadow ${
              subView === 'guide'
                ? 'bg-gradient-to-b from-sky-400 to-blue-600 border-blue-900 text-white'
                : 'bg-white border-amber-300 text-slate-800'
            }`}
          >
            <span>
              {state.lang === 'fr'
                ? `Guide (${unlockedCount}/${totalCount})`
                : `الدليل (${unlockedCount}/${totalCount})`}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleStartTraining}
          className="btn-game shrink-0 min-h-[40px] px-3 rounded-2xl bg-gradient-to-b from-lime-400 to-emerald-600 border-b-4 border-emerald-900 text-white font-black text-xs flex items-center gap-1 shadow"
        >
          <PlayIcon size={14} />
          <span>{t.trainingBtn}</span>
        </button>
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-3 pt-2 pb-24 space-y-3">
        {subView === 'boutique' && (
          <>
            {/* SECTION A: 3 NATIONAL MEGA-PROJECTS TO SPEND DINARS ON */}
            <section className="rounded-3xl bg-amber-50/95 border-3 border-b-6 border-emerald-800 p-3 shadow-md space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-black text-emerald-950">
                    {state.lang === 'fr'
                      ? 'Grands Projets Nationaux (Carte 3D)'
                      : 'المشاريع الوطنية الكبرى (الخريطة)'}
                  </h3>
                  <p className="text-[11px] font-bold text-slate-600">
                    {state.lang === 'fr'
                      ? 'Investis tes Dinars pour ajouter des monuments écologiques sur la carte !'
                      : 'استثمر ديناراتك لإضافة مشاريع بيئية على خريطة تونس !'}
                  </p>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-xl bg-amber-200 border border-amber-500 text-xs font-black text-amber-950 tabular-nums">
                  {formatTndNumber(state.dinars)} TND
                </span>
              </div>

              <div className="space-y-2">
                {NATIONAL_MEGA_PROJECTS.map((proj) => {
                  const isBuilt = builtMega.includes(proj.id);
                  const canAfford = state.dinars >= proj.costTnd;

                  return (
                    <div
                      key={proj.id}
                      className={`rounded-2xl border-2 border-b-4 p-3 flex items-center justify-between gap-2.5 ${
                        isBuilt
                          ? 'bg-emerald-50 border-emerald-500'
                          : 'bg-white border-amber-300'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span
                            className={`px-2 py-0.5 rounded-lg bg-gradient-to-b ${proj.badgeColor} text-white text-[10px] font-black`}
                          >
                            {tr[proj.region]} +{proj.greenBoost}%
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-black text-amber-700">
                            <StarIcon size={12} />+3
                          </span>
                        </div>
                        <h4 className="text-xs font-black text-slate-900">
                          {state.lang === 'fr' ? proj.titleFr : proj.titleAr}
                        </h4>
                        <p className="text-[11px] font-bold text-slate-600 leading-snug">
                          {state.lang === 'fr' ? proj.descFr : proj.descAr}
                        </p>
                      </div>

                      {isBuilt ? (
                        <div className="shrink-0 px-3 py-2 rounded-xl bg-emerald-100 border border-emerald-400 text-emerald-900 font-black text-xs flex items-center gap-1">
                          <CheckBadgeIcon size={15} />
                          <span>{state.lang === 'fr' ? 'Construit' : 'مبني'}</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={!canAfford}
                          onClick={() =>
                            dispatch({
                              type: 'BUY_MEGA_PROJECT',
                              projectId: proj.id,
                              region: proj.region,
                              costTnd: proj.costTnd,
                              greenBoost: proj.greenBoost,
                            })
                          }
                          className={`btn-game shrink-0 min-h-[42px] px-3 rounded-xl border-b-4 font-black text-xs flex items-center gap-1 shadow ${
                            canAfford
                              ? 'bg-gradient-to-b from-amber-300 to-orange-500 border-amber-900 text-amber-950'
                              : 'bg-slate-200 border-slate-400 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          <CoinIcon size={14} />
                          <span>{formatTndNumber(proj.costTnd)} TND</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* SECTION B: ARCADE ECO-BOOSTERS REFILL SHOP */}
            <section className="rounded-3xl bg-white/95 border-3 border-b-6 border-amber-600 p-3 shadow-md">
              <div className="flex items-center gap-1.5 mb-2">
                <FlameIcon size={18} />
                <h3 className="text-sm font-black text-amber-950">
                  {state.lang === 'fr'
                    ? 'Recharge Boosters Arcade'
                    : 'شحن معززات الفرز'}
                </h3>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    {
                      id: 'magnet' as BoosterType,
                      label: ta.boosterMagnet,
                      cost: 40,
                      charges: state.boosters?.magnet || 0,
                    },
                    {
                      id: 'slowmo' as BoosterType,
                      label: ta.boosterSlowmo,
                      cost: 35,
                      charges: state.boosters?.slowmo || 0,
                    },
                    {
                      id: 'shield' as BoosterType,
                      label: ta.boosterShield,
                      cost: 45,
                      charges: state.boosters?.shield || 0,
                    },
                  ] as const
                ).map((b) => {
                  const canAfford = state.dinars >= b.cost;
                  return (
                    <div
                      key={b.id}
                      className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-2 flex flex-col items-center justify-between text-center"
                    >
                      <span className="text-[11px] font-black text-slate-900 truncate w-full">
                        {b.label}
                      </span>
                      <span className="my-1 px-2 py-0.5 rounded-lg bg-emerald-100 border border-emerald-400 text-xs font-black text-emerald-950">
                        x{b.charges}
                      </span>
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() =>
                          dispatch({
                            type: 'BUY_BOOSTER_CHARGE',
                            booster: b.id,
                            costTnd: b.cost,
                          })
                        }
                        className={`btn-game w-full min-h-[34px] rounded-xl border-b-3 font-black text-[11px] flex items-center justify-center gap-1 ${
                          canAfford
                            ? 'bg-gradient-to-b from-lime-400 to-emerald-600 border-emerald-950 text-white'
                            : 'bg-slate-200 border-slate-400 text-slate-500'
                        }`}
                      >
                        <CoinIcon size={12} />
                        <span>+{b.cost} TND</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {subView === 'guide' && (
          <>
            {/* RECYCLING STATISTICS SECTION (Plastic, Paper, Glass Bar Chart) */}
            <section className="rounded-3xl bg-white/95 border-3 border-b-6 border-emerald-700 p-3 shadow-md">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <LeafIcon size={18} />
                <h3 className="text-sm font-black text-emerald-950 truncate">
                  {t.statsTitle}
                </h3>
              </div>
              <p className="text-[11px] font-bold text-slate-600 leading-snug">
                {t.statsSubtitle}
              </p>
            </div>
            <div className="shrink-0 rounded-2xl bg-emerald-100 border-2 border-emerald-400 px-2.5 py-1 text-center">
              <div className="text-[9px] font-extrabold text-emerald-800 uppercase">
                {t.statsTotalLabel}
              </div>
              <div className="text-sm font-black text-emerald-950 tabular-nums">
                {recyclingStats.grandTotal}
              </div>
            </div>
          </div>

          {/* Visual Vertical & Horizontal Bar Chart for Plastic, Paper, Glass */}
          <div className="rounded-2xl bg-amber-50/90 border-2 border-amber-200 p-3 space-y-2.5">
            {recyclingStats.categories.map((cat) => {
              const widthPct =
                cat.count > 0
                  ? Math.max(
                      8,
                      Math.round((cat.count / recyclingStats.maxCount) * 100)
                    )
                  : 4;

              return (
                <div key={cat.key} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1.5 font-black text-slate-900">
                      <BinIcon bin={cat.key} size={16} />
                      <span>{cat.label}</span>
                    </div>
                    <div className="flex items-center gap-1.5 tabular-nums">
                      <span className="text-[10px] font-bold text-slate-500">
                        {t.statsInStockLabel}: {cat.inStock}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-lg border text-xs font-black ${cat.badgeBg}`}
                      >
                        {cat.count} {t.statsItemsUnit}
                      </span>
                    </div>
                  </div>

                  {/* Bar Track */}
                  <div className="w-full h-4 rounded-full bg-slate-200/90 border border-slate-300 p-0.5 overflow-hidden shadow-inner">
                    <div
                      className={`relative h-full rounded-full bg-gradient-to-r ${cat.barGradient} transition-all duration-500`}
                      style={{ width: `${widthPct}%` }}
                    >
                      <div className="absolute inset-x-0 top-0 h-1 bg-white/40 rounded-full" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Regional Traditional Products Filter Pills */}
        <section className="rounded-2xl bg-amber-50/95 border-2 border-amber-400 p-2 flex items-center justify-between gap-1.5">
          {(
            [
              {
                id: 'all' as const,
                label: state.lang === 'fr' ? `Tous (${totalCount})` : `الكل (${totalCount})`,
              },
              {
                id: 'nord' as const,
                label: state.lang === 'fr' ? 'Trad. Nord (6)' : 'تقليدي الشمال (6)',
              },
              {
                id: 'centre' as const,
                label: state.lang === 'fr' ? 'Trad. Centre (6)' : 'تقليدي الوسط (6)',
              },
              {
                id: 'sud' as const,
                label: state.lang === 'fr' ? 'Trad. Sud (6)' : 'تقليدي الجنوب (6)',
              },
            ]
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                sound.playTap();
                setRegionFilter(f.id);
              }}
              className={`btn-game flex-1 min-h-[34px] px-1.5 rounded-xl border-b-2 text-[10px] font-black transition ${
                regionFilter === f.id
                  ? 'bg-emerald-600 border-emerald-950 text-white shadow'
                  : 'bg-white border-amber-300 text-amber-950'
              }`}
            >
              {f.label}
            </button>
          ))}
        </section>

        {rows.map((row) => {
          const items = WASTE_ITEMS.filter(
            (i) =>
              i.categoryRow === row.key &&
              (regionFilter === 'all' || i.regionSpecialty === regionFilter)
          );
          if (items.length === 0) return null;
          const rowUnlocked = items.filter((i) =>
            state.unlockedItems.includes(i.id)
          ).length;

          return (
            <section
              key={row.key}
              className="rounded-3xl bg-amber-50/95 border-2 border-b-4 border-amber-400 p-2.5 shadow-sm"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-xl bg-gradient-to-b ${row.headerBg} border-b-2 flex items-center justify-center`}
                  >
                    <BinIcon bin={row.iconBin} size={18} />
                  </div>
                  <h3 className="text-xs font-black text-slate-900">
                    {t.categories[row.key]}
                  </h3>
                </div>
                <span className="text-xs font-black text-amber-900 tabular-nums">
                  {rowUnlocked} / {items.length}
                </span>
              </div>

              {/* Horizontal Scrollable / Grid Cards */}
              <div className="grid grid-cols-3 gap-2">
                {items.map((item) => {
                  const isUnlocked = state.unlockedItems.includes(item.id);
                  const isSpecial = item.isTrap || item.isSave;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        sound.playTap();
                        setSelectedItem(item);
                      }}
                      className={`btn-game relative rounded-2xl border-2 border-b-4 p-2 flex flex-col items-center text-center transition ${
                        isSpecial
                          ? 'bg-gradient-to-b from-amber-100 to-yellow-200 border-amber-500'
                          : isUnlocked
                          ? 'bg-white border-amber-300'
                          : 'bg-slate-200/80 border-slate-300'
                      }`}
                    >
                      {/* Top-right status icon: Check or Lock, plus Warning badge for trap/bread */}
                      <div className="w-full flex items-center justify-between mb-0.5">
                        {isSpecial ? (
                          <WarningIcon size={16} />
                        ) : item.regionSpecialty ? (
                          <span className="px-1.5 py-0.2 rounded bg-amber-200 border border-amber-500 text-[8px] font-black uppercase text-amber-950">
                            {tr[item.regionSpecialty]}
                          </span>
                        ) : (
                          <span className="w-4" />
                        )}
                        {isUnlocked ? (
                          <CheckBadgeIcon size={16} />
                        ) : (
                          <LockIcon size={16} />
                        )}
                      </div>

                      <WasteItemArt
                        template={item.template}
                        size={48}
                        silhouette={!isUnlocked}
                      />

                      <div className="mt-1 text-[11px] font-black text-slate-900 leading-tight line-clamp-2">
                        {isUnlocked
                          ? state.lang === 'fr'
                            ? item.nameFr
                            : item.nameAr
                          : t.lockedName}
                      </div>

                      {isSpecial && (
                        <span className="mt-1 text-[10px] font-black text-amber-950 bg-amber-300/80 px-1.5 py-0.5 rounded-md">
                          {item.isTrap ? t.trapBadge : t.saveBadge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
          </>
        )}
      </div>

      {/* Item Rule Detail Modal */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] rounded-3xl bg-amber-50 border-4 border-b-8 border-emerald-700 p-4 text-center text-slate-900 shadow-2xl"
          >
            {(() => {
              const isUnlocked = state.unlockedItems.includes(selectedItem.id);
              return (
                <>
                  <div className="flex justify-center mb-2">
                    <div className="bg-white rounded-3xl p-3 border-2 border-amber-300 shadow-inner">
                      <WasteItemArt
                        template={selectedItem.template}
                        size={80}
                        silhouette={!isUnlocked}
                      />
                    </div>
                  </div>

                  <h3 className="text-base font-black text-emerald-950 mb-1">
                    {isUnlocked
                      ? state.lang === 'fr'
                        ? selectedItem.nameFr
                        : selectedItem.nameAr
                      : t.lockedName}
                  </h3>

                  {isUnlocked && (
                    <p className="text-xs font-bold text-slate-500 mb-2">
                      {state.lang === 'fr'
                        ? selectedItem.nameAr
                        : selectedItem.nameFr}
                    </p>
                  )}

                  {isUnlocked ? (
                    <>
                      <div className="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-3 py-1 rounded-xl font-black text-xs mb-3">
                        <BinIcon bin={selectedItem.bin} size={16} />
                        <span>{tb[selectedItem.bin]}</span>
                      </div>
                      <div className="rounded-2xl bg-white border-2 border-amber-300 p-3 mb-4 text-xs font-extrabold text-amber-950 leading-relaxed">
                        {RULE_TEXTS[selectedItem.ruleKey][state.lang]}
                      </div>
                    </>
                  ) : (
                    <div className="rounded-2xl bg-slate-200 border-2 border-slate-300 p-3 mb-4 text-xs font-bold text-slate-700">
                      {t.lockedRule}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      sound.playTap();
                      setSelectedItem(null);
                    }}
                    className="btn-game w-full min-h-[44px] rounded-2xl bg-gradient-to-b from-lime-400 to-emerald-600 border-b-4 border-emerald-900 text-white font-black text-sm"
                  >
                    OK
                  </button>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
