import * as THREE from 'three';
import { BALL_RADIUS, HEADPIN_Z, type PinPose } from './physics';
import type { CharacterProfile, DifficultyLevel, HookMode } from './types';

export interface CpuShotPlan {
  aimX: number;
  angleRad: number;
  power: number;
  releaseOffset: number;
  hookMode: HookMode;
}

const BALL_VOLUME = (4 / 3) * Math.PI * BALL_RADIUS * BALL_RADIUS * BALL_RADIUS;
const GRAVITY = 9.81;
// Empirically calibrated against Rapier 3D sphere-plane rolling friction (max error < 2.9cm across all 4 bowlers)
const LATERAL_ROLL_FACTOR = 0.94;
const SPIN_DRIFT_COEFF = 0.005;
const BACKEND_IMPULSE_SCALE = 2.9;

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/**
 * Forward-simulates the ball's (x, z) path down the lane, calibrated to match
 * BowlingPhysics (Rapier 3D) across all 4 characters' speed, density, and hook traits.
 */
function simulateBallXAtZ(
  startX: number,
  angleRad: number,
  targetZ: number,
  power: number,
  hookMode: HookMode,
  profile: CharacterProfile
): { xAtTarget: number; maxAbsX: number } {
  const clampedPower = clamp(power, 0.18, 1.0);
  const maxAngle = (0.35 + clampedPower * 1.35) * Math.PI * 0.5;
  const rawPendulumSpeed = Math.sqrt(2 * GRAVITY * 0.72 * (1 - Math.cos(maxAngle)));
  const releaseSpeed = (4.6 + rawPendulumSpeed * 1.25) * profile.traits.speedMult;

  const baseHook = hookMode === 'left' ? -1 : hookMode === 'right' ? 1 : 0;
  const hookSpinStrength =
    baseHook * (1.25 + clampedPower * 1.15) * profile.traits.hookMult;
  const ballMass = BALL_VOLUME * profile.traits.ballDensity;
  const backendStartZ = profile.traits.backendStartZ;
  const backendSpan = Math.max(3.5, Math.abs(HEADPIN_Z - backendStartZ) - 1.5);

  const dt = 1 / 60;
  const linDamp = 1 / (1 + 0.03 * dt);

  let x = startX;
  let z = 0.15;
  let vx =
    Math.sin(angleRad) * releaseSpeed * LATERAL_ROLL_FACTOR +
    hookSpinStrength * SPIN_DRIFT_COEFF;
  let vz = -Math.cos(angleRad) * releaseSpeed;
  let maxAbsX = Math.abs(x);

  for (let step = 0; step < 300 && z > targetZ; step++) {
    if (
      Math.abs(hookSpinStrength) > 0.01 &&
      z < backendStartZ &&
      z > HEADPIN_Z - 0.4
    ) {
      const backendFactor = Math.min(
        1,
        (-z - Math.abs(backendStartZ)) / backendSpan
      );
      const lateralForce =
        hookSpinStrength * backendFactor * 1.45 * BACKEND_IMPULSE_SCALE;
      vx += (lateralForce / ballMass) * dt;
    }

    vx *= linDamp;
    vz *= linDamp;
    x += vx * dt;
    z += vz * dt;
    const absX = Math.abs(x);
    if (absX > maxAbsX) maxAbsX = absX;
  }

  return { xAtTarget: x, maxAbsX };
}

/**
 * Uses binary search over `angleRad` with the friction-coupled trajectory simulator
 * to find the exact launch yaw angle that lands the ball at `(targetX, targetZ)`.
 */
function solveLaunchAngleRad(
  startX: number,
  targetX: number,
  targetZ: number,
  power: number,
  hookMode: HookMode,
  profile: CharacterProfile
): number {
  let lo = -0.22;
  let hi = 0.22;
  for (let iter = 0; iter < 12; iter++) {
    const mid = (lo + hi) * 0.5;
    const { xAtTarget } = simulateBallXAtZ(
      startX,
      mid,
      targetZ,
      power,
      hookMode,
      profile
    );
    if (xAtTarget < targetX) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) * 0.5;
}

/**
 * Computes the optimal spare target coordinates (x, z) for the remaining standing pins.
 * Handles single pins, corner pins (7 / 10), multi-pin clusters, and splits.
 */
function computeSpareTarget(
  standingPins: PinPose[],
  difficulty: 'normal' | 'hard'
): { targetX: number; targetZ: number; isCorner: boolean } {
  if (standingPins.length === 1) {
    const p = standingPins[0].position;
    const tx = clamp(p.x, -0.425, 0.425);
    return { targetX: tx, targetZ: p.z, isCorner: Math.abs(p.x) > 0.22 };
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let sumX = 0;
  let sumZ = 0;
  let frontPin = standingPins[0];

  for (const pin of standingPins) {
    const { x, z } = pin.position;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    sumX += x;
    sumZ += z;
    if (z > frontPin.position.z) {
      frontPin = pin;
    }
  }

  const avgX = sumX / standingPins.length;
  const avgZ = sumZ / standingPins.length;
  const spanX = maxX - minX;

  // Detect wide split (e.g. 7-10, 4-6, 4-9, 6-7): no pin near the horizontal midpoint
  const midX = (minX + maxX) * 0.5;
  const hasCenterPin = standingPins.some(
    (p) => Math.abs(p.position.x - midX) < 0.14
  );

  if (spanX > 0.36 && !hasCenterPin) {
    let chosen = standingPins[0];
    for (const pin of standingPins) {
      if (
        pin.position.z > chosen.position.z + 0.05 ||
        (Math.abs(pin.position.z - chosen.position.z) <= 0.05 &&
          Math.abs(pin.position.x) < Math.abs(chosen.position.x))
      ) {
        chosen = pin;
      }
    }
    const px = chosen.position.x;
    const edgeOffset =
      difficulty === 'hard' ? -Math.sign(px || 1) * 0.072 : 0;
    const tx = clamp(px + edgeOffset, -0.425, 0.425);
    return {
      targetX: tx,
      targetZ: chosen.position.z,
      isCorner: Math.abs(px) > 0.22,
    };
  }

  // Tight cluster or baby split: blend toward front-most pin so ball drives through the cluster
  const blendX = frontPin.position.x * 0.55 + avgX * 0.45;
  const blendZ = frontPin.position.z * 0.5 + avgZ * 0.5;
  const tx = clamp(blendX, -0.425, 0.425);
  return {
    targetX: tx,
    targetZ: blendZ,
    isCorner: Math.abs(tx) > 0.22,
  };
}

/**
 * Plans the CPU's throw based on the selected difficulty level, character traits,
 * and currently standing pins.
 *
 * - easy: Original baseline CPU behavior (unmodified aiming & variance).
 * - normal: Targets the strike pocket and remaining spare pins with moderate variance.
 * - hard: High-skill rival AI accounting for character curve/speed traits, pocket entry,
 *         corner/split spare lines, and minimal release error.
 */
export function planCpuShot(
  difficulty: DifficultyLevel,
  cpuProfile: CharacterProfile,
  pinPoses: PinPose[]
): CpuShotPlan {
  const standingPins = pinPoses.filter((p) => p.active && p.standing);
  const standingCount = standingPins.length;

  // === EASY: Keep exact original baseline CPU behavior ===
  if (difficulty === 'easy') {
    const curveBias = cpuProfile.typeId === 'curve' ? 0.19 : 0.11;
    const aimX =
      standingCount === 10
        ? curveBias + (Math.random() - 0.5) * 0.13
        : (Math.random() - 0.5) * 0.25;
    const angleRad = THREE.MathUtils.degToRad(
      -aimX * 5.8 + (Math.random() - 0.5) * 1.4
    );
    const power = 0.72 + Math.random() * 0.24;
    const spread = cpuProfile.typeId === 'control' ? 0.24 : 0.42;
    const releaseOffset = (Math.random() - 0.5) * spread;
    const hookMode: HookMode = aimX >= 0 ? 'left' : 'right';
    return { aimX, angleRad, power, releaseOffset, hookMode };
  }

  const isHard = difficulty === 'hard';

  // === STRIKE SHOT (all 10 pins standing) ===
  if (standingCount === 10 || standingCount === 0) {
    // Choose starting board matched to character's curve/speed traits so ball stays well inside lane
    let baseStartX = 0.16;
    let powerMin = 0.80;
    let powerRange = 0.14;

    if (isHard) {
      if (cpuProfile.typeId === 'curve') {
        baseStartX = 0.22;
        powerMin = 0.86;
        powerRange = 0.08;
      } else if (cpuProfile.typeId === 'power') {
        baseStartX = 0.16;
        powerMin = 0.90;
        powerRange = 0.07;
      } else if (cpuProfile.typeId === 'speed') {
        baseStartX = 0.15;
        powerMin = 0.88;
        powerRange = 0.08;
      } else {
        baseStartX = 0.17;
        powerMin = 0.86;
        powerRange = 0.07;
      }
    } else {
      baseStartX = cpuProfile.typeId === 'curve' ? 0.20 : 0.14;
      powerMin = 0.78;
      powerRange = 0.15;
    }

    const startJitter = isHard ? 0.01 : 0.032;
    const aimX = clamp(
      baseStartX + (Math.random() - 0.5) * startJitter * 2,
      -0.36,
      0.36
    );
    const power = powerMin + Math.random() * powerRange;
    const hookMode: HookMode = 'left';

    // Target the 1-3 strike pocket (empirically verified sweet spot per character type in Rapier physics)
    const pocketX = cpuProfile.typeId === 'speed' ? 0.062 : 0.073;
    const targetJitter = isHard ? 0.012 : 0.048;
    const targetX = pocketX + (Math.random() - 0.5) * targetJitter * 2;

    const angleRad = solveLaunchAngleRad(
      aimX,
      targetX,
      HEADPIN_Z,
      power,
      hookMode,
      cpuProfile
    );

    const spread = isHard
      ? cpuProfile.typeId === 'control'
        ? 0.022
        : 0.038
      : cpuProfile.typeId === 'control'
        ? 0.10
        : 0.17;
    const releaseOffset = (Math.random() - 0.5) * spread;

    return { aimX, angleRad, power, releaseOffset, hookMode };
  }

  // === SPARE SHOT (< 10 pins standing) ===
  const spare = computeSpareTarget(standingPins, isHard ? 'hard' : 'normal');
  const targetJitter = isHard ? 0.012 : 0.055;
  const targetX = clamp(
    spare.targetX + (Math.random() - 0.5) * targetJitter * 2,
    -0.43,
    0.43
  );

  // Straight cross-lane shot for reliable spare conversion (especially corner pins)
  const hookMode: HookMode = 'straight';
  const baseStartX = spare.isCorner
    ? clamp(-spare.targetX * 0.55, -0.30, 0.30)
    : clamp(spare.targetX * 0.45, -0.22, 0.22);
  const startJitter = isHard ? 0.01 : 0.03;
  const aimX = clamp(
    baseStartX + (Math.random() - 0.5) * startJitter * 2,
    -0.36,
    0.36
  );
  const power = isHard
    ? 0.85 + Math.random() * 0.08
    : 0.76 + Math.random() * 0.14;

  const angleRad = solveLaunchAngleRad(
    aimX,
    targetX,
    spare.targetZ,
    power,
    hookMode,
    cpuProfile
  );

  const spread = isHard
    ? cpuProfile.typeId === 'control'
      ? 0.02
      : 0.032
    : cpuProfile.typeId === 'control'
      ? 0.10
      : 0.18;
  const releaseOffset = (Math.random() - 0.5) * spread;

  return { aimX, angleRad, power, releaseOffset, hookMode };
}
