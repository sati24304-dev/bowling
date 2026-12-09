import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { BowlerSprite3D } from './bowlerSprites';
import {
  BALL_RADIUS,
  GUTTER_WIDTH,
  HEADPIN_Z,
  LANE_HALF_WIDTH,
  LANE_WIDTH,
  PIN_DECK_END_Z,
  type PinPose,
} from './physics';
import { BALL_STYLES, type BallStyleId, type BowlerId, type QualityMode } from './types';

export type CameraMode = 'title' | 'aiming' | 'rolling' | 'slowmo_pocket' | 'settle';

interface SparkParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  active: boolean;
}

const SPARK_POOL_SIZE = 16;

export class AlleyScene {
  public readonly scene = new THREE.Scene();
  public readonly camera: THREE.PerspectiveCamera;
  public readonly renderer: THREE.WebGLRenderer;
  public readonly bowlerSprite: BowlerSprite3D;

  private textureLoader = new THREE.TextureLoader();
  private gltfLoader = new GLTFLoader();
  private ballMesh!: THREE.Mesh;
  private ballMaterial!: THREE.MeshPhongMaterial;
  private ballTextures = new Map<BallStyleId, THREE.Texture>();
  private pinInstancedMeshes: THREE.InstancedMesh[] = [];
  private pinLocalMatrices: THREE.Matrix4[] = [];
  private pinTmpMatrix = new THREE.Matrix4();
  private pinFinalMatrix = new THREE.Matrix4();
  private pinZeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
  private pinUnitScale = new THREE.Vector3(1, 1, 1);
  private sweepBar!: THREE.Mesh;
  private aimArrowGroup = new THREE.Group();
  private overheadNeonStrip!: THREE.MeshBasicMaterial;
  private laneLedMat!: THREE.MeshBasicMaterial;
  private neonFlash = 0;
  private celebrationLightTimer = 0;
  private celebrationLightKind: 'strike' | 'spare' = 'strike';
  private dirLight!: THREE.DirectionalLight;
  private hemiLight!: THREE.HemisphereLight;
  private laneMat!: THREE.MeshPhongMaterial;
  private dirty = true;
  private onDirtyCallback: (() => void) | null = null;
  private titleLightweight = true;

  private sparkPool: SparkParticle[] = [];
  private activeSparkCount = 0;

  private qualityMode: QualityMode = 'standard';
  private camMode: CameraMode = 'title';
  private camPosTarget = new THREE.Vector3(0, 1.55, 5.2);
  private camLookTarget = new THREE.Vector3(0, 0.45, -14);
  private camLookCurrent = new THREE.Vector3(0, 0.45, -14);
  private shakeIntensity = 0;
  private shakeDecay = 0.24;
  private shakePhase = 0;
  private sweepAnim = 0; // 0 = up, 1 = down

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: false,
      antialias: (window.devicePixelRatio || 1) < 2,
      stencil: false,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;

    const isSoft = this.isSoftwareWebGL();
    if (isSoft) {
      this.qualityMode = 'light';
    }

    const shadowsOn = !isSoft && !this.titleLightweight;
    this.renderer.shadowMap.enabled = shadowsOn;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    // Only re-render the shadow map when ball/pins actually move or reset
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = shadowsOn;

    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(46, w / Math.max(1, h), 0.1, 65);
    this.camera.position.set(0, 1.65, 5.2);
    this.camera.lookAt(0, 0.45, -14.5);
    this.applyPixelRatio(w, h);
    this.renderer.setSize(w, h, false);

    this.scene.background = new THREE.Color(0x0d1324);
    this.scene.fog = new THREE.FogExp2(0x0d1324, 0.017);

    this.bowlerSprite = new BowlerSprite3D(
      this.textureLoader,
      () => this.markDirty(),
      1
    );
    this.scene.add(this.bowlerSprite.group);

    this.setupLighting();
    this.buildAlleyEnvironment();
    this.buildBowlingBall();
    this.buildAimIndicator();
    this.buildSparkPool();
  }

  private isSoftwareWebGL(): boolean {
    try {
      const gl = this.renderer.getContext();
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (!dbg) return false;
      const rendererStr = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
      return /swiftshader|llvmpipe|software|basic render/i.test(rendererStr);
    } catch {
      return false;
    }
  }

  public setOnDirtyCallback(cb: () => void): void {
    this.onDirtyCallback = cb;
  }

  public markDirty(): void {
    this.dirty = true;
    if (this.onDirtyCallback) {
      this.onDirtyCallback();
    }
  }

  public consumeDirty(): boolean {
    if (!this.dirty) return false;
    this.dirty = false;
    return true;
  }

  private applyPixelRatio(_w: number, _h: number): void {
    const rawDpr = window.devicePixelRatio || 1;
    if (this.qualityMode === 'light') {
      this.renderer.setPixelRatio(Math.min(rawDpr, 0.85));
      return;
    }
    // Lightweight backdrop on title/gameover screens; cap gameplay pixelRatio strictly at 1.5
    const cap = this.titleLightweight ? 1.0 : 1.5;
    this.renderer.setPixelRatio(Math.min(rawDpr, cap));
  }

  public setTitleLightweight(enabled: boolean): void {
    if (this.titleLightweight === enabled) return;
    this.titleLightweight = enabled;
    const isLight = this.qualityMode === 'light';
    const shadowsOn = !isLight && !enabled;
    this.renderer.shadowMap.enabled = shadowsOn;
    if (this.dirLight) {
      this.dirLight.castShadow = shadowsOn;
    }
    if (this.hemiLight) {
      this.hemiLight.intensity = shadowsOn ? 2.15 : 2.4;
    }
    if (shadowsOn) {
      this.renderer.shadowMap.needsUpdate = true;
    }
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    this.applyPixelRatio(w, h);
    this.renderer.setSize(Math.max(1, w), Math.max(1, h), false);
    this.markDirty();
  }

  public setQualityMode(mode: QualityMode): void {
    this.qualityMode = mode;
    const isLight = mode === 'light';
    const shadowsOn = !isLight && !this.titleLightweight;
    this.renderer.shadowMap.enabled = shadowsOn;
    if (this.dirLight) {
      this.dirLight.castShadow = shadowsOn;
    }
    if (this.hemiLight) {
      this.hemiLight.intensity = shadowsOn ? 2.15 : 2.45;
    }
    if (shadowsOn) {
      this.renderer.shadowMap.needsUpdate = true;
    }
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    this.applyPixelRatio(w, h);
    this.renderer.setSize(Math.max(1, w), Math.max(1, h), false);
    this.markDirty();
  }

  public getQualityMode(): QualityMode {
    return this.qualityMode;
  }

  public requestShadowUpdate(): void {
    if (this.renderer.shadowMap.enabled) {
      this.renderer.shadowMap.needsUpdate = true;
    }
  }

  private convertToLightweightMaterial(
    src: THREE.Material,
    emissiveLiftHex?: number,
    emissiveLiftIntensity = 0
  ): THREE.Material {
    const std = src as THREE.MeshStandardMaterial;
    const color = std.color ? std.color.clone() : new THREE.Color(0xffffff);
    const hasEmissive =
      (std.emissive && (std.emissive.r > 0.01 || std.emissive.g > 0.01 || std.emissive.b > 0.01)) ||
      emissiveLiftHex !== undefined;
    const emissive = hasEmissive
      ? std.emissive && (std.emissive.r > 0.01 || std.emissive.g > 0.01 || std.emissive.b > 0.01)
        ? std.emissive.clone()
        : new THREE.Color(emissiveLiftHex ?? 0x000000)
      : new THREE.Color(0x000000);
    const emissiveIntensity =
      std.emissive && (std.emissive.r > 0.01 || std.emissive.g > 0.01 || std.emissive.b > 0.01)
        ? std.emissiveIntensity ?? 1.0
        : emissiveLiftIntensity;

    const roughness = typeof std.roughness === 'number' ? std.roughness : 0.5;
    const shininess = Math.max(12, Math.round((1 - roughness) * 90));
    const mat = new THREE.MeshPhongMaterial({
      color,
      map: std.map ?? null,
      emissive,
      emissiveIntensity,
      specular: new THREE.Color(roughness < 0.35 ? 0x555555 : 0x222222),
      shininess,
      side: THREE.FrontSide,
    });
    return mat;
  }

  public async loadModels(): Promise<void> {
    // Load Bowling Pin GLB and convert into GPU-instanced meshes (2 draw calls total for all 10 pins, zero PBR!)
    const pinGltf = await this.gltfLoader.loadAsync('assets/models/bowling_pin.glb');
    const pinProto = pinGltf.scene;
    pinProto.updateMatrixWorld(true);

    // Normalize pin ground to y = 0
    const box = new THREE.Box3().setFromObject(pinProto);
    const groundOffsetY = -box.min.y;
    const rootOffsetMatrix = new THREE.Matrix4().makeTranslation(0, groundOffsetY, 0);

    this.pinInstancedMeshes = [];
    this.pinLocalMatrices = [];
    pinProto.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        const srcMat = Array.isArray(m.material) ? m.material[0] : m.material;
        const lightMat = this.convertToLightweightMaterial(srcMat, 0x1f222a, 0.55);
        if (Array.isArray(m.material)) {
          for (const oldMat of m.material) oldMat.dispose();
        } else if (m.material) {
          m.material.dispose();
        }
        const inst = new THREE.InstancedMesh(m.geometry, lightMat, 10);
        inst.castShadow = true;
        inst.receiveShadow = false;
        inst.frustumCulled = false;
        const localMat = rootOffsetMatrix.clone().multiply(m.matrixWorld);
        this.pinInstancedMeshes.push(inst);
        this.pinLocalMatrices.push(localMat);
        this.scene.add(inst);
      }
    });

    // Load Ball Return GLB on both sides of the main lane approach (converted to lightweight Phong, zero PBR)
    try {
      const retGltf = await this.gltfLoader.loadAsync('assets/models/ball_return.glb');
      const retModel = retGltf.scene;
      retModel.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.castShadow = false;
          m.receiveShadow = false;
          if (Array.isArray(m.material)) {
            const nextMats = m.material.map((mat) => this.convertToLightweightMaterial(mat));
            for (const oldMat of m.material) oldMat.dispose();
            m.material = nextMats;
          } else if (m.material) {
            const oldMat = m.material;
            m.material = this.convertToLightweightMaterial(oldMat);
            oldMat.dispose();
          }
        }
      });
      const rBox = new THREE.Box3().setFromObject(retModel);
      retModel.position.y -= rBox.min.y;

      const rightReturn = retModel.clone(true);
      retModel.position.set(-LANE_HALF_WIDTH - GUTTER_WIDTH - 0.34, retModel.position.y, 1.8);
      retModel.matrixAutoUpdate = false;
      retModel.updateMatrix();
      this.scene.add(retModel);

      rightReturn.position.set(LANE_HALF_WIDTH + GUTTER_WIDTH + 0.34, rightReturn.position.y, 1.8);
      rightReturn.matrixAutoUpdate = false;
      rightReturn.updateMatrix();
      this.scene.add(rightReturn);
    } catch {
      // Non-critical decorative prop
    }

    this.requestShadowUpdate();
    this.markDirty();
  }

  private precompileShaders(): void {
    const prevBallVis = this.ballMesh.visible;
    const prevAimVis = this.aimArrowGroup.visible;
    const spark0 = this.sparkPool[0];
    const prevSparkVis = spark0 ? spark0.mesh.visible : false;

    this.ballMesh.visible = true;
    this.aimArrowGroup.visible = true;
    if (spark0) spark0.mesh.visible = true;

    try {
      this.renderer.compile(this.scene, this.camera);
    } catch {
      // Non-critical
    }

    this.ballMesh.visible = prevBallVis;
    this.aimArrowGroup.visible = prevAimVis;
    if (spark0) spark0.mesh.visible = prevSparkVis;
  }

  private setupLighting(): void {
    const isLight = this.qualityMode === 'light';
    const shadowsOn = !isLight && !this.titleLightweight;
    // Warm overhead bowling alley fill + cool neon ambient bounce (zero PointLight per-pixel loop)
    const hemi = new THREE.HemisphereLight(0xfef3dc, 0x223358, shadowsOn ? 2.15 : 2.4);
    this.hemiLight = hemi;
    this.scene.add(hemi);

    // Primary shadow-casting directional light with low-cost 256x256 shadow map & tight lane frustum
    const dir = new THREE.DirectionalLight(0xfff4e0, 2.85);
    dir.position.set(4.5, 11.5, 5.5);
    dir.castShadow = shadowsOn;
    dir.shadow.mapSize.set(256, 256);
    dir.shadow.camera.near = 2;
    dir.shadow.camera.far = 34;
    dir.shadow.camera.left = -2.2;
    dir.shadow.camera.right = 2.2;
    dir.shadow.camera.top = 6.5;
    dir.shadow.camera.bottom = -20.5;
    dir.shadow.bias = -0.0012;
    this.dirLight = dir;
    this.scene.add(dir);
  }

  private createWallGlowTexture(hexColor: string): THREE.CanvasTexture {
    const size = 64;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
    grad.addColorStop(0, hexColor);
    grad.addColorStop(0.35, hexColor + '88');
    grad.addColorStop(1, hexColor + '00');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    return tex;
  }

  private buildAlleyEnvironment(): void {
    const onTex = () => this.markDirty();
    // Load seamless lane wood texture (512x512, fast mipmapped sampling)
    const woodColor = this.textureLoader.load('assets/textures/lane_wood.png', onTex);
    woodColor.colorSpace = THREE.SRGBColorSpace;
    woodColor.wrapS = THREE.RepeatWrapping;
    woodColor.wrapT = THREE.RepeatWrapping;
    woodColor.repeat.set(1, 14);
    woodColor.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());

    // Glossy Phong shader for center lane (polished wood sheen at ~1/3 the fragment cost of PBR normal/roughness)
    const laneMat = new THREE.MeshPhongMaterial({
      map: woodColor,
      specular: new THREE.Color(0x3a352c),
      shininess: 68,
    });
    this.laneMat = laneMat;
    // Ultra-cheap Lambert material for decorative side lanes
    const sideLaneMat = new THREE.MeshLambertMaterial({
      map: woodColor,
    });

    const laneSpacing = LANE_WIDTH + GUTTER_WIDTH * 2 + 0.56;
    const laneLen = 24.4;
    const laneCenterZ = (4.6 + PIN_DECK_END_Z) / 2;

    // Shared geometries & materials across all 3 lanes
    const deckGeom = new THREE.BoxGeometry(LANE_WIDTH, 0.12, laneLen);
    const foulGeom = new THREE.PlaneGeometry(LANE_WIDTH + 0.02, 0.055);
    const foulMat = new THREE.MeshBasicMaterial({ color: 0xd62828 });
    const gutterGeom = new THREE.BoxGeometry(GUTTER_WIDTH, 0.06, 20.3);
    const gutterMat = new THREE.MeshLambertMaterial({ color: 0x1a1f2c });
    const maskGeom = new THREE.BoxGeometry(LANE_WIDTH + GUTTER_WIDTH * 2 + 0.14, 1.55, 0.35);
    const maskMat = new THREE.MeshLambertMaterial({ color: 0x12192b });
    const stripGeom = new THREE.BoxGeometry(LANE_WIDTH + 0.1, 0.07, 0.08);
    const sideStripMat = new THREE.MeshBasicMaterial({ color: 0xff6b35 });

    // InstancedMesh for all 21 rangefinder arrows (3 lanes x 7 arrows -> 1 draw call!)
    const arrowGeom = new THREE.ConeGeometry(0.022, 0.18, 3);
    const arrowMat = new THREE.MeshBasicMaterial({ color: 0x3b2314 });
    const arrowInstanced = new THREE.InstancedMesh(arrowGeom, arrowMat, 21);
    const dummy = new THREE.Object3D();
    let arrowIdx = 0;

    for (const laneIdx of [-1, 0, 1]) {
      const lx = laneIdx * laneSpacing;

      const deck = new THREE.Mesh(deckGeom, laneIdx === 0 ? laneMat : sideLaneMat);
      deck.position.set(lx, -0.06, laneCenterZ);
      // Only main lane needs real-time shadow reception
      deck.receiveShadow = laneIdx === 0;
      deck.matrixAutoUpdate = false;
      deck.updateMatrix();
      this.scene.add(deck);

      const foulLine = new THREE.Mesh(foulGeom, foulMat);
      foulLine.rotation.x = -Math.PI / 2;
      foulLine.position.set(lx, 0.002, 0.0);
      foulLine.matrixAutoUpdate = false;
      foulLine.updateMatrix();
      this.scene.add(foulLine);

      for (let a = -3; a <= 3; a++) {
        const ax = lx + a * 0.125;
        const az = -4.2 - Math.abs(a) * 0.14;
        dummy.position.set(ax, 0.002, az);
        dummy.rotation.set(-Math.PI / 2, 0, 0);
        dummy.scale.set(1, 1, 0.05);
        dummy.updateMatrix();
        arrowInstanced.setMatrixAt(arrowIdx++, dummy.matrix);
      }

      for (const side of [-1, 1]) {
        const gx = lx + side * (LANE_HALF_WIDTH + GUTTER_WIDTH * 0.5);
        const gutter = new THREE.Mesh(gutterGeom, gutterMat);
        gutter.position.set(gx, -0.105, -9.85);
        gutter.matrixAutoUpdate = false;
        gutter.updateMatrix();
        this.scene.add(gutter);
      }

      const mask = new THREE.Mesh(maskGeom, maskMat);
      mask.position.set(lx, 1.55, HEADPIN_Z + 0.65);
      mask.matrixAutoUpdate = false;
      mask.updateMatrix();
      this.scene.add(mask);

      let stripMat: THREE.Material = sideStripMat;
      if (laneIdx === 0) {
        this.overheadNeonStrip = new THREE.MeshBasicMaterial({
          color: 0x00e5ff,
        });
        stripMat = this.overheadNeonStrip;
      }
      const strip = new THREE.Mesh(stripGeom, stripMat);
      strip.position.set(lx, 0.85, HEADPIN_Z + 0.84);
      strip.matrixAutoUpdate = false;
      strip.updateMatrix();
      this.scene.add(strip);
    }
    arrowInstanced.instanceMatrix.needsUpdate = true;
    this.scene.add(arrowInstanced);

    // Lane dividers with cyan LED strips (shared geometries)
    const divGeom = new THREE.BoxGeometry(0.46, 0.14, 21.0);
    const divMat = new THREE.MeshLambertMaterial({ color: 0x1e2538 });
    const ledGeom = new THREE.BoxGeometry(0.03, 0.02, 19.2);
    const ledMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff });
    this.laneLedMat = ledMat;
    for (const dx of [
      -LANE_HALF_WIDTH - GUTTER_WIDTH - 0.28,
      LANE_HALF_WIDTH + GUTTER_WIDTH + 0.28,
    ]) {
      const divider = new THREE.Mesh(divGeom, divMat);
      divider.position.set(dx, -0.02, -9.8);
      divider.matrixAutoUpdate = false;
      divider.updateMatrix();
      this.scene.add(divider);

      const led = new THREE.Mesh(ledGeom, ledMat);
      led.position.set(dx, 0.055, -9.6);
      led.matrixAutoUpdate = false;
      led.updateMatrix();
      this.scene.add(led);
    }

    // Dark pit enclosure behind the pins
    const pitBack = new THREE.Mesh(
      new THREE.BoxGeometry(9.0, 2.8, 0.3),
      new THREE.MeshLambertMaterial({ color: 0x0b0e17 })
    );
    pitBack.position.set(0, 0.9, -21.4);
    pitBack.matrixAutoUpdate = false;
    pitBack.updateMatrix();
    this.scene.add(pitBack);

    // Animated Pinsetter Sweep Bar on the main lane
    this.sweepBar = new THREE.Mesh(
      new THREE.BoxGeometry(LANE_WIDTH + 0.08, 0.16, 0.07),
      new THREE.MeshLambertMaterial({
        color: 0x2a354d,
      })
    );
    this.sweepBar.position.set(0, 0.75, HEADPIN_Z + 0.52);
    this.scene.add(this.sweepBar);

    // Bowling alley patterned carpet in the seating/approach rear zone
    const carpetTex = this.textureLoader.load('assets/textures/alley_carpet.png', onTex);
    carpetTex.colorSpace = THREE.SRGBColorSpace;
    carpetTex.wrapS = THREE.RepeatWrapping;
    carpetTex.wrapT = THREE.RepeatWrapping;
    carpetTex.repeat.set(6, 4);

    const carpet = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 9),
      new THREE.MeshLambertMaterial({ map: carpetTex })
    );
    carpet.rotation.x = -Math.PI / 2;
    carpet.position.set(0, -0.01, 7.6);
    carpet.matrixAutoUpdate = false;
    carpet.updateMatrix();
    this.scene.add(carpet);

    // Side walls (shared geometry & cheap Lambert material)
    const wallGeom = new THREE.BoxGeometry(0.25, 5.2, 34);
    const wallMat = new THREE.MeshLambertMaterial({ color: 0x141b30 });
    for (const sx of [-4.6, 4.6]) {
      const wall = new THREE.Mesh(wallGeom, wallMat);
      wall.position.set(sx, 2.4, -7);
      wall.matrixAutoUpdate = false;
      wall.updateMatrix();
      this.scene.add(wall);
    }

    // Zero-cost baked-style additive neon wall glows (replaces 2 expensive PointLights!)
    const glowGeom = new THREE.PlaneGeometry(3.6, 2.6);
    const leftGlow = new THREE.Mesh(
      glowGeom,
      new THREE.MeshBasicMaterial({
        map: this.createWallGlowTexture('#00d4ff'),
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    leftGlow.position.set(-4.44, 2.2, -9.0);
    leftGlow.rotation.y = Math.PI / 2;
    leftGlow.matrixAutoUpdate = false;
    leftGlow.updateMatrix();
    this.scene.add(leftGlow);

    const rightGlow = new THREE.Mesh(
      glowGeom,
      new THREE.MeshBasicMaterial({
        map: this.createWallGlowTexture('#ff4d6d'),
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    rightGlow.position.set(4.44, 2.2, -9.0);
    rightGlow.rotation.y = -Math.PI / 2;
    rightGlow.matrixAutoUpdate = false;
    rightGlow.updateMatrix();
    this.scene.add(rightGlow);

    // Instanced overhead ceiling light fixtures (4 bars -> 1 draw call)
    const fixtureGeom = new THREE.BoxGeometry(4.6, 0.06, 0.22);
    const fixtureMat = new THREE.MeshBasicMaterial({ color: 0xfff5e0 });
    const fixturePositions = [1.5, -4.5, -10.5, -16.0];
    const fixtureInstanced = new THREE.InstancedMesh(fixtureGeom, fixtureMat, fixturePositions.length);
    for (let i = 0; i < fixturePositions.length; i++) {
      dummy.position.set(0, 4.15, fixturePositions[i]);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      fixtureInstanced.setMatrixAt(i, dummy.matrix);
    }
    fixtureInstanced.instanceMatrix.needsUpdate = true;
    this.scene.add(fixtureInstanced);
  }

  private getOrLoadBallTexture(styleId: BallStyleId): THREE.Texture | null {
    const cached = this.ballTextures.get(styleId);
    if (cached) return cached;
    const style = BALL_STYLES.find((s) => s.id === styleId);
    if (!style) return null;
    const tex = this.textureLoader.load(style.texturePath, () => this.markDirty());
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    this.ballTextures.set(styleId, tex);
    return tex;
  }

  private buildBowlingBall(): void {
    this.ballMaterial = new THREE.MeshPhongMaterial({
      map: null,
      specular: new THREE.Color(0x666666),
      shininess: 92,
    });

    const ballGeom = new THREE.SphereGeometry(BALL_RADIUS, 20, 14);
    this.ballMesh = new THREE.Mesh(ballGeom, this.ballMaterial);
    this.ballMesh.castShadow = true;
    this.ballMesh.receiveShadow = false;

    // 3 subtle dark finger holes on top of the ball (shared geometry)
    const holeGeom = new THREE.SphereGeometry(0.011, 6, 6);
    const holeMat = new THREE.MeshBasicMaterial({ color: 0x090b10 });
    const holeOffsets: Array<[number, number, number]> = [
      [0, BALL_RADIUS * 0.96, 0.025],
      [-0.022, BALL_RADIUS * 0.96, -0.022],
      [0.022, BALL_RADIUS * 0.96, -0.022],
    ];
    for (const [hx, hy, hz] of holeOffsets) {
      const hole = new THREE.Mesh(holeGeom, holeMat);
      hole.position.set(hx, hy, hz);
      this.ballMesh.add(hole);
    }

    this.scene.add(this.ballMesh);
  }

  /**
   * Subtle diegetic floor pointer right at the foul line showing only initial facing direction
   * (no assistive bumpers or full-lane cheat trajectory lines).
   */
  private buildAimIndicator(): void {
    const shaft = new THREE.Mesh(
      new THREE.PlaneGeometry(0.04, 0.72),
      new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
      })
    );
    shaft.rotation.x = -Math.PI / 2;
    shaft.position.set(0, 0.008, -0.45);

    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.075, 0.22, 3),
      new THREE.MeshBasicMaterial({
        color: 0xffd166,
        transparent: true,
        opacity: 0.92,
      })
    );
    tip.rotation.x = -Math.PI / 2;
    tip.scale.set(1, 1, 0.12);
    tip.position.set(0, 0.009, -0.9);

    this.aimArrowGroup.add(shaft, tip);
    this.scene.add(this.aimArrowGroup);
  }

  private buildSparkPool(): void {
    const sparkGeom = new THREE.SphereGeometry(0.025, 5, 5);
    const colors = [0xffd166, 0xff6b35, 0x00e5ff, 0xffffff];
    const mats = colors.map(
      (c) => new THREE.MeshBasicMaterial({ color: c })
    );
    for (let i = 0; i < SPARK_POOL_SIZE; i++) {
      const mesh = new THREE.Mesh(sparkGeom, mats[i % mats.length]);
      mesh.visible = false;
      this.scene.add(mesh);
      this.sparkPool.push({
        mesh,
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 0.7,
        active: false,
      });
    }
  }

  public setBallStyle(styleId: BallStyleId): void {
    const tex = this.getOrLoadBallTexture(styleId);
    if (tex && this.ballMaterial.map !== tex) {
      this.ballMaterial.map = tex;
      this.ballMaterial.needsUpdate = true;
    }
    this.markDirty();
  }

  public setBowler(id: BowlerId): void {
    this.bowlerSprite.setBowler(id);
    this.markDirty();
  }

  public setAimVisual(visible: boolean, x: number, angleRad: number): void {
    this.aimArrowGroup.visible = visible;
    this.aimArrowGroup.position.set(x, 0, 0.05);
    this.aimArrowGroup.rotation.y = -angleRad;
  }

  public setBallVisible(visible: boolean): void {
    this.ballMesh.visible = visible;
    this.requestShadowUpdate();
  }

  public syncBall(pos: THREE.Vector3, quat: THREE.Quaternion): void {
    this.ballMesh.position.set(pos.x, pos.y, pos.z);
    this.ballMesh.quaternion.set(quat.x, quat.y, quat.z, quat.w);
  }

  public syncPins(poses: PinPose[]): void {
    const instCount = this.pinInstancedMeshes.length;
    if (instCount === 0) return;
    const count = Math.min(poses.length, 10);
    for (let i = 0; i < count; i++) {
      const p = poses[i];
      if (!p.active) {
        for (let m = 0; m < instCount; m++) {
          this.pinInstancedMeshes[m].setMatrixAt(i, this.pinZeroMatrix);
        }
      } else {
        this.pinTmpMatrix.compose(p.position, p.quaternion, this.pinUnitScale);
        for (let m = 0; m < instCount; m++) {
          this.pinFinalMatrix.multiplyMatrices(this.pinTmpMatrix, this.pinLocalMatrices[m]);
          this.pinInstancedMeshes[m].setMatrixAt(i, this.pinFinalMatrix);
        }
      }
    }
    for (let m = 0; m < instCount; m++) {
      this.pinInstancedMeshes[m].instanceMatrix.needsUpdate = true;
    }
  }

  public triggerCameraShake(intensity: number, decayRate = 0.28): void {
    if (intensity > this.shakeIntensity) {
      this.shakeIntensity = intensity;
      this.shakeDecay = decayRate;
    }
  }

  public triggerCelebrationLights(kind: 'strike' | 'spare', streak = 1): void {
    this.celebrationLightKind = kind;
    this.celebrationLightTimer = kind === 'strike' ? (streak >= 2 ? 2.6 : 2.2) : 1.7;
    this.neonFlash = 1.0;
  }

  public triggerPocketImpactFX(pos: THREE.Vector3, impactSpeedMps = 8.5): void {
    const speedFactor = THREE.MathUtils.clamp(impactSpeedMps / 8.5, 0.65, 1.35);
    this.triggerCameraShake(0.095 * speedFactor, 0.26);
    if (this.overheadNeonStrip) {
      this.neonFlash = 1.0;
      this.overheadNeonStrip.color.setHex(0xffd166);
    }
    if (this.qualityMode === 'light') return;

    this.activeSparkCount = SPARK_POOL_SIZE;
    for (let i = 0; i < SPARK_POOL_SIZE; i++) {
      const s = this.sparkPool[i];
      s.active = true;
      s.life = 0;
      s.maxLife = 0.5 + Math.random() * 0.4;
      s.mesh.visible = true;
      s.mesh.position.set(pos.x, pos.y + 0.12, pos.z);
      s.mesh.scale.setScalar(1.2);
      s.vel.set(
        (Math.random() - 0.5) * 4.2,
        1.2 + Math.random() * 3.4,
        (Math.random() - 0.5) * 3.5
      );
    }
  }

  public triggerSweepBar(): void {
    this.sweepAnim = 1.0;
  }

  public setCameraMode(mode: CameraMode): void {
    this.camMode = mode;
  }

  public snapCameraToTitle(): void {
    this.camMode = 'title';
    this.camPosTarget.set(0, 1.65, 5.2);
    this.camLookTarget.set(0, 0.45, -14.5);
    this.camera.position.copy(this.camPosTarget);
    this.camLookCurrent.copy(this.camLookTarget);
    if (this.camera.fov !== 46) {
      this.camera.fov = 46;
      this.camera.updateProjectionMatrix();
    }
    this.camera.lookAt(this.camLookCurrent);
    this.bowlerSprite.setOpacity(1);
    this.markDirty();
  }

  public snapCameraToAiming(aimX: number): void {
    this.camMode = 'aiming';
    this.camPosTarget.set(aimX * 0.72 + 0.22, 1.68, 4.95);
    this.camLookTarget.set(aimX * 0.35, 0.36, -16.5);
    this.camera.position.copy(this.camPosTarget);
    this.camLookCurrent.copy(this.camLookTarget);
    if (this.camera.fov !== 46) {
      this.camera.fov = 46;
      this.camera.updateProjectionMatrix();
    }
    this.camera.lookAt(this.camLookCurrent);
    this.bowlerSprite.setOpacity(1);
  }

  public updateVisuals(
    realDt: number,
    ballPos: THREE.Vector3,
    aimX: number,
    isSlowMo: boolean
  ): void {
    this.bowlerSprite.update(realDt);

    // Update sweep bar
    if (this.sweepAnim > 0) {
      this.sweepAnim = Math.max(0, this.sweepAnim - realDt * 1.45);
      const dip = Math.sin(this.sweepAnim * Math.PI);
      this.sweepBar.position.y = 0.75 - dip * 0.58;
    } else if (this.sweepBar.position.y !== 0.75) {
      this.sweepBar.position.y = 0.75;
    }

    // Celebration neon light pulse or ease back to default cyan
    if (this.celebrationLightTimer > 0) {
      this.celebrationLightTimer = Math.max(0, this.celebrationLightTimer - realDt);
      const pulse = Math.floor(this.celebrationLightTimer * 10) % 3;
      const colorHex =
        this.celebrationLightKind === 'strike'
          ? pulse === 0
            ? 0xffd166
            : pulse === 1
              ? 0xff4d6d
              : 0xffffff
          : pulse === 0
            ? 0x00e5ff
            : pulse === 1
              ? 0x72efdd
              : 0xffffff;
      if (this.overheadNeonStrip) this.overheadNeonStrip.color.setHex(colorHex);
      if (this.laneLedMat) this.laneLedMat.color.setHex(colorHex);
      if (this.celebrationLightTimer <= 0) {
        if (this.overheadNeonStrip) this.overheadNeonStrip.color.setHex(0x00e5ff);
        if (this.laneLedMat) this.laneLedMat.color.setHex(0x00d4ff);
        this.neonFlash = 0;
      }
    } else if (this.neonFlash > 0 && this.overheadNeonStrip) {
      this.neonFlash = Math.max(0, this.neonFlash - realDt * 1.8);
      if (this.neonFlash <= 0) {
        this.overheadNeonStrip.color.setHex(0x00e5ff);
      }
    }

    // Update pooled sparks (zero allocations)
    if (this.activeSparkCount > 0) {
      let remaining = 0;
      for (let i = 0; i < SPARK_POOL_SIZE; i++) {
        const s = this.sparkPool[i];
        if (!s.active) continue;
        s.life += realDt;
        if (s.life >= s.maxLife) {
          s.active = false;
          s.mesh.visible = false;
          continue;
        }
        remaining++;
        s.vel.y -= 8.5 * realDt;
        s.mesh.position.addScaledVector(s.vel, realDt);
        const alpha = 1 - s.life / s.maxLife;
        s.mesh.scale.setScalar(0.3 + alpha * 1.0);
      }
      this.activeSparkCount = remaining;
    }

    // Camera framing per state
    let lerpSpeed = 5.5;
    if (this.camMode === 'title') {
      this.camPosTarget.set(0, 1.65, 5.2);
      this.camLookTarget.set(0, 0.45, -14.5);
      lerpSpeed = 4.0;
    } else if (this.camMode === 'aiming') {
      this.camPosTarget.set(aimX * 0.72 + 0.22, 1.68, 4.95);
      this.camLookTarget.set(aimX * 0.35, 0.36, -16.5);
      lerpSpeed = 6.5;
    } else if (this.camMode === 'rolling') {
      const followZ = Math.max(HEADPIN_Z + 4.3, ballPos.z + 3.4);
      this.camPosTarget.set(ballPos.x * 0.45, 1.25, followZ);
      this.camLookTarget.set(ballPos.x * 0.3, 0.26, Math.min(HEADPIN_Z - 0.5, ballPos.z - 5.0));
      lerpSpeed = 6.0;
    } else if (this.camMode === 'slowmo_pocket') {
      const sideSign = ballPos.x >= 0 ? 1 : -1;
      this.camPosTarget.set(sideSign * 0.92, 0.58, HEADPIN_Z + 2.05);
      this.camLookTarget.set(0, 0.24, HEADPIN_Z - 0.45);
      lerpSpeed = 9.0;
    } else if (this.camMode === 'settle') {
      this.camPosTarget.set(0, 1.32, HEADPIN_Z + 3.9);
      this.camLookTarget.set(0, 0.25, HEADPIN_Z - 0.45);
      lerpSpeed = 4.2;
    }

    const alpha = 1 - Math.exp(-lerpSpeed * realDt);
    this.camera.position.lerp(this.camPosTarget, alpha);
    this.camLookCurrent.lerp(this.camLookTarget, alpha);

    // Fade bowler sprite smoothly as the rolling camera swoops past so it never clips into the lens
    if (this.camMode === 'rolling' || this.camMode === 'slowmo_pocket' || this.camMode === 'settle') {
      const distBehindBowler = this.camera.position.z - this.bowlerSprite.group.position.z;
      const fade = THREE.MathUtils.clamp((distBehindBowler - 0.95) / 0.85, 0, 1);
      this.bowlerSprite.setOpacity(fade);
    } else {
      this.bowlerSprite.setOpacity(1);
    }

    // Subtle FOV punch during slow-motion zoom
    const targetFov = isSlowMo ? 34 : 46;
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, 1 - Math.exp(-8 * realDt));
      this.camera.updateProjectionMatrix();
    }

    // Impact & celebration camera shake (damped oscillation + subtle jitter)
    if (this.shakeIntensity > 0.001) {
      this.shakePhase += realDt * 48;
      this.shakeIntensity = Math.max(0, this.shakeIntensity - realDt * this.shakeDecay);
      const sx = (Math.sin(this.shakePhase) * 0.65 + (Math.random() - 0.5) * 0.7) * this.shakeIntensity;
      const sy = (Math.cos(this.shakePhase * 1.3) * 0.65 + (Math.random() - 0.5) * 0.7) * this.shakeIntensity;
      this.camera.position.x += sx;
      this.camera.position.y += sy;
    }

    this.camera.lookAt(this.camLookCurrent);
  }

  public render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  public handleResize(): void {
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    if (w <= 0 || h <= 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.applyPixelRatio(w, h);
    this.renderer.setSize(w, h, false);
  }
}
