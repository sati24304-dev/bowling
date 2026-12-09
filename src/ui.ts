import {
  CHARACTERS,
  DIFFICULTY_META,
  type BowlerId,
  type DifficultyLevel,
  type FrameView,
  type GamePhase,
  type HookMode,
  type QualityMode,
  type RivalMood,
} from './types';

export interface UiCallbacks {
  onStartMatch: () => void;
  onSelectBowler: (id: BowlerId) => void;
  onSelectDifficulty: (level: DifficultyLevel) => void;
  onSelectHook: (mode: HookMode) => void;
  onNudgeAim: (dx: number) => void;
  onActionTap: () => void;
  onToggleMute: () => void;
  onToggleQuality: () => void;
  onReturnToTitle: () => void;
  onRematch: () => void;
}

const MOOD_CELL_INDEX: Record<RivalMood, number> = {
  confident: 0,
  happy: 1,
  shocked: 2,
  frustrated: 3,
};

export class GameUI {
  private titleOverlay: HTMLElement;
  private hudOverlay: HTMLElement;
  private resultOverlay: HTMLElement;

  // Title Character Select Showcase elements
  private charFullbodyImgs: HTMLImageElement[] = [];
  private charThumbImgs: HTMLImageElement[] = [];
  private charDetailName: HTMLElement;
  private charDetailType: HTMLElement;
  private charDetailBall: HTMLElement;
  private charDetailTraitTitle: HTMLElement;
  private charDetailTraitDesc: HTMLElement;
  private charShowcaseEl: HTMLElement;
  private statPowerFill: HTMLElement;
  private statSpeedFill: HTMLElement;
  private statCurveFill: HTMLElement;
  private statControlFill: HTMLElement;

  // HUD elements
  private playerRowEl: HTMLElement;
  private cpuRowEl: HTMLElement;
  private playerNameEl: HTMLElement;
  private cpuNameEl: HTMLElement;
  private playerTotalEl: HTMLElement;
  private cpuTotalEl: HTMLElement;
  private turnBadgeEl: HTMLElement;
  private hudDifficultyBadgeEl: HTMLElement;
  private calloutEl: HTMLElement;
  private celBannerEl: HTMLElement;
  private celEnEl: HTMLElement;
  private celJaEl: HTMLElement;
  private celSubEl: HTMLElement;
  private rivalBoxEl: HTMLElement;
  private rivalPortraitImg: HTMLImageElement;
  private rivalSpeechNameEl: HTMLElement;
  private rivalTextEl: HTMLElement;
  private cutInEl: HTMLElement;
  private cutInImgs: HTMLImageElement[] = [];
  private cutInNameEl: HTMLElement;
  private cutInPhraseEl: HTMLElement;
  private aimDockEl: HTMLElement;
  private gaugeDockEl: HTMLElement;
  private timingTrackEl: HTMLElement;
  private powerFillEl: HTMLElement;
  private pendulumArmEl: HTMLElement;
  private timingNeedleWrapEl: HTMLElement;
  private gaugePromptEl: HTMLElement;
  private speedReadoutEl: HTMLElement;
  private muteBtnEl: HTMLButtonElement;
  private qualityBtnEls: HTMLButtonElement[] = [];
  private bestScoreEl: HTMLElement;

  // Result elements
  private resultTitleEl: HTMLElement;
  private resultPlayerLabelEl: HTMLElement;
  private resultCpuLabelEl: HTMLElement;
  private resultPlayerScoreEl: HTMLElement;
  private resultCpuScoreEl: HTMLElement;
  private resultStatsEl: HTMLElement;
  private resultRivalQuoteEl: HTMLElement;
  private resultRivalPortraitImg: HTMLImageElement;

  private calloutTimer = 0;
  private celTimer = 0;
  private rivalTimer = 0;
  private cutInTimer = 0;
  private cutInRafId = 0;
  private lastKmh = -1;
  private activePlayerId: BowlerId = 'classic';
  private activeCpuId: BowlerId = 'rival';
  private activeDifficulty: DifficultyLevel = 'easy';
  private blobUrlCache = new Map<string, string>();
  private blobFetchInFlight = new Map<string, Promise<string | null>>();
  private playerFrameCells: Array<{
    frameEl: HTMLElement;
    rollEls: HTMLSpanElement[];
    cumEl: HTMLElement;
  }> = [];
  private cpuFrameCells: Array<{
    frameEl: HTMLElement;
    rollEls: HTMLSpanElement[];
    cumEl: HTMLElement;
  }> = [];

  constructor(private cb: UiCallbacks) {
    this.titleOverlay = document.getElementById('title-overlay')!;
    this.hudOverlay = document.getElementById('hud-overlay')!;
    this.resultOverlay = document.getElementById('result-overlay')!;

    this.charFullbodyImgs = Array.from(
      document.querySelectorAll<HTMLImageElement>('[data-fullbody]')
    );
    this.charThumbImgs = Array.from(
      document.querySelectorAll<HTMLImageElement>('[data-thumb]')
    );
    this.charDetailName = document.getElementById('char-detail-name')!;
    this.charDetailType = document.getElementById('char-detail-type')!;
    this.charDetailBall = document.getElementById('char-detail-ball')!;
    this.charDetailTraitTitle = document.getElementById('char-detail-trait-title')!;
    this.charDetailTraitDesc = document.getElementById('char-detail-trait-desc')!;
    this.charShowcaseEl = document.getElementById('char-showcase')!;
    this.statPowerFill = document.getElementById('stat-power-fill')!;
    this.statSpeedFill = document.getElementById('stat-speed-fill')!;
    this.statCurveFill = document.getElementById('stat-curve-fill')!;
    this.statControlFill = document.getElementById('stat-control-fill')!;

    this.playerRowEl = document.getElementById('sb-player-frames')!;
    this.cpuRowEl = document.getElementById('sb-cpu-frames')!;
    this.playerNameEl = document.getElementById('sb-player-name')!;
    this.cpuNameEl = document.getElementById('sb-cpu-name')!;
    this.playerTotalEl = document.getElementById('sb-player-total')!;
    this.cpuTotalEl = document.getElementById('sb-cpu-total')!;
    this.turnBadgeEl = document.getElementById('turn-badge')!;
    this.hudDifficultyBadgeEl = document.getElementById('hud-difficulty-badge')!;
    this.calloutEl = document.getElementById('dramatic-callout')!;
    this.celBannerEl = document.getElementById('celebration-banner')!;
    this.celEnEl = document.getElementById('cel-en')!;
    this.celJaEl = document.getElementById('cel-ja')!;
    this.celSubEl = document.getElementById('cel-sub')!;
    this.rivalBoxEl = document.getElementById('rival-reaction')!;
    this.rivalPortraitImg = document.getElementById('rival-portrait-img') as HTMLImageElement;
    this.rivalSpeechNameEl = document.getElementById('rival-speech-name')!;
    this.rivalTextEl = document.getElementById('rival-text')!;
    this.cutInEl = document.getElementById('throw-cutin')!;
    this.cutInImgs = Array.from(
      document.querySelectorAll<HTMLImageElement>('[data-cutin]')
    );
    this.cutInNameEl = document.getElementById('cutin-name')!;
    this.cutInPhraseEl = document.getElementById('cutin-phrase')!;
    this.aimDockEl = document.getElementById('aim-dock')!;
    this.gaugeDockEl = document.getElementById('gauge-dock')!;
    this.timingTrackEl = document.getElementById('timing-track')!;
    this.powerFillEl = document.getElementById('power-fill')!;
    this.pendulumArmEl = document.getElementById('pendulum-arm')!;
    this.timingNeedleWrapEl = document.getElementById('timing-needle-wrap')!;
    this.gaugePromptEl = document.getElementById('gauge-prompt')!;
    this.speedReadoutEl = document.getElementById('speed-readout')!;
    this.muteBtnEl = document.getElementById('btn-mute') as HTMLButtonElement;
    this.qualityBtnEls = Array.from(
      document.querySelectorAll<HTMLButtonElement>('[data-quality-toggle]')
    );
    this.bestScoreEl = document.getElementById('title-best-score')!;

    this.resultTitleEl = document.getElementById('result-title')!;
    this.resultPlayerLabelEl = document.getElementById('result-player-label')!;
    this.resultCpuLabelEl = document.getElementById('result-cpu-label')!;
    this.resultPlayerScoreEl = document.getElementById('result-player-score')!;
    this.resultCpuScoreEl = document.getElementById('result-cpu-score')!;
    this.resultStatsEl = document.getElementById('result-stats')!;
    this.resultRivalQuoteEl = document.getElementById('result-rival-quote')!;
    this.resultRivalPortraitImg = document.getElementById(
      'result-rival-portrait-img'
    ) as HTMLImageElement;

    this.playerFrameCells = this.buildScoreboardRowCells(this.playerRowEl);
    this.cpuFrameCells = this.buildScoreboardRowCells(this.cpuRowEl);
    this.bindEvents();
    this.syncCharacterRosterUI();
  }

  private buildScoreboardRowCells(container: HTMLElement): Array<{
    frameEl: HTMLElement;
    rollEls: HTMLSpanElement[];
    cumEl: HTMLElement;
  }> {
    container.textContent = '';
    const cells: Array<{
      frameEl: HTMLElement;
      rollEls: HTMLSpanElement[];
      cumEl: HTMLElement;
    }> = [];
    for (let i = 0; i < 10; i++) {
      const frameEl = document.createElement('div');
      frameEl.className = i === 9 ? 'sb-frame frame-10' : 'sb-frame';
      const rollsEl = document.createElement('div');
      rollsEl.className = 'sb-rolls';
      const rollCount = i === 9 ? 3 : 2;
      const rollEls: HTMLSpanElement[] = [];
      for (let r = 0; r < rollCount; r++) {
        const span = document.createElement('span');
        span.className = 'roll-cell';
        span.textContent = '\u00A0';
        rollsEl.appendChild(span);
        rollEls.push(span);
      }
      const cumEl = document.createElement('div');
      cumEl.className = 'sb-cum';
      frameEl.appendChild(rollsEl);
      frameEl.appendChild(cumEl);
      container.appendChild(frameEl);
      cells.push({ frameEl, rollEls, cumEl });
    }
    return cells;
  }

  /**
   * Fetches an image asset via fetch() and caches an ObjectURL so images still render
   * reliably in sandboxed/preview environments that intercept fetch() rather than static HTML/CSS URLs.
   */
  private fetchAssetBlobUrl(path: string): Promise<string | null> {
    const cached = this.blobUrlCache.get(path);
    if (cached) return Promise.resolve(cached);

    const pending = this.blobFetchInFlight.get(path);
    if (pending) return pending;

    const req = (async () => {
      try {
        const res = await fetch(path);
        if (!res.ok) return null;
        const blob = await res.blob();
        if (!blob || blob.size === 0 || blob.type.includes('text/html')) return null;
        const url = URL.createObjectURL(blob);
        this.blobUrlCache.set(path, url);
        return url;
      } catch {
        return null;
      } finally {
        this.blobFetchInFlight.delete(path);
      }
    })();

    this.blobFetchInFlight.set(path, req);
    return req;
  }

  /**
   * Assigns an image asset path via JS (compatible with HTMLImageElement.prototype.src interceptors
   * like Three.js TextureLoader) and automatically falls back to fetch()->Blob URL if direct loading fails.
   */
  private assignAssetImage(img: HTMLImageElement, path: string): void {
    if (img.dataset.loadedPath === path && img.complete && img.naturalWidth > 0) {
      return;
    }
    img.dataset.loadedPath = path;
    img.dataset.fallbackStage = '0';
    img.loading = 'eager';
    img.decoding = 'async';

    img.onerror = () => {
      if (img.dataset.loadedPath !== path) return;
      const stage = img.dataset.fallbackStage ?? '0';
      if (stage === '0') {
        img.dataset.fallbackStage = '1';
        void this.fetchAssetBlobUrl(path).then((blobUrl) => {
          if (img.dataset.loadedPath !== path) return;
          if (blobUrl) {
            img.src = blobUrl;
          } else {
            img.dataset.fallbackStage = '2';
            img.crossOrigin = 'anonymous';
            img.src = path;
          }
        });
      } else if (stage === '1') {
        img.dataset.fallbackStage = '2';
        img.crossOrigin = 'anonymous';
        img.src = path;
      }
    };

    const cachedBlob = this.blobUrlCache.get(path);
    img.src = cachedBlob ?? path;
  }

  /**
   * Syncs all character select cards, full-body portraits, and cut-in images
   * with the runtime CHARACTERS data (including any user edits in assets/characters.json).
   */
  public syncCharacterRosterUI(): void {
    document.querySelectorAll<HTMLButtonElement>('[data-bowler]').forEach((btn) => {
      const id = btn.dataset.bowler as BowlerId;
      const profile = CHARACTERS[id];
      if (!profile) return;
      const nameEl = btn.querySelector<HTMLElement>('.char-card-name');
      const typeEl = btn.querySelector<HTMLElement>('.char-card-type');
      if (nameEl) nameEl.textContent = profile.nameJa;
      if (typeEl) {
        typeEl.textContent = profile.typeLabelJa;
        typeEl.style.background = profile.accentHex;
      }
    });

    for (const img of this.charThumbImgs) {
      const id = img.dataset.thumb as BowlerId;
      const profile = CHARACTERS[id];
      if (!profile) continue;
      img.alt = profile.nameJa;
      this.assignAssetImage(img, profile.expressionsPath);
    }

    for (const img of this.charFullbodyImgs) {
      const id = img.dataset.fullbody as BowlerId;
      const profile = CHARACTERS[id];
      if (!profile) continue;
      img.alt = profile.nameJa;
      // Only load the currently selected character's fullbody image at boot; load others on demand when clicked
      if (id === this.activePlayerId) {
        this.assignAssetImage(img, profile.fullbodyPath);
      }
    }

    // Cut-in images are loaded on demand in preloadMatchCutIns() for the 2 active participants only
    for (const img of this.cutInImgs) {
      const id = img.dataset.cutin as BowlerId;
      const profile = CHARACTERS[id];
      if (!profile) continue;
      img.alt = profile.nameJa;
    }

    this.setCharacterSelection(this.activePlayerId);
  }

  public setStartLoading(loading: boolean): void {
    const btn = document.getElementById('btn-start') as HTMLButtonElement | null;
    if (!btn) return;
    btn.disabled = loading;
    btn.textContent = loading ? '準備中…' : '対戦スタート！';
  }

  public preloadMatchCutIns(playerId: BowlerId, cpuId: BowlerId): void {
    // Ensure active match cut-in illustrations are loaded and decoded before first throw
    const activeIds = new Set<BowlerId>([playerId, cpuId]);
    for (const img of this.cutInImgs) {
      const id = img.dataset.cutin as BowlerId;
      if (!activeIds.has(id)) continue;
      const profile = CHARACTERS[id];
      if (profile) {
        this.assignAssetImage(img, profile.frontThrowPath);
      }
    }
  }

  private bindEvents(): void {
    document.getElementById('btn-start')?.addEventListener('click', () => this.cb.onStartMatch());
    document.getElementById('btn-rematch')?.addEventListener('click', () => this.cb.onRematch());
    document.getElementById('btn-return-title')?.addEventListener('click', () => this.cb.onReturnToTitle());
    document.getElementById('btn-hud-title')?.addEventListener('click', () => this.cb.onReturnToTitle());
    this.muteBtnEl.addEventListener('click', () => this.cb.onToggleMute());
    for (const btn of this.qualityBtnEls) {
      btn.addEventListener('click', () => this.cb.onToggleQuality());
    }

    document.querySelectorAll<HTMLButtonElement>('[data-bowler]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.bowler as BowlerId;
        this.cb.onSelectBowler(id);
      });
    });

    document.querySelectorAll<HTMLButtonElement>('[data-difficulty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const level = btn.dataset.difficulty as DifficultyLevel;
        this.cb.onSelectDifficulty(level);
      });
    });

    document.querySelectorAll<HTMLButtonElement>('[data-hook]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.hook as HookMode;
        this.cb.onSelectHook(mode);
      });
    });

    document.getElementById('btn-aim-left')?.addEventListener('click', () => this.cb.onNudgeAim(-0.07));
    document.getElementById('btn-aim-right')?.addEventListener('click', () => this.cb.onNudgeAim(0.07));
    document.getElementById('btn-throw-start')?.addEventListener('click', () => this.cb.onActionTap());
    document.getElementById('btn-gauge-tap')?.addEventListener('click', () => this.cb.onActionTap());
  }

  public setDifficulty(level: DifficultyLevel): void {
    this.activeDifficulty = level;
    const meta = DIFFICULTY_META[level];
    document.querySelectorAll<HTMLButtonElement>('[data-difficulty]').forEach((btn) => {
      const isSelected = btn.dataset.difficulty === level;
      btn.classList.toggle('selected', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });
    if (this.hudDifficultyBadgeEl) {
      this.hudDifficultyBadgeEl.textContent = `難易度: ${meta.labelJa}`;
      this.hudDifficultyBadgeEl.className = `diff-badge diff-${level}`;
    }
  }

  public setCharacterSelection(bowlerId: BowlerId): void {
    this.activePlayerId = bowlerId;
    const profile = CHARACTERS[bowlerId];

    document.querySelectorAll<HTMLButtonElement>('[data-bowler]').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.bowler === bowlerId);
    });

    for (const img of this.charFullbodyImgs) {
      const isMatch = img.dataset.fullbody === bowlerId;
      img.classList.toggle('active', isMatch);
      if (isMatch) {
        img.alt = profile.nameJa;
        this.assignAssetImage(img, profile.fullbodyPath);
      }
    }

    this.charDetailName.textContent = profile.nameJa;
    this.charDetailType.textContent = profile.typeLabelJa;
    this.charDetailType.style.background = profile.accentHex;
    this.charDetailBall.textContent = `専用ボール: ${profile.ballLabelJa}`;
    this.charDetailTraitTitle.textContent = `特性：${profile.traitTitleJa}`;
    this.charDetailTraitDesc.textContent = profile.traitDescJa;
    this.charShowcaseEl.style.setProperty('--char-accent', profile.accentHex);
    this.charShowcaseEl.style.setProperty('--char-glow', profile.accentGlow);

    this.statPowerFill.style.transform = `scaleX(${(profile.stats.power * 0.2).toFixed(2)})`;
    this.statSpeedFill.style.transform = `scaleX(${(profile.stats.speed * 0.2).toFixed(2)})`;
    this.statCurveFill.style.transform = `scaleX(${(profile.stats.curve * 0.2).toFixed(2)})`;
    this.statControlFill.style.transform = `scaleX(${(profile.stats.control * 0.2).toFixed(2)})`;
  }

  private setPortraitCharacter(img: HTMLImageElement, bowlerId: BowlerId): void {
    const profile = CHARACTERS[bowlerId];
    img.alt = profile.nameJa;
    this.assignAssetImage(img, profile.expressionsPath);
  }

  private setPortraitMood(img: HTMLImageElement, mood: RivalMood): void {
    const idx = MOOD_CELL_INDEX[mood];
    img.style.transform = `translate3d(-${idx * 25}%, 0, 0)`;
  }

  public setMatchParticipants(playerId: BowlerId, cpuId: BowlerId): void {
    this.activePlayerId = playerId;
    this.activeCpuId = cpuId;
    const player = CHARACTERS[playerId];
    const cpu = CHARACTERS[cpuId];

    this.playerNameEl.textContent = `あなた(${player.shortNameJa})`;
    this.cpuNameEl.textContent = `${cpu.shortNameJa}(CPU)`;
    this.rivalSpeechNameEl.textContent = `${cpu.nameJa}（${cpu.typeLabelJa}）`;
    this.rivalSpeechNameEl.style.color = cpu.accentHex;
    this.rivalBoxEl.style.borderColor = cpu.accentHex;
    this.setPortraitCharacter(this.rivalPortraitImg, cpuId);
    this.setPortraitCharacter(this.resultRivalPortraitImg, cpuId);

    // Control-type gets a visually wider golden sweet spot indicator on the timing bar
    this.timingTrackEl.classList.toggle('wide-sweetspot', player.typeId === 'control');
  }

  public setHookSelection(mode: HookMode): void {
    document.querySelectorAll<HTMLButtonElement>('[data-hook]').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.hook === mode);
    });
  }

  public setBestScore(best: number, wins: number): void {
    this.bestScoreEl.textContent = `ハイスコア: ${best}  /  通算勝利: ${wins}勝`;
  }

  public setMuted(muted: boolean): void {
    this.muteBtnEl.textContent = muted ? '🔇 消音' : '🔊 音声';
  }

  public setQualityMode(mode: QualityMode): void {
    const label = mode === 'light' ? '⚡ 軽量' : '✨ 標準';
    for (const btn of this.qualityBtnEls) {
      btn.textContent = label;
    }
  }

  public setScreen(screen: 'title' | 'playing' | 'gameover'): void {
    this.titleOverlay.classList.toggle('hidden', screen !== 'title');
    this.hudOverlay.classList.toggle('hidden', screen !== 'playing');
    this.resultOverlay.classList.toggle('hidden', screen !== 'gameover');
    if (screen !== 'playing') {
      this.hideThrowCutIn();
      this.hideCelebrationBanner();
      this.calloutTimer = 0;
      this.calloutEl.classList.remove('visible');
      this.rivalTimer = 0;
      this.rivalBoxEl.classList.remove('visible');
    }
  }

  public setPhaseUI(phase: GamePhase, activeTurn: 'player' | 'cpu', frameIndex: number): void {
    const fNum = Math.min(10, frameIndex + 1);
    const pName = CHARACTERS[this.activePlayerId].shortNameJa;
    const cName = CHARACTERS[this.activeCpuId].shortNameJa;
    if (activeTurn === 'player') {
      this.turnBadgeEl.textContent = `第${fNum}フレーム — あなた(${pName})のターン`;
      this.turnBadgeEl.className = 'turn-badge player-turn';
    } else {
      this.turnBadgeEl.textContent = `第${fNum}フレーム — ${cName} (CPU) のターン`;
      this.turnBadgeEl.className = 'turn-badge cpu-turn';
    }

    this.aimDockEl.classList.toggle('hidden', phase !== 'aiming');
    const showGauge = phase === 'power' || phase === 'release';
    this.gaugeDockEl.classList.toggle('hidden', !showGauge);

    if (phase === 'power') {
      this.gaugePromptEl.textContent = 'タップ / SPACE でパワー決定！';
    } else if (phase === 'release') {
      this.gaugePromptEl.textContent = '中央ゴールドでリリース！';
    }
  }

  public updateGauge(power: number, timingPos: number, phase: GamePhase, speedMult = 1.0): void {
    const clampedPower = Math.max(0, Math.min(1, power));
    this.powerFillEl.style.transform = `scale3d(${clampedPower.toFixed(3)}, 1, 1)`;

    const swingDeg = phase === 'power' ? -clampedPower * 72 : timingPos * 42;
    this.pendulumArmEl.style.transform = `rotate3d(0, 0, 1, ${swingDeg.toFixed(1)}deg)`;

    const offsetPct = Math.max(-48, Math.min(48, timingPos * 46));
    this.timingNeedleWrapEl.style.transform = `translate3d(${offsetPct.toFixed(1)}%, 0, 0)`;

    const kmh = Math.round((18 + clampedPower * 19) * speedMult);
    if (kmh !== this.lastKmh) {
      this.lastKmh = kmh;
      this.speedReadoutEl.textContent = `${kmh} km/h`;
    }
  }

  public updateScoreboard(
    playerFrames: FrameView[],
    playerTotal: number,
    cpuFrames: FrameView[],
    cpuTotal: number,
    activeTurn: 'player' | 'cpu',
    currentFrameIdx: number
  ): void {
    this.renderFrameRow(
      this.playerFrameCells,
      playerFrames,
      activeTurn === 'player' ? currentFrameIdx : -1
    );
    this.renderFrameRow(
      this.cpuFrameCells,
      cpuFrames,
      activeTurn === 'cpu' ? currentFrameIdx : -1
    );
    const pStr = String(playerTotal);
    if (this.playerTotalEl.textContent !== pStr) this.playerTotalEl.textContent = pStr;
    const cStr = String(cpuTotal);
    if (this.cpuTotalEl.textContent !== cStr) this.cpuTotalEl.textContent = cStr;
  }

  private renderFrameRow(
    cells: Array<{ frameEl: HTMLElement; rollEls: HTMLSpanElement[]; cumEl: HTMLElement }>,
    frames: FrameView[],
    activeFrameIdx: number
  ): void {
    for (let i = 0; i < 10; i++) {
      const cell = cells[i];
      const f = frames[i];
      if (!cell || !f) continue;

      const isActive = i === activeFrameIdx;
      cell.frameEl.classList.toggle('active', isActive);

      for (let r = 0; r < cell.rollEls.length; r++) {
        const span = cell.rollEls[r];
        const sym = f.symbols[r] ?? '';
        const cls =
          sym === 'X'
            ? 'roll-cell strike'
            : sym === '/'
              ? 'roll-cell spare'
              : sym === 'G'
                ? 'roll-cell gutter'
                : sym === '-'
                  ? 'roll-cell miss'
                  : 'roll-cell';
        if (span.className !== cls) span.className = cls;
        const nextText = sym || '\u00A0';
        if (span.textContent !== nextText) span.textContent = nextText;
      }

      const scoreText = f.cumulativeScore !== null ? String(f.cumulativeScore) : '';
      if (cell.cumEl.textContent !== scoreText) {
        cell.cumEl.textContent = scoreText;
      }
    }
  }

  public showCallout(
    text: string,
    styleClass: 'strike' | 'spare' | 'gutter' | 'miss' | 'info' | 'slowmo',
    duration = 1.9
  ): void {
    this.calloutEl.textContent = text;
    this.calloutEl.className = `dramatic-callout visible ${styleClass}`;
    this.calloutTimer = duration;
  }

  public showCelebrationBanner(
    kind: 'strike' | 'spare',
    streak = 1,
    actorLabel?: string,
    duration = 2.35
  ): void {
    // Clear any plain center callout so it never overlaps the dramatic banner
    this.calloutTimer = 0;
    this.calloutEl.classList.remove('visible');

    let enText = 'STRIKE!!';
    let jaText = 'ストライク！！';
    let subText = actorLabel ? `${actorLabel} — PERFECT STRIKE!` : 'パーフェクトポケット！！';
    let styleClass = 'cel-strike';

    if (kind === 'spare') {
      enText = 'SPARE!!';
      jaText = 'スペア！！';
      subText = actorLabel ? `${actorLabel} — ナイスカバー！` : 'ナイスカバー！！';
      styleClass = 'cel-spare';
    } else if (streak >= 4) {
      enText = `${streak}-BAGGER!!`;
      jaText = `${streak}連続ストライク！！`;
      subText = actorLabel ? `${actorLabel} が止まらない！` : '神がかりの連続ストライク！！';
      styleClass = 'cel-turkey';
    } else if (streak === 3) {
      enText = 'TURKEY!!';
      jaText = 'ターキー！！';
      subText = actorLabel ? `${actorLabel} — 3連続ストライク！` : '3連続ストライク達成！！';
      styleClass = 'cel-turkey';
    } else if (streak === 2) {
      enText = 'DOUBLE!!';
      jaText = 'ダブル！！';
      subText = actorLabel ? `${actorLabel} — 2連続ストライク！` : '2連続ストライク！！';
      styleClass = 'cel-strike';
    }

    this.celEnEl.textContent = enText;
    this.celJaEl.textContent = jaText;
    this.celSubEl.textContent = subText;
    this.celBannerEl.className = `${styleClass} visible animate-slam`;
    this.celTimer = duration;
  }

  public hideCelebrationBanner(): void {
    this.celTimer = 0;
    this.celBannerEl.classList.remove('visible', 'animate-slam');
  }

  public showRivalReaction(mood: RivalMood, text: string, duration = 3.6): void {
    this.setPortraitMood(this.rivalPortraitImg, mood);
    this.rivalTextEl.textContent = text;
    this.rivalBoxEl.classList.add('visible');
    this.rivalTimer = duration;
  }

  /**
   * Shows the front-facing throwing illustration (正面イラスト) as an energetic side cut-in.
   * Player slides in from the left; CPU slides in from the right.
   */
  public showThrowCutIn(bowlerId: BowlerId, isPlayer: boolean, duration = 1.75): void {
    if (this.cutInRafId) {
      cancelAnimationFrame(this.cutInRafId);
      this.cutInRafId = 0;
    }
    const profile = CHARACTERS[bowlerId];
    for (const img of this.cutInImgs) {
      const isMatch = img.dataset.cutin === bowlerId;
      img.classList.toggle('active', isMatch);
      if (isMatch) {
        img.alt = profile.nameJa;
        this.assignAssetImage(img, profile.frontThrowPath);
      }
    }
    this.cutInNameEl.textContent = profile.nameJa;
    this.cutInPhraseEl.textContent = profile.cutInPhraseJa;
    this.cutInEl.style.setProperty('--cutin-accent', profile.accentHex);
    this.cutInEl.style.setProperty('--cutin-glow', profile.accentGlow);

    this.cutInEl.classList.remove('cutin-left', 'cutin-right', 'visible');
    // Force side class before revealing so the slide-in direction matches without synchronous reflow
    this.cutInEl.classList.add(isPlayer ? 'cutin-left' : 'cutin-right');
    this.cutInTimer = duration;
    this.cutInRafId = requestAnimationFrame(() => {
      this.cutInRafId = 0;
      if (this.cutInTimer > 0) {
        this.cutInEl.classList.add('visible');
      }
    });
  }

  public hideThrowCutIn(): void {
    if (this.cutInRafId) {
      cancelAnimationFrame(this.cutInRafId);
      this.cutInRafId = 0;
    }
    this.cutInTimer = 0;
    this.cutInEl.classList.remove('visible');
  }

  public isCutInActive(): boolean {
    return this.cutInTimer > 0;
  }

  public showResultScreen(
    playerScore: number,
    cpuScore: number,
    playerStrikes: number,
    playerSpares: number,
    cpuStrikes: number,
    cpuSpares: number
  ): void {
    const player = CHARACTERS[this.activePlayerId];
    const cpu = CHARACTERS[this.activeCpuId];

    this.setScreen('gameover');
    const diffLabel = DIFFICULTY_META[this.activeDifficulty].labelJa;
    this.resultPlayerLabelEl.textContent = `あなた（${player.shortNameJa}）`;
    this.resultCpuLabelEl.textContent = `${cpu.shortNameJa} (CPU・${diffLabel})`;
    this.resultPlayerScoreEl.textContent = String(playerScore);
    this.resultCpuScoreEl.textContent = String(cpuScore);
    this.resultStatsEl.textContent = `あなた: ストライク ${playerStrikes}回 / スペア ${playerSpares}回  ｜  ${cpu.shortNameJa}: ストライク ${cpuStrikes}回 / スペア ${cpuSpares}回`;

    let mood: RivalMood = 'confident';
    let quote = '';
    if (playerScore > cpuScore) {
      this.resultTitleEl.textContent = '勝利！あなたの勝ち！';
      this.resultTitleEl.className = 'result-title win';
      mood = 'frustrated';
      quote = cpu.quotes.playerWin;
    } else if (playerScore < cpuScore) {
      this.resultTitleEl.textContent = `敗北… ${cpu.shortNameJa}の勝利！`;
      this.resultTitleEl.className = 'result-title lose';
      mood = 'happy';
      quote = cpu.quotes.cpuWin;
    } else {
      this.resultTitleEl.textContent = '引き分け！好勝負！';
      this.resultTitleEl.className = 'result-title draw';
      mood = 'shocked';
      quote = cpu.quotes.draw;
    }

    this.setPortraitMood(this.resultRivalPortraitImg, mood);
    this.resultRivalQuoteEl.textContent = `${cpu.nameJa}：${quote}`;
  }

  public update(dt: number): void {
    if (this.calloutTimer > 0) {
      this.calloutTimer -= dt;
      if (this.calloutTimer <= 0) {
        this.calloutEl.classList.remove('visible');
      }
    }
    if (this.celTimer > 0) {
      this.celTimer -= dt;
      if (this.celTimer <= 0) {
        this.celBannerEl.classList.remove('visible', 'animate-slam');
      }
    }
    if (this.rivalTimer > 0) {
      this.rivalTimer -= dt;
      if (this.rivalTimer <= 0) {
        this.rivalBoxEl.classList.remove('visible');
      }
    }
    if (this.cutInTimer > 0) {
      this.cutInTimer -= dt;
      if (this.cutInTimer <= 0) {
        this.cutInEl.classList.remove('visible');
      }
    }
  }
}
