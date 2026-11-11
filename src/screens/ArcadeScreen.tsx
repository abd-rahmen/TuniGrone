import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BinType,
  REGION_LEVELS,
  REGIONAL_ECO_FACTS,
  RegionId,
  RegionLevelConfig,
  RULE_TEXTS,
  WASTE_ITEMS,
  WasteItem,
} from '../data/items';
import { BoosterType, useGame } from '../store/gameStore';
import { STRINGS } from '../i18n/strings';
import {
  BinIcon,
  CoinIcon,
  FlameIcon,
  HeartIcon,
  LeafIcon,
  PauseIcon,
  PlayIcon,
  StarIcon,
  WarningIcon,
} from '../art/icons';
import { WasteItemArt } from '../art/wasteArt';
import { ZitounaMascot } from '../art/zitouna';
import { sound } from '../audio/sound';

interface Particle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
}

/**
 * Generates the competitive mission queue for a given region & level:
 * - Prioritizes the region's 6 traditional Tunisian specialty products (Nord, Centre, Sud)
 * - Scales item count, conveyor speed, Ramadan bread loaves, and dirty pizza box traps by level (1..5)
 * - Never the same item 3 times in a row
 * - Never more than 2 consecutive items of the same bin
 */
function buildMissionQueue(
  levelCfg: RegionLevelConfig,
  isTraining: boolean
): WasteItem[] {
  const count = isTraining ? 30 : levelCfg.totalItems;
  const region = levelCfg.region;

  const nonSaveItems = WASTE_ITEMS.filter(
    (i) => i.bin !== 'SAUVER' && (!i.regionSpecialty || i.regionSpecialty === region)
  );
  const regionalSpecialties = nonSaveItems.filter(
    (i) => i.regionSpecialty === region
  );
  const organicItems = nonSaveItems.filter((i) => i.bin === 'ORGANIQUE');
  const otherItems = nonSaveItems.filter((i) => i.bin !== 'ORGANIQUE');
  const breadItem = WASTE_ITEMS.find((i) => i.bin === 'SAUVER')!;
  const trapItem = WASTE_ITEMS.find((i) => i.isTrap)!;

  const rawPool: WasteItem[] = [];

  if (isTraining) {
    for (let i = 0; i < count; i++) {
      rawPool.push(WASTE_ITEMS[Math.floor(Math.random() * WASTE_ITEMS.length)]);
    }
  } else {
    // Always include at least 5 traditional specialty items from this region (Nord / Centre / Sud)
    for (let i = 0; i < Math.min(6, regionalSpecialties.length); i++) {
      rawPool.push(regionalSpecialties[i]);
    }
    // Add level-configured Ramadan bread loaves
    for (let i = 0; i < levelCfg.breadCount; i++) {
      rawPool.push(breadItem);
    }
    // Add level-configured dirty pizza box traps
    for (let i = 0; i < levelCfg.trapCount; i++) {
      rawPool.push(trapItem);
    }

    if (region === 'centre') {
      // Ensure at least 50% organic items in Centre
      const targetOrganic = Math.floor(count * 0.5);
      while (rawPool.filter((i) => i.bin === 'ORGANIQUE').length < targetOrganic && rawPool.length < count) {
        rawPool.push(organicItems[Math.floor(Math.random() * organicItems.length)]);
      }
      while (rawPool.length < count) {
        rawPool.push(otherItems[Math.floor(Math.random() * otherItems.length)]);
      }
    } else {
      while (rawPool.length < count) {
        rawPool.push(nonSaveItems[Math.floor(Math.random() * nonSaveItems.length)]);
      }
    }
  }

  // Shuffle and enforce constraints: never >2 consecutive of same bin, never 3 identical items
  const arranged: WasteItem[] = [];
  const remaining = [...rawPool].sort(() => Math.random() - 0.5);

  while (remaining.length > 0) {
    const n = arranged.length;
    let pickedIdx = remaining.findIndex((candidate) => {
      if (
        n >= 2 &&
        arranged[n - 1].bin === candidate.bin &&
        arranged[n - 2].bin === candidate.bin
      ) {
        return false;
      }
      if (
        n >= 2 &&
        arranged[n - 1].id === candidate.id &&
        arranged[n - 2].id === candidate.id
      ) {
        return false;
      }
      return true;
    });

    if (pickedIdx === -1) {
      const fallback = nonSaveItems.find(
        (c) =>
          !(
            n >= 2 &&
            arranged[n - 1].bin === c.bin &&
            arranged[n - 2].bin === c.bin
          )
      );
      if (fallback) {
        arranged.push(fallback);
        remaining.pop();
        continue;
      }
      pickedIdx = 0;
    }

    arranged.push(remaining[pickedIdx]);
    remaining.splice(pickedIdx, 1);
  }

  return arranged;
}

export const ArcadeScreen: React.FC = () => {
  const { state, dispatch } = useGame();
  const activeGame = state.activeGame!;
  const isTraining = activeGame.mode === 'training';
  const region: RegionId = activeGame.region;
  const regionLevel = activeGame.regionLevel || 1;
  const levelCfg =
    REGION_LEVELS[region].find((l) => l.level === regionLevel) ||
    REGION_LEVELS[region][0];

  const t = STRINGS[state.lang].arcade;
  const tb = STRINGS[state.lang].bins;
  const tr = STRINGS[state.lang].regions;

  const [queue, setQueue] = useState<WasteItem[]>(() =>
    buildMissionQueue(levelCfg, isTraining)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [tndSession, setTndSession] = useState(0);
  const [greenSession, setGreenSession] = useState(0);
  const [breadSavedSession, setBreadSavedSession] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [organicContaminations, setOrganicContaminations] = useState(0);

  // Belt progress: 0 (top of belt) to 100 (bottom of belt)
  const [itemYProgress, setItemYProgress] = useState(0);
  const [beltOffset, setBeltOffset] = useState(0);

  // Interactive feedback states
  const [paused, setPaused] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [openedBin, setOpenedBin] = useState<BinType | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [slowmoUntil, setSlowmoUntil] = useState<number>(0);
  const [shieldActive, setShieldActive] = useState<boolean>(false);
  const [boosterToast, setBoosterToast] = useState<string | null>(null);
  const [coachModal, setCoachModal] = useState<{
    reason: 'wrong' | 'missed';
    item: WasteItem;
    chosenBin?: BinType;
  } | null>(null);
  const [endModal, setEndModal] = useState<{
    victory: boolean;
    starsEarned: number;
    accuracy: number;
  } | null>(null);

  const [dragDelta, setDragDelta] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const dragStartRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const currentItem = queue[currentIndex] || null;
  const nextItem = queue[currentIndex + 1] || null;
  const isEasyColorHint = isTraining || regionLevel === 1;
  const comboMultiplier = combo >= 6 ? 3 : combo >= 3 ? 2 : 1;
  const isSlowmoActive = slowmoUntil > Date.now();

  const triggerBoosterToast = useCallback((msg: string) => {
    setBoosterToast(msg);
    setTimeout(() => {
      setBoosterToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  }, []);

  // Reset mission state whenever region or regionLevel changes
  useEffect(() => {
    setQueue(buildMissionQueue(levelCfg, isTraining));
    setCurrentIndex(0);
    setLives(3);
    setCombo(0);
    setBestStreak(0);
    setScore(0);
    setTndSession(0);
    setGreenSession(0);
    setBreadSavedSession(0);
    setCorrectCount(0);
    setAttemptCount(0);
    setOrganicContaminations(0);
    setItemYProgress(0);
    setSlowmoUntil(0);
    setShieldActive(false);
    setCoachModal(null);
    setEndModal(null);
  }, [region, regionLevel, isTraining, levelCfg]);

  // Spawn up to 16 particles (strictly <= 24 particles cap)
  const spawnParticles = useCallback((bin: BinType) => {
    const colorMap: Record<BinType, string> = {
      PAPIER: '#60a5fa',
      PLASTIQUE: '#f87171',
      VERRE: '#4ade80',
      ORGANIQUE: '#fbbf24',
      SAUVER: '#fde047',
    };
    const baseX =
      bin === 'PAPIER'
        ? 15
        : bin === 'PLASTIQUE'
        ? 38
        : bin === 'VERRE'
        ? 62
        : bin === 'ORGANIQUE'
        ? 85
        : 50;

    const burst: Particle[] = Array.from({ length: 12 }).map((_, idx) => {
      const angle = (Math.PI * 2 * idx) / 12;
      return {
        id: Date.now() + idx,
        x: baseX,
        y: 78,
        dx: Math.cos(angle) * 38,
        dy: Math.sin(angle) * 38 - 18,
        color: colorMap[bin],
      };
    });

    setParticles((prev) => [...prev.slice(-12), ...burst].slice(0, 24));
    setTimeout(() => {
      setParticles([]);
    }, 550);
  }, []);

  // Advance to next item or complete mission
  const advanceToNextItem = useCallback(
    (
      nextCorrectCount: number,
      nextAttemptCount: number,
      nextScore: number,
      currentQueue: WasteItem[]
    ) => {
      if (currentIndex + 1 >= currentQueue.length) {
        if (isTraining) {
          // Endless refill in training mode
          setQueue((q) => [...q, ...buildMissionQueue(levelCfg, true)]);
          setCurrentIndex((i) => i + 1);
          setItemYProgress(0);
          return;
        }
        const acc =
          nextAttemptCount > 0
            ? Math.round((nextCorrectCount / nextAttemptCount) * 100)
            : 100;
        const starsEarned =
          acc >= 92 && nextScore >= levelCfg.targetScore
            ? 3
            : acc >= 78
            ? 2
            : 1;
        dispatch({
          type: 'COMPLETE_MISSION',
          region,
          regionLevel,
          starsEarned,
          score: nextScore,
        });
        setTndSession((tnd) => tnd + levelCfg.rewardTnd);
        setGreenSession(
          (g) =>
            Math.round((g + levelCfg.greenBoost + starsEarned * 1.5) * 10) / 10
        );
        sound.playFanfare();
        setEndModal({
          victory: true,
          starsEarned,
          accuracy: acc,
        });
      } else {
        setCurrentIndex((i) => i + 1);
        setItemYProgress(0);
      }
    },
    [currentIndex, dispatch, isTraining, levelCfg, region, regionLevel]
  );

  // Handle item reaching the bottom unsorted ("Lot raté")
  const handleMissedItem = useCallback(() => {
    if (!currentItem) return;

    // If Bio-Shield booster is active, absorb the missed item and auto-sort it safely!
    if (shieldActive) {
      sound.playCoin();
      setShieldActive(false);
      triggerBoosterToast(t.shieldProtectedToast);
      spawnParticles(currentItem.bin);
      setCurrentIndex((i) => i + 1);
      setItemYProgress(0);
      return;
    }

    sound.playError();
    setShaking(true);
    setTimeout(() => setShaking(false), 450);

    setCombo(0);
    setAttemptCount((a) => a + 1);

    // Put missed item back later in the mission queue so the player must sort it
    setQueue((prev) => {
      const copy = [...prev];
      const insertAt = Math.min(
        copy.length,
        currentIndex + 2 + Math.floor(Math.random() * 3)
      );
      copy.splice(insertAt, 0, currentItem);
      return copy;
    });

    const nextLives = isTraining ? lives : lives - 1;
    if (!isTraining) {
      setLives(nextLives);
    }

    setCoachModal({
      reason: 'missed',
      item: currentItem,
    });
  }, [
    currentIndex,
    currentItem,
    isTraining,
    lives,
    shieldActive,
    spawnParticles,
    t.shieldProtectedToast,
    triggerBoosterToast,
  ]);

  const handleMissedRef = useRef(handleMissedItem);
  useEffect(() => {
    handleMissedRef.current = handleMissedItem;
  }, [handleMissedItem]);

  // Pause when tab is hidden
  useEffect(() => {
    const onVisChange = () => {
      if (document.hidden) {
        setPaused(true);
      }
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, []);

  // requestAnimationFrame loop with delta time for the conveyor belt
  useEffect(() => {
    if (paused || coachModal || endModal || !currentItem) return;

    let lastTime = performance.now();
    let frameId = 0;
    const baseSpeedFactor = isTraining ? 1.0 : levelCfg.speedMultiplier;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const slowMult = slowmoUntil > Date.now() ? 0.55 : 1.0;
      const effectiveSpeed = baseSpeedFactor * slowMult;
      // Level 1 (*1) is intentionally very slow (10% of belt per second ~ 9.6s to cross)
      const baseRate = isTraining || regionLevel === 1 ? 10 : 17;
      const beltSpeedPerSec = baseRate * effectiveSpeed;

      setBeltOffset((prev) => (prev + dt * 65 * effectiveSpeed) % 40);
      setItemYProgress((prev) => {
        const next = prev + dt * beltSpeedPerSec;
        if (next >= 96) {
          handleMissedRef.current();
          return 96;
        }
        return next;
      });

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [
    paused,
    coachModal,
    endModal,
    currentItem,
    isTraining,
    regionLevel,
    levelCfg.speedMultiplier,
    slowmoUntil,
  ]);

  // Handle tapping a bin
  const handleSelectBin = (chosenBin: BinType) => {
    if (paused || coachModal || endModal || !currentItem) return;

    const isCorrect = currentItem.bin === chosenBin;

    // If wrong sort but Bio-Shield is active, absorb the mistake and protect streak & lives!
    if (!isCorrect && shieldActive) {
      sound.playCoin();
      setShieldActive(false);
      triggerBoosterToast(t.shieldProtectedToast);
      spawnParticles(currentItem.bin);
      setOpenedBin(currentItem.bin);
      setTimeout(() => setOpenedBin(null), 260);
      advanceToNextItem(correctCount + 1, attemptCount + 1, score + 100, queue);
      return;
    }

    const nextAttempt = attemptCount + 1;
    setAttemptCount(nextAttempt);

    dispatch({
      type: 'RECORD_SORT',
      itemId: currentItem.id,
      binChosen: chosenBin,
      correct: isCorrect,
      comboMultiplier,
      region: isTraining ? 'training' : region,
    });

    if (isCorrect) {
      const nextCombo = combo + 1;
      const nextMult = nextCombo >= 6 ? 3 : nextCombo >= 3 ? 2 : 1;
      const nextCorrect = correctCount + 1;
      const nextScore = score + 100 * nextMult;

      sound.playCorrect(nextCombo);
      setOpenedBin(chosenBin);
      setTimeout(() => setOpenedBin(null), 260);
      spawnParticles(chosenBin);

      setCombo(nextCombo);
      setBestStreak((b) => Math.max(b, nextCombo));
      setCorrectCount(nextCorrect);
      setScore(nextScore);

      if (!isTraining) {
        const earnedTnd = chosenBin === 'SAUVER' ? 15 : 5 * comboMultiplier;
        setTndSession((tnd) => tnd + earnedTnd);
        setGreenSession((g) => Math.round((g + 0.6) * 10) / 10);
      }
      if (chosenBin === 'SAUVER') {
        setBreadSavedSession((b) => b + 1);
      }

      advanceToNextItem(nextCorrect, nextAttempt, nextScore, queue);
    } else {
      // Wrong sort ("Lot contaminé !")
      sound.playError();
      setShaking(true);
      setTimeout(() => setShaking(false), 450);

      setCombo(0);
      if (chosenBin === 'ORGANIQUE' && currentItem.bin !== 'ORGANIQUE') {
        setOrganicContaminations((c) => c + 1);
      }

      // Wrong items come back later in the same mission
      setQueue((prev) => {
        const copy = [...prev];
        const insertAt = Math.min(
          copy.length,
          currentIndex + 2 + Math.floor(Math.random() * 3)
        );
        copy.splice(insertAt, 0, currentItem);
        return copy;
      });

      const nextLives = isTraining ? lives : lives - 1;
      if (!isTraining) {
        setLives(nextLives);
      }

      setCoachModal({
        reason: 'wrong',
        item: currentItem,
        chosenBin,
      });
    }
  };

  // Activate one of the 3 Arcade Eco-Boosters (Magnet, Solar Slow-Mo, Bio-Shield)
  const handleUseBooster = (booster: BoosterType) => {
    if (paused || coachModal || endModal || !currentItem) return;
    const costMap: Record<BoosterType, number> = {
      magnet: 40,
      slowmo: 35,
      shield: 45,
    };
    const charges = state.boosters?.[booster] || 0;
    const cost = costMap[booster];
    if (charges <= 0 && state.dinars < cost) {
      sound.playError();
      return;
    }

    dispatch({ type: 'USE_OR_BUY_BOOSTER', booster, costTnd: cost });

    if (booster === 'magnet') {
      triggerBoosterToast(t.magnetActivatedToast);
      handleSelectBin(currentItem.bin);
    } else if (booster === 'slowmo') {
      sound.playLevelUp();
      setSlowmoUntil(Date.now() + 8000);
      triggerBoosterToast(t.slowmoActivatedToast);
    } else if (booster === 'shield') {
      sound.playCoin();
      setShieldActive(true);
      triggerBoosterToast(t.shieldProtectedToast);
    }
  };

  // Dismiss Zitouna detective modal ("Compris !")
  const handleDismissCoach = () => {
    sound.playTap();
    setCoachModal(null);

    if (!isTraining && lives <= 0) {
      const acc =
        attemptCount > 0 ? Math.round((correctCount / attemptCount) * 100) : 0;
      setEndModal({
        victory: false,
        starsEarned: 0,
        accuracy: acc,
      });
      return;
    }

    setCurrentIndex((i) => i + 1);
    setItemYProgress(0);
  };

  const handleRestartMission = () => {
    sound.playTap();
    setQueue(buildMissionQueue(levelCfg, isTraining));
    setCurrentIndex(0);
    setLives(3);
    setCombo(0);
    setBestStreak(0);
    setScore(0);
    setTndSession(0);
    setGreenSession(0);
    setBreadSavedSession(0);
    setCorrectCount(0);
    setAttemptCount(0);
    setOrganicContaminations(0);
    setItemYProgress(0);
    setCoachModal(null);
    setEndModal(null);
  };

  const handleNextLevel = () => {
    sound.playFanfare();
    dispatch({
      type: 'START_GAME',
      mode: 'mission',
      region,
      regionLevel: Math.min(5, regionLevel + 1),
    });
  };

  const showBreadButton = isTraining || levelCfg.hasBread;
  const organicPurityPct = Math.max(0, 100 - organicContaminations * 25);
  const sudCollectionPct = Math.min(
    100,
    Math.round((correctCount / levelCfg.totalItems) * 100)
  );
  const targetScorePct = Math.min(
    100,
    Math.round((score / levelCfg.targetScore) * 100)
  );

  return (
    <div
      className={`relative flex-1 w-full h-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 text-white select-none ${
        shaking ? 'animate-shake' : ''
      }`}
    >
      {/* Industrial Sorting Hall Background Decor */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        viewBox="0 0 430 850"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="55" cy="180" r="65" stroke="#64748b" strokeWidth="14" strokeDasharray="18 10" fill="none" />
        <circle cx="380" cy="210" r="55" stroke="#64748b" strokeWidth="12" strokeDasharray="14 8" fill="none" />
        <rect x="20" y="310" width="85" height="110" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="3" />
        <rect x="325" y="320" width="85" height="110" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="3" />
      </svg>

      {/* TOP ARCADE HUD (Clean Single Row + Slim Progress Bar) */}
      <div className="relative z-20 px-3 safe-top pb-1.5 bg-slate-950/90 border-b border-slate-800">
        <div className="flex items-center justify-between gap-2">
          {/* Left: Items Remaining + Score */}
          <div className="flex items-center gap-1.5">
            {!isTraining && (
              <div className="bg-emerald-950/90 border border-emerald-500/60 rounded-xl px-2.5 py-1 flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-emerald-200">
                  {t.itemsLeft}
                </span>
                <span className="text-sm font-black text-lime-300 tabular-nums">
                  {Math.max(0, queue.length - currentIndex)}
                </span>
              </div>
            )}
            <div className="bg-blue-950/90 border border-blue-500/60 rounded-xl px-2.5 py-1 flex items-center gap-1.5">
              <span className="text-sm font-black text-white tabular-nums">
                {score}
              </span>
              {comboMultiplier > 1 && (
                <span className="px-1.5 py-0.2 rounded bg-amber-400 text-slate-950 text-[10px] font-black">
                  {comboMultiplier}x
                </span>
              )}
            </div>
          </div>

          {/* Right: Lives (3 Hearts) & Pause Button */}
          <div className="flex items-center gap-1.5">
            {isTraining ? (
              <button
                type="button"
                onClick={() => {
                  sound.playTap();
                  dispatch({ type: 'EXIT_GAME' });
                }}
                className="btn-game px-3 py-1 rounded-xl bg-amber-500 border-b-2 border-amber-800 text-xs font-black text-slate-950"
              >
                {t.stopTraining}
              </button>
            ) : (
              <div className="flex items-center gap-0.5 bg-slate-900/90 border border-slate-700 rounded-xl px-2 py-1">
                {[1, 2, 3].map((h) => (
                  <HeartIcon key={h} size={17} active={lives >= h} />
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                sound.playTap();
                setPaused(true);
              }}
              aria-label={t.paused}
              className="btn-game w-9 h-9 rounded-xl bg-sky-500 border-b-2 border-sky-800 flex items-center justify-center"
            >
              <PauseIcon size={17} />
            </button>
          </div>
        </div>

        {/* Single Slim Progress Bar */}
        {!isTraining && (
          <div className="mt-1.5 flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-300 truncate">
              {tr[region]} · Niv.{regionLevel}
            </span>
            <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-lime-400 to-emerald-400 transition-transform duration-300 origin-left"
                style={{
                  transform: `scaleX(${
                    (region === 'nord'
                      ? targetScorePct
                      : region === 'centre'
                      ? organicPurityPct
                      : sudCollectionPct) / 100
                  })`,
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* CENTER CONVEYOR BELT PLAYFIELD (Supports Direct Touch Drag / Swipe-to-Sort!) */}
      <div
        onPointerDown={(e) => {
          if (paused || coachModal || endModal || !currentItem) return;
          dragStartRef.current = { x: e.clientX, y: e.clientY, active: true };
          setDragDelta({ x: 0, y: 0 });
        }}
        onPointerMove={(e) => {
          if (!dragStartRef.current.active) return;
          setDragDelta({
            x: e.clientX - dragStartRef.current.x,
            y: e.clientY - dragStartRef.current.y,
          });
        }}
        onPointerUp={(e) => {
          if (!dragStartRef.current.active) return;
          dragStartRef.current.active = false;
          const dx = e.clientX - dragStartRef.current.x;
          const dy = e.clientY - dragStartRef.current.y;
          setDragDelta({ x: 0, y: 0 });

          // If player swiped or dragged at least 32px, sort into the bin in that direction!
          if (Math.hypot(dx, dy) >= 32 && currentItem) {
            if (dy < -40 && showBreadButton) {
              handleSelectBin('SAUVER');
              return;
            }
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = Math.max(
              0,
              Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))
            );
            const targetBin: BinType =
              relX < 0.25
                ? 'PAPIER'
                : relX < 0.5
                ? 'PLASTIQUE'
                : relX < 0.75
                ? 'VERRE'
                : 'ORGANIQUE';
            handleSelectBin(targetBin);
          }
        }}
        onPointerCancel={() => {
          dragStartRef.current.active = false;
          setDragDelta({ x: 0, y: 0 });
        }}
        className="relative flex-1 flex flex-col items-center justify-center overflow-hidden touch-none"
      >
        {/* Active Booster Status Toast */}
        {boosterToast && (
          <div className="absolute top-2 z-30 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-300 via-yellow-200 to-lime-300 border-2 border-amber-700 text-amber-950 text-xs font-black shadow-lg animate-bounce">
            {boosterToast}
          </div>
        )}

        {/* NEXT ITEM ("SUIVANT") PREVIEW BADGE */}
        {nextItem && (
          <div className="pointer-events-none absolute top-2 right-2.5 z-20 rounded-2xl bg-slate-900/90 border border-slate-700 px-2 py-1.5 flex items-center gap-1.5 shadow-md">
            <div className="bg-white/95 rounded-xl p-0.5">
              <WasteItemArt template={nextItem.template} size={28} />
            </div>
            <div className="text-left">
              <div className="text-[8px] font-black uppercase text-slate-400 leading-none">
                {state.lang === 'fr' ? 'Suivant' : 'التالي'}
              </div>
              <div className="text-[10px] font-extrabold text-white max-w-[68px] truncate leading-tight">
                {state.lang === 'fr' ? nextItem.nameFr : nextItem.nameAr}
              </div>
            </div>
          </div>
        )}

        {/* Swipe / Level-1 Hint Pill on Left */}
        {isEasyColorHint && (
          <div className="pointer-events-none absolute top-2 left-2.5 z-20 rounded-xl bg-emerald-950/85 border border-emerald-500/50 px-2 py-1 text-[9px] font-black text-lime-300">
            {state.lang === 'fr'
              ? 'Glisse ou touche un bac ↓'
              : 'اسحب أو المس الحاوية ↓'}
          </div>
        )}

        {/* Vertical Industrial Conveyor Belt */}
        <div
          className={`relative w-44 h-full bg-slate-800 border-x-8 shadow-[inset_0_0_24px_rgba(0,0,0,0.85)] overflow-visible transition-colors duration-300 ${
            shieldActive
              ? 'border-emerald-400 ring-4 ring-emerald-400/50'
              : isSlowmoActive
              ? 'border-sky-400 ring-4 ring-sky-400/50'
              : 'border-amber-500'
          }`}
        >
          {/* Metallic Side Rails */}
          <div className="absolute inset-y-0 left-0 w-2 bg-amber-300/40" />
          <div className="absolute inset-y-0 right-0 w-2 bg-amber-300/40" />

          {/* Active Bio-Shield Barrier Glow at Bottom of Belt */}
          {shieldActive && (
            <div className="pointer-events-none absolute inset-x-0 bottom-5 h-3 bg-gradient-to-r from-emerald-400 via-lime-300 to-emerald-400 opacity-85 animate-pulse" />
          )}

          {/* Animated Conveyor Tread Lines */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute inset-x-0 -top-12 bottom-0 flex flex-col justify-between"
              style={{ transform: `translateY(${beltOffset}px)` }}
            >
              {Array.from({ length: 18 }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-full h-1.5 bg-slate-700 border-b border-slate-950/80"
                />
              ))}
            </div>
          </div>

          {/* Danger Zone Striping at Bottom of Belt */}
          <div className="absolute bottom-0 inset-x-0 h-5 bg-gradient-to-r from-red-600/60 via-amber-500/60 to-red-600/60 border-t border-red-400/50" />

          {/* Active Sliding Waste Item (Follows finger when dragged!) */}
          {currentItem && (
            <div
              className="absolute inset-x-0 top-0 z-30 flex flex-col items-center cursor-grab active:cursor-grabbing will-change-transform"
              style={{
                transform: `translate(${dragDelta.x}px, ${
                  itemYProgress * 3.4 + dragDelta.y
                }px)`,
              }}
            >
              <div
                className={`relative bg-white/95 rounded-3xl p-2 shadow-xl border-3 border-b-4 ${
                  isEasyColorHint
                    ? currentItem.bin === 'PAPIER'
                      ? 'border-blue-500 ring-3 ring-blue-400/70'
                      : currentItem.bin === 'PLASTIQUE'
                      ? 'border-red-500 ring-3 ring-red-400/70'
                      : currentItem.bin === 'VERRE'
                      ? 'border-emerald-500 ring-3 ring-emerald-400/70'
                      : currentItem.bin === 'ORGANIQUE'
                      ? 'border-amber-600 ring-3 ring-amber-400/70'
                      : 'border-yellow-400 ring-3 ring-yellow-300'
                    : 'border-slate-800'
                }`}
              >
                <WasteItemArt template={currentItem.template} size={74} />
                {(currentItem.isTrap || currentItem.isSave) && (
                  <span className="absolute -top-2 -right-2">
                    <WarningIcon size={24} />
                  </span>
                )}
              </div>
              {currentItem.regionSpecialty && (
                <span className="mt-1 px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 text-[9px] font-black uppercase tracking-tight shadow">
                  {state.lang === 'fr'
                    ? `Spécialité · ${currentItem.specialtyCityFr || tr[currentItem.regionSpecialty]}`
                    : `منتج تقليدي · ${currentItem.specialtyCityAr || tr[currentItem.regionSpecialty]}`}
                </span>
              )}
              <span className="mt-0.5 px-2.5 py-0.5 rounded-full bg-slate-950/90 border border-slate-600 text-xs font-extrabold text-white text-center shadow max-w-[168px] truncate">
                {state.lang === 'fr' ? currentItem.nameFr : currentItem.nameAr}
              </span>
            </div>
          )}
        </div>

        {/* Particle Burst Overlay (<= 24 particles, CSS transform only) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-20">
          {particles.map((p) => (
            <span
              key={p.id}
              className="absolute w-3 h-3 rounded-full transition-all duration-500 ease-out"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                backgroundColor: p.color,
                transform: `translate(${p.dx}px, ${p.dy}px) scale(0.4)`,
              }}
            />
          ))}
        </div>
      </div>

      {/* BOTTOM SORTING BINS + TACTICAL ECO-BOOSTERS + GOLD SAUVER BUTTON */}
      <div className="relative z-20 px-2.5 pt-1.5 safe-bottom bg-gradient-to-t from-slate-950 via-slate-900/95 to-transparent">
        {/* 3 TACTICAL ECO-BOOSTERS BAR (Magnet, Solar Slow-Mo, Bio-Shield) */}
        <div className="grid grid-cols-3 gap-1.5 mb-2">
          {(
            [
              {
                id: 'magnet' as const,
                label: t.boosterMagnet,
                cost: 40,
                charges: state.boosters?.magnet || 0,
                active: false,
                bg: 'from-cyan-500 to-blue-700 border-blue-950',
              },
              {
                id: 'slowmo' as const,
                label: t.boosterSlowmo,
                cost: 35,
                charges: state.boosters?.slowmo || 0,
                active: isSlowmoActive,
                bg: 'from-amber-400 to-orange-600 border-amber-950',
              },
              {
                id: 'shield' as const,
                label: t.boosterShield,
                cost: 45,
                charges: state.boosters?.shield || 0,
                active: shieldActive,
                bg: 'from-lime-400 to-emerald-600 border-emerald-950',
              },
            ]
          ).map((b) => {
            const canAfford = b.charges > 0 || state.dinars >= b.cost;
            return (
              <button
                key={b.id}
                type="button"
                disabled={!canAfford}
                onClick={() => handleUseBooster(b.id)}
                className={`btn-game relative min-h-[38px] rounded-xl bg-gradient-to-b ${b.bg} border-b-3 px-2 py-1 flex items-center justify-between gap-1 text-white shadow ${
                  b.active ? 'ring-2 ring-yellow-200 animate-pulse' : ''
                } ${!canAfford ? 'opacity-50' : ''}`}
              >
                <div className="flex items-center gap-1 min-w-0">
                  {b.id === 'magnet' && (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="shrink-0">
                      <path
                        d="M6 4v7a6 6 0 0 0 12 0V4M6 4h4v7a2 2 0 0 0 4 0V4h4"
                        stroke="#ffffff"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {b.id === 'slowmo' && (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="shrink-0">
                      <circle cx="12" cy="12" r="8" stroke="#ffffff" strokeWidth="2.4" />
                      <path d="M12 8v4l2.5 2.5" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  )}
                  {b.id === 'shield' && (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="shrink-0">
                      <path
                        d="M12 3L4 7v5c0 5 3.4 9.4 8 10 4.6-.6 8-5 8-10V7l-8-4z"
                        stroke="#ffffff"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  <span className="text-[10px] font-black truncate">
                    {b.label}
                  </span>
                </div>
                <span className="shrink-0 px-1.5 py-0.5 rounded-md bg-slate-950/50 text-[10px] font-black tabular-nums">
                  {b.charges > 0 ? `x${b.charges}` : `${b.cost} TND`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Golden SAUVER Button (shown in missions that contain Ramadan bread or training) */}
        {showBreadButton && (
          <div className="mb-2 flex justify-center">
            <button
              type="button"
              onClick={() => handleSelectBin('SAUVER')}
              className={`btn-game min-h-[46px] px-5 rounded-2xl bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 border-2 border-b-4 border-amber-900 text-amber-950 font-black text-sm flex items-center gap-2 shadow-lg ${
                currentItem?.bin === 'SAUVER' ? 'ring-4 ring-yellow-200 scale-105' : ''
              }`}
            >
              <BinIcon bin="SAUVER" size={24} />
              <span>{tb.SAUVER} (Pain Ramadan)</span>
            </button>
          </div>
        )}

        {/* 4 Fixed Color Bins: PAPIER blue, PLASTIQUE red, VERRE green, ORGANIQUE brown */}
        <div className="grid grid-cols-4 gap-2">
          {(
            [
              {
                bin: 'PAPIER' as const,
                bg: 'from-blue-400 to-blue-600',
                lid: 'bg-blue-300 border-blue-800',
                border: 'border-blue-900',
              },
              {
                bin: 'PLASTIQUE' as const,
                bg: 'from-red-400 to-red-600',
                lid: 'bg-red-300 border-red-800',
                border: 'border-red-900',
              },
              {
                bin: 'VERRE' as const,
                bg: 'from-emerald-400 to-emerald-600',
                lid: 'bg-emerald-300 border-emerald-800',
                border: 'border-emerald-900',
              },
              {
                bin: 'ORGANIQUE' as const,
                bg: 'from-amber-600 to-amber-800',
                lid: 'bg-amber-500 border-amber-950',
                border: 'border-amber-950',
              },
            ]
          ).map(({ bin, bg, lid, border }) => {
            const isOpen = openedBin === bin;
            const isHintMatch = isEasyColorHint && currentItem?.bin === bin;
            return (
              <button
                key={bin}
                type="button"
                onClick={() => handleSelectBin(bin)}
                className={`btn-game relative min-h-[82px] rounded-2xl bg-gradient-to-b ${bg} border-2 border-b-4 ${border} p-1.5 flex flex-col items-center justify-between shadow-lg ${
                  isHintMatch ? 'ring-3 ring-yellow-300 -translate-y-0.5' : ''
                }`}
              >
                {/* Animated Bin Lid */}
                <div
                  className={`w-full h-3 rounded-t-xl border-2 ${lid} transition-transform duration-200 origin-top ${
                    isOpen ? '-translate-y-2.5 -rotate-12' : ''
                  }`}
                />

                {/* Bin Icon */}
                <div className="my-0.5 flex flex-col items-center">
                  <BinIcon bin={bin} size={28} />
                </div>

                <span className="w-full text-[11px] font-black text-white tracking-tight text-center truncate bg-black/25 rounded-lg py-0.5 px-1">
                  {tb[bin]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ZITOUNA DETECTIVE COACH MODAL ON SORTING ERROR OR MISSED ITEM */}
      {coachModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4">
          <div className="w-full max-w-[385px] rounded-3xl bg-gradient-to-b from-red-500 via-orange-500 to-red-600 border-4 border-b-8 border-red-900 p-4 shadow-2xl">
            {/* Warning Banner */}
            <div className="flex items-center justify-center gap-2 mb-3">
              <WarningIcon size={28} />
              <h2 className="text-xl font-black text-yellow-200 drop-shadow">
                {coachModal.reason === 'wrong' ? t.contaminatedTitle : t.missedTitle}
              </h2>
              <WarningIcon size={28} />
            </div>

            {/* Inner Cream Card with Detective Zitouna & Explanation */}
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-800 p-3.5 text-slate-900">
              <div className="flex items-center gap-3 mb-3">
                <ZitounaMascot mood="detective" size={92} className="shrink-0" />
                <div className="flex-1 bg-white rounded-2xl border-2 border-amber-700 p-2.5 shadow-inner">
                  {coachModal.reason === 'missed' && (
                    <p className="text-xs font-bold text-red-700 mb-1">
                      {t.missedDesc}
                    </p>
                  )}
                  <p className="text-xs font-extrabold text-amber-950 leading-relaxed">
                    {RULE_TEXTS[coachModal.item.ruleKey][state.lang]}
                  </p>
                </div>
              </div>

              {/* Item & Correct Bin Visual Comparison */}
              <div className="flex items-center justify-between gap-2 bg-amber-100/90 rounded-2xl p-2.5 border border-amber-300 mb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="bg-white rounded-xl p-1 border border-amber-300 shrink-0">
                    <WasteItemArt template={coachModal.item.template} size={42} />
                  </div>
                  <span className="text-xs font-black text-slate-900 truncate">
                    {state.lang === 'fr'
                      ? coachModal.item.nameFr
                      : coachModal.item.nameAr}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 bg-emerald-600 text-white px-2.5 py-1.5 rounded-xl border-b-2 border-emerald-900 shrink-0">
                  <BinIcon bin={coachModal.item.bin} size={18} />
                  <span className="text-xs font-black">
                    {tb[coachModal.item.bin]}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDismissCoach}
                className="btn-game w-full min-h-[48px] rounded-2xl bg-gradient-to-b from-lime-400 to-emerald-600 border-b-4 border-emerald-900 text-white font-black text-base shadow-lg"
              >
                {t.understood}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PAUSE MODAL */}
      {paused && !coachModal && !endModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
          <div className="w-full max-w-[340px] rounded-3xl bg-amber-50 border-4 border-b-8 border-emerald-800 p-5 text-center text-slate-900 shadow-2xl">
            <h3 className="text-xl font-black text-emerald-950 mb-4">
              {t.paused}
            </h3>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  sound.playTap();
                  setPaused(false);
                }}
                className="btn-game w-full min-h-[48px] rounded-2xl bg-gradient-to-b from-lime-400 to-emerald-600 border-b-4 border-emerald-900 text-white font-black text-sm flex items-center justify-center gap-2"
              >
                <PlayIcon size={18} />
                <span>{t.resume}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playTap();
                  dispatch({ type: 'EXIT_GAME' });
                }}
                className="btn-game w-full min-h-[46px] rounded-2xl bg-amber-200 border-b-4 border-amber-600 text-amber-950 font-black text-sm"
              >
                {t.quit}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MISSION END MODAL (Victory or Failed) */}
      {endModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4">
          <div className="w-full max-w-[385px] rounded-3xl bg-gradient-to-b from-amber-50 to-amber-100 border-4 border-b-8 border-emerald-800 p-5 text-center text-slate-900 shadow-2xl">
            <div className="flex justify-center mb-1">
              <ZitounaMascot
                mood={endModal.victory ? 'celebrating' : 'sad'}
                size={90}
              />
            </div>

            <div className="text-xs font-black text-emerald-700 uppercase">
              {tr[region]} · Niv.{regionLevel}/5 ·{' '}
              {state.lang === 'fr' ? levelCfg.cityFr : levelCfg.cityAr}
            </div>
            <h2 className="text-2xl font-black text-emerald-950 mb-1">
              {endModal.victory ? t.victoryTitle : t.failedTitle}
            </h2>

            {!endModal.victory && (
              <p className="text-xs font-bold text-red-800 mb-3">
                {t.failedDesc}
              </p>
            )}

            {/* Stars Row */}
            <div className="flex items-center justify-center gap-2 my-2.5">
              {[1, 2, 3].map((s) => (
                <StarIcon
                  key={s}
                  size={38}
                  filled={endModal.starsEarned >= s}
                />
              ))}
            </div>

            {/* Stats Summary Grid */}
            <div className="grid grid-cols-2 gap-2 mb-4 text-start">
              <div className="rounded-2xl bg-white border border-amber-300 p-2.5">
                <div className="text-[11px] font-bold text-slate-500">
                  {t.accuracy}
                </div>
                <div className="text-base font-black text-slate-900 tabular-nums">
                  {endModal.accuracy}%
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-amber-300 p-2.5">
                <div className="text-[11px] font-bold text-slate-500">
                  {t.tndEarned}
                </div>
                <div className="text-base font-black text-amber-700 tabular-nums flex items-center gap-1">
                  <CoinIcon size={18} />+{tndSession} TND
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-amber-300 p-2.5">
                <div className="text-[11px] font-bold text-slate-500">
                  {t.greenGain}
                </div>
                <div className="text-base font-black text-emerald-700 tabular-nums flex items-center gap-1">
                  <LeafIcon size={18} />+{greenSession}%
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-amber-300 p-2.5">
                <div className="text-[11px] font-bold text-slate-500">
                  {breadSavedSession > 0 ? t.breadSaved : t.bestStreak}
                </div>
                <div className="text-base font-black text-orange-600 tabular-nums">
                  {breadSavedSession > 0 ? `${breadSavedSession}` : `${bestStreak}x`}
                </div>
              </div>
            </div>

            {/* Real Ecological Impact Pill + Regional "Le Saviez-Vous ?" Eco-Fact */}
            <div className="rounded-2xl bg-emerald-950 text-white border-2 border-emerald-600 p-2.5 mb-3 text-start space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-black text-lime-300 border-b border-emerald-800 pb-1">
                <span>
                  {state.lang === 'fr' ? 'Impact Éco de la Mission :' : 'الأثر البيئي للمهمة :'}
                </span>
                <span className="tabular-nums">
                  -{(correctCount * 0.18).toFixed(1).replace('.', ',')} kg CO₂ · +
                  {Math.round(correctCount * 4.5)} L {state.lang === 'fr' ? 'eau' : 'ماء'}
                </span>
              </div>
              <p className="text-[11px] font-bold text-emerald-100 leading-snug">
                {
                  REGIONAL_ECO_FACTS[region][
                    (regionLevel - 1) % REGIONAL_ECO_FACTS[region].length
                  ][state.lang]
                }
              </p>
            </div>

            {/* Next Level CTA when victorious and level < 5 */}
            {endModal.victory && regionLevel < 5 && (
              <button
                type="button"
                onClick={handleNextLevel}
                className="btn-game w-full min-h-[48px] mb-2.5 rounded-2xl bg-gradient-to-b from-amber-400 to-orange-500 border-b-4 border-amber-800 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <PlayIcon size={18} />
                <span>
                  {t.nextLevel} ({regionLevel + 1}/5)
                </span>
              </button>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleRestartMission}
                className="btn-game min-h-[48px] rounded-2xl bg-amber-200 border-b-4 border-amber-600 text-amber-950 font-black text-sm"
              >
                {t.playAgain}
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playTap();
                  dispatch({ type: 'EXIT_GAME' });
                }}
                className="btn-game min-h-[48px] rounded-2xl bg-gradient-to-b from-lime-400 to-emerald-600 border-b-4 border-emerald-900 text-white font-black text-sm"
              >
                {t.backToMap}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

