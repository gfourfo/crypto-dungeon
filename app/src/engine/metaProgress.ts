import AsyncStorage from '@react-native-async-storage/async-storage';
import { MetaProgress, HeroId, RunStats } from '../types';

const META_KEY = '@crypto_dungeon_meta';

const DEFAULT_META: MetaProgress = {
  reputation: 0,
  totalRuns: 0,
  totalWins: 0,
  bestFloor: 0,
  unlockedHeroes: ['sol_knight'],
};

export async function loadMetaProgress(): Promise<MetaProgress> {
  try {
    const raw = await AsyncStorage.getItem(META_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as MetaProgress;
      return { ...DEFAULT_META, ...parsed };
    }
  } catch {}
  return { ...DEFAULT_META };
}

export async function saveMetaProgress(meta: MetaProgress): Promise<void> {
  try {
    await AsyncStorage.setItem(META_KEY, JSON.stringify(meta));
  } catch {}
}

export function calculateReputation(
  stats: RunStats,
  won: boolean,
  areasCleared: number,
  elitesKilled: number,
): number {
  let rep = 5; // base death consolation
  if (areasCleared >= 1) rep += 20;
  if (areasCleared >= 2) rep += 40;
  if (won) rep += 100;
  rep += elitesKilled * 10;
  if (stats.floorsCleared >= 10) rep += 5; // 10+ cards equivalent
  return rep;
}

const UNLOCK_THRESHOLDS: { heroId: HeroId; rep: number }[] = [
  { heroId: 'bonk_berserker', rep: 100 },
  { heroId: 'jup_mage', rep: 300 },
  { heroId: 'pyth_oracle', rep: 600 },
];

export function checkUnlocks(meta: MetaProgress): { newUnlocks: HeroId[]; updated: MetaProgress } {
  const newUnlocks: HeroId[] = [];
  const updated = { ...meta, unlockedHeroes: [...meta.unlockedHeroes] };

  for (const { heroId, rep } of UNLOCK_THRESHOLDS) {
    if (updated.reputation >= rep && !updated.unlockedHeroes.includes(heroId)) {
      updated.unlockedHeroes.push(heroId);
      newUnlocks.push(heroId);
    }
  }

  return { newUnlocks, updated };
}
