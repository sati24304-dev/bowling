import type { BowlerId } from './types';

export type SfxName =
  | 'roll'
  | 'pin_hit'
  | 'strike'
  | 'gutter'
  | 'slowmo'
  | 'ui_click';

export type CharacterVoiceKind = 'start' | 'strike' | 'shocked' | 'taunt';

export type VoiceName =
  | 'vo_strike'
  | 'vo_spare'
  | 'vo_classic_start'
  | 'vo_classic_strike'
  | 'vo_classic_shocked'
  | 'vo_classic_taunt'
  | 'vo_crimson_start'
  | 'vo_crimson_strike'
  | 'vo_crimson_shocked'
  | 'vo_crimson_taunt'
  | 'vo_rival_start'
  | 'vo_rival_strike'
  | 'vo_rival_shocked'
  | 'vo_rival_taunt'
  | 'vo_curve_start'
  | 'vo_curve_strike'
  | 'vo_curve_shocked'
  | 'vo_curve_taunt';

const SFX_PATHS: Record<SfxName, string> = {
  roll: 'assets/audio/sfx_roll.wav',
  pin_hit: 'assets/audio/sfx_pin_hit.wav',
  strike: 'assets/audio/sfx_strike.wav',
  gutter: 'assets/audio/sfx_gutter.wav',
  slowmo: 'assets/audio/sfx_slowmo.wav',
  ui_click: 'assets/audio/sfx_ui_click.wav',
};

const VOICE_PATHS: Record<VoiceName, string> = {
  vo_strike: 'assets/audio/vo_strike.wav',
  vo_spare: 'assets/audio/vo_spare.wav',
  vo_classic_start: 'assets/audio/vo_classic_start.wav',
  vo_classic_strike: 'assets/audio/vo_classic_strike.wav',
  vo_classic_shocked: 'assets/audio/vo_classic_shocked.wav',
  vo_classic_taunt: 'assets/audio/vo_classic_taunt.wav',
  vo_crimson_start: 'assets/audio/vo_crimson_start.wav',
  vo_crimson_strike: 'assets/audio/vo_crimson_strike.wav',
  vo_crimson_shocked: 'assets/audio/vo_crimson_shocked.wav',
  vo_crimson_taunt: 'assets/audio/vo_crimson_taunt.wav',
  vo_rival_start: 'assets/audio/vo_rival_start.wav',
  vo_rival_strike: 'assets/audio/vo_rival_strike.wav',
  vo_rival_shocked: 'assets/audio/vo_rival_shocked.wav',
  vo_rival_taunt: 'assets/audio/vo_rival_taunt.wav',
  vo_curve_start: 'assets/audio/vo_curve_start.wav',
  vo_curve_strike: 'assets/audio/vo_curve_strike.wav',
  vo_curve_shocked: 'assets/audio/vo_curve_shocked.wav',
  vo_curve_taunt: 'assets/audio/vo_curve_taunt.wav',
};

const MAX_CONCURRENT_VOICES = 8;

const SIN_LUT_SIZE = 2048;
const SIN_LUT_MASK = SIN_LUT_SIZE - 1;
const SIN_LUT = new Float32Array(SIN_LUT_SIZE);
for (let i = 0; i < SIN_LUT_SIZE; i++) {
  SIN_LUT[i] = Math.sin((i / SIN_LUT_SIZE) * Math.PI * 2);
}
const TWO_PI_INV_LUT = SIN_LUT_SIZE / (Math.PI * 2);

function fastSin(rad: number): number {
  return SIN_LUT[(rad * TWO_PI_INV_LUT) & SIN_LUT_MASK];
}

/**
 * Deterministic PRNG for pre-baking crisp acoustic buffers with zero runtime synth cost.
 */
function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

/**
 * Adds cheap, natural indoor bowling-alley early reflections + short warm room tail
 * directly into a stereo buffer during pre-bake (ZERO runtime ConvolverNode FFT cost).
 */
function bakeAlleyAmbienceStereo(
  left: Float32Array,
  right: Float32Array,
  sr: number,
  wetMix: number
): void {
  const len = left.length;
  const taps = [
    { ms: 13, gl: 0.32, gr: 0.19 },
    { ms: 24, gl: 0.17, gr: 0.29 },
    { ms: 39, gl: 0.21, gr: 0.15 },
    { ms: 58, gl: 0.13, gr: 0.16 },
    { ms: 84, gl: 0.09, gr: 0.11 },
  ];

  // Work from a copy of the dry signal so reflections don't blow up
  const dryL = new Float32Array(left);
  const dryR = new Float32Array(right);

  for (let t = 0; t < taps.length; t++) {
    const tap = taps[t];
    const delay = Math.floor((tap.ms / 1000) * sr);
    if (delay <= 0 || delay >= len) continue;
    const gl = tap.gl * wetMix;
    const gr = tap.gr * wetMix;
    let lpL = 0;
    let lpR = 0;
    for (let i = delay; i < len; i++) {
      // Gentle hall damping on reflections
      lpL = lpL * 0.32 + dryL[i - delay] * 0.68;
      lpR = lpR * 0.32 + dryR[i - delay] * 0.68;
      left[i] += lpL * gl + lpR * (gr * 0.35);
      right[i] += lpR * gr + lpL * (gl * 0.35);
    }
  }
}

function normalizeStereo(left: Float32Array, right: Float32Array, targetPeak = 0.9): void {
  let peak = 0.001;
  for (let i = 0; i < left.length; i++) {
    const a = Math.abs(left[i]);
    const b = Math.abs(right[i]);
    if (a > peak) peak = a;
    if (b > peak) peak = b;
  }
  const scale = targetPeak / peak;
  for (let i = 0; i < left.length; i++) {
    left[i] *= scale;
    right[i] *= scale;
  }
}

export class AudioManager {
  private muted = false;
  private unlocked = false;
  private bgm: HTMLAudioElement | null = null;
  private voicePlayer: HTMLAudioElement | null = null;
  private sfxPool = new Map<SfxName, HTMLAudioElement[]>();

  // Ultra-lightweight Web Audio graph with persistent reusable Gain/Filter nodes
  // (zero per-throw GainNode/BiquadFilterNode allocation or EventTarget buildup!)
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private rollLowpass: BiquadFilterNode | null = null;
  private rollOutGain: GainNode | null = null;
  private voiceGain: GainNode | null = null;
  private sfxGainPool: GainNode[] = [];
  private sfxGainFree: boolean[] = [];
  private activeSources = new Set<AudioBufferSourceNode>();
  private activeVoices = 0;

  // Pre-baked crisp acoustic buffers
  private laneRumbleBuf: AudioBuffer | null = null;
  private uiClickBuf: AudioBuffer | null = null;
  private slowmoBuf: AudioBuffer | null = null;
  private pocketImpactBuf: AudioBuffer | null = null;
  private pinClackBufs: AudioBuffer[] = [];
  private pinScatterBufs: AudioBuffer[] = [];
  private gutterDropBuf: AudioBuffer | null = null;
  private backstopThudBuf: AudioBuffer | null = null;

  // Lazily pre-baked celebration buffers (crowd buzz + luxurious fanfare)
  private strikeCrowdBuf: AudioBuffer | null = null;
  private spareCrowdBuf: AudioBuffer | null = null;
  private strikeFanfareBuf: AudioBuffer | null = null;
  private turkeyFanfareBuf: AudioBuffer | null = null;
  private spareFanfareBuf: AudioBuffer | null = null;

  // Bounded WebAudio cache for decoded voice clips (avoids HTMLAudioElement pipeline teardown/re-creation)
  private voiceBufCache = new Map<VoiceName, AudioBuffer>();
  private voiceFetchInFlight = new Set<VoiceName>();
  private activeVoiceSource: AudioBufferSourceNode | null = null;

  private rollSource: AudioBufferSourceNode | null = null;
  private rollActive = false;
  private lastRollUpdateMs = 0;

  // Cooldowns to keep pin scatter crisp and lightweight
  private lastClackMs = 0;
  private lastFallMs = 0;

  public unlock(): void {
    if (!this.unlocked) {
      this.unlocked = true;

      this.bgm = new Audio('assets/audio/bgm_alley.mp3');
      this.bgm.loop = true;
      this.bgm.volume = this.muted ? 0 : 0.25;
      this.bgm.play().catch(() => {});

      this.initWebAudio();
    } else if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private matchAudioPrepared = false;
  private bakeQueue: Array<() => void> = [];
  private bakeScheduled = false;

  private initWebAudio(): void {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 1.0;
      master.connect(ctx.destination);

      // Persistent roll filter + gain chain (reused across every throw)
      const rollLp = ctx.createBiquadFilter();
      rollLp.type = 'lowpass';
      rollLp.frequency.value = 240;
      rollLp.Q.value = 0.9;
      const rollGain = ctx.createGain();
      rollGain.gain.value = 0;
      rollLp.connect(rollGain);
      rollGain.connect(master);

      // Persistent voice gain node (reused across every voice clip)
      const vGain = ctx.createGain();
      vGain.gain.value = 0.88;
      vGain.connect(master);

      // Fixed pool of reusable GainNodes for one-shot SFX (prevents per-sound GainNode churn)
      this.sfxGainPool = [];
      this.sfxGainFree = [];
      for (let i = 0; i < MAX_CONCURRENT_VOICES + 4; i++) {
        const g = ctx.createGain();
        g.gain.value = 1;
        g.connect(master);
        this.sfxGainPool.push(g);
        this.sfxGainFree.push(true);
      }

      this.ctx = ctx;
      this.masterGain = master;
      this.rollLowpass = rollLp;
      this.rollOutGain = rollGain;
      this.voiceGain = vGain;

      // Only bake the tiny 40ms UI click synchronously (<0.2ms) so button clicks NEVER stutter.
      // All gameplay & celebration buffers are baked lazily in small idle slices after match start.
      this.uiClickBuf = this.createUiClickBuffer(ctx);

      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
    } catch {
      this.ctx = null;
      this.masterGain = null;
    }
  }

  /**
   * Queues lightweight background pre-baking of gameplay SFX buffers once a match begins,
   * keeping the title screen completely free of audio synthesis work.
   */
  public prepareMatchAudio(): void {
    if (this.matchAudioPrepared || !this.ctx) return;
    this.matchAudioPrepared = true;

    this.bakeQueue = [
      () => {
        if (this.ctx && !this.laneRumbleBuf) {
          this.laneRumbleBuf = this.createLaneRumbleBuffer(this.ctx, 1.4);
        }
      },
      () => {
        if (this.ctx && !this.slowmoBuf) {
          this.slowmoBuf = this.createSlowMoBuffer(this.ctx);
        }
      },
      () => {
        if (!this.ctx || this.pinClackBufs.length > 0) return;
        this.pinClackBufs = [
          this.createPinClackBuffer(this.ctx, 101, 0.96),
          this.createPinClackBuffer(this.ctx, 202, 1.04),
          this.createPinClackBuffer(this.ctx, 303, 1.12),
        ];
      },
      () => {
        if (!this.ctx || this.pocketImpactBuf) return;
        if (this.pinClackBufs.length === 0) {
          this.pinClackBufs = [
            this.createPinClackBuffer(this.ctx, 101, 0.96),
            this.createPinClackBuffer(this.ctx, 202, 1.04),
            this.createPinClackBuffer(this.ctx, 303, 1.12),
          ];
        }
        this.pocketImpactBuf = this.createPocketImpactBuffer(this.ctx);
      },
      () => {
        if (!this.ctx || this.pinScatterBufs.length > 0) return;
        this.pinScatterBufs = [
          this.createPinScatterBuffer(this.ctx, 501, 0.96),
          this.createPinScatterBuffer(this.ctx, 602, 1.05),
          this.createPinScatterBuffer(this.ctx, 703, 1.13),
        ];
      },
      () => {
        if (!this.ctx) return;
        if (!this.gutterDropBuf) this.gutterDropBuf = this.createGutterDropBuffer(this.ctx);
        if (!this.backstopThudBuf) this.backstopThudBuf = this.createBackstopThudBuffer(this.ctx);
      },
      () => {
        if (this.ctx && !this.strikeCrowdBuf) {
          this.strikeCrowdBuf = this.createStrikeCrowdBuzzBuffer(this.ctx, 2.1);
        }
      },
      () => {
        if (this.ctx && !this.strikeFanfareBuf) {
          this.strikeFanfareBuf = this.createStrikeFanfareBuffer(this.ctx, false);
        }
      },
      () => {
        if (this.ctx && !this.spareCrowdBuf) {
          this.spareCrowdBuf = this.createSpareCrowdBuffer(this.ctx, 1.4);
        }
      },
      () => {
        if (this.ctx && !this.spareFanfareBuf) {
          this.spareFanfareBuf = this.createSpareFanfareBuffer(this.ctx);
        }
      },
      () => {
        if (this.ctx && !this.turkeyFanfareBuf) {
          this.turkeyFanfareBuf = this.createStrikeFanfareBuffer(this.ctx, true);
        }
      },
    ];
    this.scheduleNextBakeChunk(180);
  }

  private scheduleNextBakeChunk(delayMs = 160): void {
    if (this.bakeScheduled || this.bakeQueue.length === 0) return;
    this.bakeScheduled = true;
    const runChunk = () => {
      this.bakeScheduled = false;
      const task = this.bakeQueue.shift();
      if (task) {
        try {
          task();
        } catch {
          // Non-critical
        }
      }
      if (this.bakeQueue.length > 0) {
        this.scheduleNextBakeChunk(160);
      }
    };
    setTimeout(() => {
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void }).requestIdleCallback;
      if (typeof ric === 'function') {
        ric(runChunk, { timeout: 300 });
      } else {
        runChunk();
      }
    }, delayMs);
  }

  private createSlowMoBuffer(ctx: AudioContext): AudioBuffer {
    const sr = 22050;
    const dur = 0.55;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    let phase = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const frac = t / dur;
      const freq = 135 * Math.pow(0.32, frac);
      phase += (2 * Math.PI * freq) / sr;
      const env = (1 - Math.exp(-t * 45)) * Math.exp(-t * 4.8);
      data[i] = (fastSin(phase) * 0.75 + fastSin(phase * 2) * 0.22) * env * 0.85;
    }
    return buf;
  }

  /**
   * Seamless stereo wooden-lane rolling rumble buffer (baked at 22050 Hz for ultra-low memory & CPU).
   */
  private createLaneRumbleBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const sr = 22050;
    const len = Math.max(1, Math.floor(sr * durationSec));
    const buf = ctx.createBuffer(2, len, sr);
    const rng = makeRng(99101);

    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let brown = 0;
      let slowTex = 0;
      for (let i = 0; i < len; i++) {
        const w = rng() * 2 - 1;
        b0 = 0.995 * b0 + w * 0.036;
        b1 = 0.975 * b1 + w * 0.042;
        b2 = 0.92 * b2 + w * 0.055;
        const pink = (b0 + b1 + b2 + w * 0.015) * 1.25;
        brown = (brown + 0.04 * w) / 1.04;

        slowTex = slowTex * 0.9985 + (rng() * 2 - 1) * 0.0015;
        const mod = 0.93 + Math.max(-0.12, Math.min(0.12, slowTex * 16));
        data[i] = (brown * 2.2 + pink * 0.5) * mod;
      }

      const fade = Math.min(2048, Math.floor(len * 0.08));
      for (let i = 0; i < fade; i++) {
        const t = i / fade;
        const tailIdx = len - fade + i;
        data[tailIdx] = data[tailIdx] * (1 - t) + data[i] * t;
      }
    }
    return buf;
  }

  /**
   * Crisp, bright lacquered-maple & acrylic "カキーン！" (KA-KEEN!) pin-to-pin collision crack.
   * Emphasizes sparkling 1.4kHz–5.2kHz hard-shell modal ring + razor-sharp 1.5ms contact snap.
   */
  private createPinClackBuffer(ctx: AudioContext, seed: number, pitchScale: number): AudioBuffer {
    const sr = Math.min(24000, ctx.sampleRate);
    const dur = 0.145;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    const rng = makeRng(seed);

    // Bright hard rock-maple + Surlyn acrylic pin modes ("カキーン！" ringing snap)
    const modes = [
      { freq: 580, amp: 0.22, decay: 34 },
      { freq: 1185, amp: 0.42, decay: 26 },
      { freq: 1860, amp: 0.52, decay: 22 },
      { freq: 2690, amp: 0.48, decay: 28 },
      { freq: 3640, amp: 0.36, decay: 38 },
      { freq: 4780, amp: 0.24, decay: 54 },
    ].map((m) => ({
      omega: 2 * Math.PI * m.freq * pitchScale * (0.97 + rng() * 0.06),
      amp: m.amp * (0.86 + rng() * 0.28),
      decay: m.decay,
      phase: rng() * Math.PI * 2,
    }));

    let hpPrevIn = 0;
    let hpPrevOut = 0;
    let peak = 0.001;

    for (let i = 0; i < len; i++) {
      const t = i / sr;

      // 1. Razor-sharp acrylic-lacquer contact snap ("カッ！")
      const w = rng() * 2 - 1;
      const hp = 0.78 * (hpPrevOut + w - hpPrevIn);
      hpPrevIn = w;
      hpPrevOut = hp;
      const snap = hp * Math.exp(-t * 460) * 1.1;

      // 2. Crisp 0.9ms contact impulse
      const contact = t < 0.0009 ? fastSin((t / 0.0009) * Math.PI) * 0.65 : 0;

      // 3. Singing bright maple-acrylic modal ring ("キーン！")
      let modal = 0;
      for (let m = 0; m < modes.length; m++) {
        const md = modes[m];
        modal += fastSin(md.omega * t + md.phase) * md.amp * Math.exp(-t * md.decay);
      }

      const sample = (snap + contact + modal * 0.78) * (1 - Math.exp(-t * 3600));
      data[i] = sample;
      const abs = Math.abs(sample);
      if (abs > peak) peak = abs;
    }

    // Bake 2 tiny crisp hall echoes directly into the mono clack
    const echo1 = Math.floor(0.015 * sr);
    const echo2 = Math.floor(0.032 * sr);
    for (let i = len - 1; i >= echo1; i--) {
      data[i] += data[i - echo1] * 0.22;
      if (i >= echo2) {
        data[i] += data[i - echo2] * 0.12;
      }
    }

    const norm = 0.94 / peak;
    for (let i = 0; i < len; i++) {
      data[i] = Math.tanh(data[i] * norm * 1.05);
    }
    return buf;
  }

  /**
   * Exhilarating stereo pocket impact buffer ("カキーン！ガラガラガラーン！"):
   * tight heavy ball punch + explosive high-clarity double "カキーン！" crack
   * + 11 staggered stereo cascading pin clacks + baked-in alley reflections.
   */
  private createPocketImpactBuffer(ctx: AudioContext): AudioBuffer {
    const sr = Math.min(24000, ctx.sampleRate);
    const dur = 0.68;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(2, len, sr);
    const outL = buf.getChannelData(0);
    const outR = buf.getChannelData(1);
    const rng = makeRng(44119);

    // 1. Tight, punchy solid ball-into-pocket thud (center)
    let lpNoise = 0;
    for (let i = 0; i < Math.floor(0.18 * sr); i++) {
      const t = i / sr;
      const attack = 1 - Math.exp(-t * 1800);
      const thudBody =
        (fastSin(2 * Math.PI * 92 * t) * 0.62 +
          fastSin(2 * Math.PI * 148 * t + 0.35) * 0.38) *
        Math.exp(-t * 32);
      const w = rng() * 2 - 1;
      lpNoise = lpNoise * 0.84 + w * 0.16;
      const punch = (thudBody * 0.58 + lpNoise * Math.exp(-t * 58) * 0.45) * attack;
      outL[i] += punch;
      outR[i] += punch;
    }

    // 2. Primary "カキーン！" explosive crack + rapid-fire "ガラガラガラーン！" pin scatter cascade
    const cascade = [
      { delayMs: 0, gain: 1.05, bufIdx: 1, rate: 1.08, pan: -0.08 },
      { delayMs: 8, gain: 0.92, bufIdx: 2, rate: 1.18, pan: 0.14 },
      { delayMs: 22, gain: 0.76, bufIdx: 0, rate: 1.02, pan: -0.35 },
      { delayMs: 41, gain: 0.72, bufIdx: 2, rate: 1.14, pan: 0.42 },
      { delayMs: 65, gain: 0.64, bufIdx: 1, rate: 0.95, pan: -0.52 },
      { delayMs: 92, gain: 0.58, bufIdx: 0, rate: 1.21, pan: 0.28 },
      { delayMs: 124, gain: 0.52, bufIdx: 2, rate: 1.05, pan: -0.22 },
      { delayMs: 162, gain: 0.46, bufIdx: 1, rate: 0.92, pan: 0.58 },
      { delayMs: 208, gain: 0.39, bufIdx: 0, rate: 1.15, pan: -0.44 },
      { delayMs: 262, gain: 0.33, bufIdx: 2, rate: 0.98, pan: 0.36 },
      { delayMs: 325, gain: 0.26, bufIdx: 1, rate: 1.09, pan: -0.18 },
      { delayMs: 398, gain: 0.2, bufIdx: 0, rate: 0.91, pan: 0.25 },
    ];

    for (const hit of cascade) {
      const srcBuf = this.pinClackBufs[hit.bufIdx % this.pinClackBufs.length];
      if (!srcBuf) continue;
      const srcData = srcBuf.getChannelData(0);
      const startIdx = Math.floor((hit.delayMs / 1000) * sr);
      const gL = hit.gain * Math.cos(((hit.pan + 1) * 0.5) * Math.PI * 0.5);
      const gR = hit.gain * Math.sin(((hit.pan + 1) * 0.5) * Math.PI * 0.5);

      const outSamples = Math.floor(srcData.length / hit.rate);
      for (let j = 0; j < outSamples && startIdx + j < len; j++) {
        const srcPos = j * hit.rate;
        const idx0 = Math.floor(srcPos);
        const frac = srcPos - idx0;
        const s0 = srcData[idx0] ?? 0;
        const s1 = srcData[idx0 + 1] ?? s0;
        const val = s0 + (s1 - s0) * frac;
        outL[startIdx + j] += val * gL;
        outR[startIdx + j] += val * gR;
      }
    }

    bakeAlleyAmbienceStereo(outL, outR, sr, 0.55);
    normalizeStereo(outL, outR, 0.95);
    return buf;
  }

  /**
   * Bright, crisp tumbling "ガラガラ！カラン！" pin-deck clatter & bounce buffer.
   * Multiple rapid hard-maple bounces across the hardwood deck with stereo spread.
   */
  private createPinScatterBuffer(ctx: AudioContext, seed: number, pitchScale: number): AudioBuffer {
    const sr = Math.min(24000, ctx.sampleRate);
    const dur = 0.36;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(2, len, sr);
    const outL = buf.getChannelData(0);
    const outR = buf.getChannelData(1);
    const rng = makeRng(seed);

    // Bright maple pin tumbling on hardwood deck (crisp upper-mid clatter, not dull thud)
    const modes = [
      { freq: 420, amp: 0.25, decay: 44 },
      { freq: 960, amp: 0.42, decay: 36 },
      { freq: 1680, amp: 0.48, decay: 34 },
      { freq: 2560, amp: 0.38, decay: 46 },
      { freq: 3680, amp: 0.26, decay: 68 },
    ].map((m) => ({
      omega: 2 * Math.PI * m.freq * pitchScale * (0.95 + rng() * 0.1),
      amp: m.amp,
      decay: m.decay,
      phase: rng() * Math.PI * 2,
    }));

    const taps = [
      { ms: 0, gain: 0.92, pan: (rng() - 0.5) * 0.7 },
      { ms: 34 + rng() * 14, gain: 0.74, pan: (rng() - 0.5) * 0.8 },
      { ms: 76 + rng() * 18, gain: 0.58, pan: (rng() - 0.5) * 0.85 },
      { ms: 128 + rng() * 22, gain: 0.42, pan: (rng() - 0.5) * 0.75 },
      { ms: 192 + rng() * 26, gain: 0.26, pan: (rng() - 0.5) * 0.65 },
    ];

    for (const tap of taps) {
      const start = Math.floor((tap.ms / 1000) * sr);
      const tapLen = Math.min(len - start, Math.floor(0.11 * sr));
      const gL = tap.gain * Math.cos(((tap.pan + 1) * 0.5) * Math.PI * 0.5);
      const gR = tap.gain * Math.sin(((tap.pan + 1) * 0.5) * Math.PI * 0.5);
      const tapPitch = 0.92 + rng() * 0.2;

      let hpPrevIn = 0;
      let hpPrevOut = 0;
      for (let i = 0; i < tapLen; i++) {
        const t = i / sr;
        const attack = 1 - Math.exp(-t * 2800);
        const w = rng() * 2 - 1;
        const hp = 0.72 * (hpPrevOut + w - hpPrevIn);
        hpPrevIn = w;
        hpPrevOut = hp;
        let s = hp * Math.exp(-t * 340) * 0.62;
        for (let m = 0; m < modes.length; m++) {
          const md = modes[m];
          s += fastSin(md.omega * tapPitch * t + md.phase) * md.amp * Math.exp(-t * md.decay);
        }
        const val = s * attack;
        outL[start + i] += val * gL;
        outR[start + i] += val * gR;
      }
    }

    bakeAlleyAmbienceStereo(outL, outR, sr, 0.42);
    normalizeStereo(outL, outR, 0.9);
    return buf;
  }

  /**
   * Hollow composite gutter drop thud + brief rattle.
   */
  private createGutterDropBuffer(ctx: AudioContext): AudioBuffer {
    const sr = 22050;
    const dur = 0.22;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    const rng = makeRng(88421);

    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const attack = 1 - Math.exp(-t * 950);
      const hollow =
        (Math.sin(2 * Math.PI * 108 * t) * 0.55 +
          Math.sin(2 * Math.PI * 186 * t + 0.8) * 0.32 +
          Math.sin(2 * Math.PI * 315 * t + 1.4) * 0.16) *
        Math.exp(-t * 21);

      const w = rng() * 2 - 1;
      lp = lp * 0.82 + w * 0.18;
      const rattle = lp * Math.exp(-t * 16) * 0.48;
      data[i] = (hollow + rattle) * attack * 0.9;
    }
    return buf;
  }

  /**
   * Heavy padded pit backstop cushion thud.
   */
  private createBackstopThudBuffer(ctx: AudioContext): AudioBuffer {
    const sr = 22050;
    const dur = 0.2;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    const rng = makeRng(33019);

    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const attack = 1 - Math.exp(-t * 700);
      const sub =
        (Math.sin(2 * Math.PI * 60 * t) * 0.72 +
          Math.sin(2 * Math.PI * 95 * t + 0.6) * 0.35) *
        Math.exp(-t * 18);
      const w = rng() * 2 - 1;
      lp = lp * 0.91 + w * 0.09;
      const cushion = lp * Math.exp(-t * 26) * 0.52;
      data[i] = (sub + cushion) * attack * 0.92;
    }
    return buf;
  }

  /**
   * Grand Strike Crowd Buzz ("ザワつき") -> Swelling Stadium Cheer ("ワァァァッ！") -> Stereo Applause.
   * Pre-baked at 24000 Hz stereo so runtime playback costs 1 single BufferSource node.
   */
  private createStrikeCrowdBuzzBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const sr = 12000;
    const len = Math.max(1, Math.floor(sr * durationSec));
    const buf = ctx.createBuffer(2, len, sr);
    const outL = buf.getChannelData(0);
    const outR = buf.getChannelData(1);
    const rng = makeRng(55209);

    // 1. Excited audience murmur / buzz ("ザワザワ…おおっ！") — 12 overlapping stereo vocal chatter bursts
    const chatterCount = 12;
    for (let v = 0; v < chatterCount; v++) {
      const startSec = rng() * (durationSec * 0.42);
      const durSec = 0.28 + rng() * 0.6;
      const startIdx = Math.floor(startSec * sr);
      const vLen = Math.min(len - startIdx, Math.floor(durSec * sr));
      if (vLen <= 16) continue;

      const pan = rng();
      const gL = Math.cos(pan * Math.PI * 0.5) * (0.34 + rng() * 0.34);
      const gR = Math.sin(pan * Math.PI * 0.5) * (0.34 + rng() * 0.34);

      const f1 = 380 + rng() * 340;
      const f2 = 1050 + rng() * 900;
      const syllOmega = 2 * Math.PI * (4.2 + rng() * 5.8);
      const syllPhase = rng() * Math.PI * 2;
      const voiceOmega = 2 * Math.PI * (135 + rng() * 165);
      const voicePhase = rng() * Math.PI * 2;
      const envOmega = Math.PI / vLen;

      const w1 = (2 * Math.PI * f1) / sr;
      const a1 = Math.sin(w1) / (2 * 2.8);
      const b01 = a1 / (1 + a1);
      const a11 = (-2 * Math.cos(w1)) / (1 + a1);
      const a21 = (1 - a1) / (1 + a1);

      const w2 = (2 * Math.PI * f2) / sr;
      const a2 = Math.sin(w2) / (2 * 2.4);
      const b02 = a2 / (1 + a2);
      const a12 = (-2 * Math.cos(w2)) / (1 + a2);
      const a22 = (1 - a2) / (1 + a2);

      let x1a = 0, x2a = 0, y1a = 0, y2a = 0;
      let x1b = 0, x2b = 0, y1b = 0, y2b = 0;

      for (let i = 0; i < vLen; i++) {
        const t = i / sr;
        const env = fastSin(i * envOmega);
        const syllable = 0.55 + 0.45 * fastSin(syllOmega * t + syllPhase);
        const glottal = fastSin(voiceOmega * t + voicePhase) * 0.35 + (rng() * 2 - 1) * 0.65;

        const y0a = b01 * (glottal - x2a) - a11 * y1a - a21 * y2a;
        x2a = x1a; x1a = glottal; y2a = y1a; y1a = y0a;

        const y0b = b02 * (glottal - x2b) - a12 * y1b - a22 * y2b;
        x2b = x1b; x1b = glottal; y2b = y1b; y1b = y0b;

        const sample = (y0a * 0.72 + y0b * 0.45) * env * syllable;
        outL[startIdx + i] += sample * gL;
        outR[startIdx + i] += sample * gR;
      }
    }

    // 2. Swelling warm crowd cheer roar ("ワァァァッ！")
    const bands = [
      { freq: 370, q: 2.0, gain: 0.72 },
      { freq: 780, q: 2.2, gain: 0.95 },
      { freq: 1420, q: 1.9, gain: 0.64 },
      { freq: 2200, q: 1.7, gain: 0.32 },
    ];
    for (let ch = 0; ch < 2; ch++) {
      const target = ch === 0 ? outL : outR;
      const pink = new Float32Array(len);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = rng() * 2 - 1;
        b0 = 0.995 * b0 + w * 0.036;
        b1 = 0.975 * b1 + w * 0.042;
        b2 = 0.92 * b2 + w * 0.055;
        pink[i] = b0 + b1 + b2 + w * 0.016;
      }

      const roar = new Float32Array(len);
      for (const band of bands) {
        const f0 = band.freq * (ch === 0 ? 0.985 : 1.015);
        const omega = (2 * Math.PI * f0) / sr;
        const alpha = Math.sin(omega) / (2 * band.q);
        const a0 = 1 + alpha;
        const b0c = alpha / a0;
        const a1c = (-2 * Math.cos(omega)) / a0;
        const a2c = (1 - alpha) / a0;

        let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
        for (let i = 0; i < len; i++) {
          const x0 = pink[i];
          const y0 = b0c * (x0 - x2) - a1c * y1 - a2c * y2;
          x2 = x1; x1 = x0; y2 = y1; y1 = y0;
          roar[i] += y0 * band.gain;
        }
      }

      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const normT = t / durationSec;
        const fadeIn = Math.min(1, Math.max(0, (t - 0.12) / 0.34));
        const fadeOut = normT > 0.48 ? Math.pow(Math.max(0, 1 - (normT - 0.48) / 0.52), 1.55) : 1;
        const swell = 0.9 + 0.1 * fastSin(t * 4.8 + ch * 1.2);
        target[i] += roar[i] * fadeIn * fadeOut * swell * 1.35;
      }
    }

    // 3. Organic stereo applause (~90 scattered natural palm-cup hand claps)
    const clapCount = 90;
    for (let c = 0; c < clapCount; c++) {
      const u = rng();
      const startSec = 0.14 + Math.pow(u, 1.15) * (durationSec - 0.28);
      const startIdx = Math.floor(startSec * sr);
      const clapDur = 0.008 + rng() * 0.01;
      const clapLen = Math.floor(clapDur * sr);

      const pan = rng();
      const gL = Math.cos(pan * Math.PI * 0.5);
      const gR = Math.sin(pan * Math.PI * 0.5);
      const normPos = startSec / durationSec;
      const envScale =
        Math.min(1, (startSec - 0.1) / 0.24) *
        (normPos > 0.55 ? Math.max(0.1, 1 - (normPos - 0.55) / 0.45) : 1) *
        (0.4 + rng() * 0.55);

      const f0 = 900 + rng() * 1400;
      const omega = (2 * Math.PI * f0) / sr;
      const alpha = Math.sin(omega) / (2 * 1.9);
      const a0 = 1 + alpha;
      const b0c = alpha / a0;
      const a1c = (-2 * Math.cos(omega)) / a0;
      const a2c = (1 - alpha) / a0;

      let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      for (let j = 0; j < clapLen && startIdx + j < len; j++) {
        const tj = j / sr;
        const x0 = (rng() * 2 - 1) * Math.exp(-tj / (clapDur * 0.34));
        const y0 = b0c * (x0 - x2) - a1c * y1 - a2c * y2;
        x2 = x1; x1 = x0; y2 = y1; y1 = y0;
        const s = y0 * envScale * 0.95;
        outL[startIdx + j] += s * gL;
        outR[startIdx + j] += s * gR;
      }
    }

    bakeAlleyAmbienceStereo(outL, outR, sr, 0.5);
    normalizeStereo(outL, outR, 0.88);
    return buf;
  }

  /**
   * Warm gallery applause & light cheer for Spare.
   */
  private createSpareCrowdBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const sr = 12000;
    const len = Math.max(1, Math.floor(sr * durationSec));
    const buf = ctx.createBuffer(2, len, sr);
    const outL = buf.getChannelData(0);
    const outR = buf.getChannelData(1);
    const rng = makeRng(61823);

    const clapCount = 55;
    for (let c = 0; c < clapCount; c++) {
      const startSec = 0.05 + Math.pow(rng(), 1.2) * (durationSec - 0.22);
      const startIdx = Math.floor(startSec * sr);
      const clapDur = 0.008 + rng() * 0.009;
      const clapLen = Math.floor(clapDur * sr);
      const pan = rng();
      const gL = Math.cos(pan * Math.PI * 0.5);
      const gR = Math.sin(pan * Math.PI * 0.5);
      const normPos = startSec / durationSec;
      const envScale =
        Math.min(1, startSec / 0.16) *
        (normPos > 0.5 ? Math.max(0.12, 1 - (normPos - 0.5) / 0.5) : 1) *
        (0.45 + rng() * 0.55);

      const f0 = 900 + rng() * 1300;
      const omega = (2 * Math.PI * f0) / sr;
      const alpha = Math.sin(omega) / (2 * 1.8);
      const a0 = 1 + alpha;
      const b0c = alpha / a0;
      const a1c = (-2 * Math.cos(omega)) / a0;
      const a2c = (1 - alpha) / a0;

      let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      for (let j = 0; j < clapLen && startIdx + j < len; j++) {
        const tj = j / sr;
        const x0 = (rng() * 2 - 1) * Math.exp(-tj / (clapDur * 0.34));
        const y0 = b0c * (x0 - x2) - a1c * y1 - a2c * y2;
        x2 = x1; x1 = x0; y2 = y1; y1 = y0;
        outL[startIdx + j] += y0 * envScale * gL;
        outR[startIdx + j] += y0 * envScale * gR;
      }
    }

    bakeAlleyAmbienceStereo(outL, outR, sr, 0.42);
    normalizeStereo(outL, outR, 0.84);
    return buf;
  }

  /**
   * Adds a warm, lush stereo brass ensemble note (trumpet + horn harmonics with brassy bloom)
   * directly into stereo arrays during pre-bake.
   */
  private mixBrassNote(
    outL: Float32Array,
    outR: Float32Array,
    sr: number,
    freq: number,
    startSec: number,
    durSec: number,
    amp: number,
    pan: number
  ): void {
    const startIdx = Math.floor(startSec * sr);
    const nLen = Math.min(outL.length - startIdx, Math.floor(durSec * sr));
    if (nLen <= 0) return;

    const gL = amp * Math.cos(((pan + 1) * 0.5) * Math.PI * 0.5);
    const gR = amp * Math.sin(((pan + 1) * 0.5) * Math.PI * 0.5);

    const fA = freq * 0.9975;
    const fB = freq * 1.0025;
    const wA = 2 * Math.PI * fA;
    const wB = 2 * Math.PI * fB;

    for (let i = 0; i < nLen; i++) {
      const t = i / sr;
      // Brass attack bloom + smooth sustain & release
      const attack = Math.min(1, t / 0.032);
      const releaseStart = durSec - 0.16;
      const release = t > releaseStart ? Math.max(0, 1 - (t - releaseStart) / 0.16) : 1;
      const env = attack * release * (0.75 + 0.25 * Math.exp(-t * 3.5));

      // Warm brass brightness bloom (upper harmonics open slightly after attack)
      const bright = Math.min(1, t / 0.055) * Math.exp(-t * 1.4);
      const pA = wA * t;
      const pB = wB * t;

      const sA =
        fastSin(pA) * 0.52 +
        fastSin(pA * 2) * (0.34 + 0.12 * bright) +
        fastSin(pA * 3) * (0.18 + 0.14 * bright) +
        fastSin(pA * 4) * (0.08 + 0.1 * bright);

      const sB =
        fastSin(pB + 0.7) * 0.52 +
        fastSin(pB * 2 + 1.1) * (0.34 + 0.12 * bright) +
        fastSin(pB * 3 + 0.4) * (0.18 + 0.14 * bright);

      outL[startIdx + i] += (sA * 0.65 + sB * 0.35) * env * gL;
      outR[startIdx + i] += (sB * 0.65 + sA * 0.35) * env * gR;
    }
  }

  /**
   * Adds a sparkling glockenspiel / bell shimmer chime note into stereo arrays.
   */
  private mixBellChime(
    outL: Float32Array,
    outR: Float32Array,
    sr: number,
    freq: number,
    startSec: number,
    durSec: number,
    amp: number,
    pan: number
  ): void {
    const startIdx = Math.floor(startSec * sr);
    const nLen = Math.min(outL.length - startIdx, Math.floor(durSec * sr));
    if (nLen <= 0) return;

    const gL = amp * Math.cos(((pan + 1) * 0.5) * Math.PI * 0.5);
    const gR = amp * Math.sin(((pan + 1) * 0.5) * Math.PI * 0.5);
    const w = 2 * Math.PI * freq;

    for (let i = 0; i < nLen; i++) {
      const t = i / sr;
      const attack = 1 - Math.exp(-t * 900);
      const p = w * t;
      const s =
        (fastSin(p) * 0.72 * Math.exp(-t * 3.8) +
          fastSin(p * 2.0) * 0.24 * Math.exp(-t * 6.5) +
          fastSin(p * 3.0) * 0.1 * Math.exp(-t * 10.5)) *
        attack;
      outL[startIdx + i] += s * gL;
      outR[startIdx + i] += s * gR;
    }
  }

  /**
   * Luxurious celebratory Strike / Double / Turkey brass + chime shimmer fanfare!
   */
  private createStrikeFanfareBuffer(ctx: AudioContext, isBigStreak: boolean): AudioBuffer {
    const sr = 16000;
    const dur = isBigStreak ? 2.2 : 2.0;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(2, len, sr);
    const outL = buf.getChannelData(0);
    const outR = buf.getChannelData(1);
    const rng = makeRng(isBigStreak ? 91201 : 81201);

    if (!isBigStreak) {
      // Classic triumphant Strike brass fanfare: G4 -> C5 -> E5 -> G5! + lush Cmaj9 chord
      this.mixBrassNote(outL, outR, sr, 392.0, 0.04, 0.16, 0.34, -0.2); // G4
      this.mixBrassNote(outL, outR, sr, 523.25, 0.17, 0.16, 0.38, 0.15); // C5
      this.mixBrassNote(outL, outR, sr, 659.25, 0.30, 0.17, 0.42, -0.1); // E5

      // Climax triumphant chord (0.44s): C4, G4, D5, E5, G5, C6
      this.mixBrassNote(outL, outR, sr, 261.63, 0.44, 1.32, 0.36, -0.35); // C4 bass brass
      this.mixBrassNote(outL, outR, sr, 392.0, 0.44, 1.30, 0.32, 0.35); // G4 horn
      this.mixBrassNote(outL, outR, sr, 523.25, 0.44, 1.28, 0.34, -0.15); // C5
      this.mixBrassNote(outL, outR, sr, 659.25, 0.44, 1.26, 0.34, 0.2); // E5
      this.mixBrassNote(outL, outR, sr, 783.99, 0.44, 1.32, 0.42, 0.0); // G5 lead trumpet

      // Sparkling glockenspiel chime cascade on climax
      const chimes = [1046.5, 1318.51, 1567.98, 1975.53, 2093.0];
      for (let i = 0; i < chimes.length; i++) {
        this.mixBellChime(
          outL,
          outR,
          sr,
          chimes[i],
          0.46 + i * 0.055,
          0.9,
          0.24,
          -0.5 + i * 0.25
        );
      }
    } else {
      // Grand Double / Turkey fanfare: G4 -> C5 -> D5 -> E5 -> G5 -> C6!
      this.mixBrassNote(outL, outR, sr, 392.0, 0.03, 0.14, 0.34, -0.25);
      this.mixBrassNote(outL, outR, sr, 523.25, 0.14, 0.14, 0.36, 0.2);
      this.mixBrassNote(outL, outR, sr, 587.33, 0.25, 0.14, 0.38, -0.15);
      this.mixBrassNote(outL, outR, sr, 659.25, 0.36, 0.15, 0.42, 0.15);
      this.mixBrassNote(outL, outR, sr, 783.99, 0.48, 0.18, 0.46, -0.05);

      // Grand climax chord (0.62s)
      this.mixBrassNote(outL, outR, sr, 261.63, 0.62, 1.4, 0.4, -0.4);
      this.mixBrassNote(outL, outR, sr, 392.0, 0.62, 1.38, 0.34, 0.4);
      this.mixBrassNote(outL, outR, sr, 523.25, 0.62, 1.35, 0.36, -0.2);
      this.mixBrassNote(outL, outR, sr, 659.25, 0.62, 1.35, 0.36, 0.2);
      this.mixBrassNote(outL, outR, sr, 783.99, 0.62, 1.38, 0.38, -0.1);
      this.mixBrassNote(outL, outR, sr, 1046.5, 0.62, 1.42, 0.44, 0.05);

      const chimes = [1046.5, 1318.51, 1567.98, 2093.0, 2637.02, 3135.96];
      for (let i = 0; i < chimes.length; i++) {
        this.mixBellChime(
          outL,
          outR,
          sr,
          chimes[i],
          0.63 + i * 0.05,
          0.95,
          0.26,
          -0.6 + i * 0.24
        );
      }
    }

    // Airy celebratory crash cymbal shimmer on the climax downbeat
    const crashStart = Math.floor((isBigStreak ? 0.62 : 0.44) * sr);
    const crashLen = Math.min(len - crashStart, Math.floor(1.0 * sr));
    let hpInL = 0, hpOutL = 0, hpInR = 0, hpOutR = 0;
    for (let i = 0; i < crashLen; i++) {
      const t = i / sr;
      const env = (1 - Math.exp(-t * 160)) * Math.exp(-t * 3.1) * 0.14;
      const wL = rng() * 2 - 1;
      const wR = rng() * 2 - 1;
      hpOutL = 0.85 * (hpOutL + wL - hpInL); hpInL = wL;
      hpOutR = 0.85 * (hpOutR + wR - hpInR); hpInR = wR;
      outL[crashStart + i] += hpOutL * env;
      outR[crashStart + i] += hpOutR * env;
    }

    bakeAlleyAmbienceStereo(outL, outR, sr, 0.62);
    normalizeStereo(outL, outR, 0.88);
    return buf;
  }

  /**
   * Bright, classy G-major brass & chime flourish for Spare.
   */
  private createSpareFanfareBuffer(ctx: AudioContext): AudioBuffer {
    const sr = 16000;
    const dur = 1.45;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(2, len, sr);
    const outL = buf.getChannelData(0);
    const outR = buf.getChannelData(1);

    this.mixBrassNote(outL, outR, sr, 392.0, 0.03, 0.16, 0.3, -0.2); // G4
    this.mixBrassNote(outL, outR, sr, 493.88, 0.15, 0.16, 0.32, 0.2); // B4
    this.mixBrassNote(outL, outR, sr, 587.33, 0.27, 0.85, 0.34, -0.1); // D5
    this.mixBrassNote(outL, outR, sr, 783.99, 0.27, 0.9, 0.36, 0.1); // G5

    this.mixBellChime(outL, outR, sr, 783.99, 0.28, 0.8, 0.24, -0.3);
    this.mixBellChime(outL, outR, sr, 1174.66, 0.35, 0.8, 0.22, 0.3);
    this.mixBellChime(outL, outR, sr, 1567.98, 0.42, 0.85, 0.2, 0.0);

    bakeAlleyAmbienceStereo(outL, outR, sr, 0.5);
    normalizeStereo(outL, outR, 0.82);
    return buf;
  }

  /**
   * Stops and disconnects all active one-shot SFX, roll sound, and voice sources.
   * Called on match start and return-to-title so zero stray audio nodes survive across matches.
   */
  public stopAllOneShots(): void {
    this.stopRollSound();
    this.stopActiveVoice();
    for (const src of this.activeSources) {
      src.onended = null;
      try {
        src.stop();
        src.disconnect();
      } catch {
        // Ignore
      }
    }
    this.activeSources.clear();
    this.activeVoices = 0;
    for (let i = 0; i < this.sfxGainFree.length; i++) {
      this.sfxGainFree[i] = true;
    }
  }

  /**
   * Evicts cached decoded voice AudioBuffers for characters not in the current match,
   * keeping shared strike/spare callouts and active participants' voices warm.
   */
  public retainCharacterVoices(activeIds: BowlerId[]): void {
    const keepPrefixes = activeIds.map((id) => `vo_${id}_`);
    for (const key of Array.from(this.voiceBufCache.keys())) {
      if (key === 'vo_strike' || key === 'vo_spare') continue;
      const keep = keepPrefixes.some((p) => key.startsWith(p));
      if (!keep) {
        this.voiceBufCache.delete(key);
      }
    }
  }

  /**
   * Ultra-lightweight one-shot acoustic buffer player using a fixed pool of reusable GainNodes.
   * Guards against suspended AudioContext so unplayed nodes never accumulate in the audio graph.
   */
  private playBuffer(
    buffer: AudioBuffer | null,
    options: {
      gain: number;
      rate?: number;
      delaySec?: number;
      priority?: boolean;
    }
  ): void {
    if (!buffer || !this.ctx || !this.masterGain || this.muted) return;
    if (this.ctx.state !== 'running') {
      this.ctx.resume().catch(() => {});
      return;
    }
    if (!options.priority && this.activeVoices >= MAX_CONCURRENT_VOICES) return;

    // Acquire a pooled GainNode slot (zero per-sound GainNode allocation)
    let slotIdx = -1;
    for (let i = 0; i < this.sfxGainFree.length; i++) {
      if (this.sfxGainFree[i]) {
        slotIdx = i;
        break;
      }
    }
    if (slotIdx === -1) return;

    const gainNode = this.sfxGainPool[slotIdx];
    this.sfxGainFree[slotIdx] = false;

    try {
      const ctx = this.ctx;
      const now = ctx.currentTime + (options.delaySec ?? 0);

      const src = ctx.createBufferSource();
      src.buffer = buffer;
      if (options.rate && options.rate !== 1) {
        src.playbackRate.setValueAtTime(options.rate, now);
      }

      gainNode.gain.cancelScheduledValues(now);
      gainNode.gain.setValueAtTime(options.gain, now);
      src.connect(gainNode);

      this.activeVoices++;
      this.activeSources.add(src);
      src.onended = () => {
        src.onended = null;
        this.activeSources.delete(src);
        this.activeVoices = Math.max(0, this.activeVoices - 1);
        this.sfxGainFree[slotIdx] = true;
        try {
          src.disconnect();
        } catch {
          // Ignore
        }
      };

      src.start(now);
    } catch {
      this.sfxGainFree[slotIdx] = true;
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.bgm) {
      this.bgm.volume = this.muted ? 0 : 0.25;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 1.0, this.ctx.currentTime, 0.015);
    }
    if (this.muted) {
      this.stopAllOneShots();
      if (this.voicePlayer) {
        this.voicePlayer.pause();
      }
    }
    return this.muted;
  }

  public setSlowMoDuck(active: boolean): void {
    if (!this.bgm || this.muted) return;
    // Duck volume only — mutating HTMLAudioElement.playbackRate triggers Chromium WSOLA rebuffering stalls
    this.bgm.volume = active ? 0.11 : 0.25;
  }

  private createUiClickBuffer(ctx: AudioContext): AudioBuffer {
    const sr = 22050;
    const len = Math.floor(sr * 0.04);
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const env = Math.exp(-t * 140) * (1 - Math.exp(-t * 2400));
      data[i] = (fastSin(2 * Math.PI * 1180 * t) * 0.65 + fastSin(2 * Math.PI * 2360 * t) * 0.35) * env;
    }
    return buf;
  }

  public playSfx(name: SfxName, volume = 0.72): void {
    if (!this.unlocked || this.muted || name === 'roll') return;
    if (name === 'ui_click' && this.uiClickBuf && this.ctx && this.masterGain) {
      this.playBuffer(this.uiClickBuf, { gain: Math.max(0, Math.min(1, volume)) * 0.55, priority: true });
      return;
    }
    if (name === 'slowmo' && this.ctx && this.masterGain) {
      if (!this.slowmoBuf) {
        this.slowmoBuf = this.createSlowMoBuffer(this.ctx);
      }
      this.playBuffer(this.slowmoBuf, { gain: Math.max(0, Math.min(1, volume)) * 0.65, priority: true });
      return;
    }
    let pool = this.sfxPool.get(name);
    if (!pool) {
      const a = new Audio(SFX_PATHS[name]);
      a.preload = 'auto';
      pool = [a];
      this.sfxPool.set(name, pool);
    }
    let audio = pool.find((a) => a.paused || a.ended);
    if (!audio) {
      if (pool.length < 3) {
        audio = new Audio(SFX_PATHS[name]);
        pool.push(audio);
      } else {
        audio = pool[0];
      }
    }
    audio.currentTime = 0;
    audio.volume = Math.max(0, Math.min(1, volume));
    audio.play().catch(() => {});
  }

  /**
   * Starts the wooden-lane bowling ball rolling rumble using persistent rollLowpass -> rollOutGain nodes.
   */
  public startRollSound(): void {
    if (!this.unlocked || this.muted) return;
    this.stopRollSound();
    if (!this.ctx || !this.rollLowpass || !this.rollOutGain) return;
    if (!this.laneRumbleBuf) {
      this.laneRumbleBuf = this.createLaneRumbleBuffer(this.ctx, 1.4);
    }
    if (this.ctx.state !== 'running') {
      this.ctx.resume().catch(() => {});
      return;
    }

    try {
      const ctx = this.ctx;
      const now = ctx.currentTime;

      const source = ctx.createBufferSource();
      source.buffer = this.laneRumbleBuf;
      source.loop = true;
      source.playbackRate.setValueAtTime(0.95, now);

      this.rollLowpass.frequency.cancelScheduledValues(now);
      this.rollLowpass.frequency.setValueAtTime(240, now);

      this.rollOutGain.gain.cancelScheduledValues(now);
      this.rollOutGain.gain.setValueAtTime(0.001, now);
      this.rollOutGain.gain.linearRampToValueAtTime(0.38, now + 0.08);

      source.connect(this.rollLowpass);
      source.onended = () => {
        source.onended = null;
        if (this.rollSource === source) {
          this.rollSource = null;
          this.rollActive = false;
        }
        try {
          source.disconnect();
        } catch {
          // Ignore
        }
      };

      source.start(now);
      this.rollSource = source;
      this.rollActive = true;
      this.lastRollUpdateMs = 0;
    } catch {
      this.rollSource = null;
      this.rollActive = false;
    }
  }

  public updateRollSound(speedMps: number, inGutter: boolean, inPit = false): void {
    if (!this.rollActive || !this.rollSource || !this.rollLowpass || !this.rollOutGain || !this.ctx || this.muted) return;

    if (inGutter || inPit || speedMps < 0.35) {
      this.stopRollSound();
      return;
    }

    // Throttle AudioParam scheduling to ~18Hz to avoid per-frame audio-thread lock churn
    const nowMs = performance.now();
    if (nowMs - this.lastRollUpdateMs < 55) return;
    this.lastRollUpdateMs = nowMs;

    const now = this.ctx.currentTime;
    const norm = Math.max(0, Math.min(1, speedMps / 10.5));
    this.rollOutGain.gain.setTargetAtTime(0.1 + norm * 0.34, now, 0.05);
    this.rollLowpass.frequency.setTargetAtTime(160 + norm * 220, now, 0.05);
    this.rollSource.playbackRate.setTargetAtTime(0.82 + norm * 0.34, now, 0.06);
  }

  public stopRollSound(): void {
    const src = this.rollSource;
    this.rollSource = null;
    this.rollActive = false;
    if (!src) return;

    src.onended = null;
    try {
      if (this.ctx && this.rollOutGain) {
        const now = this.ctx.currentTime;
        this.rollOutGain.gain.cancelScheduledValues(now);
        this.rollOutGain.gain.setValueAtTime(0, now);
      }
      src.stop();
      src.disconnect();
    } catch {
      // Ignore
    }
  }

  public playGutterDrop(): void {
    this.stopRollSound();
    if (!this.unlocked || this.muted) return;
    this.playBuffer(this.gutterDropBuf, {
      gain: 0.68,
      rate: 0.94 + Math.random() * 0.12,
      priority: true,
    });
  }

  public playBackstopThud(speedMps = 6.5): void {
    if (!this.unlocked || this.muted) return;
    const intensity = Math.max(0.35, Math.min(1.0, speedMps / 8.5));
    this.playBuffer(this.backstopThudBuf, {
      gain: 0.52 * intensity,
      rate: 0.92 + Math.random() * 0.14,
    });
  }

  /**
   * Crisp, exhilarating "カキーン！ガラガラガラーン！" pocket impact (1 single stereo BufferSource!).
   */
  public playPinImpact(speedMps = 8.5): void {
    if (!this.unlocked || this.muted) return;
    const intensity = Math.max(0.5, Math.min(1.0, speedMps / 9.0));

    this.playBuffer(this.pocketImpactBuf, {
      gain: 0.96 * intensity,
      rate: 0.97 + Math.random() * 0.08,
      priority: true,
    });
  }

  /**
   * Bright hard-maple "カキーン！" pin-to-pin collision crack.
   */
  public playPinClack(intensity = 0.65): void {
    if (!this.unlocked || this.muted || this.pinClackBufs.length === 0) return;

    const nowMs = performance.now();
    if (nowMs - this.lastClackMs < 42) return;
    this.lastClackMs = nowMs;

    const vol = Math.max(0.2, Math.min(0.95, intensity));
    const buf = this.pinClackBufs[Math.floor(Math.random() * this.pinClackBufs.length)];
    this.playBuffer(buf, {
      gain: 0.56 * vol,
      rate: 0.92 + Math.random() * 0.24,
    });
  }

  /**
   * Crisp tumbling "ガラガラ！カラン！" pin scatter across the hardwood deck.
   */
  public playPinFall(intensity = 0.55): void {
    if (!this.unlocked || this.muted || this.pinScatterBufs.length === 0) return;

    const nowMs = performance.now();
    if (nowMs - this.lastFallMs < 68) return;
    this.lastFallMs = nowMs;

    const vol = Math.max(0.22, Math.min(0.9, intensity));
    const buf = this.pinScatterBufs[Math.floor(Math.random() * this.pinScatterBufs.length)];
    this.playBuffer(buf, {
      gain: 0.58 * vol,
      rate: 0.92 + Math.random() * 0.2,
    });
  }

  /**
   * Grand Strike crowd buzz ("ザワつき") + roaring cheer + luxurious brass/chime fanfare!
   * Plays just 2 pre-baked stereo buffers (zero runtime oscillator/convolver overhead).
   */
  public playCelebrationAudio(kind: 'strike' | 'spare', streak = 1, isPlayer = true): void {
    if (!this.unlocked || this.muted || !this.ctx) return;

    const scale = isPlayer ? 1.0 : 0.78;
    const isBigStreak = kind === 'strike' && streak >= 2;

    if (kind === 'strike') {
      if (!this.strikeCrowdBuf) {
        this.strikeCrowdBuf = this.createStrikeCrowdBuzzBuffer(this.ctx, 2.3);
      }
      const fanfare = isBigStreak
        ? (this.turkeyFanfareBuf ?? (this.turkeyFanfareBuf = this.createStrikeFanfareBuffer(this.ctx, true)))
        : (this.strikeFanfareBuf ?? (this.strikeFanfareBuf = this.createStrikeFanfareBuffer(this.ctx, false)));
      this.playBuffer(this.strikeCrowdBuf, {
        gain: (isBigStreak ? 0.78 : 0.68) * scale,
        rate: isBigStreak ? 1.03 : 1.0,
        priority: true,
      });
      this.playBuffer(fanfare, {
        gain: (isBigStreak ? 0.64 : 0.56) * scale,
        delaySec: 0.05,
        priority: true,
      });
    } else {
      if (!this.spareCrowdBuf) {
        this.spareCrowdBuf = this.createSpareCrowdBuffer(this.ctx, 1.5);
      }
      if (!this.spareFanfareBuf) {
        this.spareFanfareBuf = this.createSpareFanfareBuffer(this.ctx);
      }
      this.playBuffer(this.spareCrowdBuf, {
        gain: 0.52 * scale,
        priority: true,
      });
      this.playBuffer(this.spareFanfareBuf, {
        gain: 0.44 * scale,
        delaySec: 0.04,
        priority: true,
      });
    }
  }

  private stopActiveVoice(): void {
    if (this.activeVoiceSource) {
      const src = this.activeVoiceSource;
      this.activeVoiceSource = null;
      src.onended = null;
      try {
        src.stop();
        src.disconnect();
      } catch {
        // Ignore
      }
    }
  }

  private playDecodedVoiceBuffer(buf: AudioBuffer, volume: number): void {
    if (!this.ctx || !this.voiceGain || this.muted) return;
    if (this.ctx.state !== 'running') {
      this.ctx.resume().catch(() => {});
      return;
    }
    this.stopActiveVoice();
    try {
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      this.voiceGain.gain.setValueAtTime(Math.max(0, Math.min(1, volume)), this.ctx.currentTime);
      src.connect(this.voiceGain);
      this.activeVoiceSource = src;
      src.onended = () => {
        src.onended = null;
        if (this.activeVoiceSource === src) {
          this.activeVoiceSource = null;
        }
        try {
          src.disconnect();
        } catch {
          // Ignore
        }
      };
      src.start();
    } catch {
      // Non-critical
    }
  }

  private playVoiceFallbackElement(path: string, volume: number): void {
    if (!this.voicePlayer) {
      this.voicePlayer = new Audio();
      this.voicePlayer.preload = 'none';
    }
    this.voicePlayer.pause();
    if (!this.voicePlayer.src.endsWith(path)) {
      this.voicePlayer.src = path;
    }
    this.voicePlayer.currentTime = 0;
    this.voicePlayer.volume = Math.max(0, Math.min(1, volume));
    this.voicePlayer.play().catch(() => {});
  }

  public playVoice(name: VoiceName, volume = 0.88): void {
    if (!this.unlocked || this.muted) return;
    const path = VOICE_PATHS[name];
    if (!path) return;

    // Prefer WebAudio cached AudioBuffer (bounded to 10 clips) to avoid HTMLAudioElement src teardown stalls
    if (this.ctx && this.voiceGain) {
      const cached = this.voiceBufCache.get(name);
      if (cached) {
        this.playDecodedVoiceBuffer(cached, volume);
        return;
      }
      if (!this.voiceFetchInFlight.has(name)) {
        this.voiceFetchInFlight.add(name);
        fetch(path)
          .then((res) => (res.ok ? res.arrayBuffer() : null))
          .then((arr) => (arr && this.ctx ? this.ctx.decodeAudioData(arr) : null))
          .then((decoded) => {
            if (!decoded) return;
            // Evict oldest entry when cache exceeds 10 clips
            if (this.voiceBufCache.size >= 10) {
              const oldest = this.voiceBufCache.keys().next().value;
              if (oldest) this.voiceBufCache.delete(oldest);
            }
            this.voiceBufCache.set(name, decoded);
            if (!this.muted) {
              this.playDecodedVoiceBuffer(decoded, volume);
            }
          })
          .catch(() => {
            if (!this.muted) {
              this.playVoiceFallbackElement(path, volume);
            }
          })
          .finally(() => {
            this.voiceFetchInFlight.delete(name);
          });
      }
      return;
    }

    this.playVoiceFallbackElement(path, volume);
  }

  public playCharacterVoice(bowlerId: BowlerId, kind: CharacterVoiceKind, volume = 0.88): void {
    const key = `vo_${bowlerId}_${kind}` as VoiceName;
    this.playVoice(key, volume);
  }
}
