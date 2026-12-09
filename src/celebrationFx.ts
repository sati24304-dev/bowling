export type CelebrationKind = 'strike' | 'spare';

interface FxParticle {
  active: boolean;
  isStar: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  aspect: number;
  rot: number;
  vRot: number;
  flip: number;
  vFlip: number;
  color: string;
  life: number;
  maxLife: number;
}

const MAX_PARTICLES = 76;

const STRIKE_PALETTE = ['#ffd166', '#ff9f1c', '#ff4d6d', '#ffffff', '#00e5ff', '#ffe699'];
const TURKEY_PALETTE = ['#ffd166', '#ff4d6d', '#c77dff', '#00e5ff', '#ffffff', '#ff9f1c'];
const SPARE_PALETTE = ['#00e5ff', '#72efdd', '#2ec4b6', '#ffffff', '#ffd166', '#90e0ef'];

/**
 * Lightweight, GPU-friendly 2D canvas full-screen celebration overlay.
 * Renders radial flash, sunburst rays, shockwave rings, confetti ribbons, and 4-point sparkles.
 * Zero per-frame cost when idle (only draws while a celebration is active).
 */
export class CelebrationFX {
  private ctx: CanvasRenderingContext2D;
  private width = 1280;
  private height = 720;
  private particles: FxParticle[] = [];

  private active = false;
  private elapsed = 0;
  private duration = 2.6;
  private kind: CelebrationKind = 'strike';
  private streak = 1;
  private lightMode = false;

  constructor(private canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) {
      throw new Error('Could not acquire 2D context for celebration fx canvas');
    }
    this.ctx = ctx;

    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        active: false,
        isStar: false,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        size: 8,
        aspect: 0.5,
        rot: 0,
        vRot: 0,
        flip: 0,
        vFlip: 0,
        color: '#ffd166',
        life: 0,
        maxLife: 1,
      });
    }

    this.canvas.style.display = 'none';
    this.handleResize();
  }

  public setLightMode(light: boolean): void {
    this.lightMode = light;
  }

  public handleResize(): void {
    const parent = this.canvas.parentElement;
    const vw = Math.max(1, parent ? parent.clientWidth : window.innerWidth);
    const vh = Math.max(1, parent ? parent.clientHeight : window.innerHeight);
    // Render celebration FX at half-res (capped at 960x540) to cut GPU compositor upload bandwidth by ~75%
    const maxW = this.lightMode ? 640 : 960;
    const maxH = this.lightMode ? 360 : 540;
    const scale = Math.min(0.65, maxW / vw, maxH / vh);
    const w = Math.max(240, Math.round(vw * scale));
    const h = Math.max(135, Math.round(vh * scale));
    this.width = w;
    this.height = h;
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
  }

  public isActive(): boolean {
    return this.active;
  }

  public clear(): void {
    this.active = false;
    this.elapsed = 0;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles[i].active = false;
    }
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.globalAlpha = 1;
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.canvas.style.display = 'none';
  }

  public trigger(kind: CelebrationKind, streak = 1, durationSec?: number): void {
    this.canvas.style.display = 'block';
    this.handleResize();
    this.kind = kind;
    this.streak = Math.max(1, streak);
    this.elapsed = 0;
    this.duration = durationSec ?? (kind === 'strike' ? (streak >= 2 ? 2.15 : 2.0) : 1.85);
    this.active = true;

    const palette =
      kind === 'spare'
        ? SPARE_PALETTE
        : streak >= 3
          ? TURKEY_PALETTE
          : STRIKE_PALETTE;

    const baseCount = kind === 'strike' ? (streak >= 2 ? 72 : 60) : 48;
    const count = Math.min(MAX_PARTICLES, this.lightMode ? Math.round(baseCount * 0.55) : baseCount);

    const cx = this.width * 0.5;
    const cy = this.height * 0.42;
    const minDim = Math.min(this.width, this.height);

    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (i >= count) {
        p.active = false;
        continue;
      }

      p.active = true;
      p.life = 0;
      p.color = palette[i % palette.length];

      // 30% center sparkle burst, 45% center confetti explosion, 25% top shower
      const bucket = i / count;
      if (bucket < 0.3) {
        p.isStar = true;
        const angle = Math.random() * Math.PI * 2;
        const speed = minDim * (0.28 + Math.random() * 0.62);
        p.x = cx + (Math.random() - 0.5) * (minDim * 0.08);
        p.y = cy + (Math.random() - 0.5) * (minDim * 0.06);
        p.vx = Math.cos(angle) * speed;
        p.vy = Math.sin(angle) * speed - minDim * 0.08;
        p.size = minDim * (0.014 + Math.random() * 0.02);
        p.aspect = 1;
        p.rot = Math.random() * Math.PI;
        p.vRot = (Math.random() - 0.5) * 6;
        p.flip = 0;
        p.vFlip = 0;
        p.maxLife = Math.min(this.duration - 0.15, 0.75 + Math.random() * 0.75);
      } else if (bucket < 0.75) {
        p.isStar = false;
        const angle = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.45;
        const speed = minDim * (0.35 + Math.random() * 0.75);
        p.x = cx + (Math.random() - 0.5) * (this.width * 0.16);
        p.y = cy + (Math.random() - 0.5) * (minDim * 0.07);
        p.vx = Math.cos(angle) * speed;
        p.vy = Math.sin(angle) * speed - minDim * 0.18;
        p.size = minDim * (0.017 + Math.random() * 0.017);
        p.aspect = 0.42 + Math.random() * 0.35;
        p.rot = Math.random() * Math.PI * 2;
        p.vRot = (Math.random() - 0.5) * 9;
        p.flip = Math.random() * Math.PI * 2;
        p.vFlip = 6 + Math.random() * 8;
        p.maxLife = Math.min(this.duration, 1.15 + Math.random() * 0.85);
      } else {
        p.isStar = false;
        p.x = Math.random() * this.width;
        p.y = -8 - Math.random() * (minDim * 0.12);
        p.vx = (Math.random() - 0.5) * (minDim * 0.28);
        p.vy = minDim * (0.18 + Math.random() * 0.28);
        p.size = minDim * (0.015 + Math.random() * 0.015);
        p.aspect = 0.45 + Math.random() * 0.3;
        p.rot = Math.random() * Math.PI * 2;
        p.vRot = (Math.random() - 0.5) * 7;
        p.flip = Math.random() * Math.PI * 2;
        p.vFlip = 5 + Math.random() * 7;
        p.maxLife = Math.min(this.duration, 1.25 + Math.random() * 0.8);
      }
    }
  }

  public update(dt: number): void {
    if (!this.active) return;

    this.elapsed += dt;
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.42;
    const maxR = Math.hypot(w, h) * 0.62;
    const isStrike = this.kind === 'strike';

    // 1. Vibrant radial flash (quick peak, smooth fade over first 0.55s)
    if (this.elapsed < 0.55) {
      const t = this.elapsed / 0.55;
      const flashAlpha =
        t < 0.14
          ? (t / 0.14) * (isStrike ? 0.52 : 0.38)
          : (1 - (t - 0.14) / 0.86) * (isStrike ? 0.52 : 0.38);
      if (flashAlpha > 0.005) {
        const grad = ctx.createRadialGradient(cx, cy, maxR * 0.05, cx, cy, maxR);
        if (isStrike) {
          grad.addColorStop(0, `rgba(255, 250, 210, ${(flashAlpha * 1.15).toFixed(3)})`);
          grad.addColorStop(0.42, `rgba(255, 196, 46, ${(flashAlpha * 0.72).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 77, 109, 0)');
        } else {
          grad.addColorStop(0, `rgba(225, 255, 255, ${(flashAlpha * 1.1).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(0, 229, 255, ${(flashAlpha * 0.65).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(46, 196, 182, 0)');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }
    }

    // 2. Rotating sunburst energy rays (first 1.6s)
    if (this.elapsed < 1.65) {
      const rayProgress = this.elapsed / 1.65;
      const fadeIn = Math.min(1, this.elapsed / 0.12);
      const fadeOut = 1 - Math.max(0, (rayProgress - 0.45) / 0.55);
      const rayAlpha = fadeIn * fadeOut * (isStrike ? 0.24 : 0.18);
      if (rayAlpha > 0.005) {
        const rayCount = isStrike ? (this.streak >= 2 ? 16 : 12) : 10;
        const rotOffset = this.elapsed * (isStrike ? 0.48 : 0.36);
        const cosR = Math.cos(rotOffset);
        const sinR = Math.sin(rotOffset);
        ctx.setTransform(cosR, sinR, -sinR, cosR, cx, cy);
        ctx.fillStyle = isStrike
          ? `rgba(255, 218, 102, ${rayAlpha.toFixed(3)})`
          : `rgba(114, 239, 221, ${rayAlpha.toFixed(3)})`;
        const step = (Math.PI * 2) / rayCount;
        const halfSpread = step * 0.22;
        ctx.beginPath();
        for (let r = 0; r < rayCount; r++) {
          const a = r * step;
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a - halfSpread) * maxR, Math.sin(a - halfSpread) * maxR);
          ctx.lineTo(Math.cos(a + halfSpread) * maxR, Math.sin(a + halfSpread) * maxR);
          ctx.closePath();
        }
        ctx.fill();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      }
    }

    // 3. Expanding shockwave rings (2 staggered rings)
    const ringCount = isStrike ? 2 : 1;
    for (let rIdx = 0; rIdx < ringCount; rIdx++) {
      const rt = this.elapsed - (rIdx === 0 ? 0 : 0.14);
      if (rt > 0 && rt < 0.72) {
        const p = rt / 0.72;
        const ease = 1 - (1 - p) * (1 - p);
        const radius = 14 + ease * Math.min(w, h) * (rIdx === 0 ? 0.58 : 0.44);
        const alpha = (1 - p) * (rIdx === 0 ? 0.75 : 0.52);
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.lineWidth = Math.max(1.2, (1 - p) * (isStrike ? 6 : 4.5));
        ctx.strokeStyle = isStrike
          ? rIdx === 0
            ? `rgba(255, 224, 102, ${alpha.toFixed(3)})`
            : `rgba(255, 107, 138, ${alpha.toFixed(3)})`
          : `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
        ctx.stroke();
      }
    }

    // 4. Confetti ribbons & 4-point sparkles (zero ctx.save/restore per particle)
    const gravity = h * 0.62;
    const starDrag = Math.exp(-2.4 * dt);
    const confettiDrag = Math.exp(-1.15 * dt);
    let aliveCount = 0;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p.active) continue;

      p.life += dt;
      if (p.life >= p.maxLife || p.y > h + 28) {
        p.active = false;
        continue;
      }
      aliveCount++;

      const drag = p.isStar ? starDrag : confettiDrag;
      p.vx *= drag;
      p.vy = p.vy * drag + (p.isStar ? gravity * 0.25 : gravity) * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vRot * dt;
      p.flip += p.vFlip * dt;

      const lifeNorm = p.life / p.maxLife;
      const alpha = lifeNorm > 0.72 ? (1 - lifeNorm) / 0.28 : 1;

      const c = Math.cos(p.rot);
      const s = Math.sin(p.rot);
      ctx.setTransform(c, s, -s, c, p.x, p.y);
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.fillStyle = p.color;

      if (p.isStar) {
        const sz = p.size * (0.65 + 0.35 * Math.sin(p.life * 16));
        const inner = sz * 0.26;
        ctx.beginPath();
        ctx.moveTo(0, -sz);
        ctx.lineTo(inner, -inner);
        ctx.lineTo(sz, 0);
        ctx.lineTo(inner, inner);
        ctx.lineTo(0, sz);
        ctx.lineTo(-inner, inner);
        ctx.lineTo(-sz, 0);
        ctx.lineTo(-inner, -inner);
        ctx.closePath();
        ctx.fill();
      } else {
        const wRect = p.size;
        const hRect = p.size * p.aspect * (0.22 + 0.78 * Math.abs(Math.cos(p.flip)));
        ctx.fillRect(-wRect * 0.5, -hRect * 0.5, wRect, hRect);
      }
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;

    if (this.elapsed >= this.duration && aliveCount === 0) {
      this.active = false;
      ctx.clearRect(0, 0, w, h);
      this.canvas.style.display = 'none';
    }
  }
}
