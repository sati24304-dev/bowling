export type ScreenState = 'title' | 'playing' | 'gameover';

export type GamePhase =
  | 'title'
  | 'aiming'
  | 'power'
  | 'release'
  | 'rolling'
  | 'pin_settle'
  | 'celebrating'
  | 'cpu_intro'
  | 'cpu_throw'
  | 'gameover';

export type BowlerId = 'classic' | 'crimson' | 'rival' | 'curve';
export const ALL_BOWLER_IDS: BowlerId[] = ['classic', 'crimson', 'rival', 'curve'];

export type CharacterTypeId = 'control' | 'speed' | 'power' | 'curve';
export type BallStyleId = 'ruby' | 'sapphire' | 'emerald' | 'amethyst';
export type HookMode = 'left' | 'straight' | 'right';
export type RivalMood = 'confident' | 'happy' | 'shocked' | 'frustrated';
export type QualityMode = 'standard' | 'light';
export type DifficultyLevel = 'easy' | 'normal' | 'hard';
export const ALL_DIFFICULTIES: DifficultyLevel[] = ['easy', 'normal', 'hard'];

export const DIFFICULTY_META: Record<
  DifficultyLevel,
  { labelJa: string; accentHex: string }
> = {
  easy: { labelJa: 'イージー', accentHex: '#2ec4b6' },
  normal: { labelJa: 'ノーマル', accentHex: '#ffd166' },
  hard: { labelJa: 'ハード', accentHex: '#ff4d6d' },
};

export interface BallStyleConfig {
  id: BallStyleId;
  nameJa: string;
  texturePath: string;
  accentHex: string;
  weightKg: number;
}

export interface CharacterTraits {
  ballDensity: number; // Rapier ball density (1250 = ~15lb, 1580 = ~16lb heavy)
  speedMult: number; // Multiplier on release speed
  hookMult: number; // Multiplier on hook spin & lateral break
  backendStartZ: number; // Lane Z where backend hook activates (-9.5 default)
  gaugeSpeedMult: number; // Multiplier on pendulum & release timing bar speed
  releaseErrMult: number; // Multiplier on release timing angle deviation
  pinImpactBoost: number; // Extra pin-carry momentum factor on impact
}

export interface CharacterQuotes {
  start: string;
  playerStrike: string;
  playerSpare: string;
  playerGutter: string;
  playerMiss?: string;
  cpuStrike: string;
  cpuSpare: string;
  cpuGutter: string;
  cpuMiss?: string;
  cpuLowFrame: string;
  playerWin: string;
  cpuWin: string;
  draw: string;
}

export interface CharacterSpriteConfig {
  folder: string;
  idlePath: string;
  throwSheetPath: string;
  sheetCols: number;
  sheetRows: number;
  frameCount: number;
  fps: number;
  idleAspect: number;
  spriteHeightMeters: number;
  throwEndFrame?: number;
}

export interface CharacterProfile {
  id: BowlerId;
  nameJa: string;
  shortNameJa: string;
  typeId: CharacterTypeId;
  typeLabelJa: string;
  cutInPhraseJa: string;
  traitTitleJa: string;
  traitDescJa: string;
  ballId: BallStyleId;
  ballLabelJa: string;
  accentHex: string;
  accentGlow: string;
  fullbodyPath: string;
  frontThrowPath: string;
  expressionsPath: string;
  sprite: CharacterSpriteConfig;
  stats: {
    power: number; // 1..5
    speed: number; // 1..5
    curve: number; // 1..5
    control: number; // 1..5
  };
  traits: CharacterTraits;
  quotes: CharacterQuotes;
}

export interface FrameView {
  frameIndex: number; // 0..9
  rolls: number[];
  symbols: string[]; // 'X', '/', 'G', '-', '7', ''
  cumulativeScore: number | null;
  isComplete: boolean;
}

export interface SaveData {
  bestScore: number;
  wins: number;
  bowlerId: BowlerId;
  difficulty: DifficultyLevel;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    phase: GamePhase;
    score: number;
    cpuScore: number;
    frame: number;
    rollInFrame: number;
    activeTurn: 'player' | 'cpu';
    lives: number;
    player: {
      aimX: number;
      aimAngleDeg: number;
      power: number;
      releaseAccuracy: number;
      hookMode: HookMode;
      bowlerId: BowlerId;
      ballId: BallStyleId;
    };
    cpuBowlerId: BowlerId;
    difficulty: DifficultyLevel;
    pinsStanding: number;
    slowMoActive: boolean;
    cutInActive: boolean;
    ballInGutter: boolean;
    lastRollOutcome: string | null;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startMatch(): void;
  returnToTitle(): void;
  selectCharacter(id: BowlerId): void;
  setDifficulty(level: DifficultyLevel): void;
  triggerQuickThrow(power?: number, accuracy?: number): void;
  triggerTestCelebration?(kind?: 'strike' | 'spare', streak?: number, isPlayer?: boolean): void;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: {
        get?: (key: string) => Promise<string | null>;
        set?: (key: string, value: string) => Promise<void>;
      };
      gamepad?: {
        setControls?: (config: unknown) => void;
      };
      multiplayer?: unknown;
    };
  }
}

export const BALL_STYLES: BallStyleConfig[] = [
  {
    id: 'ruby',
    nameJa: 'ルビーフレア',
    texturePath: 'assets/textures/ball_ruby.png',
    accentHex: '#e63946',
    weightKg: 6.5,
  },
  {
    id: 'sapphire',
    nameJa: 'サファイアウェーブ',
    texturePath: 'assets/textures/ball_sapphire.png',
    accentHex: '#00b4d8',
    weightKg: 6.6,
  },
  {
    id: 'emerald',
    nameJa: 'エメラルドストーム',
    texturePath: 'assets/textures/ball_emerald.png',
    accentHex: '#2ec4b6',
    weightKg: 7.3,
  },
  {
    id: 'amethyst',
    nameJa: 'ギャラクシーバイオレット',
    texturePath: 'assets/textures/ball_amethyst.png',
    accentHex: '#9b5de5',
    weightKg: 6.8,
  },
];

export {
  CHARACTERS,
  DEFAULT_CHARACTERS,
  loadExternalCharactersConfig,
} from './data/characters';

