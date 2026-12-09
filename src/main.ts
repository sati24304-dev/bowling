import * as THREE from 'three';
import { AlleyScene } from './alleyScene';
import { AudioManager } from './audio';
import { BowlingScorecard } from './bowlingRules';
import { CelebrationFX } from './celebrationFx';
import { planCpuShot } from './cpuAi';
import { BowlingPhysics, HEADPIN_Z } from './physics';
import { loadSaveData, saveGameData } from './platform';
import {
  ALL_BOWLER_IDS,
  CHARACTERS,
  loadExternalCharactersConfig,
  type BowlerId,
  type DifficultyLevel,
  type GamePhase,
  type HookMode,
  type SaveData,
  type ScreenState,
} from './types';
import { GameUI } from './ui';

class StrikeDuelGame {
  private canvas: HTMLCanvasElement;
  private alley: AlleyScene;
  private physics: BowlingPhysics;
  private audio: AudioManager;
  private ui: GameUI;
  private celebrationFx: CelebrationFX;

  private playerCard = new BowlingScorecard();
  private cpuCard = new BowlingScorecard();
  private saveData: SaveData = {
    bestScore: 0,
    wins: 0,
    bowlerId: 'classic',
    difficulty: 'easy',
  };
  private cpuBowlerId: BowlerId = 'rival';

  private screen: ScreenState = 'title';
  private phase: GamePhase = 'title';
  private activeTurn: 'player' | 'cpu' = 'player';
  private paused = false;
  private contextLost = false;

  // Player aim & pendulum gauge state
  private aimX = 0.02;
  private aimAngleDeg = 0.0;
  private hookMode: HookMode = 'straight';
  private powerPhaseTime = 0;
  private powerValue = 0; // 0..1
  private releasePhaseTime = 0;
  private timingPos = -1; // -1..+1 (0 = sweet spot)
  private lockedReleaseOffset = 0;

  // Roll & slow-motion timing
  private rollElapsed = 0;
  private settleElapsed = 0;
  private lastRollOutcome: string | null = null;
  private cpuDelayTimer = 0;
  private cpuIntroElapsed = 0;
  private cpuWindupStarted = false;
  private cpuAimX = 0.08;
  private cpuAngleRad = 0;
  private cpuPower = 0.85;
  private cpuReleaseOffset = 0;
  private cpuHookMode: HookMode = 'left';
  private slowMoTimer = 0;
  private slowMoActive = false;
  private physicsAccum = 0;

  // Celebration & turn-transition gating (prevents celebration from overlapping the next turn)
  private transitionTimer = 0;
  private celebrateElapsed = 0;
  private pendingTransition: {
    isGameOver: boolean;
    nextTurn: 'player' | 'cpu';
    resetPins: boolean;
  } | null = null;
  private pendingRivalReaction: {
    timer: number;
    cpuId: BowlerId;
    text: string;
  } | null = null;

  // Pointer drag state for aiming on canvas
  private isDraggingAim = false;
  private dragStartX = 0;
  private dragBaseAimX = 0;
  private dragMoved = false;

  // Gamepad edge tracking
  private prevGamepadA = false;
  private timer = new THREE.Timer();
  private boundLoop = (t: number) => this.loop(t);
  private rafId: number | null = null;
  private staticRenderQueued = false;

  // Smooth held-key state for 60fps keyboard aiming
  private heldKeys = new Set<string>();

  // Performance optimization state: shadow throttling, 60fps pacing & auto-light watchdog
  private shadowFrameCounter = 0;
  private slowFrameAccum = 0;
  private slowFrameElapsed = 0;
  private autoLightTriggered = false;
  private lastRenderTimeMs = 0;
  private cpuPreloadTimer = 0;
  private userChangedSelection = false;
  private pendingStartMatch = false;

  constructor() {
    this.canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    this.alley = new AlleyScene(this.canvas);
    this.alley.setOnDirtyCallback(() => {
      if (this.screen !== 'playing') {
        this.scheduleStaticRender();
      }
    });
    this.physics = new BowlingPhysics();
    this.audio = new AudioManager();
    this.celebrationFx = new CelebrationFX(
      document.getElementById('fx-canvas') as HTMLCanvasElement
    );
    this.celebrationFx.setLightMode(this.alley.getQualityMode() === 'light');

    this.ui = new GameUI({
      onStartMatch: () => {
        this.audio.unlock();
        this.audio.playSfx('ui_click');
        this.startMatch();
      },
      onSelectBowler: (id) => {
        this.audio.unlock();
        this.audio.playSfx('ui_click');
        this.selectCharacter(id);
      },
      onSelectDifficulty: (level) => {
        this.audio.unlock();
        this.audio.playSfx('ui_click');
        this.setDifficulty(level);
      },
      onSelectHook: (mode) => {
        this.audio.unlock();
        this.audio.playSfx('ui_click');
        this.hookMode = mode;
        this.ui.setHookSelection(mode);
      },
      onNudgeAim: (dx) => {
        this.audio.unlock();
        if (this.phase === 'aiming') {
          this.adjustAim(dx);
        }
      },
      onActionTap: () => {
        this.audio.unlock();
        this.handleActionTap();
      },
      onToggleMute: () => {
        this.audio.unlock();
        const muted = this.audio.toggleMute();
        this.ui.setMuted(muted);
      },
      onToggleQuality: () => {
        this.audio.unlock();
        this.audio.playSfx('ui_click', 0.5);
        const next = this.alley.getQualityMode() === 'standard' ? 'light' : 'standard';
        this.alley.setQualityMode(next);
        this.celebrationFx.setLightMode(next === 'light');
        this.ui.setQualityMode(next);
        this.autoLightTriggered = true;
      },
      onReturnToTitle: () => {
        this.audio.unlock();
        this.audio.playSfx('ui_click');
        this.returnToTitle();
      },
      onRematch: () => {
        this.audio.unlock();
        this.audio.playSfx('ui_click');
        this.startMatch();
      },
    });

    this.bindInputListeners();
    this.exposeWindowHandle();
  }

  private startLoop(): void {
    if (this.rafId !== null) return;
    this.lastRenderTimeMs = 0;
    this.rafId = requestAnimationFrame(this.boundLoop);
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private scheduleStaticRender(): void {
    if (this.screen === 'playing' || this.staticRenderQueued) return;
    this.staticRenderQueued = true;
    requestAnimationFrame(() => {
      this.staticRenderQueued = false;
      if (this.screen !== 'playing' && !this.contextLost && this.alley.consumeDirty()) {
        this.alley.render();
      }
    });
  }

  public async boot(): Promise<void> {
    // 1. Immediately present interactive title UI and render a single lightweight static 3D backdrop frame
    const defaultProfile = CHARACTERS[this.saveData.bowlerId];
    this.ui.setCharacterSelection(this.saveData.bowlerId);
    this.ui.setDifficulty(this.saveData.difficulty);
    this.ui.setHookSelection(this.hookMode);
    this.ui.setBestScore(this.saveData.bestScore, this.saveData.wins);
    this.ui.setQualityMode(this.alley.getQualityMode());
    this.ui.setScreen('title');

    this.alley.setTitleLightweight(true);
    this.alley.setBowler(this.saveData.bowlerId);
    this.alley.setBallStyle(defaultProfile.ballId);
    this.alley.setAimVisual(false, 0, 0);
    this.alley.snapCameraToTitle();
    this.alley.markDirty();
    this.updateScoreboardUI();
    this.scheduleStaticRender();

    // 2. Hydrate save data & optional external characters.json asynchronously (never blocks title interaction)
    void loadSaveData().then((loaded) => {
      this.saveData.bestScore = loaded.bestScore;
      this.saveData.wins = loaded.wins;
      this.ui.setBestScore(this.saveData.bestScore, this.saveData.wins);
      if (!this.userChangedSelection && this.screen === 'title') {
        this.saveData.bowlerId = loaded.bowlerId;
        this.saveData.difficulty = loaded.difficulty;
        this.ui.setCharacterSelection(loaded.bowlerId);
        this.ui.setDifficulty(loaded.difficulty);
        this.alley.setBowler(loaded.bowlerId);
        this.alley.setBallStyle(CHARACTERS[loaded.bowlerId].ballId);
        this.alley.markDirty();
      }
    });

    void loadExternalCharactersConfig().then(() => {
      if (this.screen === 'title') {
        this.ui.syncCharacterRosterUI();
      }
    });

    // 3. Yield one frame so the browser paints the title screen & processes clicks before WASM/GLB init
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

    await Promise.all([
      this.physics.init(),
      this.alley.loadModels(),
    ]);

    if (this.screen === 'title') {
      this.physics.resetAllPins();
      this.physics.placeBallAtReady(0, 1.65);
      this.alley.syncPins(this.physics.getPinPoses());
      this.alley.syncBall(this.physics.getBallPosition(), this.physics.getBallQuaternion());
      this.alley.requestShadowUpdate();
      this.alley.markDirty();
    }

    // If the player clicked "対戦スタート！" while physics/models were still loading, launch immediately now!
    if (this.pendingStartMatch) {
      this.pendingStartMatch = false;
      this.ui.setStartLoading(false);
      this.startMatch();
    }
  }

  private selectCharacter(id: BowlerId): void {
    this.userChangedSelection = true;
    this.saveData.bowlerId = id;
    this.ui.setCharacterSelection(id);
    saveGameData(this.saveData);
  }

  private setDifficulty(level: DifficultyLevel): void {
    this.userChangedSelection = true;
    this.saveData.difficulty = level;
    this.ui.setDifficulty(level);
    saveGameData(this.saveData);
  }

  private pickRandomCpu(playerId: BowlerId): BowlerId {
    const candidates = ALL_BOWLER_IDS.filter((id) => id !== playerId);
    const idx = Math.floor(Math.random() * candidates.length);
    return candidates[idx] ?? 'rival';
  }

  private bindInputListeners(): void {
    window.addEventListener('resize', () => {
      this.alley.handleResize();
      this.celebrationFx.handleResize();
      this.alley.markDirty();
    });

    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.contextLost = true;
    });

    this.canvas.addEventListener('webglcontextrestored', () => {
      this.contextLost = false;
      this.alley.requestShadowUpdate();
      this.alley.markDirty();
    });

    this.canvas.addEventListener('pointerdown', (e) => {
      if (this.screen !== 'playing') return;
      this.audio.unlock();
      if (this.phase === 'aiming') {
        this.isDraggingAim = true;
        this.dragStartX = e.clientX;
        this.dragBaseAimX = this.aimX;
        this.dragMoved = false;
      } else if (this.phase === 'power' || this.phase === 'release') {
        this.handleActionTap();
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.isDraggingAim || this.phase !== 'aiming') return;
      const dxPx = e.clientX - this.dragStartX;
      if (Math.abs(dxPx) > 6) this.dragMoved = true;
      const width = Math.max(320, this.canvas.clientWidth);
      const nextX = this.dragBaseAimX + (dxPx / width) * 1.15;
      this.setAimX(nextX);
    });

    window.addEventListener('pointerup', () => {
      if (!this.isDraggingAim) return;
      this.isDraggingAim = false;
      if (!this.dragMoved && this.phase === 'aiming') {
        this.handleActionTap();
      }
    });

    window.addEventListener('pointercancel', () => {
      this.isDraggingAim = false;
    });

    window.addEventListener('keydown', (e) => {
      if (this.screen === 'title') {
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          this.audio.unlock();
          this.audio.playSfx('ui_click');
          this.startMatch();
        }
        return;
      }
      if (this.screen !== 'playing') return;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'ArrowRight' || e.code === 'KeyD') {
        this.heldKeys.add(e.code);
        if (!e.repeat && this.phase === 'aiming') {
          this.adjustAim(e.code === 'ArrowLeft' || e.code === 'KeyA' ? -0.025 : 0.025);
        }
      } else if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        this.audio.unlock();
        this.handleActionTap();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.heldKeys.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.heldKeys.clear();
      this.isDraggingAim = false;
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.heldKeys.clear();
        this.isDraggingAim = false;
        this.physicsAccum = 0;
      } else {
        this.lastRenderTimeMs = 0;
      }
    });
  }

  private setAimX(x: number): void {
    const clamped = Math.max(-0.42, Math.min(0.42, x));
    this.aimX = clamped;
    this.aimAngleDeg = -clamped * 6.5;
    const rad = THREE.MathUtils.degToRad(this.aimAngleDeg);
    this.alley.bowlerSprite.setPositionX(clamped);
    this.alley.bowlerSprite.setFacingAngle(rad);
    this.alley.setAimVisual(true, clamped, rad);
  }

  private adjustAim(dx: number): void {
    this.setAimX(this.aimX + dx);
  }

  public startMatch(): void {
    if (!this.physics.isReady()) {
      this.pendingStartMatch = true;
      this.ui.setStartLoading(true);
      return;
    }
    this.pendingStartMatch = false;
    this.ui.setStartLoading(false);

    this.audio.stopAllOneShots();
    this.audio.setSlowMoDuck(false);
    this.audio.prepareMatchAudio();
    this.playerCard.reset();
    this.cpuCard.reset();
    this.screen = 'playing';
    this.activeTurn = 'player';
    this.paused = false;
    this.isDraggingAim = false;
    this.heldKeys.clear();
    this.slowMoActive = false;
    this.slowMoTimer = 0;
    this.physicsAccum = 0;
    this.rollElapsed = 0;
    this.settleElapsed = 0;
    this.celebrateElapsed = 0;
    this.cpuDelayTimer = 0;
    this.cpuIntroElapsed = 0;
    this.transitionTimer = 0;
    this.pendingTransition = null;
    this.pendingRivalReaction = null;
    this.slowFrameAccum = 0;
    this.slowFrameElapsed = 0;
    this.cpuPreloadTimer = 0.85;
    this.celebrationFx.clear();
    this.ui.hideCelebrationBanner();

    // Automatically & randomly pick CPU from the remaining 3 characters
    this.cpuBowlerId = this.pickRandomCpu(this.saveData.bowlerId);
    const cpuProfile = CHARACTERS[this.cpuBowlerId];
    const playerId = this.saveData.bowlerId;
    const cpuId = this.cpuBowlerId;

    this.ui.setMatchParticipants(playerId, cpuId);
    this.ui.setDifficulty(this.saveData.difficulty);
    this.ui.setScreen('playing');

    this.alley.setTitleLightweight(false);
    this.audio.retainCharacterVoices([playerId, cpuId]);

    // Bind player's sprite BEFORE retainOnly() so the previous match's CPU throwSheet (8MB VRAM) is always disposed!
    this.physics.resetAllPins();
    this.preparePlayerRoll(true);
    this.alley.bowlerSprite.retainOnly([playerId, cpuId]);
    this.startLoop();

    // Defer cut-in & throw spritesheet preloads slightly so the Start button click paints gameplay instantly
    setTimeout(() => {
      if (this.screen === 'playing') {
        this.ui.preloadMatchCutIns(playerId, cpuId);
        this.alley.bowlerSprite.preloadThrowSheet(playerId);
      }
    }, 60);

    this.ui.showRivalReaction('confident', cpuProfile.quotes.start, 3.8);
    this.audio.playCharacterVoice(cpuId, 'start');
  }

  public returnToTitle(): void {
    this.audio.stopAllOneShots();
    this.audio.setSlowMoDuck(false);
    this.celebrationFx.clear();
    this.ui.hideCelebrationBanner();
    this.heldKeys.clear();
    this.isDraggingAim = false;
    this.paused = false;
    this.screen = 'title';
    this.phase = 'title';
    this.stopLoop();
    this.slowMoActive = false;
    this.slowMoTimer = 0;
    this.physicsAccum = 0;
    this.rollElapsed = 0;
    this.settleElapsed = 0;
    this.celebrateElapsed = 0;
    this.cpuPreloadTimer = 0;
    this.transitionTimer = 0;
    this.pendingTransition = null;
    this.pendingRivalReaction = null;
    this.alley.setTitleLightweight(true);
    if (this.physics.isReady()) {
      this.physics.resetAllPins();
      this.physics.placeBallAtReady(0, 1.65);
      this.alley.syncPins(this.physics.getPinPoses());
      this.alley.syncBall(this.physics.getBallPosition(), this.physics.getBallQuaternion());
    }
    this.alley.setBowler(this.saveData.bowlerId);
    this.alley.bowlerSprite.retainOnly([this.saveData.bowlerId]);
    this.alley.setBallStyle(CHARACTERS[this.saveData.bowlerId].ballId);
    this.alley.setAimVisual(false, 0, 0);
    this.alley.setBallVisible(true);
    this.alley.snapCameraToTitle();
    this.ui.setDifficulty(this.saveData.difficulty);
    this.ui.setScreen('title');
    this.scheduleStaticRender();
  }

  private preparePlayerRoll(resetPins: boolean): void {
    this.activeTurn = 'player';
    this.phase = 'aiming';
    const playerProfile = CHARACTERS[this.saveData.bowlerId];
    if (resetPins) {
      this.physics.resetAllPins();
    } else {
      this.physics.clearFallenPinsOnly();
    }
    this.physics.placeBallAtReady(this.aimX, 1.65);
    this.alley.syncPins(this.physics.getPinPoses());
    this.alley.syncBall(this.physics.getBallPosition(), this.physics.getBallQuaternion());
    this.alley.setBowler(this.saveData.bowlerId);
    this.alley.setBallStyle(playerProfile.ballId);
    this.alley.bowlerSprite.setAnimState('idle');
    this.alley.setBallVisible(false);
    this.setAimX(this.aimX);
    this.alley.requestShadowUpdate();
    this.alley.snapCameraToAiming(this.aimX);
    this.ui.setPhaseUI('aiming', 'player', this.playerCard.getFrameIndex());
    this.updateScoreboardUI();
  }

  private prepareCpuRoll(resetPins: boolean): void {
    this.activeTurn = 'cpu';
    this.phase = 'cpu_intro';
    this.cpuDelayTimer = 1.35;
    this.cpuIntroElapsed = 0;
    this.cpuWindupStarted = false;
    const cpuProfile = CHARACTERS[this.cpuBowlerId];

    // Lazily load CPU throw spritesheet only when CPU's turn begins
    this.alley.bowlerSprite.preloadThrowSheet(this.cpuBowlerId);

    if (resetPins) {
      this.physics.resetAllPins();
    } else {
      this.physics.clearFallenPinsOnly();
    }
    const pinPoses = this.physics.getPinPoses();
    this.alley.syncPins(pinPoses);
    this.alley.setBowler(this.cpuBowlerId);
    this.alley.setBallStyle(cpuProfile.ballId);
    this.alley.bowlerSprite.setAnimState('idle');
    this.alley.setAimVisual(false, 0, 0);
    this.alley.setBallVisible(false);

    const shot = planCpuShot(this.saveData.difficulty, cpuProfile, pinPoses);
    this.cpuAimX = shot.aimX;
    this.cpuAngleRad = shot.angleRad;
    this.cpuPower = shot.power;
    this.cpuReleaseOffset = shot.releaseOffset;
    this.cpuHookMode = shot.hookMode;

    this.alley.bowlerSprite.setPositionX(this.cpuAimX);
    this.alley.bowlerSprite.setFacingAngle(this.cpuAngleRad);
    this.physics.placeBallAtReady(this.cpuAimX, 1.5);
    this.alley.syncBall(this.physics.getBallPosition(), this.physics.getBallQuaternion());
    this.alley.requestShadowUpdate();
    this.alley.snapCameraToAiming(this.cpuAimX);
    this.ui.setPhaseUI('cpu_intro', 'cpu', this.cpuCard.getFrameIndex());
    this.updateScoreboardUI();
  }

  private handleActionTap(): void {
    if (this.activeTurn !== 'player') return;

    if (this.phase === 'aiming') {
      this.audio.playSfx('ui_click', 0.7);
      this.phase = 'power';
      this.powerPhaseTime = 0;
      this.powerValue = 0;
      this.alley.bowlerSprite.setAnimState('windup');
      this.ui.setPhaseUI('power', 'player', this.playerCard.getFrameIndex());
    } else if (this.phase === 'power') {
      this.audio.playSfx('ui_click', 0.85);
      this.phase = 'release';
      this.releasePhaseTime = 0;
      this.timingPos = -1;
      this.ui.setPhaseUI('release', 'player', this.playerCard.getFrameIndex());
    } else if (this.phase === 'release') {
      this.audio.playSfx('ui_click', 0.95);
      this.lockedReleaseOffset = this.timingPos;
      this.launchActiveThrow(
        this.aimX,
        THREE.MathUtils.degToRad(this.aimAngleDeg),
        this.powerValue,
        this.lockedReleaseOffset,
        this.hookMode
      );
    }
  }

  private launchActiveThrow(
    startX: number,
    angleRad: number,
    power: number,
    releaseOffset: number,
    hookMode: HookMode
  ): void {
    const activeBowlerId = this.activeTurn === 'player' ? this.saveData.bowlerId : this.cpuBowlerId;
    const profile = CHARACTERS[activeBowlerId];

    this.phase = 'rolling';
    this.rollElapsed = 0;
    this.settleElapsed = 0;
    this.slowMoActive = false;
    this.slowMoTimer = 0;
    this.alley.setAimVisual(false, 0, 0);
    this.alley.setBallVisible(true);
    this.alley.bowlerSprite.setAnimState('throw');
    this.alley.setCameraMode('rolling');
    this.ui.setPhaseUI('rolling', this.activeTurn, this.getCurrentCard().getFrameIndex());

    // Show dynamic front-facing throw cut-in illustration on the side of the screen!
    this.ui.showThrowCutIn(activeBowlerId, this.activeTurn === 'player', 1.75);

    this.physics.launchBall({
      startX,
      angleRad,
      power,
      releaseOffset,
      hookMode,
      ballDensity: profile.traits.ballDensity,
      speedMult: profile.traits.speedMult,
      hookMult: profile.traits.hookMult,
      releaseErrMult: profile.traits.releaseErrMult,
      backendStartZ: profile.traits.backendStartZ,
      pinImpactBoost: profile.traits.pinImpactBoost,
    });
    this.audio.startRollSound();
  }

  private executeCpuThrow(): void {
    this.launchActiveThrow(
      this.cpuAimX,
      this.cpuAngleRad,
      this.cpuPower,
      this.cpuReleaseOffset,
      this.cpuHookMode
    );
  }

  private getCurrentCard(): BowlingScorecard {
    return this.activeTurn === 'player' ? this.playerCard : this.cpuCard;
  }

  private triggerCelebration(
    kind: 'strike' | 'spare',
    streak: number,
    isPlayer: boolean
  ): number {
    const cpuProfile = CHARACTERS[this.cpuBowlerId];
    const actorLabel = isPlayer ? undefined : `${cpuProfile.shortNameJa} (CPU)`;
    const duration = kind === 'strike' ? (streak >= 2 ? 2.15 : 2.0) : 1.65;

    this.celebrationFx.trigger(kind, streak, duration);
    this.ui.showCelebrationBanner(kind, streak, actorLabel, duration);
    this.alley.triggerCameraShake(
      kind === 'strike' ? (streak >= 2 ? 0.21 : 0.16) : 0.095,
      0.24
    );
    this.alley.triggerCelebrationLights(kind, streak);
    this.audio.playCelebrationAudio(kind, streak, isPlayer);
    return duration;
  }

  private finalizeCurrentRoll(): void {
    this.audio.stopRollSound();
    this.audio.setSlowMoDuck(false);
    this.slowMoActive = false;
    this.ui.hideThrowCutIn();

    const card = this.getCurrentCard();
    const cpuProfile = CHARACTERS[this.cpuBowlerId];
    const activeBefore = this.physics.countActivePins();
    const standingNow = this.physics.countStandingPins();
    const knocked = Math.max(0, activeBefore - standingNow);
    const isGutter = knocked === 0 && this.physics.isBallInGutter();

    const res = card.recordRoll(knocked, isGutter);
    this.lastRollOutcome = res.outcome;
    this.updateScoreboardUI();
    this.alley.triggerSweepBar();
    this.alley.setCameraMode('settle');

    let waitDuration = 0.42;

    if (this.activeTurn === 'player') {
      if (res.outcome === 'strike') {
        const celDur = this.triggerCelebration('strike', res.strikeStreak, true);
        this.audio.playVoice('vo_strike');
        this.pendingRivalReaction = {
          timer: 0.75,
          cpuId: this.cpuBowlerId,
          text: cpuProfile.quotes.playerStrike,
        };
        waitDuration = celDur + 0.12;
      } else if (res.outcome === 'spare') {
        const celDur = this.triggerCelebration('spare', 1, true);
        this.audio.playVoice('vo_spare');
        this.ui.showRivalReaction('frustrated', cpuProfile.quotes.playerSpare, 3.0);
        waitDuration = celDur + 0.1;
      } else if (res.outcome === 'gutter') {
        this.ui.showCallout('ガター…！', 'gutter', 0.65);
        this.ui.showRivalReaction('confident', cpuProfile.quotes.playerGutter, 3.4);
        this.audio.playCharacterVoice(this.cpuBowlerId, 'taunt');
        waitDuration = 0.65;
      } else if (res.outcome === 'miss') {
        this.ui.showCallout('ミス！', 'miss', 0.65);
        this.ui.showRivalReaction(
          'confident',
          cpuProfile.quotes.playerMiss ?? '「おっと、ピンを外したね！」',
          3.2
        );
        waitDuration = 0.65;
      } else {
        this.ui.showCallout(`${res.pinsKnocked}本倒した！`, 'info', 0.55);
        waitDuration = 0.45;
      }
    } else {
      if (res.outcome === 'strike') {
        const celDur = this.triggerCelebration('strike', res.strikeStreak, false);
        this.ui.showRivalReaction('happy', cpuProfile.quotes.cpuStrike, 3.4);
        this.audio.playCharacterVoice(this.cpuBowlerId, 'strike');
        waitDuration = celDur + 0.12;
      } else if (res.outcome === 'spare') {
        const celDur = this.triggerCelebration('spare', 1, false);
        this.ui.showRivalReaction('confident', cpuProfile.quotes.cpuSpare, 2.8);
        waitDuration = celDur + 0.1;
      } else if (res.outcome === 'gutter') {
        this.ui.showCallout(`${cpuProfile.shortNameJa}：ガター！`, 'gutter', 0.65);
        this.ui.showRivalReaction('shocked', cpuProfile.quotes.cpuGutter, 3.0);
        waitDuration = 0.65;
      } else if (res.outcome === 'miss') {
        this.ui.showCallout(`${cpuProfile.shortNameJa}：ミス！`, 'miss', 0.65);
        this.ui.showRivalReaction(
          'frustrated',
          cpuProfile.quotes.cpuMiss ?? '「くっ、外してしまった…！」',
          3.0
        );
        waitDuration = 0.65;
      } else {
        this.ui.showCallout(`${cpuProfile.shortNameJa}：${res.pinsKnocked}本`, 'info', 0.55);
        if (res.frameComplete && res.pinsKnocked < 6) {
          this.ui.showRivalReaction('frustrated', cpuProfile.quotes.cpuLowFrame, 2.8);
        }
        waitDuration = 0.45;
      }
    }

    const isGameOver = this.playerCard.isGameComplete() && this.cpuCard.isGameComplete();
    const nextTurn: 'player' | 'cpu' = !res.frameComplete
      ? this.activeTurn
      : this.activeTurn === 'player'
        ? 'cpu'
        : 'player';
    const resetPins = !res.frameComplete ? res.needsFullPinReset : true;

    this.phase = 'celebrating';
    this.transitionTimer = waitDuration;
    this.celebrateElapsed = 0;
    this.pendingTransition = { isGameOver, nextTurn, resetPins };
    this.ui.setPhaseUI('celebrating', this.activeTurn, card.getFrameIndex());
  }

  private completeTurnTransition(): void {
    const next = this.pendingTransition;
    this.pendingTransition = null;
    this.transitionTimer = 0;
    if (!next || this.screen !== 'playing') return;

    this.ui.hideCelebrationBanner();

    if (next.isGameOver) {
      this.updateScoreboardUI();
      this.finishMatch();
      return;
    }

    if (next.nextTurn === 'player') {
      this.preparePlayerRoll(next.resetPins);
    } else {
      this.prepareCpuRoll(next.resetPins);
    }
  }

  private finishMatch(): void {
    this.audio.stopAllOneShots();
    this.audio.setSlowMoDuck(false);
    this.screen = 'gameover';
    this.phase = 'gameover';
    this.transitionTimer = 0;
    this.pendingTransition = null;
    this.pendingRivalReaction = null;
    this.celebrationFx.clear();
    this.ui.hideCelebrationBanner();
    const pScore = this.playerCard.getTotalScore();
    const cScore = this.cpuCard.getTotalScore();

    if (pScore > this.saveData.bestScore) {
      this.saveData.bestScore = pScore;
    }
    if (pScore > cScore) {
      this.saveData.wins += 1;
    }
    saveGameData(this.saveData);
    this.ui.setBestScore(this.saveData.bestScore, this.saveData.wins);

    this.heldKeys.clear();
    this.isDraggingAim = false;
    this.stopLoop();
    this.alley.setTitleLightweight(true);
    this.alley.snapCameraToTitle();
    this.scheduleStaticRender();
    this.ui.showResultScreen(
      pScore,
      cScore,
      this.playerCard.strikesCount,
      this.playerCard.sparesCount,
      this.cpuCard.strikesCount,
      this.cpuCard.sparesCount
    );
  }

  private updateScoreboardUI(): void {
    const curFrame =
      this.activeTurn === 'player'
        ? this.playerCard.getFrameIndex()
        : this.cpuCard.getFrameIndex();
    this.ui.updateScoreboard(
      this.playerCard.getFramesView(),
      this.playerCard.getTotalScore(),
      this.cpuCard.getFramesView(),
      this.cpuCard.getTotalScore(),
      this.activeTurn,
      curFrame
    );
  }

  private pollHardwareGamepad(): void {
    if (this.screen !== 'playing' || !navigator.getGamepads) return;
    const pads = navigator.getGamepads();
    let pad: Gamepad | null = null;
    for (let i = 0; i < pads.length; i++) {
      const p = pads[i];
      if (p && p.connected) {
        pad = p;
        break;
      }
    }
    if (!pad) return;

    const axisX = pad.axes[0] ?? 0;
    if (this.phase === 'aiming' && Math.abs(axisX) > 0.2) {
      this.adjustAim(axisX * 0.012);
    }

    const btnA = Boolean(pad.buttons[0]?.pressed);
    if (btnA && !this.prevGamepadA) {
      this.audio.unlock();
      this.handleActionTap();
    }
    this.prevGamepadA = btnA;
  }

  private stepSimulation(realDt: number): void {
    if (this.paused || this.contextLost) return;

    this.ui.update(realDt);
    this.celebrationFx.update(realDt);
    this.pollHardwareGamepad();

    // Smooth 60fps keyboard aiming when holding Left/Right or A/D
    if (this.phase === 'aiming' && this.activeTurn === 'player' && this.heldKeys.size > 0) {
      const moveLeft = this.heldKeys.has('ArrowLeft') || this.heldKeys.has('KeyA');
      const moveRight = this.heldKeys.has('ArrowRight') || this.heldKeys.has('KeyD');
      if (moveLeft !== moveRight) {
        this.adjustAim((moveRight ? 1 : -1) * 0.58 * realDt);
      }
    }

    const playerProfile = CHARACTERS[this.saveData.bowlerId];
    const gaugeMult = playerProfile.traits.gaugeSpeedMult;

    if (this.phase === 'power') {
      this.powerPhaseTime += realDt;
      const omega = 2.65 * gaugeMult;
      this.powerValue = 0.5 - 0.5 * Math.cos(this.powerPhaseTime * omega);
      this.alley.bowlerSprite.setPendulumPhase(this.powerValue);
      this.ui.updateGauge(this.powerValue, -1, 'power', playerProfile.traits.speedMult);
    } else if (this.phase === 'release') {
      this.releasePhaseTime += realDt;
      const sweepSpeed = (2.4 + this.powerValue * 0.85) * gaugeMult;
      this.timingPos = -Math.cos(this.releasePhaseTime * sweepSpeed);
      this.ui.updateGauge(this.powerValue, this.timingPos, 'release', playerProfile.traits.speedMult);
      if (this.releasePhaseTime * sweepSpeed >= Math.PI) {
        this.lockedReleaseOffset = 0.85;
        this.launchActiveThrow(
          this.aimX,
          THREE.MathUtils.degToRad(this.aimAngleDeg),
          this.powerValue,
          this.lockedReleaseOffset,
          this.hookMode
        );
      }
    } else if (this.phase === 'cpu_intro') {
      this.cpuIntroElapsed += realDt;
      this.cpuDelayTimer -= realDt;
      const idleDuration = 0.35;
      const windupDuration = 1.0;
      if (this.cpuIntroElapsed >= idleDuration) {
        if (!this.cpuWindupStarted) {
          this.cpuWindupStarted = true;
          this.alley.bowlerSprite.setAnimState('windup');
        }
        const rawT = Math.min(1, (this.cpuIntroElapsed - idleDuration) / windupDuration);
        const eased = 0.5 - 0.5 * Math.cos(rawT * Math.PI);
        this.alley.bowlerSprite.setPendulumPhase(eased);
      }
      if (this.cpuDelayTimer <= 0) {
        this.executeCpuThrow();
      }
    }

    if (this.slowMoActive) {
      this.slowMoTimer -= realDt;
      if (this.slowMoTimer <= 0) {
        this.slowMoActive = false;
        this.audio.setSlowMoDuck(false);
        if (this.phase === 'rolling' || this.phase === 'pin_settle') {
          this.alley.setCameraMode('settle');
        }
      }
    }

    const isCelebrating = this.phase === 'celebrating';
    const isPhysicsActive =
      this.phase === 'rolling' ||
      this.phase === 'pin_settle' ||
      (isCelebrating && this.celebrateElapsed < 0.35);
    if (isPhysicsActive) {
      const timeScale = this.slowMoActive ? 0.24 : 1.0;
      const simDt = realDt * timeScale;
      this.physicsAccum = Math.min(0.06, this.physicsAccum + simDt);

      const fixedDt = 1 / 60;
      const maxSubsteps = 2;
      let substeps = 0;
      let stepped = false;
      let latestSpeedMps = 0;
      let latestInGutter = false;
      let latestInPit = false;
      while (this.physicsAccum >= fixedDt && substeps < maxSubsteps) {
        this.physicsAccum -= fixedDt;
        substeps++;
        const ev = this.physics.stepFixed(fixedDt);
        stepped = true;
        latestSpeedMps = ev.ballSpeedMps;
        latestInGutter = ev.ballInGutter;
        latestInPit = ev.ballInPit;

        if (!isCelebrating) {
          if (ev.enteredGutter) {
            this.audio.playGutterDrop();
          }

          if (ev.enteredPocketWindow && !this.slowMoActive) {
            this.slowMoActive = true;
            this.slowMoTimer = 0.9;
            this.alley.setCameraMode('slowmo_pocket');
            this.audio.playSfx('slowmo', 0.8);
            this.audio.setSlowMoDuck(true);
            this.ui.hideThrowCutIn();
            this.ui.showCallout('POCKET IMPACT!', 'slowmo', 0.9);
          }

          if (ev.hitPins) {
            this.audio.playPinImpact(ev.pinImpactSpeed || ev.ballSpeedMps);
            this.alley.triggerPocketImpactFX(ev.ballPos, ev.pinImpactSpeed || ev.ballSpeedMps);
          }

          if (ev.hitBackstop) {
            this.audio.playBackstopThud(ev.ballSpeedMps);
          }

          for (let c = 0; c < ev.pinClacks.length; c++) {
            this.audio.playPinClack(ev.pinClacks[c]);
          }

          if (ev.pinsFallen > 0) {
            this.audio.playPinFall(Math.min(0.9, 0.5 + ev.pinsFallen * 0.14));
          }
        }
      }

      if (stepped) {
        if (!isCelebrating) {
          this.audio.updateRollSound(latestSpeedMps, latestInGutter, latestInPit);
        }
        if (this.physics.isNearPinDeck()) {
          this.alley.syncPins(this.physics.getPinPoses());
        }
        this.alley.syncBall(this.physics.getBallPosition(), this.physics.getBallQuaternion());
        if (!isCelebrating) {
          this.shadowFrameCounter = (this.shadowFrameCounter + 1) % 6;
          if (this.shadowFrameCounter === 0) {
            this.alley.requestShadowUpdate();
          }
        }
      }
    } else {
      this.physicsAccum = 0;
    }

    // Stagger CPU throw spritesheet preload during player's aiming turn so CPU turn-switch never stalls
    if (this.cpuPreloadTimer > 0 && this.phase === 'aiming') {
      this.cpuPreloadTimer -= realDt;
      if (this.cpuPreloadTimer <= 0) {
        this.alley.bowlerSprite.preloadThrowSheet(this.cpuBowlerId);
      }
    }

    if (this.pendingRivalReaction) {
      this.pendingRivalReaction.timer -= realDt;
      if (this.pendingRivalReaction.timer <= 0) {
        const pending = this.pendingRivalReaction;
        this.pendingRivalReaction = null;
        if (this.screen === 'playing' && this.cpuBowlerId === pending.cpuId) {
          this.ui.showRivalReaction('shocked', pending.text, 3.4);
          this.audio.playCharacterVoice(pending.cpuId, 'shocked');
        }
      }
    }

    if (this.phase === 'rolling') {
      this.rollElapsed += realDt;
      const bPos = this.physics.getBallPosition();
      if (bPos.z <= HEADPIN_Z - 0.8 || this.rollElapsed > 4.2) {
        this.phase = 'pin_settle';
        this.settleElapsed = 0;
        if (!this.slowMoActive) {
          this.alley.setCameraMode('settle');
        }
      }
    } else if (this.phase === 'pin_settle') {
      this.settleElapsed += realDt;
      const standingNow = this.physics.countStandingPins();
      if (standingNow === 0) {
        // All active pins are down (Strike or Spare determined!) — trigger celebration promptly once slow-mo ends
        if ((!this.slowMoActive && this.settleElapsed >= 0.25) || this.settleElapsed >= 1.35) {
          this.finalizeCurrentRoll();
        }
      } else {
        const settled = this.physics.arePinsSettled();
        if ((settled && this.settleElapsed >= 0.45 && !this.slowMoActive) || this.settleElapsed >= 1.8) {
          this.finalizeCurrentRoll();
        }
      }
    } else if (this.phase === 'celebrating') {
      this.celebrateElapsed += realDt;
      this.transitionTimer -= realDt;
      if (this.transitionTimer <= 0) {
        this.completeTurnTransition();
      }
    }

    const ballPos = this.physics.getBallPosition();
    const activeAimX = this.activeTurn === 'cpu' ? this.cpuAimX : this.aimX;
    this.alley.updateVisuals(realDt, ballPos, activeAimX, this.slowMoActive);
  }

  private loop(time: number): void {
    if (this.screen !== 'playing') {
      this.rafId = null;
      if (!this.contextLost && this.alley.consumeDirty()) {
        this.alley.render();
      }
      return;
    }

    this.rafId = requestAnimationFrame(this.boundLoop);

    // Cap render/update rate to ~60fps on 120Hz/144Hz/240Hz displays while never skipping 60Hz (16ms) frames
    if (this.lastRenderTimeMs > 0 && time - this.lastRenderTimeMs < 14.5) {
      return;
    }
    this.lastRenderTimeMs = time;

    this.timer.update(time);
    const rawDt = this.timer.getDelta();
    const dt = Math.min(0.05, Math.max(0.001, rawDt));

    if (!document.hidden) {
      // Auto-switch to light mode if device sustains < 24 FPS or suffers long main-thread stalls
      if (!this.autoLightTriggered && this.alley.getQualityMode() === 'standard' && rawDt > 0.001) {
        const clampedSample = Math.min(rawDt, 0.25);
        this.slowFrameElapsed += clampedSample;
        if (rawDt > 0.042) {
          this.slowFrameAccum += clampedSample;
        }
        if (this.slowFrameElapsed >= 1.4) {
          if (this.slowFrameAccum / this.slowFrameElapsed > 0.55) {
            this.autoLightTriggered = true;
            this.alley.setQualityMode('light');
            this.celebrationFx.setLightMode(true);
            this.ui.setQualityMode('light');
          }
          this.slowFrameElapsed = 0;
          this.slowFrameAccum = 0;
        }
      }

      this.stepSimulation(dt);
      this.alley.render();
    }
  }

  private exposeWindowHandle(): void {
    const self = this;
    window.game = {
      get state() {
        const playerProfile = CHARACTERS[self.saveData.bowlerId];
        return {
          screen: self.screen,
          phase: self.phase,
          score: self.playerCard.getTotalScore(),
          cpuScore: self.cpuCard.getTotalScore(),
          frame: Math.min(10, self.playerCard.getFrameIndex() + 1),
          rollInFrame: self.playerCard.getRollIndexInFrame() + 1,
          activeTurn: self.activeTurn,
          lives: 10 - self.playerCard.getFrameIndex(),
          player: {
            aimX: self.aimX,
            aimAngleDeg: self.aimAngleDeg,
            power: self.powerValue,
            releaseAccuracy: 1 - Math.abs(self.lockedReleaseOffset),
            hookMode: self.hookMode,
            bowlerId: self.saveData.bowlerId,
            ballId: playerProfile.ballId,
          },
          cpuBowlerId: self.cpuBowlerId,
          difficulty: self.saveData.difficulty,
          pinsStanding: self.physics.countStandingPins(),
          slowMoActive: self.slowMoActive,
          cutInActive: self.ui.isCutInActive(),
          ballInGutter: self.physics.isBallInGutter(),
          lastRollOutcome: self.lastRollOutcome,
        };
      },
      sim(seconds: number) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          self.stepSimulation(1 / 60);
        }
        self.alley.render();
      },
      pause() {
        self.paused = true;
      },
      resume() {
        self.paused = false;
      },
      startMatch() {
        self.startMatch();
      },
      returnToTitle() {
        self.returnToTitle();
      },
      selectCharacter(id: BowlerId) {
        self.selectCharacter(id);
      },
      setDifficulty(level: DifficultyLevel) {
        self.setDifficulty(level);
      },
      triggerQuickThrow(power = 0.88, accuracyOffset = 0.0) {
        if (self.screen !== 'playing') self.startMatch();
        self.powerValue = power;
        self.lockedReleaseOffset = accuracyOffset;
        self.launchActiveThrow(
          self.aimX,
          THREE.MathUtils.degToRad(self.aimAngleDeg),
          power,
          accuracyOffset,
          self.hookMode
        );
      },
      triggerTestCelebration(kind: 'strike' | 'spare' = 'strike', streak = 1, isPlayer = true) {
        if (self.screen !== 'playing') self.startMatch();
        self.audio.unlock();
        self.triggerCelebration(kind, streak, isPlayer);
      },
    };
  }
}

const game = new StrikeDuelGame();
game.boot().catch((err) => {
  console.error('Failed to boot Strike Duel 3D:', err);
});
