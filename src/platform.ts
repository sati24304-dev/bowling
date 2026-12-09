import {
  ALL_BOWLER_IDS,
  ALL_DIFFICULTIES,
  type BowlerId,
  type DifficultyLevel,
  type SaveData,
} from './types';

const STORAGE_KEY = 'strike_duel_3d_save_v2';
const memStore = new Map<string, string>();

const DEFAULT_SAVE: SaveData = {
  bestScore: 0,
  wins: 0,
  bowlerId: 'classic',
  difficulty: 'easy',
};

function isValidBowlerId(val: unknown): val is BowlerId {
  return typeof val === 'string' && (ALL_BOWLER_IDS as string[]).includes(val);
}

function isValidDifficulty(val: unknown): val is DifficultyLevel {
  return typeof val === 'string' && (ALL_DIFFICULTIES as string[]).includes(val);
}

function safeLocalGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return memStore.get(key) ?? null;
  }
}

function safeLocalSet(key: string, value: string): void {
  memStore.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore SecurityError in sandboxed iframes
  }
}

export async function loadSaveData(): Promise<SaveData> {
  try {
    let raw: string | null = null;
    if (window.pillowfort?.storage?.get) {
      raw = await Promise.race([
        window.pillowfort.storage.get(STORAGE_KEY),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 300)),
      ]);
    } else {
      raw = safeLocalGet(STORAGE_KEY);
    }
    if (!raw) return { ...DEFAULT_SAVE };
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    return {
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      wins: typeof parsed.wins === 'number' ? parsed.wins : 0,
      bowlerId: isValidBowlerId(parsed.bowlerId) ? parsed.bowlerId : 'classic',
      difficulty: isValidDifficulty(parsed.difficulty) ? parsed.difficulty : 'easy',
    };
  } catch {
    return { ...DEFAULT_SAVE };
  }
}

export function saveGameData(data: SaveData): void {
  const payload = JSON.stringify(data);
  if (window.pillowfort?.storage?.set) {
    window.pillowfort.storage.set(STORAGE_KEY, payload).catch(() => {
      safeLocalSet(STORAGE_KEY, payload);
    });
  } else {
    safeLocalSet(STORAGE_KEY, payload);
  }
}
