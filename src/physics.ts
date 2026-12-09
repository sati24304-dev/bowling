import RAPIER from '@dimforge/rapier3d-compat';
import * as THREE from 'three';
import type { HookMode } from './types';

// Official USBC bowling lane dimensions (meters)
export const LANE_WIDTH = 1.06;
export const LANE_HALF_WIDTH = LANE_WIDTH / 2; // 0.53m
export const GUTTER_WIDTH = 0.24;
export const LANE_START_Z = 0.0; // Foul line
export const HEADPIN_Z = -18.29; // 60 ft from foul line
export const PIN_DECK_END_Z = -19.65;
export const PIN_SPACING = 0.3048; // 12 inches
export const BALL_RADIUS = 0.109; // ~4.29 in
export const PIN_HEIGHT = 0.381;

export interface PinPose {
  index: number;
  standing: boolean;
  active: boolean;
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
}

export interface ThrowParams {
  startX: number; // -0.44 .. +0.44
  angleRad: number; // aim yaw in radians (positive = right, negative = left)
  power: number; // 0..1 (pendulum amplitude)
  releaseOffset: number; // -1..+1 (0 = dead-center golden timing)
  hookMode: HookMode;
  ballDensity?: number;
  speedMult?: number;
  hookMult?: number;
  releaseErrMult?: number;
  backendStartZ?: number;
  pinImpactBoost?: number;
}

export interface PhysicsStepEvents {
  enteredGutter: boolean;
  hitPins: boolean;
  hitBackstop: boolean;
  pinImpactSpeed: number;
  enteredPocketWindow: boolean;
  ballSpeedMps: number;
  ballInGutter: boolean;
  ballInPit: boolean;
  pinClacks: number[];
  pinsFallen: number;
  ballPos: THREE.Vector3;
  ballQuat: THREE.Quaternion;
}

interface PinBodyEntry {
  index: number;
  body: RAPIER.RigidBody;
  active: boolean;
  initialX: number;
  initialZ: number;
  prevVx: number;
  prevVy: number;
  prevVz: number;
  wasStanding: boolean;
}

/**
 * Generates official 10-pin equilateral triangle positions (1-indexed pin numbers 1..10).
 */
export function getOfficialPinPositions(): Array<{ x: number; z: number }> {
  const rowDz = PIN_SPACING * Math.sin(Math.PI / 3); // ~0.264m
  const positions: Array<{ x: number; z: number }> = [];
  for (let row = 0; row < 4; row++) {
    const z = HEADPIN_Z - row * rowDz;
    const count = row + 1;
    for (let col = 0; col < count; col++) {
      const x = (col - row / 2) * PIN_SPACING;
      positions.push({ x, z });
    }
  }
  return positions;
}

export class BowlingPhysics {
  private world!: RAPIER.World;
  private ballBody!: RAPIER.RigidBody;
  private ballCollider!: RAPIER.Collider;
  private pins: PinBodyEntry[] = [];
  private pinCoords = getOfficialPinPositions();

  private ballReleased = false;
  private ballInGutter = false;
  private ballEnteredPit = false;
  private gutterNotified = false;
  private pinHitNotified = false;
  private pocketNotified = false;
  private backstopNotified = false;
  private hookSpinStrength = 0; // signed lateral hook force on dry backend
  private activeBackendStartZ = -9.5;
  private activePinImpactBoost = 1.0;
  private ballPosCache = new THREE.Vector3();
  private ballQuatCache = new THREE.Quaternion();
  private pinPosesCache: PinPose[] = [];
  private currentDt = 1 / 60;
  private currentBallDensity = 1250;
  private standingCountCache = 10;
  private activeCountCache = 10;
  private pinsSettledCache = true;
  private initialized = false;
  private scratchVec = { x: 0, y: 0, z: 0 };
  private scratchQuat = { x: 0, y: 0, z: 0, w: 1 };

  public isReady(): boolean {
    return this.initialized;
  }

  public async init(): Promise<void> {
    if (this.initialized) return;
    await RAPIER.init();
    this.world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
    this.currentDt = 1 / 60;
    this.world.integrationParameters.dt = this.currentDt;
    this.buildStaticLane();
    this.createBallBody();
    this.createPins();
    // Warm up Rapier WASM solver once at boot so WASM JIT compilation never stalls the first throw
    this.ballBody.setBodyType(RAPIER.RigidBodyType.Dynamic, true);
    this.scratchVec.x = 0;
    this.scratchVec.y = 0;
    this.scratchVec.z = -6;
    this.ballBody.setLinvel(this.scratchVec, true);
    this.world.step();
    this.placeBallAtReady(0, 1.65);
    this.resetAllPins();
    this.initialized = true;
  }

  private buildStaticLane(): void {
    // Main wooden lane surface: z from +4.5 (approach) to -19.65 (end of pin deck)
    const laneLen = 24.15;
    const laneCenterZ = (4.5 + PIN_DECK_END_Z) / 2;
    const laneBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.fixed().setTranslation(0, -0.1, laneCenterZ)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(LANE_HALF_WIDTH, 0.1, laneLen / 2)
        .setFriction(0.11)
        .setRestitution(0.15),
      laneBody
    );

    // Left and Right recessed gutters (no bumpers! Pure official rules)
    for (const sign of [-1, 1]) {
      const gx = sign * (LANE_HALF_WIDTH + GUTTER_WIDTH * 0.5);
      // Gutter floor (lower than lane surface so ball genuinely drops in)
      const gFloor = this.world.createRigidBody(
        RAPIER.RigidBodyDesc.fixed().setTranslation(gx, -0.175, -9.8)
      );
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(GUTTER_WIDTH * 0.52, 0.08, 10.6)
          .setFriction(0.14)
          .setRestitution(0.1),
        gFloor
      );

      // Outer gutter wall (lane divider wall so ball stays inside gutter channel)
      const outerX = sign * (LANE_HALF_WIDTH + GUTTER_WIDTH + 0.04);
      const wall = this.world.createRigidBody(
        RAPIER.RigidBodyDesc.fixed().setTranslation(outerX, 0.18, -9.8)
      );
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.05, 0.42, 11.2)
          .setFriction(0.2)
          .setRestitution(0.25),
        wall
      );
    }

    // Pit floor & rear cushion backstop behind pin deck
    const pitFloor = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.fixed().setTranslation(0, -0.55, -20.6)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(1.1, 0.1, 1.3).setFriction(0.6).setRestitution(0.1),
      pitFloor
    );

    const backstop = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.fixed().setTranslation(0, 0.25, -21.4)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(1.2, 0.9, 0.15).setFriction(0.5).setRestitution(0.2),
      backstop
    );

    // Side kickbacks next to pin deck (realistic pin bounce off side walls!)
    for (const sign of [-1, 1]) {
      const kickX = sign * (LANE_HALF_WIDTH + GUTTER_WIDTH + 0.02);
      const kb = this.world.createRigidBody(
        RAPIER.RigidBodyDesc.fixed().setTranslation(kickX, 0.25, -19.2)
      );
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.05, 0.5, 2.2)
          .setFriction(0.25)
          .setRestitution(0.45),
        kb
      );
    }
  }

  private createBallBody(): void {
    const desc = RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(0, BALL_RADIUS + 0.005, 1.4)
      .setLinearDamping(0.03)
      .setAngularDamping(0.08);
    this.ballBody = this.world.createRigidBody(desc);
    this.ballCollider = this.world.createCollider(
      RAPIER.ColliderDesc.ball(BALL_RADIUS)
        .setDensity(1250) // ~6.8 kg for 15 lb ball
        .setFriction(0.14)
        .setRestitution(0.22),
      this.ballBody
    );
    this.ballBody.setBodyType(RAPIER.RigidBodyType.KinematicPositionBased, true);
  }

  private createPins(): void {
    this.pins = [];
    for (let i = 0; i < this.pinCoords.length; i++) {
      const { x, z } = this.pinCoords[i];
      const body = this.world.createRigidBody(
        RAPIER.RigidBodyDesc.dynamic()
          .setTranslation(x, 0.002, z)
          .setLinearDamping(0.08)
          .setAngularDamping(0.16)
      );
      // Compound collider: wide stable lower belly + upper neck/head
      // Base cylinder keeps pins standing cleanly on the deck
      this.world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.075, 0.054)
          .setTranslation(0, 0.075, 0)
          .setMass(1.15)
          .setFriction(0.32)
          .setRestitution(0.42),
        body
      );
      // Upper body/head cylinder
      this.world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.11, 0.034)
          .setTranslation(0, 0.26, 0)
          .setMass(0.38)
          .setFriction(0.28)
          .setRestitution(0.45),
        body
      );

      this.pins.push({
        index: i,
        body,
        active: true,
        initialX: x,
        initialZ: z,
        prevVx: 0,
        prevVy: 0,
        prevVz: 0,
        wasStanding: true,
      });
      this.pinPosesCache.push({
        index: i,
        standing: true,
        active: true,
        position: new THREE.Vector3(x, 0.002, z),
        quaternion: new THREE.Quaternion(),
      });
    }
  }

  public resetAllPins(): void {
    this.standingCountCache = this.pins.length;
    this.activeCountCache = this.pins.length;
    this.pinsSettledCache = true;
    const zVec = this.scratchVec;
    const idQ = this.scratchQuat;
    idQ.x = 0; idQ.y = 0; idQ.z = 0; idQ.w = 1;

    for (let i = 0; i < this.pins.length; i++) {
      const p = this.pins[i];
      p.active = true;
      p.prevVx = 0;
      p.prevVy = 0;
      p.prevVz = 0;
      p.wasStanding = true;
      p.body.setEnabled(true);
      zVec.x = p.initialX; zVec.y = 0.002; zVec.z = p.initialZ;
      p.body.setTranslation(zVec, true);
      p.body.setRotation(idQ, true);
      zVec.x = 0; zVec.y = 0; zVec.z = 0;
      p.body.setLinvel(zVec, true);
      p.body.setAngvel(zVec, true);
      p.body.sleep();

      const out = this.pinPosesCache[i];
      out.active = true;
      out.standing = true;
      out.position.set(p.initialX, 0.002, p.initialZ);
      out.quaternion.set(0, 0, 0, 1);
    }
  }

  public clearFallenPinsOnly(): void {
    let activeCount = 0;
    let standingCount = 0;
    const zVec = this.scratchVec;
    const idQ = this.scratchQuat;
    idQ.x = 0; idQ.y = 0; idQ.z = 0; idQ.w = 1;

    for (let i = 0; i < this.pins.length; i++) {
      const p = this.pins[i];
      const out = this.pinPosesCache[i];
      if (!p.active) {
        out.active = false;
        out.standing = false;
        continue;
      }
      p.prevVx = 0;
      p.prevVy = 0;
      p.prevVz = 0;
      if (!this.isPinStanding(p)) {
        p.active = false;
        p.wasStanding = false;
        p.body.setEnabled(false);
        zVec.x = p.initialX; zVec.y = -5; zVec.z = p.initialZ;
        p.body.setTranslation(zVec, false);
        out.active = false;
        out.standing = false;
      } else {
        activeCount++;
        standingCount++;
        p.wasStanding = true;
        // Re-settle standing pins neatly on their spots
        zVec.x = p.initialX; zVec.y = 0.002; zVec.z = p.initialZ;
        p.body.setTranslation(zVec, true);
        p.body.setRotation(idQ, true);
        zVec.x = 0; zVec.y = 0; zVec.z = 0;
        p.body.setLinvel(zVec, true);
        p.body.setAngvel(zVec, true);
        p.body.sleep();

        out.active = true;
        out.standing = true;
        out.position.set(p.initialX, 0.002, p.initialZ);
        out.quaternion.set(0, 0, 0, 1);
      }
    }
    this.activeCountCache = activeCount;
    this.standingCountCache = standingCount;
    this.pinsSettledCache = true;
  }

  public placeBallAtReady(x: number, z = 1.65): void {
    this.ballReleased = false;
    this.ballInGutter = false;
    this.ballEnteredPit = false;
    this.gutterNotified = false;
    this.pinHitNotified = false;
    this.pocketNotified = false;
    this.backstopNotified = false;
    this.pinsWokenForRoll = false;
    this.hookSpinStrength = 0;

    const v = this.scratchVec;
    const idQ = this.scratchQuat;
    idQ.x = 0; idQ.y = 0; idQ.z = 0; idQ.w = 1;

    this.ballBody.setBodyType(RAPIER.RigidBodyType.KinematicPositionBased, true);
    v.x = x; v.y = BALL_RADIUS + 0.004; v.z = z;
    this.ballBody.setTranslation(v, true);
    this.ballBody.setRotation(idQ, true);
    v.x = 0; v.y = 0; v.z = 0;
    this.ballBody.setLinvel(v, true);
    this.ballBody.setAngvel(v, true);

    this.ballPosCache.set(x, BALL_RADIUS + 0.004, z);
    this.ballQuatCache.set(0, 0, 0, 1);
  }

  /**
   * Computes realistic pendulum release momentum:
   *   v_pendulum = sqrt(2 * g * L * (1 - cos(theta_max)))
   * scaled cleanly to realistic bowling release speeds (5.2 - 10.6 m/s ≈ 19 - 38 km/h).
   */
  public launchBall(params: ThrowParams): number {
    this.ballReleased = true;
    this.ballInGutter = false;
    this.ballEnteredPit = false;
    this.gutterNotified = false;
    this.pinHitNotified = false;
    this.pocketNotified = false;
    this.backstopNotified = false;
    this.pinsWokenForRoll = false;
    this.pinsSettledCache = false;

    const g = 9.81;
    const armLen = 0.72;
    const clampedPower = Math.max(0.18, Math.min(1.0, params.power));
    const maxAngle = (0.35 + clampedPower * 1.35) * Math.PI * 0.5; // up to ~153 deg backswing
    const rawPendulumSpeed = Math.sqrt(2 * g * armLen * (1 - Math.cos(maxAngle)));
    // Apply character speed trait multiplier
    const speedMult = params.speedMult ?? 1.0;
    const releaseSpeed = (4.6 + rawPendulumSpeed * 1.25) * speedMult;

    // Apply character ball density only when it actually changes (avoids redundant Rapier mass recomputation)
    if (
      this.ballCollider &&
      typeof params.ballDensity === 'number' &&
      params.ballDensity !== this.currentBallDensity
    ) {
      this.currentBallDensity = params.ballDensity;
      this.ballCollider.setDensity(params.ballDensity);
    }
    this.activeBackendStartZ = params.backendStartZ ?? -9.5;
    this.activePinImpactBoost = params.pinImpactBoost ?? 1.0;

    // Release timing error scaled by character control trait
    const releaseErrMult = params.releaseErrMult ?? 1.0;
    const timingAngleErr = params.releaseOffset * 0.055 * releaseErrMult;
    const finalAngle = params.angleRad + timingAngleErr;

    const vx = Math.sin(finalAngle) * releaseSpeed;
    const vz = -Math.cos(finalAngle) * releaseSpeed;

    // Hook spin strength scaled by character curve trait
    const baseHook = params.hookMode === 'left' ? -1 : params.hookMode === 'right' ? 1 : 0;
    const hookMult = params.hookMult ?? 1.0;
    this.hookSpinStrength = baseHook * (1.25 + clampedPower * 1.15) * hookMult;

    const v = this.scratchVec;
    this.ballBody.setBodyType(RAPIER.RigidBodyType.Dynamic, true);
    v.x = params.startX; v.y = BALL_RADIUS + 0.006; v.z = 0.15;
    this.ballBody.setTranslation(v, true);
    v.x = vx; v.y = -0.05; v.z = vz;
    this.ballBody.setLinvel(v, true);
    // Forward rolling angular velocity + side-axis hook spin
    v.x = vz / BALL_RADIUS;
    v.y = -this.hookSpinStrength * 4.5;
    v.z = -this.hookSpinStrength * 6.0;
    this.ballBody.setAngvel(v, true);

    this.ballPosCache.set(params.startX, BALL_RADIUS + 0.006, 0.15);

    // Keep pins asleep while ball rolls down the 18m lane; Rapier wakes them automatically on contact
    // (we also wake them right before the pin deck in stepFixed for reliable impact transfer).
    return releaseSpeed;
  }

  private pinsWokenForRoll = false;
  private pinClacksCache: number[] = [];
  private stepEventsCache: PhysicsStepEvents = {
    enteredGutter: false,
    hitPins: false,
    hitBackstop: false,
    pinImpactSpeed: 0,
    enteredPocketWindow: false,
    ballSpeedMps: 0,
    ballInGutter: false,
    ballInPit: false,
    pinClacks: [],
    pinsFallen: 0,
    ballPos: new THREE.Vector3(),
    ballQuat: new THREE.Quaternion(),
  };

  public isNearPinDeck(): boolean {
    return this.pinsWokenForRoll || this.pinHitNotified;
  }

  public isBallInGutter(): boolean {
    return this.ballInGutter;
  }

  /** Fast allocation-free upright check: y-component of (0,1,0) rotated by quaternion q is 1 - 2*(qx^2 + qz^2). */
  private static isPoseStanding(
    tx: number,
    ty: number,
    tz: number,
    qx: number,
    qz: number
  ): boolean {
    if (ty < -0.12 || tz < PIN_DECK_END_Z - 0.35 || Math.abs(tx) > LANE_HALF_WIDTH + 0.1) {
      return false;
    }
    const upY = 1 - 2 * (qx * qx + qz * qz);
    return upY > 0.72;
  }

  public stepFixed(dt = 1 / 60): PhysicsStepEvents {
    let enteredGutter = false;
    let hitPins = false;
    let hitBackstop = false;
    let pinImpactSpeed = 0;
    let enteredPocketWindow = false;
    const pinClacks = this.pinClacksCache;
    pinClacks.length = 0;
    let pinsFallen = 0;
    let nearPinDeck = this.pinHitNotified;

    if (this.ballReleased) {
      const pos = this.ballBody.translation();
      const vel = this.ballBody.linvel();

      // Once the ball passes the back of the pin deck into the pit, it cannot retroactively trigger gutter
      if (!this.ballEnteredPit && pos.z <= PIN_DECK_END_Z) {
        this.ballEnteredPit = true;
      }

      // Check gutter drop (strictly outside wooden lane boards, before reaching the pit or hitting pins)
      if (
        !this.ballInGutter &&
        !this.ballEnteredPit &&
        !this.pinHitNotified &&
        Math.abs(pos.x) > LANE_HALF_WIDTH + 0.015 &&
        pos.z < -0.2 &&
        pos.z > PIN_DECK_END_Z
      ) {
        this.ballInGutter = true;
        if (!this.gutterNotified) {
          this.gutterNotified = true;
          enteredGutter = true;
        }
      }

      // Apply realistic dry-backend hook curve when on lane past the oil pattern
      if (
        !this.ballInGutter &&
        Math.abs(this.hookSpinStrength) > 0.01 &&
        pos.z < this.activeBackendStartZ &&
        pos.z > HEADPIN_Z - 0.4
      ) {
        const backendSpan = Math.max(3.5, Math.abs(HEADPIN_Z - this.activeBackendStartZ) - 1.5);
        const backendFactor = Math.min(1, (-pos.z - Math.abs(this.activeBackendStartZ)) / backendSpan);
        const lateralForce = this.hookSpinStrength * backendFactor * 1.45;
        this.scratchVec.x = lateralForce * dt;
        this.scratchVec.y = 0;
        this.scratchVec.z = 0;
        this.ballBody.applyImpulse(this.scratchVec, true);
      }

      // Wake sleeping pins only when the ball enters the final 1.8m approach to the pin deck
      if (!this.pinsWokenForRoll && pos.z <= HEADPIN_Z + 1.8) {
        this.pinsWokenForRoll = true;
        for (let i = 0; i < this.pins.length; i++) {
          const p = this.pins[i];
          if (p.active) p.body.wakeUp();
        }
      }
      if (this.pinsWokenForRoll || pos.z <= HEADPIN_Z + 1.2) {
        nearPinDeck = true;
      }

      // Detect pocket slow-mo window: right before hitting the headpin / 1-3 or 1-2 pocket!
      if (
        !this.pocketNotified &&
        !this.ballInGutter &&
        pos.z <= HEADPIN_Z + 2.2 &&
        pos.z >= HEADPIN_Z - 0.25 &&
        Math.abs(pos.x) < 0.40 &&
        this.standingCountCache >= 3
      ) {
        this.pocketNotified = true;
        enteredPocketWindow = true;
      }

      // Detect first pin impact
      if (!this.pinHitNotified && !this.ballInGutter && pos.z <= HEADPIN_Z + 0.25) {
        for (let i = 0; i < this.pins.length; i++) {
          const p = this.pins[i];
          if (!p.active) continue;
          const pv = p.body.linvel();
          const pSpeedSq = pv.x * pv.x + pv.y * pv.y + pv.z * pv.z;
          if (pSpeedSq > 0.2025) {
            this.pinHitNotified = true;
            hitPins = true;
            pinImpactSpeed = Math.hypot(vel.x, vel.y, vel.z);
            // Apply character pin-carry power bonus (e.g., Power-type Kenji's explosive pin action)
            if (this.activePinImpactBoost > 1.02) {
              const boost = this.activePinImpactBoost - 1.0;
              this.scratchVec.x = vel.x * boost * 0.55;
              this.scratchVec.y = 0;
              this.scratchVec.z = vel.z * boost * 0.65;
              this.ballBody.applyImpulse(this.scratchVec, true);
            }
            break;
          }
        }
      }

      // Detect rear backstop cushion impact in the pit
      if (!this.backstopNotified && pos.z <= PIN_DECK_END_Z - 1.15) {
        this.backstopNotified = true;
        hitBackstop = true;
      }

      // Keep ball from bouncing backwards out of the pit or falling out of world bounds
      if (pos.z < PIN_DECK_END_Z - 0.5 && vel.z > 0.2) {
        this.scratchVec.x = vel.x * 0.4;
        this.scratchVec.y = vel.y;
        this.scratchVec.z = 0;
        this.ballBody.setLinvel(this.scratchVec, true);
      } else if (pos.y < -1.5 || pos.z < -24) {
        this.scratchVec.x = 0;
        this.scratchVec.y = 0;
        this.scratchVec.z = 0;
        this.ballBody.setLinvel(this.scratchVec, false);
        this.ballBody.setAngvel(this.scratchVec, false);
        this.ballBody.sleep();
      }
    }

    // Avoid accessing world.integrationParameters WASM wrapper on every step when dt is unchanged
    if (Math.abs(dt - this.currentDt) > 1e-6) {
      this.currentDt = dt;
      this.world.integrationParameters.dt = dt;
    }
    this.world.step();

    // Scan pins ONCE per physics step when near the pin deck, populating poses, standing count, and settled state
    if (this.ballReleased && nearPinDeck) {
      let standingCount = 0;
      let allSettled = true;
      for (let i = 0; i < this.pins.length; i++) {
        const p = this.pins[i];
        const out = this.pinPosesCache[i];
        if (!p.active) {
          out.active = false;
          out.standing = false;
          continue;
        }
        const t = p.body.translation();
        const q = p.body.rotation();
        out.active = true;
        out.position.set(t.x, t.y, t.z);
        out.quaternion.set(q.x, q.y, q.z, q.w);

        // Put escaped/deep-pit pins to sleep so Rapier never expands its broadphase or wastes solver cycles
        if (t.y < -0.65 || t.z < -23 || Math.abs(t.x) > 2.5) {
          p.body.sleep();
          out.standing = false;
          if (p.wasStanding) {
            p.wasStanding = false;
            pinsFallen++;
          }
          continue;
        }

        const pv = p.body.linvel();
        const dvx = pv.x - p.prevVx;
        const dvy = pv.y - p.prevVy;
        const dvz = pv.z - p.prevVz;
        const dvSq = dvx * dvx + dvy * dvy + dvz * dvz;
        if (dvSq > 1.8225 && pinClacks.length < 3) {
          const dv = Math.sqrt(dvSq);
          pinClacks.push(Math.max(0.22, Math.min(1.0, (dv - 1.0) / 5.2)));
        }
        p.prevVx = pv.x;
        p.prevVy = pv.y;
        p.prevVz = pv.z;

        const standing = BowlingPhysics.isPoseStanding(t.x, t.y, t.z, q.x, q.z);
        out.standing = standing;
        if (standing) {
          standingCount++;
        } else if (p.wasStanding) {
          p.wasStanding = false;
          pinsFallen++;
        }

        if (allSettled && t.y >= -0.3) {
          const speedSq = pv.x * pv.x + pv.y * pv.y + pv.z * pv.z;
          if (speedSq > 0.0324) {
            allSettled = false;
          } else {
            const w = p.body.angvel();
            if (w.x * w.x + w.y * w.y + w.z * w.z > 0.2025) {
              allSettled = false;
            }
          }
        }
      }
      this.standingCountCache = standingCount;
      this.pinsSettledCache = allSettled;
    }

    const bt = this.ballBody.translation();
    const bq = this.ballBody.rotation();
    const bv = this.ballBody.linvel();
    this.ballPosCache.set(bt.x, bt.y, bt.z);
    this.ballQuatCache.set(bq.x, bq.y, bq.z, bq.w);
    if (this.ballReleased && !this.ballEnteredPit && bt.z <= PIN_DECK_END_Z) {
      this.ballEnteredPit = true;
    }
    const ballInPit = bt.z < PIN_DECK_END_Z - 0.12 || bt.y < -0.02;

    const ev = this.stepEventsCache;
    ev.enteredGutter = enteredGutter;
    ev.hitPins = hitPins;
    ev.hitBackstop = hitBackstop;
    ev.pinImpactSpeed = pinImpactSpeed;
    ev.enteredPocketWindow = enteredPocketWindow;
    ev.ballSpeedMps = Math.hypot(bv.x, bv.y, bv.z);
    ev.ballInGutter = this.ballInGutter;
    ev.ballInPit = ballInPit;
    ev.pinClacks = pinClacks;
    ev.pinsFallen = pinsFallen;
    ev.ballPos = this.ballPosCache;
    ev.ballQuat = this.ballQuatCache;
    return ev;
  }

  public isPinStanding(p: PinBodyEntry): boolean {
    if (!p.active) return false;
    const t = p.body.translation();
    const q = p.body.rotation();
    return BowlingPhysics.isPoseStanding(t.x, t.y, t.z, q.x, q.z);
  }

  public countStandingPins(): number {
    return this.standingCountCache;
  }

  public countActivePins(): number {
    return this.activeCountCache;
  }

  public arePinsSettled(): boolean {
    return this.pinsSettledCache;
  }

  public getBallPosition(): THREE.Vector3 {
    return this.ballPosCache;
  }

  public getBallQuaternion(): THREE.Quaternion {
    return this.ballQuatCache;
  }

  public getPinPoses(): PinPose[] {
    return this.pinPosesCache;
  }
}
