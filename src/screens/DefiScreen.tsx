import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ACHIEVEMENTS,
  AchievementCategory,
  AchievementConfig,
  AchievementId,
  BinType,
  DEMO_TEAMS,
  RULE_TEXTS,
  WASTE_ITEMS,
  WasteItem,
} from '../data/items';
import {
  BoosterType,
  DailyMissionId,
  getAchievementProgress,
  useGame,
} from '../store/gameStore';
import { STRINGS } from '../i18n/strings';
import {
  AchievementBadgeIcon,
  BinIcon,
  CheckBadgeIcon,
  CoinIcon,
  FlameIcon,
  LeafIcon,
  StarIcon,
  TrophyTabIcon,
  WarningIcon,
} from '../art/icons';
import { WasteItemArt } from '../art/wasteArt';
import { ZitounaMascot } from '../art/zitouna';
import { sound } from '../audio/sound';

interface QuizQuestion {
  item: WasteItem;
  options: BinType[];
}

const ALL_BINS: BinType[] = [
  'PLASTIQUE',
  'PAPIER',
  'VERRE',
  'ORGANIQUE',
  'SAUVER',
];

function buildQuizQuestions(phase: 'before' | 'after'): QuizQuestion[] {
  const trap = WASTE_ITEMS.find((i) => i.isTrap)!;
  const bread = WASTE_ITEMS.find((i) => i.isSave)!;
  const others = WASTE_ITEMS.filter((i) => !i.isTrap && !i.isSave);

  // Deterministic or shuffled selection of 8 other items + trap + bread = 10 questions
  const pool = [...others].sort(() => (phase === 'after' ? -1 : 1) * (Math.random() - 0.5));
  const selected = [trap, bread, ...pool.slice(0, 8)];

  // Shuffle order differently for Avant vs Après
  const ordered = selected.sort(() => Math.random() - 0.5);

  return ordered.map((item) => {
    const distractors = ALL_BINS.filter((b) => b !== item.bin)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [item.bin, ...distractors].sort(() => Math.random() - 0.5);
    return { item, options };
  });
}

export const DefiScreen: React.FC = () => {
  const { state, dispatch } = useGame();
  const [subTab, setSubTab] = useState<
    'achievements' | 'houma' | 'quiz' | 'analytics'
  >('achievements');
  const [badgeFilter, setBadgeFilter] = useState<
    'all' | 'ready' | 'unlocked' | AchievementCategory
  >('all');
  const [justClaimed, setJustClaimed] = useState<AchievementConfig | null>(
    null
  );
  const [teamInput, setTeamInput] = useState(state.teamCode);
  const [binCodeInput, setBinCodeInput] = useState('BORNE-ISET-02');
  const [binToast, setBinToast] = useState<string | null>(null);
  const [csvExported, setCsvExported] = useState(false);

  // Recycling Action Tier Progress Bar & Celebratory Tier-Up State
  const [bonusEcoActions, setBonusEcoActions] = useState(0);
  const [celebratingTier, setCelebratingTier] = useState<number | null>(null);
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [certDownloaded, setCertDownloaded] = useState(false);

  // Quiz state
  const [activeQuizPhase, setActiveQuizPhase] = useState<'before' | 'after' | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<BinType | null>(null);

  const t = STRINGS[state.lang].defi;
  const tb = STRINGS[state.lang].bins;
  const tr = STRINGS[state.lang].regions;

  const handleRedeemBinCode = (codeToUse?: string) => {
    const clean = (codeToUse ?? binCodeInput).trim().toUpperCase();
    if (!clean) return;
    if ((state.redeemedBinCodes || []).includes(clean)) {
      sound.playError();
      setBinToast(
        state.lang === 'fr'
          ? `Code ${clean} déjà validé ! Essaie un autre code borne.`
          : `الرمز ${clean} مستعمل من قبل ! جرّب رمز حاوية آخر.`
      );
      setTimeout(() => setBinToast(null), 2600);
      return;
    }
    setBinCodeInput(clean);
    dispatch({ type: 'REDEEM_REAL_BIN_CODE', code: clean });
    setBinToast(
      state.lang === 'fr'
        ? `Dépôt réel validé (${clean}) : +200,0 TND · +15 pts Houma · +5 matières !`
        : `تم تأكيد الإيداع الحقيقي (${clean}) : +200 د.ت · +15 نقطة للحومة !`
    );
    setTimeout(() => setBinToast(null), 3200);
  };

  const handleExportMunicipalCsv = () => {
    sound.playCoin();
    try {
      const rows = [
        ['Region', 'Item_ID', 'Bin_Chosen', 'Correct', 'Timestamp'],
        ...state.analytics.map((ev) => [
          ev.region,
          ev.itemId,
          ev.binChosen,
          ev.correct ? 'TRUE' : 'FALSE',
          new Date(ev.ts).toISOString(),
        ]),
      ];
      const csvContent = rows.map((r) => r.join(',')).join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Rapport-Municipal-ANGED-TuniGron.csv';
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      // Fallback for WebView environments
    }
    setCsvExported(true);
    setTimeout(() => setCsvExported(false), 3000);
  };

  // Compute total recycling actions from sorted waste, saved bread, crafted recipes, city deliveries, claimed badges, and interactive eco-boosts
  const TIER_SIZE = 20;
  const craftedTotal =
    state.totalCraftedCount ||
    (state.crafted.compost || 0) +
      (state.crafted.granules || 0) +
      (state.crafted.ecopack || 0);
  const deliveredTotal = state.totalOrdersDelivered || 0;
  const claimedCount = (state.claimedAchievements || []).length;

  const totalRecyclingActions =
    (state.totalSortedCount || 0) +
    (state.dons || 0) * 2 +
    craftedTotal * 3 +
    deliveredTotal * 5 +
    claimedCount * 5 +
    bonusEcoActions;

  const currentTier = Math.floor(totalRecyclingActions / TIER_SIZE) + 1;
  const actionsInCurrentTier = totalRecyclingActions % TIER_SIZE;
  // Show 100% full bar during celebration so the user sees the bar completely filled!
  const tierFillPct =
    celebratingTier !== null
      ? 100
      : Math.min(100, Math.round((actionsInCurrentTier / TIER_SIZE) * 100));
  const remainingForNextTier = TIER_SIZE - actionsInCurrentTier;
  const tierNameList = t.tierNames;
  const currentTierTitle =
    tierNameList[Math.min(tierNameList.length - 1, currentTier - 1)] ||
    tierNameList[0];

  const prevTierRef = useRef(currentTier);
  useEffect(() => {
    if (currentTier > prevTierRef.current) {
      sound.playLevelUp();
      setCelebratingTier(currentTier);
      const timer = setTimeout(() => {
        setCelebratingTier(null);
      }, 3400);
      prevTierRef.current = currentTier;
      return () => clearTimeout(timer);
    }
    prevTierRef.current = currentTier;
  }, [currentTier]);

  const handleBoostEcoActions = () => {
    sound.playCorrect(3);
    setBonusEcoActions((prev) => prev + 5);
  };

  // Daily Missions ("Missions du Jour") & 7-Day Streak calculation
  const dailyMissions = useMemo(() => {
    const claimedSet = new Set(state.claimedDailyMissions || []);
    const m2Current = (state.dons || 0) + craftedTotal * 2;
    const raw: Array<{
      id: DailyMissionId;
      title: string;
      desc: string;
      current: number;
      target: number;
      rewardTnd: number;
      rewardBooster: BoosterType;
      boosterLabel: string;
    }> = [
      {
        id: 'daily_sort_10',
        title: t.dailyM1Title,
        desc: t.dailyM1Desc,
        current: Math.min(10, state.totalSortedCount || 0),
        target: 10,
        rewardTnd: 60,
        rewardBooster: 'magnet',
        boosterLabel: STRINGS[state.lang].arcade.boosterMagnet,
      },
      {
        id: 'daily_save_craft',
        title: t.dailyM2Title,
        desc: t.dailyM2Desc,
        current: Math.min(2, m2Current),
        target: 2,
        rewardTnd: 75,
        rewardBooster: 'slowmo',
        boosterLabel: STRINGS[state.lang].arcade.boosterSlowmo,
      },
      {
        id: 'daily_deliver_1',
        title: t.dailyM3Title,
        desc: t.dailyM3Desc,
        current: Math.min(1, deliveredTotal),
        target: 1,
        rewardTnd: 90,
        rewardBooster: 'shield',
        boosterLabel: STRINGS[state.lang].arcade.boosterShield,
      },
    ];

    return raw.map((m) => ({
      ...m,
      pct: Math.min(100, Math.round((m.current / m.target) * 100)),
      isClaimed: claimedSet.has(m.id),
      isReady: !claimedSet.has(m.id) && m.current >= m.target,
    }));
  }, [
    state.claimedDailyMissions,
    state.totalSortedCount,
    state.dons,
    state.lang,
    craftedTotal,
    deliveredTotal,
    t.dailyM1Title,
    t.dailyM1Desc,
    t.dailyM2Title,
    t.dailyM2Desc,
    t.dailyM3Title,
    t.dailyM3Desc,
  ]);

  const allDailyCompleted = dailyMissions.every(
    (m) => m.isClaimed || m.current >= m.target
  );

  // Environmental impact metrics for the Eco-Citizen Certificate
  const nationalGreenPct = Math.round(
    ((state.regions.nord || 0) +
      (state.regions.centre || 0) +
      (state.regions.sud || 0)) /
      3
  );
  const wasteDivertedKg = Math.round(
    ((state.totalSortedCount || 0) * 0.45 +
      craftedTotal * 2.4 +
      deliveredTotal * 6.5) *
      10
  ) / 10;
  const co2SavedKg = Math.round(wasteDivertedKg * 1.85 * 10) / 10;
  const waterSavedLiters = Math.round(wasteDivertedKg * 14);

  // Offline HTML5 Canvas HD PNG Certificate Generator
  const handleDownloadCertificatePng = () => {
    sound.playFanfare();
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1350;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Deep Emerald Royal Background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, 1350);
      bgGrad.addColorStop(0, '#042f2e');
      bgGrad.addColorStop(0.5, '#064e3b');
      bgGrad.addColorStop(1, '#022c22');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1080, 1350);

      // Cream Parchment Inner Frame
      ctx.fillStyle = '#fffbeb';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.roundRect(54, 54, 972, 1242, 42);
      ctx.fill();
      ctx.stroke();

      // Inner Emerald Double Border
      ctx.strokeStyle = '#047857';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(78, 78, 924, 1194, 30);
      ctx.stroke();

      // Header Banner
      ctx.fillStyle = '#065f46';
      ctx.beginPath();
      ctx.roundRect(120, 120, 840, 130, 24);
      ctx.fill();

      ctx.fillStyle = '#fde047';
      ctx.font = '900 44px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TUNIGRÖN · GREEN HACKATHON', 540, 180);
      ctx.fillStyle = '#d1fae5';
      ctx.font = '700 24px system-ui, sans-serif';
      ctx.fillText(
        'Vaga Team · ISET Béja & ISLAIB Béja · République Verte de Tunisie',
        540,
        222
      );

      // Certificate Main Title
      ctx.fillStyle = '#064e3b';
      ctx.font = '900 50px system-ui, sans-serif';
      ctx.fillText('CERTIFICAT OFFICIEL ÉCO-CITOYEN', 540, 340);

      // Recipient Name Box
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(150, 390, 780, 130, 24);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#78350f';
      ctx.font = '800 24px system-ui, sans-serif';
      ctx.fillText('DÉCERNÉ À L’AMBASSADEUR ÉCO-RESPONSABLE :', 540, 434);
      ctx.fillStyle = '#064e3b';
      ctx.font = '900 48px system-ui, sans-serif';
      ctx.fillText(state.playerName || 'Éco-Citoyen TuniGrön', 540, 495);

      // Team & Level Ribbon
      ctx.fillStyle = '#047857';
      ctx.font = '900 30px system-ui, sans-serif';
      ctx.fillText(
        `Établissement : ${state.teamCode}  ·  Niveau ${state.level} (${currentTierTitle})`,
        540,
        580
      );

      // 4 Impact Stat Boxes
      const statCards = [
        {
          label: 'VERDISSEMENT NATIONAL',
          val: `${nationalGreenPct}%`,
          x: 130,
          y: 630,
        },
        {
          label: 'DÉCHETS VALORISÉS',
          val: `${wasteDivertedKg} kg`,
          x: 550,
          y: 630,
        },
        {
          label: 'EMPREINTE CO₂ ÉVITÉE',
          val: `-${co2SavedKg} kg`,
          x: 130,
          y: 810,
        },
        {
          label: 'EAU PRÉSERVÉE',
          val: `${waterSavedLiters} L`,
          x: 550,
          y: 810,
        },
      ];

      statCards.forEach((sc) => {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(sc.x, sc.y, 400, 150, 22);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#047857';
        ctx.font = '800 22px system-ui, sans-serif';
        ctx.fillText(sc.label, sc.x + 200, sc.y + 52);

        ctx.fillStyle = '#0f172a';
        ctx.font = '900 50px system-ui, sans-serif';
        ctx.fillText(sc.val, sc.x + 200, sc.y + 118);
      });

      // Gold Seal at Bottom
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(540, 1085, 68, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 6;
      ctx.stroke();

      ctx.fillStyle = '#fffbeb';
      ctx.font = '900 26px system-ui, sans-serif';
      ctx.fillText('100% ÉCO', 540, 1082);
      ctx.font = '800 20px system-ui, sans-serif';
      ctx.fillText('TUNIGRÖN', 540, 1110);

      ctx.fillStyle = '#475569';
      ctx.font = '700 22px system-ui, sans-serif';
      ctx.fillText(
        `Médailles débloquées : ${unlockedBadgesCount}/${ACHIEVEMENTS.length} · Pains Ramadan sauvés : ${state.dons}`,
        540,
        1215
      );

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `Certificat-TuniGron-${(state.playerName || 'EcoCitoyen').replace(/\s+/g, '-')}.png`;
      link.href = dataUrl;
      link.click();

      setCertDownloaded(true);
      setTimeout(() => setCertDownloaded(false), 3200);
    } catch {
      // Fallback if canvas export is restricted
    }
  };

  // Compute live status for all 10 Achievements
  const achievementsList = useMemo(() => {
    const claimedSet = new Set(state.claimedAchievements || []);
    return ACHIEVEMENTS.map((ach) => {
      const current = getAchievementProgress(state, ach.id);
      const clampedCurrent = Math.min(ach.target, current);
      const pct = Math.min(100, Math.round((clampedCurrent / ach.target) * 100));
      const isClaimed = claimedSet.has(ach.id);
      const isReadyToClaim = !isClaimed && current >= ach.target;
      return {
        ...ach,
        current,
        clampedCurrent,
        pct,
        isClaimed,
        isReadyToClaim,
      };
    });
  }, [state]);

  const readyToClaimCount = useMemo(
    () => achievementsList.filter((a) => a.isReadyToClaim).length,
    [achievementsList]
  );

  const unlockedBadgesCount = useMemo(
    () => achievementsList.filter((a) => a.isClaimed || a.isReadyToClaim).length,
    [achievementsList]
  );

  const filteredAchievements = useMemo(() => {
    return achievementsList
      .filter((ach) => {
        if (badgeFilter === 'all') return true;
        if (badgeFilter === 'ready') return ach.isReadyToClaim;
        if (badgeFilter === 'unlocked') return ach.isClaimed || ach.isReadyToClaim;
        return ach.category === badgeFilter;
      })
      .sort((a, b) => {
        // Sort ready-to-claim first, then in-progress by %, then claimed
        if (a.isReadyToClaim !== b.isReadyToClaim) {
          return a.isReadyToClaim ? -1 : 1;
        }
        if (a.isClaimed !== b.isClaimed) {
          return a.isClaimed ? 1 : -1;
        }
        return b.pct - a.pct;
      });
  }, [achievementsList, badgeFilter]);

  const handleClaimAchievement = (achId: AchievementId) => {
    const found = ACHIEVEMENTS.find((a) => a.id === achId) || null;
    dispatch({ type: 'CLAIM_ACHIEVEMENT', achievementId: achId });
    if (found) {
      setJustClaimed(found);
      setTimeout(() => {
        setJustClaimed((prev) => (prev?.id === found.id ? null : prev));
      }, 3200);
    }
  };

  // Build live leaderboard combining DEMO_TEAMS + player's custom team if any
  const leaderboard = useMemo(() => {
    const entries = DEMO_TEAMS.map((team) => ({
      code: team.code,
      name: state.lang === 'fr' ? team.nameFr : team.nameAr,
      points: team.basePoints + (state.teamBonusPoints[team.code] || 0),
    }));

    const activeUpper = state.teamCode.trim().toUpperCase();
    if (!entries.some((e) => e.code === activeUpper)) {
      entries.push({
        code: activeUpper,
        name: activeUpper,
        points: 350 + (state.teamBonusPoints[activeUpper] || 0),
      });
    }

    return entries.sort((a, b) => b.points - a.points);
  }, [state.lang, state.teamBonusPoints, state.teamCode]);

  const handleJoinTeam = (codeToJoin?: string) => {
    sound.playCorrect(3);
    const target = (codeToJoin ?? teamInput).trim().toUpperCase() || 'ISET-BEJA';
    setTeamInput(target);
    dispatch({ type: 'JOIN_TEAM', code: target });
  };

  // Start Quiz
  const handleStartQuiz = (phase: 'before' | 'after') => {
    sound.playTap();
    setQuestions(buildQuizQuestions(phase));
    setQIndex(0);
    setQuizCorrect(0);
    setSelectedAnswer(null);
    setActiveQuizPhase(phase);
  };

  const handleSelectQuizOption = (option: BinType) => {
    if (selectedAnswer !== null) return;
    const currentQ = questions[qIndex];
    const isRight = option === currentQ.item.bin;
    setSelectedAnswer(option);
    if (isRight) {
      sound.playCorrect(2);
      setQuizCorrect((c) => c + 1);
    } else {
      sound.playError();
    }
  };

  const handleNextQuizQuestion = () => {
    sound.playTap();
    if (qIndex + 1 >= questions.length) {
      if (activeQuizPhase) {
        dispatch({
          type: 'RECORD_QUIZ_SCORE',
          phase: activeQuizPhase,
          score: quizCorrect,
        });
      }
      setActiveQuizPhase(null);
    } else {
      setQIndex((i) => i + 1);
      setSelectedAnswer(null);
    }
  };

  // Compute Analytics from state.analytics
  const analyticsStats = useMemo(() => {
    const events = state.analytics;
    const byMaterial: Record<'PLASTIQUE' | 'PAPIER' | 'VERRE' | 'ORGANIQUE', { total: number; correct: number }> = {
      PLASTIQUE: { total: 0, correct: 0 },
      PAPIER: { total: 0, correct: 0 },
      VERRE: { total: 0, correct: 0 },
      ORGANIQUE: { total: 0, correct: 0 },
    };

    const missedCounts: Record<string, number> = {};
    const regionErrors: Record<'nord' | 'centre' | 'sud', number> = {
      nord: 0,
      centre: 0,
      sud: 0,
    };

    events.forEach((ev) => {
      const item = WASTE_ITEMS.find((i) => i.id === ev.itemId);
      if (!item) return;

      const matKey = item.bin === 'SAUVER' ? 'ORGANIQUE' : item.bin;
      byMaterial[matKey].total += 1;
      if (ev.correct) {
        byMaterial[matKey].correct += 1;
      } else {
        missedCounts[item.id] = (missedCounts[item.id] || 0) + 1;
        if (ev.region !== 'training') {
          regionErrors[ev.region] += 1;
        }
      }
    });

    const topMissed = Object.entries(missedCounts)
      .map(([id, count]) => ({
        item: WASTE_ITEMS.find((i) => i.id === id)!,
        count,
      }))
      .filter((x) => Boolean(x.item))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return { byMaterial, topMissed, regionErrors, totalEvents: events.length };
  }, [state.analytics]);

  const canTakeAfterQuiz = state.totalSortedCount >= 50;

  const getCategoryLabel = (cat: AchievementCategory) => {
    if (cat === 'tri') return t.catTri;
    if (cat === 'atelier') return t.catAtelier;
    return t.catImpact;
  };

  return (
    <div className="relative flex-1 w-full h-full flex flex-col overflow-hidden bg-gradient-to-b from-purple-100 via-amber-50 to-emerald-100 text-slate-900">
      {/* Sub-navigation: Succès | Défi Houma | Quiz | Impact */}
      <div className="shrink-0 px-3 pt-2 pb-1.5 grid grid-cols-4 gap-1.5">
        {(
          [
            { id: 'achievements', label: t.subTabAchievements, badge: readyToClaimCount },
            { id: 'houma', label: t.subTabHouma, badge: 0 },
            { id: 'quiz', label: t.subTabQuiz, badge: 0 },
            { id: 'analytics', label: t.subTabAnalytics, badge: 0 },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              sound.playTap();
              setSubTab(tab.id);
            }}
            className={`btn-game relative min-h-[42px] rounded-2xl border-b-4 font-black text-xs px-1.5 shadow ${
              subTab === tab.id
                ? 'bg-gradient-to-b from-fuchsia-500 to-purple-700 border-purple-950 text-white'
                : 'bg-white/90 border-amber-300 text-slate-800'
            }`}
          >
            <span className="truncate block">{tab.label}</span>
            {tab.badge > 0 && (
              <span className="absolute -top-1.5 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-amber-400 border-2 border-white text-amber-950 font-black text-[10px] flex items-center justify-center shadow animate-bounce">
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-3 pt-1 pb-24 space-y-3">
        {/* SUB-TAB 0: BADGES DE SUCCÈS (ACHIEVEMENTS), TIER REWARD BAR & 7-DAY STREAK */}
        {subTab === 'achievements' && (
          <>
            {/* 1. COMPACT VISUAL TIER PROGRESS BAR */}
            <div
              className={`relative rounded-3xl border-3 border-b-6 p-3 shadow-md overflow-hidden transition-all duration-300 ${
                celebratingTier !== null
                  ? 'bg-gradient-to-r from-amber-100 via-lime-100 to-emerald-100 border-amber-500 ring-4 ring-amber-300/70'
                  : 'bg-gradient-to-b from-emerald-950 via-emerald-900 to-teal-950 border-emerald-950 text-white'
              }`}
            >
              {/* Header Row: Tier Badge + Title + Action Boost Button */}
              <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`shrink-0 w-10 h-10 rounded-2xl border-2 border-b-4 flex flex-col items-center justify-center shadow ${
                      celebratingTier !== null
                        ? 'bg-gradient-to-b from-amber-300 to-orange-500 border-amber-900 text-amber-950 animate-bounce'
                        : 'bg-gradient-to-b from-lime-400 to-emerald-600 border-emerald-950 text-emerald-950'
                    }`}
                  >
                    <span className="text-[8px] font-black uppercase leading-none">
                      {t.tierLabel}
                    </span>
                    <span className="text-sm font-black leading-tight tabular-nums">
                      {currentTier}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`text-sm font-black truncate ${
                        celebratingTier !== null
                          ? 'text-emerald-950'
                          : 'text-white'
                      }`}
                    >
                      {currentTierTitle}
                    </div>
                    <div
                      className={`text-[11px] font-bold truncate ${
                        celebratingTier !== null
                          ? 'text-amber-800'
                          : 'text-emerald-200'
                      }`}
                    >
                      {actionsInCurrentTier} / {TIER_SIZE} ({tierFillPct}%)
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBoostEcoActions}
                  className="btn-game shrink-0 min-h-[34px] px-2.5 py-1 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 border-b-3 border-amber-800 text-amber-950 font-black text-[11px] flex items-center gap-1 shadow"
                >
                  <LeafIcon size={13} />
                  <span>{t.tierBoostBtn}</span>
                </button>
              </div>

              {/* Segmented Glossy Bar Track */}
              <div className="relative z-10 w-full h-4 rounded-full bg-slate-950/75 border-2 border-emerald-600/80 p-0.5 overflow-hidden shadow-inner">
                <div
                  className={`relative h-full rounded-full transition-all duration-500 overflow-hidden ${
                    celebratingTier !== null
                      ? 'bg-gradient-to-r from-amber-300 via-yellow-400 to-lime-400'
                      : 'bg-gradient-to-r from-lime-400 via-emerald-400 to-teal-300'
                  }`}
                  style={{ width: `${Math.max(6, tierFillPct)}%` }}
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-white/45 rounded-full" />
                </div>
              </div>
            </div>

            {/* 2. VISUAL 7-DAY STREAK & 3 DAILY MISSIONS */}
            <div className="rounded-3xl bg-amber-50/95 border-3 border-b-6 border-amber-600 p-3 shadow-md">
              {/* Top Row: 7-Day Streak Header + Official Certificate Button */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="shrink-0 w-8 h-8 rounded-xl bg-gradient-to-b from-amber-300 to-orange-500 border-2 border-amber-900 flex items-center justify-center shadow">
                    <FlameIcon size={18} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-black text-amber-950 uppercase tracking-wide truncate">
                      {t.dailyTitle} · {state.dailyStreak || 3}j
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    sound.playTap();
                    setCertModalOpen(true);
                  }}
                  className="btn-game shrink-0 min-h-[34px] px-2.5 py-1 rounded-xl bg-gradient-to-b from-emerald-500 to-teal-700 border-b-3 border-emerald-950 text-white font-black text-[11px] flex items-center gap-1 shadow"
                >
                  <TrophyTabIcon size={14} />
                  <span>{t.certOpenBtn}</span>
                </button>
              </div>

              {/* 7-Day Streak Visual Pills (J1 .. J7) */}
              <div className="grid grid-cols-7 gap-1 mb-2 bg-white rounded-2xl p-1.5 border border-amber-300">
                {[1, 2, 3, 4, 5, 6, 7].map((dayNum) => {
                  const reached = (state.dailyStreak || 3) >= dayNum;
                  return (
                    <div
                      key={dayNum}
                      className={`rounded-xl py-1 flex flex-col items-center justify-center border text-[10px] font-black ${
                        reached
                          ? 'bg-gradient-to-b from-amber-300 to-orange-400 border-amber-700 text-amber-950 shadow-xs'
                          : 'bg-slate-100 border-slate-200 text-slate-400'
                      }`}
                    >
                      <span>J{dayNum}</span>
                      <FlameIcon size={12} />
                    </div>
                  );
                })}
              </div>

              {/* 3 Compact Visual Daily Missions */}
              <div className="space-y-1.5">
                {dailyMissions.map((dm) => (
                  <div
                    key={dm.id}
                    className={`rounded-2xl border-2 px-2.5 py-1.5 flex items-center justify-between gap-2 ${
                      dm.isClaimed
                        ? 'bg-emerald-50/90 border-emerald-400'
                        : dm.isReady
                        ? 'bg-amber-100/90 border-amber-500 ring-2 ring-amber-300'
                        : 'bg-white border-amber-200'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="text-xs font-black text-slate-900 truncate">
                          {dm.title}
                        </span>
                        <span className="text-[10px] font-black text-emerald-800 tabular-nums shrink-0">
                          {dm.current}/{dm.target}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-lime-400 to-emerald-600 rounded-full transition-all duration-300"
                          style={{ width: `${Math.max(8, dm.pct)}%` }}
                        />
                      </div>
                    </div>

                    {dm.isClaimed ? (
                      <span className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-emerald-100 border border-emerald-400 text-emerald-900 font-black text-[11px]">
                        <CheckBadgeIcon size={14} />
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={!dm.isReady}
                        onClick={() =>
                          dispatch({
                            type: 'CLAIM_DAILY_MISSION',
                            missionId: dm.id,
                            rewardTnd: dm.rewardTnd,
                            rewardBooster: dm.rewardBooster,
                          })
                        }
                        className={`btn-game shrink-0 min-h-[34px] px-2.5 rounded-xl border-b-3 font-black text-[11px] flex items-center gap-1 ${
                          dm.isReady
                            ? 'bg-gradient-to-b from-amber-300 to-orange-500 border-amber-900 text-amber-950 shadow animate-bounce'
                            : 'bg-amber-100/80 border-amber-300 text-amber-950'
                        }`}
                      >
                        <CoinIcon size={13} />
                        <span>+{dm.rewardTnd}</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Celebration Toast when a badge is claimed */}
            {justClaimed && (
              <div className="rounded-3xl bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 border-3 border-b-6 border-amber-700 p-3 shadow-lg flex items-center justify-between gap-2 animate-bounce">
                <div className="flex items-center gap-2.5 min-w-0">
                  <AchievementBadgeIcon
                    emblem={justClaimed.emblem}
                    unlocked={true}
                    size={44}
                    className="shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-[10px] font-black uppercase text-amber-900">
                      {t.claimedBadgeLabel} !
                    </div>
                    <div className="text-sm font-black text-amber-950 truncate">
                      {state.lang === 'fr'
                        ? justClaimed.titleFr
                        : justClaimed.titleAr}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-white/90 px-2.5 py-1 rounded-2xl border border-amber-500 shrink-0">
                  <CoinIcon size={15} />
                  <span className="text-xs font-black text-amber-950">
                    +{justClaimed.rewardTnd}
                  </span>
                </div>
              </div>
            )}

            {/* 3. VISUAL 2-COLUMN MEDAL GALLERY (EASY TO SCAN AT A GLANCE) */}
            <div className="rounded-3xl bg-amber-50/95 border-3 border-b-6 border-amber-600 p-3 shadow-md">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2">
                  <TrophyTabIcon size={22} />
                  <h2 className="text-sm font-black text-amber-950">
                    {t.achievementsTitle}
                  </h2>
                </div>
                <span className="rounded-xl bg-amber-200 border border-amber-500 px-2.5 py-0.5 text-xs font-black text-amber-950 tabular-nums">
                  {unlockedBadgesCount} / {ACHIEVEMENTS.length}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {achievementsList.map((ach) => {
                  const title = state.lang === 'fr' ? ach.titleFr : ach.titleAr;
                  const desc = state.lang === 'fr' ? ach.descFr : ach.descAr;

                  return (
                    <div
                      key={ach.id}
                      className={`rounded-2xl border-2 border-b-4 p-2.5 flex flex-col items-center text-center justify-between transition-all ${
                        ach.isReadyToClaim
                          ? 'bg-gradient-to-b from-amber-50 to-amber-100 border-amber-500 ring-2 ring-amber-400'
                          : ach.isClaimed
                          ? 'bg-emerald-50/90 border-emerald-500'
                          : 'bg-white border-amber-200'
                      }`}
                    >
                      {/* Big Visual 3D Emblem */}
                      <div className="relative my-0.5">
                        <AchievementBadgeIcon
                          emblem={ach.emblem}
                          unlocked={ach.isClaimed}
                          readyToClaim={ach.isReadyToClaim}
                          size={54}
                        />
                      </div>

                      {/* Title & Short 1-Line Objective */}
                      <div className="w-full my-1">
                        <h3 className="text-xs font-black text-slate-900 truncate">
                          {title}
                        </h3>
                        <p className="text-[10px] font-bold text-slate-500 line-clamp-1">
                          {desc}
                        </p>
                      </div>

                      {/* Visual Progress Bar + Counter */}
                      <div className="w-full mb-2">
                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              ach.isClaimed
                                ? 'bg-gradient-to-r from-emerald-400 to-green-600'
                                : ach.isReadyToClaim
                                ? 'bg-gradient-to-r from-amber-400 to-orange-500'
                                : 'bg-gradient-to-r from-sky-400 to-blue-600'
                            }`}
                            style={{ width: `${Math.max(6, ach.pct)}%` }}
                          />
                        </div>
                        <div className="text-[10px] font-black text-slate-600 tabular-nums mt-0.5">
                          {ach.clampedCurrent} / {ach.target}
                        </div>
                      </div>

                      {/* Single Action / Status Footer */}
                      {ach.isReadyToClaim ? (
                        <button
                          type="button"
                          onClick={() => handleClaimAchievement(ach.id)}
                          className="btn-game w-full min-h-[34px] rounded-xl bg-gradient-to-b from-amber-300 to-orange-500 border-b-3 border-amber-900 text-amber-950 font-black text-xs shadow animate-bounce"
                        >
                          {t.claimRewardBtn}
                        </button>
                      ) : ach.isClaimed ? (
                        <div className="w-full py-1 rounded-xl bg-emerald-100 border border-emerald-400 text-emerald-900 font-black text-[11px] flex items-center justify-center gap-1">
                          <CheckBadgeIcon size={13} />
                          <span>{t.claimedBadgeLabel}</span>
                        </div>
                      ) : (
                        <div className="w-full py-1 rounded-xl bg-amber-100/70 border border-amber-300 text-amber-950 font-black text-[11px] flex items-center justify-center gap-1">
                          <CoinIcon size={12} />
                          <span>+{ach.rewardTnd} TND</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* SUB-TAB 1: DÉFI HOUMA */}
        {subTab === 'houma' && (
          <>
            {/* Team Code Entry Card */}
            <div className="rounded-3xl bg-amber-50 border-3 border-b-6 border-amber-600 p-3.5 shadow-md">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-black text-amber-950">
                  {t.teamCodeLabel}
                </label>
                <span className="text-[10px] font-bold text-amber-900 bg-amber-200 px-2 py-0.5 rounded-md">
                  {t.demoDataLabel}
                </span>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={teamInput}
                  onChange={(e) => setTeamInput(e.target.value)}
                  className="flex-1 min-h-[44px] rounded-xl bg-amber-200/60 border-2 border-amber-500 px-3 text-sm font-black text-amber-950 uppercase focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
                <button
                  type="button"
                  onClick={() => handleJoinTeam()}
                  className="btn-game min-h-[44px] px-4 rounded-xl bg-gradient-to-b from-lime-400 to-emerald-600 border-b-4 border-emerald-900 text-white font-black text-xs shadow"
                >
                  {t.joinBtn}
                </button>
              </div>

              {/* Quick Preset Chips for ISET-BEJA & ISLAIB-BEJA */}
              <div className="flex items-center gap-2">
                {['ISET-BEJA', 'ISLAIB-BEJA'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleJoinTeam(preset)}
                    className={`btn-game text-xs font-black px-2.5 py-1 rounded-xl border ${
                      state.teamCode === preset
                        ? 'bg-emerald-600 text-white border-emerald-900'
                        : 'bg-white text-slate-700 border-amber-300'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Demo Leaderboard */}
            <div className="rounded-3xl bg-amber-50 border-3 border-b-6 border-emerald-700 p-3.5 shadow-md">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <TrophyTabIcon size={22} />
                  <h3 className="text-sm font-black text-emerald-950">
                    {t.leaderboardTitle}
                  </h3>
                </div>
                <span className="text-[10px] font-extrabold text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded-md border border-emerald-300">
                  {t.demoDataLabel}
                </span>
              </div>

              <p className="text-xs font-bold text-slate-600 mb-2.5">
                {t.houmaHint}
              </p>

              <div className="space-y-2">
                {leaderboard.map((row, idx) => {
                  const isPlayerTeam = row.code === state.teamCode;
                  const rankColors =
                    idx === 0
                      ? 'from-amber-300 to-amber-500 border-amber-800 text-amber-950'
                      : idx === 1
                      ? 'from-slate-200 to-slate-300 border-slate-600 text-slate-900'
                      : 'from-orange-200 to-amber-300 border-amber-800 text-amber-950';

                  return (
                    <div
                      key={row.code}
                      className={`rounded-2xl bg-gradient-to-r ${rankColors} border-2 border-b-4 p-2.5 flex items-center justify-between gap-2 ${
                        isPlayerTeam ? 'ring-2 ring-emerald-600' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-7 h-7 rounded-xl bg-white/80 flex items-center justify-center font-black text-xs shrink-0">
                          #{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-black truncate">
                            {row.name}
                          </div>
                          {isPlayerTeam && (
                            <span className="inline-block text-[10px] font-black text-emerald-900 bg-emerald-200 px-1.5 py-0.2 rounded">
                              {t.joinedBadge}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-sm font-black tabular-nums shrink-0 bg-white/75 px-2.5 py-1 rounded-xl">
                        {row.points} {t.pts}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* PHYGITAL BRIDGE: REAL-WORLD SMART BIN CODE VALIDATOR */}
            <div className="rounded-3xl bg-gradient-to-b from-emerald-950 via-emerald-900 to-teal-950 border-3 border-b-6 border-emerald-500 p-3.5 text-white shadow-md">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-lime-400 text-emerald-950 flex items-center justify-center font-black text-xs shadow">
                    QR
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white leading-tight">
                      {state.lang === 'fr'
                        ? 'Borne Réelle Campus & ANGED (Phygital)'
                        : 'حاوية الفرز الحقيقية بالمعهد و البلدية'}
                    </h3>
                    <p className="text-[11px] font-bold text-lime-300">
                      {state.lang === 'fr'
                        ? 'Dépose tes bouteilles réelles à la borne et entre le code affiché !'
                        : 'ضع قواريرك الحقيقية في الحاوية الذكية وأدخل الرمز هنا !'}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 px-2 py-0.5 rounded-lg bg-emerald-800 border border-emerald-500 text-[10px] font-black text-lime-300">
                  {(state.redeemedBinCodes || []).length} dépôts
                </span>
              </div>

              <div className="flex items-center gap-2 my-2">
                <input
                  type="text"
                  value={binCodeInput}
                  onChange={(e) => setBinCodeInput(e.target.value)}
                  placeholder="BORNE-ISET-02"
                  className="flex-1 min-h-[40px] rounded-xl bg-emerald-950 border-2 border-emerald-500 px-3 text-xs font-mono font-black text-white uppercase focus:outline-none focus:ring-2 focus:ring-lime-400"
                />
                <button
                  type="button"
                  onClick={() => handleRedeemBinCode()}
                  className="btn-game min-h-[40px] px-3.5 rounded-xl bg-gradient-to-b from-lime-400 to-emerald-500 border-b-4 border-emerald-950 text-emerald-950 font-black text-xs shadow"
                >
                  {state.lang === 'fr' ? 'Valider (+200 TND)' : 'تأكيد (+200 د.ت)'}
                </button>
              </div>

              {/* 3 Preset Real Bin Codes for Live Jury Demo */}
              <div className="flex flex-wrap items-center gap-1.5">
                {['BORNE-BEJA-01', 'BORNE-ISET-02', 'ANGED-TUNIS-03'].map(
                  (bCode) => {
                    const used = (state.redeemedBinCodes || []).includes(bCode);
                    return (
                      <button
                        key={bCode}
                        type="button"
                        onClick={() => handleRedeemBinCode(bCode)}
                        className={`btn-game px-2.5 py-1 rounded-lg border text-[10px] font-mono font-black ${
                          used
                            ? 'bg-emerald-900/50 border-emerald-700 text-emerald-400'
                            : 'bg-amber-300 border-amber-600 text-amber-950'
                        }`}
                      >
                        {used ? `✓ ${bCode}` : bCode}
                      </button>
                    );
                  }
                )}
              </div>

              {binToast && (
                <div className="mt-2 rounded-xl bg-lime-300 text-emerald-950 px-3 py-1.5 text-xs font-black text-center shadow">
                  {binToast}
                </div>
              )}
            </div>

            {/* CAMPUS & CSR SPONSOR REAL-WORLD REWARDS COUPONS */}
            <div className="rounded-3xl bg-amber-50 border-3 border-b-6 border-amber-600 p-3.5 shadow-md space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-amber-950">
                    {state.lang === 'fr'
                      ? 'Récompenses Réelles (Sponsors RSE & Campus)'
                      : 'مكافآت حقيقية (شركاء المعهد و المؤسسات)'}
                  </h3>
                  <p className="text-[11px] font-bold text-slate-600">
                    {state.lang === 'fr'
                      ? 'Convertis tes Dinars verts en bons partenaires réels !'
                      : 'حوّل ديناراتك الخضراء إلى قسائم حقيقية في المعهد والمدينة !'}
                  </p>
                </div>
              </div>

              {(
                [
                  {
                    id: 'coupon_cafe_iset',
                    titleFr: 'Bon Café / Jus · Buvette ISET Béja',
                    titleAr: 'قسيمة قهوة أو عصير · مشربة المعهد بباجة',
                    partnerFr: 'Sponsor Campus Vert',
                    partnerAr: 'شريك الحرم الجامعي الأخضر',
                    voucherCode: 'VAGA-CAFE-2026',
                    costTnd: 120,
                  },
                  {
                    id: 'coupon_bus_beja',
                    titleFr: 'Ticket Bus Urbain Éco · Béja / Tunis',
                    titleAr: 'تذكرة حافلة بيئية مجانية · باجة / تونس',
                    partnerFr: 'Partenaire Mobilité Durable',
                    partnerAr: 'شريك النقل المستدام',
                    voucherCode: 'VAGA-BUS-2026',
                    costTnd: 180,
                  },
                  {
                    id: 'coupon_biblio_islaib',
                    titleFr: 'Bon Impression & Librairie · ISLAIB Béja',
                    titleAr: 'قسيمة طباعة ومكتبة · معهد اللغات بباجة',
                    partnerFr: 'Coopérative Étudiante',
                    partnerAr: 'التعاونية الطلابية',
                    voucherCode: 'VAGA-LIB-2026',
                    costTnd: 250,
                  },
                ] as const
              ).map((cp) => {
                const isClaimed = (state.redeemedCoupons || []).includes(cp.id);
                const canAfford = state.dinars >= cp.costTnd;
                return (
                  <div
                    key={cp.id}
                    className={`rounded-2xl border-2 border-b-4 p-2.5 flex items-center justify-between gap-2 ${
                      isClaimed
                        ? 'bg-emerald-50 border-emerald-500'
                        : 'bg-white border-amber-300'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <span className="inline-block px-1.5 py-0.2 rounded bg-amber-100 border border-amber-400 text-[9px] font-black text-amber-900 mb-0.5">
                        {state.lang === 'fr' ? cp.partnerFr : cp.partnerAr}
                      </span>
                      <div className="text-xs font-black text-slate-900 truncate">
                        {state.lang === 'fr' ? cp.titleFr : cp.titleAr}
                      </div>
                      {isClaimed && (
                        <div className="mt-0.5 text-[11px] font-mono font-black text-emerald-800">
                          Code : {cp.voucherCode}
                        </div>
                      )}
                    </div>

                    {isClaimed ? (
                      <span className="shrink-0 px-2.5 py-1.5 rounded-xl bg-emerald-100 border border-emerald-400 text-emerald-900 font-black text-[11px] flex items-center gap-1">
                        <CheckBadgeIcon size={14} />
                        <span>{state.lang === 'fr' ? 'Actif' : 'مفعّل'}</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() =>
                          dispatch({
                            type: 'REDEEM_CAMPUS_COUPON',
                            couponId: cp.id,
                            costTnd: cp.costTnd,
                          })
                        }
                        className={`btn-game shrink-0 min-h-[36px] px-3 rounded-xl border-b-3 font-black text-xs flex items-center gap-1 ${
                          canAfford
                            ? 'bg-gradient-to-b from-amber-300 to-orange-500 border-amber-900 text-amber-950 shadow'
                            : 'bg-slate-200 border-slate-400 text-slate-500'
                        }`}
                      >
                        <CoinIcon size={13} />
                        <span>{cp.costTnd} TND</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* SUB-TAB 2: QUIZ IMPACT (AVANT / APRÈS) */}
        {subTab === 'quiz' && (
          <div className="rounded-3xl bg-amber-50 border-3 border-b-6 border-emerald-700 p-3.5 shadow-md">
            <h3 className="text-base font-black text-emerald-950 mb-2">
              {t.quizTitle}
            </h3>

            {/* Side-by-side Avant / Après Comparison */}
            <div className="grid grid-cols-3 gap-2 mb-3 text-center">
              <div className="rounded-2xl bg-white border-2 border-amber-300 p-2">
                <div className="text-[11px] font-bold text-slate-500">
                  {t.quizBefore}
                </div>
                <div className="text-lg font-black text-slate-900 tabular-nums">
                  {state.quizBeforeScore !== null
                    ? `${state.quizBeforeScore}/10`
                    : '—'}
                </div>
              </div>

              <div className="rounded-2xl bg-white border-2 border-amber-300 p-2">
                <div className="text-[11px] font-bold text-slate-500">
                  {t.quizAfter}
                </div>
                <div className="text-lg font-black text-emerald-700 tabular-nums">
                  {state.quizAfterScore !== null
                    ? `${state.quizAfterScore}/10`
                    : '—'}
                </div>
              </div>

              <div className="rounded-2xl bg-emerald-100 border-2 border-emerald-400 p-2">
                <div className="text-[11px] font-bold text-emerald-900">
                  {t.quizImprovement}
                </div>
                <div className="text-lg font-black text-emerald-800 tabular-nums">
                  {state.quizBeforeScore !== null &&
                  state.quizAfterScore !== null
                    ? `${
                        state.quizAfterScore - state.quizBeforeScore >= 0
                          ? '+'
                          : ''
                      }${state.quizAfterScore - state.quizBeforeScore}`
                    : '—'}
                </div>
              </div>
            </div>

            {!activeQuizPhase ? (
              <div className="space-y-2.5">
                <div className="rounded-2xl bg-amber-100 border border-amber-400 p-2.5 flex items-center gap-2 text-xs font-extrabold text-amber-950">
                  <StarIcon size={20} className="shrink-0" />
                  <span>{t.quizRewardBanner}</span>
                </div>

                <button
                  type="button"
                  onClick={() => handleStartQuiz('before')}
                  className="btn-game w-full min-h-[46px] rounded-2xl bg-gradient-to-b from-sky-400 to-blue-600 border-b-4 border-blue-900 text-white font-black text-xs shadow"
                >
                  {t.quizStartBefore}
                </button>

                {canTakeAfterQuiz ? (
                  <button
                    type="button"
                    onClick={() => handleStartQuiz('after')}
                    className="btn-game w-full min-h-[46px] rounded-2xl bg-gradient-to-b from-lime-400 to-emerald-600 border-b-4 border-emerald-900 text-white font-black text-xs shadow"
                  >
                    {state.quizAfterScore !== null
                      ? t.quizRetakeAfter
                      : t.quizStartAfter}
                  </button>
                ) : (
                  <div className="rounded-2xl bg-slate-200 border-2 border-slate-300 p-3 text-xs font-bold text-slate-700 text-center">
                    {t.quizLockedAfter.replace(
                      '{count}',
                      String(state.totalSortedCount)
                    )}
                  </div>
                )}
              </div>
            ) : (
              /* Active 10-Question Multiple Choice Runner */
              <div className="rounded-2xl bg-white border-2 border-emerald-400 p-3">
                {(() => {
                  const q = questions[qIndex];
                  const isRight = selectedAnswer === q.item.bin;
                  return (
                    <>
                      <div className="flex items-center justify-between text-xs font-black text-emerald-800 mb-2">
                        <span>
                          {t.quizQuestionCount} {qIndex + 1} / {questions.length}
                        </span>
                        <span>
                          Score: {quizCorrect}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 bg-amber-50 rounded-2xl p-2.5 border border-amber-200 mb-3">
                        <WasteItemArt template={q.item.template} size={56} />
                        <div>
                          <div className="text-[11px] font-bold text-slate-500">
                            {t.quizQuestionPrefix}
                          </div>
                          <div className="text-sm font-black text-slate-900">
                            {state.lang === 'fr' ? q.item.nameFr : q.item.nameAr}
                          </div>
                        </div>
                      </div>

                      {/* 4 Multiple-Choice Options */}
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        {q.options.map((opt) => {
                          const isSelected = selectedAnswer === opt;
                          const isCorrectOption = opt === q.item.bin;
                          let style =
                            'bg-amber-50 border-amber-300 text-slate-900';
                          if (selectedAnswer !== null) {
                            if (isCorrectOption) {
                              style =
                                'bg-emerald-500 border-emerald-800 text-white';
                            } else if (isSelected) {
                              style = 'bg-red-500 border-red-800 text-white';
                            }
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={selectedAnswer !== null}
                              onClick={() => handleSelectQuizOption(opt)}
                              className={`btn-game min-h-[46px] rounded-xl border-2 border-b-4 px-2.5 py-1.5 flex items-center gap-1.5 font-black text-xs ${style}`}
                            >
                              <BinIcon bin={opt} size={18} />
                              <span className="truncate">{tb[opt]}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Zitouna Explanation when answered */}
                      {selectedAnswer !== null && (
                        <div className="rounded-2xl bg-amber-100 border-2 border-amber-400 p-2.5 mb-3 flex items-center gap-2">
                          <ZitounaMascot
                            mood={isRight ? 'celebrating' : 'detective'}
                            size={54}
                            className="shrink-0"
                          />
                          <p className="text-xs font-extrabold text-amber-950 leading-snug">
                            {RULE_TEXTS[q.item.ruleKey][state.lang]}
                          </p>
                        </div>
                      )}

                      {selectedAnswer !== null && (
                        <button
                          type="button"
                          onClick={handleNextQuizQuestion}
                          className="btn-game w-full min-h-[44px] rounded-xl bg-gradient-to-b from-lime-400 to-emerald-600 border-b-4 border-emerald-900 text-white font-black text-xs"
                        >
                          {qIndex + 1 >= questions.length
                            ? t.quizFinish
                            : t.quizNext}
                        </button>
                      )}
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        )}

        {/* SUB-TAB 3: MUNICIPAL INSIGHT ANALYTICS (SVG Bar Charts) */}
        {subTab === 'analytics' && (
          <div className="space-y-3">
            <div className="rounded-3xl bg-amber-50 border-3 border-b-6 border-emerald-700 p-3.5 shadow-md">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h3 className="text-sm font-black text-emerald-950">
                  {t.analyticsTitle}
                </h3>
                <CheckBadgeIcon size={18} />
              </div>
              <p className="text-[11px] font-extrabold text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded-md inline-block mb-3">
                {t.analyticsDisclaimer}
              </p>

              {analyticsStats.totalEvents === 0 ? (
                <div className="rounded-2xl bg-white border border-amber-300 p-4 text-center text-xs font-bold text-slate-600">
                  {t.noAnalyticsYet}
                </div>
              ) : (
                <>
                  {/* SVG Bar Chart 1: Accuracy by Material */}
                  <h4 className="text-xs font-black text-slate-800 mb-1.5">
                    {t.accuracyByMaterial}
                  </h4>
                  <svg viewBox="0 0 320 120" className="w-full h-28 mb-3 bg-white rounded-2xl border border-amber-200 p-2">
                    {(
                      [
                        { key: 'PLASTIQUE', color: '#ef4444', y: 12 },
                        { key: 'PAPIER', color: '#3b82f6', y: 38 },
                        { key: 'VERRE', color: '#22c55e', y: 64 },
                        { key: 'ORGANIQUE', color: '#a16207', y: 90 },
                      ] as const
                    ).map((row) => {
                      const stat = analyticsStats.byMaterial[row.key];
                      const pct =
                        stat.total > 0
                          ? Math.round((stat.correct / stat.total) * 100)
                          : 100;
                      const barW = Math.max(6, (pct / 100) * 175);
                      return (
                        <g key={row.key} transform={`translate(0, ${row.y})`}>
                          <text x="6" y="13" fill="#0f172a" fontSize="10" fontWeight="800">
                            {tb[row.key]}
                          </text>
                          <rect x="85" y="2" width="175" height="14" rx="7" fill="#e2e8f0" />
                          <rect x="85" y="2" width={barW} height="14" rx="7" fill={row.color} />
                          <text x="268" y="13" fill="#0f172a" fontSize="10" fontWeight="900">
                            {pct}%
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  {/* SVG Bar Chart 2: Top 5 Most-Missed Items */}
                  <h4 className="text-xs font-black text-slate-800 mb-1.5">
                    {t.topMissedItems}
                  </h4>
                  {analyticsStats.topMissed.length === 0 ? (
                    <div className="text-xs font-bold text-emerald-700 bg-emerald-50 p-2.5 rounded-xl border border-emerald-200 mb-3">
                      0 {t.errorsCount} !
                    </div>
                  ) : (
                    <div className="space-y-1.5 mb-3 bg-white rounded-2xl border border-amber-200 p-2.5">
                      {analyticsStats.topMissed.map(({ item, count }) => {
                        const maxErr = analyticsStats.topMissed[0].count || 1;
                        const widthPct = Math.round((count / maxErr) * 100);
                        return (
                          <div key={item.id} className="text-xs">
                            <div className="flex justify-between font-bold text-slate-800 mb-0.5">
                              <span className="truncate flex items-center gap-1">
                                {(item.isTrap || item.isSave) && (
                                  <WarningIcon size={13} />
                                )}
                                {state.lang === 'fr' ? item.nameFr : item.nameAr}
                              </span>
                              <span className="font-black text-red-600 tabular-nums">
                                {count} {t.errorsCount}
                              </span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-red-500 rounded-full"
                                style={{ width: `${widthPct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Errors by Region */}
                  <h4 className="text-xs font-black text-slate-800 mb-1.5">
                    {t.errorsByRegion}
                  </h4>
                  <div className="grid grid-cols-3 gap-2 text-center mb-3">
                    {(['nord', 'centre', 'sud'] as const).map((r) => (
                      <div
                        key={r}
                        className="rounded-xl bg-white border border-amber-300 p-2"
                      >
                        <div className="text-[11px] font-bold text-slate-600">
                          {tr[r]}
                        </div>
                        <div className="text-sm font-black text-red-600 tabular-nums">
                          {analyticsStats.regionErrors[r]} {t.errorsCount}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* ACTIONABLE MUNICIPAL DIAGNOSTIC FOR ANGED / COMMUNE + CSV EXPORT */}
                  <div className="rounded-2xl bg-gradient-to-b from-emerald-950 to-teal-950 border-2 border-emerald-500 p-3 text-white space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-wider text-lime-300">
                        {state.lang === 'fr'
                          ? 'Diagnostic Décisionnel · ANGED & Municipalité'
                          : 'التوصية البلدية الذكية · وكالة التصرف في النفايات'}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-800 text-[10px] font-black text-amber-300">
                        B2G Data
                      </span>
                    </div>
                    <p className="text-xs font-bold text-emerald-100 leading-snug">
                      {analyticsStats.topMissed[0]
                        ? state.lang === 'fr'
                          ? `Priorité Municipale détectée : "${analyticsStats.topMissed[0].item.nameFr}" est le déchet le plus confondu. Action recommandée : installer un affichage visuel sur les bacs de quartier et lancer une campagne ciblée.`
                          : `الأولوية البلدية المكتشفة : "${analyticsStats.topMissed[0].item.nameAr}" هو الأكثر التباسا. التوصية: وضع ملصقات توضيحية مباشرة على حاويات الأحياء.`
                        : state.lang === 'fr'
                        ? 'Excellent taux de pureté du tri ! Les lots municipaux sont prêts pour la valorisation industrielle directe.'
                        : 'نسبة نقاوة ممتازة في الفرز ! الدفعات البلدية جاهزة مباشرة لإعادة التدوير الصناعي.'}
                    </p>
                    <button
                      type="button"
                      onClick={handleExportMunicipalCsv}
                      className="btn-game w-full min-h-[40px] rounded-xl bg-gradient-to-b from-amber-300 to-orange-500 border-b-3 border-amber-900 text-amber-950 font-black text-xs shadow flex items-center justify-center gap-1.5"
                    >
                      <CheckBadgeIcon size={15} />
                      <span>
                        {csvExported
                          ? state.lang === 'fr'
                            ? 'Rapport CSV ANGED téléchargé !'
                            : 'تم تحميل تقرير البلدية CSV !'
                          : state.lang === 'fr'
                          ? 'Exporter Rapport Municipal (CSV pour ANGED)'
                          : 'تصدير التقرير البلدي (CSV لـ ANGED)'}
                      </span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* OFFICIAL SHAREABLE & DOWNLOADABLE ECO-CITIZEN CERTIFICATE MODAL */}
      {certModalOpen && (
        <div
          onClick={() => setCertModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[395px] rounded-3xl bg-gradient-to-b from-amber-50 via-yellow-50 to-amber-100 border-4 border-b-8 border-amber-600 p-4 text-slate-900 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b-2 border-amber-300">
              <div className="flex items-center gap-2 min-w-0">
                <TrophyTabIcon size={24} />
                <div className="min-w-0">
                  <h3 className="text-sm font-black text-emerald-950 truncate">
                    {t.certTitle}
                  </h3>
                  <p className="text-[10px] font-extrabold text-amber-800 truncate">
                    {t.certSubtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  sound.playTap();
                  setCertModalOpen(false);
                }}
                aria-label="Close"
                className="btn-game min-w-[38px] min-h-[38px] rounded-xl bg-amber-200 text-amber-950 flex items-center justify-center shrink-0"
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

            {/* Editable Recipient Name */}
            <div className="mb-2.5">
              <label className="block text-[11px] font-black text-amber-950 mb-1">
                {t.certNameLabel}
              </label>
              <input
                type="text"
                value={state.playerName}
                onChange={(e) =>
                  dispatch({ type: 'SET_PLAYER_NAME', name: e.target.value })
                }
                className="w-full min-h-[40px] rounded-xl bg-white border-2 border-amber-500 px-3 text-sm font-black text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            {/* Official Certificate Preview Card */}
            <div className="rounded-2xl bg-gradient-to-b from-emerald-950 via-emerald-900 to-teal-950 border-3 border-amber-400 p-3 text-white shadow-inner mb-3">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                    {state.teamCode} · {currentTierTitle}
                  </div>
                  <div className="text-base font-black text-white leading-tight">
                    {state.playerName || 'Éco-Citoyen TuniGrön'}
                  </div>
                </div>
                <div className="shrink-0 w-11 h-11 rounded-full bg-gradient-to-b from-amber-300 to-amber-500 border-2 border-white flex flex-col items-center justify-center text-amber-950 shadow">
                  <span className="text-[8px] font-black uppercase leading-none">
                    Niv.
                  </span>
                  <span className="text-sm font-black leading-none">
                    {state.level}
                  </span>
                </div>
              </div>

              {/* 4 Environmental Impact Metrics */}
              <div className="grid grid-cols-2 gap-1.5 text-center mb-2">
                <div className="rounded-xl bg-emerald-900/90 border border-emerald-600 p-2">
                  <div className="text-[10px] font-bold text-emerald-200">
                    {STRINGS[state.lang].nationalGreening}
                  </div>
                  <div className="text-base font-black text-lime-300 tabular-nums">
                    {nationalGreenPct}%
                  </div>
                </div>
                <div className="rounded-xl bg-emerald-900/90 border border-emerald-600 p-2">
                  <div className="text-[10px] font-bold text-emerald-200">
                    {t.certWasteDiverted}
                  </div>
                  <div className="text-base font-black text-amber-300 tabular-nums">
                    {wasteDivertedKg} kg
                  </div>
                </div>
                <div className="rounded-xl bg-emerald-900/90 border border-emerald-600 p-2">
                  <div className="text-[10px] font-bold text-emerald-200">
                    {t.certCo2Saved}
                  </div>
                  <div className="text-base font-black text-sky-300 tabular-nums">
                    -{co2SavedKg} kg
                  </div>
                </div>
                <div className="rounded-xl bg-emerald-900/90 border border-emerald-600 p-2">
                  <div className="text-[10px] font-bold text-emerald-200">
                    {t.certWaterSaved}
                  </div>
                  <div className="text-base font-black text-teal-200 tabular-nums">
                    {waterSavedLiters} L
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] font-extrabold text-emerald-200 pt-1 border-t border-emerald-800">
                <span>
                  {t.totalBadgesProgress} : {unlockedBadgesCount}/
                  {ACHIEVEMENTS.length}
                </span>
                <span>Vaga Team · Green Hackathon</span>
              </div>
            </div>

            {certDownloaded && (
              <div className="mb-2 rounded-xl bg-emerald-100 border border-emerald-400 px-3 py-1.5 text-center text-xs font-black text-emerald-900">
                {t.certDownloadedMsg}
              </div>
            )}

            <button
              type="button"
              onClick={handleDownloadCertificatePng}
              className="btn-game w-full min-h-[46px] rounded-2xl bg-gradient-to-b from-amber-400 to-orange-500 border-b-4 border-amber-800 text-white font-black text-xs flex items-center justify-center gap-2 shadow-lg"
            >
              <StarIcon size={18} />
              <span>{t.certDownloadBtn}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
