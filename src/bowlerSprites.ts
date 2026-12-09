import * as THREE from 'three';
import { CHARACTERS, type BowlerId, type CharacterSpriteConfig } from './types';

export type BowlerAnimState = 'idle' | 'windup' | 'throw' | 'followthrough';

interface LoadedBowlerTextures {
  idle?: THREE.Texture;
  idleReady?: boolean;
  throwSheet?: THREE.Texture;
  throwSheetReady?: boolean;
}

/**
 * Renders the 2D anime bowler sprite grounded on the 3D bowling lane approach.
 * Bottom-center anchored at y = 0 so the bowler's shoes stay planted on the wood floor.
 * Sprite paths & sheet metadata are read from `src/data/characters.ts` (and `assets/characters.json`).
 */
export class BowlerSprite3D {
  public readonly group = new THREE.Group();
  private mesh: THREE.Mesh;
  private material: THREE.MeshBasicMaterial;
  private textureLoader: THREE.TextureLoader;
  private textures = new Map<BowlerId, LoadedBowlerTextures>();
  private currentId: BowlerId = 'classic';
  private animState: BowlerAnimState = 'idle';
  private animTime = 0;
  private currentSheetFrame = 1;
  private baseZ = 2.65;
  private throwStartZ = 2.3;
  private throwProgress = 0;
  private maxAnisotropy: number;

  private onTextureLoaded?: () => void;
  private onInitTexture?: (tex: THREE.Texture) => void;

  constructor(
    textureLoader: THREE.TextureLoader,
    onTextureLoaded?: () => void,
    maxAnisotropy = 4,
    onInitTexture?: (tex: THREE.Texture) => void
  ) {
    this.textureLoader = textureLoader;
    this.onTextureLoaded = onTextureLoaded;
    this.onInitTexture = onInitTexture;
    this.maxAnisotropy = Math.min(4, Math.max(1, maxAnisotropy));
    const geom = new THREE.PlaneGeometry(1, 1);
    // Anchor bottom-center at local y = 0
    geom.translate(0, 0.5, 0);

    this.material = new THREE.MeshBasicMaterial({
      transparent: true,
      alphaTest: 0.12,
      side: THREE.FrontSide,
      depthWrite: true,
    });

    this.mesh = new THREE.Mesh(geom, this.material);
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
    this.group.add(this.mesh);

    this.setBowler('classic');
    this.group.position.set(0, 0.005, this.baseZ);
  }

  private getManifest(id: BowlerId): CharacterSpriteConfig {
    return CHARACTERS[id].sprite;
  }

  private bindMap(tex: THREE.Texture): void {
    const hadMap = this.material.map !== null;
    if (this.material.map !== tex) {
      this.material.map = tex;
      // Only recompile shader when transitioning from null -> Texture
      if (!hadMap) {
        this.material.needsUpdate = true;
      }
    }
  }

  private getOrLoadIdle(id: BowlerId): THREE.Texture {
    let entry = this.textures.get(id);
    if (!entry) {
      entry = {};
      this.textures.set(id, entry);
    }
    if (!entry.idle) {
      const m = this.getManifest(id);
      const idleTex = this.textureLoader.load(m.idlePath, (loaded) => {
        // Guard against stale async load completing after retainOnly() evicted this character
        const current = this.textures.get(id);
        if (!current || current.idle !== loaded) {
          loaded.dispose();
          return;
        }
        current.idleReady = true;
        this.onInitTexture?.(loaded);
        if (this.currentId === id && this.animState === 'idle') {
          this.bindMap(loaded);
        }
        this.onTextureLoaded?.();
      });
      idleTex.colorSpace = THREE.SRGBColorSpace;
      idleTex.generateMipmaps = false;
      idleTex.minFilter = THREE.LinearFilter;
      idleTex.magFilter = THREE.LinearFilter;
      idleTex.anisotropy = 1;
      entry.idle = idleTex;
    }
    return entry.idle;
  }

  private getOrLoadThrowSheet(id: BowlerId): THREE.Texture {
    let entry = this.textures.get(id);
    if (!entry) {
      entry = {};
      this.textures.set(id, entry);
    }
    if (!entry.throwSheet) {
      const m = this.getManifest(id);
      const sheetTex = this.textureLoader.load(m.throwSheetPath, (loaded) => {
        // Guard against stale async load completing after retainOnly() evicted this character
        const current = this.textures.get(id);
        if (!current || current.throwSheet !== loaded) {
          loaded.dispose();
          return;
        }
        current.throwSheetReady = true;
        this.onInitTexture?.(loaded);
        // If we are currently mid-windup/throw waiting on this sheet, swap it in cleanly now
        if (this.currentId === id && this.animState !== 'idle') {
          this.bindMap(loaded);
          const h = this.getManifest(id).spriteHeightMeters;
          this.mesh.scale.set(h, h, 1);
          this.applySheetFrame(this.currentSheetFrame);
        }
        this.onTextureLoaded?.();
      });
      sheetTex.colorSpace = THREE.SRGBColorSpace;
      sheetTex.generateMipmaps = false;
      sheetTex.minFilter = THREE.LinearFilter;
      sheetTex.magFilter = THREE.LinearFilter;
      sheetTex.anisotropy = 1;
      sheetTex.wrapS = THREE.ClampToEdgeWrapping;
      sheetTex.wrapT = THREE.ClampToEdgeWrapping;
      sheetTex.repeat.set(1 / m.sheetCols, 1 / m.sheetRows);
      entry.throwSheet = sheetTex;
    }
    return entry.throwSheet;
  }

  /** Preload idle and throw spritesheet for the specified bowler on demand. */
  public preloadThrowSheet(id: BowlerId): void {
    this.getOrLoadIdle(id);
    this.getOrLoadThrowSheet(id);
  }

  /** Dispose GPU textures for characters not participating in the current match. */
  public retainOnly(activeIds: BowlerId[]): void {
    const keep = new Set<BowlerId>(activeIds);
    for (const [id, entry] of this.textures.entries()) {
      if (keep.has(id)) continue;
      if (entry.idle) {
        if (this.material.map === entry.idle) {
          this.material.map = null;
        }
        entry.idle.dispose();
        entry.idle = undefined;
        entry.idleReady = false;
      }
      if (entry.throwSheet) {
        if (this.material.map === entry.throwSheet) {
          this.material.map = null;
        }
        entry.throwSheet.dispose();
        entry.throwSheet = undefined;
        entry.throwSheetReady = false;
      }
      this.textures.delete(id);
    }
  }

  public setBowler(id: BowlerId): void {
    this.currentId = id;
    this.setAnimState('idle');
  }

  public setPositionX(x: number): void {
    this.group.position.x = x;
  }

  public setFacingAngle(angleRad: number): void {
    // Subtle yaw so the 2D bowler tilts slightly with the aim angle while remaining readable
    this.group.rotation.y = angleRad * 0.45;
  }

  public setOpacity(opacity: number): void {
    const clamped = Math.max(0, Math.min(1, opacity));
    const vis = clamped > 0.02;
    if (this.mesh.visible !== vis) {
      this.mesh.visible = vis;
    }
    if (Math.abs(this.material.opacity - clamped) > 0.004) {
      this.material.opacity = clamped;
    }
  }

  public setAnimState(state: BowlerAnimState): void {
    this.animState = state;
    this.animTime = 0;
    const manifest = this.getManifest(this.currentId);

    if (state === 'idle') {
      this.throwProgress = 0;
      this.group.position.z = this.baseZ;
      const idleTex = this.getOrLoadIdle(this.currentId);
      this.bindMap(idleTex);
      const h = manifest.spriteHeightMeters;
      this.mesh.scale.set(h * manifest.idleAspect, h, 1);
    } else {
      const sheetTex = this.getOrLoadThrowSheet(this.currentId);
      const entry = this.textures.get(this.currentId);
      const h = manifest.spriteHeightMeters;
      // Never bind an unloaded throw sheet (which would make the bowler vanish); keep idle visible until ready
      if (entry?.throwSheetReady) {
        this.bindMap(sheetTex);
        this.mesh.scale.set(h, h, 1);
      } else {
        const idleTex = this.getOrLoadIdle(this.currentId);
        this.bindMap(idleTex);
        this.mesh.scale.set(h * manifest.idleAspect, h, 1);
      }
      if (state === 'windup') {
        this.applySheetFrame(1);
      } else if (state === 'throw') {
        this.throwStartZ = this.group.position.z;
        this.applySheetFrame(10);
      } else if (state === 'followthrough') {
        const endFrame = manifest.throwEndFrame ?? manifest.frameCount - 2;
        this.applySheetFrame(endFrame);
      }
    }
  }

  public setPendulumPhase(normalizedPower: number): void {
    if (this.animState !== 'windup') return;
    // Map pendulum backswing 0..1 to frames 1..10 of the throw spritesheet
    const frame = Math.min(10, Math.max(1, Math.round(1 + normalizedPower * 9)));
    this.applySheetFrame(frame);
    // Subtle approach step forward as pendulum builds
    this.group.position.z = this.baseZ - normalizedPower * 0.45;
  }

  public update(dt: number): void {
    const manifest = this.getManifest(this.currentId);
    if (this.animState === 'idle') {
      this.animTime += dt;
      // Subtle breathing motion on idle stance
      const breathe = 1.0 + Math.sin(this.animTime * 2.4) * 0.012;
      const h = manifest.spriteHeightMeters;
      this.mesh.scale.set(h * manifest.idleAspect, h * breathe, 1);
    } else if (this.animState === 'throw') {
      this.animTime += dt;
      // Play forward delivery frames (10 .. endFrame) over ~0.65s
      const startFrame = 10;
      const endFrame = manifest.throwEndFrame ?? manifest.frameCount - 1;
      const span = Math.max(1, endFrame - startFrame);
      const frac = Math.min(1, this.animTime / 0.65);
      this.throwProgress = frac;
      const frame = Math.min(endFrame, startFrame + Math.floor(frac * span));
      this.applySheetFrame(frame);
      // Slide smoothly up to the foul line (z = 0.55) from current windup Z
      this.group.position.z = THREE.MathUtils.lerp(this.throwStartZ, 0.55, frac);
      if (frac >= 1) {
        this.animState = 'followthrough';
      }
    }
  }

  private applySheetFrame(frameIdx: number): void {
    const manifest = this.getManifest(this.currentId);
    const clamped = Math.max(0, Math.min(manifest.frameCount - 1, frameIdx));
    this.currentSheetFrame = clamped;
    const sheetTex = this.textures.get(this.currentId)?.throwSheet;
    if (!sheetTex) return;
    const col = clamped % manifest.sheetCols;
    const row = Math.floor(clamped / manifest.sheetCols);
    // Three.js UV origin is bottom-left, spritesheet rows are top-to-bottom
    const u = col / manifest.sheetCols;
    const v = 1 - (row + 1) / manifest.sheetRows;
    sheetTex.offset.set(u, v);
  }
}
