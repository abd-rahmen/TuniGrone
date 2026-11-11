import React, { createContext, useContext, useEffect, useReducer } from 'react';
import {
  ACHIEVEMENTS,
  AchievementId,
  BinType,
  buildDynamicCityOrders,
  calculateOrderReward,
  CraftedItemId,
  FACTORIES,
  RECIPES,
  REGION_LEVELS,
  RegionId,
  WASTE_ITEMS,
} from '../data/items';
import { Language, TabId } from '../i18n/strings';
import { sound } from '../audio/sound';

export const STORAGE_KEY = 'tunigron.v2';

export interface SortAnalyticsEvent {
  ts: number;
  region: RegionId | 'training';
  itemId: string;
  binChosen: BinType;
  correct: boolean;
}

export type BoosterType = 'magnet' | 'slowmo' | 'shield';
export type DailyMissionId = 'daily_sort_10' | 'daily_save_craft' | 'daily_deliver_1';
export type MegaProjectId = 'bizerte_marine' | 'kairouan_green' | 'tozeur_solar';

export interface GameState {
  lang: Language;
  activeTab: TabId;
  tutorialCompleted: boolean;
  playerName: string;
  level: number;
  xp: number;
  dinars: number;
  lastIncomeDelta: { amount: number; id: number } | null;
  stars: number;
  dons: number;
  regions: Record<RegionId, number>;
  regionBestStars: Record<RegionId, number>;
  regionUnlockedLevel: Record<RegionId, number>;
  regionLevelStars: Record<RegionId, Record<number, number>>;
  regionLevelHighScores: Record<RegionId, Record<number, number>>;
  stock: Record<'PLASTIQUE' | 'PAPIER' | 'VERRE' | 'ORGANIQUE', number>;
  crafted: Record<CraftedItemId, number>;
  factories: Record<RegionId, number>;
  orderCooldowns: Record<string, number>;
  orderRotationSeed: number;
  orderCitySeeds: Record<string, number>;
  unlockedItems: string[];
  teamCode: string;
  teamBonusPoints: Record<string, number>;
  totalSortedCount: number;
  totalCraftedCount: number;
  totalOrdersDelivered: number;
  claimedAchievements: AchievementId[];
  boosters: Record<BoosterType, number>;
  dailyStreak: number;
  claimedDailyMissions: DailyMissionId[];
  dailyChestClaimed: boolean;
  megaProjects: MegaProjectId[];
  redeemedBinCodes: string[];
  redeemedCoupons: string[];
  quizBeforeScore: number | null;
  quizAfterScore: number | null;
  analytics: SortAnalyticsEvent[];
  activeGame: { mode: 'mission' | 'training'; region: RegionId; regionLevel?: number } | null;
}

export const INITIAL_NEW_GAME_STATE: GameState = {
  lang: 'fr',
  activeTab: 'carte',
  tutorialCompleted: false,
  playerName: 'Éco-Citoyen Béja',
  level: 1,
  xp: 0,
  dinars: 0,
  lastIncomeDelta: null,
  stars: 0,
  dons: 0,
  regions: { nord: 0, centre: 0, sud: 0 },
  regionBestStars: { nord: 0, centre: 0, sud: 0 },
  regionUnlockedLevel: { nord: 1, centre: 1, sud: 1 },
  regionLevelStars: {
    nord: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    centre: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    sud: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  },
  regionLevelHighScores: {
    nord: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    centre: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    sud: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  },
  stock: { PLASTIQUE: 0, PAPIER: 0, VERRE: 0, ORGANIQUE: 0 },
  crafted: { compost: 0, granules: 0, ecopack: 0 },
  factories: { nord: 1, centre: 1, sud: 1 },
  orderCooldowns: {},
  orderRotationSeed: 0,
  orderCitySeeds: {},
  unlockedItems: [],
  teamCode: 'ISET-BEJA',
  teamBonusPoints: { 'ISET-BEJA': 0, 'ISLAIB-BEJA': 0, 'LYCEE-BAB-EL-BHAR': 0 },
  totalSortedCount: 0,
  totalCraftedCount: 0,
  totalOrdersDelivered: 0,
  claimedAchievements: [],
  boosters: { magnet: 2, slowmo: 2, shield: 2 },
  dailyStreak: 3,
  claimedDailyMissions: [],
  dailyChestClaimed: false,
  megaProjects: [],
  redeemedBinCodes: [],
  redeemedCoupons: [],
  quizBeforeScore: null,
  quizAfterScore: null,
  analytics: [],
  activeGame: null,
};

export function getAchievementProgress(
  state: GameState,
  id: AchievementId
): number {
  switch (id) {
    case 'first_sort':
    case 'master_sorter':
    case 'centurion_eco':
      return state.totalSortedCount || 0;
    case 'ramadan_savior':
      return state.dons || 0;
    case 'atelier_artisan':
      return (
        state.totalCraftedCount ||
        (state.crafted.compost || 0) +
          (state.crafted.granules || 0) +
          (state.crafted.ecopack || 0)
      );
    case 'logistics_champion':
      return state.totalOrdersDelivered || 0;
    case 'industrial_tycoon':
      return (
        (state.factories.nord || 1) +
        (state.factories.centre || 1) +
        (state.factories.sud || 1)
      );
    case 'encyclopedia_sage':
      return state.unlockedItems?.length || 0;
    case 'green_tunisia':
      return Math.round(
        ((state.regions.nord || 0) +
          (state.regions.centre || 0) +
          (state.regions.sud || 0)) /
          3
      );
    case 'houma_striker': {
      const activeTeam = state.teamCode?.trim().toUpperCase() || 'ISET-BEJA';
      return state.teamBonusPoints?.[activeTeam] || 0;
    }
    default:
      return 0;
  }
}

export function createDemoState(currentLang: Language = 'fr'): GameState {
  const now = Date.now();
  const sampleUnlocked = WASTE_ITEMS.slice(0, 26).map((i) => i.id);
  const sampleAnalytics: SortAnalyticsEvent[] = [
    { ts: now - 360000, region: 'nord', itemId: 'petite-bouteille-eau', binChosen: 'PLASTIQUE', correct: true },
    { ts: now - 350000, region: 'nord', itemId: 'bouteille-eau-1-5l', binChosen: 'PLASTIQUE', correct: true },
    { ts: now - 340000, region: 'nord', itemId: 'carton-pizza-souille', binChosen: 'PAPIER', correct: false },
    { ts: now - 330000, region: 'nord', itemId: 'carton-pizza-souille', binChosen: 'PAPIER', correct: false },
    { ts: now - 320000, region: 'nord', itemId: 'pain-ramadan-encore-bon', binChosen: 'ORGANIQUE', correct: false },
    { ts: now - 310000, region: 'nord', itemId: 'pain-ramadan-encore-bon', binChosen: 'SAUVER', correct: true },
    { ts: now - 290000, region: 'centre', itemId: 'pot-harissa-verre', binChosen: 'VERRE', correct: true },
    { ts: now - 280000, region: 'centre', itemId: 'pot-yaourt', binChosen: 'VERRE', correct: false },
    { ts: now - 270000, region: 'centre', itemId: 'peau-banane', binChosen: 'ORGANIQUE', correct: true },
    { ts: now - 260000, region: 'centre', itemId: 'marc-cafe', binChosen: 'ORGANIQUE', correct: true },
    { ts: now - 250000, region: 'centre', itemId: 'boite-oeufs-carton', binChosen: 'ORGANIQUE', correct: false },
    { ts: now - 240000, region: 'sud', itemId: 'bouteille-huile-olive-verre', binChosen: 'VERRE', correct: true },
    { ts: now - 230000, region: 'sud', itemId: 'noyaux-dattes', binChosen: 'ORGANIQUE', correct: true },
    { ts: now - 220000, region: 'sud', itemId: 'bouteille-lben', binChosen: 'VERRE', correct: false },
    { ts: now - 210000, region: 'sud', itemId: 'journal', binChosen: 'PAPIER', correct: true },
  ];

  return {
    lang: currentLang,
    activeTab: 'carte',
    tutorialCompleted: true,
    playerName: 'Ambassadeur Vaga Team',
    level: 5,
    xp: 220,
    dinars: 2540,
    lastIncomeDelta: { amount: 2540, id: now },
    stars: 12,
    dons: 6,
    regions: { nord: 35, centre: 20, sud: 10 },
    regionBestStars: { nord: 3, centre: 2, sud: 2 },
    regionUnlockedLevel: { nord: 4, centre: 3, sud: 2 },
    regionLevelStars: {
      nord: { 1: 3, 2: 3, 3: 2, 4: 0, 5: 0 },
      centre: { 1: 3, 2: 2, 3: 0, 4: 0, 5: 0 },
      sud: { 1: 2, 2: 0, 3: 0, 4: 0, 5: 0 },
    },
    regionLevelHighScores: {
      nord: { 1: 2350, 2: 3120, 3: 3480, 4: 0, 5: 0 },
      centre: { 1: 2180, 2: 2740, 3: 0, 4: 0, 5: 0 },
      sud: { 1: 1940, 2: 0, 3: 0, 4: 0, 5: 0 },
    },
    stock: { PLASTIQUE: 8, PAPIER: 8, VERRE: 8, ORGANIQUE: 8 },
    crafted: { compost: 2, granules: 2, ecopack: 2 },
    factories: { nord: 2, centre: 2, sud: 1 },
    orderCooldowns: {},
    orderRotationSeed: 0,
    orderCitySeeds: {},
    unlockedItems: sampleUnlocked,
    teamCode: 'ISET-BEJA',
    teamBonusPoints: { 'ISET-BEJA': 18, 'ISLAIB-BEJA': 12, 'LYCEE-BAB-EL-BHAR': 5 },
    totalSortedCount: 54,
    totalCraftedCount: 6,
    totalOrdersDelivered: 3,
    claimedAchievements: ['first_sort', 'ramadan_savior', 'atelier_artisan'],
    boosters: { magnet: 3, slowmo: 3, shield: 3 },
    dailyStreak: 5,
    claimedDailyMissions: ['daily_sort_10'],
    dailyChestClaimed: false,
    megaProjects: ['bizerte_marine'],
    redeemedBinCodes: ['BORNE-BEJA-01'],
    redeemedCoupons: [],
    quizBeforeScore: 6,
    quizAfterScore: 9,
    analytics: sampleAnalytics,
    activeGame: null,
  };
}

export function createVictoryDemoState(currentLang: Language = 'fr'): GameState {
  const base = createDemoState(currentLang);
  return {
    ...base,
    level: 10,
    xp: 450,
    dinars: 8500,
    stars: 45,
    dons: 18,
    regions: { nord: 100, centre: 100, sud: 100 },
    regionBestStars: { nord: 3, centre: 3, sud: 3 },
    regionUnlockedLevel: { nord: 5, centre: 5, sud: 5 },
    regionLevelStars: {
      nord: { 1: 3, 2: 3, 3: 3, 4: 3, 5: 3 },
      centre: { 1: 3, 2: 3, 3: 3, 4: 3, 5: 3 },
      sud: { 1: 3, 2: 3, 3: 3, 4: 3, 5: 3 },
    },
    stock: { PLASTIQUE: 24, PAPIER: 24, VERRE: 24, ORGANIQUE: 24 },
    crafted: { compost: 6, granules: 6, ecopack: 6 },
    factories: { nord: 3, centre: 3, sud: 3 },
    unlockedItems: WASTE_ITEMS.map((i) => i.id),
    totalSortedCount: 165,
    totalCraftedCount: 18,
    totalOrdersDelivered: 12,
    claimedAchievements: ACHIEVEMENTS.map((a) => a.id),
    megaProjects: ['bizerte_marine', 'kairouan_green', 'tozeur_solar'],
    redeemedBinCodes: ['BORNE-BEJA-01', 'BORNE-ISET-02', 'ANGED-TUNIS-03'],
    redeemedCoupons: ['coupon_cafe_iset', 'coupon_bus_beja', 'coupon_biblio_islaib'],
    quizBeforeScore: 6,
    quizAfterScore: 10,
  };
}

function clampRegion(val: number): number {
  return Math.max(0, Math.min(100, Math.round(val * 10) / 10));
}

function addXpAndCheckLevel(currentLevel: number, currentXp: number, addedXp: number): { level: number; xp: number; leveledUp: boolean } {
  let lvl = currentLevel;
  let xp = currentXp + addedXp;
  let leveledUp = false;
  while (xp >= lvl * 100) {
    xp -= lvl * 100;
    lvl += 1;
    leveledUp = true;
  }
  return { level: lvl, xp, leveledUp };
}

export type GameAction =
  | { type: 'SET_LANG'; lang: Language }
  | { type: 'SET_TAB'; tab: TabId }
  | { type: 'COMPLETE_TUTORIAL' }
  | { type: 'START_GAME'; mode: 'mission' | 'training'; region: RegionId; regionLevel?: number }
  | { type: 'EXIT_GAME' }
  | {
      type: 'RECORD_SORT';
      itemId: string;
      binChosen: BinType;
      correct: boolean;
      comboMultiplier: number;
      region: RegionId | 'training';
    }
  | {
      type: 'COMPLETE_MISSION';
      region: RegionId;
      regionLevel?: number;
      starsEarned: number;
      score?: number;
    }
  | { type: 'UPGRADE_FACTORY'; region: RegionId }
  | { type: 'CRAFT_RECIPE'; recipeId: CraftedItemId }
  | { type: 'DELIVER_ORDER'; orderId: string }
  | { type: 'REFRESH_ORDERS' }
  | { type: 'JOIN_TEAM'; code: string }
  | { type: 'CLAIM_ACHIEVEMENT'; achievementId: AchievementId }
  | { type: 'USE_OR_BUY_BOOSTER'; booster: BoosterType; costTnd: number }
  | {
      type: 'CLAIM_DAILY_MISSION';
      missionId: DailyMissionId;
      rewardTnd: number;
      rewardBooster: BoosterType;
    }
  | { type: 'CLAIM_DAILY_CHEST' }
  | {
      type: 'BUY_MEGA_PROJECT';
      projectId: MegaProjectId;
      region: RegionId;
      costTnd: number;
      greenBoost: number;
    }
  | { type: 'BUY_BOOSTER_CHARGE'; booster: BoosterType; costTnd: number }
  | { type: 'REDEEM_REAL_BIN_CODE'; code: string }
  | { type: 'REDEEM_CAMPUS_COUPON'; couponId: string; costTnd: number }
  | { type: 'SET_PLAYER_NAME'; name: string }
  | { type: 'RECORD_QUIZ_SCORE'; phase: 'before' | 'after'; score: number }
  | { type: 'SEED_DEMO_MODE' }
  | { type: 'SEED_VICTORY_DEMO_MODE' }
  | { type: 'RESET_NEW_GAME' };

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_LANG':
      return { ...state, lang: action.lang };

    case 'SET_TAB':
      return { ...state, activeTab: action.tab, activeGame: null };

    case 'COMPLETE_TUTORIAL':
      return { ...state, tutorialCompleted: true };

    case 'START_GAME':
      return {
        ...state,
        tutorialCompleted: true,
        activeGame: {
          mode: action.mode,
          region: action.region,
          regionLevel: action.regionLevel || 1,
        },
      };

    case 'EXIT_GAME':
      return { ...state, activeGame: null };

    case 'RECORD_SORT': {
      const event: SortAnalyticsEvent = {
        ts: Date.now(),
        region: action.region,
        itemId: action.itemId,
        binChosen: action.binChosen,
        correct: action.correct,
      };
      const updatedAnalytics = [event, ...state.analytics].slice(0, 400);

      if (!action.correct) {
        return {
          ...state,
          analytics: updatedAnalytics,
        };
      }

      const isTraining = action.region === 'training';
      const isBread = action.binChosen === 'SAUVER';
      const earnedTnd = isTraining ? 0 : isBread ? 15 : 5 * action.comboMultiplier;
      const earnedXp = isTraining ? 2 : 10;
      const { level, xp, leveledUp } = addXpAndCheckLevel(state.level, state.xp, earnedXp);
      if (leveledUp) {
        sound.playLevelUp();
      }

      const newUnlocked = state.unlockedItems.includes(action.itemId)
        ? state.unlockedItems
        : [...state.unlockedItems, action.itemId];

      const newStock = { ...state.stock };
      if (
        action.binChosen === 'PLASTIQUE' ||
        action.binChosen === 'PAPIER' ||
        action.binChosen === 'VERRE' ||
        action.binChosen === 'ORGANIQUE'
      ) {
        newStock[action.binChosen] += 1;
      }

      const newRegions = { ...state.regions };
      if (action.region !== 'training') {
        newRegions[action.region] = clampRegion(newRegions[action.region] + 0.6);
      }

      const normalizedTeam = state.teamCode.trim().toUpperCase() || 'ISET-BEJA';
      const newTeamPoints = {
        ...state.teamBonusPoints,
        [normalizedTeam]: (state.teamBonusPoints[normalizedTeam] || 0) + 1,
      };

      return {
        ...state,
        level,
        xp,
        dinars: state.dinars + earnedTnd,
        lastIncomeDelta: earnedTnd > 0 ? { amount: earnedTnd, id: Date.now() } : state.lastIncomeDelta,
        dons: isBread ? state.dons + 1 : state.dons,
        stock: newStock,
        regions: newRegions,
        unlockedItems: newUnlocked,
        teamBonusPoints: newTeamPoints,
        totalSortedCount: state.totalSortedCount + 1,
        analytics: updatedAnalytics,
      };
    }

    case 'COMPLETE_MISSION': {
      const playedLvl = action.regionLevel || 1;
      const lvlCfg =
        REGION_LEVELS[action.region].find((l) => l.level === playedLvl) ||
        REGION_LEVELS[action.region][0];
      const bonusTnd = lvlCfg ? lvlCfg.rewardTnd : 50;
      const regionBoost = (lvlCfg ? lvlCfg.greenBoost : 2) + action.starsEarned * 1.5;

      const prevBest = state.regionBestStars[action.region] || 0;
      const newBest = Math.max(prevBest, action.starsEarned);
      const addedStars = Math.max(1, action.starsEarned);

      const prevUnlocked = state.regionUnlockedLevel[action.region] || 1;
      const nextUnlocked = Math.min(5, Math.max(prevUnlocked, playedLvl + 1));

      const prevLvlStars = state.regionLevelStars[action.region]?.[playedLvl] || 0;
      const prevLvlScore = state.regionLevelHighScores[action.region]?.[playedLvl] || 0;

      return {
        ...state,
        dinars: state.dinars + bonusTnd,
        lastIncomeDelta: { amount: bonusTnd, id: Date.now() },
        stars: state.stars + addedStars,
        regions: {
          ...state.regions,
          [action.region]: clampRegion(state.regions[action.region] + regionBoost),
        },
        regionBestStars: {
          ...state.regionBestStars,
          [action.region]: newBest,
        },
        regionUnlockedLevel: {
          ...state.regionUnlockedLevel,
          [action.region]: nextUnlocked,
        },
        regionLevelStars: {
          ...state.regionLevelStars,
          [action.region]: {
            ...(state.regionLevelStars[action.region] || {}),
            [playedLvl]: Math.max(prevLvlStars, action.starsEarned),
          },
        },
        regionLevelHighScores: {
          ...state.regionLevelHighScores,
          [action.region]: {
            ...(state.regionLevelHighScores[action.region] || {}),
            [playedLvl]: Math.max(prevLvlScore, action.score || 0),
          },
        },
      };
    }

    case 'UPGRADE_FACTORY': {
      const currentLvl = state.factories[action.region] || 1;
      if (currentLvl >= 3) return state;
      const cost = currentLvl === 1 ? 300 : 600;
      if (state.dinars < cost) return state;

      sound.playLevelUp();
      return {
        ...state,
        dinars: state.dinars - cost,
        factories: {
          ...state.factories,
          [action.region]: currentLvl + 1,
        },
      };
    }

    case 'CRAFT_RECIPE': {
      const recipe = RECIPES.find((r) => r.id === action.recipeId);
      if (!recipe) return state;

      for (const [mat, qty] of Object.entries(recipe.cost)) {
        const key = mat as keyof GameState['stock'];
        if ((state.stock[key] || 0) < (qty || 0)) {
          return state;
        }
      }

      const nextStock = { ...state.stock };
      for (const [mat, qty] of Object.entries(recipe.cost)) {
        const key = mat as keyof GameState['stock'];
        nextStock[key] -= qty || 0;
      }

      sound.playCorrect(4);
      return {
        ...state,
        stock: nextStock,
        totalCraftedCount: (state.totalCraftedCount || 0) + 1,
        crafted: {
          ...state.crafted,
          [action.recipeId]: (state.crafted[action.recipeId] || 0) + 1,
        },
      };
    }

    case 'DELIVER_ORDER': {
      const dynamicOrders = buildDynamicCityOrders(
        state.orderRotationSeed || 0,
        state.orderCitySeeds || {}
      );
      const order = dynamicOrders.find((o) => o.id === action.orderId);
      if (!order) return state;
      const now = Date.now();
      if ((state.orderCooldowns[order.id] || 0) > now) return state;

      // Verify all required items in the city lot request are in stock
      const reqEntries = Object.entries(order.items) as [CraftedItemId, number][];
      for (const [cId, reqQty] of reqEntries) {
        if ((state.crafted[cId] || 0) < (reqQty || 0)) {
          return state;
        }
      }

      const nextCrafted = { ...state.crafted };
      for (const [cId, reqQty] of reqEntries) {
        nextCrafted[cId] = Math.max(0, (nextCrafted[cId] || 0) - (reqQty || 0));
      }

      const factoryLevel = state.factories[order.region] || 1;
      const { totalTnd } = calculateOrderReward(order, factoryLevel);
      const { level, xp, leveledUp } = addXpAndCheckLevel(state.level, state.xp, 35);

      sound.playCoin();
      if (leveledUp) sound.playLevelUp();
      else sound.playFanfare();

      return {
        ...state,
        level,
        xp,
        dinars: state.dinars + totalTnd,
        lastIncomeDelta: { amount: totalTnd, id: now },
        crafted: nextCrafted,
        totalOrdersDelivered: (state.totalOrdersDelivered || 0) + 1,
        regions: {
          ...state.regions,
          [order.region]: clampRegion(state.regions[order.region] + order.greenGain),
        },
        orderCooldowns: {
          ...state.orderCooldowns,
          [order.id]: now + 45000, // regenerates with a new dynamic lot after 45 seconds
        },
        orderCitySeeds: {
          ...(state.orderCitySeeds || {}),
          [order.id]: ((state.orderCitySeeds || {})[order.id] || 0) + 1,
        },
      };
    }

    case 'REFRESH_ORDERS': {
      sound.playTap();
      return {
        ...state,
        orderRotationSeed: (state.orderRotationSeed || 0) + 1,
        orderCooldowns: {},
      };
    }

    case 'JOIN_TEAM': {
      const cleanCode = action.code.trim().toUpperCase() || 'ISET-BEJA';
      return {
        ...state,
        teamCode: cleanCode,
        teamBonusPoints: {
          ...state.teamBonusPoints,
          [cleanCode]: state.teamBonusPoints[cleanCode] || 0,
        },
      };
    }

    case 'CLAIM_ACHIEVEMENT': {
      const cfg = ACHIEVEMENTS.find((a) => a.id === action.achievementId);
      if (!cfg) return state;
      const claimed = state.claimedAchievements || [];
      if (claimed.includes(cfg.id)) return state;

      const currentProgress = getAchievementProgress(state, cfg.id);
      if (currentProgress < cfg.target) return state;

      const { level, xp, leveledUp } = addXpAndCheckLevel(
        state.level,
        state.xp,
        cfg.rewardXp
      );
      sound.playCoin();
      if (leveledUp) sound.playLevelUp();
      else sound.playFanfare();

      return {
        ...state,
        level,
        xp,
        dinars: state.dinars + cfg.rewardTnd,
        lastIncomeDelta: { amount: cfg.rewardTnd, id: Date.now() },
        stars: state.stars + cfg.rewardStars,
        claimedAchievements: [...claimed, cfg.id],
      };
    }

    case 'USE_OR_BUY_BOOSTER': {
      const currentCharges = state.boosters?.[action.booster] || 0;
      if (currentCharges > 0) {
        return {
          ...state,
          boosters: {
            ...state.boosters,
            [action.booster]: currentCharges - 1,
          },
        };
      }
      if (state.dinars < action.costTnd) return state;
      return {
        ...state,
        dinars: state.dinars - action.costTnd,
      };
    }

    case 'CLAIM_DAILY_MISSION': {
      const already = state.claimedDailyMissions || [];
      if (already.includes(action.missionId)) return state;
      sound.playCoin();
      sound.playFanfare();
      const { level, xp } = addXpAndCheckLevel(state.level, state.xp, 30);
      return {
        ...state,
        level,
        xp,
        dinars: state.dinars + action.rewardTnd,
        lastIncomeDelta: { amount: action.rewardTnd, id: Date.now() },
        boosters: {
          ...state.boosters,
          [action.rewardBooster]:
            (state.boosters?.[action.rewardBooster] || 0) + 1,
        },
        claimedDailyMissions: [...already, action.missionId],
      };
    }

    case 'CLAIM_DAILY_CHEST': {
      if (state.dailyChestClaimed) return state;
      sound.playLevelUp();
      const { level, xp } = addXpAndCheckLevel(state.level, state.xp, 60);
      return {
        ...state,
        level,
        xp,
        dinars: state.dinars + 150,
        lastIncomeDelta: { amount: 150, id: Date.now() },
        stars: state.stars + 2,
        dailyStreak: Math.min(7, (state.dailyStreak || 1) + 1),
        dailyChestClaimed: true,
        boosters: {
          magnet: (state.boosters?.magnet || 0) + 1,
          slowmo: (state.boosters?.slowmo || 0) + 1,
          shield: (state.boosters?.shield || 0) + 1,
        },
      };
    }

    case 'BUY_MEGA_PROJECT': {
      const built = state.megaProjects || [];
      if (built.includes(action.projectId)) return state;
      if (state.dinars < action.costTnd) return state;
      sound.playFanfare();
      const { level, xp } = addXpAndCheckLevel(state.level, state.xp, 80);
      return {
        ...state,
        level,
        xp,
        dinars: state.dinars - action.costTnd,
        stars: state.stars + 3,
        megaProjects: [...built, action.projectId],
        regions: {
          ...state.regions,
          [action.region]: clampRegion(
            state.regions[action.region] + action.greenBoost
          ),
        },
      };
    }

    case 'BUY_BOOSTER_CHARGE': {
      if (state.dinars < action.costTnd) return state;
      sound.playCoin();
      return {
        ...state,
        dinars: state.dinars - action.costTnd,
        boosters: {
          ...state.boosters,
          [action.booster]: (state.boosters?.[action.booster] || 0) + 1,
        },
      };
    }

    case 'REDEEM_REAL_BIN_CODE': {
      const clean = action.code.trim().toUpperCase();
      if (!clean) return state;
      const already = state.redeemedBinCodes || [];
      if (already.includes(clean)) return state;
      sound.playFanfare();
      const { level, xp } = addXpAndCheckLevel(state.level, state.xp, 45);
      const activeTeam = state.teamCode.trim().toUpperCase() || 'ISET-BEJA';
      return {
        ...state,
        level,
        xp,
        dinars: state.dinars + 200,
        lastIncomeDelta: { amount: 200, id: Date.now() },
        stars: state.stars + 1,
        totalSortedCount: (state.totalSortedCount || 0) + 5,
        stock: {
          ...state.stock,
          PLASTIQUE: (state.stock.PLASTIQUE || 0) + 3,
          VERRE: (state.stock.VERRE || 0) + 2,
        },
        teamBonusPoints: {
          ...state.teamBonusPoints,
          [activeTeam]: (state.teamBonusPoints[activeTeam] || 0) + 15,
        },
        redeemedBinCodes: [...already, clean],
      };
    }

    case 'REDEEM_CAMPUS_COUPON': {
      const existing = state.redeemedCoupons || [];
      if (existing.includes(action.couponId)) return state;
      if (state.dinars < action.costTnd) return state;
      sound.playFanfare();
      return {
        ...state,
        dinars: state.dinars - action.costTnd,
        redeemedCoupons: [...existing, action.couponId],
      };
    }

    case 'SET_PLAYER_NAME': {
      return {
        ...state,
        playerName: action.name.slice(0, 32),
      };
    }

    case 'RECORD_QUIZ_SCORE': {
      const rewardTnd = 100;
      const rewardStars = 2;
      sound.playFanfare();
      return {
        ...state,
        dinars: state.dinars + rewardTnd,
        lastIncomeDelta: { amount: rewardTnd, id: Date.now() },
        stars: state.stars + rewardStars,
        quizBeforeScore:
          action.phase === 'before' ? action.score : state.quizBeforeScore,
        quizAfterScore:
          action.phase === 'after' ? action.score : state.quizAfterScore,
      };
    }

    case 'SEED_DEMO_MODE':
      sound.playFanfare();
      return createDemoState(state.lang);

    case 'SEED_VICTORY_DEMO_MODE':
      sound.playFanfare();
      return createVictoryDemoState(state.lang);

    case 'RESET_NEW_GAME':
      return {
        ...INITIAL_NEW_GAME_STATE,
        lang: state.lang,
      };

    default:
      return state;
  }
}

function loadSavedState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_NEW_GAME_STATE;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    return {
      ...INITIAL_NEW_GAME_STATE,
      ...parsed,
      playerName: parsed.playerName || INITIAL_NEW_GAME_STATE.playerName,
      regions: { ...INITIAL_NEW_GAME_STATE.regions, ...(parsed.regions || {}) },
      regionBestStars: {
        ...INITIAL_NEW_GAME_STATE.regionBestStars,
        ...(parsed.regionBestStars || {}),
      },
      regionUnlockedLevel: {
        ...INITIAL_NEW_GAME_STATE.regionUnlockedLevel,
        ...(parsed.regionUnlockedLevel || {}),
      },
      regionLevelStars: {
        nord: {
          ...INITIAL_NEW_GAME_STATE.regionLevelStars.nord,
          ...(parsed.regionLevelStars?.nord || {}),
        },
        centre: {
          ...INITIAL_NEW_GAME_STATE.regionLevelStars.centre,
          ...(parsed.regionLevelStars?.centre || {}),
        },
        sud: {
          ...INITIAL_NEW_GAME_STATE.regionLevelStars.sud,
          ...(parsed.regionLevelStars?.sud || {}),
        },
      },
      regionLevelHighScores: {
        nord: {
          ...INITIAL_NEW_GAME_STATE.regionLevelHighScores.nord,
          ...(parsed.regionLevelHighScores?.nord || {}),
        },
        centre: {
          ...INITIAL_NEW_GAME_STATE.regionLevelHighScores.centre,
          ...(parsed.regionLevelHighScores?.centre || {}),
        },
        sud: {
          ...INITIAL_NEW_GAME_STATE.regionLevelHighScores.sud,
          ...(parsed.regionLevelHighScores?.sud || {}),
        },
      },
      stock: { ...INITIAL_NEW_GAME_STATE.stock, ...(parsed.stock || {}) },
      crafted: { ...INITIAL_NEW_GAME_STATE.crafted, ...(parsed.crafted || {}) },
      factories: {
        ...INITIAL_NEW_GAME_STATE.factories,
        ...(parsed.factories || {}),
      },
      orderCooldowns: {
        ...INITIAL_NEW_GAME_STATE.orderCooldowns,
        ...(parsed.orderCooldowns || {}),
      },
      orderRotationSeed: parsed.orderRotationSeed || 0,
      orderCitySeeds: {
        ...INITIAL_NEW_GAME_STATE.orderCitySeeds,
        ...(parsed.orderCitySeeds || {}),
      },
      totalCraftedCount: parsed.totalCraftedCount ?? 0,
      totalOrdersDelivered: parsed.totalOrdersDelivered ?? 0,
      claimedAchievements: Array.isArray(parsed.claimedAchievements)
        ? parsed.claimedAchievements
        : [],
      boosters: {
        ...INITIAL_NEW_GAME_STATE.boosters,
        ...(parsed.boosters || {}),
      },
      dailyStreak: parsed.dailyStreak ?? INITIAL_NEW_GAME_STATE.dailyStreak,
      claimedDailyMissions: Array.isArray(parsed.claimedDailyMissions)
        ? parsed.claimedDailyMissions
        : [],
      dailyChestClaimed: Boolean(parsed.dailyChestClaimed),
      megaProjects: Array.isArray(parsed.megaProjects)
        ? parsed.megaProjects
        : [],
      redeemedBinCodes: Array.isArray(parsed.redeemedBinCodes)
        ? parsed.redeemedBinCodes
        : [],
      redeemedCoupons: Array.isArray(parsed.redeemedCoupons)
        ? parsed.redeemedCoupons
        : [],
      activeGame: null,
    };
  } catch {
    return INITIAL_NEW_GAME_STATE;
  }
}

interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  nationalGreenPct: number;
}

const GameContext = createContext<GameContextValue | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(gameReducer, undefined, loadSavedState);

  // Persist to localStorage wrapped in try/catch + sync with Expo Go host container if active
  useEffect(() => {
    try {
      const toSave = { ...state, activeGame: null };
      const serialized = JSON.stringify(toSave);
      localStorage.setItem(STORAGE_KEY, serialized);
      const rnWebView = (
        window as unknown as {
          ReactNativeWebView?: { postMessage: (msg: string) => void };
        }
      ).ReactNativeWebView;
      if (rnWebView && typeof rnWebView.postMessage === 'function') {
        rnWebView.postMessage(
          JSON.stringify({
            type: 'TUNIGRON_SAVE_STATE',
            key: STORAGE_KEY,
            value: serialized,
          })
        );
      }
    } catch {
      // Fallback to in-memory state if localStorage is full or restricted
    }
  }, [state]);

  // Sync HTML dir and lang attributes for FR / AR RTL flip
  useEffect(() => {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  }, [state.lang]);

  const nationalGreenPct = Math.round(
    (state.regions.nord + state.regions.centre + state.regions.sud) / 3
  );

  // Force unused reference check on FACTORIES so module stays tree-shake clean
  void FACTORIES;

  return (
    <GameContext.Provider value={{ state, dispatch, nationalGreenPct }}>
      {children}
    </GameContext.Provider>
  );
};

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}

export function formatTndNumber(n: number): string {
  const rounded = Math.round(n * 10) / 10;
  const [intPart, decPart] = rounded.toString().split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decPart ? `${formattedInt},${decPart}` : formattedInt;
}
