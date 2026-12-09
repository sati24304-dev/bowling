// src/main.ts
import * as THREE5 from "three";

// src/alleyScene.ts
import * as THREE3 from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

// src/bowlerSprites.ts
import * as THREE from "three";

// src/data/characters.ts
var DEFAULT_CHARACTERS = {
  classic: {
    id: "classic",
    nameJa: "\u84BC\u4E95 \u30BF\u30AF\u30C8",
    shortNameJa: "\u30BF\u30AF\u30C8",
    typeId: "control",
    typeLabelJa: "\u30B3\u30F3\u30C8\u30ED\u30FC\u30EB\u578B",
    cutInPhraseJa: "\u7CBE\u5BC6\u30EA\u30EA\u30FC\u30B9\uFF01",
    traitTitleJa: "\u7CBE\u5BC6\u30B3\u30F3\u30C8\u30ED\u30FC\u30EB",
    traitDescJa: "\u632F\u308A\u5B50\uFF06\u30EA\u30EA\u30FC\u30B9\u30B2\u30FC\u30B8\u304C\u7DE9\u3084\u304B\u3067\u4E2D\u592E\u30B4\u30FC\u30EB\u30C9\u3092\u72D9\u3044\u3084\u3059\u304F\u3001\u6295\u7403\u30D6\u30EC\u3082\u6700\u5C0F\u9650\u3002\u5B89\u5B9A\u611F\u629C\u7FA4\u306E\u7CBE\u5BC6\u6D3E\uFF01",
    ballId: "amethyst",
    ballLabelJa: "\u30AE\u30E3\u30E9\u30AF\u30B7\u30FC\uFF0815\u30DD\u30F3\u30C9\uFF09",
    accentHex: "#a78bfa",
    accentGlow: "rgba(167, 139, 250, 0.45)",
    fullbodyPath: "assets/sprites/bowlers/classic/fullbody.png",
    frontThrowPath: "assets/sprites/bowlers/classic/front_throw.png",
    expressionsPath: "assets/sprites/bowlers/classic/expressions_4x1.png",
    sprite: {
      folder: "assets/sprites/bowlers/classic",
      idlePath: "assets/sprites/bowlers/classic/idle.png",
      throwSheetPath: "assets/sprites/bowlers/classic/throw_sheet_8x4.png",
      sheetCols: 8,
      sheetRows: 4,
      frameCount: 29,
      fps: 12,
      idleAspect: 256 / 512,
      spriteHeightMeters: 1.72
    },
    stats: { power: 3, speed: 3, curve: 3, control: 5 },
    traits: {
      ballDensity: 1250,
      speedMult: 0.96,
      hookMult: 1,
      backendStartZ: -9.5,
      gaugeSpeedMult: 0.78,
      releaseErrMult: 0.58,
      pinImpactBoost: 1
    },
    quotes: {
      start: "\u300C\u843D\u3061\u7740\u3044\u305F\u52DD\u8CA0\u3092\u3057\u3088\u3046\u3002\u50D5\u306E\u30B3\u30F3\u30C8\u30ED\u30FC\u30EB\u3001\u898B\u305B\u3066\u3042\u3052\u308B\u3088\u3002\u300D",
      playerStrike: "\u300C\u306A\u3063\u2026\u305D\u306E\u30B3\u30FC\u30B9\u3092\u5B8C\u74A7\u306B\u901A\u3059\u306A\u3093\u3066\uFF01\u300D",
      playerSpare: "\u300C\u898B\u4E8B\u306A\u30B9\u30DA\u30A2\u30AB\u30D0\u30FC\u3060\u306D\u3002\u6CB9\u65AD\u3067\u304D\u306A\u3044\u306A\u3002\u300D",
      playerGutter: "\u300C\u304A\u3063\u3068\u3001\u5C11\u3057\u529B\u307F\u3059\u304E\u305F\u307F\u305F\u3044\u3060\u306D\u3002\u300D",
      playerMiss: "\u300C\u60DC\u3057\u3044\u3001\u30D4\u30F3\u3092\u5916\u3057\u305F\u306D\u3002\u6B21\u306F\u51B7\u9759\u306B\u3044\u3053\u3046\u3002\u300D",
      cpuStrike: "\u300C\u8A08\u7B97\u901A\u308A\uFF01\u5B8C\u74A7\u306A\u30DD\u30B1\u30C3\u30C8\u3060\u3002\u300D",
      cpuSpare: "\u300C\u3088\u3057\u3001\u72D9\u3044\u901A\u308A\u306B\u3057\u3063\u304B\u308A\u62FE\u3048\u305F\u3088\u3002\u300D",
      cpuGutter: "\u300C\u3057\u307E\u3063\u305F\u2026\u30EA\u30EA\u30FC\u30B9\u304C\u5C11\u3057\u65E9\u3059\u304E\u305F\u304B\uFF01\u300D",
      cpuMiss: "\u300C\u3046\u3063\u3001\u30D4\u30F3\u3092\u304B\u3059\u3081\u305F\u304B\u2026\u60DC\u3057\u3044\u30DF\u30B9\u3060\u3002\u300D",
      cpuLowFrame: "\u300C\u3046\u30FC\u3093\u3001\u30EC\u30FC\u30F3\u306E\u30AA\u30A4\u30EB\u5909\u5316\u3092\u8AAD\u307F\u9055\u3048\u305F\u306A\u2026\u300D",
      playerWin: "\u300C\u5B8C\u6557\u3060\u3088\u3002\u30AD\u30DF\u306E\u5B89\u5B9A\u611F\u3001\u672C\u5F53\u306B\u898B\u4E8B\u3060\u3063\u305F\uFF01\u300D",
      cpuWin: "\u300C\u50D5\u306E\u52DD\u3061\u3060\u306D\u3002\u3044\u3044\u52DD\u8CA0\u3060\u3063\u305F\u3001\u307E\u305F\u6311\u6226\u3057\u3066\u304F\u308C\u3088\u3002\u300D",
      draw: "\u300C\u540C\u70B9\u3068\u306F\u2026\uFF01\u304A\u4E92\u3044\u306B\u4E00\u6B69\u3082\u8B72\u3089\u306A\u3044\u540D\u52DD\u8CA0\u3060\u3063\u305F\u306D\uFF01\u300D"
    }
  },
  crimson: {
    id: "crimson",
    nameJa: "\u7D05\u57CE \u30EC\u30A4\u30B8",
    shortNameJa: "\u30EC\u30A4\u30B8",
    typeId: "speed",
    typeLabelJa: "\u30B9\u30D4\u30FC\u30C9\u578B",
    cutInPhraseJa: "\u525B\u901F\u30B9\u30C8\u30EC\u30FC\u30C8\uFF01",
    traitTitleJa: "\u6700\u901F\u30D6\u30EC\u30A4\u30AF",
    traitDescJa: "\u5168\u30AD\u30E3\u30E9\u6700\u901F\u306E\u525B\u901F\u7403\u3068\u92ED\u3044\u30AD\u30EC\u304C\u6B66\u5668\u3002\u9AD8\u901F\u30B9\u30A4\u30F3\u30B0\u3092\u5236\u3057\u3066\u30D4\u30F3\u3092\u4E00\u6C17\u306B\u5439\u304D\u98DB\u3070\u3059\u901F\u653B\u30B9\u30C8\u30E9\u30A4\u30AB\u30FC\uFF01",
    ballId: "sapphire",
    ballLabelJa: "\u30B5\u30D5\u30A1\u30A4\u30A2\uFF0814.5\u30DD\u30F3\u30C9\uFF09",
    accentHex: "#38bdf8",
    accentGlow: "rgba(56, 189, 248, 0.45)",
    fullbodyPath: "assets/sprites/bowlers/crimson/fullbody.png",
    frontThrowPath: "assets/sprites/bowlers/crimson/front_throw.png",
    expressionsPath: "assets/sprites/bowlers/crimson/expressions_4x1.png",
    sprite: {
      folder: "assets/sprites/bowlers/crimson",
      idlePath: "assets/sprites/bowlers/crimson/idle.png",
      throwSheetPath: "assets/sprites/bowlers/crimson/throw_sheet_8x4.png",
      sheetCols: 8,
      sheetRows: 4,
      frameCount: 29,
      fps: 12,
      idleAspect: 512 / 512,
      spriteHeightMeters: 1.72
    },
    stats: { power: 4, speed: 5, curve: 3, control: 3 },
    traits: {
      ballDensity: 1210,
      speedMult: 1.16,
      hookMult: 0.95,
      backendStartZ: -10.5,
      gaugeSpeedMult: 1.12,
      releaseErrMult: 1.04,
      pinImpactBoost: 1.06
    },
    quotes: {
      start: "\u300C\u3064\u3044\u3066\u3053\u3089\u308C\u308B\u304B\uFF1F\u4FFA\u306E\u525B\u901F\u7403\u3092\u898B\u305B\u3066\u3084\u308B\u3002\u300D",
      playerStrike: "\u300C\u307B\u3046\u2026\u3084\u308B\u3058\u3083\u306A\u3044\u304B\uFF01\u9762\u767D\u304F\u306A\u3063\u3066\u304D\u305F\u305C\uFF01\u300D",
      playerSpare: "\u300C\u30C1\u30C3\u3001\u7C98\u308B\u306A\u3002\u60AA\u304F\u306A\u3044\u30AB\u30D0\u30FC\u3060\u3002\u300D",
      playerGutter: "\u300C\u7518\u3044\u306A\u3002\u305D\u306E\u7A0B\u5EA6\u3058\u3083\u4FFA\u306B\u306F\u52DD\u3066\u306A\u3044\u305C\u3002\u300D",
      playerMiss: "\u300C\u30D5\u30C3\u3001\u5916\u3057\u305F\u306A\u3002\u72D9\u3044\u304C\u7518\u304B\u3063\u305F\u305C\u3002\u300D",
      cpuStrike: "\u300C\u30D5\u30C3\u3001\u30B9\u30D4\u30FC\u30C9\u3067\u7C89\u7815\u3060\uFF01\u300D",
      cpuSpare: "\u300C\u3053\u306E\u7A0B\u5EA6\u3001\u9020\u4F5C\u3082\u306A\u3044\u3002\u300D",
      cpuGutter: "\u300C\u30AF\u30BD\u30C3\u2026\u529B\u307F\u3059\u304E\u305F\u304B\uFF01\u300D",
      cpuMiss: "\u300C\u30C1\u30C3\u2026\u629C\u3051\u305F\u304B\uFF01\u300D",
      cpuLowFrame: "\u300C\u30C1\u30C3\u3001\u30D4\u30F3\u304C\u7C98\u308A\u3084\u304C\u3063\u305F\u306A\u2026\u300D",
      playerWin: "\u300C\u2026\u8A8D\u3081\u308B\u3088\u3001\u304A\u524D\u306E\u52DD\u3061\u3060\u3002\u6B21\u306F\u3082\u3063\u3068\u901F\u3044\u7403\u3067\u6C7A\u3081\u308B\u3002\u300D",
      cpuWin: "\u300C\u30D5\u30C3\u3001\u4FFA\u306E\u30B9\u30D4\u30FC\u30C9\u306B\u306F\u8FFD\u3044\u3064\u3051\u306A\u304B\u3063\u305F\u306A\u3002\u518D\u6226\u306F\u3044\u3064\u3067\u3082\u53D7\u3051\u3066\u3084\u308B\u3002\u300D",
      draw: "\u300C\u5F15\u304D\u5206\u3051\u304B\u2026\u9762\u767D\u3044\u3002\u6C7A\u7740\u306F\u6B21\u306E\u30B2\u30FC\u30E0\u3067\u3064\u3051\u3088\u3046\u305C\u3002\u300D"
    }
  },
  rival: {
    id: "rival",
    nameJa: "\u8C6A\u8155 \u30B1\u30F3\u30B8",
    shortNameJa: "\u30B1\u30F3\u30B8",
    typeId: "power",
    typeLabelJa: "\u30D1\u30EF\u30FC\u578B",
    cutInPhraseJa: "\u8C6A\u8155\u30B9\u30C8\u30E9\u30A4\u30AF\uFF01",
    traitTitleJa: "\u30D8\u30D3\u30FC\u30D4\u30F3\u30AD\u30E3\u30EA\u30FC",
    traitDescJa: "16\u30DD\u30F3\u30C9\u7D1A\u306E\u91CD\u91CF\u30DC\u30FC\u30EB\u3067\u5F37\u70C8\u306A\u30D4\u30F3\u30A2\u30AF\u30B7\u30E7\u30F3\uFF01\u591A\u5C11\u306E\u30BA\u30EC\u3082\u5727\u5012\u7684\u306A\u30D1\u30EF\u30FC\u3067\u5F3E\u304D\u98DB\u3070\u3059\u8C6A\u8155\u6D3E\uFF01",
    ballId: "emerald",
    ballLabelJa: "\u30A8\u30E1\u30E9\u30EB\u30C9\uFF0816\u30DD\u30F3\u30C9\uFF09",
    accentHex: "#2ec4b6",
    accentGlow: "rgba(46, 196, 182, 0.45)",
    fullbodyPath: "assets/sprites/bowlers/rival/fullbody.png",
    frontThrowPath: "assets/sprites/bowlers/rival/front_throw.png",
    expressionsPath: "assets/sprites/bowlers/rival/expressions_4x1.png",
    sprite: {
      folder: "assets/sprites/bowlers/rival",
      idlePath: "assets/sprites/bowlers/rival/idle.png",
      throwSheetPath: "assets/sprites/bowlers/rival/throw_sheet_8x4.png",
      sheetCols: 8,
      sheetRows: 4,
      frameCount: 28,
      fps: 12,
      idleAspect: 256 / 512,
      spriteHeightMeters: 1.76,
      throwEndFrame: 22
    },
    stats: { power: 5, speed: 4, curve: 2, control: 3 },
    traits: {
      ballDensity: 1580,
      speedMult: 1.04,
      hookMult: 0.92,
      backendStartZ: -9.8,
      gaugeSpeedMult: 1.03,
      releaseErrMult: 1.08,
      pinImpactBoost: 1.28
    },
    quotes: {
      start: "\u300C\u52DD\u8CA0\u3060\uFF01\u4FFA\u306E\u8C6A\u8155\u30B9\u30C8\u30E9\u30A4\u30AF\u3001\u898B\u305B\u3066\u3084\u308B\u305C\uFF01\u300D",
      playerStrike: "\u300C\u3046\u308F\u3063\u3001\u30DE\u30B8\u304B\u3088\uFF01\uFF1F\u5B8C\u74A7\u306A\u30DD\u30B1\u30C3\u30C8\u3058\u3083\u306A\u3044\u304B\uFF01\u300D",
      playerSpare: "\u300C\u304F\u3063\u3001\u3057\u3076\u3068\u3044\u306A\uFF01\u3061\u3083\u3093\u3068\u62FE\u3063\u3066\u304F\u308B\u304B\uFF01\u300D",
      playerGutter: "\u300C\u304A\u3063\u3068\u3001\u30AC\u30BF\u30FC\u304B\uFF1F\u7DCA\u5F35\u3057\u3066\u308B\u306E\u304B\u3088\uFF01\u300D",
      playerMiss: "\u300C\u304A\u3063\u3068\u3001\u30DF\u30B9\u304B\uFF01\u30D4\u30F3\u3092\u7D20\u901A\u308A\u3057\u3061\u307E\u3063\u305F\u306A\uFF01\u300D",
      cpuStrike: "\u300C\u3088\u3063\u3057\u3083\u3042\uFF01\u3053\u308C\u304C\u4FFA\u306E\u5B9F\u529B\u3060\u305C\uFF01\u300D",
      cpuSpare: "\u300C\u3075\u3045\u3001\u304D\u3063\u3061\u308A\u30AB\u30D0\u30FC\u3057\u305F\u305C\uFF01\u300D",
      cpuGutter: "\u300C\u306A\u3063\u2026\uFF01\uFF1F\u624B\u304C\u6ED1\u3063\u305F\u3060\u3051\u3060\u305E\uFF01\u300D",
      cpuMiss: "\u300C\u3046\u308F\u3063\u3001\u30D4\u30F3\u3092\u5916\u3057\u3061\u307E\u3063\u305F\u2026\uFF01\u300D",
      cpuLowFrame: "\u300C\u3061\u304F\u3057\u3087\u3046\u2026\u30EC\u30FC\u30F3\u306E\u30AA\u30A4\u30EB\u304C\u8AAD\u3081\u306A\u304B\u3063\u305F\uFF01\u300D",
      playerWin: "\u300C\u304F\u305D\u3063\u3001\u5B8C\u5168\u306B\u3084\u3089\u308C\u305F\u305C\u2026\uFF01\u6B21\u306F\u7D76\u5BFE\u30EA\u30D9\u30F3\u30B8\u3057\u3066\u3084\u308B\u304B\u3089\u306A\uFF01\u300D",
      cpuWin: "\u300C\u306F\u306F\u3063\uFF01\u4FFA\u306E\u52DD\u3061\u3060\u305C\uFF01\u6094\u3057\u304B\u3063\u305F\u3089\u3082\u3046\u4E00\u6226\u3069\u3046\u3060\uFF1F\u300D",
      draw: "\u300C\u30DE\u30B8\u304B\u3088\u3001\u540C\u70B9\uFF01\uFF1F\u6700\u9AD8\u306B\u71B1\u3044\u52DD\u8CA0\u3060\u3063\u305F\u305C\uFF01\u300D"
    }
  },
  curve: {
    id: "curve",
    nameJa: "\u661F\u91CE \u30E6\u30CA",
    shortNameJa: "\u30E6\u30CA",
    typeId: "curve",
    typeLabelJa: "\u30AB\u30FC\u30D6\u578B",
    cutInPhraseJa: "\u9B54\u7403\u30AB\u30FC\u30D6\uFF01",
    traitTitleJa: "\u9AD8\u56DE\u8EE2\u30D5\u30C3\u30AF",
    traitDescJa: "\u5F37\u70C8\u306A\u30B9\u30D4\u30F3\u3067\u30EC\u30FC\u30F3\u5965\u304B\u3089\u5927\u304D\u304F\u66F2\u304C\u308A\u8FBC\u3080\u9B54\u7403\u30AB\u30FC\u30D6\uFF01\u6DF1\u3044\u30DD\u30B1\u30C3\u30C8\u89D2\u5EA6\u3067\u30B9\u30C8\u30E9\u30A4\u30AF\u3092\u91CF\u7523\u3059\u308B\u6280\u5DE7\u6D3E\uFF01",
    ballId: "ruby",
    ballLabelJa: "\u30EB\u30D3\u30FC\uFF0814\u30DD\u30F3\u30C9\uFF09",
    accentHex: "#ff4d6d",
    accentGlow: "rgba(255, 77, 109, 0.45)",
    fullbodyPath: "assets/sprites/bowlers/curve/fullbody.png",
    frontThrowPath: "assets/sprites/bowlers/curve/front_throw.png",
    expressionsPath: "assets/sprites/bowlers/curve/expressions_4x1.png",
    sprite: {
      folder: "assets/sprites/bowlers/curve",
      idlePath: "assets/sprites/bowlers/curve/idle.png",
      throwSheetPath: "assets/sprites/bowlers/curve/throw_sheet_8x4.png",
      sheetCols: 8,
      sheetRows: 4,
      frameCount: 27,
      fps: 12,
      idleAspect: 256 / 512,
      spriteHeightMeters: 1.66,
      throwEndFrame: 22
    },
    stats: { power: 3, speed: 3, curve: 5, control: 4 },
    traits: {
      ballDensity: 1220,
      speedMult: 0.95,
      hookMult: 1.65,
      backendStartZ: -8,
      gaugeSpeedMult: 0.95,
      releaseErrMult: 0.94,
      pinImpactBoost: 1.04
    },
    quotes: {
      start: "\u300C\u3088\u308D\u3057\u304F\u306D\uFF01\u308F\u305F\u3057\u306E\u83EF\u9E97\u306A\u30AB\u30FC\u30D6\u3001\u898B\u3068\u308C\u3061\u3083\u30C0\u30E1\u3060\u3088\uFF1F\u300D",
      playerStrike: "\u300C\u3048\u3063\u3001\u3059\u3054\u30FC\u3044\uFF01\u8CA0\u3051\u3066\u3089\u308C\u306A\u3044\u306D\uFF01\u300D",
      playerSpare: "\u300C\u304A\u3063\u3001\u30CA\u30A4\u30B9\u30B9\u30DA\u30A2\uFF01\u3084\u308B\u3058\u3083\u3093\uFF01\u300D",
      playerGutter: "\u300C\u3042\u3089\u3089\u3001\u30AC\u30BF\u30FC\uFF1F\u30EA\u30E9\u30C3\u30AF\u30B9\u3001\u30EA\u30E9\u30C3\u30AF\u30B9\uFF01\u300D",
      playerMiss: "\u300C\u3042\u3061\u3083\u30FC\u3001\u60DC\u3057\u3044\u30DF\u30B9\uFF01\u30D4\u30F3\u3092\u907F\u3051\u3061\u3083\u3063\u305F\u306D\uFF01\u300D",
      cpuStrike: "\u300C\u3084\u3063\u305F\u3041\uFF01\u5B8C\u74A7\u306A\u30D5\u30C3\u30AF\u3067\u30B9\u30C8\u30E9\u30A4\u30AF\uFF01\u300D",
      cpuSpare: "\u300C\u3075\u3075\u3063\u3001\u30D0\u30C3\u30C1\u30EA\u56DE\u53CE\u5B8C\u4E86\uFF01\u300D",
      cpuGutter: "\u300C\u304D\u3083\u3063\uFF01\uFF1F\u66F2\u304C\u308A\u3059\u304E\u3061\u3083\u3063\u305F\u304B\u3082\uFF01\u300D",
      cpuMiss: "\u300C\u3048\u30FC\u3063\u3001\u30D4\u30F3\u3092\u3059\u308A\u629C\u3051\u3061\u3083\u3063\u305F\u3088\u301C\uFF01\u300D",
      cpuLowFrame: "\u300C\u3080\u3045\u301C\u3001\u3042\u3068\u4E00\u672C\u3060\u3063\u305F\u306E\u306B\u6094\u3057\u3044\u306A\u3041\uFF01\u300D",
      playerWin: "\u300C\u8CA0\u3051\u3061\u3083\u3063\u305F\u301C\uFF01\u3067\u3082\u3059\u3063\u3054\u304F\u697D\u3057\u304B\u3063\u305F\u3088\u3001\u307E\u305F\u52DD\u8CA0\u3057\u3088\u3063\uFF01\u300D",
      cpuWin: "\u300C\u3084\u3063\u305F\u3041\u3001\u308F\u305F\u3057\u306E\u52DD\u3061\uFF01\u30AB\u30FC\u30D6\u306E\u30AD\u30EC\u3001\u30D0\u30C3\u30C1\u30EA\u3060\u3063\u305F\u3067\u3057\u3087\uFF1F\u300D",
      draw: "\u300C\u308F\u3041\u3001\u3074\u3063\u305F\u308A\u540C\u70B9\uFF01\u3059\u3054\u3044\u63A5\u6226\u3060\u3063\u305F\u306D\uFF01\u300D"
    }
  }
};
function cloneCharacter(c) {
  return {
    ...c,
    sprite: { ...c.sprite },
    stats: { ...c.stats },
    traits: { ...c.traits },
    quotes: { ...c.quotes }
  };
}
var CHARACTERS = {
  classic: cloneCharacter(DEFAULT_CHARACTERS.classic),
  crimson: cloneCharacter(DEFAULT_CHARACTERS.crimson),
  rival: cloneCharacter(DEFAULT_CHARACTERS.rival),
  curve: cloneCharacter(DEFAULT_CHARACTERS.curve)
};
async function loadExternalCharactersConfig() {
  try {
    const res = await fetch("assets/characters.json", { cache: "no-cache" });
    if (!res.ok) return;
    const data = await res.json();
    if (!data?.characters || typeof data.characters !== "object") return;
    const ids = ["classic", "crimson", "rival", "curve"];
    for (const id of ids) {
      const override = data.characters[id];
      if (!override || typeof override !== "object") continue;
      const target = CHARACTERS[id];
      if (typeof override.nameJa === "string") target.nameJa = override.nameJa;
      if (typeof override.shortNameJa === "string") target.shortNameJa = override.shortNameJa;
      if (typeof override.typeLabelJa === "string") target.typeLabelJa = override.typeLabelJa;
      if (typeof override.cutInPhraseJa === "string") target.cutInPhraseJa = override.cutInPhraseJa;
      if (typeof override.traitTitleJa === "string") target.traitTitleJa = override.traitTitleJa;
      if (typeof override.traitDescJa === "string") target.traitDescJa = override.traitDescJa;
      if (typeof override.ballLabelJa === "string") target.ballLabelJa = override.ballLabelJa;
      if (typeof override.accentHex === "string") target.accentHex = override.accentHex;
      if (typeof override.accentGlow === "string") target.accentGlow = override.accentGlow;
      const rawBase = ["assets", "sprites", "bowlers", id].join("/");
      if (typeof override.fullbodyPath === "string" && override.fullbodyPath !== `${rawBase}/fullbody.png`) {
        target.fullbodyPath = override.fullbodyPath;
      }
      if (typeof override.frontThrowPath === "string" && override.frontThrowPath !== `${rawBase}/front_throw.png`) {
        target.frontThrowPath = override.frontThrowPath;
      }
      if (typeof override.expressionsPath === "string" && override.expressionsPath !== `${rawBase}/expressions_4x1.png`) {
        target.expressionsPath = override.expressionsPath;
      }
      if (override.stats && typeof override.stats === "object") {
        target.stats = { ...target.stats, ...override.stats };
      }
      if (override.traits && typeof override.traits === "object") {
        target.traits = { ...target.traits, ...override.traits };
      }
      if (override.quotes && typeof override.quotes === "object") {
        target.quotes = { ...target.quotes, ...override.quotes };
      }
      if (override.sprite && typeof override.sprite === "object") {
        const nextSprite = { ...override.sprite };
        if (nextSprite.idlePath === `${rawBase}/idle.png`) {
          delete nextSprite.idlePath;
        }
        if (nextSprite.throwSheetPath === `${rawBase}/throw_sheet_8x4.png`) {
          delete nextSprite.throwSheetPath;
        }
        target.sprite = { ...target.sprite, ...nextSprite };
      }
    }
  } catch {
  }
}

// src/types.ts
var ALL_BOWLER_IDS = ["classic", "crimson", "rival", "curve"];
var ALL_DIFFICULTIES = ["easy", "normal", "hard"];
var DIFFICULTY_META = {
  easy: { labelJa: "\u30A4\u30FC\u30B8\u30FC", accentHex: "#2ec4b6" },
  normal: { labelJa: "\u30CE\u30FC\u30DE\u30EB", accentHex: "#ffd166" },
  hard: { labelJa: "\u30CF\u30FC\u30C9", accentHex: "#ff4d6d" }
};
var BALL_STYLES = [
  {
    id: "ruby",
    nameJa: "\u30EB\u30D3\u30FC\u30D5\u30EC\u30A2",
    texturePath: "assets/textures/ball_ruby.png",
    accentHex: "#e63946",
    weightKg: 6.5
  },
  {
    id: "sapphire",
    nameJa: "\u30B5\u30D5\u30A1\u30A4\u30A2\u30A6\u30A7\u30FC\u30D6",
    texturePath: "assets/textures/ball_sapphire.png",
    accentHex: "#00b4d8",
    weightKg: 6.6
  },
  {
    id: "emerald",
    nameJa: "\u30A8\u30E1\u30E9\u30EB\u30C9\u30B9\u30C8\u30FC\u30E0",
    texturePath: "assets/textures/ball_emerald.png",
    accentHex: "#2ec4b6",
    weightKg: 7.3
  },
  {
    id: "amethyst",
    nameJa: "\u30AE\u30E3\u30E9\u30AF\u30B7\u30FC\u30D0\u30A4\u30AA\u30EC\u30C3\u30C8",
    texturePath: "assets/textures/ball_amethyst.png",
    accentHex: "#9b5de5",
    weightKg: 6.8
  }
];

// src/bowlerSprites.ts
var BowlerSprite3D = class {
  group = new THREE.Group();
  mesh;
  material;
  textureLoader;
  textures = /* @__PURE__ */ new Map();
  currentId = "classic";
  animState = "idle";
  animTime = 0;
  currentSheetFrame = 1;
  baseZ = 2.65;
  throwStartZ = 2.3;
  throwProgress = 0;
  maxAnisotropy;
  onTextureLoaded;
  onInitTexture;
  constructor(textureLoader, onTextureLoaded, maxAnisotropy = 4, onInitTexture) {
    this.textureLoader = textureLoader;
    this.onTextureLoaded = onTextureLoaded;
    this.onInitTexture = onInitTexture;
    this.maxAnisotropy = Math.min(4, Math.max(1, maxAnisotropy));
    const geom = new THREE.PlaneGeometry(1, 1);
    geom.translate(0, 0.5, 0);
    this.material = new THREE.MeshBasicMaterial({
      transparent: true,
      alphaTest: 0.12,
      side: THREE.FrontSide,
      depthWrite: true
    });
    this.mesh = new THREE.Mesh(geom, this.material);
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
    this.group.add(this.mesh);
    this.setBowler("classic");
    this.group.position.set(0, 5e-3, this.baseZ);
  }
  getManifest(id) {
    return CHARACTERS[id].sprite;
  }
  bindMap(tex) {
    const hadMap = this.material.map !== null;
    if (this.material.map !== tex) {
      this.material.map = tex;
      if (!hadMap) {
        this.material.needsUpdate = true;
      }
    }
  }
  getOrLoadIdle(id) {
    let entry = this.textures.get(id);
    if (!entry) {
      entry = {};
      this.textures.set(id, entry);
    }
    if (!entry.idle) {
      const m = this.getManifest(id);
      const idleTex = this.textureLoader.load(m.idlePath, (loaded) => {
        const current = this.textures.get(id);
        if (!current || current.idle !== loaded) {
          loaded.dispose();
          return;
        }
        current.idleReady = true;
        this.onInitTexture?.(loaded);
        if (this.currentId === id && this.animState === "idle") {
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
  getOrLoadThrowSheet(id) {
    let entry = this.textures.get(id);
    if (!entry) {
      entry = {};
      this.textures.set(id, entry);
    }
    if (!entry.throwSheet) {
      const m = this.getManifest(id);
      const sheetTex = this.textureLoader.load(m.throwSheetPath, (loaded) => {
        const current = this.textures.get(id);
        if (!current || current.throwSheet !== loaded) {
          loaded.dispose();
          return;
        }
        current.throwSheetReady = true;
        this.onInitTexture?.(loaded);
        if (this.currentId === id && this.animState !== "idle") {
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
  preloadThrowSheet(id) {
    this.getOrLoadIdle(id);
    this.getOrLoadThrowSheet(id);
  }
  /** Dispose GPU textures for characters not participating in the current match. */
  retainOnly(activeIds) {
    const keep = new Set(activeIds);
    for (const [id, entry] of this.textures.entries()) {
      if (keep.has(id)) continue;
      if (entry.idle) {
        if (this.material.map === entry.idle) {
          this.material.map = null;
        }
        entry.idle.dispose();
        entry.idle = void 0;
        entry.idleReady = false;
      }
      if (entry.throwSheet) {
        if (this.material.map === entry.throwSheet) {
          this.material.map = null;
        }
        entry.throwSheet.dispose();
        entry.throwSheet = void 0;
        entry.throwSheetReady = false;
      }
      this.textures.delete(id);
    }
  }
  setBowler(id) {
    this.currentId = id;
    this.setAnimState("idle");
  }
  setPositionX(x) {
    this.group.position.x = x;
  }
  setFacingAngle(angleRad) {
    this.group.rotation.y = angleRad * 0.45;
  }
  setOpacity(opacity) {
    const clamped = Math.max(0, Math.min(1, opacity));
    const vis = clamped > 0.02;
    if (this.mesh.visible !== vis) {
      this.mesh.visible = vis;
    }
    if (Math.abs(this.material.opacity - clamped) > 4e-3) {
      this.material.opacity = clamped;
    }
  }
  setAnimState(state) {
    this.animState = state;
    this.animTime = 0;
    const manifest = this.getManifest(this.currentId);
    if (state === "idle") {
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
      if (entry?.throwSheetReady) {
        this.bindMap(sheetTex);
        this.mesh.scale.set(h, h, 1);
      } else {
        const idleTex = this.getOrLoadIdle(this.currentId);
        this.bindMap(idleTex);
        this.mesh.scale.set(h * manifest.idleAspect, h, 1);
      }
      if (state === "windup") {
        this.applySheetFrame(1);
      } else if (state === "throw") {
        this.throwStartZ = this.group.position.z;
        this.applySheetFrame(10);
      } else if (state === "followthrough") {
        const endFrame = manifest.throwEndFrame ?? manifest.frameCount - 2;
        this.applySheetFrame(endFrame);
      }
    }
  }
  setPendulumPhase(normalizedPower) {
    if (this.animState !== "windup") return;
    const frame = Math.min(10, Math.max(1, Math.round(1 + normalizedPower * 9)));
    this.applySheetFrame(frame);
    this.group.position.z = this.baseZ - normalizedPower * 0.45;
  }
  update(dt) {
    const manifest = this.getManifest(this.currentId);
    if (this.animState === "idle") {
      this.animTime += dt;
      const breathe = 1 + Math.sin(this.animTime * 2.4) * 0.012;
      const h = manifest.spriteHeightMeters;
      this.mesh.scale.set(h * manifest.idleAspect, h * breathe, 1);
    } else if (this.animState === "throw") {
      this.animTime += dt;
      const startFrame = 10;
      const endFrame = manifest.throwEndFrame ?? manifest.frameCount - 1;
      const span = Math.max(1, endFrame - startFrame);
      const frac = Math.min(1, this.animTime / 0.65);
      this.throwProgress = frac;
      const frame = Math.min(endFrame, startFrame + Math.floor(frac * span));
      this.applySheetFrame(frame);
      this.group.position.z = THREE.MathUtils.lerp(this.throwStartZ, 0.55, frac);
      if (frac >= 1) {
        this.animState = "followthrough";
      }
    }
  }
  applySheetFrame(frameIdx) {
    const manifest = this.getManifest(this.currentId);
    const clamped = Math.max(0, Math.min(manifest.frameCount - 1, frameIdx));
    this.currentSheetFrame = clamped;
    const sheetTex = this.textures.get(this.currentId)?.throwSheet;
    if (!sheetTex) return;
    const col = clamped % manifest.sheetCols;
    const row = Math.floor(clamped / manifest.sheetCols);
    const u = col / manifest.sheetCols;
    const v = 1 - (row + 1) / manifest.sheetRows;
    sheetTex.offset.set(u, v);
  }
};

// src/physics.ts
import RAPIER from "@dimforge/rapier3d-compat";
import * as THREE2 from "three";
var LANE_WIDTH = 1.06;
var LANE_HALF_WIDTH = LANE_WIDTH / 2;
var GUTTER_WIDTH = 0.24;
var HEADPIN_Z = -18.29;
var PIN_DECK_END_Z = -19.65;
var PIN_SPACING = 0.3048;
var BALL_RADIUS = 0.109;
function getOfficialPinPositions() {
  const rowDz = PIN_SPACING * Math.sin(Math.PI / 3);
  const positions = [];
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
var BowlingPhysics = class _BowlingPhysics {
  world;
  ballBody;
  ballCollider;
  pins = [];
  pinCoords = getOfficialPinPositions();
  ballReleased = false;
  ballInGutter = false;
  ballEnteredPit = false;
  gutterNotified = false;
  pinHitNotified = false;
  pocketNotified = false;
  backstopNotified = false;
  hookSpinStrength = 0;
  // signed lateral hook force on dry backend
  activeBackendStartZ = -9.5;
  activePinImpactBoost = 1;
  ballPosCache = new THREE2.Vector3();
  ballQuatCache = new THREE2.Quaternion();
  pinPosesCache = [];
  currentDt = 1 / 60;
  currentBallDensity = 1250;
  standingCountCache = 10;
  activeCountCache = 10;
  pinsSettledCache = true;
  initialized = false;
  scratchVec = { x: 0, y: 0, z: 0 };
  scratchQuat = { x: 0, y: 0, z: 0, w: 1 };
  isReady() {
    return this.initialized;
  }
  async init() {
    if (this.initialized) return;
    await RAPIER.init();
    this.world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
    this.currentDt = 1 / 60;
    this.world.integrationParameters.dt = this.currentDt;
    this.buildStaticLane();
    this.createBallBody();
    this.createPins();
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
  buildStaticLane() {
    const laneLen = 24.15;
    const laneCenterZ = (4.5 + PIN_DECK_END_Z) / 2;
    const laneBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.fixed().setTranslation(0, -0.1, laneCenterZ)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(LANE_HALF_WIDTH, 0.1, laneLen / 2).setFriction(0.11).setRestitution(0.15),
      laneBody
    );
    for (const sign of [-1, 1]) {
      const gx = sign * (LANE_HALF_WIDTH + GUTTER_WIDTH * 0.5);
      const gFloor = this.world.createRigidBody(
        RAPIER.RigidBodyDesc.fixed().setTranslation(gx, -0.175, -9.8)
      );
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(GUTTER_WIDTH * 0.52, 0.08, 10.6).setFriction(0.14).setRestitution(0.1),
        gFloor
      );
      const outerX = sign * (LANE_HALF_WIDTH + GUTTER_WIDTH + 0.04);
      const wall = this.world.createRigidBody(
        RAPIER.RigidBodyDesc.fixed().setTranslation(outerX, 0.18, -9.8)
      );
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.05, 0.42, 11.2).setFriction(0.2).setRestitution(0.25),
        wall
      );
    }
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
    for (const sign of [-1, 1]) {
      const kickX = sign * (LANE_HALF_WIDTH + GUTTER_WIDTH + 0.02);
      const kb = this.world.createRigidBody(
        RAPIER.RigidBodyDesc.fixed().setTranslation(kickX, 0.25, -19.2)
      );
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.05, 0.5, 2.2).setFriction(0.25).setRestitution(0.45),
        kb
      );
    }
  }
  createBallBody() {
    const desc = RAPIER.RigidBodyDesc.dynamic().setTranslation(0, BALL_RADIUS + 5e-3, 1.4).setLinearDamping(0.03).setAngularDamping(0.08);
    this.ballBody = this.world.createRigidBody(desc);
    this.ballCollider = this.world.createCollider(
      RAPIER.ColliderDesc.ball(BALL_RADIUS).setDensity(1250).setFriction(0.14).setRestitution(0.22),
      this.ballBody
    );
    this.ballBody.setBodyType(RAPIER.RigidBodyType.KinematicPositionBased, true);
  }
  createPins() {
    this.pins = [];
    for (let i = 0; i < this.pinCoords.length; i++) {
      const { x, z } = this.pinCoords[i];
      const body = this.world.createRigidBody(
        RAPIER.RigidBodyDesc.dynamic().setTranslation(x, 2e-3, z).setLinearDamping(0.08).setAngularDamping(0.16)
      );
      this.world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.075, 0.054).setTranslation(0, 0.075, 0).setMass(1.15).setFriction(0.32).setRestitution(0.42),
        body
      );
      this.world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.11, 0.034).setTranslation(0, 0.26, 0).setMass(0.38).setFriction(0.28).setRestitution(0.45),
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
        wasStanding: true
      });
      this.pinPosesCache.push({
        index: i,
        standing: true,
        active: true,
        position: new THREE2.Vector3(x, 2e-3, z),
        quaternion: new THREE2.Quaternion()
      });
    }
  }
  resetAllPins() {
    this.standingCountCache = this.pins.length;
    this.activeCountCache = this.pins.length;
    this.pinsSettledCache = true;
    const zVec = this.scratchVec;
    const idQ = this.scratchQuat;
    idQ.x = 0;
    idQ.y = 0;
    idQ.z = 0;
    idQ.w = 1;
    for (let i = 0; i < this.pins.length; i++) {
      const p = this.pins[i];
      p.active = true;
      p.prevVx = 0;
      p.prevVy = 0;
      p.prevVz = 0;
      p.wasStanding = true;
      p.body.setEnabled(true);
      zVec.x = p.initialX;
      zVec.y = 2e-3;
      zVec.z = p.initialZ;
      p.body.setTranslation(zVec, true);
      p.body.setRotation(idQ, true);
      zVec.x = 0;
      zVec.y = 0;
      zVec.z = 0;
      p.body.setLinvel(zVec, true);
      p.body.setAngvel(zVec, true);
      p.body.sleep();
      const out = this.pinPosesCache[i];
      out.active = true;
      out.standing = true;
      out.position.set(p.initialX, 2e-3, p.initialZ);
      out.quaternion.set(0, 0, 0, 1);
    }
  }
  clearFallenPinsOnly() {
    let activeCount = 0;
    let standingCount = 0;
    const zVec = this.scratchVec;
    const idQ = this.scratchQuat;
    idQ.x = 0;
    idQ.y = 0;
    idQ.z = 0;
    idQ.w = 1;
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
        zVec.x = p.initialX;
        zVec.y = -5;
        zVec.z = p.initialZ;
        p.body.setTranslation(zVec, false);
        out.active = false;
        out.standing = false;
      } else {
        activeCount++;
        standingCount++;
        p.wasStanding = true;
        zVec.x = p.initialX;
        zVec.y = 2e-3;
        zVec.z = p.initialZ;
        p.body.setTranslation(zVec, true);
        p.body.setRotation(idQ, true);
        zVec.x = 0;
        zVec.y = 0;
        zVec.z = 0;
        p.body.setLinvel(zVec, true);
        p.body.setAngvel(zVec, true);
        p.body.sleep();
        out.active = true;
        out.standing = true;
        out.position.set(p.initialX, 2e-3, p.initialZ);
        out.quaternion.set(0, 0, 0, 1);
      }
    }
    this.activeCountCache = activeCount;
    this.standingCountCache = standingCount;
    this.pinsSettledCache = true;
  }
  placeBallAtReady(x, z = 1.65) {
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
    idQ.x = 0;
    idQ.y = 0;
    idQ.z = 0;
    idQ.w = 1;
    this.ballBody.setBodyType(RAPIER.RigidBodyType.KinematicPositionBased, true);
    v.x = x;
    v.y = BALL_RADIUS + 4e-3;
    v.z = z;
    this.ballBody.setTranslation(v, true);
    this.ballBody.setRotation(idQ, true);
    v.x = 0;
    v.y = 0;
    v.z = 0;
    this.ballBody.setLinvel(v, true);
    this.ballBody.setAngvel(v, true);
    this.ballPosCache.set(x, BALL_RADIUS + 4e-3, z);
    this.ballQuatCache.set(0, 0, 0, 1);
  }
  /**
   * Computes realistic pendulum release momentum:
   *   v_pendulum = sqrt(2 * g * L * (1 - cos(theta_max)))
   * scaled cleanly to realistic bowling release speeds (5.2 - 10.6 m/s ≈ 19 - 38 km/h).
   */
  launchBall(params) {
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
    const clampedPower = Math.max(0.18, Math.min(1, params.power));
    const maxAngle = (0.35 + clampedPower * 1.35) * Math.PI * 0.5;
    const rawPendulumSpeed = Math.sqrt(2 * g * armLen * (1 - Math.cos(maxAngle)));
    const speedMult = params.speedMult ?? 1;
    const releaseSpeed = (4.6 + rawPendulumSpeed * 1.25) * speedMult;
    if (this.ballCollider && typeof params.ballDensity === "number" && params.ballDensity !== this.currentBallDensity) {
      this.currentBallDensity = params.ballDensity;
      this.ballCollider.setDensity(params.ballDensity);
    }
    this.activeBackendStartZ = params.backendStartZ ?? -9.5;
    this.activePinImpactBoost = params.pinImpactBoost ?? 1;
    const releaseErrMult = params.releaseErrMult ?? 1;
    const timingAngleErr = params.releaseOffset * 0.055 * releaseErrMult;
    const finalAngle = params.angleRad + timingAngleErr;
    const vx = Math.sin(finalAngle) * releaseSpeed;
    const vz = -Math.cos(finalAngle) * releaseSpeed;
    const baseHook = params.hookMode === "left" ? -1 : params.hookMode === "right" ? 1 : 0;
    const hookMult = params.hookMult ?? 1;
    this.hookSpinStrength = baseHook * (1.25 + clampedPower * 1.15) * hookMult;
    const v = this.scratchVec;
    this.ballBody.setBodyType(RAPIER.RigidBodyType.Dynamic, true);
    v.x = params.startX;
    v.y = BALL_RADIUS + 6e-3;
    v.z = 0.15;
    this.ballBody.setTranslation(v, true);
    v.x = vx;
    v.y = -0.05;
    v.z = vz;
    this.ballBody.setLinvel(v, true);
    v.x = vz / BALL_RADIUS;
    v.y = -this.hookSpinStrength * 4.5;
    v.z = -this.hookSpinStrength * 6;
    this.ballBody.setAngvel(v, true);
    this.ballPosCache.set(params.startX, BALL_RADIUS + 6e-3, 0.15);
    return releaseSpeed;
  }
  pinsWokenForRoll = false;
  pinClacksCache = [];
  stepEventsCache = {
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
    ballPos: new THREE2.Vector3(),
    ballQuat: new THREE2.Quaternion()
  };
  isNearPinDeck() {
    return this.pinsWokenForRoll || this.pinHitNotified;
  }
  isBallInGutter() {
    return this.ballInGutter;
  }
  /** Fast allocation-free upright check: y-component of (0,1,0) rotated by quaternion q is 1 - 2*(qx^2 + qz^2). */
  static isPoseStanding(tx, ty, tz, qx, qz) {
    if (ty < -0.12 || tz < PIN_DECK_END_Z - 0.35 || Math.abs(tx) > LANE_HALF_WIDTH + 0.1) {
      return false;
    }
    const upY = 1 - 2 * (qx * qx + qz * qz);
    return upY > 0.72;
  }
  stepFixed(dt = 1 / 60) {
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
      if (!this.ballEnteredPit && pos.z <= PIN_DECK_END_Z) {
        this.ballEnteredPit = true;
      }
      if (!this.ballInGutter && !this.ballEnteredPit && !this.pinHitNotified && Math.abs(pos.x) > LANE_HALF_WIDTH + 0.015 && pos.z < -0.2 && pos.z > PIN_DECK_END_Z) {
        this.ballInGutter = true;
        if (!this.gutterNotified) {
          this.gutterNotified = true;
          enteredGutter = true;
        }
      }
      if (!this.ballInGutter && Math.abs(this.hookSpinStrength) > 0.01 && pos.z < this.activeBackendStartZ && pos.z > HEADPIN_Z - 0.4) {
        const backendSpan = Math.max(3.5, Math.abs(HEADPIN_Z - this.activeBackendStartZ) - 1.5);
        const backendFactor = Math.min(1, (-pos.z - Math.abs(this.activeBackendStartZ)) / backendSpan);
        const lateralForce = this.hookSpinStrength * backendFactor * 1.45;
        this.scratchVec.x = lateralForce * dt;
        this.scratchVec.y = 0;
        this.scratchVec.z = 0;
        this.ballBody.applyImpulse(this.scratchVec, true);
      }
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
      if (!this.pocketNotified && !this.ballInGutter && pos.z <= HEADPIN_Z + 2.2 && pos.z >= HEADPIN_Z - 0.25 && Math.abs(pos.x) < 0.4 && this.standingCountCache >= 3) {
        this.pocketNotified = true;
        enteredPocketWindow = true;
      }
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
            if (this.activePinImpactBoost > 1.02) {
              const boost = this.activePinImpactBoost - 1;
              this.scratchVec.x = vel.x * boost * 0.55;
              this.scratchVec.y = 0;
              this.scratchVec.z = vel.z * boost * 0.65;
              this.ballBody.applyImpulse(this.scratchVec, true);
            }
            break;
          }
        }
      }
      if (!this.backstopNotified && pos.z <= PIN_DECK_END_Z - 1.15) {
        this.backstopNotified = true;
        hitBackstop = true;
      }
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
    if (Math.abs(dt - this.currentDt) > 1e-6) {
      this.currentDt = dt;
      this.world.integrationParameters.dt = dt;
    }
    this.world.step();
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
          pinClacks.push(Math.max(0.22, Math.min(1, (dv - 1) / 5.2)));
        }
        p.prevVx = pv.x;
        p.prevVy = pv.y;
        p.prevVz = pv.z;
        const standing = _BowlingPhysics.isPoseStanding(t.x, t.y, t.z, q.x, q.z);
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
  isPinStanding(p) {
    if (!p.active) return false;
    const t = p.body.translation();
    const q = p.body.rotation();
    return _BowlingPhysics.isPoseStanding(t.x, t.y, t.z, q.x, q.z);
  }
  countStandingPins() {
    return this.standingCountCache;
  }
  countActivePins() {
    return this.activeCountCache;
  }
  arePinsSettled() {
    return this.pinsSettledCache;
  }
  getBallPosition() {
    return this.ballPosCache;
  }
  getBallQuaternion() {
    return this.ballQuatCache;
  }
  getPinPoses() {
    return this.pinPosesCache;
  }
};

// src/alleyScene.ts
var SPARK_POOL_SIZE = 16;
var AlleyScene = class {
  // 0 = up, 1 = down
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE3.WebGLRenderer({
      canvas,
      alpha: false,
      antialias: (window.devicePixelRatio || 1) < 2,
      stencil: false,
      powerPreference: "high-performance"
    });
    this.renderer.outputColorSpace = THREE3.SRGBColorSpace;
    this.renderer.toneMapping = THREE3.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    const isSoft = this.isSoftwareWebGL();
    if (isSoft) {
      this.qualityMode = "light";
    }
    const shadowsOn = !isSoft && !this.titleLightweight;
    this.renderer.shadowMap.enabled = shadowsOn;
    this.renderer.shadowMap.type = THREE3.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = shadowsOn;
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    this.camera = new THREE3.PerspectiveCamera(46, w / Math.max(1, h), 0.1, 65);
    this.camera.position.set(0, 1.65, 5.2);
    this.camera.lookAt(0, 0.45, -14.5);
    this.applyPixelRatio(w, h);
    this.renderer.setSize(w, h, false);
    this.scene.background = new THREE3.Color(856868);
    this.scene.fog = new THREE3.FogExp2(856868, 0.017);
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
  canvas;
  scene = new THREE3.Scene();
  camera;
  renderer;
  bowlerSprite;
  textureLoader = new THREE3.TextureLoader();
  gltfLoader = new GLTFLoader();
  ballMesh;
  ballMaterial;
  ballTextures = /* @__PURE__ */ new Map();
  pinInstancedMeshes = [];
  pinLocalMatrices = [];
  pinTmpMatrix = new THREE3.Matrix4();
  pinFinalMatrix = new THREE3.Matrix4();
  pinZeroMatrix = new THREE3.Matrix4().makeScale(0, 0, 0);
  pinUnitScale = new THREE3.Vector3(1, 1, 1);
  sweepBar;
  aimArrowGroup = new THREE3.Group();
  overheadNeonStrip;
  laneLedMat;
  neonFlash = 0;
  celebrationLightTimer = 0;
  celebrationLightKind = "strike";
  dirLight;
  hemiLight;
  laneMat;
  dirty = true;
  onDirtyCallback = null;
  titleLightweight = true;
  sparkPool = [];
  activeSparkCount = 0;
  qualityMode = "standard";
  camMode = "title";
  camPosTarget = new THREE3.Vector3(0, 1.55, 5.2);
  camLookTarget = new THREE3.Vector3(0, 0.45, -14);
  camLookCurrent = new THREE3.Vector3(0, 0.45, -14);
  shakeIntensity = 0;
  shakeDecay = 0.24;
  shakePhase = 0;
  sweepAnim = 0;
  isSoftwareWebGL() {
    try {
      const gl = this.renderer.getContext();
      const dbg = gl.getExtension("WEBGL_debug_renderer_info");
      if (!dbg) return false;
      const rendererStr = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "");
      return /swiftshader|llvmpipe|software|basic render/i.test(rendererStr);
    } catch {
      return false;
    }
  }
  setOnDirtyCallback(cb) {
    this.onDirtyCallback = cb;
  }
  markDirty() {
    this.dirty = true;
    if (this.onDirtyCallback) {
      this.onDirtyCallback();
    }
  }
  consumeDirty() {
    if (!this.dirty) return false;
    this.dirty = false;
    return true;
  }
  applyPixelRatio(_w, _h) {
    const rawDpr = window.devicePixelRatio || 1;
    if (this.qualityMode === "light") {
      this.renderer.setPixelRatio(Math.min(rawDpr, 0.85));
      return;
    }
    const cap = this.titleLightweight ? 1 : 1.5;
    this.renderer.setPixelRatio(Math.min(rawDpr, cap));
  }
  setTitleLightweight(enabled) {
    if (this.titleLightweight === enabled) return;
    this.titleLightweight = enabled;
    const isLight = this.qualityMode === "light";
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
  setQualityMode(mode) {
    this.qualityMode = mode;
    const isLight = mode === "light";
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
  getQualityMode() {
    return this.qualityMode;
  }
  requestShadowUpdate() {
    if (this.renderer.shadowMap.enabled) {
      this.renderer.shadowMap.needsUpdate = true;
    }
  }
  convertToLightweightMaterial(src, emissiveLiftHex, emissiveLiftIntensity = 0) {
    const std = src;
    const color = std.color ? std.color.clone() : new THREE3.Color(16777215);
    const hasEmissive = std.emissive && (std.emissive.r > 0.01 || std.emissive.g > 0.01 || std.emissive.b > 0.01) || emissiveLiftHex !== void 0;
    const emissive = hasEmissive ? std.emissive && (std.emissive.r > 0.01 || std.emissive.g > 0.01 || std.emissive.b > 0.01) ? std.emissive.clone() : new THREE3.Color(emissiveLiftHex ?? 0) : new THREE3.Color(0);
    const emissiveIntensity = std.emissive && (std.emissive.r > 0.01 || std.emissive.g > 0.01 || std.emissive.b > 0.01) ? std.emissiveIntensity ?? 1 : emissiveLiftIntensity;
    const roughness = typeof std.roughness === "number" ? std.roughness : 0.5;
    const shininess = Math.max(12, Math.round((1 - roughness) * 90));
    const mat = new THREE3.MeshPhongMaterial({
      color,
      map: std.map ?? null,
      emissive,
      emissiveIntensity,
      specular: new THREE3.Color(roughness < 0.35 ? 5592405 : 2236962),
      shininess,
      side: THREE3.FrontSide
    });
    return mat;
  }
  async loadModels() {
    const pinGltf = await this.gltfLoader.loadAsync("assets/models/bowling_pin.glb");
    const pinProto = pinGltf.scene;
    pinProto.updateMatrixWorld(true);
    const box = new THREE3.Box3().setFromObject(pinProto);
    const groundOffsetY = -box.min.y;
    const rootOffsetMatrix = new THREE3.Matrix4().makeTranslation(0, groundOffsetY, 0);
    this.pinInstancedMeshes = [];
    this.pinLocalMatrices = [];
    pinProto.traverse((obj) => {
      if (obj.isMesh) {
        const m = obj;
        const srcMat = Array.isArray(m.material) ? m.material[0] : m.material;
        const lightMat = this.convertToLightweightMaterial(srcMat, 2040362, 0.55);
        if (Array.isArray(m.material)) {
          for (const oldMat of m.material) oldMat.dispose();
        } else if (m.material) {
          m.material.dispose();
        }
        const inst = new THREE3.InstancedMesh(m.geometry, lightMat, 10);
        inst.castShadow = true;
        inst.receiveShadow = false;
        inst.frustumCulled = false;
        const localMat = rootOffsetMatrix.clone().multiply(m.matrixWorld);
        this.pinInstancedMeshes.push(inst);
        this.pinLocalMatrices.push(localMat);
        this.scene.add(inst);
      }
    });
    try {
      const retGltf = await this.gltfLoader.loadAsync("assets/models/ball_return.glb");
      const retModel = retGltf.scene;
      retModel.traverse((obj) => {
        if (obj.isMesh) {
          const m = obj;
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
      const rBox = new THREE3.Box3().setFromObject(retModel);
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
    }
    this.requestShadowUpdate();
    this.markDirty();
  }
  precompileShaders() {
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
    }
    this.ballMesh.visible = prevBallVis;
    this.aimArrowGroup.visible = prevAimVis;
    if (spark0) spark0.mesh.visible = prevSparkVis;
  }
  setupLighting() {
    const isLight = this.qualityMode === "light";
    const shadowsOn = !isLight && !this.titleLightweight;
    const hemi = new THREE3.HemisphereLight(16708572, 2241368, shadowsOn ? 2.15 : 2.4);
    this.hemiLight = hemi;
    this.scene.add(hemi);
    const dir = new THREE3.DirectionalLight(16774368, 2.85);
    dir.position.set(4.5, 11.5, 5.5);
    dir.castShadow = shadowsOn;
    dir.shadow.mapSize.set(256, 256);
    dir.shadow.camera.near = 2;
    dir.shadow.camera.far = 34;
    dir.shadow.camera.left = -2.2;
    dir.shadow.camera.right = 2.2;
    dir.shadow.camera.top = 6.5;
    dir.shadow.camera.bottom = -20.5;
    dir.shadow.bias = -12e-4;
    this.dirLight = dir;
    this.scene.add(dir);
  }
  createWallGlowTexture(hexColor) {
    const size = 64;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
    grad.addColorStop(0, hexColor);
    grad.addColorStop(0.35, hexColor + "88");
    grad.addColorStop(1, hexColor + "00");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE3.CanvasTexture(c);
    tex.colorSpace = THREE3.SRGBColorSpace;
    tex.generateMipmaps = false;
    tex.minFilter = THREE3.LinearFilter;
    return tex;
  }
  buildAlleyEnvironment() {
    const onTex = () => this.markDirty();
    const woodColor = this.textureLoader.load("assets/textures/lane_wood.png", onTex);
    woodColor.colorSpace = THREE3.SRGBColorSpace;
    woodColor.wrapS = THREE3.RepeatWrapping;
    woodColor.wrapT = THREE3.RepeatWrapping;
    woodColor.repeat.set(1, 14);
    woodColor.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
    const laneMat = new THREE3.MeshPhongMaterial({
      map: woodColor,
      specular: new THREE3.Color(3814700),
      shininess: 68
    });
    this.laneMat = laneMat;
    const sideLaneMat = new THREE3.MeshLambertMaterial({
      map: woodColor
    });
    const laneSpacing = LANE_WIDTH + GUTTER_WIDTH * 2 + 0.56;
    const laneLen = 24.4;
    const laneCenterZ = (4.6 + PIN_DECK_END_Z) / 2;
    const deckGeom = new THREE3.BoxGeometry(LANE_WIDTH, 0.12, laneLen);
    const foulGeom = new THREE3.PlaneGeometry(LANE_WIDTH + 0.02, 0.055);
    const foulMat = new THREE3.MeshBasicMaterial({ color: 14034984 });
    const gutterGeom = new THREE3.BoxGeometry(GUTTER_WIDTH, 0.06, 20.3);
    const gutterMat = new THREE3.MeshLambertMaterial({ color: 1711916 });
    const maskGeom = new THREE3.BoxGeometry(LANE_WIDTH + GUTTER_WIDTH * 2 + 0.14, 1.55, 0.35);
    const maskMat = new THREE3.MeshLambertMaterial({ color: 1186091 });
    const stripGeom = new THREE3.BoxGeometry(LANE_WIDTH + 0.1, 0.07, 0.08);
    const sideStripMat = new THREE3.MeshBasicMaterial({ color: 16739125 });
    const arrowGeom = new THREE3.ConeGeometry(0.022, 0.18, 3);
    const arrowMat = new THREE3.MeshBasicMaterial({ color: 3875604 });
    const arrowInstanced = new THREE3.InstancedMesh(arrowGeom, arrowMat, 21);
    const dummy = new THREE3.Object3D();
    let arrowIdx = 0;
    for (const laneIdx of [-1, 0, 1]) {
      const lx = laneIdx * laneSpacing;
      const deck = new THREE3.Mesh(deckGeom, laneIdx === 0 ? laneMat : sideLaneMat);
      deck.position.set(lx, -0.06, laneCenterZ);
      deck.receiveShadow = laneIdx === 0;
      deck.matrixAutoUpdate = false;
      deck.updateMatrix();
      this.scene.add(deck);
      const foulLine = new THREE3.Mesh(foulGeom, foulMat);
      foulLine.rotation.x = -Math.PI / 2;
      foulLine.position.set(lx, 2e-3, 0);
      foulLine.matrixAutoUpdate = false;
      foulLine.updateMatrix();
      this.scene.add(foulLine);
      for (let a = -3; a <= 3; a++) {
        const ax = lx + a * 0.125;
        const az = -4.2 - Math.abs(a) * 0.14;
        dummy.position.set(ax, 2e-3, az);
        dummy.rotation.set(-Math.PI / 2, 0, 0);
        dummy.scale.set(1, 1, 0.05);
        dummy.updateMatrix();
        arrowInstanced.setMatrixAt(arrowIdx++, dummy.matrix);
      }
      for (const side of [-1, 1]) {
        const gx = lx + side * (LANE_HALF_WIDTH + GUTTER_WIDTH * 0.5);
        const gutter = new THREE3.Mesh(gutterGeom, gutterMat);
        gutter.position.set(gx, -0.105, -9.85);
        gutter.matrixAutoUpdate = false;
        gutter.updateMatrix();
        this.scene.add(gutter);
      }
      const mask = new THREE3.Mesh(maskGeom, maskMat);
      mask.position.set(lx, 1.55, HEADPIN_Z + 0.65);
      mask.matrixAutoUpdate = false;
      mask.updateMatrix();
      this.scene.add(mask);
      let stripMat = sideStripMat;
      if (laneIdx === 0) {
        this.overheadNeonStrip = new THREE3.MeshBasicMaterial({
          color: 58879
        });
        stripMat = this.overheadNeonStrip;
      }
      const strip = new THREE3.Mesh(stripGeom, stripMat);
      strip.position.set(lx, 0.85, HEADPIN_Z + 0.84);
      strip.matrixAutoUpdate = false;
      strip.updateMatrix();
      this.scene.add(strip);
    }
    arrowInstanced.instanceMatrix.needsUpdate = true;
    this.scene.add(arrowInstanced);
    const divGeom = new THREE3.BoxGeometry(0.46, 0.14, 21);
    const divMat = new THREE3.MeshLambertMaterial({ color: 1975608 });
    const ledGeom = new THREE3.BoxGeometry(0.03, 0.02, 19.2);
    const ledMat = new THREE3.MeshBasicMaterial({ color: 54527 });
    this.laneLedMat = ledMat;
    for (const dx of [
      -LANE_HALF_WIDTH - GUTTER_WIDTH - 0.28,
      LANE_HALF_WIDTH + GUTTER_WIDTH + 0.28
    ]) {
      const divider = new THREE3.Mesh(divGeom, divMat);
      divider.position.set(dx, -0.02, -9.8);
      divider.matrixAutoUpdate = false;
      divider.updateMatrix();
      this.scene.add(divider);
      const led = new THREE3.Mesh(ledGeom, ledMat);
      led.position.set(dx, 0.055, -9.6);
      led.matrixAutoUpdate = false;
      led.updateMatrix();
      this.scene.add(led);
    }
    const pitBack = new THREE3.Mesh(
      new THREE3.BoxGeometry(9, 2.8, 0.3),
      new THREE3.MeshLambertMaterial({ color: 724503 })
    );
    pitBack.position.set(0, 0.9, -21.4);
    pitBack.matrixAutoUpdate = false;
    pitBack.updateMatrix();
    this.scene.add(pitBack);
    this.sweepBar = new THREE3.Mesh(
      new THREE3.BoxGeometry(LANE_WIDTH + 0.08, 0.16, 0.07),
      new THREE3.MeshLambertMaterial({
        color: 2766157
      })
    );
    this.sweepBar.position.set(0, 0.75, HEADPIN_Z + 0.52);
    this.scene.add(this.sweepBar);
    const carpetTex = this.textureLoader.load("assets/textures/alley_carpet.png", onTex);
    carpetTex.colorSpace = THREE3.SRGBColorSpace;
    carpetTex.wrapS = THREE3.RepeatWrapping;
    carpetTex.wrapT = THREE3.RepeatWrapping;
    carpetTex.repeat.set(6, 4);
    const carpet = new THREE3.Mesh(
      new THREE3.PlaneGeometry(14, 9),
      new THREE3.MeshLambertMaterial({ map: carpetTex })
    );
    carpet.rotation.x = -Math.PI / 2;
    carpet.position.set(0, -0.01, 7.6);
    carpet.matrixAutoUpdate = false;
    carpet.updateMatrix();
    this.scene.add(carpet);
    const wallGeom = new THREE3.BoxGeometry(0.25, 5.2, 34);
    const wallMat = new THREE3.MeshLambertMaterial({ color: 1317680 });
    for (const sx of [-4.6, 4.6]) {
      const wall = new THREE3.Mesh(wallGeom, wallMat);
      wall.position.set(sx, 2.4, -7);
      wall.matrixAutoUpdate = false;
      wall.updateMatrix();
      this.scene.add(wall);
    }
    const glowGeom = new THREE3.PlaneGeometry(3.6, 2.6);
    const leftGlow = new THREE3.Mesh(
      glowGeom,
      new THREE3.MeshBasicMaterial({
        map: this.createWallGlowTexture("#00d4ff"),
        transparent: true,
        opacity: 0.55,
        blending: THREE3.AdditiveBlending,
        depthWrite: false
      })
    );
    leftGlow.position.set(-4.44, 2.2, -9);
    leftGlow.rotation.y = Math.PI / 2;
    leftGlow.matrixAutoUpdate = false;
    leftGlow.updateMatrix();
    this.scene.add(leftGlow);
    const rightGlow = new THREE3.Mesh(
      glowGeom,
      new THREE3.MeshBasicMaterial({
        map: this.createWallGlowTexture("#ff4d6d"),
        transparent: true,
        opacity: 0.55,
        blending: THREE3.AdditiveBlending,
        depthWrite: false
      })
    );
    rightGlow.position.set(4.44, 2.2, -9);
    rightGlow.rotation.y = -Math.PI / 2;
    rightGlow.matrixAutoUpdate = false;
    rightGlow.updateMatrix();
    this.scene.add(rightGlow);
    const fixtureGeom = new THREE3.BoxGeometry(4.6, 0.06, 0.22);
    const fixtureMat = new THREE3.MeshBasicMaterial({ color: 16774624 });
    const fixturePositions = [1.5, -4.5, -10.5, -16];
    const fixtureInstanced = new THREE3.InstancedMesh(fixtureGeom, fixtureMat, fixturePositions.length);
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
  getOrLoadBallTexture(styleId) {
    const cached = this.ballTextures.get(styleId);
    if (cached) return cached;
    const style = BALL_STYLES.find((s) => s.id === styleId);
    if (!style) return null;
    const tex = this.textureLoader.load(style.texturePath, () => this.markDirty());
    tex.colorSpace = THREE3.SRGBColorSpace;
    tex.wrapS = THREE3.RepeatWrapping;
    tex.wrapT = THREE3.RepeatWrapping;
    this.ballTextures.set(styleId, tex);
    return tex;
  }
  buildBowlingBall() {
    this.ballMaterial = new THREE3.MeshPhongMaterial({
      map: null,
      specular: new THREE3.Color(6710886),
      shininess: 92
    });
    const ballGeom = new THREE3.SphereGeometry(BALL_RADIUS, 20, 14);
    this.ballMesh = new THREE3.Mesh(ballGeom, this.ballMaterial);
    this.ballMesh.castShadow = true;
    this.ballMesh.receiveShadow = false;
    const holeGeom = new THREE3.SphereGeometry(0.011, 6, 6);
    const holeMat = new THREE3.MeshBasicMaterial({ color: 592656 });
    const holeOffsets = [
      [0, BALL_RADIUS * 0.96, 0.025],
      [-0.022, BALL_RADIUS * 0.96, -0.022],
      [0.022, BALL_RADIUS * 0.96, -0.022]
    ];
    for (const [hx, hy, hz] of holeOffsets) {
      const hole = new THREE3.Mesh(holeGeom, holeMat);
      hole.position.set(hx, hy, hz);
      this.ballMesh.add(hole);
    }
    this.scene.add(this.ballMesh);
  }
  /**
   * Subtle diegetic floor pointer right at the foul line showing only initial facing direction
   * (no assistive bumpers or full-lane cheat trajectory lines).
   */
  buildAimIndicator() {
    const shaft = new THREE3.Mesh(
      new THREE3.PlaneGeometry(0.04, 0.72),
      new THREE3.MeshBasicMaterial({
        color: 58879,
        transparent: true,
        opacity: 0.78,
        side: THREE3.DoubleSide
      })
    );
    shaft.rotation.x = -Math.PI / 2;
    shaft.position.set(0, 8e-3, -0.45);
    const tip = new THREE3.Mesh(
      new THREE3.ConeGeometry(0.075, 0.22, 3),
      new THREE3.MeshBasicMaterial({
        color: 16765286,
        transparent: true,
        opacity: 0.92
      })
    );
    tip.rotation.x = -Math.PI / 2;
    tip.scale.set(1, 1, 0.12);
    tip.position.set(0, 9e-3, -0.9);
    this.aimArrowGroup.add(shaft, tip);
    this.scene.add(this.aimArrowGroup);
  }
  buildSparkPool() {
    const sparkGeom = new THREE3.SphereGeometry(0.025, 5, 5);
    const colors = [16765286, 16739125, 58879, 16777215];
    const mats = colors.map(
      (c) => new THREE3.MeshBasicMaterial({ color: c })
    );
    for (let i = 0; i < SPARK_POOL_SIZE; i++) {
      const mesh = new THREE3.Mesh(sparkGeom, mats[i % mats.length]);
      mesh.visible = false;
      this.scene.add(mesh);
      this.sparkPool.push({
        mesh,
        vel: new THREE3.Vector3(),
        life: 0,
        maxLife: 0.7,
        active: false
      });
    }
  }
  setBallStyle(styleId) {
    const tex = this.getOrLoadBallTexture(styleId);
    if (tex && this.ballMaterial.map !== tex) {
      this.ballMaterial.map = tex;
      this.ballMaterial.needsUpdate = true;
    }
    this.markDirty();
  }
  setBowler(id) {
    this.bowlerSprite.setBowler(id);
    this.markDirty();
  }
  setAimVisual(visible, x, angleRad) {
    this.aimArrowGroup.visible = visible;
    this.aimArrowGroup.position.set(x, 0, 0.05);
    this.aimArrowGroup.rotation.y = -angleRad;
  }
  setBallVisible(visible) {
    this.ballMesh.visible = visible;
    this.requestShadowUpdate();
  }
  syncBall(pos, quat) {
    this.ballMesh.position.set(pos.x, pos.y, pos.z);
    this.ballMesh.quaternion.set(quat.x, quat.y, quat.z, quat.w);
  }
  syncPins(poses) {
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
  triggerCameraShake(intensity, decayRate = 0.28) {
    if (intensity > this.shakeIntensity) {
      this.shakeIntensity = intensity;
      this.shakeDecay = decayRate;
    }
  }
  triggerCelebrationLights(kind, streak = 1) {
    this.celebrationLightKind = kind;
    this.celebrationLightTimer = kind === "strike" ? streak >= 2 ? 2.6 : 2.2 : 1.7;
    this.neonFlash = 1;
  }
  triggerPocketImpactFX(pos, impactSpeedMps = 8.5) {
    const speedFactor = THREE3.MathUtils.clamp(impactSpeedMps / 8.5, 0.65, 1.35);
    this.triggerCameraShake(0.095 * speedFactor, 0.26);
    if (this.overheadNeonStrip) {
      this.neonFlash = 1;
      this.overheadNeonStrip.color.setHex(16765286);
    }
    if (this.qualityMode === "light") return;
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
  triggerSweepBar() {
    this.sweepAnim = 1;
  }
  setCameraMode(mode) {
    this.camMode = mode;
  }
  snapCameraToTitle() {
    this.camMode = "title";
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
  snapCameraToAiming(aimX) {
    this.camMode = "aiming";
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
  updateVisuals(realDt, ballPos, aimX, isSlowMo) {
    this.bowlerSprite.update(realDt);
    if (this.sweepAnim > 0) {
      this.sweepAnim = Math.max(0, this.sweepAnim - realDt * 1.45);
      const dip = Math.sin(this.sweepAnim * Math.PI);
      this.sweepBar.position.y = 0.75 - dip * 0.58;
    } else if (this.sweepBar.position.y !== 0.75) {
      this.sweepBar.position.y = 0.75;
    }
    if (this.celebrationLightTimer > 0) {
      this.celebrationLightTimer = Math.max(0, this.celebrationLightTimer - realDt);
      const pulse = Math.floor(this.celebrationLightTimer * 10) % 3;
      const colorHex = this.celebrationLightKind === "strike" ? pulse === 0 ? 16765286 : pulse === 1 ? 16731501 : 16777215 : pulse === 0 ? 58879 : pulse === 1 ? 7532509 : 16777215;
      if (this.overheadNeonStrip) this.overheadNeonStrip.color.setHex(colorHex);
      if (this.laneLedMat) this.laneLedMat.color.setHex(colorHex);
      if (this.celebrationLightTimer <= 0) {
        if (this.overheadNeonStrip) this.overheadNeonStrip.color.setHex(58879);
        if (this.laneLedMat) this.laneLedMat.color.setHex(54527);
        this.neonFlash = 0;
      }
    } else if (this.neonFlash > 0 && this.overheadNeonStrip) {
      this.neonFlash = Math.max(0, this.neonFlash - realDt * 1.8);
      if (this.neonFlash <= 0) {
        this.overheadNeonStrip.color.setHex(58879);
      }
    }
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
        const alpha2 = 1 - s.life / s.maxLife;
        s.mesh.scale.setScalar(0.3 + alpha2 * 1);
      }
      this.activeSparkCount = remaining;
    }
    let lerpSpeed = 5.5;
    if (this.camMode === "title") {
      this.camPosTarget.set(0, 1.65, 5.2);
      this.camLookTarget.set(0, 0.45, -14.5);
      lerpSpeed = 4;
    } else if (this.camMode === "aiming") {
      this.camPosTarget.set(aimX * 0.72 + 0.22, 1.68, 4.95);
      this.camLookTarget.set(aimX * 0.35, 0.36, -16.5);
      lerpSpeed = 6.5;
    } else if (this.camMode === "rolling") {
      const followZ = Math.max(HEADPIN_Z + 4.3, ballPos.z + 3.4);
      this.camPosTarget.set(ballPos.x * 0.45, 1.25, followZ);
      this.camLookTarget.set(ballPos.x * 0.3, 0.26, Math.min(HEADPIN_Z - 0.5, ballPos.z - 5));
      lerpSpeed = 6;
    } else if (this.camMode === "slowmo_pocket") {
      const sideSign = ballPos.x >= 0 ? 1 : -1;
      this.camPosTarget.set(sideSign * 0.92, 0.58, HEADPIN_Z + 2.05);
      this.camLookTarget.set(0, 0.24, HEADPIN_Z - 0.45);
      lerpSpeed = 9;
    } else if (this.camMode === "settle") {
      this.camPosTarget.set(0, 1.32, HEADPIN_Z + 3.9);
      this.camLookTarget.set(0, 0.25, HEADPIN_Z - 0.45);
      lerpSpeed = 4.2;
    }
    const alpha = 1 - Math.exp(-lerpSpeed * realDt);
    this.camera.position.lerp(this.camPosTarget, alpha);
    this.camLookCurrent.lerp(this.camLookTarget, alpha);
    if (this.camMode === "rolling" || this.camMode === "slowmo_pocket" || this.camMode === "settle") {
      const distBehindBowler = this.camera.position.z - this.bowlerSprite.group.position.z;
      const fade = THREE3.MathUtils.clamp((distBehindBowler - 0.95) / 0.85, 0, 1);
      this.bowlerSprite.setOpacity(fade);
    } else {
      this.bowlerSprite.setOpacity(1);
    }
    const targetFov = isSlowMo ? 34 : 46;
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov = THREE3.MathUtils.lerp(this.camera.fov, targetFov, 1 - Math.exp(-8 * realDt));
      this.camera.updateProjectionMatrix();
    }
    if (this.shakeIntensity > 1e-3) {
      this.shakePhase += realDt * 48;
      this.shakeIntensity = Math.max(0, this.shakeIntensity - realDt * this.shakeDecay);
      const sx = (Math.sin(this.shakePhase) * 0.65 + (Math.random() - 0.5) * 0.7) * this.shakeIntensity;
      const sy = (Math.cos(this.shakePhase * 1.3) * 0.65 + (Math.random() - 0.5) * 0.7) * this.shakeIntensity;
      this.camera.position.x += sx;
      this.camera.position.y += sy;
    }
    this.camera.lookAt(this.camLookCurrent);
  }
  render() {
    this.renderer.render(this.scene, this.camera);
  }
  handleResize() {
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    if (w <= 0 || h <= 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.applyPixelRatio(w, h);
    this.renderer.setSize(w, h, false);
  }
};

// src/audio.ts
var SFX_PATHS = {
  roll: "assets/audio/sfx_roll.wav",
  pin_hit: "assets/audio/sfx_pin_hit.wav",
  strike: "assets/audio/sfx_strike.wav",
  gutter: "assets/audio/sfx_gutter.wav",
  slowmo: "assets/audio/sfx_slowmo.wav",
  ui_click: "assets/audio/sfx_ui_click.wav"
};
var VOICE_PATHS = {
  vo_strike: "assets/audio/vo_strike.wav",
  vo_spare: "assets/audio/vo_spare.wav",
  vo_classic_start: "assets/audio/vo_classic_start.wav",
  vo_classic_strike: "assets/audio/vo_classic_strike.wav",
  vo_classic_shocked: "assets/audio/vo_classic_shocked.wav",
  vo_classic_taunt: "assets/audio/vo_classic_taunt.wav",
  vo_crimson_start: "assets/audio/vo_crimson_start.wav",
  vo_crimson_strike: "assets/audio/vo_crimson_strike.wav",
  vo_crimson_shocked: "assets/audio/vo_crimson_shocked.wav",
  vo_crimson_taunt: "assets/audio/vo_crimson_taunt.wav",
  vo_rival_start: "assets/audio/vo_rival_start.wav",
  vo_rival_strike: "assets/audio/vo_rival_strike.wav",
  vo_rival_shocked: "assets/audio/vo_rival_shocked.wav",
  vo_rival_taunt: "assets/audio/vo_rival_taunt.wav",
  vo_curve_start: "assets/audio/vo_curve_start.wav",
  vo_curve_strike: "assets/audio/vo_curve_strike.wav",
  vo_curve_shocked: "assets/audio/vo_curve_shocked.wav",
  vo_curve_taunt: "assets/audio/vo_curve_taunt.wav"
};
var MAX_CONCURRENT_VOICES = 8;
var SIN_LUT_SIZE = 2048;
var SIN_LUT_MASK = SIN_LUT_SIZE - 1;
var SIN_LUT = new Float32Array(SIN_LUT_SIZE);
for (let i = 0; i < SIN_LUT_SIZE; i++) {
  SIN_LUT[i] = Math.sin(i / SIN_LUT_SIZE * Math.PI * 2);
}
var TWO_PI_INV_LUT = SIN_LUT_SIZE / (Math.PI * 2);
function fastSin(rad) {
  return SIN_LUT[rad * TWO_PI_INV_LUT & SIN_LUT_MASK];
}
function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = s * 1664525 + 1013904223 >>> 0;
    return s / 4294967295;
  };
}
function bakeAlleyAmbienceStereo(left, right, sr, wetMix) {
  const len = left.length;
  const taps = [
    { ms: 13, gl: 0.32, gr: 0.19 },
    { ms: 24, gl: 0.17, gr: 0.29 },
    { ms: 39, gl: 0.21, gr: 0.15 },
    { ms: 58, gl: 0.13, gr: 0.16 },
    { ms: 84, gl: 0.09, gr: 0.11 }
  ];
  const dryL = new Float32Array(left);
  const dryR = new Float32Array(right);
  for (let t = 0; t < taps.length; t++) {
    const tap = taps[t];
    const delay = Math.floor(tap.ms / 1e3 * sr);
    if (delay <= 0 || delay >= len) continue;
    const gl = tap.gl * wetMix;
    const gr = tap.gr * wetMix;
    let lpL = 0;
    let lpR = 0;
    for (let i = delay; i < len; i++) {
      lpL = lpL * 0.32 + dryL[i - delay] * 0.68;
      lpR = lpR * 0.32 + dryR[i - delay] * 0.68;
      left[i] += lpL * gl + lpR * (gr * 0.35);
      right[i] += lpR * gr + lpL * (gl * 0.35);
    }
  }
}
function normalizeStereo(left, right, targetPeak = 0.9) {
  let peak = 1e-3;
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
var AudioManager = class {
  muted = false;
  unlocked = false;
  bgm = null;
  voicePlayer = null;
  sfxPool = /* @__PURE__ */ new Map();
  // Ultra-lightweight Web Audio graph with persistent reusable Gain/Filter nodes
  // (zero per-throw GainNode/BiquadFilterNode allocation or EventTarget buildup!)
  ctx = null;
  masterGain = null;
  rollLowpass = null;
  rollOutGain = null;
  voiceGain = null;
  sfxGainPool = [];
  sfxGainFree = [];
  activeSources = /* @__PURE__ */ new Set();
  activeVoices = 0;
  // Pre-baked crisp acoustic buffers
  laneRumbleBuf = null;
  uiClickBuf = null;
  slowmoBuf = null;
  pocketImpactBuf = null;
  pinClackBufs = [];
  pinScatterBufs = [];
  gutterDropBuf = null;
  backstopThudBuf = null;
  // Lazily pre-baked celebration buffers (crowd buzz + luxurious fanfare)
  strikeCrowdBuf = null;
  spareCrowdBuf = null;
  strikeFanfareBuf = null;
  turkeyFanfareBuf = null;
  spareFanfareBuf = null;
  // Bounded WebAudio cache for decoded voice clips (avoids HTMLAudioElement pipeline teardown/re-creation)
  voiceBufCache = /* @__PURE__ */ new Map();
  voiceFetchInFlight = /* @__PURE__ */ new Set();
  activeVoiceSource = null;
  rollSource = null;
  rollActive = false;
  lastRollUpdateMs = 0;
  // Cooldowns to keep pin scatter crisp and lightweight
  lastClackMs = 0;
  lastFallMs = 0;
  unlock() {
    if (!this.unlocked) {
      this.unlocked = true;
      this.bgm = new Audio("assets/audio/bgm_alley.mp3");
      this.bgm.loop = true;
      this.bgm.volume = this.muted ? 0 : 0.25;
      this.bgm.play().catch(() => {
      });
      this.initWebAudio();
    } else if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {
      });
    }
  }
  matchAudioPrepared = false;
  bakeQueue = [];
  bakeScheduled = false;
  initWebAudio() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 1;
      master.connect(ctx.destination);
      const rollLp = ctx.createBiquadFilter();
      rollLp.type = "lowpass";
      rollLp.frequency.value = 240;
      rollLp.Q.value = 0.9;
      const rollGain = ctx.createGain();
      rollGain.gain.value = 0;
      rollLp.connect(rollGain);
      rollGain.connect(master);
      const vGain = ctx.createGain();
      vGain.gain.value = 0.88;
      vGain.connect(master);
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
      this.uiClickBuf = this.createUiClickBuffer(ctx);
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {
        });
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
  prepareMatchAudio() {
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
          this.createPinClackBuffer(this.ctx, 303, 1.12)
        ];
      },
      () => {
        if (!this.ctx || this.pocketImpactBuf) return;
        if (this.pinClackBufs.length === 0) {
          this.pinClackBufs = [
            this.createPinClackBuffer(this.ctx, 101, 0.96),
            this.createPinClackBuffer(this.ctx, 202, 1.04),
            this.createPinClackBuffer(this.ctx, 303, 1.12)
          ];
        }
        this.pocketImpactBuf = this.createPocketImpactBuffer(this.ctx);
      },
      () => {
        if (!this.ctx || this.pinScatterBufs.length > 0) return;
        this.pinScatterBufs = [
          this.createPinScatterBuffer(this.ctx, 501, 0.96),
          this.createPinScatterBuffer(this.ctx, 602, 1.05),
          this.createPinScatterBuffer(this.ctx, 703, 1.13)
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
      }
    ];
    this.scheduleNextBakeChunk(180);
  }
  scheduleNextBakeChunk(delayMs = 160) {
    if (this.bakeScheduled || this.bakeQueue.length === 0) return;
    this.bakeScheduled = true;
    const runChunk = () => {
      this.bakeScheduled = false;
      const task = this.bakeQueue.shift();
      if (task) {
        try {
          task();
        } catch {
        }
      }
      if (this.bakeQueue.length > 0) {
        this.scheduleNextBakeChunk(160);
      }
    };
    setTimeout(() => {
      const ric = window.requestIdleCallback;
      if (typeof ric === "function") {
        ric(runChunk, { timeout: 300 });
      } else {
        runChunk();
      }
    }, delayMs);
  }
  createSlowMoBuffer(ctx) {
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
      phase += 2 * Math.PI * freq / sr;
      const env = (1 - Math.exp(-t * 45)) * Math.exp(-t * 4.8);
      data[i] = (fastSin(phase) * 0.75 + fastSin(phase * 2) * 0.22) * env * 0.85;
    }
    return buf;
  }
  /**
   * Seamless stereo wooden-lane rolling rumble buffer (baked at 22050 Hz for ultra-low memory & CPU).
   */
  createLaneRumbleBuffer(ctx, durationSec) {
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
        slowTex = slowTex * 0.9985 + (rng() * 2 - 1) * 15e-4;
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
  createPinClackBuffer(ctx, seed, pitchScale) {
    const sr = Math.min(24e3, ctx.sampleRate);
    const dur = 0.145;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    const rng = makeRng(seed);
    const modes = [
      { freq: 580, amp: 0.22, decay: 34 },
      { freq: 1185, amp: 0.42, decay: 26 },
      { freq: 1860, amp: 0.52, decay: 22 },
      { freq: 2690, amp: 0.48, decay: 28 },
      { freq: 3640, amp: 0.36, decay: 38 },
      { freq: 4780, amp: 0.24, decay: 54 }
    ].map((m) => ({
      omega: 2 * Math.PI * m.freq * pitchScale * (0.97 + rng() * 0.06),
      amp: m.amp * (0.86 + rng() * 0.28),
      decay: m.decay,
      phase: rng() * Math.PI * 2
    }));
    let hpPrevIn = 0;
    let hpPrevOut = 0;
    let peak = 1e-3;
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const w = rng() * 2 - 1;
      const hp = 0.78 * (hpPrevOut + w - hpPrevIn);
      hpPrevIn = w;
      hpPrevOut = hp;
      const snap = hp * Math.exp(-t * 460) * 1.1;
      const contact = t < 9e-4 ? fastSin(t / 9e-4 * Math.PI) * 0.65 : 0;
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
  createPocketImpactBuffer(ctx) {
    const sr = Math.min(24e3, ctx.sampleRate);
    const dur = 0.68;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(2, len, sr);
    const outL = buf.getChannelData(0);
    const outR = buf.getChannelData(1);
    const rng = makeRng(44119);
    let lpNoise = 0;
    for (let i = 0; i < Math.floor(0.18 * sr); i++) {
      const t = i / sr;
      const attack = 1 - Math.exp(-t * 1800);
      const thudBody = (fastSin(2 * Math.PI * 92 * t) * 0.62 + fastSin(2 * Math.PI * 148 * t + 0.35) * 0.38) * Math.exp(-t * 32);
      const w = rng() * 2 - 1;
      lpNoise = lpNoise * 0.84 + w * 0.16;
      const punch = (thudBody * 0.58 + lpNoise * Math.exp(-t * 58) * 0.45) * attack;
      outL[i] += punch;
      outR[i] += punch;
    }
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
      { delayMs: 398, gain: 0.2, bufIdx: 0, rate: 0.91, pan: 0.25 }
    ];
    for (const hit of cascade) {
      const srcBuf = this.pinClackBufs[hit.bufIdx % this.pinClackBufs.length];
      if (!srcBuf) continue;
      const srcData = srcBuf.getChannelData(0);
      const startIdx = Math.floor(hit.delayMs / 1e3 * sr);
      const gL = hit.gain * Math.cos((hit.pan + 1) * 0.5 * Math.PI * 0.5);
      const gR = hit.gain * Math.sin((hit.pan + 1) * 0.5 * Math.PI * 0.5);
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
  createPinScatterBuffer(ctx, seed, pitchScale) {
    const sr = Math.min(24e3, ctx.sampleRate);
    const dur = 0.36;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(2, len, sr);
    const outL = buf.getChannelData(0);
    const outR = buf.getChannelData(1);
    const rng = makeRng(seed);
    const modes = [
      { freq: 420, amp: 0.25, decay: 44 },
      { freq: 960, amp: 0.42, decay: 36 },
      { freq: 1680, amp: 0.48, decay: 34 },
      { freq: 2560, amp: 0.38, decay: 46 },
      { freq: 3680, amp: 0.26, decay: 68 }
    ].map((m) => ({
      omega: 2 * Math.PI * m.freq * pitchScale * (0.95 + rng() * 0.1),
      amp: m.amp,
      decay: m.decay,
      phase: rng() * Math.PI * 2
    }));
    const taps = [
      { ms: 0, gain: 0.92, pan: (rng() - 0.5) * 0.7 },
      { ms: 34 + rng() * 14, gain: 0.74, pan: (rng() - 0.5) * 0.8 },
      { ms: 76 + rng() * 18, gain: 0.58, pan: (rng() - 0.5) * 0.85 },
      { ms: 128 + rng() * 22, gain: 0.42, pan: (rng() - 0.5) * 0.75 },
      { ms: 192 + rng() * 26, gain: 0.26, pan: (rng() - 0.5) * 0.65 }
    ];
    for (const tap of taps) {
      const start = Math.floor(tap.ms / 1e3 * sr);
      const tapLen = Math.min(len - start, Math.floor(0.11 * sr));
      const gL = tap.gain * Math.cos((tap.pan + 1) * 0.5 * Math.PI * 0.5);
      const gR = tap.gain * Math.sin((tap.pan + 1) * 0.5 * Math.PI * 0.5);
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
  createGutterDropBuffer(ctx) {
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
      const hollow = (Math.sin(2 * Math.PI * 108 * t) * 0.55 + Math.sin(2 * Math.PI * 186 * t + 0.8) * 0.32 + Math.sin(2 * Math.PI * 315 * t + 1.4) * 0.16) * Math.exp(-t * 21);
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
  createBackstopThudBuffer(ctx) {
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
      const sub = (Math.sin(2 * Math.PI * 60 * t) * 0.72 + Math.sin(2 * Math.PI * 95 * t + 0.6) * 0.35) * Math.exp(-t * 18);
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
  createStrikeCrowdBuzzBuffer(ctx, durationSec) {
    const sr = 12e3;
    const len = Math.max(1, Math.floor(sr * durationSec));
    const buf = ctx.createBuffer(2, len, sr);
    const outL = buf.getChannelData(0);
    const outR = buf.getChannelData(1);
    const rng = makeRng(55209);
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
      const w1 = 2 * Math.PI * f1 / sr;
      const a1 = Math.sin(w1) / (2 * 2.8);
      const b01 = a1 / (1 + a1);
      const a11 = -2 * Math.cos(w1) / (1 + a1);
      const a21 = (1 - a1) / (1 + a1);
      const w2 = 2 * Math.PI * f2 / sr;
      const a2 = Math.sin(w2) / (2 * 2.4);
      const b02 = a2 / (1 + a2);
      const a12 = -2 * Math.cos(w2) / (1 + a2);
      const a22 = (1 - a2) / (1 + a2);
      let x1a = 0, x2a = 0, y1a = 0, y2a = 0;
      let x1b = 0, x2b = 0, y1b = 0, y2b = 0;
      for (let i = 0; i < vLen; i++) {
        const t = i / sr;
        const env = fastSin(i * envOmega);
        const syllable = 0.55 + 0.45 * fastSin(syllOmega * t + syllPhase);
        const glottal = fastSin(voiceOmega * t + voicePhase) * 0.35 + (rng() * 2 - 1) * 0.65;
        const y0a = b01 * (glottal - x2a) - a11 * y1a - a21 * y2a;
        x2a = x1a;
        x1a = glottal;
        y2a = y1a;
        y1a = y0a;
        const y0b = b02 * (glottal - x2b) - a12 * y1b - a22 * y2b;
        x2b = x1b;
        x1b = glottal;
        y2b = y1b;
        y1b = y0b;
        const sample = (y0a * 0.72 + y0b * 0.45) * env * syllable;
        outL[startIdx + i] += sample * gL;
        outR[startIdx + i] += sample * gR;
      }
    }
    const bands = [
      { freq: 370, q: 2, gain: 0.72 },
      { freq: 780, q: 2.2, gain: 0.95 },
      { freq: 1420, q: 1.9, gain: 0.64 },
      { freq: 2200, q: 1.7, gain: 0.32 }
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
        const omega = 2 * Math.PI * f0 / sr;
        const alpha = Math.sin(omega) / (2 * band.q);
        const a0 = 1 + alpha;
        const b0c = alpha / a0;
        const a1c = -2 * Math.cos(omega) / a0;
        const a2c = (1 - alpha) / a0;
        let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
        for (let i = 0; i < len; i++) {
          const x0 = pink[i];
          const y0 = b0c * (x0 - x2) - a1c * y1 - a2c * y2;
          x2 = x1;
          x1 = x0;
          y2 = y1;
          y1 = y0;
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
    const clapCount = 90;
    for (let c = 0; c < clapCount; c++) {
      const u = rng();
      const startSec = 0.14 + Math.pow(u, 1.15) * (durationSec - 0.28);
      const startIdx = Math.floor(startSec * sr);
      const clapDur = 8e-3 + rng() * 0.01;
      const clapLen = Math.floor(clapDur * sr);
      const pan = rng();
      const gL = Math.cos(pan * Math.PI * 0.5);
      const gR = Math.sin(pan * Math.PI * 0.5);
      const normPos = startSec / durationSec;
      const envScale = Math.min(1, (startSec - 0.1) / 0.24) * (normPos > 0.55 ? Math.max(0.1, 1 - (normPos - 0.55) / 0.45) : 1) * (0.4 + rng() * 0.55);
      const f0 = 900 + rng() * 1400;
      const omega = 2 * Math.PI * f0 / sr;
      const alpha = Math.sin(omega) / (2 * 1.9);
      const a0 = 1 + alpha;
      const b0c = alpha / a0;
      const a1c = -2 * Math.cos(omega) / a0;
      const a2c = (1 - alpha) / a0;
      let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      for (let j = 0; j < clapLen && startIdx + j < len; j++) {
        const tj = j / sr;
        const x0 = (rng() * 2 - 1) * Math.exp(-tj / (clapDur * 0.34));
        const y0 = b0c * (x0 - x2) - a1c * y1 - a2c * y2;
        x2 = x1;
        x1 = x0;
        y2 = y1;
        y1 = y0;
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
  createSpareCrowdBuffer(ctx, durationSec) {
    const sr = 12e3;
    const len = Math.max(1, Math.floor(sr * durationSec));
    const buf = ctx.createBuffer(2, len, sr);
    const outL = buf.getChannelData(0);
    const outR = buf.getChannelData(1);
    const rng = makeRng(61823);
    const clapCount = 55;
    for (let c = 0; c < clapCount; c++) {
      const startSec = 0.05 + Math.pow(rng(), 1.2) * (durationSec - 0.22);
      const startIdx = Math.floor(startSec * sr);
      const clapDur = 8e-3 + rng() * 9e-3;
      const clapLen = Math.floor(clapDur * sr);
      const pan = rng();
      const gL = Math.cos(pan * Math.PI * 0.5);
      const gR = Math.sin(pan * Math.PI * 0.5);
      const normPos = startSec / durationSec;
      const envScale = Math.min(1, startSec / 0.16) * (normPos > 0.5 ? Math.max(0.12, 1 - (normPos - 0.5) / 0.5) : 1) * (0.45 + rng() * 0.55);
      const f0 = 900 + rng() * 1300;
      const omega = 2 * Math.PI * f0 / sr;
      const alpha = Math.sin(omega) / (2 * 1.8);
      const a0 = 1 + alpha;
      const b0c = alpha / a0;
      const a1c = -2 * Math.cos(omega) / a0;
      const a2c = (1 - alpha) / a0;
      let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      for (let j = 0; j < clapLen && startIdx + j < len; j++) {
        const tj = j / sr;
        const x0 = (rng() * 2 - 1) * Math.exp(-tj / (clapDur * 0.34));
        const y0 = b0c * (x0 - x2) - a1c * y1 - a2c * y2;
        x2 = x1;
        x1 = x0;
        y2 = y1;
        y1 = y0;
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
  mixBrassNote(outL, outR, sr, freq, startSec, durSec, amp, pan) {
    const startIdx = Math.floor(startSec * sr);
    const nLen = Math.min(outL.length - startIdx, Math.floor(durSec * sr));
    if (nLen <= 0) return;
    const gL = amp * Math.cos((pan + 1) * 0.5 * Math.PI * 0.5);
    const gR = amp * Math.sin((pan + 1) * 0.5 * Math.PI * 0.5);
    const fA = freq * 0.9975;
    const fB = freq * 1.0025;
    const wA = 2 * Math.PI * fA;
    const wB = 2 * Math.PI * fB;
    for (let i = 0; i < nLen; i++) {
      const t = i / sr;
      const attack = Math.min(1, t / 0.032);
      const releaseStart = durSec - 0.16;
      const release = t > releaseStart ? Math.max(0, 1 - (t - releaseStart) / 0.16) : 1;
      const env = attack * release * (0.75 + 0.25 * Math.exp(-t * 3.5));
      const bright = Math.min(1, t / 0.055) * Math.exp(-t * 1.4);
      const pA = wA * t;
      const pB = wB * t;
      const sA = fastSin(pA) * 0.52 + fastSin(pA * 2) * (0.34 + 0.12 * bright) + fastSin(pA * 3) * (0.18 + 0.14 * bright) + fastSin(pA * 4) * (0.08 + 0.1 * bright);
      const sB = fastSin(pB + 0.7) * 0.52 + fastSin(pB * 2 + 1.1) * (0.34 + 0.12 * bright) + fastSin(pB * 3 + 0.4) * (0.18 + 0.14 * bright);
      outL[startIdx + i] += (sA * 0.65 + sB * 0.35) * env * gL;
      outR[startIdx + i] += (sB * 0.65 + sA * 0.35) * env * gR;
    }
  }
  /**
   * Adds a sparkling glockenspiel / bell shimmer chime note into stereo arrays.
   */
  mixBellChime(outL, outR, sr, freq, startSec, durSec, amp, pan) {
    const startIdx = Math.floor(startSec * sr);
    const nLen = Math.min(outL.length - startIdx, Math.floor(durSec * sr));
    if (nLen <= 0) return;
    const gL = amp * Math.cos((pan + 1) * 0.5 * Math.PI * 0.5);
    const gR = amp * Math.sin((pan + 1) * 0.5 * Math.PI * 0.5);
    const w = 2 * Math.PI * freq;
    for (let i = 0; i < nLen; i++) {
      const t = i / sr;
      const attack = 1 - Math.exp(-t * 900);
      const p = w * t;
      const s = (fastSin(p) * 0.72 * Math.exp(-t * 3.8) + fastSin(p * 2) * 0.24 * Math.exp(-t * 6.5) + fastSin(p * 3) * 0.1 * Math.exp(-t * 10.5)) * attack;
      outL[startIdx + i] += s * gL;
      outR[startIdx + i] += s * gR;
    }
  }
  /**
   * Luxurious celebratory Strike / Double / Turkey brass + chime shimmer fanfare!
   */
  createStrikeFanfareBuffer(ctx, isBigStreak) {
    const sr = 16e3;
    const dur = isBigStreak ? 2.2 : 2;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(2, len, sr);
    const outL = buf.getChannelData(0);
    const outR = buf.getChannelData(1);
    const rng = makeRng(isBigStreak ? 91201 : 81201);
    if (!isBigStreak) {
      this.mixBrassNote(outL, outR, sr, 392, 0.04, 0.16, 0.34, -0.2);
      this.mixBrassNote(outL, outR, sr, 523.25, 0.17, 0.16, 0.38, 0.15);
      this.mixBrassNote(outL, outR, sr, 659.25, 0.3, 0.17, 0.42, -0.1);
      this.mixBrassNote(outL, outR, sr, 261.63, 0.44, 1.32, 0.36, -0.35);
      this.mixBrassNote(outL, outR, sr, 392, 0.44, 1.3, 0.32, 0.35);
      this.mixBrassNote(outL, outR, sr, 523.25, 0.44, 1.28, 0.34, -0.15);
      this.mixBrassNote(outL, outR, sr, 659.25, 0.44, 1.26, 0.34, 0.2);
      this.mixBrassNote(outL, outR, sr, 783.99, 0.44, 1.32, 0.42, 0);
      const chimes = [1046.5, 1318.51, 1567.98, 1975.53, 2093];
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
      this.mixBrassNote(outL, outR, sr, 392, 0.03, 0.14, 0.34, -0.25);
      this.mixBrassNote(outL, outR, sr, 523.25, 0.14, 0.14, 0.36, 0.2);
      this.mixBrassNote(outL, outR, sr, 587.33, 0.25, 0.14, 0.38, -0.15);
      this.mixBrassNote(outL, outR, sr, 659.25, 0.36, 0.15, 0.42, 0.15);
      this.mixBrassNote(outL, outR, sr, 783.99, 0.48, 0.18, 0.46, -0.05);
      this.mixBrassNote(outL, outR, sr, 261.63, 0.62, 1.4, 0.4, -0.4);
      this.mixBrassNote(outL, outR, sr, 392, 0.62, 1.38, 0.34, 0.4);
      this.mixBrassNote(outL, outR, sr, 523.25, 0.62, 1.35, 0.36, -0.2);
      this.mixBrassNote(outL, outR, sr, 659.25, 0.62, 1.35, 0.36, 0.2);
      this.mixBrassNote(outL, outR, sr, 783.99, 0.62, 1.38, 0.38, -0.1);
      this.mixBrassNote(outL, outR, sr, 1046.5, 0.62, 1.42, 0.44, 0.05);
      const chimes = [1046.5, 1318.51, 1567.98, 2093, 2637.02, 3135.96];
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
    const crashStart = Math.floor((isBigStreak ? 0.62 : 0.44) * sr);
    const crashLen = Math.min(len - crashStart, Math.floor(1 * sr));
    let hpInL = 0, hpOutL = 0, hpInR = 0, hpOutR = 0;
    for (let i = 0; i < crashLen; i++) {
      const t = i / sr;
      const env = (1 - Math.exp(-t * 160)) * Math.exp(-t * 3.1) * 0.14;
      const wL = rng() * 2 - 1;
      const wR = rng() * 2 - 1;
      hpOutL = 0.85 * (hpOutL + wL - hpInL);
      hpInL = wL;
      hpOutR = 0.85 * (hpOutR + wR - hpInR);
      hpInR = wR;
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
  createSpareFanfareBuffer(ctx) {
    const sr = 16e3;
    const dur = 1.45;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(2, len, sr);
    const outL = buf.getChannelData(0);
    const outR = buf.getChannelData(1);
    this.mixBrassNote(outL, outR, sr, 392, 0.03, 0.16, 0.3, -0.2);
    this.mixBrassNote(outL, outR, sr, 493.88, 0.15, 0.16, 0.32, 0.2);
    this.mixBrassNote(outL, outR, sr, 587.33, 0.27, 0.85, 0.34, -0.1);
    this.mixBrassNote(outL, outR, sr, 783.99, 0.27, 0.9, 0.36, 0.1);
    this.mixBellChime(outL, outR, sr, 783.99, 0.28, 0.8, 0.24, -0.3);
    this.mixBellChime(outL, outR, sr, 1174.66, 0.35, 0.8, 0.22, 0.3);
    this.mixBellChime(outL, outR, sr, 1567.98, 0.42, 0.85, 0.2, 0);
    bakeAlleyAmbienceStereo(outL, outR, sr, 0.5);
    normalizeStereo(outL, outR, 0.82);
    return buf;
  }
  /**
   * Stops and disconnects all active one-shot SFX, roll sound, and voice sources.
   * Called on match start and return-to-title so zero stray audio nodes survive across matches.
   */
  stopAllOneShots() {
    this.stopRollSound();
    this.stopActiveVoice();
    for (const src of this.activeSources) {
      src.onended = null;
      try {
        src.stop();
        src.disconnect();
      } catch {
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
  retainCharacterVoices(activeIds) {
    const keepPrefixes = activeIds.map((id) => `vo_${id}_`);
    for (const key of Array.from(this.voiceBufCache.keys())) {
      if (key === "vo_strike" || key === "vo_spare") continue;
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
  playBuffer(buffer, options) {
    if (!buffer || !this.ctx || !this.masterGain || this.muted) return;
    if (this.ctx.state !== "running") {
      this.ctx.resume().catch(() => {
      });
      return;
    }
    if (!options.priority && this.activeVoices >= MAX_CONCURRENT_VOICES) return;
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
        }
      };
      src.start(now);
    } catch {
      this.sfxGainFree[slotIdx] = true;
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    }
  }
  isMuted() {
    return this.muted;
  }
  toggleMute() {
    this.muted = !this.muted;
    if (this.bgm) {
      this.bgm.volume = this.muted ? 0 : 0.25;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 1, this.ctx.currentTime, 0.015);
    }
    if (this.muted) {
      this.stopAllOneShots();
      if (this.voicePlayer) {
        this.voicePlayer.pause();
      }
    }
    return this.muted;
  }
  setSlowMoDuck(active) {
    if (!this.bgm || this.muted) return;
    this.bgm.volume = active ? 0.11 : 0.25;
  }
  createUiClickBuffer(ctx) {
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
  playSfx(name, volume = 0.72) {
    if (!this.unlocked || this.muted || name === "roll") return;
    if (name === "ui_click" && this.uiClickBuf && this.ctx && this.masterGain) {
      this.playBuffer(this.uiClickBuf, { gain: Math.max(0, Math.min(1, volume)) * 0.55, priority: true });
      return;
    }
    if (name === "slowmo" && this.ctx && this.masterGain) {
      if (!this.slowmoBuf) {
        this.slowmoBuf = this.createSlowMoBuffer(this.ctx);
      }
      this.playBuffer(this.slowmoBuf, { gain: Math.max(0, Math.min(1, volume)) * 0.65, priority: true });
      return;
    }
    let pool = this.sfxPool.get(name);
    if (!pool) {
      const a = new Audio(SFX_PATHS[name]);
      a.preload = "auto";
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
    audio.play().catch(() => {
    });
  }
  /**
   * Starts the wooden-lane bowling ball rolling rumble using persistent rollLowpass -> rollOutGain nodes.
   */
  startRollSound() {
    if (!this.unlocked || this.muted) return;
    this.stopRollSound();
    if (!this.ctx || !this.rollLowpass || !this.rollOutGain) return;
    if (!this.laneRumbleBuf) {
      this.laneRumbleBuf = this.createLaneRumbleBuffer(this.ctx, 1.4);
    }
    if (this.ctx.state !== "running") {
      this.ctx.resume().catch(() => {
      });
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
      this.rollOutGain.gain.setValueAtTime(1e-3, now);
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
  updateRollSound(speedMps, inGutter, inPit = false) {
    if (!this.rollActive || !this.rollSource || !this.rollLowpass || !this.rollOutGain || !this.ctx || this.muted) return;
    if (inGutter || inPit || speedMps < 0.35) {
      this.stopRollSound();
      return;
    }
    const nowMs = performance.now();
    if (nowMs - this.lastRollUpdateMs < 55) return;
    this.lastRollUpdateMs = nowMs;
    const now = this.ctx.currentTime;
    const norm = Math.max(0, Math.min(1, speedMps / 10.5));
    this.rollOutGain.gain.setTargetAtTime(0.1 + norm * 0.34, now, 0.05);
    this.rollLowpass.frequency.setTargetAtTime(160 + norm * 220, now, 0.05);
    this.rollSource.playbackRate.setTargetAtTime(0.82 + norm * 0.34, now, 0.06);
  }
  stopRollSound() {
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
    }
  }
  playGutterDrop() {
    this.stopRollSound();
    if (!this.unlocked || this.muted) return;
    this.playBuffer(this.gutterDropBuf, {
      gain: 0.68,
      rate: 0.94 + Math.random() * 0.12,
      priority: true
    });
  }
  playBackstopThud(speedMps = 6.5) {
    if (!this.unlocked || this.muted) return;
    const intensity = Math.max(0.35, Math.min(1, speedMps / 8.5));
    this.playBuffer(this.backstopThudBuf, {
      gain: 0.52 * intensity,
      rate: 0.92 + Math.random() * 0.14
    });
  }
  /**
   * Crisp, exhilarating "カキーン！ガラガラガラーン！" pocket impact (1 single stereo BufferSource!).
   */
  playPinImpact(speedMps = 8.5) {
    if (!this.unlocked || this.muted) return;
    const intensity = Math.max(0.5, Math.min(1, speedMps / 9));
    this.playBuffer(this.pocketImpactBuf, {
      gain: 0.96 * intensity,
      rate: 0.97 + Math.random() * 0.08,
      priority: true
    });
  }
  /**
   * Bright hard-maple "カキーン！" pin-to-pin collision crack.
   */
  playPinClack(intensity = 0.65) {
    if (!this.unlocked || this.muted || this.pinClackBufs.length === 0) return;
    const nowMs = performance.now();
    if (nowMs - this.lastClackMs < 42) return;
    this.lastClackMs = nowMs;
    const vol = Math.max(0.2, Math.min(0.95, intensity));
    const buf = this.pinClackBufs[Math.floor(Math.random() * this.pinClackBufs.length)];
    this.playBuffer(buf, {
      gain: 0.56 * vol,
      rate: 0.92 + Math.random() * 0.24
    });
  }
  /**
   * Crisp tumbling "ガラガラ！カラン！" pin scatter across the hardwood deck.
   */
  playPinFall(intensity = 0.55) {
    if (!this.unlocked || this.muted || this.pinScatterBufs.length === 0) return;
    const nowMs = performance.now();
    if (nowMs - this.lastFallMs < 68) return;
    this.lastFallMs = nowMs;
    const vol = Math.max(0.22, Math.min(0.9, intensity));
    const buf = this.pinScatterBufs[Math.floor(Math.random() * this.pinScatterBufs.length)];
    this.playBuffer(buf, {
      gain: 0.58 * vol,
      rate: 0.92 + Math.random() * 0.2
    });
  }
  /**
   * Grand Strike crowd buzz ("ザワつき") + roaring cheer + luxurious brass/chime fanfare!
   * Plays just 2 pre-baked stereo buffers (zero runtime oscillator/convolver overhead).
   */
  playCelebrationAudio(kind, streak = 1, isPlayer = true) {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const scale = isPlayer ? 1 : 0.78;
    const isBigStreak = kind === "strike" && streak >= 2;
    if (kind === "strike") {
      if (!this.strikeCrowdBuf) {
        this.strikeCrowdBuf = this.createStrikeCrowdBuzzBuffer(this.ctx, 2.3);
      }
      const fanfare = isBigStreak ? this.turkeyFanfareBuf ?? (this.turkeyFanfareBuf = this.createStrikeFanfareBuffer(this.ctx, true)) : this.strikeFanfareBuf ?? (this.strikeFanfareBuf = this.createStrikeFanfareBuffer(this.ctx, false));
      this.playBuffer(this.strikeCrowdBuf, {
        gain: (isBigStreak ? 0.78 : 0.68) * scale,
        rate: isBigStreak ? 1.03 : 1,
        priority: true
      });
      this.playBuffer(fanfare, {
        gain: (isBigStreak ? 0.64 : 0.56) * scale,
        delaySec: 0.05,
        priority: true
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
        priority: true
      });
      this.playBuffer(this.spareFanfareBuf, {
        gain: 0.44 * scale,
        delaySec: 0.04,
        priority: true
      });
    }
  }
  stopActiveVoice() {
    if (this.activeVoiceSource) {
      const src = this.activeVoiceSource;
      this.activeVoiceSource = null;
      src.onended = null;
      try {
        src.stop();
        src.disconnect();
      } catch {
      }
    }
  }
  playDecodedVoiceBuffer(buf, volume) {
    if (!this.ctx || !this.voiceGain || this.muted) return;
    if (this.ctx.state !== "running") {
      this.ctx.resume().catch(() => {
      });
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
        }
      };
      src.start();
    } catch {
    }
  }
  playVoiceFallbackElement(path, volume) {
    if (!this.voicePlayer) {
      this.voicePlayer = new Audio();
      this.voicePlayer.preload = "none";
    }
    this.voicePlayer.pause();
    if (!this.voicePlayer.src.endsWith(path)) {
      this.voicePlayer.src = path;
    }
    this.voicePlayer.currentTime = 0;
    this.voicePlayer.volume = Math.max(0, Math.min(1, volume));
    this.voicePlayer.play().catch(() => {
    });
  }
  playVoice(name, volume = 0.88) {
    if (!this.unlocked || this.muted) return;
    const path = VOICE_PATHS[name];
    if (!path) return;
    if (this.ctx && this.voiceGain) {
      const cached = this.voiceBufCache.get(name);
      if (cached) {
        this.playDecodedVoiceBuffer(cached, volume);
        return;
      }
      if (!this.voiceFetchInFlight.has(name)) {
        this.voiceFetchInFlight.add(name);
        fetch(path).then((res) => res.ok ? res.arrayBuffer() : null).then((arr) => arr && this.ctx ? this.ctx.decodeAudioData(arr) : null).then((decoded) => {
          if (!decoded) return;
          if (this.voiceBufCache.size >= 10) {
            const oldest = this.voiceBufCache.keys().next().value;
            if (oldest) this.voiceBufCache.delete(oldest);
          }
          this.voiceBufCache.set(name, decoded);
          if (!this.muted) {
            this.playDecodedVoiceBuffer(decoded, volume);
          }
        }).catch(() => {
          if (!this.muted) {
            this.playVoiceFallbackElement(path, volume);
          }
        }).finally(() => {
          this.voiceFetchInFlight.delete(name);
        });
      }
      return;
    }
    this.playVoiceFallbackElement(path, volume);
  }
  playCharacterVoice(bowlerId, kind, volume = 0.88) {
    const key = `vo_${bowlerId}_${kind}`;
    this.playVoice(key, volume);
  }
};

// src/bowlingRules.ts
var BowlingScorecard = class {
  rolls = [];
  rollGutterFlags = [];
  frameRollStarts = [0];
  currentFrameIndex = 0;
  // 0..9
  currentFrameRolls = [];
  strikesCount = 0;
  sparesCount = 0;
  consecutiveStrikes = 0;
  reset() {
    this.rolls = [];
    this.rollGutterFlags = [];
    this.frameRollStarts = [0];
    this.currentFrameIndex = 0;
    this.currentFrameRolls = [];
    this.strikesCount = 0;
    this.sparesCount = 0;
    this.consecutiveStrikes = 0;
  }
  getFrameIndex() {
    return this.currentFrameIndex;
  }
  getRollIndexInFrame() {
    return this.currentFrameRolls.length;
  }
  isGameComplete() {
    return this.currentFrameIndex >= 10;
  }
  getRemainingPins() {
    if (this.isGameComplete()) return 10;
    if (this.currentFrameIndex < 9) {
      if (this.currentFrameRolls.length === 0) return 10;
      return Math.max(0, 10 - this.currentFrameRolls[0]);
    }
    const r = this.currentFrameRolls;
    if (r.length === 0) return 10;
    if (r.length === 1) {
      return r[0] === 10 ? 10 : Math.max(0, 10 - r[0]);
    }
    if (r.length === 2) {
      if (r[0] === 10) {
        return r[1] === 10 ? 10 : Math.max(0, 10 - r[1]);
      }
      if (r[0] + r[1] === 10) {
        return 10;
      }
      return 0;
    }
    return 0;
  }
  recordRoll(rawPinsKnocked, isGutter = false) {
    if (this.isGameComplete()) {
      return {
        outcome: "open",
        frameComplete: true,
        gameComplete: true,
        needsFullPinReset: true,
        pinsKnocked: 0,
        strikeStreak: this.consecutiveStrikes
      };
    }
    const maxPossible = this.getRemainingPins();
    const pins = Math.max(0, Math.min(maxPossible, Math.round(rawPinsKnocked)));
    const effectiveGutter = pins === 0 && isGutter;
    const zeroOutcome = effectiveGutter ? "gutter" : "miss";
    this.rolls.push(pins);
    this.rollGutterFlags.push(effectiveGutter);
    this.currentFrameRolls.push(pins);
    let outcome = "open";
    let frameComplete = false;
    let needsFullPinReset = false;
    if (this.currentFrameIndex < 9) {
      if (this.currentFrameRolls.length === 1) {
        if (pins === 10) {
          outcome = "strike";
          this.strikesCount++;
          frameComplete = true;
          needsFullPinReset = true;
        } else {
          outcome = pins === 0 ? zeroOutcome : "open";
          frameComplete = false;
          needsFullPinReset = false;
        }
      } else {
        const total = this.currentFrameRolls[0] + pins;
        if (total === 10) {
          outcome = "spare";
          this.sparesCount++;
        } else {
          outcome = pins === 0 ? zeroOutcome : "open";
        }
        frameComplete = true;
        needsFullPinReset = true;
      }
    } else {
      const r = this.currentFrameRolls;
      if (r.length === 1) {
        if (pins === 10) {
          outcome = "strike";
          this.strikesCount++;
          needsFullPinReset = true;
        } else {
          outcome = pins === 0 ? zeroOutcome : "open";
          needsFullPinReset = false;
        }
        frameComplete = false;
      } else if (r.length === 2) {
        if (r[0] === 10) {
          if (pins === 10) {
            outcome = "strike";
            this.strikesCount++;
            needsFullPinReset = true;
          } else {
            outcome = pins === 0 ? zeroOutcome : "open";
            needsFullPinReset = false;
          }
          frameComplete = false;
        } else if (r[0] + r[1] === 10) {
          outcome = "spare";
          this.sparesCount++;
          needsFullPinReset = true;
          frameComplete = false;
        } else {
          outcome = pins === 0 ? zeroOutcome : "open";
          frameComplete = true;
          needsFullPinReset = true;
        }
      } else {
        if (pins === 10 && (r[1] === 10 || r[0] + r[1] === 10)) {
          outcome = "strike";
          this.strikesCount++;
        } else if (r[0] === 10 && r[1] < 10 && r[1] + pins === 10) {
          outcome = "spare";
          this.sparesCount++;
        } else {
          outcome = pins === 0 ? zeroOutcome : "open";
        }
        frameComplete = true;
        needsFullPinReset = true;
      }
    }
    if (outcome === "strike") {
      this.consecutiveStrikes++;
    } else {
      this.consecutiveStrikes = 0;
    }
    if (frameComplete) {
      this.currentFrameIndex++;
      this.currentFrameRolls = [];
      if (this.currentFrameIndex < 10) {
        this.frameRollStarts.push(this.rolls.length);
      }
    }
    return {
      outcome,
      frameComplete,
      gameComplete: this.isGameComplete(),
      needsFullPinReset,
      pinsKnocked: pins,
      strikeStreak: this.consecutiveStrikes
    };
  }
  getFramesView() {
    const views = [];
    let runningTotal = 0;
    const zeroSymbol = (rollGlobalIdx) => this.rollGutterFlags[rollGlobalIdx] ? "G" : "-";
    for (let f = 0; f < 10; f++) {
      const startIdx = this.frameRollStarts[f];
      if (startIdx === void 0 || startIdx >= this.rolls.length) {
        views.push({
          frameIndex: f,
          rolls: [],
          symbols: f === 9 ? ["", "", ""] : ["", ""],
          cumulativeScore: null,
          isComplete: false
        });
        continue;
      }
      const endIdx = f < 9 && this.frameRollStarts[f + 1] !== void 0 ? this.frameRollStarts[f + 1] : this.rolls.length;
      const fRolls = this.rolls.slice(startIdx, endIdx);
      if (f < 9) {
        const r0 = fRolls[0];
        const r1 = fRolls[1];
        const isStrike = r0 === 10;
        const isSpare = !isStrike && r1 !== void 0 && r0 + r1 === 10;
        const isComplete = isStrike || r1 !== void 0;
        const symbols = ["", ""];
        if (isStrike) {
          symbols[0] = "";
          symbols[1] = "X";
        } else {
          symbols[0] = r0 === 0 ? zeroSymbol(startIdx) : String(r0);
          if (r1 !== void 0) {
            symbols[1] = isSpare ? "/" : r1 === 0 ? zeroSymbol(startIdx + 1) : String(r1);
          }
        }
        let cum = null;
        if (isStrike) {
          if (this.rolls[startIdx + 1] !== void 0 && this.rolls[startIdx + 2] !== void 0) {
            runningTotal += 10 + this.rolls[startIdx + 1] + this.rolls[startIdx + 2];
            cum = runningTotal;
          }
        } else if (isSpare) {
          if (this.rolls[startIdx + 2] !== void 0) {
            runningTotal += 10 + this.rolls[startIdx + 2];
            cum = runningTotal;
          }
        } else if (isComplete) {
          runningTotal += r0 + r1;
          cum = runningTotal;
        }
        views.push({
          frameIndex: f,
          rolls: fRolls,
          symbols,
          cumulativeScore: cum,
          isComplete
        });
      } else {
        const r0 = fRolls[0];
        const r1 = fRolls[1];
        const r2 = fRolls[2];
        const symbols = ["", "", ""];
        if (r0 !== void 0) {
          symbols[0] = r0 === 10 ? "X" : r0 === 0 ? zeroSymbol(startIdx) : String(r0);
        }
        if (r1 !== void 0) {
          if (r0 === 10) {
            symbols[1] = r1 === 10 ? "X" : r1 === 0 ? zeroSymbol(startIdx + 1) : String(r1);
          } else if (r0 + r1 === 10) {
            symbols[1] = "/";
          } else {
            symbols[1] = r1 === 0 ? zeroSymbol(startIdx + 1) : String(r1);
          }
        }
        if (r2 !== void 0) {
          if (r0 === 10 && r1 === 10) {
            symbols[2] = r2 === 10 ? "X" : r2 === 0 ? zeroSymbol(startIdx + 2) : String(r2);
          } else if (r0 === 10 && r1 !== void 0 && r1 < 10 && r1 + r2 === 10) {
            symbols[2] = "/";
          } else if (r0 !== void 0 && r1 !== void 0 && r0 + r1 === 10) {
            symbols[2] = r2 === 10 ? "X" : r2 === 0 ? zeroSymbol(startIdx + 2) : String(r2);
          } else {
            symbols[2] = r2 === 0 ? zeroSymbol(startIdx + 2) : String(r2);
          }
        }
        const isComplete = this.currentFrameIndex >= 10;
        let cum = null;
        if (isComplete) {
          runningTotal += fRolls.reduce((acc, v) => acc + v, 0);
          cum = runningTotal;
        }
        views.push({
          frameIndex: 9,
          rolls: fRolls,
          symbols,
          cumulativeScore: cum,
          isComplete
        });
      }
    }
    return views;
  }
  getTotalScore() {
    const views = this.getFramesView();
    let best = 0;
    for (const v of views) {
      if (v.cumulativeScore !== null) {
        best = v.cumulativeScore;
      }
    }
    return best;
  }
};

// src/celebrationFx.ts
var MAX_PARTICLES = 76;
var STRIKE_PALETTE = ["#ffd166", "#ff9f1c", "#ff4d6d", "#ffffff", "#00e5ff", "#ffe699"];
var TURKEY_PALETTE = ["#ffd166", "#ff4d6d", "#c77dff", "#00e5ff", "#ffffff", "#ff9f1c"];
var SPARE_PALETTE = ["#00e5ff", "#72efdd", "#2ec4b6", "#ffffff", "#ffd166", "#90e0ef"];
var CelebrationFX = class {
  constructor(canvas) {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) {
      throw new Error("Could not acquire 2D context for celebration fx canvas");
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
        color: "#ffd166",
        life: 0,
        maxLife: 1
      });
    }
    this.canvas.style.display = "none";
    this.handleResize();
  }
  canvas;
  ctx;
  width = 1280;
  height = 720;
  particles = [];
  active = false;
  elapsed = 0;
  duration = 2.6;
  kind = "strike";
  streak = 1;
  lightMode = false;
  setLightMode(light) {
    this.lightMode = light;
  }
  handleResize() {
    const parent = this.canvas.parentElement;
    const vw = Math.max(1, parent ? parent.clientWidth : window.innerWidth);
    const vh = Math.max(1, parent ? parent.clientHeight : window.innerHeight);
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
  isActive() {
    return this.active;
  }
  clear() {
    this.active = false;
    this.elapsed = 0;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles[i].active = false;
    }
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.globalAlpha = 1;
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.canvas.style.display = "none";
  }
  trigger(kind, streak = 1, durationSec) {
    this.canvas.style.display = "block";
    this.handleResize();
    this.kind = kind;
    this.streak = Math.max(1, streak);
    this.elapsed = 0;
    this.duration = durationSec ?? (kind === "strike" ? streak >= 2 ? 2.15 : 2 : 1.85);
    this.active = true;
    const palette = kind === "spare" ? SPARE_PALETTE : streak >= 3 ? TURKEY_PALETTE : STRIKE_PALETTE;
    const baseCount = kind === "strike" ? streak >= 2 ? 72 : 60 : 48;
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
  update(dt) {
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
    const isStrike = this.kind === "strike";
    if (this.elapsed < 0.55) {
      const t = this.elapsed / 0.55;
      const flashAlpha = t < 0.14 ? t / 0.14 * (isStrike ? 0.52 : 0.38) : (1 - (t - 0.14) / 0.86) * (isStrike ? 0.52 : 0.38);
      if (flashAlpha > 5e-3) {
        const grad = ctx.createRadialGradient(cx, cy, maxR * 0.05, cx, cy, maxR);
        if (isStrike) {
          grad.addColorStop(0, `rgba(255, 250, 210, ${(flashAlpha * 1.15).toFixed(3)})`);
          grad.addColorStop(0.42, `rgba(255, 196, 46, ${(flashAlpha * 0.72).toFixed(3)})`);
          grad.addColorStop(1, "rgba(255, 77, 109, 0)");
        } else {
          grad.addColorStop(0, `rgba(225, 255, 255, ${(flashAlpha * 1.1).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(0, 229, 255, ${(flashAlpha * 0.65).toFixed(3)})`);
          grad.addColorStop(1, "rgba(46, 196, 182, 0)");
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }
    }
    if (this.elapsed < 1.65) {
      const rayProgress = this.elapsed / 1.65;
      const fadeIn = Math.min(1, this.elapsed / 0.12);
      const fadeOut = 1 - Math.max(0, (rayProgress - 0.45) / 0.55);
      const rayAlpha = fadeIn * fadeOut * (isStrike ? 0.24 : 0.18);
      if (rayAlpha > 5e-3) {
        const rayCount = isStrike ? this.streak >= 2 ? 16 : 12 : 10;
        const rotOffset = this.elapsed * (isStrike ? 0.48 : 0.36);
        const cosR = Math.cos(rotOffset);
        const sinR = Math.sin(rotOffset);
        ctx.setTransform(cosR, sinR, -sinR, cosR, cx, cy);
        ctx.fillStyle = isStrike ? `rgba(255, 218, 102, ${rayAlpha.toFixed(3)})` : `rgba(114, 239, 221, ${rayAlpha.toFixed(3)})`;
        const step = Math.PI * 2 / rayCount;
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
        ctx.strokeStyle = isStrike ? rIdx === 0 ? `rgba(255, 224, 102, ${alpha.toFixed(3)})` : `rgba(255, 107, 138, ${alpha.toFixed(3)})` : `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
        ctx.stroke();
      }
    }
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
      this.canvas.style.display = "none";
    }
  }
};

// src/cpuAi.ts
import * as THREE4 from "three";
var BALL_VOLUME = 4 / 3 * Math.PI * BALL_RADIUS * BALL_RADIUS * BALL_RADIUS;
var GRAVITY = 9.81;
var LATERAL_ROLL_FACTOR = 0.94;
var SPIN_DRIFT_COEFF = 5e-3;
var BACKEND_IMPULSE_SCALE = 2.9;
function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}
function simulateBallXAtZ(startX, angleRad, targetZ, power, hookMode, profile) {
  const clampedPower = clamp(power, 0.18, 1);
  const maxAngle = (0.35 + clampedPower * 1.35) * Math.PI * 0.5;
  const rawPendulumSpeed = Math.sqrt(2 * GRAVITY * 0.72 * (1 - Math.cos(maxAngle)));
  const releaseSpeed = (4.6 + rawPendulumSpeed * 1.25) * profile.traits.speedMult;
  const baseHook = hookMode === "left" ? -1 : hookMode === "right" ? 1 : 0;
  const hookSpinStrength = baseHook * (1.25 + clampedPower * 1.15) * profile.traits.hookMult;
  const ballMass = BALL_VOLUME * profile.traits.ballDensity;
  const backendStartZ = profile.traits.backendStartZ;
  const backendSpan = Math.max(3.5, Math.abs(HEADPIN_Z - backendStartZ) - 1.5);
  const dt = 1 / 60;
  const linDamp = 1 / (1 + 0.03 * dt);
  let x = startX;
  let z = 0.15;
  let vx = Math.sin(angleRad) * releaseSpeed * LATERAL_ROLL_FACTOR + hookSpinStrength * SPIN_DRIFT_COEFF;
  let vz = -Math.cos(angleRad) * releaseSpeed;
  let maxAbsX = Math.abs(x);
  for (let step = 0; step < 300 && z > targetZ; step++) {
    if (Math.abs(hookSpinStrength) > 0.01 && z < backendStartZ && z > HEADPIN_Z - 0.4) {
      const backendFactor = Math.min(
        1,
        (-z - Math.abs(backendStartZ)) / backendSpan
      );
      const lateralForce = hookSpinStrength * backendFactor * 1.45 * BACKEND_IMPULSE_SCALE;
      vx += lateralForce / ballMass * dt;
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
function solveLaunchAngleRad(startX, targetX, targetZ, power, hookMode, profile) {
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
function computeSpareTarget(standingPins, difficulty) {
  if (standingPins.length === 1) {
    const p = standingPins[0].position;
    const tx2 = clamp(p.x, -0.425, 0.425);
    return { targetX: tx2, targetZ: p.z, isCorner: Math.abs(p.x) > 0.22 };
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
  const midX = (minX + maxX) * 0.5;
  const hasCenterPin = standingPins.some(
    (p) => Math.abs(p.position.x - midX) < 0.14
  );
  if (spanX > 0.36 && !hasCenterPin) {
    let chosen = standingPins[0];
    for (const pin of standingPins) {
      if (pin.position.z > chosen.position.z + 0.05 || Math.abs(pin.position.z - chosen.position.z) <= 0.05 && Math.abs(pin.position.x) < Math.abs(chosen.position.x)) {
        chosen = pin;
      }
    }
    const px = chosen.position.x;
    const edgeOffset = difficulty === "hard" ? -Math.sign(px || 1) * 0.072 : 0;
    const tx2 = clamp(px + edgeOffset, -0.425, 0.425);
    return {
      targetX: tx2,
      targetZ: chosen.position.z,
      isCorner: Math.abs(px) > 0.22
    };
  }
  const blendX = frontPin.position.x * 0.55 + avgX * 0.45;
  const blendZ = frontPin.position.z * 0.5 + avgZ * 0.5;
  const tx = clamp(blendX, -0.425, 0.425);
  return {
    targetX: tx,
    targetZ: blendZ,
    isCorner: Math.abs(tx) > 0.22
  };
}
function planCpuShot(difficulty, cpuProfile, pinPoses) {
  const standingPins = pinPoses.filter((p) => p.active && p.standing);
  const standingCount = standingPins.length;
  if (difficulty === "easy") {
    const curveBias = cpuProfile.typeId === "curve" ? 0.19 : 0.11;
    const aimX2 = standingCount === 10 ? curveBias + (Math.random() - 0.5) * 0.13 : (Math.random() - 0.5) * 0.25;
    const angleRad2 = THREE4.MathUtils.degToRad(
      -aimX2 * 5.8 + (Math.random() - 0.5) * 1.4
    );
    const power2 = 0.72 + Math.random() * 0.24;
    const spread2 = cpuProfile.typeId === "control" ? 0.24 : 0.42;
    const releaseOffset2 = (Math.random() - 0.5) * spread2;
    const hookMode2 = aimX2 >= 0 ? "left" : "right";
    return { aimX: aimX2, angleRad: angleRad2, power: power2, releaseOffset: releaseOffset2, hookMode: hookMode2 };
  }
  const isHard = difficulty === "hard";
  if (standingCount === 10 || standingCount === 0) {
    let baseStartX2 = 0.16;
    let powerMin = 0.8;
    let powerRange = 0.14;
    if (isHard) {
      if (cpuProfile.typeId === "curve") {
        baseStartX2 = 0.22;
        powerMin = 0.86;
        powerRange = 0.08;
      } else if (cpuProfile.typeId === "power") {
        baseStartX2 = 0.16;
        powerMin = 0.9;
        powerRange = 0.07;
      } else if (cpuProfile.typeId === "speed") {
        baseStartX2 = 0.15;
        powerMin = 0.88;
        powerRange = 0.08;
      } else {
        baseStartX2 = 0.17;
        powerMin = 0.86;
        powerRange = 0.07;
      }
    } else {
      baseStartX2 = cpuProfile.typeId === "curve" ? 0.2 : 0.14;
      powerMin = 0.78;
      powerRange = 0.15;
    }
    const startJitter2 = isHard ? 0.01 : 0.032;
    const aimX2 = clamp(
      baseStartX2 + (Math.random() - 0.5) * startJitter2 * 2,
      -0.36,
      0.36
    );
    const power2 = powerMin + Math.random() * powerRange;
    const hookMode2 = "left";
    const pocketX = cpuProfile.typeId === "speed" ? 0.062 : 0.073;
    const targetJitter2 = isHard ? 0.012 : 0.048;
    const targetX2 = pocketX + (Math.random() - 0.5) * targetJitter2 * 2;
    const angleRad2 = solveLaunchAngleRad(
      aimX2,
      targetX2,
      HEADPIN_Z,
      power2,
      hookMode2,
      cpuProfile
    );
    const spread2 = isHard ? cpuProfile.typeId === "control" ? 0.022 : 0.038 : cpuProfile.typeId === "control" ? 0.1 : 0.17;
    const releaseOffset2 = (Math.random() - 0.5) * spread2;
    return { aimX: aimX2, angleRad: angleRad2, power: power2, releaseOffset: releaseOffset2, hookMode: hookMode2 };
  }
  const spare = computeSpareTarget(standingPins, isHard ? "hard" : "normal");
  const targetJitter = isHard ? 0.012 : 0.055;
  const targetX = clamp(
    spare.targetX + (Math.random() - 0.5) * targetJitter * 2,
    -0.43,
    0.43
  );
  const hookMode = "straight";
  const baseStartX = spare.isCorner ? clamp(-spare.targetX * 0.55, -0.3, 0.3) : clamp(spare.targetX * 0.45, -0.22, 0.22);
  const startJitter = isHard ? 0.01 : 0.03;
  const aimX = clamp(
    baseStartX + (Math.random() - 0.5) * startJitter * 2,
    -0.36,
    0.36
  );
  const power = isHard ? 0.85 + Math.random() * 0.08 : 0.76 + Math.random() * 0.14;
  const angleRad = solveLaunchAngleRad(
    aimX,
    targetX,
    spare.targetZ,
    power,
    hookMode,
    cpuProfile
  );
  const spread = isHard ? cpuProfile.typeId === "control" ? 0.02 : 0.032 : cpuProfile.typeId === "control" ? 0.1 : 0.18;
  const releaseOffset = (Math.random() - 0.5) * spread;
  return { aimX, angleRad, power, releaseOffset, hookMode };
}

// src/platform.ts
var STORAGE_KEY = "strike_duel_3d_save_v2";
var memStore = /* @__PURE__ */ new Map();
var DEFAULT_SAVE = {
  bestScore: 0,
  wins: 0,
  bowlerId: "classic",
  difficulty: "easy"
};
function isValidBowlerId(val) {
  return typeof val === "string" && ALL_BOWLER_IDS.includes(val);
}
function isValidDifficulty(val) {
  return typeof val === "string" && ALL_DIFFICULTIES.includes(val);
}
function safeLocalGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return memStore.get(key) ?? null;
  }
}
function safeLocalSet(key, value) {
  memStore.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
  }
}
async function loadSaveData() {
  try {
    let raw = null;
    if (window.pillowfort?.storage?.get) {
      raw = await Promise.race([
        window.pillowfort.storage.get(STORAGE_KEY),
        new Promise((resolve) => setTimeout(() => resolve(null), 300))
      ]);
    } else {
      raw = safeLocalGet(STORAGE_KEY);
    }
    if (!raw) return { ...DEFAULT_SAVE };
    const parsed = JSON.parse(raw);
    return {
      bestScore: typeof parsed.bestScore === "number" ? parsed.bestScore : 0,
      wins: typeof parsed.wins === "number" ? parsed.wins : 0,
      bowlerId: isValidBowlerId(parsed.bowlerId) ? parsed.bowlerId : "classic",
      difficulty: isValidDifficulty(parsed.difficulty) ? parsed.difficulty : "easy"
    };
  } catch {
    return { ...DEFAULT_SAVE };
  }
}
function saveGameData(data) {
  const payload = JSON.stringify(data);
  if (window.pillowfort?.storage?.set) {
    window.pillowfort.storage.set(STORAGE_KEY, payload).catch(() => {
      safeLocalSet(STORAGE_KEY, payload);
    });
  } else {
    safeLocalSet(STORAGE_KEY, payload);
  }
}

// src/ui.ts
var MOOD_CELL_INDEX = {
  confident: 0,
  happy: 1,
  shocked: 2,
  frustrated: 3
};
var GameUI = class {
  constructor(cb) {
    this.cb = cb;
    this.titleOverlay = document.getElementById("title-overlay");
    this.hudOverlay = document.getElementById("hud-overlay");
    this.resultOverlay = document.getElementById("result-overlay");
    this.charFullbodyImgs = Array.from(
      document.querySelectorAll("[data-fullbody]")
    );
    this.charThumbImgs = Array.from(
      document.querySelectorAll("[data-thumb]")
    );
    this.charDetailName = document.getElementById("char-detail-name");
    this.charDetailType = document.getElementById("char-detail-type");
    this.charDetailBall = document.getElementById("char-detail-ball");
    this.charDetailTraitTitle = document.getElementById("char-detail-trait-title");
    this.charDetailTraitDesc = document.getElementById("char-detail-trait-desc");
    this.charShowcaseEl = document.getElementById("char-showcase");
    this.statPowerFill = document.getElementById("stat-power-fill");
    this.statSpeedFill = document.getElementById("stat-speed-fill");
    this.statCurveFill = document.getElementById("stat-curve-fill");
    this.statControlFill = document.getElementById("stat-control-fill");
    this.playerRowEl = document.getElementById("sb-player-frames");
    this.cpuRowEl = document.getElementById("sb-cpu-frames");
    this.playerNameEl = document.getElementById("sb-player-name");
    this.cpuNameEl = document.getElementById("sb-cpu-name");
    this.playerTotalEl = document.getElementById("sb-player-total");
    this.cpuTotalEl = document.getElementById("sb-cpu-total");
    this.turnBadgeEl = document.getElementById("turn-badge");
    this.hudDifficultyBadgeEl = document.getElementById("hud-difficulty-badge");
    this.calloutEl = document.getElementById("dramatic-callout");
    this.celBannerEl = document.getElementById("celebration-banner");
    this.celEnEl = document.getElementById("cel-en");
    this.celJaEl = document.getElementById("cel-ja");
    this.celSubEl = document.getElementById("cel-sub");
    this.rivalBoxEl = document.getElementById("rival-reaction");
    this.rivalPortraitImg = document.getElementById("rival-portrait-img");
    this.rivalSpeechNameEl = document.getElementById("rival-speech-name");
    this.rivalTextEl = document.getElementById("rival-text");
    this.cutInEl = document.getElementById("throw-cutin");
    this.cutInImgs = Array.from(
      document.querySelectorAll("[data-cutin]")
    );
    this.cutInNameEl = document.getElementById("cutin-name");
    this.cutInPhraseEl = document.getElementById("cutin-phrase");
    this.aimDockEl = document.getElementById("aim-dock");
    this.gaugeDockEl = document.getElementById("gauge-dock");
    this.timingTrackEl = document.getElementById("timing-track");
    this.powerFillEl = document.getElementById("power-fill");
    this.pendulumArmEl = document.getElementById("pendulum-arm");
    this.timingNeedleWrapEl = document.getElementById("timing-needle-wrap");
    this.gaugePromptEl = document.getElementById("gauge-prompt");
    this.speedReadoutEl = document.getElementById("speed-readout");
    this.muteBtnEl = document.getElementById("btn-mute");
    this.qualityBtnEls = Array.from(
      document.querySelectorAll("[data-quality-toggle]")
    );
    this.bestScoreEl = document.getElementById("title-best-score");
    this.resultTitleEl = document.getElementById("result-title");
    this.resultPlayerLabelEl = document.getElementById("result-player-label");
    this.resultCpuLabelEl = document.getElementById("result-cpu-label");
    this.resultPlayerScoreEl = document.getElementById("result-player-score");
    this.resultCpuScoreEl = document.getElementById("result-cpu-score");
    this.resultStatsEl = document.getElementById("result-stats");
    this.resultRivalQuoteEl = document.getElementById("result-rival-quote");
    this.resultRivalPortraitImg = document.getElementById(
      "result-rival-portrait-img"
    );
    this.playerFrameCells = this.buildScoreboardRowCells(this.playerRowEl);
    this.cpuFrameCells = this.buildScoreboardRowCells(this.cpuRowEl);
    this.bindEvents();
    this.syncCharacterRosterUI();
  }
  cb;
  titleOverlay;
  hudOverlay;
  resultOverlay;
  // Title Character Select Showcase elements
  charFullbodyImgs = [];
  charThumbImgs = [];
  charDetailName;
  charDetailType;
  charDetailBall;
  charDetailTraitTitle;
  charDetailTraitDesc;
  charShowcaseEl;
  statPowerFill;
  statSpeedFill;
  statCurveFill;
  statControlFill;
  // HUD elements
  playerRowEl;
  cpuRowEl;
  playerNameEl;
  cpuNameEl;
  playerTotalEl;
  cpuTotalEl;
  turnBadgeEl;
  hudDifficultyBadgeEl;
  calloutEl;
  celBannerEl;
  celEnEl;
  celJaEl;
  celSubEl;
  rivalBoxEl;
  rivalPortraitImg;
  rivalSpeechNameEl;
  rivalTextEl;
  cutInEl;
  cutInImgs = [];
  cutInNameEl;
  cutInPhraseEl;
  aimDockEl;
  gaugeDockEl;
  timingTrackEl;
  powerFillEl;
  pendulumArmEl;
  timingNeedleWrapEl;
  gaugePromptEl;
  speedReadoutEl;
  muteBtnEl;
  qualityBtnEls = [];
  bestScoreEl;
  // Result elements
  resultTitleEl;
  resultPlayerLabelEl;
  resultCpuLabelEl;
  resultPlayerScoreEl;
  resultCpuScoreEl;
  resultStatsEl;
  resultRivalQuoteEl;
  resultRivalPortraitImg;
  calloutTimer = 0;
  celTimer = 0;
  rivalTimer = 0;
  cutInTimer = 0;
  cutInRafId = 0;
  lastKmh = -1;
  activePlayerId = "classic";
  activeCpuId = "rival";
  activeDifficulty = "easy";
  blobUrlCache = /* @__PURE__ */ new Map();
  blobFetchInFlight = /* @__PURE__ */ new Map();
  playerFrameCells = [];
  cpuFrameCells = [];
  buildScoreboardRowCells(container) {
    container.textContent = "";
    const cells = [];
    for (let i = 0; i < 10; i++) {
      const frameEl = document.createElement("div");
      frameEl.className = i === 9 ? "sb-frame frame-10" : "sb-frame";
      const rollsEl = document.createElement("div");
      rollsEl.className = "sb-rolls";
      const rollCount = i === 9 ? 3 : 2;
      const rollEls = [];
      for (let r = 0; r < rollCount; r++) {
        const span = document.createElement("span");
        span.className = "roll-cell";
        span.textContent = "\xA0";
        rollsEl.appendChild(span);
        rollEls.push(span);
      }
      const cumEl = document.createElement("div");
      cumEl.className = "sb-cum";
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
  fetchAssetBlobUrl(path) {
    const cached = this.blobUrlCache.get(path);
    if (cached) return Promise.resolve(cached);
    const pending = this.blobFetchInFlight.get(path);
    if (pending) return pending;
    const req = (async () => {
      try {
        const res = await fetch(path);
        if (!res.ok) return null;
        const blob = await res.blob();
        if (!blob || blob.size === 0 || blob.type.includes("text/html")) return null;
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
  assignAssetImage(img, path) {
    if (img.dataset.loadedPath === path && img.complete && img.naturalWidth > 0) {
      return;
    }
    img.dataset.loadedPath = path;
    img.dataset.fallbackStage = "0";
    img.loading = "eager";
    img.decoding = "async";
    img.onerror = () => {
      if (img.dataset.loadedPath !== path) return;
      const stage = img.dataset.fallbackStage ?? "0";
      if (stage === "0") {
        img.dataset.fallbackStage = "1";
        void this.fetchAssetBlobUrl(path).then((blobUrl) => {
          if (img.dataset.loadedPath !== path) return;
          if (blobUrl) {
            img.src = blobUrl;
          } else {
            img.dataset.fallbackStage = "2";
            img.crossOrigin = "anonymous";
            img.src = path;
          }
        });
      } else if (stage === "1") {
        img.dataset.fallbackStage = "2";
        img.crossOrigin = "anonymous";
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
  syncCharacterRosterUI() {
    document.querySelectorAll("[data-bowler]").forEach((btn) => {
      const id = btn.dataset.bowler;
      const profile = CHARACTERS[id];
      if (!profile) return;
      const nameEl = btn.querySelector(".char-card-name");
      const typeEl = btn.querySelector(".char-card-type");
      if (nameEl) nameEl.textContent = profile.nameJa;
      if (typeEl) {
        typeEl.textContent = profile.typeLabelJa;
        typeEl.style.background = profile.accentHex;
      }
    });
    for (const img of this.charThumbImgs) {
      const id = img.dataset.thumb;
      const profile = CHARACTERS[id];
      if (!profile) continue;
      img.alt = profile.nameJa;
      this.assignAssetImage(img, profile.expressionsPath);
    }
    for (const img of this.charFullbodyImgs) {
      const id = img.dataset.fullbody;
      const profile = CHARACTERS[id];
      if (!profile) continue;
      img.alt = profile.nameJa;
      if (id === this.activePlayerId) {
        this.assignAssetImage(img, profile.fullbodyPath);
      }
    }
    for (const img of this.cutInImgs) {
      const id = img.dataset.cutin;
      const profile = CHARACTERS[id];
      if (!profile) continue;
      img.alt = profile.nameJa;
    }
    this.setCharacterSelection(this.activePlayerId);
  }
  setStartLoading(loading) {
    const btn = document.getElementById("btn-start");
    if (!btn) return;
    btn.disabled = loading;
    btn.textContent = loading ? "\u6E96\u5099\u4E2D\u2026" : "\u5BFE\u6226\u30B9\u30BF\u30FC\u30C8\uFF01";
  }
  preloadMatchCutIns(playerId, cpuId) {
    const activeIds = /* @__PURE__ */ new Set([playerId, cpuId]);
    for (const img of this.cutInImgs) {
      const id = img.dataset.cutin;
      if (!activeIds.has(id)) continue;
      const profile = CHARACTERS[id];
      if (profile) {
        this.assignAssetImage(img, profile.frontThrowPath);
      }
    }
  }
  bindEvents() {
    document.getElementById("btn-start")?.addEventListener("click", () => this.cb.onStartMatch());
    document.getElementById("btn-rematch")?.addEventListener("click", () => this.cb.onRematch());
    document.getElementById("btn-return-title")?.addEventListener("click", () => this.cb.onReturnToTitle());
    document.getElementById("btn-hud-title")?.addEventListener("click", () => this.cb.onReturnToTitle());
    this.muteBtnEl.addEventListener("click", () => this.cb.onToggleMute());
    for (const btn of this.qualityBtnEls) {
      btn.addEventListener("click", () => this.cb.onToggleQuality());
    }
    document.querySelectorAll("[data-bowler]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.bowler;
        this.cb.onSelectBowler(id);
      });
    });
    document.querySelectorAll("[data-difficulty]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const level = btn.dataset.difficulty;
        this.cb.onSelectDifficulty(level);
      });
    });
    document.querySelectorAll("[data-hook]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.hook;
        this.cb.onSelectHook(mode);
      });
    });
    document.getElementById("btn-aim-left")?.addEventListener("click", () => this.cb.onNudgeAim(-0.07));
    document.getElementById("btn-aim-right")?.addEventListener("click", () => this.cb.onNudgeAim(0.07));
    document.getElementById("btn-throw-start")?.addEventListener("click", () => this.cb.onActionTap());
    document.getElementById("btn-gauge-tap")?.addEventListener("click", () => this.cb.onActionTap());
  }
  setDifficulty(level) {
    this.activeDifficulty = level;
    const meta = DIFFICULTY_META[level];
    document.querySelectorAll("[data-difficulty]").forEach((btn) => {
      const isSelected = btn.dataset.difficulty === level;
      btn.classList.toggle("selected", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });
    if (this.hudDifficultyBadgeEl) {
      this.hudDifficultyBadgeEl.textContent = `\u96E3\u6613\u5EA6: ${meta.labelJa}`;
      this.hudDifficultyBadgeEl.className = `diff-badge diff-${level}`;
    }
  }
  setCharacterSelection(bowlerId) {
    this.activePlayerId = bowlerId;
    const profile = CHARACTERS[bowlerId];
    document.querySelectorAll("[data-bowler]").forEach((btn) => {
      btn.classList.toggle("selected", btn.dataset.bowler === bowlerId);
    });
    for (const img of this.charFullbodyImgs) {
      const isMatch = img.dataset.fullbody === bowlerId;
      img.classList.toggle("active", isMatch);
      if (isMatch) {
        img.alt = profile.nameJa;
        this.assignAssetImage(img, profile.fullbodyPath);
      }
    }
    this.charDetailName.textContent = profile.nameJa;
    this.charDetailType.textContent = profile.typeLabelJa;
    this.charDetailType.style.background = profile.accentHex;
    this.charDetailBall.textContent = `\u5C02\u7528\u30DC\u30FC\u30EB: ${profile.ballLabelJa}`;
    this.charDetailTraitTitle.textContent = `\u7279\u6027\uFF1A${profile.traitTitleJa}`;
    this.charDetailTraitDesc.textContent = profile.traitDescJa;
    this.charShowcaseEl.style.setProperty("--char-accent", profile.accentHex);
    this.charShowcaseEl.style.setProperty("--char-glow", profile.accentGlow);
    this.statPowerFill.style.transform = `scaleX(${(profile.stats.power * 0.2).toFixed(2)})`;
    this.statSpeedFill.style.transform = `scaleX(${(profile.stats.speed * 0.2).toFixed(2)})`;
    this.statCurveFill.style.transform = `scaleX(${(profile.stats.curve * 0.2).toFixed(2)})`;
    this.statControlFill.style.transform = `scaleX(${(profile.stats.control * 0.2).toFixed(2)})`;
  }
  setPortraitCharacter(img, bowlerId) {
    const profile = CHARACTERS[bowlerId];
    img.alt = profile.nameJa;
    this.assignAssetImage(img, profile.expressionsPath);
  }
  setPortraitMood(img, mood) {
    const idx = MOOD_CELL_INDEX[mood];
    img.style.transform = `translate3d(-${idx * 25}%, 0, 0)`;
  }
  setMatchParticipants(playerId, cpuId) {
    this.activePlayerId = playerId;
    this.activeCpuId = cpuId;
    const player = CHARACTERS[playerId];
    const cpu = CHARACTERS[cpuId];
    this.playerNameEl.textContent = `\u3042\u306A\u305F(${player.shortNameJa})`;
    this.cpuNameEl.textContent = `${cpu.shortNameJa}(CPU)`;
    this.rivalSpeechNameEl.textContent = `${cpu.nameJa}\uFF08${cpu.typeLabelJa}\uFF09`;
    this.rivalSpeechNameEl.style.color = cpu.accentHex;
    this.rivalBoxEl.style.borderColor = cpu.accentHex;
    this.setPortraitCharacter(this.rivalPortraitImg, cpuId);
    this.setPortraitCharacter(this.resultRivalPortraitImg, cpuId);
    this.timingTrackEl.classList.toggle("wide-sweetspot", player.typeId === "control");
  }
  setHookSelection(mode) {
    document.querySelectorAll("[data-hook]").forEach((btn) => {
      btn.classList.toggle("selected", btn.dataset.hook === mode);
    });
  }
  setBestScore(best, wins) {
    this.bestScoreEl.textContent = `\u30CF\u30A4\u30B9\u30B3\u30A2: ${best}  /  \u901A\u7B97\u52DD\u5229: ${wins}\u52DD`;
  }
  setMuted(muted) {
    this.muteBtnEl.textContent = muted ? "\u{1F507} \u6D88\u97F3" : "\u{1F50A} \u97F3\u58F0";
  }
  setQualityMode(mode) {
    const label = mode === "light" ? "\u26A1 \u8EFD\u91CF" : "\u2728 \u6A19\u6E96";
    for (const btn of this.qualityBtnEls) {
      btn.textContent = label;
    }
  }
  setScreen(screen) {
    this.titleOverlay.classList.toggle("hidden", screen !== "title");
    this.hudOverlay.classList.toggle("hidden", screen !== "playing");
    this.resultOverlay.classList.toggle("hidden", screen !== "gameover");
    if (screen !== "playing") {
      this.hideThrowCutIn();
      this.hideCelebrationBanner();
      this.calloutTimer = 0;
      this.calloutEl.classList.remove("visible");
      this.rivalTimer = 0;
      this.rivalBoxEl.classList.remove("visible");
    }
  }
  setPhaseUI(phase, activeTurn, frameIndex) {
    const fNum = Math.min(10, frameIndex + 1);
    const pName = CHARACTERS[this.activePlayerId].shortNameJa;
    const cName = CHARACTERS[this.activeCpuId].shortNameJa;
    if (activeTurn === "player") {
      this.turnBadgeEl.textContent = `\u7B2C${fNum}\u30D5\u30EC\u30FC\u30E0 \u2014 \u3042\u306A\u305F(${pName})\u306E\u30BF\u30FC\u30F3`;
      this.turnBadgeEl.className = "turn-badge player-turn";
    } else {
      this.turnBadgeEl.textContent = `\u7B2C${fNum}\u30D5\u30EC\u30FC\u30E0 \u2014 ${cName} (CPU) \u306E\u30BF\u30FC\u30F3`;
      this.turnBadgeEl.className = "turn-badge cpu-turn";
    }
    this.aimDockEl.classList.toggle("hidden", phase !== "aiming");
    const showGauge = phase === "power" || phase === "release";
    this.gaugeDockEl.classList.toggle("hidden", !showGauge);
    if (phase === "power") {
      this.gaugePromptEl.textContent = "\u30BF\u30C3\u30D7 / SPACE \u3067\u30D1\u30EF\u30FC\u6C7A\u5B9A\uFF01";
    } else if (phase === "release") {
      this.gaugePromptEl.textContent = "\u4E2D\u592E\u30B4\u30FC\u30EB\u30C9\u3067\u30EA\u30EA\u30FC\u30B9\uFF01";
    }
  }
  updateGauge(power, timingPos, phase, speedMult = 1) {
    const clampedPower = Math.max(0, Math.min(1, power));
    this.powerFillEl.style.transform = `scale3d(${clampedPower.toFixed(3)}, 1, 1)`;
    const swingDeg = phase === "power" ? -clampedPower * 72 : timingPos * 42;
    this.pendulumArmEl.style.transform = `rotate3d(0, 0, 1, ${swingDeg.toFixed(1)}deg)`;
    const offsetPct = Math.max(-48, Math.min(48, timingPos * 46));
    this.timingNeedleWrapEl.style.transform = `translate3d(${offsetPct.toFixed(1)}%, 0, 0)`;
    const kmh = Math.round((18 + clampedPower * 19) * speedMult);
    if (kmh !== this.lastKmh) {
      this.lastKmh = kmh;
      this.speedReadoutEl.textContent = `${kmh} km/h`;
    }
  }
  updateScoreboard(playerFrames, playerTotal, cpuFrames, cpuTotal, activeTurn, currentFrameIdx) {
    this.renderFrameRow(
      this.playerFrameCells,
      playerFrames,
      activeTurn === "player" ? currentFrameIdx : -1
    );
    this.renderFrameRow(
      this.cpuFrameCells,
      cpuFrames,
      activeTurn === "cpu" ? currentFrameIdx : -1
    );
    const pStr = String(playerTotal);
    if (this.playerTotalEl.textContent !== pStr) this.playerTotalEl.textContent = pStr;
    const cStr = String(cpuTotal);
    if (this.cpuTotalEl.textContent !== cStr) this.cpuTotalEl.textContent = cStr;
  }
  renderFrameRow(cells, frames, activeFrameIdx) {
    for (let i = 0; i < 10; i++) {
      const cell = cells[i];
      const f = frames[i];
      if (!cell || !f) continue;
      const isActive = i === activeFrameIdx;
      cell.frameEl.classList.toggle("active", isActive);
      for (let r = 0; r < cell.rollEls.length; r++) {
        const span = cell.rollEls[r];
        const sym = f.symbols[r] ?? "";
        const cls = sym === "X" ? "roll-cell strike" : sym === "/" ? "roll-cell spare" : sym === "G" ? "roll-cell gutter" : sym === "-" ? "roll-cell miss" : "roll-cell";
        if (span.className !== cls) span.className = cls;
        const nextText = sym || "\xA0";
        if (span.textContent !== nextText) span.textContent = nextText;
      }
      const scoreText = f.cumulativeScore !== null ? String(f.cumulativeScore) : "";
      if (cell.cumEl.textContent !== scoreText) {
        cell.cumEl.textContent = scoreText;
      }
    }
  }
  showCallout(text, styleClass, duration = 1.9) {
    this.calloutEl.textContent = text;
    this.calloutEl.className = `dramatic-callout visible ${styleClass}`;
    this.calloutTimer = duration;
  }
  showCelebrationBanner(kind, streak = 1, actorLabel, duration = 2.35) {
    this.calloutTimer = 0;
    this.calloutEl.classList.remove("visible");
    let enText = "STRIKE!!";
    let jaText = "\u30B9\u30C8\u30E9\u30A4\u30AF\uFF01\uFF01";
    let subText = actorLabel ? `${actorLabel} \u2014 PERFECT STRIKE!` : "\u30D1\u30FC\u30D5\u30A7\u30AF\u30C8\u30DD\u30B1\u30C3\u30C8\uFF01\uFF01";
    let styleClass = "cel-strike";
    if (kind === "spare") {
      enText = "SPARE!!";
      jaText = "\u30B9\u30DA\u30A2\uFF01\uFF01";
      subText = actorLabel ? `${actorLabel} \u2014 \u30CA\u30A4\u30B9\u30AB\u30D0\u30FC\uFF01` : "\u30CA\u30A4\u30B9\u30AB\u30D0\u30FC\uFF01\uFF01";
      styleClass = "cel-spare";
    } else if (streak >= 4) {
      enText = `${streak}-BAGGER!!`;
      jaText = `${streak}\u9023\u7D9A\u30B9\u30C8\u30E9\u30A4\u30AF\uFF01\uFF01`;
      subText = actorLabel ? `${actorLabel} \u304C\u6B62\u307E\u3089\u306A\u3044\uFF01` : "\u795E\u304C\u304B\u308A\u306E\u9023\u7D9A\u30B9\u30C8\u30E9\u30A4\u30AF\uFF01\uFF01";
      styleClass = "cel-turkey";
    } else if (streak === 3) {
      enText = "TURKEY!!";
      jaText = "\u30BF\u30FC\u30AD\u30FC\uFF01\uFF01";
      subText = actorLabel ? `${actorLabel} \u2014 3\u9023\u7D9A\u30B9\u30C8\u30E9\u30A4\u30AF\uFF01` : "3\u9023\u7D9A\u30B9\u30C8\u30E9\u30A4\u30AF\u9054\u6210\uFF01\uFF01";
      styleClass = "cel-turkey";
    } else if (streak === 2) {
      enText = "DOUBLE!!";
      jaText = "\u30C0\u30D6\u30EB\uFF01\uFF01";
      subText = actorLabel ? `${actorLabel} \u2014 2\u9023\u7D9A\u30B9\u30C8\u30E9\u30A4\u30AF\uFF01` : "2\u9023\u7D9A\u30B9\u30C8\u30E9\u30A4\u30AF\uFF01\uFF01";
      styleClass = "cel-strike";
    }
    this.celEnEl.textContent = enText;
    this.celJaEl.textContent = jaText;
    this.celSubEl.textContent = subText;
    this.celBannerEl.className = `${styleClass} visible animate-slam`;
    this.celTimer = duration;
  }
  hideCelebrationBanner() {
    this.celTimer = 0;
    this.celBannerEl.classList.remove("visible", "animate-slam");
  }
  showRivalReaction(mood, text, duration = 3.6) {
    this.setPortraitMood(this.rivalPortraitImg, mood);
    this.rivalTextEl.textContent = text;
    this.rivalBoxEl.classList.add("visible");
    this.rivalTimer = duration;
  }
  /**
   * Shows the front-facing throwing illustration (正面イラスト) as an energetic side cut-in.
   * Player slides in from the left; CPU slides in from the right.
   */
  showThrowCutIn(bowlerId, isPlayer, duration = 1.75) {
    if (this.cutInRafId) {
      cancelAnimationFrame(this.cutInRafId);
      this.cutInRafId = 0;
    }
    const profile = CHARACTERS[bowlerId];
    for (const img of this.cutInImgs) {
      const isMatch = img.dataset.cutin === bowlerId;
      img.classList.toggle("active", isMatch);
      if (isMatch) {
        img.alt = profile.nameJa;
        this.assignAssetImage(img, profile.frontThrowPath);
      }
    }
    this.cutInNameEl.textContent = profile.nameJa;
    this.cutInPhraseEl.textContent = profile.cutInPhraseJa;
    this.cutInEl.style.setProperty("--cutin-accent", profile.accentHex);
    this.cutInEl.style.setProperty("--cutin-glow", profile.accentGlow);
    this.cutInEl.classList.remove("cutin-left", "cutin-right", "visible");
    this.cutInEl.classList.add(isPlayer ? "cutin-left" : "cutin-right");
    this.cutInTimer = duration;
    this.cutInRafId = requestAnimationFrame(() => {
      this.cutInRafId = 0;
      if (this.cutInTimer > 0) {
        this.cutInEl.classList.add("visible");
      }
    });
  }
  hideThrowCutIn() {
    if (this.cutInRafId) {
      cancelAnimationFrame(this.cutInRafId);
      this.cutInRafId = 0;
    }
    this.cutInTimer = 0;
    this.cutInEl.classList.remove("visible");
  }
  isCutInActive() {
    return this.cutInTimer > 0;
  }
  showResultScreen(playerScore, cpuScore, playerStrikes, playerSpares, cpuStrikes, cpuSpares) {
    const player = CHARACTERS[this.activePlayerId];
    const cpu = CHARACTERS[this.activeCpuId];
    this.setScreen("gameover");
    const diffLabel = DIFFICULTY_META[this.activeDifficulty].labelJa;
    this.resultPlayerLabelEl.textContent = `\u3042\u306A\u305F\uFF08${player.shortNameJa}\uFF09`;
    this.resultCpuLabelEl.textContent = `${cpu.shortNameJa} (CPU\u30FB${diffLabel})`;
    this.resultPlayerScoreEl.textContent = String(playerScore);
    this.resultCpuScoreEl.textContent = String(cpuScore);
    this.resultStatsEl.textContent = `\u3042\u306A\u305F: \u30B9\u30C8\u30E9\u30A4\u30AF ${playerStrikes}\u56DE / \u30B9\u30DA\u30A2 ${playerSpares}\u56DE  \uFF5C  ${cpu.shortNameJa}: \u30B9\u30C8\u30E9\u30A4\u30AF ${cpuStrikes}\u56DE / \u30B9\u30DA\u30A2 ${cpuSpares}\u56DE`;
    let mood = "confident";
    let quote = "";
    if (playerScore > cpuScore) {
      this.resultTitleEl.textContent = "\u52DD\u5229\uFF01\u3042\u306A\u305F\u306E\u52DD\u3061\uFF01";
      this.resultTitleEl.className = "result-title win";
      mood = "frustrated";
      quote = cpu.quotes.playerWin;
    } else if (playerScore < cpuScore) {
      this.resultTitleEl.textContent = `\u6557\u5317\u2026 ${cpu.shortNameJa}\u306E\u52DD\u5229\uFF01`;
      this.resultTitleEl.className = "result-title lose";
      mood = "happy";
      quote = cpu.quotes.cpuWin;
    } else {
      this.resultTitleEl.textContent = "\u5F15\u304D\u5206\u3051\uFF01\u597D\u52DD\u8CA0\uFF01";
      this.resultTitleEl.className = "result-title draw";
      mood = "shocked";
      quote = cpu.quotes.draw;
    }
    this.setPortraitMood(this.resultRivalPortraitImg, mood);
    this.resultRivalQuoteEl.textContent = `${cpu.nameJa}\uFF1A${quote}`;
  }
  update(dt) {
    if (this.calloutTimer > 0) {
      this.calloutTimer -= dt;
      if (this.calloutTimer <= 0) {
        this.calloutEl.classList.remove("visible");
      }
    }
    if (this.celTimer > 0) {
      this.celTimer -= dt;
      if (this.celTimer <= 0) {
        this.celBannerEl.classList.remove("visible", "animate-slam");
      }
    }
    if (this.rivalTimer > 0) {
      this.rivalTimer -= dt;
      if (this.rivalTimer <= 0) {
        this.rivalBoxEl.classList.remove("visible");
      }
    }
    if (this.cutInTimer > 0) {
      this.cutInTimer -= dt;
      if (this.cutInTimer <= 0) {
        this.cutInEl.classList.remove("visible");
      }
    }
  }
};

// src/main.ts
var StrikeDuelGame = class {
  canvas;
  alley;
  physics;
  audio;
  ui;
  celebrationFx;
  playerCard = new BowlingScorecard();
  cpuCard = new BowlingScorecard();
  saveData = {
    bestScore: 0,
    wins: 0,
    bowlerId: "classic",
    difficulty: "easy"
  };
  cpuBowlerId = "rival";
  screen = "title";
  phase = "title";
  activeTurn = "player";
  paused = false;
  contextLost = false;
  // Player aim & pendulum gauge state
  aimX = 0.02;
  aimAngleDeg = 0;
  hookMode = "straight";
  powerPhaseTime = 0;
  powerValue = 0;
  // 0..1
  releasePhaseTime = 0;
  timingPos = -1;
  // -1..+1 (0 = sweet spot)
  lockedReleaseOffset = 0;
  // Roll & slow-motion timing
  rollElapsed = 0;
  settleElapsed = 0;
  lastRollOutcome = null;
  cpuDelayTimer = 0;
  cpuIntroElapsed = 0;
  cpuWindupStarted = false;
  cpuAimX = 0.08;
  cpuAngleRad = 0;
  cpuPower = 0.85;
  cpuReleaseOffset = 0;
  cpuHookMode = "left";
  slowMoTimer = 0;
  slowMoActive = false;
  physicsAccum = 0;
  // Celebration & turn-transition gating (prevents celebration from overlapping the next turn)
  transitionTimer = 0;
  celebrateElapsed = 0;
  pendingTransition = null;
  pendingRivalReaction = null;
  // Pointer drag state for aiming on canvas
  isDraggingAim = false;
  dragStartX = 0;
  dragBaseAimX = 0;
  dragMoved = false;
  // Gamepad edge tracking
  prevGamepadA = false;
  timer = new THREE5.Timer();
  boundLoop = (t) => this.loop(t);
  rafId = null;
  staticRenderQueued = false;
  // Smooth held-key state for 60fps keyboard aiming
  heldKeys = /* @__PURE__ */ new Set();
  // Performance optimization state: shadow throttling, 60fps pacing & auto-light watchdog
  shadowFrameCounter = 0;
  slowFrameAccum = 0;
  slowFrameElapsed = 0;
  autoLightTriggered = false;
  lastRenderTimeMs = 0;
  cpuPreloadTimer = 0;
  userChangedSelection = false;
  pendingStartMatch = false;
  constructor() {
    this.canvas = document.getElementById("game-canvas");
    this.alley = new AlleyScene(this.canvas);
    this.alley.setOnDirtyCallback(() => {
      if (this.screen !== "playing") {
        this.scheduleStaticRender();
      }
    });
    this.physics = new BowlingPhysics();
    this.audio = new AudioManager();
    this.celebrationFx = new CelebrationFX(
      document.getElementById("fx-canvas")
    );
    this.celebrationFx.setLightMode(this.alley.getQualityMode() === "light");
    this.ui = new GameUI({
      onStartMatch: () => {
        this.audio.unlock();
        this.audio.playSfx("ui_click");
        this.startMatch();
      },
      onSelectBowler: (id) => {
        this.audio.unlock();
        this.audio.playSfx("ui_click");
        this.selectCharacter(id);
      },
      onSelectDifficulty: (level) => {
        this.audio.unlock();
        this.audio.playSfx("ui_click");
        this.setDifficulty(level);
      },
      onSelectHook: (mode) => {
        this.audio.unlock();
        this.audio.playSfx("ui_click");
        this.hookMode = mode;
        this.ui.setHookSelection(mode);
      },
      onNudgeAim: (dx) => {
        this.audio.unlock();
        if (this.phase === "aiming") {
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
        this.audio.playSfx("ui_click", 0.5);
        const next = this.alley.getQualityMode() === "standard" ? "light" : "standard";
        this.alley.setQualityMode(next);
        this.celebrationFx.setLightMode(next === "light");
        this.ui.setQualityMode(next);
        this.autoLightTriggered = true;
      },
      onReturnToTitle: () => {
        this.audio.unlock();
        this.audio.playSfx("ui_click");
        this.returnToTitle();
      },
      onRematch: () => {
        this.audio.unlock();
        this.audio.playSfx("ui_click");
        this.startMatch();
      }
    });
    this.bindInputListeners();
    this.exposeWindowHandle();
  }
  startLoop() {
    if (this.rafId !== null) return;
    this.lastRenderTimeMs = 0;
    this.rafId = requestAnimationFrame(this.boundLoop);
  }
  stopLoop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
  scheduleStaticRender() {
    if (this.screen === "playing" || this.staticRenderQueued) return;
    this.staticRenderQueued = true;
    requestAnimationFrame(() => {
      this.staticRenderQueued = false;
      if (this.screen !== "playing" && !this.contextLost && this.alley.consumeDirty()) {
        this.alley.render();
      }
    });
  }
  async boot() {
    const defaultProfile = CHARACTERS[this.saveData.bowlerId];
    this.ui.setCharacterSelection(this.saveData.bowlerId);
    this.ui.setDifficulty(this.saveData.difficulty);
    this.ui.setHookSelection(this.hookMode);
    this.ui.setBestScore(this.saveData.bestScore, this.saveData.wins);
    this.ui.setQualityMode(this.alley.getQualityMode());
    this.ui.setScreen("title");
    this.alley.setTitleLightweight(true);
    this.alley.setBowler(this.saveData.bowlerId);
    this.alley.setBallStyle(defaultProfile.ballId);
    this.alley.setAimVisual(false, 0, 0);
    this.alley.snapCameraToTitle();
    this.alley.markDirty();
    this.updateScoreboardUI();
    this.scheduleStaticRender();
    void loadSaveData().then((loaded) => {
      this.saveData.bestScore = loaded.bestScore;
      this.saveData.wins = loaded.wins;
      this.ui.setBestScore(this.saveData.bestScore, this.saveData.wins);
      if (!this.userChangedSelection && this.screen === "title") {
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
      if (this.screen === "title") {
        this.ui.syncCharacterRosterUI();
      }
    });
    await new Promise((resolve) => requestAnimationFrame(() => resolve()));
    await Promise.all([
      this.physics.init(),
      this.alley.loadModels()
    ]);
    if (this.screen === "title") {
      this.physics.resetAllPins();
      this.physics.placeBallAtReady(0, 1.65);
      this.alley.syncPins(this.physics.getPinPoses());
      this.alley.syncBall(this.physics.getBallPosition(), this.physics.getBallQuaternion());
      this.alley.requestShadowUpdate();
      this.alley.markDirty();
    }
    if (this.pendingStartMatch) {
      this.pendingStartMatch = false;
      this.ui.setStartLoading(false);
      this.startMatch();
    }
  }
  selectCharacter(id) {
    this.userChangedSelection = true;
    this.saveData.bowlerId = id;
    this.ui.setCharacterSelection(id);
    saveGameData(this.saveData);
  }
  setDifficulty(level) {
    this.userChangedSelection = true;
    this.saveData.difficulty = level;
    this.ui.setDifficulty(level);
    saveGameData(this.saveData);
  }
  pickRandomCpu(playerId) {
    const candidates = ALL_BOWLER_IDS.filter((id) => id !== playerId);
    const idx = Math.floor(Math.random() * candidates.length);
    return candidates[idx] ?? "rival";
  }
  bindInputListeners() {
    window.addEventListener("resize", () => {
      this.alley.handleResize();
      this.celebrationFx.handleResize();
      this.alley.markDirty();
    });
    this.canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.contextLost = true;
    });
    this.canvas.addEventListener("webglcontextrestored", () => {
      this.contextLost = false;
      this.alley.requestShadowUpdate();
      this.alley.markDirty();
    });
    this.canvas.addEventListener("pointerdown", (e) => {
      if (this.screen !== "playing") return;
      this.audio.unlock();
      if (this.phase === "aiming") {
        this.isDraggingAim = true;
        this.dragStartX = e.clientX;
        this.dragBaseAimX = this.aimX;
        this.dragMoved = false;
      } else if (this.phase === "power" || this.phase === "release") {
        this.handleActionTap();
      }
    });
    window.addEventListener("pointermove", (e) => {
      if (!this.isDraggingAim || this.phase !== "aiming") return;
      const dxPx = e.clientX - this.dragStartX;
      if (Math.abs(dxPx) > 6) this.dragMoved = true;
      const width = Math.max(320, this.canvas.clientWidth);
      const nextX = this.dragBaseAimX + dxPx / width * 1.15;
      this.setAimX(nextX);
    });
    window.addEventListener("pointerup", () => {
      if (!this.isDraggingAim) return;
      this.isDraggingAim = false;
      if (!this.dragMoved && this.phase === "aiming") {
        this.handleActionTap();
      }
    });
    window.addEventListener("pointercancel", () => {
      this.isDraggingAim = false;
    });
    window.addEventListener("keydown", (e) => {
      if (this.screen === "title") {
        if (e.code === "Space" || e.code === "Enter") {
          e.preventDefault();
          this.audio.unlock();
          this.audio.playSfx("ui_click");
          this.startMatch();
        }
        return;
      }
      if (this.screen !== "playing") return;
      if (e.code === "ArrowLeft" || e.code === "KeyA" || e.code === "ArrowRight" || e.code === "KeyD") {
        this.heldKeys.add(e.code);
        if (!e.repeat && this.phase === "aiming") {
          this.adjustAim(e.code === "ArrowLeft" || e.code === "KeyA" ? -0.025 : 0.025);
        }
      } else if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        this.audio.unlock();
        this.handleActionTap();
      }
    });
    window.addEventListener("keyup", (e) => {
      this.heldKeys.delete(e.code);
    });
    window.addEventListener("blur", () => {
      this.heldKeys.clear();
      this.isDraggingAim = false;
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.heldKeys.clear();
        this.isDraggingAim = false;
        this.physicsAccum = 0;
      } else {
        this.lastRenderTimeMs = 0;
      }
    });
  }
  setAimX(x) {
    const clamped = Math.max(-0.42, Math.min(0.42, x));
    this.aimX = clamped;
    this.aimAngleDeg = -clamped * 6.5;
    const rad = THREE5.MathUtils.degToRad(this.aimAngleDeg);
    this.alley.bowlerSprite.setPositionX(clamped);
    this.alley.bowlerSprite.setFacingAngle(rad);
    this.alley.setAimVisual(true, clamped, rad);
  }
  adjustAim(dx) {
    this.setAimX(this.aimX + dx);
  }
  startMatch() {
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
    this.screen = "playing";
    this.activeTurn = "player";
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
    this.cpuBowlerId = this.pickRandomCpu(this.saveData.bowlerId);
    const cpuProfile = CHARACTERS[this.cpuBowlerId];
    const playerId = this.saveData.bowlerId;
    const cpuId = this.cpuBowlerId;
    this.ui.setMatchParticipants(playerId, cpuId);
    this.ui.setDifficulty(this.saveData.difficulty);
    this.ui.setScreen("playing");
    this.alley.setTitleLightweight(false);
    this.audio.retainCharacterVoices([playerId, cpuId]);
    this.physics.resetAllPins();
    this.preparePlayerRoll(true);
    this.alley.bowlerSprite.retainOnly([playerId, cpuId]);
    this.startLoop();
    setTimeout(() => {
      if (this.screen === "playing") {
        this.ui.preloadMatchCutIns(playerId, cpuId);
        this.alley.bowlerSprite.preloadThrowSheet(playerId);
      }
    }, 60);
    this.ui.showRivalReaction("confident", cpuProfile.quotes.start, 3.8);
    this.audio.playCharacterVoice(cpuId, "start");
  }
  returnToTitle() {
    this.audio.stopAllOneShots();
    this.audio.setSlowMoDuck(false);
    this.celebrationFx.clear();
    this.ui.hideCelebrationBanner();
    this.heldKeys.clear();
    this.isDraggingAim = false;
    this.paused = false;
    this.screen = "title";
    this.phase = "title";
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
    this.ui.setScreen("title");
    this.scheduleStaticRender();
  }
  preparePlayerRoll(resetPins) {
    this.activeTurn = "player";
    this.phase = "aiming";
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
    this.alley.bowlerSprite.setAnimState("idle");
    this.alley.setBallVisible(false);
    this.setAimX(this.aimX);
    this.alley.requestShadowUpdate();
    this.alley.snapCameraToAiming(this.aimX);
    this.ui.setPhaseUI("aiming", "player", this.playerCard.getFrameIndex());
    this.updateScoreboardUI();
  }
  prepareCpuRoll(resetPins) {
    this.activeTurn = "cpu";
    this.phase = "cpu_intro";
    this.cpuDelayTimer = 1.35;
    this.cpuIntroElapsed = 0;
    this.cpuWindupStarted = false;
    const cpuProfile = CHARACTERS[this.cpuBowlerId];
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
    this.alley.bowlerSprite.setAnimState("idle");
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
    this.ui.setPhaseUI("cpu_intro", "cpu", this.cpuCard.getFrameIndex());
    this.updateScoreboardUI();
  }
  handleActionTap() {
    if (this.activeTurn !== "player") return;
    if (this.phase === "aiming") {
      this.audio.playSfx("ui_click", 0.7);
      this.phase = "power";
      this.powerPhaseTime = 0;
      this.powerValue = 0;
      this.alley.bowlerSprite.setAnimState("windup");
      this.ui.setPhaseUI("power", "player", this.playerCard.getFrameIndex());
    } else if (this.phase === "power") {
      this.audio.playSfx("ui_click", 0.85);
      this.phase = "release";
      this.releasePhaseTime = 0;
      this.timingPos = -1;
      this.ui.setPhaseUI("release", "player", this.playerCard.getFrameIndex());
    } else if (this.phase === "release") {
      this.audio.playSfx("ui_click", 0.95);
      this.lockedReleaseOffset = this.timingPos;
      this.launchActiveThrow(
        this.aimX,
        THREE5.MathUtils.degToRad(this.aimAngleDeg),
        this.powerValue,
        this.lockedReleaseOffset,
        this.hookMode
      );
    }
  }
  launchActiveThrow(startX, angleRad, power, releaseOffset, hookMode) {
    const activeBowlerId = this.activeTurn === "player" ? this.saveData.bowlerId : this.cpuBowlerId;
    const profile = CHARACTERS[activeBowlerId];
    this.phase = "rolling";
    this.rollElapsed = 0;
    this.settleElapsed = 0;
    this.slowMoActive = false;
    this.slowMoTimer = 0;
    this.alley.setAimVisual(false, 0, 0);
    this.alley.setBallVisible(true);
    this.alley.bowlerSprite.setAnimState("throw");
    this.alley.setCameraMode("rolling");
    this.ui.setPhaseUI("rolling", this.activeTurn, this.getCurrentCard().getFrameIndex());
    this.ui.showThrowCutIn(activeBowlerId, this.activeTurn === "player", 1.75);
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
      pinImpactBoost: profile.traits.pinImpactBoost
    });
    this.audio.startRollSound();
  }
  executeCpuThrow() {
    this.launchActiveThrow(
      this.cpuAimX,
      this.cpuAngleRad,
      this.cpuPower,
      this.cpuReleaseOffset,
      this.cpuHookMode
    );
  }
  getCurrentCard() {
    return this.activeTurn === "player" ? this.playerCard : this.cpuCard;
  }
  triggerCelebration(kind, streak, isPlayer) {
    const cpuProfile = CHARACTERS[this.cpuBowlerId];
    const actorLabel = isPlayer ? void 0 : `${cpuProfile.shortNameJa} (CPU)`;
    const duration = kind === "strike" ? streak >= 2 ? 2.15 : 2 : 1.65;
    this.celebrationFx.trigger(kind, streak, duration);
    this.ui.showCelebrationBanner(kind, streak, actorLabel, duration);
    this.alley.triggerCameraShake(
      kind === "strike" ? streak >= 2 ? 0.21 : 0.16 : 0.095,
      0.24
    );
    this.alley.triggerCelebrationLights(kind, streak);
    this.audio.playCelebrationAudio(kind, streak, isPlayer);
    return duration;
  }
  finalizeCurrentRoll() {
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
    this.alley.setCameraMode("settle");
    let waitDuration = 0.42;
    if (this.activeTurn === "player") {
      if (res.outcome === "strike") {
        const celDur = this.triggerCelebration("strike", res.strikeStreak, true);
        this.audio.playVoice("vo_strike");
        this.pendingRivalReaction = {
          timer: 0.75,
          cpuId: this.cpuBowlerId,
          text: cpuProfile.quotes.playerStrike
        };
        waitDuration = celDur + 0.12;
      } else if (res.outcome === "spare") {
        const celDur = this.triggerCelebration("spare", 1, true);
        this.audio.playVoice("vo_spare");
        this.ui.showRivalReaction("frustrated", cpuProfile.quotes.playerSpare, 3);
        waitDuration = celDur + 0.1;
      } else if (res.outcome === "gutter") {
        this.ui.showCallout("\u30AC\u30BF\u30FC\u2026\uFF01", "gutter", 0.65);
        this.ui.showRivalReaction("confident", cpuProfile.quotes.playerGutter, 3.4);
        this.audio.playCharacterVoice(this.cpuBowlerId, "taunt");
        waitDuration = 0.65;
      } else if (res.outcome === "miss") {
        this.ui.showCallout("\u30DF\u30B9\uFF01", "miss", 0.65);
        this.ui.showRivalReaction(
          "confident",
          cpuProfile.quotes.playerMiss ?? "\u300C\u304A\u3063\u3068\u3001\u30D4\u30F3\u3092\u5916\u3057\u305F\u306D\uFF01\u300D",
          3.2
        );
        waitDuration = 0.65;
      } else {
        this.ui.showCallout(`${res.pinsKnocked}\u672C\u5012\u3057\u305F\uFF01`, "info", 0.55);
        waitDuration = 0.45;
      }
    } else {
      if (res.outcome === "strike") {
        const celDur = this.triggerCelebration("strike", res.strikeStreak, false);
        this.ui.showRivalReaction("happy", cpuProfile.quotes.cpuStrike, 3.4);
        this.audio.playCharacterVoice(this.cpuBowlerId, "strike");
        waitDuration = celDur + 0.12;
      } else if (res.outcome === "spare") {
        const celDur = this.triggerCelebration("spare", 1, false);
        this.ui.showRivalReaction("confident", cpuProfile.quotes.cpuSpare, 2.8);
        waitDuration = celDur + 0.1;
      } else if (res.outcome === "gutter") {
        this.ui.showCallout(`${cpuProfile.shortNameJa}\uFF1A\u30AC\u30BF\u30FC\uFF01`, "gutter", 0.65);
        this.ui.showRivalReaction("shocked", cpuProfile.quotes.cpuGutter, 3);
        waitDuration = 0.65;
      } else if (res.outcome === "miss") {
        this.ui.showCallout(`${cpuProfile.shortNameJa}\uFF1A\u30DF\u30B9\uFF01`, "miss", 0.65);
        this.ui.showRivalReaction(
          "frustrated",
          cpuProfile.quotes.cpuMiss ?? "\u300C\u304F\u3063\u3001\u5916\u3057\u3066\u3057\u307E\u3063\u305F\u2026\uFF01\u300D",
          3
        );
        waitDuration = 0.65;
      } else {
        this.ui.showCallout(`${cpuProfile.shortNameJa}\uFF1A${res.pinsKnocked}\u672C`, "info", 0.55);
        if (res.frameComplete && res.pinsKnocked < 6) {
          this.ui.showRivalReaction("frustrated", cpuProfile.quotes.cpuLowFrame, 2.8);
        }
        waitDuration = 0.45;
      }
    }
    const isGameOver = this.playerCard.isGameComplete() && this.cpuCard.isGameComplete();
    const nextTurn = !res.frameComplete ? this.activeTurn : this.activeTurn === "player" ? "cpu" : "player";
    const resetPins = !res.frameComplete ? res.needsFullPinReset : true;
    this.phase = "celebrating";
    this.transitionTimer = waitDuration;
    this.celebrateElapsed = 0;
    this.pendingTransition = { isGameOver, nextTurn, resetPins };
    this.ui.setPhaseUI("celebrating", this.activeTurn, card.getFrameIndex());
  }
  completeTurnTransition() {
    const next = this.pendingTransition;
    this.pendingTransition = null;
    this.transitionTimer = 0;
    if (!next || this.screen !== "playing") return;
    this.ui.hideCelebrationBanner();
    if (next.isGameOver) {
      this.updateScoreboardUI();
      this.finishMatch();
      return;
    }
    if (next.nextTurn === "player") {
      this.preparePlayerRoll(next.resetPins);
    } else {
      this.prepareCpuRoll(next.resetPins);
    }
  }
  finishMatch() {
    this.audio.stopAllOneShots();
    this.audio.setSlowMoDuck(false);
    this.screen = "gameover";
    this.phase = "gameover";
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
  updateScoreboardUI() {
    const curFrame = this.activeTurn === "player" ? this.playerCard.getFrameIndex() : this.cpuCard.getFrameIndex();
    this.ui.updateScoreboard(
      this.playerCard.getFramesView(),
      this.playerCard.getTotalScore(),
      this.cpuCard.getFramesView(),
      this.cpuCard.getTotalScore(),
      this.activeTurn,
      curFrame
    );
  }
  pollHardwareGamepad() {
    if (this.screen !== "playing" || !navigator.getGamepads) return;
    const pads = navigator.getGamepads();
    let pad = null;
    for (let i = 0; i < pads.length; i++) {
      const p = pads[i];
      if (p && p.connected) {
        pad = p;
        break;
      }
    }
    if (!pad) return;
    const axisX = pad.axes[0] ?? 0;
    if (this.phase === "aiming" && Math.abs(axisX) > 0.2) {
      this.adjustAim(axisX * 0.012);
    }
    const btnA = Boolean(pad.buttons[0]?.pressed);
    if (btnA && !this.prevGamepadA) {
      this.audio.unlock();
      this.handleActionTap();
    }
    this.prevGamepadA = btnA;
  }
  stepSimulation(realDt) {
    if (this.paused || this.contextLost) return;
    this.ui.update(realDt);
    this.celebrationFx.update(realDt);
    this.pollHardwareGamepad();
    if (this.phase === "aiming" && this.activeTurn === "player" && this.heldKeys.size > 0) {
      const moveLeft = this.heldKeys.has("ArrowLeft") || this.heldKeys.has("KeyA");
      const moveRight = this.heldKeys.has("ArrowRight") || this.heldKeys.has("KeyD");
      if (moveLeft !== moveRight) {
        this.adjustAim((moveRight ? 1 : -1) * 0.58 * realDt);
      }
    }
    const playerProfile = CHARACTERS[this.saveData.bowlerId];
    const gaugeMult = playerProfile.traits.gaugeSpeedMult;
    if (this.phase === "power") {
      this.powerPhaseTime += realDt;
      const omega = 2.65 * gaugeMult;
      this.powerValue = 0.5 - 0.5 * Math.cos(this.powerPhaseTime * omega);
      this.alley.bowlerSprite.setPendulumPhase(this.powerValue);
      this.ui.updateGauge(this.powerValue, -1, "power", playerProfile.traits.speedMult);
    } else if (this.phase === "release") {
      this.releasePhaseTime += realDt;
      const sweepSpeed = (2.4 + this.powerValue * 0.85) * gaugeMult;
      this.timingPos = -Math.cos(this.releasePhaseTime * sweepSpeed);
      this.ui.updateGauge(this.powerValue, this.timingPos, "release", playerProfile.traits.speedMult);
      if (this.releasePhaseTime * sweepSpeed >= Math.PI) {
        this.lockedReleaseOffset = 0.85;
        this.launchActiveThrow(
          this.aimX,
          THREE5.MathUtils.degToRad(this.aimAngleDeg),
          this.powerValue,
          this.lockedReleaseOffset,
          this.hookMode
        );
      }
    } else if (this.phase === "cpu_intro") {
      this.cpuIntroElapsed += realDt;
      this.cpuDelayTimer -= realDt;
      const idleDuration = 0.35;
      const windupDuration = 1;
      if (this.cpuIntroElapsed >= idleDuration) {
        if (!this.cpuWindupStarted) {
          this.cpuWindupStarted = true;
          this.alley.bowlerSprite.setAnimState("windup");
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
        if (this.phase === "rolling" || this.phase === "pin_settle") {
          this.alley.setCameraMode("settle");
        }
      }
    }
    const isCelebrating = this.phase === "celebrating";
    const isPhysicsActive = this.phase === "rolling" || this.phase === "pin_settle" || isCelebrating && this.celebrateElapsed < 0.35;
    if (isPhysicsActive) {
      const timeScale = this.slowMoActive ? 0.24 : 1;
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
            this.alley.setCameraMode("slowmo_pocket");
            this.audio.playSfx("slowmo", 0.8);
            this.audio.setSlowMoDuck(true);
            this.ui.hideThrowCutIn();
            this.ui.showCallout("POCKET IMPACT!", "slowmo", 0.9);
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
    if (this.cpuPreloadTimer > 0 && this.phase === "aiming") {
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
        if (this.screen === "playing" && this.cpuBowlerId === pending.cpuId) {
          this.ui.showRivalReaction("shocked", pending.text, 3.4);
          this.audio.playCharacterVoice(pending.cpuId, "shocked");
        }
      }
    }
    if (this.phase === "rolling") {
      this.rollElapsed += realDt;
      const bPos = this.physics.getBallPosition();
      if (bPos.z <= HEADPIN_Z - 0.8 || this.rollElapsed > 4.2) {
        this.phase = "pin_settle";
        this.settleElapsed = 0;
        if (!this.slowMoActive) {
          this.alley.setCameraMode("settle");
        }
      }
    } else if (this.phase === "pin_settle") {
      this.settleElapsed += realDt;
      const standingNow = this.physics.countStandingPins();
      if (standingNow === 0) {
        if (!this.slowMoActive && this.settleElapsed >= 0.25 || this.settleElapsed >= 1.35) {
          this.finalizeCurrentRoll();
        }
      } else {
        const settled = this.physics.arePinsSettled();
        if (settled && this.settleElapsed >= 0.45 && !this.slowMoActive || this.settleElapsed >= 1.8) {
          this.finalizeCurrentRoll();
        }
      }
    } else if (this.phase === "celebrating") {
      this.celebrateElapsed += realDt;
      this.transitionTimer -= realDt;
      if (this.transitionTimer <= 0) {
        this.completeTurnTransition();
      }
    }
    const ballPos = this.physics.getBallPosition();
    const activeAimX = this.activeTurn === "cpu" ? this.cpuAimX : this.aimX;
    this.alley.updateVisuals(realDt, ballPos, activeAimX, this.slowMoActive);
  }
  loop(time) {
    if (this.screen !== "playing") {
      this.rafId = null;
      if (!this.contextLost && this.alley.consumeDirty()) {
        this.alley.render();
      }
      return;
    }
    this.rafId = requestAnimationFrame(this.boundLoop);
    if (this.lastRenderTimeMs > 0 && time - this.lastRenderTimeMs < 14.5) {
      return;
    }
    this.lastRenderTimeMs = time;
    this.timer.update(time);
    const rawDt = this.timer.getDelta();
    const dt = Math.min(0.05, Math.max(1e-3, rawDt));
    if (!document.hidden) {
      if (!this.autoLightTriggered && this.alley.getQualityMode() === "standard" && rawDt > 1e-3) {
        const clampedSample = Math.min(rawDt, 0.25);
        this.slowFrameElapsed += clampedSample;
        if (rawDt > 0.042) {
          this.slowFrameAccum += clampedSample;
        }
        if (this.slowFrameElapsed >= 1.4) {
          if (this.slowFrameAccum / this.slowFrameElapsed > 0.55) {
            this.autoLightTriggered = true;
            this.alley.setQualityMode("light");
            this.celebrationFx.setLightMode(true);
            this.ui.setQualityMode("light");
          }
          this.slowFrameElapsed = 0;
          this.slowFrameAccum = 0;
        }
      }
      this.stepSimulation(dt);
      this.alley.render();
    }
  }
  exposeWindowHandle() {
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
            ballId: playerProfile.ballId
          },
          cpuBowlerId: self.cpuBowlerId,
          difficulty: self.saveData.difficulty,
          pinsStanding: self.physics.countStandingPins(),
          slowMoActive: self.slowMoActive,
          cutInActive: self.ui.isCutInActive(),
          ballInGutter: self.physics.isBallInGutter(),
          lastRollOutcome: self.lastRollOutcome
        };
      },
      sim(seconds) {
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
      selectCharacter(id) {
        self.selectCharacter(id);
      },
      setDifficulty(level) {
        self.setDifficulty(level);
      },
      triggerQuickThrow(power = 0.88, accuracyOffset = 0) {
        if (self.screen !== "playing") self.startMatch();
        self.powerValue = power;
        self.lockedReleaseOffset = accuracyOffset;
        self.launchActiveThrow(
          self.aimX,
          THREE5.MathUtils.degToRad(self.aimAngleDeg),
          power,
          accuracyOffset,
          self.hookMode
        );
      },
      triggerTestCelebration(kind = "strike", streak = 1, isPlayer = true) {
        if (self.screen !== "playing") self.startMatch();
        self.audio.unlock();
        self.triggerCelebration(kind, streak, isPlayer);
      }
    };
  }
};
var game = new StrikeDuelGame();
game.boot().catch((err) => {
  console.error("Failed to boot Strike Duel 3D:", err);
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL21haW4udHMiLCAiLi4vc3JjL2FsbGV5U2NlbmUudHMiLCAiLi4vc3JjL2Jvd2xlclNwcml0ZXMudHMiLCAiLi4vc3JjL2RhdGEvY2hhcmFjdGVycy50cyIsICIuLi9zcmMvdHlwZXMudHMiLCAiLi4vc3JjL3BoeXNpY3MudHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9ib3dsaW5nUnVsZXMudHMiLCAiLi4vc3JjL2NlbGVicmF0aW9uRngudHMiLCAiLi4vc3JjL2NwdUFpLnRzIiwgIi4uL3NyYy9wbGF0Zm9ybS50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB7IEFsbGV5U2NlbmUgfSBmcm9tICcuL2FsbGV5U2NlbmUnO1xuaW1wb3J0IHsgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBCb3dsaW5nU2NvcmVjYXJkIH0gZnJvbSAnLi9ib3dsaW5nUnVsZXMnO1xuaW1wb3J0IHsgQ2VsZWJyYXRpb25GWCB9IGZyb20gJy4vY2VsZWJyYXRpb25GeCc7XG5pbXBvcnQgeyBwbGFuQ3B1U2hvdCB9IGZyb20gJy4vY3B1QWknO1xuaW1wb3J0IHsgQm93bGluZ1BoeXNpY3MsIEhFQURQSU5fWiB9IGZyb20gJy4vcGh5c2ljcyc7XG5pbXBvcnQgeyBsb2FkU2F2ZURhdGEsIHNhdmVHYW1lRGF0YSB9IGZyb20gJy4vcGxhdGZvcm0nO1xuaW1wb3J0IHtcbiAgQUxMX0JPV0xFUl9JRFMsXG4gIENIQVJBQ1RFUlMsXG4gIGxvYWRFeHRlcm5hbENoYXJhY3RlcnNDb25maWcsXG4gIHR5cGUgQm93bGVySWQsXG4gIHR5cGUgRGlmZmljdWx0eUxldmVsLFxuICB0eXBlIEdhbWVQaGFzZSxcbiAgdHlwZSBIb29rTW9kZSxcbiAgdHlwZSBTYXZlRGF0YSxcbiAgdHlwZSBTY3JlZW5TdGF0ZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBHYW1lVUkgfSBmcm9tICcuL3VpJztcblxuY2xhc3MgU3RyaWtlRHVlbEdhbWUge1xuICBwcml2YXRlIGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQ7XG4gIHByaXZhdGUgYWxsZXk6IEFsbGV5U2NlbmU7XG4gIHByaXZhdGUgcGh5c2ljczogQm93bGluZ1BoeXNpY3M7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSB1aTogR2FtZVVJO1xuICBwcml2YXRlIGNlbGVicmF0aW9uRng6IENlbGVicmF0aW9uRlg7XG5cbiAgcHJpdmF0ZSBwbGF5ZXJDYXJkID0gbmV3IEJvd2xpbmdTY29yZWNhcmQoKTtcbiAgcHJpdmF0ZSBjcHVDYXJkID0gbmV3IEJvd2xpbmdTY29yZWNhcmQoKTtcbiAgcHJpdmF0ZSBzYXZlRGF0YTogU2F2ZURhdGEgPSB7XG4gICAgYmVzdFNjb3JlOiAwLFxuICAgIHdpbnM6IDAsXG4gICAgYm93bGVySWQ6ICdjbGFzc2ljJyxcbiAgICBkaWZmaWN1bHR5OiAnZWFzeScsXG4gIH07XG4gIHByaXZhdGUgY3B1Qm93bGVySWQ6IEJvd2xlcklkID0gJ3JpdmFsJztcblxuICBwcml2YXRlIHNjcmVlbjogU2NyZWVuU3RhdGUgPSAndGl0bGUnO1xuICBwcml2YXRlIHBoYXNlOiBHYW1lUGhhc2UgPSAndGl0bGUnO1xuICBwcml2YXRlIGFjdGl2ZVR1cm46ICdwbGF5ZXInIHwgJ2NwdScgPSAncGxheWVyJztcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBjb250ZXh0TG9zdCA9IGZhbHNlO1xuXG4gIC8vIFBsYXllciBhaW0gJiBwZW5kdWx1bSBnYXVnZSBzdGF0ZVxuICBwcml2YXRlIGFpbVggPSAwLjAyO1xuICBwcml2YXRlIGFpbUFuZ2xlRGVnID0gMC4wO1xuICBwcml2YXRlIGhvb2tNb2RlOiBIb29rTW9kZSA9ICdzdHJhaWdodCc7XG4gIHByaXZhdGUgcG93ZXJQaGFzZVRpbWUgPSAwO1xuICBwcml2YXRlIHBvd2VyVmFsdWUgPSAwOyAvLyAwLi4xXG4gIHByaXZhdGUgcmVsZWFzZVBoYXNlVGltZSA9IDA7XG4gIHByaXZhdGUgdGltaW5nUG9zID0gLTE7IC8vIC0xLi4rMSAoMCA9IHN3ZWV0IHNwb3QpXG4gIHByaXZhdGUgbG9ja2VkUmVsZWFzZU9mZnNldCA9IDA7XG5cbiAgLy8gUm9sbCAmIHNsb3ctbW90aW9uIHRpbWluZ1xuICBwcml2YXRlIHJvbGxFbGFwc2VkID0gMDtcbiAgcHJpdmF0ZSBzZXR0bGVFbGFwc2VkID0gMDtcbiAgcHJpdmF0ZSBsYXN0Um9sbE91dGNvbWU6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGNwdURlbGF5VGltZXIgPSAwO1xuICBwcml2YXRlIGNwdUludHJvRWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgY3B1V2luZHVwU3RhcnRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGNwdUFpbVggPSAwLjA4O1xuICBwcml2YXRlIGNwdUFuZ2xlUmFkID0gMDtcbiAgcHJpdmF0ZSBjcHVQb3dlciA9IDAuODU7XG4gIHByaXZhdGUgY3B1UmVsZWFzZU9mZnNldCA9IDA7XG4gIHByaXZhdGUgY3B1SG9va01vZGU6IEhvb2tNb2RlID0gJ2xlZnQnO1xuICBwcml2YXRlIHNsb3dNb1RpbWVyID0gMDtcbiAgcHJpdmF0ZSBzbG93TW9BY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwaHlzaWNzQWNjdW0gPSAwO1xuXG4gIC8vIENlbGVicmF0aW9uICYgdHVybi10cmFuc2l0aW9uIGdhdGluZyAocHJldmVudHMgY2VsZWJyYXRpb24gZnJvbSBvdmVybGFwcGluZyB0aGUgbmV4dCB0dXJuKVxuICBwcml2YXRlIHRyYW5zaXRpb25UaW1lciA9IDA7XG4gIHByaXZhdGUgY2VsZWJyYXRlRWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgcGVuZGluZ1RyYW5zaXRpb246IHtcbiAgICBpc0dhbWVPdmVyOiBib29sZWFuO1xuICAgIG5leHRUdXJuOiAncGxheWVyJyB8ICdjcHUnO1xuICAgIHJlc2V0UGluczogYm9vbGVhbjtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBlbmRpbmdSaXZhbFJlYWN0aW9uOiB7XG4gICAgdGltZXI6IG51bWJlcjtcbiAgICBjcHVJZDogQm93bGVySWQ7XG4gICAgdGV4dDogc3RyaW5nO1xuICB9IHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gUG9pbnRlciBkcmFnIHN0YXRlIGZvciBhaW1pbmcgb24gY2FudmFzXG4gIHByaXZhdGUgaXNEcmFnZ2luZ0FpbSA9IGZhbHNlO1xuICBwcml2YXRlIGRyYWdTdGFydFggPSAwO1xuICBwcml2YXRlIGRyYWdCYXNlQWltWCA9IDA7XG4gIHByaXZhdGUgZHJhZ01vdmVkID0gZmFsc2U7XG5cbiAgLy8gR2FtZXBhZCBlZGdlIHRyYWNraW5nXG4gIHByaXZhdGUgcHJldkdhbWVwYWRBID0gZmFsc2U7XG4gIHByaXZhdGUgdGltZXIgPSBuZXcgVEhSRUUuVGltZXIoKTtcbiAgcHJpdmF0ZSBib3VuZExvb3AgPSAodDogbnVtYmVyKSA9PiB0aGlzLmxvb3AodCk7XG4gIHByaXZhdGUgcmFmSWQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHN0YXRpY1JlbmRlclF1ZXVlZCA9IGZhbHNlO1xuXG4gIC8vIFNtb290aCBoZWxkLWtleSBzdGF0ZSBmb3IgNjBmcHMga2V5Ym9hcmQgYWltaW5nXG4gIHByaXZhdGUgaGVsZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcblxuICAvLyBQZXJmb3JtYW5jZSBvcHRpbWl6YXRpb24gc3RhdGU6IHNoYWRvdyB0aHJvdHRsaW5nLCA2MGZwcyBwYWNpbmcgJiBhdXRvLWxpZ2h0IHdhdGNoZG9nXG4gIHByaXZhdGUgc2hhZG93RnJhbWVDb3VudGVyID0gMDtcbiAgcHJpdmF0ZSBzbG93RnJhbWVBY2N1bSA9IDA7XG4gIHByaXZhdGUgc2xvd0ZyYW1lRWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgYXV0b0xpZ2h0VHJpZ2dlcmVkID0gZmFsc2U7XG4gIHByaXZhdGUgbGFzdFJlbmRlclRpbWVNcyA9IDA7XG4gIHByaXZhdGUgY3B1UHJlbG9hZFRpbWVyID0gMDtcbiAgcHJpdmF0ZSB1c2VyQ2hhbmdlZFNlbGVjdGlvbiA9IGZhbHNlO1xuICBwcml2YXRlIHBlbmRpbmdTdGFydE1hdGNoID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5jYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZS1jYW52YXMnKSBhcyBIVE1MQ2FudmFzRWxlbWVudDtcbiAgICB0aGlzLmFsbGV5ID0gbmV3IEFsbGV5U2NlbmUodGhpcy5jYW52YXMpO1xuICAgIHRoaXMuYWxsZXkuc2V0T25EaXJ0eUNhbGxiYWNrKCgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIHRoaXMuc2NoZWR1bGVTdGF0aWNSZW5kZXIoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICB0aGlzLnBoeXNpY3MgPSBuZXcgQm93bGluZ1BoeXNpY3MoKTtcbiAgICB0aGlzLmF1ZGlvID0gbmV3IEF1ZGlvTWFuYWdlcigpO1xuICAgIHRoaXMuY2VsZWJyYXRpb25GeCA9IG5ldyBDZWxlYnJhdGlvbkZYKFxuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Z4LWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50XG4gICAgKTtcbiAgICB0aGlzLmNlbGVicmF0aW9uRnguc2V0TGlnaHRNb2RlKHRoaXMuYWxsZXkuZ2V0UXVhbGl0eU1vZGUoKSA9PT0gJ2xpZ2h0Jyk7XG5cbiAgICB0aGlzLnVpID0gbmV3IEdhbWVVSSh7XG4gICAgICBvblN0YXJ0TWF0Y2g6ICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aV9jbGljaycpO1xuICAgICAgICB0aGlzLnN0YXJ0TWF0Y2goKTtcbiAgICAgIH0sXG4gICAgICBvblNlbGVjdEJvd2xlcjogKGlkKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWlfY2xpY2snKTtcbiAgICAgICAgdGhpcy5zZWxlY3RDaGFyYWN0ZXIoaWQpO1xuICAgICAgfSxcbiAgICAgIG9uU2VsZWN0RGlmZmljdWx0eTogKGxldmVsKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWlfY2xpY2snKTtcbiAgICAgICAgdGhpcy5zZXREaWZmaWN1bHR5KGxldmVsKTtcbiAgICAgIH0sXG4gICAgICBvblNlbGVjdEhvb2s6IChtb2RlKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWlfY2xpY2snKTtcbiAgICAgICAgdGhpcy5ob29rTW9kZSA9IG1vZGU7XG4gICAgICAgIHRoaXMudWkuc2V0SG9va1NlbGVjdGlvbihtb2RlKTtcbiAgICAgIH0sXG4gICAgICBvbk51ZGdlQWltOiAoZHgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgaWYgKHRoaXMucGhhc2UgPT09ICdhaW1pbmcnKSB7XG4gICAgICAgICAgdGhpcy5hZGp1c3RBaW0oZHgpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgb25BY3Rpb25UYXA6ICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgdGhpcy5oYW5kbGVBY3Rpb25UYXAoKTtcbiAgICAgIH0sXG4gICAgICBvblRvZ2dsZU11dGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy51aS5zZXRNdXRlZChtdXRlZCk7XG4gICAgICB9LFxuICAgICAgb25Ub2dnbGVRdWFsaXR5OiAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWlfY2xpY2snLCAwLjUpO1xuICAgICAgICBjb25zdCBuZXh0ID0gdGhpcy5hbGxleS5nZXRRdWFsaXR5TW9kZSgpID09PSAnc3RhbmRhcmQnID8gJ2xpZ2h0JyA6ICdzdGFuZGFyZCc7XG4gICAgICAgIHRoaXMuYWxsZXkuc2V0UXVhbGl0eU1vZGUobmV4dCk7XG4gICAgICAgIHRoaXMuY2VsZWJyYXRpb25GeC5zZXRMaWdodE1vZGUobmV4dCA9PT0gJ2xpZ2h0Jyk7XG4gICAgICAgIHRoaXMudWkuc2V0UXVhbGl0eU1vZGUobmV4dCk7XG4gICAgICAgIHRoaXMuYXV0b0xpZ2h0VHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgIH0sXG4gICAgICBvblJldHVyblRvVGl0bGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aV9jbGljaycpO1xuICAgICAgICB0aGlzLnJldHVyblRvVGl0bGUoKTtcbiAgICAgIH0sXG4gICAgICBvblJlbWF0Y2g6ICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aV9jbGljaycpO1xuICAgICAgICB0aGlzLnN0YXJ0TWF0Y2goKTtcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICB0aGlzLmJpbmRJbnB1dExpc3RlbmVycygpO1xuICAgIHRoaXMuZXhwb3NlV2luZG93SGFuZGxlKCk7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0TG9vcCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5yYWZJZCAhPT0gbnVsbCkgcmV0dXJuO1xuICAgIHRoaXMubGFzdFJlbmRlclRpbWVNcyA9IDA7XG4gICAgdGhpcy5yYWZJZCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSh0aGlzLmJvdW5kTG9vcCk7XG4gIH1cblxuICBwcml2YXRlIHN0b3BMb29wKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnJhZklkICE9PSBudWxsKSB7XG4gICAgICBjYW5jZWxBbmltYXRpb25GcmFtZSh0aGlzLnJhZklkKTtcbiAgICAgIHRoaXMucmFmSWQgPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2NoZWR1bGVTdGF0aWNSZW5kZXIoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgfHwgdGhpcy5zdGF0aWNSZW5kZXJRdWV1ZWQpIHJldHVybjtcbiAgICB0aGlzLnN0YXRpY1JlbmRlclF1ZXVlZCA9IHRydWU7XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHtcbiAgICAgIHRoaXMuc3RhdGljUmVuZGVyUXVldWVkID0gZmFsc2U7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyAmJiAhdGhpcy5jb250ZXh0TG9zdCAmJiB0aGlzLmFsbGV5LmNvbnN1bWVEaXJ0eSgpKSB7XG4gICAgICAgIHRoaXMuYWxsZXkucmVuZGVyKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAvLyAxLiBJbW1lZGlhdGVseSBwcmVzZW50IGludGVyYWN0aXZlIHRpdGxlIFVJIGFuZCByZW5kZXIgYSBzaW5nbGUgbGlnaHR3ZWlnaHQgc3RhdGljIDNEIGJhY2tkcm9wIGZyYW1lXG4gICAgY29uc3QgZGVmYXVsdFByb2ZpbGUgPSBDSEFSQUNURVJTW3RoaXMuc2F2ZURhdGEuYm93bGVySWRdO1xuICAgIHRoaXMudWkuc2V0Q2hhcmFjdGVyU2VsZWN0aW9uKHRoaXMuc2F2ZURhdGEuYm93bGVySWQpO1xuICAgIHRoaXMudWkuc2V0RGlmZmljdWx0eSh0aGlzLnNhdmVEYXRhLmRpZmZpY3VsdHkpO1xuICAgIHRoaXMudWkuc2V0SG9va1NlbGVjdGlvbih0aGlzLmhvb2tNb2RlKTtcbiAgICB0aGlzLnVpLnNldEJlc3RTY29yZSh0aGlzLnNhdmVEYXRhLmJlc3RTY29yZSwgdGhpcy5zYXZlRGF0YS53aW5zKTtcbiAgICB0aGlzLnVpLnNldFF1YWxpdHlNb2RlKHRoaXMuYWxsZXkuZ2V0UXVhbGl0eU1vZGUoKSk7XG4gICAgdGhpcy51aS5zZXRTY3JlZW4oJ3RpdGxlJyk7XG5cbiAgICB0aGlzLmFsbGV5LnNldFRpdGxlTGlnaHR3ZWlnaHQodHJ1ZSk7XG4gICAgdGhpcy5hbGxleS5zZXRCb3dsZXIodGhpcy5zYXZlRGF0YS5ib3dsZXJJZCk7XG4gICAgdGhpcy5hbGxleS5zZXRCYWxsU3R5bGUoZGVmYXVsdFByb2ZpbGUuYmFsbElkKTtcbiAgICB0aGlzLmFsbGV5LnNldEFpbVZpc3VhbChmYWxzZSwgMCwgMCk7XG4gICAgdGhpcy5hbGxleS5zbmFwQ2FtZXJhVG9UaXRsZSgpO1xuICAgIHRoaXMuYWxsZXkubWFya0RpcnR5KCk7XG4gICAgdGhpcy51cGRhdGVTY29yZWJvYXJkVUkoKTtcbiAgICB0aGlzLnNjaGVkdWxlU3RhdGljUmVuZGVyKCk7XG5cbiAgICAvLyAyLiBIeWRyYXRlIHNhdmUgZGF0YSAmIG9wdGlvbmFsIGV4dGVybmFsIGNoYXJhY3RlcnMuanNvbiBhc3luY2hyb25vdXNseSAobmV2ZXIgYmxvY2tzIHRpdGxlIGludGVyYWN0aW9uKVxuICAgIHZvaWQgbG9hZFNhdmVEYXRhKCkudGhlbigobG9hZGVkKSA9PiB7XG4gICAgICB0aGlzLnNhdmVEYXRhLmJlc3RTY29yZSA9IGxvYWRlZC5iZXN0U2NvcmU7XG4gICAgICB0aGlzLnNhdmVEYXRhLndpbnMgPSBsb2FkZWQud2lucztcbiAgICAgIHRoaXMudWkuc2V0QmVzdFNjb3JlKHRoaXMuc2F2ZURhdGEuYmVzdFNjb3JlLCB0aGlzLnNhdmVEYXRhLndpbnMpO1xuICAgICAgaWYgKCF0aGlzLnVzZXJDaGFuZ2VkU2VsZWN0aW9uICYmIHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgIHRoaXMuc2F2ZURhdGEuYm93bGVySWQgPSBsb2FkZWQuYm93bGVySWQ7XG4gICAgICAgIHRoaXMuc2F2ZURhdGEuZGlmZmljdWx0eSA9IGxvYWRlZC5kaWZmaWN1bHR5O1xuICAgICAgICB0aGlzLnVpLnNldENoYXJhY3RlclNlbGVjdGlvbihsb2FkZWQuYm93bGVySWQpO1xuICAgICAgICB0aGlzLnVpLnNldERpZmZpY3VsdHkobG9hZGVkLmRpZmZpY3VsdHkpO1xuICAgICAgICB0aGlzLmFsbGV5LnNldEJvd2xlcihsb2FkZWQuYm93bGVySWQpO1xuICAgICAgICB0aGlzLmFsbGV5LnNldEJhbGxTdHlsZShDSEFSQUNURVJTW2xvYWRlZC5ib3dsZXJJZF0uYmFsbElkKTtcbiAgICAgICAgdGhpcy5hbGxleS5tYXJrRGlydHkoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHZvaWQgbG9hZEV4dGVybmFsQ2hhcmFjdGVyc0NvbmZpZygpLnRoZW4oKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgIHRoaXMudWkuc3luY0NoYXJhY3RlclJvc3RlclVJKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyAzLiBZaWVsZCBvbmUgZnJhbWUgc28gdGhlIGJyb3dzZXIgcGFpbnRzIHRoZSB0aXRsZSBzY3JlZW4gJiBwcm9jZXNzZXMgY2xpY2tzIGJlZm9yZSBXQVNNL0dMQiBpbml0XG4gICAgYXdhaXQgbmV3IFByb21pc2U8dm9pZD4oKHJlc29sdmUpID0+IHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiByZXNvbHZlKCkpKTtcblxuICAgIGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICAgIHRoaXMucGh5c2ljcy5pbml0KCksXG4gICAgICB0aGlzLmFsbGV5LmxvYWRNb2RlbHMoKSxcbiAgICBdKTtcblxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5waHlzaWNzLnJlc2V0QWxsUGlucygpO1xuICAgICAgdGhpcy5waHlzaWNzLnBsYWNlQmFsbEF0UmVhZHkoMCwgMS42NSk7XG4gICAgICB0aGlzLmFsbGV5LnN5bmNQaW5zKHRoaXMucGh5c2ljcy5nZXRQaW5Qb3NlcygpKTtcbiAgICAgIHRoaXMuYWxsZXkuc3luY0JhbGwodGhpcy5waHlzaWNzLmdldEJhbGxQb3NpdGlvbigpLCB0aGlzLnBoeXNpY3MuZ2V0QmFsbFF1YXRlcm5pb24oKSk7XG4gICAgICB0aGlzLmFsbGV5LnJlcXVlc3RTaGFkb3dVcGRhdGUoKTtcbiAgICAgIHRoaXMuYWxsZXkubWFya0RpcnR5KCk7XG4gICAgfVxuXG4gICAgLy8gSWYgdGhlIHBsYXllciBjbGlja2VkIFwiXHU1QkZFXHU2MjI2XHUzMEI5XHUzMEJGXHUzMEZDXHUzMEM4XHVGRjAxXCIgd2hpbGUgcGh5c2ljcy9tb2RlbHMgd2VyZSBzdGlsbCBsb2FkaW5nLCBsYXVuY2ggaW1tZWRpYXRlbHkgbm93IVxuICAgIGlmICh0aGlzLnBlbmRpbmdTdGFydE1hdGNoKSB7XG4gICAgICB0aGlzLnBlbmRpbmdTdGFydE1hdGNoID0gZmFsc2U7XG4gICAgICB0aGlzLnVpLnNldFN0YXJ0TG9hZGluZyhmYWxzZSk7XG4gICAgICB0aGlzLnN0YXJ0TWF0Y2goKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNlbGVjdENoYXJhY3RlcihpZDogQm93bGVySWQpOiB2b2lkIHtcbiAgICB0aGlzLnVzZXJDaGFuZ2VkU2VsZWN0aW9uID0gdHJ1ZTtcbiAgICB0aGlzLnNhdmVEYXRhLmJvd2xlcklkID0gaWQ7XG4gICAgdGhpcy51aS5zZXRDaGFyYWN0ZXJTZWxlY3Rpb24oaWQpO1xuICAgIHNhdmVHYW1lRGF0YSh0aGlzLnNhdmVEYXRhKTtcbiAgfVxuXG4gIHByaXZhdGUgc2V0RGlmZmljdWx0eShsZXZlbDogRGlmZmljdWx0eUxldmVsKTogdm9pZCB7XG4gICAgdGhpcy51c2VyQ2hhbmdlZFNlbGVjdGlvbiA9IHRydWU7XG4gICAgdGhpcy5zYXZlRGF0YS5kaWZmaWN1bHR5ID0gbGV2ZWw7XG4gICAgdGhpcy51aS5zZXREaWZmaWN1bHR5KGxldmVsKTtcbiAgICBzYXZlR2FtZURhdGEodGhpcy5zYXZlRGF0YSk7XG4gIH1cblxuICBwcml2YXRlIHBpY2tSYW5kb21DcHUocGxheWVySWQ6IEJvd2xlcklkKTogQm93bGVySWQge1xuICAgIGNvbnN0IGNhbmRpZGF0ZXMgPSBBTExfQk9XTEVSX0lEUy5maWx0ZXIoKGlkKSA9PiBpZCAhPT0gcGxheWVySWQpO1xuICAgIGNvbnN0IGlkeCA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIGNhbmRpZGF0ZXMubGVuZ3RoKTtcbiAgICByZXR1cm4gY2FuZGlkYXRlc1tpZHhdID8/ICdyaXZhbCc7XG4gIH1cblxuICBwcml2YXRlIGJpbmRJbnB1dExpc3RlbmVycygpOiB2b2lkIHtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgKCkgPT4ge1xuICAgICAgdGhpcy5hbGxleS5oYW5kbGVSZXNpemUoKTtcbiAgICAgIHRoaXMuY2VsZWJyYXRpb25GeC5oYW5kbGVSZXNpemUoKTtcbiAgICAgIHRoaXMuYWxsZXkubWFya0RpcnR5KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHRoaXMuY29udGV4dExvc3QgPSB0cnVlO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0cmVzdG9yZWQnLCAoKSA9PiB7XG4gICAgICB0aGlzLmNvbnRleHRMb3N0ID0gZmFsc2U7XG4gICAgICB0aGlzLmFsbGV5LnJlcXVlc3RTaGFkb3dVcGRhdGUoKTtcbiAgICAgIHRoaXMuYWxsZXkubWFya0RpcnR5KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIGlmICh0aGlzLnBoYXNlID09PSAnYWltaW5nJykge1xuICAgICAgICB0aGlzLmlzRHJhZ2dpbmdBaW0gPSB0cnVlO1xuICAgICAgICB0aGlzLmRyYWdTdGFydFggPSBlLmNsaWVudFg7XG4gICAgICAgIHRoaXMuZHJhZ0Jhc2VBaW1YID0gdGhpcy5haW1YO1xuICAgICAgICB0aGlzLmRyYWdNb3ZlZCA9IGZhbHNlO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnBoYXNlID09PSAncG93ZXInIHx8IHRoaXMucGhhc2UgPT09ICdyZWxlYXNlJykge1xuICAgICAgICB0aGlzLmhhbmRsZUFjdGlvblRhcCgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgKGUpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nQWltIHx8IHRoaXMucGhhc2UgIT09ICdhaW1pbmcnKSByZXR1cm47XG4gICAgICBjb25zdCBkeFB4ID0gZS5jbGllbnRYIC0gdGhpcy5kcmFnU3RhcnRYO1xuICAgICAgaWYgKE1hdGguYWJzKGR4UHgpID4gNikgdGhpcy5kcmFnTW92ZWQgPSB0cnVlO1xuICAgICAgY29uc3Qgd2lkdGggPSBNYXRoLm1heCgzMjAsIHRoaXMuY2FudmFzLmNsaWVudFdpZHRoKTtcbiAgICAgIGNvbnN0IG5leHRYID0gdGhpcy5kcmFnQmFzZUFpbVggKyAoZHhQeCAvIHdpZHRoKSAqIDEuMTU7XG4gICAgICB0aGlzLnNldEFpbVgobmV4dFgpO1xuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nQWltKSByZXR1cm47XG4gICAgICB0aGlzLmlzRHJhZ2dpbmdBaW0gPSBmYWxzZTtcbiAgICAgIGlmICghdGhpcy5kcmFnTW92ZWQgJiYgdGhpcy5waGFzZSA9PT0gJ2FpbWluZycpIHtcbiAgICAgICAgdGhpcy5oYW5kbGVBY3Rpb25UYXAoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyY2FuY2VsJywgKCkgPT4ge1xuICAgICAgdGhpcy5pc0RyYWdnaW5nQWltID0gZmFsc2U7XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgICAgaWYgKGUuY29kZSA9PT0gJ1NwYWNlJyB8fCBlLmNvZGUgPT09ICdFbnRlcicpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJyk7XG4gICAgICAgICAgdGhpcy5zdGFydE1hdGNoKCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGlmIChlLmNvZGUgPT09ICdBcnJvd0xlZnQnIHx8IGUuY29kZSA9PT0gJ0tleUEnIHx8IGUuY29kZSA9PT0gJ0Fycm93UmlnaHQnIHx8IGUuY29kZSA9PT0gJ0tleUQnKSB7XG4gICAgICAgIHRoaXMuaGVsZEtleXMuYWRkKGUuY29kZSk7XG4gICAgICAgIGlmICghZS5yZXBlYXQgJiYgdGhpcy5waGFzZSA9PT0gJ2FpbWluZycpIHtcbiAgICAgICAgICB0aGlzLmFkanVzdEFpbShlLmNvZGUgPT09ICdBcnJvd0xlZnQnIHx8IGUuY29kZSA9PT0gJ0tleUEnID8gLTAuMDI1IDogMC4wMjUpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ1NwYWNlJyB8fCBlLmNvZGUgPT09ICdFbnRlcicpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICB0aGlzLmhhbmRsZUFjdGlvblRhcCgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgKGUpID0+IHtcbiAgICAgIHRoaXMuaGVsZEtleXMuZGVsZXRlKGUuY29kZSk7XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignYmx1cicsICgpID0+IHtcbiAgICAgIHRoaXMuaGVsZEtleXMuY2xlYXIoKTtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZ0FpbSA9IGZhbHNlO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndmlzaWJpbGl0eWNoYW5nZScsICgpID0+IHtcbiAgICAgIGlmIChkb2N1bWVudC5oaWRkZW4pIHtcbiAgICAgICAgdGhpcy5oZWxkS2V5cy5jbGVhcigpO1xuICAgICAgICB0aGlzLmlzRHJhZ2dpbmdBaW0gPSBmYWxzZTtcbiAgICAgICAgdGhpcy5waHlzaWNzQWNjdW0gPSAwO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5sYXN0UmVuZGVyVGltZU1zID0gMDtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2V0QWltWCh4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjbGFtcGVkID0gTWF0aC5tYXgoLTAuNDIsIE1hdGgubWluKDAuNDIsIHgpKTtcbiAgICB0aGlzLmFpbVggPSBjbGFtcGVkO1xuICAgIHRoaXMuYWltQW5nbGVEZWcgPSAtY2xhbXBlZCAqIDYuNTtcbiAgICBjb25zdCByYWQgPSBUSFJFRS5NYXRoVXRpbHMuZGVnVG9SYWQodGhpcy5haW1BbmdsZURlZyk7XG4gICAgdGhpcy5hbGxleS5ib3dsZXJTcHJpdGUuc2V0UG9zaXRpb25YKGNsYW1wZWQpO1xuICAgIHRoaXMuYWxsZXkuYm93bGVyU3ByaXRlLnNldEZhY2luZ0FuZ2xlKHJhZCk7XG4gICAgdGhpcy5hbGxleS5zZXRBaW1WaXN1YWwodHJ1ZSwgY2xhbXBlZCwgcmFkKTtcbiAgfVxuXG4gIHByaXZhdGUgYWRqdXN0QWltKGR4OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNldEFpbVgodGhpcy5haW1YICsgZHgpO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TWF0Y2goKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnBoeXNpY3MuaXNSZWFkeSgpKSB7XG4gICAgICB0aGlzLnBlbmRpbmdTdGFydE1hdGNoID0gdHJ1ZTtcbiAgICAgIHRoaXMudWkuc2V0U3RhcnRMb2FkaW5nKHRydWUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnBlbmRpbmdTdGFydE1hdGNoID0gZmFsc2U7XG4gICAgdGhpcy51aS5zZXRTdGFydExvYWRpbmcoZmFsc2UpO1xuXG4gICAgdGhpcy5hdWRpby5zdG9wQWxsT25lU2hvdHMoKTtcbiAgICB0aGlzLmF1ZGlvLnNldFNsb3dNb0R1Y2soZmFsc2UpO1xuICAgIHRoaXMuYXVkaW8ucHJlcGFyZU1hdGNoQXVkaW8oKTtcbiAgICB0aGlzLnBsYXllckNhcmQucmVzZXQoKTtcbiAgICB0aGlzLmNwdUNhcmQucmVzZXQoKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmFjdGl2ZVR1cm4gPSAncGxheWVyJztcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuaXNEcmFnZ2luZ0FpbSA9IGZhbHNlO1xuICAgIHRoaXMuaGVsZEtleXMuY2xlYXIoKTtcbiAgICB0aGlzLnNsb3dNb0FjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuc2xvd01vVGltZXIgPSAwO1xuICAgIHRoaXMucGh5c2ljc0FjY3VtID0gMDtcbiAgICB0aGlzLnJvbGxFbGFwc2VkID0gMDtcbiAgICB0aGlzLnNldHRsZUVsYXBzZWQgPSAwO1xuICAgIHRoaXMuY2VsZWJyYXRlRWxhcHNlZCA9IDA7XG4gICAgdGhpcy5jcHVEZWxheVRpbWVyID0gMDtcbiAgICB0aGlzLmNwdUludHJvRWxhcHNlZCA9IDA7XG4gICAgdGhpcy50cmFuc2l0aW9uVGltZXIgPSAwO1xuICAgIHRoaXMucGVuZGluZ1RyYW5zaXRpb24gPSBudWxsO1xuICAgIHRoaXMucGVuZGluZ1JpdmFsUmVhY3Rpb24gPSBudWxsO1xuICAgIHRoaXMuc2xvd0ZyYW1lQWNjdW0gPSAwO1xuICAgIHRoaXMuc2xvd0ZyYW1lRWxhcHNlZCA9IDA7XG4gICAgdGhpcy5jcHVQcmVsb2FkVGltZXIgPSAwLjg1O1xuICAgIHRoaXMuY2VsZWJyYXRpb25GeC5jbGVhcigpO1xuICAgIHRoaXMudWkuaGlkZUNlbGVicmF0aW9uQmFubmVyKCk7XG5cbiAgICAvLyBBdXRvbWF0aWNhbGx5ICYgcmFuZG9tbHkgcGljayBDUFUgZnJvbSB0aGUgcmVtYWluaW5nIDMgY2hhcmFjdGVyc1xuICAgIHRoaXMuY3B1Qm93bGVySWQgPSB0aGlzLnBpY2tSYW5kb21DcHUodGhpcy5zYXZlRGF0YS5ib3dsZXJJZCk7XG4gICAgY29uc3QgY3B1UHJvZmlsZSA9IENIQVJBQ1RFUlNbdGhpcy5jcHVCb3dsZXJJZF07XG4gICAgY29uc3QgcGxheWVySWQgPSB0aGlzLnNhdmVEYXRhLmJvd2xlcklkO1xuICAgIGNvbnN0IGNwdUlkID0gdGhpcy5jcHVCb3dsZXJJZDtcblxuICAgIHRoaXMudWkuc2V0TWF0Y2hQYXJ0aWNpcGFudHMocGxheWVySWQsIGNwdUlkKTtcbiAgICB0aGlzLnVpLnNldERpZmZpY3VsdHkodGhpcy5zYXZlRGF0YS5kaWZmaWN1bHR5KTtcbiAgICB0aGlzLnVpLnNldFNjcmVlbigncGxheWluZycpO1xuXG4gICAgdGhpcy5hbGxleS5zZXRUaXRsZUxpZ2h0d2VpZ2h0KGZhbHNlKTtcbiAgICB0aGlzLmF1ZGlvLnJldGFpbkNoYXJhY3RlclZvaWNlcyhbcGxheWVySWQsIGNwdUlkXSk7XG5cbiAgICAvLyBCaW5kIHBsYXllcidzIHNwcml0ZSBCRUZPUkUgcmV0YWluT25seSgpIHNvIHRoZSBwcmV2aW91cyBtYXRjaCdzIENQVSB0aHJvd1NoZWV0ICg4TUIgVlJBTSkgaXMgYWx3YXlzIGRpc3Bvc2VkIVxuICAgIHRoaXMucGh5c2ljcy5yZXNldEFsbFBpbnMoKTtcbiAgICB0aGlzLnByZXBhcmVQbGF5ZXJSb2xsKHRydWUpO1xuICAgIHRoaXMuYWxsZXkuYm93bGVyU3ByaXRlLnJldGFpbk9ubHkoW3BsYXllcklkLCBjcHVJZF0pO1xuICAgIHRoaXMuc3RhcnRMb29wKCk7XG5cbiAgICAvLyBEZWZlciBjdXQtaW4gJiB0aHJvdyBzcHJpdGVzaGVldCBwcmVsb2FkcyBzbGlnaHRseSBzbyB0aGUgU3RhcnQgYnV0dG9uIGNsaWNrIHBhaW50cyBnYW1lcGxheSBpbnN0YW50bHlcbiAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIHRoaXMudWkucHJlbG9hZE1hdGNoQ3V0SW5zKHBsYXllcklkLCBjcHVJZCk7XG4gICAgICAgIHRoaXMuYWxsZXkuYm93bGVyU3ByaXRlLnByZWxvYWRUaHJvd1NoZWV0KHBsYXllcklkKTtcbiAgICAgIH1cbiAgICB9LCA2MCk7XG5cbiAgICB0aGlzLnVpLnNob3dSaXZhbFJlYWN0aW9uKCdjb25maWRlbnQnLCBjcHVQcm9maWxlLnF1b3Rlcy5zdGFydCwgMy44KTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlDaGFyYWN0ZXJWb2ljZShjcHVJZCwgJ3N0YXJ0Jyk7XG4gIH1cblxuICBwdWJsaWMgcmV0dXJuVG9UaXRsZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnN0b3BBbGxPbmVTaG90cygpO1xuICAgIHRoaXMuYXVkaW8uc2V0U2xvd01vRHVjayhmYWxzZSk7XG4gICAgdGhpcy5jZWxlYnJhdGlvbkZ4LmNsZWFyKCk7XG4gICAgdGhpcy51aS5oaWRlQ2VsZWJyYXRpb25CYW5uZXIoKTtcbiAgICB0aGlzLmhlbGRLZXlzLmNsZWFyKCk7XG4gICAgdGhpcy5pc0RyYWdnaW5nQWltID0gZmFsc2U7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNjcmVlbiA9ICd0aXRsZSc7XG4gICAgdGhpcy5waGFzZSA9ICd0aXRsZSc7XG4gICAgdGhpcy5zdG9wTG9vcCgpO1xuICAgIHRoaXMuc2xvd01vQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5zbG93TW9UaW1lciA9IDA7XG4gICAgdGhpcy5waHlzaWNzQWNjdW0gPSAwO1xuICAgIHRoaXMucm9sbEVsYXBzZWQgPSAwO1xuICAgIHRoaXMuc2V0dGxlRWxhcHNlZCA9IDA7XG4gICAgdGhpcy5jZWxlYnJhdGVFbGFwc2VkID0gMDtcbiAgICB0aGlzLmNwdVByZWxvYWRUaW1lciA9IDA7XG4gICAgdGhpcy50cmFuc2l0aW9uVGltZXIgPSAwO1xuICAgIHRoaXMucGVuZGluZ1RyYW5zaXRpb24gPSBudWxsO1xuICAgIHRoaXMucGVuZGluZ1JpdmFsUmVhY3Rpb24gPSBudWxsO1xuICAgIHRoaXMuYWxsZXkuc2V0VGl0bGVMaWdodHdlaWdodCh0cnVlKTtcbiAgICBpZiAodGhpcy5waHlzaWNzLmlzUmVhZHkoKSkge1xuICAgICAgdGhpcy5waHlzaWNzLnJlc2V0QWxsUGlucygpO1xuICAgICAgdGhpcy5waHlzaWNzLnBsYWNlQmFsbEF0UmVhZHkoMCwgMS42NSk7XG4gICAgICB0aGlzLmFsbGV5LnN5bmNQaW5zKHRoaXMucGh5c2ljcy5nZXRQaW5Qb3NlcygpKTtcbiAgICAgIHRoaXMuYWxsZXkuc3luY0JhbGwodGhpcy5waHlzaWNzLmdldEJhbGxQb3NpdGlvbigpLCB0aGlzLnBoeXNpY3MuZ2V0QmFsbFF1YXRlcm5pb24oKSk7XG4gICAgfVxuICAgIHRoaXMuYWxsZXkuc2V0Qm93bGVyKHRoaXMuc2F2ZURhdGEuYm93bGVySWQpO1xuICAgIHRoaXMuYWxsZXkuYm93bGVyU3ByaXRlLnJldGFpbk9ubHkoW3RoaXMuc2F2ZURhdGEuYm93bGVySWRdKTtcbiAgICB0aGlzLmFsbGV5LnNldEJhbGxTdHlsZShDSEFSQUNURVJTW3RoaXMuc2F2ZURhdGEuYm93bGVySWRdLmJhbGxJZCk7XG4gICAgdGhpcy5hbGxleS5zZXRBaW1WaXN1YWwoZmFsc2UsIDAsIDApO1xuICAgIHRoaXMuYWxsZXkuc2V0QmFsbFZpc2libGUodHJ1ZSk7XG4gICAgdGhpcy5hbGxleS5zbmFwQ2FtZXJhVG9UaXRsZSgpO1xuICAgIHRoaXMudWkuc2V0RGlmZmljdWx0eSh0aGlzLnNhdmVEYXRhLmRpZmZpY3VsdHkpO1xuICAgIHRoaXMudWkuc2V0U2NyZWVuKCd0aXRsZScpO1xuICAgIHRoaXMuc2NoZWR1bGVTdGF0aWNSZW5kZXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgcHJlcGFyZVBsYXllclJvbGwocmVzZXRQaW5zOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVUdXJuID0gJ3BsYXllcic7XG4gICAgdGhpcy5waGFzZSA9ICdhaW1pbmcnO1xuICAgIGNvbnN0IHBsYXllclByb2ZpbGUgPSBDSEFSQUNURVJTW3RoaXMuc2F2ZURhdGEuYm93bGVySWRdO1xuICAgIGlmIChyZXNldFBpbnMpIHtcbiAgICAgIHRoaXMucGh5c2ljcy5yZXNldEFsbFBpbnMoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5waHlzaWNzLmNsZWFyRmFsbGVuUGluc09ubHkoKTtcbiAgICB9XG4gICAgdGhpcy5waHlzaWNzLnBsYWNlQmFsbEF0UmVhZHkodGhpcy5haW1YLCAxLjY1KTtcbiAgICB0aGlzLmFsbGV5LnN5bmNQaW5zKHRoaXMucGh5c2ljcy5nZXRQaW5Qb3NlcygpKTtcbiAgICB0aGlzLmFsbGV5LnN5bmNCYWxsKHRoaXMucGh5c2ljcy5nZXRCYWxsUG9zaXRpb24oKSwgdGhpcy5waHlzaWNzLmdldEJhbGxRdWF0ZXJuaW9uKCkpO1xuICAgIHRoaXMuYWxsZXkuc2V0Qm93bGVyKHRoaXMuc2F2ZURhdGEuYm93bGVySWQpO1xuICAgIHRoaXMuYWxsZXkuc2V0QmFsbFN0eWxlKHBsYXllclByb2ZpbGUuYmFsbElkKTtcbiAgICB0aGlzLmFsbGV5LmJvd2xlclNwcml0ZS5zZXRBbmltU3RhdGUoJ2lkbGUnKTtcbiAgICB0aGlzLmFsbGV5LnNldEJhbGxWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLnNldEFpbVgodGhpcy5haW1YKTtcbiAgICB0aGlzLmFsbGV5LnJlcXVlc3RTaGFkb3dVcGRhdGUoKTtcbiAgICB0aGlzLmFsbGV5LnNuYXBDYW1lcmFUb0FpbWluZyh0aGlzLmFpbVgpO1xuICAgIHRoaXMudWkuc2V0UGhhc2VVSSgnYWltaW5nJywgJ3BsYXllcicsIHRoaXMucGxheWVyQ2FyZC5nZXRGcmFtZUluZGV4KCkpO1xuICAgIHRoaXMudXBkYXRlU2NvcmVib2FyZFVJKCk7XG4gIH1cblxuICBwcml2YXRlIHByZXBhcmVDcHVSb2xsKHJlc2V0UGluczogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlVHVybiA9ICdjcHUnO1xuICAgIHRoaXMucGhhc2UgPSAnY3B1X2ludHJvJztcbiAgICB0aGlzLmNwdURlbGF5VGltZXIgPSAxLjM1O1xuICAgIHRoaXMuY3B1SW50cm9FbGFwc2VkID0gMDtcbiAgICB0aGlzLmNwdVdpbmR1cFN0YXJ0ZWQgPSBmYWxzZTtcbiAgICBjb25zdCBjcHVQcm9maWxlID0gQ0hBUkFDVEVSU1t0aGlzLmNwdUJvd2xlcklkXTtcblxuICAgIC8vIExhemlseSBsb2FkIENQVSB0aHJvdyBzcHJpdGVzaGVldCBvbmx5IHdoZW4gQ1BVJ3MgdHVybiBiZWdpbnNcbiAgICB0aGlzLmFsbGV5LmJvd2xlclNwcml0ZS5wcmVsb2FkVGhyb3dTaGVldCh0aGlzLmNwdUJvd2xlcklkKTtcblxuICAgIGlmIChyZXNldFBpbnMpIHtcbiAgICAgIHRoaXMucGh5c2ljcy5yZXNldEFsbFBpbnMoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5waHlzaWNzLmNsZWFyRmFsbGVuUGluc09ubHkoKTtcbiAgICB9XG4gICAgY29uc3QgcGluUG9zZXMgPSB0aGlzLnBoeXNpY3MuZ2V0UGluUG9zZXMoKTtcbiAgICB0aGlzLmFsbGV5LnN5bmNQaW5zKHBpblBvc2VzKTtcbiAgICB0aGlzLmFsbGV5LnNldEJvd2xlcih0aGlzLmNwdUJvd2xlcklkKTtcbiAgICB0aGlzLmFsbGV5LnNldEJhbGxTdHlsZShjcHVQcm9maWxlLmJhbGxJZCk7XG4gICAgdGhpcy5hbGxleS5ib3dsZXJTcHJpdGUuc2V0QW5pbVN0YXRlKCdpZGxlJyk7XG4gICAgdGhpcy5hbGxleS5zZXRBaW1WaXN1YWwoZmFsc2UsIDAsIDApO1xuICAgIHRoaXMuYWxsZXkuc2V0QmFsbFZpc2libGUoZmFsc2UpO1xuXG4gICAgY29uc3Qgc2hvdCA9IHBsYW5DcHVTaG90KHRoaXMuc2F2ZURhdGEuZGlmZmljdWx0eSwgY3B1UHJvZmlsZSwgcGluUG9zZXMpO1xuICAgIHRoaXMuY3B1QWltWCA9IHNob3QuYWltWDtcbiAgICB0aGlzLmNwdUFuZ2xlUmFkID0gc2hvdC5hbmdsZVJhZDtcbiAgICB0aGlzLmNwdVBvd2VyID0gc2hvdC5wb3dlcjtcbiAgICB0aGlzLmNwdVJlbGVhc2VPZmZzZXQgPSBzaG90LnJlbGVhc2VPZmZzZXQ7XG4gICAgdGhpcy5jcHVIb29rTW9kZSA9IHNob3QuaG9va01vZGU7XG5cbiAgICB0aGlzLmFsbGV5LmJvd2xlclNwcml0ZS5zZXRQb3NpdGlvblgodGhpcy5jcHVBaW1YKTtcbiAgICB0aGlzLmFsbGV5LmJvd2xlclNwcml0ZS5zZXRGYWNpbmdBbmdsZSh0aGlzLmNwdUFuZ2xlUmFkKTtcbiAgICB0aGlzLnBoeXNpY3MucGxhY2VCYWxsQXRSZWFkeSh0aGlzLmNwdUFpbVgsIDEuNSk7XG4gICAgdGhpcy5hbGxleS5zeW5jQmFsbCh0aGlzLnBoeXNpY3MuZ2V0QmFsbFBvc2l0aW9uKCksIHRoaXMucGh5c2ljcy5nZXRCYWxsUXVhdGVybmlvbigpKTtcbiAgICB0aGlzLmFsbGV5LnJlcXVlc3RTaGFkb3dVcGRhdGUoKTtcbiAgICB0aGlzLmFsbGV5LnNuYXBDYW1lcmFUb0FpbWluZyh0aGlzLmNwdUFpbVgpO1xuICAgIHRoaXMudWkuc2V0UGhhc2VVSSgnY3B1X2ludHJvJywgJ2NwdScsIHRoaXMuY3B1Q2FyZC5nZXRGcmFtZUluZGV4KCkpO1xuICAgIHRoaXMudXBkYXRlU2NvcmVib2FyZFVJKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUFjdGlvblRhcCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5hY3RpdmVUdXJuICE9PSAncGxheWVyJykgcmV0dXJuO1xuXG4gICAgaWYgKHRoaXMucGhhc2UgPT09ICdhaW1pbmcnKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJywgMC43KTtcbiAgICAgIHRoaXMucGhhc2UgPSAncG93ZXInO1xuICAgICAgdGhpcy5wb3dlclBoYXNlVGltZSA9IDA7XG4gICAgICB0aGlzLnBvd2VyVmFsdWUgPSAwO1xuICAgICAgdGhpcy5hbGxleS5ib3dsZXJTcHJpdGUuc2V0QW5pbVN0YXRlKCd3aW5kdXAnKTtcbiAgICAgIHRoaXMudWkuc2V0UGhhc2VVSSgncG93ZXInLCAncGxheWVyJywgdGhpcy5wbGF5ZXJDYXJkLmdldEZyYW1lSW5kZXgoKSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnBoYXNlID09PSAncG93ZXInKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJywgMC44NSk7XG4gICAgICB0aGlzLnBoYXNlID0gJ3JlbGVhc2UnO1xuICAgICAgdGhpcy5yZWxlYXNlUGhhc2VUaW1lID0gMDtcbiAgICAgIHRoaXMudGltaW5nUG9zID0gLTE7XG4gICAgICB0aGlzLnVpLnNldFBoYXNlVUkoJ3JlbGVhc2UnLCAncGxheWVyJywgdGhpcy5wbGF5ZXJDYXJkLmdldEZyYW1lSW5kZXgoKSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnBoYXNlID09PSAncmVsZWFzZScpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWlfY2xpY2snLCAwLjk1KTtcbiAgICAgIHRoaXMubG9ja2VkUmVsZWFzZU9mZnNldCA9IHRoaXMudGltaW5nUG9zO1xuICAgICAgdGhpcy5sYXVuY2hBY3RpdmVUaHJvdyhcbiAgICAgICAgdGhpcy5haW1YLFxuICAgICAgICBUSFJFRS5NYXRoVXRpbHMuZGVnVG9SYWQodGhpcy5haW1BbmdsZURlZyksXG4gICAgICAgIHRoaXMucG93ZXJWYWx1ZSxcbiAgICAgICAgdGhpcy5sb2NrZWRSZWxlYXNlT2Zmc2V0LFxuICAgICAgICB0aGlzLmhvb2tNb2RlXG4gICAgICApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbGF1bmNoQWN0aXZlVGhyb3coXG4gICAgc3RhcnRYOiBudW1iZXIsXG4gICAgYW5nbGVSYWQ6IG51bWJlcixcbiAgICBwb3dlcjogbnVtYmVyLFxuICAgIHJlbGVhc2VPZmZzZXQ6IG51bWJlcixcbiAgICBob29rTW9kZTogSG9va01vZGVcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlQm93bGVySWQgPSB0aGlzLmFjdGl2ZVR1cm4gPT09ICdwbGF5ZXInID8gdGhpcy5zYXZlRGF0YS5ib3dsZXJJZCA6IHRoaXMuY3B1Qm93bGVySWQ7XG4gICAgY29uc3QgcHJvZmlsZSA9IENIQVJBQ1RFUlNbYWN0aXZlQm93bGVySWRdO1xuXG4gICAgdGhpcy5waGFzZSA9ICdyb2xsaW5nJztcbiAgICB0aGlzLnJvbGxFbGFwc2VkID0gMDtcbiAgICB0aGlzLnNldHRsZUVsYXBzZWQgPSAwO1xuICAgIHRoaXMuc2xvd01vQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5zbG93TW9UaW1lciA9IDA7XG4gICAgdGhpcy5hbGxleS5zZXRBaW1WaXN1YWwoZmFsc2UsIDAsIDApO1xuICAgIHRoaXMuYWxsZXkuc2V0QmFsbFZpc2libGUodHJ1ZSk7XG4gICAgdGhpcy5hbGxleS5ib3dsZXJTcHJpdGUuc2V0QW5pbVN0YXRlKCd0aHJvdycpO1xuICAgIHRoaXMuYWxsZXkuc2V0Q2FtZXJhTW9kZSgncm9sbGluZycpO1xuICAgIHRoaXMudWkuc2V0UGhhc2VVSSgncm9sbGluZycsIHRoaXMuYWN0aXZlVHVybiwgdGhpcy5nZXRDdXJyZW50Q2FyZCgpLmdldEZyYW1lSW5kZXgoKSk7XG5cbiAgICAvLyBTaG93IGR5bmFtaWMgZnJvbnQtZmFjaW5nIHRocm93IGN1dC1pbiBpbGx1c3RyYXRpb24gb24gdGhlIHNpZGUgb2YgdGhlIHNjcmVlbiFcbiAgICB0aGlzLnVpLnNob3dUaHJvd0N1dEluKGFjdGl2ZUJvd2xlcklkLCB0aGlzLmFjdGl2ZVR1cm4gPT09ICdwbGF5ZXInLCAxLjc1KTtcblxuICAgIHRoaXMucGh5c2ljcy5sYXVuY2hCYWxsKHtcbiAgICAgIHN0YXJ0WCxcbiAgICAgIGFuZ2xlUmFkLFxuICAgICAgcG93ZXIsXG4gICAgICByZWxlYXNlT2Zmc2V0LFxuICAgICAgaG9va01vZGUsXG4gICAgICBiYWxsRGVuc2l0eTogcHJvZmlsZS50cmFpdHMuYmFsbERlbnNpdHksXG4gICAgICBzcGVlZE11bHQ6IHByb2ZpbGUudHJhaXRzLnNwZWVkTXVsdCxcbiAgICAgIGhvb2tNdWx0OiBwcm9maWxlLnRyYWl0cy5ob29rTXVsdCxcbiAgICAgIHJlbGVhc2VFcnJNdWx0OiBwcm9maWxlLnRyYWl0cy5yZWxlYXNlRXJyTXVsdCxcbiAgICAgIGJhY2tlbmRTdGFydFo6IHByb2ZpbGUudHJhaXRzLmJhY2tlbmRTdGFydFosXG4gICAgICBwaW5JbXBhY3RCb29zdDogcHJvZmlsZS50cmFpdHMucGluSW1wYWN0Qm9vc3QsXG4gICAgfSk7XG4gICAgdGhpcy5hdWRpby5zdGFydFJvbGxTb3VuZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBleGVjdXRlQ3B1VGhyb3coKTogdm9pZCB7XG4gICAgdGhpcy5sYXVuY2hBY3RpdmVUaHJvdyhcbiAgICAgIHRoaXMuY3B1QWltWCxcbiAgICAgIHRoaXMuY3B1QW5nbGVSYWQsXG4gICAgICB0aGlzLmNwdVBvd2VyLFxuICAgICAgdGhpcy5jcHVSZWxlYXNlT2Zmc2V0LFxuICAgICAgdGhpcy5jcHVIb29rTW9kZVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGdldEN1cnJlbnRDYXJkKCk6IEJvd2xpbmdTY29yZWNhcmQge1xuICAgIHJldHVybiB0aGlzLmFjdGl2ZVR1cm4gPT09ICdwbGF5ZXInID8gdGhpcy5wbGF5ZXJDYXJkIDogdGhpcy5jcHVDYXJkO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyQ2VsZWJyYXRpb24oXG4gICAga2luZDogJ3N0cmlrZScgfCAnc3BhcmUnLFxuICAgIHN0cmVhazogbnVtYmVyLFxuICAgIGlzUGxheWVyOiBib29sZWFuXG4gICk6IG51bWJlciB7XG4gICAgY29uc3QgY3B1UHJvZmlsZSA9IENIQVJBQ1RFUlNbdGhpcy5jcHVCb3dsZXJJZF07XG4gICAgY29uc3QgYWN0b3JMYWJlbCA9IGlzUGxheWVyID8gdW5kZWZpbmVkIDogYCR7Y3B1UHJvZmlsZS5zaG9ydE5hbWVKYX0gKENQVSlgO1xuICAgIGNvbnN0IGR1cmF0aW9uID0ga2luZCA9PT0gJ3N0cmlrZScgPyAoc3RyZWFrID49IDIgPyAyLjE1IDogMi4wKSA6IDEuNjU7XG5cbiAgICB0aGlzLmNlbGVicmF0aW9uRngudHJpZ2dlcihraW5kLCBzdHJlYWssIGR1cmF0aW9uKTtcbiAgICB0aGlzLnVpLnNob3dDZWxlYnJhdGlvbkJhbm5lcihraW5kLCBzdHJlYWssIGFjdG9yTGFiZWwsIGR1cmF0aW9uKTtcbiAgICB0aGlzLmFsbGV5LnRyaWdnZXJDYW1lcmFTaGFrZShcbiAgICAgIGtpbmQgPT09ICdzdHJpa2UnID8gKHN0cmVhayA+PSAyID8gMC4yMSA6IDAuMTYpIDogMC4wOTUsXG4gICAgICAwLjI0XG4gICAgKTtcbiAgICB0aGlzLmFsbGV5LnRyaWdnZXJDZWxlYnJhdGlvbkxpZ2h0cyhraW5kLCBzdHJlYWspO1xuICAgIHRoaXMuYXVkaW8ucGxheUNlbGVicmF0aW9uQXVkaW8oa2luZCwgc3RyZWFrLCBpc1BsYXllcik7XG4gICAgcmV0dXJuIGR1cmF0aW9uO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5hbGl6ZUN1cnJlbnRSb2xsKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8uc3RvcFJvbGxTb3VuZCgpO1xuICAgIHRoaXMuYXVkaW8uc2V0U2xvd01vRHVjayhmYWxzZSk7XG4gICAgdGhpcy5zbG93TW9BY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLnVpLmhpZGVUaHJvd0N1dEluKCk7XG5cbiAgICBjb25zdCBjYXJkID0gdGhpcy5nZXRDdXJyZW50Q2FyZCgpO1xuICAgIGNvbnN0IGNwdVByb2ZpbGUgPSBDSEFSQUNURVJTW3RoaXMuY3B1Qm93bGVySWRdO1xuICAgIGNvbnN0IGFjdGl2ZUJlZm9yZSA9IHRoaXMucGh5c2ljcy5jb3VudEFjdGl2ZVBpbnMoKTtcbiAgICBjb25zdCBzdGFuZGluZ05vdyA9IHRoaXMucGh5c2ljcy5jb3VudFN0YW5kaW5nUGlucygpO1xuICAgIGNvbnN0IGtub2NrZWQgPSBNYXRoLm1heCgwLCBhY3RpdmVCZWZvcmUgLSBzdGFuZGluZ05vdyk7XG4gICAgY29uc3QgaXNHdXR0ZXIgPSBrbm9ja2VkID09PSAwICYmIHRoaXMucGh5c2ljcy5pc0JhbGxJbkd1dHRlcigpO1xuXG4gICAgY29uc3QgcmVzID0gY2FyZC5yZWNvcmRSb2xsKGtub2NrZWQsIGlzR3V0dGVyKTtcbiAgICB0aGlzLmxhc3RSb2xsT3V0Y29tZSA9IHJlcy5vdXRjb21lO1xuICAgIHRoaXMudXBkYXRlU2NvcmVib2FyZFVJKCk7XG4gICAgdGhpcy5hbGxleS50cmlnZ2VyU3dlZXBCYXIoKTtcbiAgICB0aGlzLmFsbGV5LnNldENhbWVyYU1vZGUoJ3NldHRsZScpO1xuXG4gICAgbGV0IHdhaXREdXJhdGlvbiA9IDAuNDI7XG5cbiAgICBpZiAodGhpcy5hY3RpdmVUdXJuID09PSAncGxheWVyJykge1xuICAgICAgaWYgKHJlcy5vdXRjb21lID09PSAnc3RyaWtlJykge1xuICAgICAgICBjb25zdCBjZWxEdXIgPSB0aGlzLnRyaWdnZXJDZWxlYnJhdGlvbignc3RyaWtlJywgcmVzLnN0cmlrZVN0cmVhaywgdHJ1ZSk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVZvaWNlKCd2b19zdHJpa2UnKTtcbiAgICAgICAgdGhpcy5wZW5kaW5nUml2YWxSZWFjdGlvbiA9IHtcbiAgICAgICAgICB0aW1lcjogMC43NSxcbiAgICAgICAgICBjcHVJZDogdGhpcy5jcHVCb3dsZXJJZCxcbiAgICAgICAgICB0ZXh0OiBjcHVQcm9maWxlLnF1b3Rlcy5wbGF5ZXJTdHJpa2UsXG4gICAgICAgIH07XG4gICAgICAgIHdhaXREdXJhdGlvbiA9IGNlbER1ciArIDAuMTI7XG4gICAgICB9IGVsc2UgaWYgKHJlcy5vdXRjb21lID09PSAnc3BhcmUnKSB7XG4gICAgICAgIGNvbnN0IGNlbER1ciA9IHRoaXMudHJpZ2dlckNlbGVicmF0aW9uKCdzcGFyZScsIDEsIHRydWUpO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlWb2ljZSgndm9fc3BhcmUnKTtcbiAgICAgICAgdGhpcy51aS5zaG93Uml2YWxSZWFjdGlvbignZnJ1c3RyYXRlZCcsIGNwdVByb2ZpbGUucXVvdGVzLnBsYXllclNwYXJlLCAzLjApO1xuICAgICAgICB3YWl0RHVyYXRpb24gPSBjZWxEdXIgKyAwLjE7XG4gICAgICB9IGVsc2UgaWYgKHJlcy5vdXRjb21lID09PSAnZ3V0dGVyJykge1xuICAgICAgICB0aGlzLnVpLnNob3dDYWxsb3V0KCdcdTMwQUNcdTMwQkZcdTMwRkNcdTIwMjZcdUZGMDEnLCAnZ3V0dGVyJywgMC42NSk7XG4gICAgICAgIHRoaXMudWkuc2hvd1JpdmFsUmVhY3Rpb24oJ2NvbmZpZGVudCcsIGNwdVByb2ZpbGUucXVvdGVzLnBsYXllckd1dHRlciwgMy40KTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5Q2hhcmFjdGVyVm9pY2UodGhpcy5jcHVCb3dsZXJJZCwgJ3RhdW50Jyk7XG4gICAgICAgIHdhaXREdXJhdGlvbiA9IDAuNjU7XG4gICAgICB9IGVsc2UgaWYgKHJlcy5vdXRjb21lID09PSAnbWlzcycpIHtcbiAgICAgICAgdGhpcy51aS5zaG93Q2FsbG91dCgnXHUzMERGXHUzMEI5XHVGRjAxJywgJ21pc3MnLCAwLjY1KTtcbiAgICAgICAgdGhpcy51aS5zaG93Uml2YWxSZWFjdGlvbihcbiAgICAgICAgICAnY29uZmlkZW50JyxcbiAgICAgICAgICBjcHVQcm9maWxlLnF1b3Rlcy5wbGF5ZXJNaXNzID8/ICdcdTMwMENcdTMwNEFcdTMwNjNcdTMwNjhcdTMwMDFcdTMwRDRcdTMwRjNcdTMwOTJcdTU5MTZcdTMwNTdcdTMwNUZcdTMwNkRcdUZGMDFcdTMwMEQnLFxuICAgICAgICAgIDMuMlxuICAgICAgICApO1xuICAgICAgICB3YWl0RHVyYXRpb24gPSAwLjY1O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy51aS5zaG93Q2FsbG91dChgJHtyZXMucGluc0tub2NrZWR9XHU2NzJDXHU1MDEyXHUzMDU3XHUzMDVGXHVGRjAxYCwgJ2luZm8nLCAwLjU1KTtcbiAgICAgICAgd2FpdER1cmF0aW9uID0gMC40NTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKHJlcy5vdXRjb21lID09PSAnc3RyaWtlJykge1xuICAgICAgICBjb25zdCBjZWxEdXIgPSB0aGlzLnRyaWdnZXJDZWxlYnJhdGlvbignc3RyaWtlJywgcmVzLnN0cmlrZVN0cmVhaywgZmFsc2UpO1xuICAgICAgICB0aGlzLnVpLnNob3dSaXZhbFJlYWN0aW9uKCdoYXBweScsIGNwdVByb2ZpbGUucXVvdGVzLmNwdVN0cmlrZSwgMy40KTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5Q2hhcmFjdGVyVm9pY2UodGhpcy5jcHVCb3dsZXJJZCwgJ3N0cmlrZScpO1xuICAgICAgICB3YWl0RHVyYXRpb24gPSBjZWxEdXIgKyAwLjEyO1xuICAgICAgfSBlbHNlIGlmIChyZXMub3V0Y29tZSA9PT0gJ3NwYXJlJykge1xuICAgICAgICBjb25zdCBjZWxEdXIgPSB0aGlzLnRyaWdnZXJDZWxlYnJhdGlvbignc3BhcmUnLCAxLCBmYWxzZSk7XG4gICAgICAgIHRoaXMudWkuc2hvd1JpdmFsUmVhY3Rpb24oJ2NvbmZpZGVudCcsIGNwdVByb2ZpbGUucXVvdGVzLmNwdVNwYXJlLCAyLjgpO1xuICAgICAgICB3YWl0RHVyYXRpb24gPSBjZWxEdXIgKyAwLjE7XG4gICAgICB9IGVsc2UgaWYgKHJlcy5vdXRjb21lID09PSAnZ3V0dGVyJykge1xuICAgICAgICB0aGlzLnVpLnNob3dDYWxsb3V0KGAke2NwdVByb2ZpbGUuc2hvcnROYW1lSmF9XHVGRjFBXHUzMEFDXHUzMEJGXHUzMEZDXHVGRjAxYCwgJ2d1dHRlcicsIDAuNjUpO1xuICAgICAgICB0aGlzLnVpLnNob3dSaXZhbFJlYWN0aW9uKCdzaG9ja2VkJywgY3B1UHJvZmlsZS5xdW90ZXMuY3B1R3V0dGVyLCAzLjApO1xuICAgICAgICB3YWl0RHVyYXRpb24gPSAwLjY1O1xuICAgICAgfSBlbHNlIGlmIChyZXMub3V0Y29tZSA9PT0gJ21pc3MnKSB7XG4gICAgICAgIHRoaXMudWkuc2hvd0NhbGxvdXQoYCR7Y3B1UHJvZmlsZS5zaG9ydE5hbWVKYX1cdUZGMUFcdTMwREZcdTMwQjlcdUZGMDFgLCAnbWlzcycsIDAuNjUpO1xuICAgICAgICB0aGlzLnVpLnNob3dSaXZhbFJlYWN0aW9uKFxuICAgICAgICAgICdmcnVzdHJhdGVkJyxcbiAgICAgICAgICBjcHVQcm9maWxlLnF1b3Rlcy5jcHVNaXNzID8/ICdcdTMwMENcdTMwNEZcdTMwNjNcdTMwMDFcdTU5MTZcdTMwNTdcdTMwNjZcdTMwNTdcdTMwN0VcdTMwNjNcdTMwNUZcdTIwMjZcdUZGMDFcdTMwMEQnLFxuICAgICAgICAgIDMuMFxuICAgICAgICApO1xuICAgICAgICB3YWl0RHVyYXRpb24gPSAwLjY1O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy51aS5zaG93Q2FsbG91dChgJHtjcHVQcm9maWxlLnNob3J0TmFtZUphfVx1RkYxQSR7cmVzLnBpbnNLbm9ja2VkfVx1NjcyQ2AsICdpbmZvJywgMC41NSk7XG4gICAgICAgIGlmIChyZXMuZnJhbWVDb21wbGV0ZSAmJiByZXMucGluc0tub2NrZWQgPCA2KSB7XG4gICAgICAgICAgdGhpcy51aS5zaG93Uml2YWxSZWFjdGlvbignZnJ1c3RyYXRlZCcsIGNwdVByb2ZpbGUucXVvdGVzLmNwdUxvd0ZyYW1lLCAyLjgpO1xuICAgICAgICB9XG4gICAgICAgIHdhaXREdXJhdGlvbiA9IDAuNDU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgaXNHYW1lT3ZlciA9IHRoaXMucGxheWVyQ2FyZC5pc0dhbWVDb21wbGV0ZSgpICYmIHRoaXMuY3B1Q2FyZC5pc0dhbWVDb21wbGV0ZSgpO1xuICAgIGNvbnN0IG5leHRUdXJuOiAncGxheWVyJyB8ICdjcHUnID0gIXJlcy5mcmFtZUNvbXBsZXRlXG4gICAgICA/IHRoaXMuYWN0aXZlVHVyblxuICAgICAgOiB0aGlzLmFjdGl2ZVR1cm4gPT09ICdwbGF5ZXInXG4gICAgICAgID8gJ2NwdSdcbiAgICAgICAgOiAncGxheWVyJztcbiAgICBjb25zdCByZXNldFBpbnMgPSAhcmVzLmZyYW1lQ29tcGxldGUgPyByZXMubmVlZHNGdWxsUGluUmVzZXQgOiB0cnVlO1xuXG4gICAgdGhpcy5waGFzZSA9ICdjZWxlYnJhdGluZyc7XG4gICAgdGhpcy50cmFuc2l0aW9uVGltZXIgPSB3YWl0RHVyYXRpb247XG4gICAgdGhpcy5jZWxlYnJhdGVFbGFwc2VkID0gMDtcbiAgICB0aGlzLnBlbmRpbmdUcmFuc2l0aW9uID0geyBpc0dhbWVPdmVyLCBuZXh0VHVybiwgcmVzZXRQaW5zIH07XG4gICAgdGhpcy51aS5zZXRQaGFzZVVJKCdjZWxlYnJhdGluZycsIHRoaXMuYWN0aXZlVHVybiwgY2FyZC5nZXRGcmFtZUluZGV4KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wbGV0ZVR1cm5UcmFuc2l0aW9uKCk6IHZvaWQge1xuICAgIGNvbnN0IG5leHQgPSB0aGlzLnBlbmRpbmdUcmFuc2l0aW9uO1xuICAgIHRoaXMucGVuZGluZ1RyYW5zaXRpb24gPSBudWxsO1xuICAgIHRoaXMudHJhbnNpdGlvblRpbWVyID0gMDtcbiAgICBpZiAoIW5leHQgfHwgdGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgdGhpcy51aS5oaWRlQ2VsZWJyYXRpb25CYW5uZXIoKTtcblxuICAgIGlmIChuZXh0LmlzR2FtZU92ZXIpIHtcbiAgICAgIHRoaXMudXBkYXRlU2NvcmVib2FyZFVJKCk7XG4gICAgICB0aGlzLmZpbmlzaE1hdGNoKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKG5leHQubmV4dFR1cm4gPT09ICdwbGF5ZXInKSB7XG4gICAgICB0aGlzLnByZXBhcmVQbGF5ZXJSb2xsKG5leHQucmVzZXRQaW5zKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wcmVwYXJlQ3B1Um9sbChuZXh0LnJlc2V0UGlucyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hNYXRjaCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnN0b3BBbGxPbmVTaG90cygpO1xuICAgIHRoaXMuYXVkaW8uc2V0U2xvd01vRHVjayhmYWxzZSk7XG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMucGhhc2UgPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMudHJhbnNpdGlvblRpbWVyID0gMDtcbiAgICB0aGlzLnBlbmRpbmdUcmFuc2l0aW9uID0gbnVsbDtcbiAgICB0aGlzLnBlbmRpbmdSaXZhbFJlYWN0aW9uID0gbnVsbDtcbiAgICB0aGlzLmNlbGVicmF0aW9uRnguY2xlYXIoKTtcbiAgICB0aGlzLnVpLmhpZGVDZWxlYnJhdGlvbkJhbm5lcigpO1xuICAgIGNvbnN0IHBTY29yZSA9IHRoaXMucGxheWVyQ2FyZC5nZXRUb3RhbFNjb3JlKCk7XG4gICAgY29uc3QgY1Njb3JlID0gdGhpcy5jcHVDYXJkLmdldFRvdGFsU2NvcmUoKTtcblxuICAgIGlmIChwU2NvcmUgPiB0aGlzLnNhdmVEYXRhLmJlc3RTY29yZSkge1xuICAgICAgdGhpcy5zYXZlRGF0YS5iZXN0U2NvcmUgPSBwU2NvcmU7XG4gICAgfVxuICAgIGlmIChwU2NvcmUgPiBjU2NvcmUpIHtcbiAgICAgIHRoaXMuc2F2ZURhdGEud2lucyArPSAxO1xuICAgIH1cbiAgICBzYXZlR2FtZURhdGEodGhpcy5zYXZlRGF0YSk7XG4gICAgdGhpcy51aS5zZXRCZXN0U2NvcmUodGhpcy5zYXZlRGF0YS5iZXN0U2NvcmUsIHRoaXMuc2F2ZURhdGEud2lucyk7XG5cbiAgICB0aGlzLmhlbGRLZXlzLmNsZWFyKCk7XG4gICAgdGhpcy5pc0RyYWdnaW5nQWltID0gZmFsc2U7XG4gICAgdGhpcy5zdG9wTG9vcCgpO1xuICAgIHRoaXMuYWxsZXkuc2V0VGl0bGVMaWdodHdlaWdodCh0cnVlKTtcbiAgICB0aGlzLmFsbGV5LnNuYXBDYW1lcmFUb1RpdGxlKCk7XG4gICAgdGhpcy5zY2hlZHVsZVN0YXRpY1JlbmRlcigpO1xuICAgIHRoaXMudWkuc2hvd1Jlc3VsdFNjcmVlbihcbiAgICAgIHBTY29yZSxcbiAgICAgIGNTY29yZSxcbiAgICAgIHRoaXMucGxheWVyQ2FyZC5zdHJpa2VzQ291bnQsXG4gICAgICB0aGlzLnBsYXllckNhcmQuc3BhcmVzQ291bnQsXG4gICAgICB0aGlzLmNwdUNhcmQuc3RyaWtlc0NvdW50LFxuICAgICAgdGhpcy5jcHVDYXJkLnNwYXJlc0NvdW50XG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU2NvcmVib2FyZFVJKCk6IHZvaWQge1xuICAgIGNvbnN0IGN1ckZyYW1lID1cbiAgICAgIHRoaXMuYWN0aXZlVHVybiA9PT0gJ3BsYXllcidcbiAgICAgICAgPyB0aGlzLnBsYXllckNhcmQuZ2V0RnJhbWVJbmRleCgpXG4gICAgICAgIDogdGhpcy5jcHVDYXJkLmdldEZyYW1lSW5kZXgoKTtcbiAgICB0aGlzLnVpLnVwZGF0ZVNjb3JlYm9hcmQoXG4gICAgICB0aGlzLnBsYXllckNhcmQuZ2V0RnJhbWVzVmlldygpLFxuICAgICAgdGhpcy5wbGF5ZXJDYXJkLmdldFRvdGFsU2NvcmUoKSxcbiAgICAgIHRoaXMuY3B1Q2FyZC5nZXRGcmFtZXNWaWV3KCksXG4gICAgICB0aGlzLmNwdUNhcmQuZ2V0VG90YWxTY29yZSgpLFxuICAgICAgdGhpcy5hY3RpdmVUdXJuLFxuICAgICAgY3VyRnJhbWVcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSBwb2xsSGFyZHdhcmVHYW1lcGFkKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8ICFuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMpIHJldHVybjtcbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzKCk7XG4gICAgbGV0IHBhZDogR2FtZXBhZCB8IG51bGwgPSBudWxsO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcGFkcy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgcCA9IHBhZHNbaV07XG4gICAgICBpZiAocCAmJiBwLmNvbm5lY3RlZCkge1xuICAgICAgICBwYWQgPSBwO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKCFwYWQpIHJldHVybjtcblxuICAgIGNvbnN0IGF4aXNYID0gcGFkLmF4ZXNbMF0gPz8gMDtcbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2FpbWluZycgJiYgTWF0aC5hYnMoYXhpc1gpID4gMC4yKSB7XG4gICAgICB0aGlzLmFkanVzdEFpbShheGlzWCAqIDAuMDEyKTtcbiAgICB9XG5cbiAgICBjb25zdCBidG5BID0gQm9vbGVhbihwYWQuYnV0dG9uc1swXT8ucHJlc3NlZCk7XG4gICAgaWYgKGJ0bkEgJiYgIXRoaXMucHJldkdhbWVwYWRBKSB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgdGhpcy5oYW5kbGVBY3Rpb25UYXAoKTtcbiAgICB9XG4gICAgdGhpcy5wcmV2R2FtZXBhZEEgPSBidG5BO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwU2ltdWxhdGlvbihyZWFsRHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnBhdXNlZCB8fCB0aGlzLmNvbnRleHRMb3N0KSByZXR1cm47XG5cbiAgICB0aGlzLnVpLnVwZGF0ZShyZWFsRHQpO1xuICAgIHRoaXMuY2VsZWJyYXRpb25GeC51cGRhdGUocmVhbER0KTtcbiAgICB0aGlzLnBvbGxIYXJkd2FyZUdhbWVwYWQoKTtcblxuICAgIC8vIFNtb290aCA2MGZwcyBrZXlib2FyZCBhaW1pbmcgd2hlbiBob2xkaW5nIExlZnQvUmlnaHQgb3IgQS9EXG4gICAgaWYgKHRoaXMucGhhc2UgPT09ICdhaW1pbmcnICYmIHRoaXMuYWN0aXZlVHVybiA9PT0gJ3BsYXllcicgJiYgdGhpcy5oZWxkS2V5cy5zaXplID4gMCkge1xuICAgICAgY29uc3QgbW92ZUxlZnQgPSB0aGlzLmhlbGRLZXlzLmhhcygnQXJyb3dMZWZ0JykgfHwgdGhpcy5oZWxkS2V5cy5oYXMoJ0tleUEnKTtcbiAgICAgIGNvbnN0IG1vdmVSaWdodCA9IHRoaXMuaGVsZEtleXMuaGFzKCdBcnJvd1JpZ2h0JykgfHwgdGhpcy5oZWxkS2V5cy5oYXMoJ0tleUQnKTtcbiAgICAgIGlmIChtb3ZlTGVmdCAhPT0gbW92ZVJpZ2h0KSB7XG4gICAgICAgIHRoaXMuYWRqdXN0QWltKChtb3ZlUmlnaHQgPyAxIDogLTEpICogMC41OCAqIHJlYWxEdCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgcGxheWVyUHJvZmlsZSA9IENIQVJBQ1RFUlNbdGhpcy5zYXZlRGF0YS5ib3dsZXJJZF07XG4gICAgY29uc3QgZ2F1Z2VNdWx0ID0gcGxheWVyUHJvZmlsZS50cmFpdHMuZ2F1Z2VTcGVlZE11bHQ7XG5cbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ3Bvd2VyJykge1xuICAgICAgdGhpcy5wb3dlclBoYXNlVGltZSArPSByZWFsRHQ7XG4gICAgICBjb25zdCBvbWVnYSA9IDIuNjUgKiBnYXVnZU11bHQ7XG4gICAgICB0aGlzLnBvd2VyVmFsdWUgPSAwLjUgLSAwLjUgKiBNYXRoLmNvcyh0aGlzLnBvd2VyUGhhc2VUaW1lICogb21lZ2EpO1xuICAgICAgdGhpcy5hbGxleS5ib3dsZXJTcHJpdGUuc2V0UGVuZHVsdW1QaGFzZSh0aGlzLnBvd2VyVmFsdWUpO1xuICAgICAgdGhpcy51aS51cGRhdGVHYXVnZSh0aGlzLnBvd2VyVmFsdWUsIC0xLCAncG93ZXInLCBwbGF5ZXJQcm9maWxlLnRyYWl0cy5zcGVlZE11bHQpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5waGFzZSA9PT0gJ3JlbGVhc2UnKSB7XG4gICAgICB0aGlzLnJlbGVhc2VQaGFzZVRpbWUgKz0gcmVhbER0O1xuICAgICAgY29uc3Qgc3dlZXBTcGVlZCA9ICgyLjQgKyB0aGlzLnBvd2VyVmFsdWUgKiAwLjg1KSAqIGdhdWdlTXVsdDtcbiAgICAgIHRoaXMudGltaW5nUG9zID0gLU1hdGguY29zKHRoaXMucmVsZWFzZVBoYXNlVGltZSAqIHN3ZWVwU3BlZWQpO1xuICAgICAgdGhpcy51aS51cGRhdGVHYXVnZSh0aGlzLnBvd2VyVmFsdWUsIHRoaXMudGltaW5nUG9zLCAncmVsZWFzZScsIHBsYXllclByb2ZpbGUudHJhaXRzLnNwZWVkTXVsdCk7XG4gICAgICBpZiAodGhpcy5yZWxlYXNlUGhhc2VUaW1lICogc3dlZXBTcGVlZCA+PSBNYXRoLlBJKSB7XG4gICAgICAgIHRoaXMubG9ja2VkUmVsZWFzZU9mZnNldCA9IDAuODU7XG4gICAgICAgIHRoaXMubGF1bmNoQWN0aXZlVGhyb3coXG4gICAgICAgICAgdGhpcy5haW1YLFxuICAgICAgICAgIFRIUkVFLk1hdGhVdGlscy5kZWdUb1JhZCh0aGlzLmFpbUFuZ2xlRGVnKSxcbiAgICAgICAgICB0aGlzLnBvd2VyVmFsdWUsXG4gICAgICAgICAgdGhpcy5sb2NrZWRSZWxlYXNlT2Zmc2V0LFxuICAgICAgICAgIHRoaXMuaG9va01vZGVcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMucGhhc2UgPT09ICdjcHVfaW50cm8nKSB7XG4gICAgICB0aGlzLmNwdUludHJvRWxhcHNlZCArPSByZWFsRHQ7XG4gICAgICB0aGlzLmNwdURlbGF5VGltZXIgLT0gcmVhbER0O1xuICAgICAgY29uc3QgaWRsZUR1cmF0aW9uID0gMC4zNTtcbiAgICAgIGNvbnN0IHdpbmR1cER1cmF0aW9uID0gMS4wO1xuICAgICAgaWYgKHRoaXMuY3B1SW50cm9FbGFwc2VkID49IGlkbGVEdXJhdGlvbikge1xuICAgICAgICBpZiAoIXRoaXMuY3B1V2luZHVwU3RhcnRlZCkge1xuICAgICAgICAgIHRoaXMuY3B1V2luZHVwU3RhcnRlZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy5hbGxleS5ib3dsZXJTcHJpdGUuc2V0QW5pbVN0YXRlKCd3aW5kdXAnKTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCByYXdUID0gTWF0aC5taW4oMSwgKHRoaXMuY3B1SW50cm9FbGFwc2VkIC0gaWRsZUR1cmF0aW9uKSAvIHdpbmR1cER1cmF0aW9uKTtcbiAgICAgICAgY29uc3QgZWFzZWQgPSAwLjUgLSAwLjUgKiBNYXRoLmNvcyhyYXdUICogTWF0aC5QSSk7XG4gICAgICAgIHRoaXMuYWxsZXkuYm93bGVyU3ByaXRlLnNldFBlbmR1bHVtUGhhc2UoZWFzZWQpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuY3B1RGVsYXlUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuZXhlY3V0ZUNwdVRocm93KCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2xvd01vQWN0aXZlKSB7XG4gICAgICB0aGlzLnNsb3dNb1RpbWVyIC09IHJlYWxEdDtcbiAgICAgIGlmICh0aGlzLnNsb3dNb1RpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5zbG93TW9BY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5hdWRpby5zZXRTbG93TW9EdWNrKGZhbHNlKTtcbiAgICAgICAgaWYgKHRoaXMucGhhc2UgPT09ICdyb2xsaW5nJyB8fCB0aGlzLnBoYXNlID09PSAncGluX3NldHRsZScpIHtcbiAgICAgICAgICB0aGlzLmFsbGV5LnNldENhbWVyYU1vZGUoJ3NldHRsZScpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgaXNDZWxlYnJhdGluZyA9IHRoaXMucGhhc2UgPT09ICdjZWxlYnJhdGluZyc7XG4gICAgY29uc3QgaXNQaHlzaWNzQWN0aXZlID1cbiAgICAgIHRoaXMucGhhc2UgPT09ICdyb2xsaW5nJyB8fFxuICAgICAgdGhpcy5waGFzZSA9PT0gJ3Bpbl9zZXR0bGUnIHx8XG4gICAgICAoaXNDZWxlYnJhdGluZyAmJiB0aGlzLmNlbGVicmF0ZUVsYXBzZWQgPCAwLjM1KTtcbiAgICBpZiAoaXNQaHlzaWNzQWN0aXZlKSB7XG4gICAgICBjb25zdCB0aW1lU2NhbGUgPSB0aGlzLnNsb3dNb0FjdGl2ZSA/IDAuMjQgOiAxLjA7XG4gICAgICBjb25zdCBzaW1EdCA9IHJlYWxEdCAqIHRpbWVTY2FsZTtcbiAgICAgIHRoaXMucGh5c2ljc0FjY3VtID0gTWF0aC5taW4oMC4wNiwgdGhpcy5waHlzaWNzQWNjdW0gKyBzaW1EdCk7XG5cbiAgICAgIGNvbnN0IGZpeGVkRHQgPSAxIC8gNjA7XG4gICAgICBjb25zdCBtYXhTdWJzdGVwcyA9IDI7XG4gICAgICBsZXQgc3Vic3RlcHMgPSAwO1xuICAgICAgbGV0IHN0ZXBwZWQgPSBmYWxzZTtcbiAgICAgIGxldCBsYXRlc3RTcGVlZE1wcyA9IDA7XG4gICAgICBsZXQgbGF0ZXN0SW5HdXR0ZXIgPSBmYWxzZTtcbiAgICAgIGxldCBsYXRlc3RJblBpdCA9IGZhbHNlO1xuICAgICAgd2hpbGUgKHRoaXMucGh5c2ljc0FjY3VtID49IGZpeGVkRHQgJiYgc3Vic3RlcHMgPCBtYXhTdWJzdGVwcykge1xuICAgICAgICB0aGlzLnBoeXNpY3NBY2N1bSAtPSBmaXhlZER0O1xuICAgICAgICBzdWJzdGVwcysrO1xuICAgICAgICBjb25zdCBldiA9IHRoaXMucGh5c2ljcy5zdGVwRml4ZWQoZml4ZWREdCk7XG4gICAgICAgIHN0ZXBwZWQgPSB0cnVlO1xuICAgICAgICBsYXRlc3RTcGVlZE1wcyA9IGV2LmJhbGxTcGVlZE1wcztcbiAgICAgICAgbGF0ZXN0SW5HdXR0ZXIgPSBldi5iYWxsSW5HdXR0ZXI7XG4gICAgICAgIGxhdGVzdEluUGl0ID0gZXYuYmFsbEluUGl0O1xuXG4gICAgICAgIGlmICghaXNDZWxlYnJhdGluZykge1xuICAgICAgICAgIGlmIChldi5lbnRlcmVkR3V0dGVyKSB7XG4gICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlHdXR0ZXJEcm9wKCk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgaWYgKGV2LmVudGVyZWRQb2NrZXRXaW5kb3cgJiYgIXRoaXMuc2xvd01vQWN0aXZlKSB7XG4gICAgICAgICAgICB0aGlzLnNsb3dNb0FjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLnNsb3dNb1RpbWVyID0gMC45O1xuICAgICAgICAgICAgdGhpcy5hbGxleS5zZXRDYW1lcmFNb2RlKCdzbG93bW9fcG9ja2V0Jyk7XG4gICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3Nsb3dtbycsIDAuOCk7XG4gICAgICAgICAgICB0aGlzLmF1ZGlvLnNldFNsb3dNb0R1Y2sodHJ1ZSk7XG4gICAgICAgICAgICB0aGlzLnVpLmhpZGVUaHJvd0N1dEluKCk7XG4gICAgICAgICAgICB0aGlzLnVpLnNob3dDYWxsb3V0KCdQT0NLRVQgSU1QQUNUIScsICdzbG93bW8nLCAwLjkpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmIChldi5oaXRQaW5zKSB7XG4gICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlQaW5JbXBhY3QoZXYucGluSW1wYWN0U3BlZWQgfHwgZXYuYmFsbFNwZWVkTXBzKTtcbiAgICAgICAgICAgIHRoaXMuYWxsZXkudHJpZ2dlclBvY2tldEltcGFjdEZYKGV2LmJhbGxQb3MsIGV2LnBpbkltcGFjdFNwZWVkIHx8IGV2LmJhbGxTcGVlZE1wcyk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgaWYgKGV2LmhpdEJhY2tzdG9wKSB7XG4gICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlCYWNrc3RvcFRodWQoZXYuYmFsbFNwZWVkTXBzKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBmb3IgKGxldCBjID0gMDsgYyA8IGV2LnBpbkNsYWNrcy5sZW5ndGg7IGMrKykge1xuICAgICAgICAgICAgdGhpcy5hdWRpby5wbGF5UGluQ2xhY2soZXYucGluQ2xhY2tzW2NdKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAoZXYucGluc0ZhbGxlbiA+IDApIHtcbiAgICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVBpbkZhbGwoTWF0aC5taW4oMC45LCAwLjUgKyBldi5waW5zRmFsbGVuICogMC4xNCkpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoc3RlcHBlZCkge1xuICAgICAgICBpZiAoIWlzQ2VsZWJyYXRpbmcpIHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVwZGF0ZVJvbGxTb3VuZChsYXRlc3RTcGVlZE1wcywgbGF0ZXN0SW5HdXR0ZXIsIGxhdGVzdEluUGl0KTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5waHlzaWNzLmlzTmVhclBpbkRlY2soKSkge1xuICAgICAgICAgIHRoaXMuYWxsZXkuc3luY1BpbnModGhpcy5waHlzaWNzLmdldFBpblBvc2VzKCkpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuYWxsZXkuc3luY0JhbGwodGhpcy5waHlzaWNzLmdldEJhbGxQb3NpdGlvbigpLCB0aGlzLnBoeXNpY3MuZ2V0QmFsbFF1YXRlcm5pb24oKSk7XG4gICAgICAgIGlmICghaXNDZWxlYnJhdGluZykge1xuICAgICAgICAgIHRoaXMuc2hhZG93RnJhbWVDb3VudGVyID0gKHRoaXMuc2hhZG93RnJhbWVDb3VudGVyICsgMSkgJSA2O1xuICAgICAgICAgIGlmICh0aGlzLnNoYWRvd0ZyYW1lQ291bnRlciA9PT0gMCkge1xuICAgICAgICAgICAgdGhpcy5hbGxleS5yZXF1ZXN0U2hhZG93VXBkYXRlKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGh5c2ljc0FjY3VtID0gMDtcbiAgICB9XG5cbiAgICAvLyBTdGFnZ2VyIENQVSB0aHJvdyBzcHJpdGVzaGVldCBwcmVsb2FkIGR1cmluZyBwbGF5ZXIncyBhaW1pbmcgdHVybiBzbyBDUFUgdHVybi1zd2l0Y2ggbmV2ZXIgc3RhbGxzXG4gICAgaWYgKHRoaXMuY3B1UHJlbG9hZFRpbWVyID4gMCAmJiB0aGlzLnBoYXNlID09PSAnYWltaW5nJykge1xuICAgICAgdGhpcy5jcHVQcmVsb2FkVGltZXIgLT0gcmVhbER0O1xuICAgICAgaWYgKHRoaXMuY3B1UHJlbG9hZFRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5hbGxleS5ib3dsZXJTcHJpdGUucHJlbG9hZFRocm93U2hlZXQodGhpcy5jcHVCb3dsZXJJZCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMucGVuZGluZ1JpdmFsUmVhY3Rpb24pIHtcbiAgICAgIHRoaXMucGVuZGluZ1JpdmFsUmVhY3Rpb24udGltZXIgLT0gcmVhbER0O1xuICAgICAgaWYgKHRoaXMucGVuZGluZ1JpdmFsUmVhY3Rpb24udGltZXIgPD0gMCkge1xuICAgICAgICBjb25zdCBwZW5kaW5nID0gdGhpcy5wZW5kaW5nUml2YWxSZWFjdGlvbjtcbiAgICAgICAgdGhpcy5wZW5kaW5nUml2YWxSZWFjdGlvbiA9IG51bGw7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMuY3B1Qm93bGVySWQgPT09IHBlbmRpbmcuY3B1SWQpIHtcbiAgICAgICAgICB0aGlzLnVpLnNob3dSaXZhbFJlYWN0aW9uKCdzaG9ja2VkJywgcGVuZGluZy50ZXh0LCAzLjQpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheUNoYXJhY3RlclZvaWNlKHBlbmRpbmcuY3B1SWQsICdzaG9ja2VkJyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ3JvbGxpbmcnKSB7XG4gICAgICB0aGlzLnJvbGxFbGFwc2VkICs9IHJlYWxEdDtcbiAgICAgIGNvbnN0IGJQb3MgPSB0aGlzLnBoeXNpY3MuZ2V0QmFsbFBvc2l0aW9uKCk7XG4gICAgICBpZiAoYlBvcy56IDw9IEhFQURQSU5fWiAtIDAuOCB8fCB0aGlzLnJvbGxFbGFwc2VkID4gNC4yKSB7XG4gICAgICAgIHRoaXMucGhhc2UgPSAncGluX3NldHRsZSc7XG4gICAgICAgIHRoaXMuc2V0dGxlRWxhcHNlZCA9IDA7XG4gICAgICAgIGlmICghdGhpcy5zbG93TW9BY3RpdmUpIHtcbiAgICAgICAgICB0aGlzLmFsbGV5LnNldENhbWVyYU1vZGUoJ3NldHRsZScpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLnBoYXNlID09PSAncGluX3NldHRsZScpIHtcbiAgICAgIHRoaXMuc2V0dGxlRWxhcHNlZCArPSByZWFsRHQ7XG4gICAgICBjb25zdCBzdGFuZGluZ05vdyA9IHRoaXMucGh5c2ljcy5jb3VudFN0YW5kaW5nUGlucygpO1xuICAgICAgaWYgKHN0YW5kaW5nTm93ID09PSAwKSB7XG4gICAgICAgIC8vIEFsbCBhY3RpdmUgcGlucyBhcmUgZG93biAoU3RyaWtlIG9yIFNwYXJlIGRldGVybWluZWQhKSBcdTIwMTQgdHJpZ2dlciBjZWxlYnJhdGlvbiBwcm9tcHRseSBvbmNlIHNsb3ctbW8gZW5kc1xuICAgICAgICBpZiAoKCF0aGlzLnNsb3dNb0FjdGl2ZSAmJiB0aGlzLnNldHRsZUVsYXBzZWQgPj0gMC4yNSkgfHwgdGhpcy5zZXR0bGVFbGFwc2VkID49IDEuMzUpIHtcbiAgICAgICAgICB0aGlzLmZpbmFsaXplQ3VycmVudFJvbGwoKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3Qgc2V0dGxlZCA9IHRoaXMucGh5c2ljcy5hcmVQaW5zU2V0dGxlZCgpO1xuICAgICAgICBpZiAoKHNldHRsZWQgJiYgdGhpcy5zZXR0bGVFbGFwc2VkID49IDAuNDUgJiYgIXRoaXMuc2xvd01vQWN0aXZlKSB8fCB0aGlzLnNldHRsZUVsYXBzZWQgPj0gMS44KSB7XG4gICAgICAgICAgdGhpcy5maW5hbGl6ZUN1cnJlbnRSb2xsKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMucGhhc2UgPT09ICdjZWxlYnJhdGluZycpIHtcbiAgICAgIHRoaXMuY2VsZWJyYXRlRWxhcHNlZCArPSByZWFsRHQ7XG4gICAgICB0aGlzLnRyYW5zaXRpb25UaW1lciAtPSByZWFsRHQ7XG4gICAgICBpZiAodGhpcy50cmFuc2l0aW9uVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLmNvbXBsZXRlVHVyblRyYW5zaXRpb24oKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBiYWxsUG9zID0gdGhpcy5waHlzaWNzLmdldEJhbGxQb3NpdGlvbigpO1xuICAgIGNvbnN0IGFjdGl2ZUFpbVggPSB0aGlzLmFjdGl2ZVR1cm4gPT09ICdjcHUnID8gdGhpcy5jcHVBaW1YIDogdGhpcy5haW1YO1xuICAgIHRoaXMuYWxsZXkudXBkYXRlVmlzdWFscyhyZWFsRHQsIGJhbGxQb3MsIGFjdGl2ZUFpbVgsIHRoaXMuc2xvd01vQWN0aXZlKTtcbiAgfVxuXG4gIHByaXZhdGUgbG9vcCh0aW1lOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5yYWZJZCA9IG51bGw7XG4gICAgICBpZiAoIXRoaXMuY29udGV4dExvc3QgJiYgdGhpcy5hbGxleS5jb25zdW1lRGlydHkoKSkge1xuICAgICAgICB0aGlzLmFsbGV5LnJlbmRlcigpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMucmFmSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGhpcy5ib3VuZExvb3ApO1xuXG4gICAgLy8gQ2FwIHJlbmRlci91cGRhdGUgcmF0ZSB0byB+NjBmcHMgb24gMTIwSHovMTQ0SHovMjQwSHogZGlzcGxheXMgd2hpbGUgbmV2ZXIgc2tpcHBpbmcgNjBIeiAoMTZtcykgZnJhbWVzXG4gICAgaWYgKHRoaXMubGFzdFJlbmRlclRpbWVNcyA+IDAgJiYgdGltZSAtIHRoaXMubGFzdFJlbmRlclRpbWVNcyA8IDE0LjUpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5sYXN0UmVuZGVyVGltZU1zID0gdGltZTtcblxuICAgIHRoaXMudGltZXIudXBkYXRlKHRpbWUpO1xuICAgIGNvbnN0IHJhd0R0ID0gdGhpcy50aW1lci5nZXREZWx0YSgpO1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4wNSwgTWF0aC5tYXgoMC4wMDEsIHJhd0R0KSk7XG5cbiAgICBpZiAoIWRvY3VtZW50LmhpZGRlbikge1xuICAgICAgLy8gQXV0by1zd2l0Y2ggdG8gbGlnaHQgbW9kZSBpZiBkZXZpY2Ugc3VzdGFpbnMgPCAyNCBGUFMgb3Igc3VmZmVycyBsb25nIG1haW4tdGhyZWFkIHN0YWxsc1xuICAgICAgaWYgKCF0aGlzLmF1dG9MaWdodFRyaWdnZXJlZCAmJiB0aGlzLmFsbGV5LmdldFF1YWxpdHlNb2RlKCkgPT09ICdzdGFuZGFyZCcgJiYgcmF3RHQgPiAwLjAwMSkge1xuICAgICAgICBjb25zdCBjbGFtcGVkU2FtcGxlID0gTWF0aC5taW4ocmF3RHQsIDAuMjUpO1xuICAgICAgICB0aGlzLnNsb3dGcmFtZUVsYXBzZWQgKz0gY2xhbXBlZFNhbXBsZTtcbiAgICAgICAgaWYgKHJhd0R0ID4gMC4wNDIpIHtcbiAgICAgICAgICB0aGlzLnNsb3dGcmFtZUFjY3VtICs9IGNsYW1wZWRTYW1wbGU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuc2xvd0ZyYW1lRWxhcHNlZCA+PSAxLjQpIHtcbiAgICAgICAgICBpZiAodGhpcy5zbG93RnJhbWVBY2N1bSAvIHRoaXMuc2xvd0ZyYW1lRWxhcHNlZCA+IDAuNTUpIHtcbiAgICAgICAgICAgIHRoaXMuYXV0b0xpZ2h0VHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuYWxsZXkuc2V0UXVhbGl0eU1vZGUoJ2xpZ2h0Jyk7XG4gICAgICAgICAgICB0aGlzLmNlbGVicmF0aW9uRnguc2V0TGlnaHRNb2RlKHRydWUpO1xuICAgICAgICAgICAgdGhpcy51aS5zZXRRdWFsaXR5TW9kZSgnbGlnaHQnKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5zbG93RnJhbWVFbGFwc2VkID0gMDtcbiAgICAgICAgICB0aGlzLnNsb3dGcmFtZUFjY3VtID0gMDtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgIHRoaXMuYWxsZXkucmVuZGVyKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBleHBvc2VXaW5kb3dIYW5kbGUoKTogdm9pZCB7XG4gICAgY29uc3Qgc2VsZiA9IHRoaXM7XG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBnZXQgc3RhdGUoKSB7XG4gICAgICAgIGNvbnN0IHBsYXllclByb2ZpbGUgPSBDSEFSQUNURVJTW3NlbGYuc2F2ZURhdGEuYm93bGVySWRdO1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIHNjcmVlbjogc2VsZi5zY3JlZW4sXG4gICAgICAgICAgcGhhc2U6IHNlbGYucGhhc2UsXG4gICAgICAgICAgc2NvcmU6IHNlbGYucGxheWVyQ2FyZC5nZXRUb3RhbFNjb3JlKCksXG4gICAgICAgICAgY3B1U2NvcmU6IHNlbGYuY3B1Q2FyZC5nZXRUb3RhbFNjb3JlKCksXG4gICAgICAgICAgZnJhbWU6IE1hdGgubWluKDEwLCBzZWxmLnBsYXllckNhcmQuZ2V0RnJhbWVJbmRleCgpICsgMSksXG4gICAgICAgICAgcm9sbEluRnJhbWU6IHNlbGYucGxheWVyQ2FyZC5nZXRSb2xsSW5kZXhJbkZyYW1lKCkgKyAxLFxuICAgICAgICAgIGFjdGl2ZVR1cm46IHNlbGYuYWN0aXZlVHVybixcbiAgICAgICAgICBsaXZlczogMTAgLSBzZWxmLnBsYXllckNhcmQuZ2V0RnJhbWVJbmRleCgpLFxuICAgICAgICAgIHBsYXllcjoge1xuICAgICAgICAgICAgYWltWDogc2VsZi5haW1YLFxuICAgICAgICAgICAgYWltQW5nbGVEZWc6IHNlbGYuYWltQW5nbGVEZWcsXG4gICAgICAgICAgICBwb3dlcjogc2VsZi5wb3dlclZhbHVlLFxuICAgICAgICAgICAgcmVsZWFzZUFjY3VyYWN5OiAxIC0gTWF0aC5hYnMoc2VsZi5sb2NrZWRSZWxlYXNlT2Zmc2V0KSxcbiAgICAgICAgICAgIGhvb2tNb2RlOiBzZWxmLmhvb2tNb2RlLFxuICAgICAgICAgICAgYm93bGVySWQ6IHNlbGYuc2F2ZURhdGEuYm93bGVySWQsXG4gICAgICAgICAgICBiYWxsSWQ6IHBsYXllclByb2ZpbGUuYmFsbElkLFxuICAgICAgICAgIH0sXG4gICAgICAgICAgY3B1Qm93bGVySWQ6IHNlbGYuY3B1Qm93bGVySWQsXG4gICAgICAgICAgZGlmZmljdWx0eTogc2VsZi5zYXZlRGF0YS5kaWZmaWN1bHR5LFxuICAgICAgICAgIHBpbnNTdGFuZGluZzogc2VsZi5waHlzaWNzLmNvdW50U3RhbmRpbmdQaW5zKCksXG4gICAgICAgICAgc2xvd01vQWN0aXZlOiBzZWxmLnNsb3dNb0FjdGl2ZSxcbiAgICAgICAgICBjdXRJbkFjdGl2ZTogc2VsZi51aS5pc0N1dEluQWN0aXZlKCksXG4gICAgICAgICAgYmFsbEluR3V0dGVyOiBzZWxmLnBoeXNpY3MuaXNCYWxsSW5HdXR0ZXIoKSxcbiAgICAgICAgICBsYXN0Um9sbE91dGNvbWU6IHNlbGYubGFzdFJvbGxPdXRjb21lLFxuICAgICAgICB9O1xuICAgICAgfSxcbiAgICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICBzZWxmLnN0ZXBTaW11bGF0aW9uKDEgLyA2MCk7XG4gICAgICAgIH1cbiAgICAgICAgc2VsZi5hbGxleS5yZW5kZXIoKTtcbiAgICAgIH0sXG4gICAgICBwYXVzZSgpIHtcbiAgICAgICAgc2VsZi5wYXVzZWQgPSB0cnVlO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZSgpIHtcbiAgICAgICAgc2VsZi5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIH0sXG4gICAgICBzdGFydE1hdGNoKCkge1xuICAgICAgICBzZWxmLnN0YXJ0TWF0Y2goKTtcbiAgICAgIH0sXG4gICAgICByZXR1cm5Ub1RpdGxlKCkge1xuICAgICAgICBzZWxmLnJldHVyblRvVGl0bGUoKTtcbiAgICAgIH0sXG4gICAgICBzZWxlY3RDaGFyYWN0ZXIoaWQ6IEJvd2xlcklkKSB7XG4gICAgICAgIHNlbGYuc2VsZWN0Q2hhcmFjdGVyKGlkKTtcbiAgICAgIH0sXG4gICAgICBzZXREaWZmaWN1bHR5KGxldmVsOiBEaWZmaWN1bHR5TGV2ZWwpIHtcbiAgICAgICAgc2VsZi5zZXREaWZmaWN1bHR5KGxldmVsKTtcbiAgICAgIH0sXG4gICAgICB0cmlnZ2VyUXVpY2tUaHJvdyhwb3dlciA9IDAuODgsIGFjY3VyYWN5T2Zmc2V0ID0gMC4wKSB7XG4gICAgICAgIGlmIChzZWxmLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSBzZWxmLnN0YXJ0TWF0Y2goKTtcbiAgICAgICAgc2VsZi5wb3dlclZhbHVlID0gcG93ZXI7XG4gICAgICAgIHNlbGYubG9ja2VkUmVsZWFzZU9mZnNldCA9IGFjY3VyYWN5T2Zmc2V0O1xuICAgICAgICBzZWxmLmxhdW5jaEFjdGl2ZVRocm93KFxuICAgICAgICAgIHNlbGYuYWltWCxcbiAgICAgICAgICBUSFJFRS5NYXRoVXRpbHMuZGVnVG9SYWQoc2VsZi5haW1BbmdsZURlZyksXG4gICAgICAgICAgcG93ZXIsXG4gICAgICAgICAgYWNjdXJhY3lPZmZzZXQsXG4gICAgICAgICAgc2VsZi5ob29rTW9kZVxuICAgICAgICApO1xuICAgICAgfSxcbiAgICAgIHRyaWdnZXJUZXN0Q2VsZWJyYXRpb24oa2luZDogJ3N0cmlrZScgfCAnc3BhcmUnID0gJ3N0cmlrZScsIHN0cmVhayA9IDEsIGlzUGxheWVyID0gdHJ1ZSkge1xuICAgICAgICBpZiAoc2VsZi5zY3JlZW4gIT09ICdwbGF5aW5nJykgc2VsZi5zdGFydE1hdGNoKCk7XG4gICAgICAgIHNlbGYuYXVkaW8udW5sb2NrKCk7XG4gICAgICAgIHNlbGYudHJpZ2dlckNlbGVicmF0aW9uKGtpbmQsIHN0cmVhaywgaXNQbGF5ZXIpO1xuICAgICAgfSxcbiAgICB9O1xuICB9XG59XG5cbmNvbnN0IGdhbWUgPSBuZXcgU3RyaWtlRHVlbEdhbWUoKTtcbmdhbWUuYm9vdCgpLmNhdGNoKChlcnIpID0+IHtcbiAgY29uc29sZS5lcnJvcignRmFpbGVkIHRvIGJvb3QgU3RyaWtlIER1ZWwgM0Q6JywgZXJyKTtcbn0pO1xuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB7IEdMVEZMb2FkZXIgfSBmcm9tICd0aHJlZS9hZGRvbnMvbG9hZGVycy9HTFRGTG9hZGVyLmpzJztcbmltcG9ydCB7IEJvd2xlclNwcml0ZTNEIH0gZnJvbSAnLi9ib3dsZXJTcHJpdGVzJztcbmltcG9ydCB7XG4gIEJBTExfUkFESVVTLFxuICBHVVRURVJfV0lEVEgsXG4gIEhFQURQSU5fWixcbiAgTEFORV9IQUxGX1dJRFRILFxuICBMQU5FX1dJRFRILFxuICBQSU5fREVDS19FTkRfWixcbiAgdHlwZSBQaW5Qb3NlLFxufSBmcm9tICcuL3BoeXNpY3MnO1xuaW1wb3J0IHsgQkFMTF9TVFlMRVMsIHR5cGUgQmFsbFN0eWxlSWQsIHR5cGUgQm93bGVySWQsIHR5cGUgUXVhbGl0eU1vZGUgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IHR5cGUgQ2FtZXJhTW9kZSA9ICd0aXRsZScgfCAnYWltaW5nJyB8ICdyb2xsaW5nJyB8ICdzbG93bW9fcG9ja2V0JyB8ICdzZXR0bGUnO1xuXG5pbnRlcmZhY2UgU3BhcmtQYXJ0aWNsZSB7XG4gIG1lc2g6IFRIUkVFLk1lc2g7XG4gIHZlbDogVEhSRUUuVmVjdG9yMztcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG4gIGFjdGl2ZTogYm9vbGVhbjtcbn1cblxuY29uc3QgU1BBUktfUE9PTF9TSVpFID0gMTY7XG5cbmV4cG9ydCBjbGFzcyBBbGxleVNjZW5lIHtcbiAgcHVibGljIHJlYWRvbmx5IHNjZW5lID0gbmV3IFRIUkVFLlNjZW5lKCk7XG4gIHB1YmxpYyByZWFkb25seSBjYW1lcmE6IFRIUkVFLlBlcnNwZWN0aXZlQ2FtZXJhO1xuICBwdWJsaWMgcmVhZG9ubHkgcmVuZGVyZXI6IFRIUkVFLldlYkdMUmVuZGVyZXI7XG4gIHB1YmxpYyByZWFkb25seSBib3dsZXJTcHJpdGU6IEJvd2xlclNwcml0ZTNEO1xuXG4gIHByaXZhdGUgdGV4dHVyZUxvYWRlciA9IG5ldyBUSFJFRS5UZXh0dXJlTG9hZGVyKCk7XG4gIHByaXZhdGUgZ2x0ZkxvYWRlciA9IG5ldyBHTFRGTG9hZGVyKCk7XG4gIHByaXZhdGUgYmFsbE1lc2ghOiBUSFJFRS5NZXNoO1xuICBwcml2YXRlIGJhbGxNYXRlcmlhbCE6IFRIUkVFLk1lc2hQaG9uZ01hdGVyaWFsO1xuICBwcml2YXRlIGJhbGxUZXh0dXJlcyA9IG5ldyBNYXA8QmFsbFN0eWxlSWQsIFRIUkVFLlRleHR1cmU+KCk7XG4gIHByaXZhdGUgcGluSW5zdGFuY2VkTWVzaGVzOiBUSFJFRS5JbnN0YW5jZWRNZXNoW10gPSBbXTtcbiAgcHJpdmF0ZSBwaW5Mb2NhbE1hdHJpY2VzOiBUSFJFRS5NYXRyaXg0W10gPSBbXTtcbiAgcHJpdmF0ZSBwaW5UbXBNYXRyaXggPSBuZXcgVEhSRUUuTWF0cml4NCgpO1xuICBwcml2YXRlIHBpbkZpbmFsTWF0cml4ID0gbmV3IFRIUkVFLk1hdHJpeDQoKTtcbiAgcHJpdmF0ZSBwaW5aZXJvTWF0cml4ID0gbmV3IFRIUkVFLk1hdHJpeDQoKS5tYWtlU2NhbGUoMCwgMCwgMCk7XG4gIHByaXZhdGUgcGluVW5pdFNjYWxlID0gbmV3IFRIUkVFLlZlY3RvcjMoMSwgMSwgMSk7XG4gIHByaXZhdGUgc3dlZXBCYXIhOiBUSFJFRS5NZXNoO1xuICBwcml2YXRlIGFpbUFycm93R3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgcHJpdmF0ZSBvdmVyaGVhZE5lb25TdHJpcCE6IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsO1xuICBwcml2YXRlIGxhbmVMZWRNYXQhOiBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbDtcbiAgcHJpdmF0ZSBuZW9uRmxhc2ggPSAwO1xuICBwcml2YXRlIGNlbGVicmF0aW9uTGlnaHRUaW1lciA9IDA7XG4gIHByaXZhdGUgY2VsZWJyYXRpb25MaWdodEtpbmQ6ICdzdHJpa2UnIHwgJ3NwYXJlJyA9ICdzdHJpa2UnO1xuICBwcml2YXRlIGRpckxpZ2h0ITogVEhSRUUuRGlyZWN0aW9uYWxMaWdodDtcbiAgcHJpdmF0ZSBoZW1pTGlnaHQhOiBUSFJFRS5IZW1pc3BoZXJlTGlnaHQ7XG4gIHByaXZhdGUgbGFuZU1hdCE6IFRIUkVFLk1lc2hQaG9uZ01hdGVyaWFsO1xuICBwcml2YXRlIGRpcnR5ID0gdHJ1ZTtcbiAgcHJpdmF0ZSBvbkRpcnR5Q2FsbGJhY2s6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHRpdGxlTGlnaHR3ZWlnaHQgPSB0cnVlO1xuXG4gIHByaXZhdGUgc3BhcmtQb29sOiBTcGFya1BhcnRpY2xlW10gPSBbXTtcbiAgcHJpdmF0ZSBhY3RpdmVTcGFya0NvdW50ID0gMDtcblxuICBwcml2YXRlIHF1YWxpdHlNb2RlOiBRdWFsaXR5TW9kZSA9ICdzdGFuZGFyZCc7XG4gIHByaXZhdGUgY2FtTW9kZTogQ2FtZXJhTW9kZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgY2FtUG9zVGFyZ2V0ID0gbmV3IFRIUkVFLlZlY3RvcjMoMCwgMS41NSwgNS4yKTtcbiAgcHJpdmF0ZSBjYW1Mb29rVGFyZ2V0ID0gbmV3IFRIUkVFLlZlY3RvcjMoMCwgMC40NSwgLTE0KTtcbiAgcHJpdmF0ZSBjYW1Mb29rQ3VycmVudCA9IG5ldyBUSFJFRS5WZWN0b3IzKDAsIDAuNDUsIC0xNCk7XG4gIHByaXZhdGUgc2hha2VJbnRlbnNpdHkgPSAwO1xuICBwcml2YXRlIHNoYWtlRGVjYXkgPSAwLjI0O1xuICBwcml2YXRlIHNoYWtlUGhhc2UgPSAwO1xuICBwcml2YXRlIHN3ZWVwQW5pbSA9IDA7IC8vIDAgPSB1cCwgMSA9IGRvd25cblxuICBjb25zdHJ1Y3Rvcihwcml2YXRlIGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQpIHtcbiAgICB0aGlzLnJlbmRlcmVyID0gbmV3IFRIUkVFLldlYkdMUmVuZGVyZXIoe1xuICAgICAgY2FudmFzLFxuICAgICAgYWxwaGE6IGZhbHNlLFxuICAgICAgYW50aWFsaWFzOiAod2luZG93LmRldmljZVBpeGVsUmF0aW8gfHwgMSkgPCAyLFxuICAgICAgc3RlbmNpbDogZmFsc2UsXG4gICAgICBwb3dlclByZWZlcmVuY2U6ICdoaWdoLXBlcmZvcm1hbmNlJyxcbiAgICB9KTtcbiAgICB0aGlzLnJlbmRlcmVyLm91dHB1dENvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICB0aGlzLnJlbmRlcmVyLnRvbmVNYXBwaW5nID0gVEhSRUUuQUNFU0ZpbG1pY1RvbmVNYXBwaW5nO1xuICAgIHRoaXMucmVuZGVyZXIudG9uZU1hcHBpbmdFeHBvc3VyZSA9IDEuMTg7XG5cbiAgICBjb25zdCBpc1NvZnQgPSB0aGlzLmlzU29mdHdhcmVXZWJHTCgpO1xuICAgIGlmIChpc1NvZnQpIHtcbiAgICAgIHRoaXMucXVhbGl0eU1vZGUgPSAnbGlnaHQnO1xuICAgIH1cblxuICAgIGNvbnN0IHNoYWRvd3NPbiA9ICFpc1NvZnQgJiYgIXRoaXMudGl0bGVMaWdodHdlaWdodDtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC5lbmFibGVkID0gc2hhZG93c09uO1xuICAgIHRoaXMucmVuZGVyZXIuc2hhZG93TWFwLnR5cGUgPSBUSFJFRS5QQ0ZTaGFkb3dNYXA7XG4gICAgLy8gT25seSByZS1yZW5kZXIgdGhlIHNoYWRvdyBtYXAgd2hlbiBiYWxsL3BpbnMgYWN0dWFsbHkgbW92ZSBvciByZXNldFxuICAgIHRoaXMucmVuZGVyZXIuc2hhZG93TWFwLmF1dG9VcGRhdGUgPSBmYWxzZTtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC5uZWVkc1VwZGF0ZSA9IHNoYWRvd3NPbjtcblxuICAgIGNvbnN0IHcgPSBjYW52YXMuY2xpZW50V2lkdGggfHwgd2luZG93LmlubmVyV2lkdGg7XG4gICAgY29uc3QgaCA9IGNhbnZhcy5jbGllbnRIZWlnaHQgfHwgd2luZG93LmlubmVySGVpZ2h0O1xuICAgIHRoaXMuY2FtZXJhID0gbmV3IFRIUkVFLlBlcnNwZWN0aXZlQ2FtZXJhKDQ2LCB3IC8gTWF0aC5tYXgoMSwgaCksIDAuMSwgNjUpO1xuICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLnNldCgwLCAxLjY1LCA1LjIpO1xuICAgIHRoaXMuY2FtZXJhLmxvb2tBdCgwLCAwLjQ1LCAtMTQuNSk7XG4gICAgdGhpcy5hcHBseVBpeGVsUmF0aW8odywgaCk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKHcsIGgsIGZhbHNlKTtcblxuICAgIHRoaXMuc2NlbmUuYmFja2dyb3VuZCA9IG5ldyBUSFJFRS5Db2xvcigweDBkMTMyNCk7XG4gICAgdGhpcy5zY2VuZS5mb2cgPSBuZXcgVEhSRUUuRm9nRXhwMigweDBkMTMyNCwgMC4wMTcpO1xuXG4gICAgdGhpcy5ib3dsZXJTcHJpdGUgPSBuZXcgQm93bGVyU3ByaXRlM0QoXG4gICAgICB0aGlzLnRleHR1cmVMb2FkZXIsXG4gICAgICAoKSA9PiB0aGlzLm1hcmtEaXJ0eSgpLFxuICAgICAgMVxuICAgICk7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5ib3dsZXJTcHJpdGUuZ3JvdXApO1xuXG4gICAgdGhpcy5zZXR1cExpZ2h0aW5nKCk7XG4gICAgdGhpcy5idWlsZEFsbGV5RW52aXJvbm1lbnQoKTtcbiAgICB0aGlzLmJ1aWxkQm93bGluZ0JhbGwoKTtcbiAgICB0aGlzLmJ1aWxkQWltSW5kaWNhdG9yKCk7XG4gICAgdGhpcy5idWlsZFNwYXJrUG9vbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBpc1NvZnR3YXJlV2ViR0woKTogYm9vbGVhbiB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGdsID0gdGhpcy5yZW5kZXJlci5nZXRDb250ZXh0KCk7XG4gICAgICBjb25zdCBkYmcgPSBnbC5nZXRFeHRlbnNpb24oJ1dFQkdMX2RlYnVnX3JlbmRlcmVyX2luZm8nKTtcbiAgICAgIGlmICghZGJnKSByZXR1cm4gZmFsc2U7XG4gICAgICBjb25zdCByZW5kZXJlclN0ciA9IFN0cmluZyhnbC5nZXRQYXJhbWV0ZXIoZGJnLlVOTUFTS0VEX1JFTkRFUkVSX1dFQkdMKSB8fCAnJyk7XG4gICAgICByZXR1cm4gL3N3aWZ0c2hhZGVyfGxsdm1waXBlfHNvZnR3YXJlfGJhc2ljIHJlbmRlci9pLnRlc3QocmVuZGVyZXJTdHIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRPbkRpcnR5Q2FsbGJhY2soY2I6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLm9uRGlydHlDYWxsYmFjayA9IGNiO1xuICB9XG5cbiAgcHVibGljIG1hcmtEaXJ0eSgpOiB2b2lkIHtcbiAgICB0aGlzLmRpcnR5ID0gdHJ1ZTtcbiAgICBpZiAodGhpcy5vbkRpcnR5Q2FsbGJhY2spIHtcbiAgICAgIHRoaXMub25EaXJ0eUNhbGxiYWNrKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGNvbnN1bWVEaXJ0eSgpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMuZGlydHkpIHJldHVybiBmYWxzZTtcbiAgICB0aGlzLmRpcnR5ID0gZmFsc2U7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIGFwcGx5UGl4ZWxSYXRpbyhfdzogbnVtYmVyLCBfaDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcmF3RHByID0gd2luZG93LmRldmljZVBpeGVsUmF0aW8gfHwgMTtcbiAgICBpZiAodGhpcy5xdWFsaXR5TW9kZSA9PT0gJ2xpZ2h0Jykge1xuICAgICAgdGhpcy5yZW5kZXJlci5zZXRQaXhlbFJhdGlvKE1hdGgubWluKHJhd0RwciwgMC44NSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICAvLyBMaWdodHdlaWdodCBiYWNrZHJvcCBvbiB0aXRsZS9nYW1lb3ZlciBzY3JlZW5zOyBjYXAgZ2FtZXBsYXkgcGl4ZWxSYXRpbyBzdHJpY3RseSBhdCAxLjVcbiAgICBjb25zdCBjYXAgPSB0aGlzLnRpdGxlTGlnaHR3ZWlnaHQgPyAxLjAgOiAxLjU7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRQaXhlbFJhdGlvKE1hdGgubWluKHJhd0RwciwgY2FwKSk7XG4gIH1cblxuICBwdWJsaWMgc2V0VGl0bGVMaWdodHdlaWdodChlbmFibGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudGl0bGVMaWdodHdlaWdodCA9PT0gZW5hYmxlZCkgcmV0dXJuO1xuICAgIHRoaXMudGl0bGVMaWdodHdlaWdodCA9IGVuYWJsZWQ7XG4gICAgY29uc3QgaXNMaWdodCA9IHRoaXMucXVhbGl0eU1vZGUgPT09ICdsaWdodCc7XG4gICAgY29uc3Qgc2hhZG93c09uID0gIWlzTGlnaHQgJiYgIWVuYWJsZWQ7XG4gICAgdGhpcy5yZW5kZXJlci5zaGFkb3dNYXAuZW5hYmxlZCA9IHNoYWRvd3NPbjtcbiAgICBpZiAodGhpcy5kaXJMaWdodCkge1xuICAgICAgdGhpcy5kaXJMaWdodC5jYXN0U2hhZG93ID0gc2hhZG93c09uO1xuICAgIH1cbiAgICBpZiAodGhpcy5oZW1pTGlnaHQpIHtcbiAgICAgIHRoaXMuaGVtaUxpZ2h0LmludGVuc2l0eSA9IHNoYWRvd3NPbiA/IDIuMTUgOiAyLjQ7XG4gICAgfVxuICAgIGlmIChzaGFkb3dzT24pIHtcbiAgICAgIHRoaXMucmVuZGVyZXIuc2hhZG93TWFwLm5lZWRzVXBkYXRlID0gdHJ1ZTtcbiAgICB9XG4gICAgY29uc3QgcGFyZW50ID0gdGhpcy5jYW52YXMucGFyZW50RWxlbWVudDtcbiAgICBjb25zdCB3ID0gcGFyZW50ID8gcGFyZW50LmNsaWVudFdpZHRoIDogd2luZG93LmlubmVyV2lkdGg7XG4gICAgY29uc3QgaCA9IHBhcmVudCA/IHBhcmVudC5jbGllbnRIZWlnaHQgOiB3aW5kb3cuaW5uZXJIZWlnaHQ7XG4gICAgdGhpcy5hcHBseVBpeGVsUmF0aW8odywgaCk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKE1hdGgubWF4KDEsIHcpLCBNYXRoLm1heCgxLCBoKSwgZmFsc2UpO1xuICAgIHRoaXMubWFya0RpcnR5KCk7XG4gIH1cblxuICBwdWJsaWMgc2V0UXVhbGl0eU1vZGUobW9kZTogUXVhbGl0eU1vZGUpOiB2b2lkIHtcbiAgICB0aGlzLnF1YWxpdHlNb2RlID0gbW9kZTtcbiAgICBjb25zdCBpc0xpZ2h0ID0gbW9kZSA9PT0gJ2xpZ2h0JztcbiAgICBjb25zdCBzaGFkb3dzT24gPSAhaXNMaWdodCAmJiAhdGhpcy50aXRsZUxpZ2h0d2VpZ2h0O1xuICAgIHRoaXMucmVuZGVyZXIuc2hhZG93TWFwLmVuYWJsZWQgPSBzaGFkb3dzT247XG4gICAgaWYgKHRoaXMuZGlyTGlnaHQpIHtcbiAgICAgIHRoaXMuZGlyTGlnaHQuY2FzdFNoYWRvdyA9IHNoYWRvd3NPbjtcbiAgICB9XG4gICAgaWYgKHRoaXMuaGVtaUxpZ2h0KSB7XG4gICAgICB0aGlzLmhlbWlMaWdodC5pbnRlbnNpdHkgPSBzaGFkb3dzT24gPyAyLjE1IDogMi40NTtcbiAgICB9XG4gICAgaWYgKHNoYWRvd3NPbikge1xuICAgICAgdGhpcy5yZW5kZXJlci5zaGFkb3dNYXAubmVlZHNVcGRhdGUgPSB0cnVlO1xuICAgIH1cbiAgICBjb25zdCBwYXJlbnQgPSB0aGlzLmNhbnZhcy5wYXJlbnRFbGVtZW50O1xuICAgIGNvbnN0IHcgPSBwYXJlbnQgPyBwYXJlbnQuY2xpZW50V2lkdGggOiB3aW5kb3cuaW5uZXJXaWR0aDtcbiAgICBjb25zdCBoID0gcGFyZW50ID8gcGFyZW50LmNsaWVudEhlaWdodCA6IHdpbmRvdy5pbm5lckhlaWdodDtcbiAgICB0aGlzLmFwcGx5UGl4ZWxSYXRpbyh3LCBoKTtcbiAgICB0aGlzLnJlbmRlcmVyLnNldFNpemUoTWF0aC5tYXgoMSwgdyksIE1hdGgubWF4KDEsIGgpLCBmYWxzZSk7XG4gICAgdGhpcy5tYXJrRGlydHkoKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRRdWFsaXR5TW9kZSgpOiBRdWFsaXR5TW9kZSB7XG4gICAgcmV0dXJuIHRoaXMucXVhbGl0eU1vZGU7XG4gIH1cblxuICBwdWJsaWMgcmVxdWVzdFNoYWRvd1VwZGF0ZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5yZW5kZXJlci5zaGFkb3dNYXAuZW5hYmxlZCkge1xuICAgICAgdGhpcy5yZW5kZXJlci5zaGFkb3dNYXAubmVlZHNVcGRhdGUgPSB0cnVlO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY29udmVydFRvTGlnaHR3ZWlnaHRNYXRlcmlhbChcbiAgICBzcmM6IFRIUkVFLk1hdGVyaWFsLFxuICAgIGVtaXNzaXZlTGlmdEhleD86IG51bWJlcixcbiAgICBlbWlzc2l2ZUxpZnRJbnRlbnNpdHkgPSAwXG4gICk6IFRIUkVFLk1hdGVyaWFsIHtcbiAgICBjb25zdCBzdGQgPSBzcmMgYXMgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gICAgY29uc3QgY29sb3IgPSBzdGQuY29sb3IgPyBzdGQuY29sb3IuY2xvbmUoKSA6IG5ldyBUSFJFRS5Db2xvcigweGZmZmZmZik7XG4gICAgY29uc3QgaGFzRW1pc3NpdmUgPVxuICAgICAgKHN0ZC5lbWlzc2l2ZSAmJiAoc3RkLmVtaXNzaXZlLnIgPiAwLjAxIHx8IHN0ZC5lbWlzc2l2ZS5nID4gMC4wMSB8fCBzdGQuZW1pc3NpdmUuYiA+IDAuMDEpKSB8fFxuICAgICAgZW1pc3NpdmVMaWZ0SGV4ICE9PSB1bmRlZmluZWQ7XG4gICAgY29uc3QgZW1pc3NpdmUgPSBoYXNFbWlzc2l2ZVxuICAgICAgPyBzdGQuZW1pc3NpdmUgJiYgKHN0ZC5lbWlzc2l2ZS5yID4gMC4wMSB8fCBzdGQuZW1pc3NpdmUuZyA+IDAuMDEgfHwgc3RkLmVtaXNzaXZlLmIgPiAwLjAxKVxuICAgICAgICA/IHN0ZC5lbWlzc2l2ZS5jbG9uZSgpXG4gICAgICAgIDogbmV3IFRIUkVFLkNvbG9yKGVtaXNzaXZlTGlmdEhleCA/PyAweDAwMDAwMClcbiAgICAgIDogbmV3IFRIUkVFLkNvbG9yKDB4MDAwMDAwKTtcbiAgICBjb25zdCBlbWlzc2l2ZUludGVuc2l0eSA9XG4gICAgICBzdGQuZW1pc3NpdmUgJiYgKHN0ZC5lbWlzc2l2ZS5yID4gMC4wMSB8fCBzdGQuZW1pc3NpdmUuZyA+IDAuMDEgfHwgc3RkLmVtaXNzaXZlLmIgPiAwLjAxKVxuICAgICAgICA/IHN0ZC5lbWlzc2l2ZUludGVuc2l0eSA/PyAxLjBcbiAgICAgICAgOiBlbWlzc2l2ZUxpZnRJbnRlbnNpdHk7XG5cbiAgICBjb25zdCByb3VnaG5lc3MgPSB0eXBlb2Ygc3RkLnJvdWdobmVzcyA9PT0gJ251bWJlcicgPyBzdGQucm91Z2huZXNzIDogMC41O1xuICAgIGNvbnN0IHNoaW5pbmVzcyA9IE1hdGgubWF4KDEyLCBNYXRoLnJvdW5kKCgxIC0gcm91Z2huZXNzKSAqIDkwKSk7XG4gICAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hQaG9uZ01hdGVyaWFsKHtcbiAgICAgIGNvbG9yLFxuICAgICAgbWFwOiBzdGQubWFwID8/IG51bGwsXG4gICAgICBlbWlzc2l2ZSxcbiAgICAgIGVtaXNzaXZlSW50ZW5zaXR5LFxuICAgICAgc3BlY3VsYXI6IG5ldyBUSFJFRS5Db2xvcihyb3VnaG5lc3MgPCAwLjM1ID8gMHg1NTU1NTUgOiAweDIyMjIyMiksXG4gICAgICBzaGluaW5lc3MsXG4gICAgICBzaWRlOiBUSFJFRS5Gcm9udFNpZGUsXG4gICAgfSk7XG4gICAgcmV0dXJuIG1hdDtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBsb2FkTW9kZWxzKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIC8vIExvYWQgQm93bGluZyBQaW4gR0xCIGFuZCBjb252ZXJ0IGludG8gR1BVLWluc3RhbmNlZCBtZXNoZXMgKDIgZHJhdyBjYWxscyB0b3RhbCBmb3IgYWxsIDEwIHBpbnMsIHplcm8gUEJSISlcbiAgICBjb25zdCBwaW5HbHRmID0gYXdhaXQgdGhpcy5nbHRmTG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9ib3dsaW5nX3Bpbi5nbGInKTtcbiAgICBjb25zdCBwaW5Qcm90byA9IHBpbkdsdGYuc2NlbmU7XG4gICAgcGluUHJvdG8udXBkYXRlTWF0cml4V29ybGQodHJ1ZSk7XG5cbiAgICAvLyBOb3JtYWxpemUgcGluIGdyb3VuZCB0byB5ID0gMFxuICAgIGNvbnN0IGJveCA9IG5ldyBUSFJFRS5Cb3gzKCkuc2V0RnJvbU9iamVjdChwaW5Qcm90byk7XG4gICAgY29uc3QgZ3JvdW5kT2Zmc2V0WSA9IC1ib3gubWluLnk7XG4gICAgY29uc3Qgcm9vdE9mZnNldE1hdHJpeCA9IG5ldyBUSFJFRS5NYXRyaXg0KCkubWFrZVRyYW5zbGF0aW9uKDAsIGdyb3VuZE9mZnNldFksIDApO1xuXG4gICAgdGhpcy5waW5JbnN0YW5jZWRNZXNoZXMgPSBbXTtcbiAgICB0aGlzLnBpbkxvY2FsTWF0cmljZXMgPSBbXTtcbiAgICBwaW5Qcm90by50cmF2ZXJzZSgob2JqKSA9PiB7XG4gICAgICBpZiAoKG9iaiBhcyBUSFJFRS5NZXNoKS5pc01lc2gpIHtcbiAgICAgICAgY29uc3QgbSA9IG9iaiBhcyBUSFJFRS5NZXNoO1xuICAgICAgICBjb25zdCBzcmNNYXQgPSBBcnJheS5pc0FycmF5KG0ubWF0ZXJpYWwpID8gbS5tYXRlcmlhbFswXSA6IG0ubWF0ZXJpYWw7XG4gICAgICAgIGNvbnN0IGxpZ2h0TWF0ID0gdGhpcy5jb252ZXJ0VG9MaWdodHdlaWdodE1hdGVyaWFsKHNyY01hdCwgMHgxZjIyMmEsIDAuNTUpO1xuICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShtLm1hdGVyaWFsKSkge1xuICAgICAgICAgIGZvciAoY29uc3Qgb2xkTWF0IG9mIG0ubWF0ZXJpYWwpIG9sZE1hdC5kaXNwb3NlKCk7XG4gICAgICAgIH0gZWxzZSBpZiAobS5tYXRlcmlhbCkge1xuICAgICAgICAgIG0ubWF0ZXJpYWwuZGlzcG9zZSgpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGluc3QgPSBuZXcgVEhSRUUuSW5zdGFuY2VkTWVzaChtLmdlb21ldHJ5LCBsaWdodE1hdCwgMTApO1xuICAgICAgICBpbnN0LmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgICAgICBpbnN0LnJlY2VpdmVTaGFkb3cgPSBmYWxzZTtcbiAgICAgICAgaW5zdC5mcnVzdHVtQ3VsbGVkID0gZmFsc2U7XG4gICAgICAgIGNvbnN0IGxvY2FsTWF0ID0gcm9vdE9mZnNldE1hdHJpeC5jbG9uZSgpLm11bHRpcGx5KG0ubWF0cml4V29ybGQpO1xuICAgICAgICB0aGlzLnBpbkluc3RhbmNlZE1lc2hlcy5wdXNoKGluc3QpO1xuICAgICAgICB0aGlzLnBpbkxvY2FsTWF0cmljZXMucHVzaChsb2NhbE1hdCk7XG4gICAgICAgIHRoaXMuc2NlbmUuYWRkKGluc3QpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gTG9hZCBCYWxsIFJldHVybiBHTEIgb24gYm90aCBzaWRlcyBvZiB0aGUgbWFpbiBsYW5lIGFwcHJvYWNoIChjb252ZXJ0ZWQgdG8gbGlnaHR3ZWlnaHQgUGhvbmcsIHplcm8gUEJSKVxuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXRHbHRmID0gYXdhaXQgdGhpcy5nbHRmTG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9iYWxsX3JldHVybi5nbGInKTtcbiAgICAgIGNvbnN0IHJldE1vZGVsID0gcmV0R2x0Zi5zY2VuZTtcbiAgICAgIHJldE1vZGVsLnRyYXZlcnNlKChvYmopID0+IHtcbiAgICAgICAgaWYgKChvYmogYXMgVEhSRUUuTWVzaCkuaXNNZXNoKSB7XG4gICAgICAgICAgY29uc3QgbSA9IG9iaiBhcyBUSFJFRS5NZXNoO1xuICAgICAgICAgIG0uY2FzdFNoYWRvdyA9IGZhbHNlO1xuICAgICAgICAgIG0ucmVjZWl2ZVNoYWRvdyA9IGZhbHNlO1xuICAgICAgICAgIGlmIChBcnJheS5pc0FycmF5KG0ubWF0ZXJpYWwpKSB7XG4gICAgICAgICAgICBjb25zdCBuZXh0TWF0cyA9IG0ubWF0ZXJpYWwubWFwKChtYXQpID0+IHRoaXMuY29udmVydFRvTGlnaHR3ZWlnaHRNYXRlcmlhbChtYXQpKTtcbiAgICAgICAgICAgIGZvciAoY29uc3Qgb2xkTWF0IG9mIG0ubWF0ZXJpYWwpIG9sZE1hdC5kaXNwb3NlKCk7XG4gICAgICAgICAgICBtLm1hdGVyaWFsID0gbmV4dE1hdHM7XG4gICAgICAgICAgfSBlbHNlIGlmIChtLm1hdGVyaWFsKSB7XG4gICAgICAgICAgICBjb25zdCBvbGRNYXQgPSBtLm1hdGVyaWFsO1xuICAgICAgICAgICAgbS5tYXRlcmlhbCA9IHRoaXMuY29udmVydFRvTGlnaHR3ZWlnaHRNYXRlcmlhbChvbGRNYXQpO1xuICAgICAgICAgICAgb2xkTWF0LmRpc3Bvc2UoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgY29uc3QgckJveCA9IG5ldyBUSFJFRS5Cb3gzKCkuc2V0RnJvbU9iamVjdChyZXRNb2RlbCk7XG4gICAgICByZXRNb2RlbC5wb3NpdGlvbi55IC09IHJCb3gubWluLnk7XG5cbiAgICAgIGNvbnN0IHJpZ2h0UmV0dXJuID0gcmV0TW9kZWwuY2xvbmUodHJ1ZSk7XG4gICAgICByZXRNb2RlbC5wb3NpdGlvbi5zZXQoLUxBTkVfSEFMRl9XSURUSCAtIEdVVFRFUl9XSURUSCAtIDAuMzQsIHJldE1vZGVsLnBvc2l0aW9uLnksIDEuOCk7XG4gICAgICByZXRNb2RlbC5tYXRyaXhBdXRvVXBkYXRlID0gZmFsc2U7XG4gICAgICByZXRNb2RlbC51cGRhdGVNYXRyaXgoKTtcbiAgICAgIHRoaXMuc2NlbmUuYWRkKHJldE1vZGVsKTtcblxuICAgICAgcmlnaHRSZXR1cm4ucG9zaXRpb24uc2V0KExBTkVfSEFMRl9XSURUSCArIEdVVFRFUl9XSURUSCArIDAuMzQsIHJpZ2h0UmV0dXJuLnBvc2l0aW9uLnksIDEuOCk7XG4gICAgICByaWdodFJldHVybi5tYXRyaXhBdXRvVXBkYXRlID0gZmFsc2U7XG4gICAgICByaWdodFJldHVybi51cGRhdGVNYXRyaXgoKTtcbiAgICAgIHRoaXMuc2NlbmUuYWRkKHJpZ2h0UmV0dXJuKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIE5vbi1jcml0aWNhbCBkZWNvcmF0aXZlIHByb3BcbiAgICB9XG5cbiAgICB0aGlzLnJlcXVlc3RTaGFkb3dVcGRhdGUoKTtcbiAgICB0aGlzLm1hcmtEaXJ0eSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwcmVjb21waWxlU2hhZGVycygpOiB2b2lkIHtcbiAgICBjb25zdCBwcmV2QmFsbFZpcyA9IHRoaXMuYmFsbE1lc2gudmlzaWJsZTtcbiAgICBjb25zdCBwcmV2QWltVmlzID0gdGhpcy5haW1BcnJvd0dyb3VwLnZpc2libGU7XG4gICAgY29uc3Qgc3BhcmswID0gdGhpcy5zcGFya1Bvb2xbMF07XG4gICAgY29uc3QgcHJldlNwYXJrVmlzID0gc3BhcmswID8gc3BhcmswLm1lc2gudmlzaWJsZSA6IGZhbHNlO1xuXG4gICAgdGhpcy5iYWxsTWVzaC52aXNpYmxlID0gdHJ1ZTtcbiAgICB0aGlzLmFpbUFycm93R3JvdXAudmlzaWJsZSA9IHRydWU7XG4gICAgaWYgKHNwYXJrMCkgc3BhcmswLm1lc2gudmlzaWJsZSA9IHRydWU7XG5cbiAgICB0cnkge1xuICAgICAgdGhpcy5yZW5kZXJlci5jb21waWxlKHRoaXMuc2NlbmUsIHRoaXMuY2FtZXJhKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIE5vbi1jcml0aWNhbFxuICAgIH1cblxuICAgIHRoaXMuYmFsbE1lc2gudmlzaWJsZSA9IHByZXZCYWxsVmlzO1xuICAgIHRoaXMuYWltQXJyb3dHcm91cC52aXNpYmxlID0gcHJldkFpbVZpcztcbiAgICBpZiAoc3BhcmswKSBzcGFyazAubWVzaC52aXNpYmxlID0gcHJldlNwYXJrVmlzO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cExpZ2h0aW5nKCk6IHZvaWQge1xuICAgIGNvbnN0IGlzTGlnaHQgPSB0aGlzLnF1YWxpdHlNb2RlID09PSAnbGlnaHQnO1xuICAgIGNvbnN0IHNoYWRvd3NPbiA9ICFpc0xpZ2h0ICYmICF0aGlzLnRpdGxlTGlnaHR3ZWlnaHQ7XG4gICAgLy8gV2FybSBvdmVyaGVhZCBib3dsaW5nIGFsbGV5IGZpbGwgKyBjb29sIG5lb24gYW1iaWVudCBib3VuY2UgKHplcm8gUG9pbnRMaWdodCBwZXItcGl4ZWwgbG9vcClcbiAgICBjb25zdCBoZW1pID0gbmV3IFRIUkVFLkhlbWlzcGhlcmVMaWdodCgweGZlZjNkYywgMHgyMjMzNTgsIHNoYWRvd3NPbiA/IDIuMTUgOiAyLjQpO1xuICAgIHRoaXMuaGVtaUxpZ2h0ID0gaGVtaTtcbiAgICB0aGlzLnNjZW5lLmFkZChoZW1pKTtcblxuICAgIC8vIFByaW1hcnkgc2hhZG93LWNhc3RpbmcgZGlyZWN0aW9uYWwgbGlnaHQgd2l0aCBsb3ctY29zdCAyNTZ4MjU2IHNoYWRvdyBtYXAgJiB0aWdodCBsYW5lIGZydXN0dW1cbiAgICBjb25zdCBkaXIgPSBuZXcgVEhSRUUuRGlyZWN0aW9uYWxMaWdodCgweGZmZjRlMCwgMi44NSk7XG4gICAgZGlyLnBvc2l0aW9uLnNldCg0LjUsIDExLjUsIDUuNSk7XG4gICAgZGlyLmNhc3RTaGFkb3cgPSBzaGFkb3dzT247XG4gICAgZGlyLnNoYWRvdy5tYXBTaXplLnNldCgyNTYsIDI1Nik7XG4gICAgZGlyLnNoYWRvdy5jYW1lcmEubmVhciA9IDI7XG4gICAgZGlyLnNoYWRvdy5jYW1lcmEuZmFyID0gMzQ7XG4gICAgZGlyLnNoYWRvdy5jYW1lcmEubGVmdCA9IC0yLjI7XG4gICAgZGlyLnNoYWRvdy5jYW1lcmEucmlnaHQgPSAyLjI7XG4gICAgZGlyLnNoYWRvdy5jYW1lcmEudG9wID0gNi41O1xuICAgIGRpci5zaGFkb3cuY2FtZXJhLmJvdHRvbSA9IC0yMC41O1xuICAgIGRpci5zaGFkb3cuYmlhcyA9IC0wLjAwMTI7XG4gICAgdGhpcy5kaXJMaWdodCA9IGRpcjtcbiAgICB0aGlzLnNjZW5lLmFkZChkaXIpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVXYWxsR2xvd1RleHR1cmUoaGV4Q29sb3I6IHN0cmluZyk6IFRIUkVFLkNhbnZhc1RleHR1cmUge1xuICAgIGNvbnN0IHNpemUgPSA2NDtcbiAgICBjb25zdCBjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG4gICAgYy53aWR0aCA9IHNpemU7XG4gICAgYy5oZWlnaHQgPSBzaXplO1xuICAgIGNvbnN0IGN0eCA9IGMuZ2V0Q29udGV4dCgnMmQnKSE7XG4gICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudChzaXplIC8gMiwgc2l6ZSAvIDIsIDIsIHNpemUgLyAyLCBzaXplIC8gMiwgc2l6ZSAvIDIpO1xuICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsIGhleENvbG9yKTtcbiAgICBncmFkLmFkZENvbG9yU3RvcCgwLjM1LCBoZXhDb2xvciArICc4OCcpO1xuICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsIGhleENvbG9yICsgJzAwJyk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIHNpemUsIHNpemUpO1xuICAgIGNvbnN0IHRleCA9IG5ldyBUSFJFRS5DYW52YXNUZXh0dXJlKGMpO1xuICAgIHRleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gICAgdGV4LmdlbmVyYXRlTWlwbWFwcyA9IGZhbHNlO1xuICAgIHRleC5taW5GaWx0ZXIgPSBUSFJFRS5MaW5lYXJGaWx0ZXI7XG4gICAgcmV0dXJuIHRleDtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRBbGxleUVudmlyb25tZW50KCk6IHZvaWQge1xuICAgIGNvbnN0IG9uVGV4ID0gKCkgPT4gdGhpcy5tYXJrRGlydHkoKTtcbiAgICAvLyBMb2FkIHNlYW1sZXNzIGxhbmUgd29vZCB0ZXh0dXJlICg1MTJ4NTEyLCBmYXN0IG1pcG1hcHBlZCBzYW1wbGluZylcbiAgICBjb25zdCB3b29kQ29sb3IgPSB0aGlzLnRleHR1cmVMb2FkZXIubG9hZCgnYXNzZXRzL3RleHR1cmVzL2xhbmVfd29vZC5wbmcnLCBvblRleCk7XG4gICAgd29vZENvbG9yLmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICB3b29kQ29sb3Iud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICB3b29kQ29sb3Iud3JhcFQgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICB3b29kQ29sb3IucmVwZWF0LnNldCgxLCAxNCk7XG4gICAgd29vZENvbG9yLmFuaXNvdHJvcHkgPSBNYXRoLm1pbig0LCB0aGlzLnJlbmRlcmVyLmNhcGFiaWxpdGllcy5nZXRNYXhBbmlzb3Ryb3B5KCkpO1xuXG4gICAgLy8gR2xvc3N5IFBob25nIHNoYWRlciBmb3IgY2VudGVyIGxhbmUgKHBvbGlzaGVkIHdvb2Qgc2hlZW4gYXQgfjEvMyB0aGUgZnJhZ21lbnQgY29zdCBvZiBQQlIgbm9ybWFsL3JvdWdobmVzcylcbiAgICBjb25zdCBsYW5lTWF0ID0gbmV3IFRIUkVFLk1lc2hQaG9uZ01hdGVyaWFsKHtcbiAgICAgIG1hcDogd29vZENvbG9yLFxuICAgICAgc3BlY3VsYXI6IG5ldyBUSFJFRS5Db2xvcigweDNhMzUyYyksXG4gICAgICBzaGluaW5lc3M6IDY4LFxuICAgIH0pO1xuICAgIHRoaXMubGFuZU1hdCA9IGxhbmVNYXQ7XG4gICAgLy8gVWx0cmEtY2hlYXAgTGFtYmVydCBtYXRlcmlhbCBmb3IgZGVjb3JhdGl2ZSBzaWRlIGxhbmVzXG4gICAgY29uc3Qgc2lkZUxhbmVNYXQgPSBuZXcgVEhSRUUuTWVzaExhbWJlcnRNYXRlcmlhbCh7XG4gICAgICBtYXA6IHdvb2RDb2xvcixcbiAgICB9KTtcblxuICAgIGNvbnN0IGxhbmVTcGFjaW5nID0gTEFORV9XSURUSCArIEdVVFRFUl9XSURUSCAqIDIgKyAwLjU2O1xuICAgIGNvbnN0IGxhbmVMZW4gPSAyNC40O1xuICAgIGNvbnN0IGxhbmVDZW50ZXJaID0gKDQuNiArIFBJTl9ERUNLX0VORF9aKSAvIDI7XG5cbiAgICAvLyBTaGFyZWQgZ2VvbWV0cmllcyAmIG1hdGVyaWFscyBhY3Jvc3MgYWxsIDMgbGFuZXNcbiAgICBjb25zdCBkZWNrR2VvbSA9IG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShMQU5FX1dJRFRILCAwLjEyLCBsYW5lTGVuKTtcbiAgICBjb25zdCBmb3VsR2VvbSA9IG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KExBTkVfV0lEVEggKyAwLjAyLCAwLjA1NSk7XG4gICAgY29uc3QgZm91bE1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGQ2MjgyOCB9KTtcbiAgICBjb25zdCBndXR0ZXJHZW9tID0gbmV3IFRIUkVFLkJveEdlb21ldHJ5KEdVVFRFUl9XSURUSCwgMC4wNiwgMjAuMyk7XG4gICAgY29uc3QgZ3V0dGVyTWF0ID0gbmV3IFRIUkVFLk1lc2hMYW1iZXJ0TWF0ZXJpYWwoeyBjb2xvcjogMHgxYTFmMmMgfSk7XG4gICAgY29uc3QgbWFza0dlb20gPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkoTEFORV9XSURUSCArIEdVVFRFUl9XSURUSCAqIDIgKyAwLjE0LCAxLjU1LCAwLjM1KTtcbiAgICBjb25zdCBtYXNrTWF0ID0gbmV3IFRIUkVFLk1lc2hMYW1iZXJ0TWF0ZXJpYWwoeyBjb2xvcjogMHgxMjE5MmIgfSk7XG4gICAgY29uc3Qgc3RyaXBHZW9tID0gbmV3IFRIUkVFLkJveEdlb21ldHJ5KExBTkVfV0lEVEggKyAwLjEsIDAuMDcsIDAuMDgpO1xuICAgIGNvbnN0IHNpZGVTdHJpcE1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGZmNmIzNSB9KTtcblxuICAgIC8vIEluc3RhbmNlZE1lc2ggZm9yIGFsbCAyMSByYW5nZWZpbmRlciBhcnJvd3MgKDMgbGFuZXMgeCA3IGFycm93cyAtPiAxIGRyYXcgY2FsbCEpXG4gICAgY29uc3QgYXJyb3dHZW9tID0gbmV3IFRIUkVFLkNvbmVHZW9tZXRyeSgwLjAyMiwgMC4xOCwgMyk7XG4gICAgY29uc3QgYXJyb3dNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHgzYjIzMTQgfSk7XG4gICAgY29uc3QgYXJyb3dJbnN0YW5jZWQgPSBuZXcgVEhSRUUuSW5zdGFuY2VkTWVzaChhcnJvd0dlb20sIGFycm93TWF0LCAyMSk7XG4gICAgY29uc3QgZHVtbXkgPSBuZXcgVEhSRUUuT2JqZWN0M0QoKTtcbiAgICBsZXQgYXJyb3dJZHggPSAwO1xuXG4gICAgZm9yIChjb25zdCBsYW5lSWR4IG9mIFstMSwgMCwgMV0pIHtcbiAgICAgIGNvbnN0IGx4ID0gbGFuZUlkeCAqIGxhbmVTcGFjaW5nO1xuXG4gICAgICBjb25zdCBkZWNrID0gbmV3IFRIUkVFLk1lc2goZGVja0dlb20sIGxhbmVJZHggPT09IDAgPyBsYW5lTWF0IDogc2lkZUxhbmVNYXQpO1xuICAgICAgZGVjay5wb3NpdGlvbi5zZXQobHgsIC0wLjA2LCBsYW5lQ2VudGVyWik7XG4gICAgICAvLyBPbmx5IG1haW4gbGFuZSBuZWVkcyByZWFsLXRpbWUgc2hhZG93IHJlY2VwdGlvblxuICAgICAgZGVjay5yZWNlaXZlU2hhZG93ID0gbGFuZUlkeCA9PT0gMDtcbiAgICAgIGRlY2subWF0cml4QXV0b1VwZGF0ZSA9IGZhbHNlO1xuICAgICAgZGVjay51cGRhdGVNYXRyaXgoKTtcbiAgICAgIHRoaXMuc2NlbmUuYWRkKGRlY2spO1xuXG4gICAgICBjb25zdCBmb3VsTGluZSA9IG5ldyBUSFJFRS5NZXNoKGZvdWxHZW9tLCBmb3VsTWF0KTtcbiAgICAgIGZvdWxMaW5lLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gICAgICBmb3VsTGluZS5wb3NpdGlvbi5zZXQobHgsIDAuMDAyLCAwLjApO1xuICAgICAgZm91bExpbmUubWF0cml4QXV0b1VwZGF0ZSA9IGZhbHNlO1xuICAgICAgZm91bExpbmUudXBkYXRlTWF0cml4KCk7XG4gICAgICB0aGlzLnNjZW5lLmFkZChmb3VsTGluZSk7XG5cbiAgICAgIGZvciAobGV0IGEgPSAtMzsgYSA8PSAzOyBhKyspIHtcbiAgICAgICAgY29uc3QgYXggPSBseCArIGEgKiAwLjEyNTtcbiAgICAgICAgY29uc3QgYXogPSAtNC4yIC0gTWF0aC5hYnMoYSkgKiAwLjE0O1xuICAgICAgICBkdW1teS5wb3NpdGlvbi5zZXQoYXgsIDAuMDAyLCBheik7XG4gICAgICAgIGR1bW15LnJvdGF0aW9uLnNldCgtTWF0aC5QSSAvIDIsIDAsIDApO1xuICAgICAgICBkdW1teS5zY2FsZS5zZXQoMSwgMSwgMC4wNSk7XG4gICAgICAgIGR1bW15LnVwZGF0ZU1hdHJpeCgpO1xuICAgICAgICBhcnJvd0luc3RhbmNlZC5zZXRNYXRyaXhBdChhcnJvd0lkeCsrLCBkdW1teS5tYXRyaXgpO1xuICAgICAgfVxuXG4gICAgICBmb3IgKGNvbnN0IHNpZGUgb2YgWy0xLCAxXSkge1xuICAgICAgICBjb25zdCBneCA9IGx4ICsgc2lkZSAqIChMQU5FX0hBTEZfV0lEVEggKyBHVVRURVJfV0lEVEggKiAwLjUpO1xuICAgICAgICBjb25zdCBndXR0ZXIgPSBuZXcgVEhSRUUuTWVzaChndXR0ZXJHZW9tLCBndXR0ZXJNYXQpO1xuICAgICAgICBndXR0ZXIucG9zaXRpb24uc2V0KGd4LCAtMC4xMDUsIC05Ljg1KTtcbiAgICAgICAgZ3V0dGVyLm1hdHJpeEF1dG9VcGRhdGUgPSBmYWxzZTtcbiAgICAgICAgZ3V0dGVyLnVwZGF0ZU1hdHJpeCgpO1xuICAgICAgICB0aGlzLnNjZW5lLmFkZChndXR0ZXIpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBtYXNrID0gbmV3IFRIUkVFLk1lc2gobWFza0dlb20sIG1hc2tNYXQpO1xuICAgICAgbWFzay5wb3NpdGlvbi5zZXQobHgsIDEuNTUsIEhFQURQSU5fWiArIDAuNjUpO1xuICAgICAgbWFzay5tYXRyaXhBdXRvVXBkYXRlID0gZmFsc2U7XG4gICAgICBtYXNrLnVwZGF0ZU1hdHJpeCgpO1xuICAgICAgdGhpcy5zY2VuZS5hZGQobWFzayk7XG5cbiAgICAgIGxldCBzdHJpcE1hdDogVEhSRUUuTWF0ZXJpYWwgPSBzaWRlU3RyaXBNYXQ7XG4gICAgICBpZiAobGFuZUlkeCA9PT0gMCkge1xuICAgICAgICB0aGlzLm92ZXJoZWFkTmVvblN0cmlwID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgICAgICBjb2xvcjogMHgwMGU1ZmYsXG4gICAgICAgIH0pO1xuICAgICAgICBzdHJpcE1hdCA9IHRoaXMub3ZlcmhlYWROZW9uU3RyaXA7XG4gICAgICB9XG4gICAgICBjb25zdCBzdHJpcCA9IG5ldyBUSFJFRS5NZXNoKHN0cmlwR2VvbSwgc3RyaXBNYXQpO1xuICAgICAgc3RyaXAucG9zaXRpb24uc2V0KGx4LCAwLjg1LCBIRUFEUElOX1ogKyAwLjg0KTtcbiAgICAgIHN0cmlwLm1hdHJpeEF1dG9VcGRhdGUgPSBmYWxzZTtcbiAgICAgIHN0cmlwLnVwZGF0ZU1hdHJpeCgpO1xuICAgICAgdGhpcy5zY2VuZS5hZGQoc3RyaXApO1xuICAgIH1cbiAgICBhcnJvd0luc3RhbmNlZC5pbnN0YW5jZU1hdHJpeC5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gICAgdGhpcy5zY2VuZS5hZGQoYXJyb3dJbnN0YW5jZWQpO1xuXG4gICAgLy8gTGFuZSBkaXZpZGVycyB3aXRoIGN5YW4gTEVEIHN0cmlwcyAoc2hhcmVkIGdlb21ldHJpZXMpXG4gICAgY29uc3QgZGl2R2VvbSA9IG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgwLjQ2LCAwLjE0LCAyMS4wKTtcbiAgICBjb25zdCBkaXZNYXQgPSBuZXcgVEhSRUUuTWVzaExhbWJlcnRNYXRlcmlhbCh7IGNvbG9yOiAweDFlMjUzOCB9KTtcbiAgICBjb25zdCBsZWRHZW9tID0gbmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuMDMsIDAuMDIsIDE5LjIpO1xuICAgIGNvbnN0IGxlZE1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweDAwZDRmZiB9KTtcbiAgICB0aGlzLmxhbmVMZWRNYXQgPSBsZWRNYXQ7XG4gICAgZm9yIChjb25zdCBkeCBvZiBbXG4gICAgICAtTEFORV9IQUxGX1dJRFRIIC0gR1VUVEVSX1dJRFRIIC0gMC4yOCxcbiAgICAgIExBTkVfSEFMRl9XSURUSCArIEdVVFRFUl9XSURUSCArIDAuMjgsXG4gICAgXSkge1xuICAgICAgY29uc3QgZGl2aWRlciA9IG5ldyBUSFJFRS5NZXNoKGRpdkdlb20sIGRpdk1hdCk7XG4gICAgICBkaXZpZGVyLnBvc2l0aW9uLnNldChkeCwgLTAuMDIsIC05LjgpO1xuICAgICAgZGl2aWRlci5tYXRyaXhBdXRvVXBkYXRlID0gZmFsc2U7XG4gICAgICBkaXZpZGVyLnVwZGF0ZU1hdHJpeCgpO1xuICAgICAgdGhpcy5zY2VuZS5hZGQoZGl2aWRlcik7XG5cbiAgICAgIGNvbnN0IGxlZCA9IG5ldyBUSFJFRS5NZXNoKGxlZEdlb20sIGxlZE1hdCk7XG4gICAgICBsZWQucG9zaXRpb24uc2V0KGR4LCAwLjA1NSwgLTkuNik7XG4gICAgICBsZWQubWF0cml4QXV0b1VwZGF0ZSA9IGZhbHNlO1xuICAgICAgbGVkLnVwZGF0ZU1hdHJpeCgpO1xuICAgICAgdGhpcy5zY2VuZS5hZGQobGVkKTtcbiAgICB9XG5cbiAgICAvLyBEYXJrIHBpdCBlbmNsb3N1cmUgYmVoaW5kIHRoZSBwaW5zXG4gICAgY29uc3QgcGl0QmFjayA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgbmV3IFRIUkVFLkJveEdlb21ldHJ5KDkuMCwgMi44LCAwLjMpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hMYW1iZXJ0TWF0ZXJpYWwoeyBjb2xvcjogMHgwYjBlMTcgfSlcbiAgICApO1xuICAgIHBpdEJhY2sucG9zaXRpb24uc2V0KDAsIDAuOSwgLTIxLjQpO1xuICAgIHBpdEJhY2subWF0cml4QXV0b1VwZGF0ZSA9IGZhbHNlO1xuICAgIHBpdEJhY2sudXBkYXRlTWF0cml4KCk7XG4gICAgdGhpcy5zY2VuZS5hZGQocGl0QmFjayk7XG5cbiAgICAvLyBBbmltYXRlZCBQaW5zZXR0ZXIgU3dlZXAgQmFyIG9uIHRoZSBtYWluIGxhbmVcbiAgICB0aGlzLnN3ZWVwQmFyID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoTEFORV9XSURUSCArIDAuMDgsIDAuMTYsIDAuMDcpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hMYW1iZXJ0TWF0ZXJpYWwoe1xuICAgICAgICBjb2xvcjogMHgyYTM1NGQsXG4gICAgICB9KVxuICAgICk7XG4gICAgdGhpcy5zd2VlcEJhci5wb3NpdGlvbi5zZXQoMCwgMC43NSwgSEVBRFBJTl9aICsgMC41Mik7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5zd2VlcEJhcik7XG5cbiAgICAvLyBCb3dsaW5nIGFsbGV5IHBhdHRlcm5lZCBjYXJwZXQgaW4gdGhlIHNlYXRpbmcvYXBwcm9hY2ggcmVhciB6b25lXG4gICAgY29uc3QgY2FycGV0VGV4ID0gdGhpcy50ZXh0dXJlTG9hZGVyLmxvYWQoJ2Fzc2V0cy90ZXh0dXJlcy9hbGxleV9jYXJwZXQucG5nJywgb25UZXgpO1xuICAgIGNhcnBldFRleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gICAgY2FycGV0VGV4LndyYXBTID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgY2FycGV0VGV4LndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgY2FycGV0VGV4LnJlcGVhdC5zZXQoNiwgNCk7XG5cbiAgICBjb25zdCBjYXJwZXQgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDE0LCA5KSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoTGFtYmVydE1hdGVyaWFsKHsgbWFwOiBjYXJwZXRUZXggfSlcbiAgICApO1xuICAgIGNhcnBldC5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgIGNhcnBldC5wb3NpdGlvbi5zZXQoMCwgLTAuMDEsIDcuNik7XG4gICAgY2FycGV0Lm1hdHJpeEF1dG9VcGRhdGUgPSBmYWxzZTtcbiAgICBjYXJwZXQudXBkYXRlTWF0cml4KCk7XG4gICAgdGhpcy5zY2VuZS5hZGQoY2FycGV0KTtcblxuICAgIC8vIFNpZGUgd2FsbHMgKHNoYXJlZCBnZW9tZXRyeSAmIGNoZWFwIExhbWJlcnQgbWF0ZXJpYWwpXG4gICAgY29uc3Qgd2FsbEdlb20gPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC4yNSwgNS4yLCAzNCk7XG4gICAgY29uc3Qgd2FsbE1hdCA9IG5ldyBUSFJFRS5NZXNoTGFtYmVydE1hdGVyaWFsKHsgY29sb3I6IDB4MTQxYjMwIH0pO1xuICAgIGZvciAoY29uc3Qgc3ggb2YgWy00LjYsIDQuNl0pIHtcbiAgICAgIGNvbnN0IHdhbGwgPSBuZXcgVEhSRUUuTWVzaCh3YWxsR2VvbSwgd2FsbE1hdCk7XG4gICAgICB3YWxsLnBvc2l0aW9uLnNldChzeCwgMi40LCAtNyk7XG4gICAgICB3YWxsLm1hdHJpeEF1dG9VcGRhdGUgPSBmYWxzZTtcbiAgICAgIHdhbGwudXBkYXRlTWF0cml4KCk7XG4gICAgICB0aGlzLnNjZW5lLmFkZCh3YWxsKTtcbiAgICB9XG5cbiAgICAvLyBaZXJvLWNvc3QgYmFrZWQtc3R5bGUgYWRkaXRpdmUgbmVvbiB3YWxsIGdsb3dzIChyZXBsYWNlcyAyIGV4cGVuc2l2ZSBQb2ludExpZ2h0cyEpXG4gICAgY29uc3QgZ2xvd0dlb20gPSBuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgzLjYsIDIuNik7XG4gICAgY29uc3QgbGVmdEdsb3cgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIGdsb3dHZW9tLFxuICAgICAgbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgICAgbWFwOiB0aGlzLmNyZWF0ZVdhbGxHbG93VGV4dHVyZSgnIzAwZDRmZicpLFxuICAgICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgICAgb3BhY2l0eTogMC41NSxcbiAgICAgICAgYmxlbmRpbmc6IFRIUkVFLkFkZGl0aXZlQmxlbmRpbmcsXG4gICAgICAgIGRlcHRoV3JpdGU6IGZhbHNlLFxuICAgICAgfSlcbiAgICApO1xuICAgIGxlZnRHbG93LnBvc2l0aW9uLnNldCgtNC40NCwgMi4yLCAtOS4wKTtcbiAgICBsZWZ0R2xvdy5yb3RhdGlvbi55ID0gTWF0aC5QSSAvIDI7XG4gICAgbGVmdEdsb3cubWF0cml4QXV0b1VwZGF0ZSA9IGZhbHNlO1xuICAgIGxlZnRHbG93LnVwZGF0ZU1hdHJpeCgpO1xuICAgIHRoaXMuc2NlbmUuYWRkKGxlZnRHbG93KTtcblxuICAgIGNvbnN0IHJpZ2h0R2xvdyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgZ2xvd0dlb20sXG4gICAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgICBtYXA6IHRoaXMuY3JlYXRlV2FsbEdsb3dUZXh0dXJlKCcjZmY0ZDZkJyksXG4gICAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgICBvcGFjaXR5OiAwLjU1LFxuICAgICAgICBibGVuZGluZzogVEhSRUUuQWRkaXRpdmVCbGVuZGluZyxcbiAgICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgICB9KVxuICAgICk7XG4gICAgcmlnaHRHbG93LnBvc2l0aW9uLnNldCg0LjQ0LCAyLjIsIC05LjApO1xuICAgIHJpZ2h0R2xvdy5yb3RhdGlvbi55ID0gLU1hdGguUEkgLyAyO1xuICAgIHJpZ2h0R2xvdy5tYXRyaXhBdXRvVXBkYXRlID0gZmFsc2U7XG4gICAgcmlnaHRHbG93LnVwZGF0ZU1hdHJpeCgpO1xuICAgIHRoaXMuc2NlbmUuYWRkKHJpZ2h0R2xvdyk7XG5cbiAgICAvLyBJbnN0YW5jZWQgb3ZlcmhlYWQgY2VpbGluZyBsaWdodCBmaXh0dXJlcyAoNCBiYXJzIC0+IDEgZHJhdyBjYWxsKVxuICAgIGNvbnN0IGZpeHR1cmVHZW9tID0gbmV3IFRIUkVFLkJveEdlb21ldHJ5KDQuNiwgMC4wNiwgMC4yMik7XG4gICAgY29uc3QgZml4dHVyZU1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGZmZjVlMCB9KTtcbiAgICBjb25zdCBmaXh0dXJlUG9zaXRpb25zID0gWzEuNSwgLTQuNSwgLTEwLjUsIC0xNi4wXTtcbiAgICBjb25zdCBmaXh0dXJlSW5zdGFuY2VkID0gbmV3IFRIUkVFLkluc3RhbmNlZE1lc2goZml4dHVyZUdlb20sIGZpeHR1cmVNYXQsIGZpeHR1cmVQb3NpdGlvbnMubGVuZ3RoKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGZpeHR1cmVQb3NpdGlvbnMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGR1bW15LnBvc2l0aW9uLnNldCgwLCA0LjE1LCBmaXh0dXJlUG9zaXRpb25zW2ldKTtcbiAgICAgIGR1bW15LnJvdGF0aW9uLnNldCgwLCAwLCAwKTtcbiAgICAgIGR1bW15LnNjYWxlLnNldCgxLCAxLCAxKTtcbiAgICAgIGR1bW15LnVwZGF0ZU1hdHJpeCgpO1xuICAgICAgZml4dHVyZUluc3RhbmNlZC5zZXRNYXRyaXhBdChpLCBkdW1teS5tYXRyaXgpO1xuICAgIH1cbiAgICBmaXh0dXJlSW5zdGFuY2VkLmluc3RhbmNlTWF0cml4Lm5lZWRzVXBkYXRlID0gdHJ1ZTtcbiAgICB0aGlzLnNjZW5lLmFkZChmaXh0dXJlSW5zdGFuY2VkKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0T3JMb2FkQmFsbFRleHR1cmUoc3R5bGVJZDogQmFsbFN0eWxlSWQpOiBUSFJFRS5UZXh0dXJlIHwgbnVsbCB7XG4gICAgY29uc3QgY2FjaGVkID0gdGhpcy5iYWxsVGV4dHVyZXMuZ2V0KHN0eWxlSWQpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3Qgc3R5bGUgPSBCQUxMX1NUWUxFUy5maW5kKChzKSA9PiBzLmlkID09PSBzdHlsZUlkKTtcbiAgICBpZiAoIXN0eWxlKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCB0ZXggPSB0aGlzLnRleHR1cmVMb2FkZXIubG9hZChzdHlsZS50ZXh0dXJlUGF0aCwgKCkgPT4gdGhpcy5tYXJrRGlydHkoKSk7XG4gICAgdGV4LmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICB0ZXgud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICB0ZXgud3JhcFQgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICB0aGlzLmJhbGxUZXh0dXJlcy5zZXQoc3R5bGVJZCwgdGV4KTtcbiAgICByZXR1cm4gdGV4O1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEJvd2xpbmdCYWxsKCk6IHZvaWQge1xuICAgIHRoaXMuYmFsbE1hdGVyaWFsID0gbmV3IFRIUkVFLk1lc2hQaG9uZ01hdGVyaWFsKHtcbiAgICAgIG1hcDogbnVsbCxcbiAgICAgIHNwZWN1bGFyOiBuZXcgVEhSRUUuQ29sb3IoMHg2NjY2NjYpLFxuICAgICAgc2hpbmluZXNzOiA5MixcbiAgICB9KTtcblxuICAgIGNvbnN0IGJhbGxHZW9tID0gbmV3IFRIUkVFLlNwaGVyZUdlb21ldHJ5KEJBTExfUkFESVVTLCAyMCwgMTQpO1xuICAgIHRoaXMuYmFsbE1lc2ggPSBuZXcgVEhSRUUuTWVzaChiYWxsR2VvbSwgdGhpcy5iYWxsTWF0ZXJpYWwpO1xuICAgIHRoaXMuYmFsbE1lc2guY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgdGhpcy5iYWxsTWVzaC5yZWNlaXZlU2hhZG93ID0gZmFsc2U7XG5cbiAgICAvLyAzIHN1YnRsZSBkYXJrIGZpbmdlciBob2xlcyBvbiB0b3Agb2YgdGhlIGJhbGwgKHNoYXJlZCBnZW9tZXRyeSlcbiAgICBjb25zdCBob2xlR2VvbSA9IG5ldyBUSFJFRS5TcGhlcmVHZW9tZXRyeSgwLjAxMSwgNiwgNik7XG4gICAgY29uc3QgaG9sZU1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweDA5MGIxMCB9KTtcbiAgICBjb25zdCBob2xlT2Zmc2V0czogQXJyYXk8W251bWJlciwgbnVtYmVyLCBudW1iZXJdPiA9IFtcbiAgICAgIFswLCBCQUxMX1JBRElVUyAqIDAuOTYsIDAuMDI1XSxcbiAgICAgIFstMC4wMjIsIEJBTExfUkFESVVTICogMC45NiwgLTAuMDIyXSxcbiAgICAgIFswLjAyMiwgQkFMTF9SQURJVVMgKiAwLjk2LCAtMC4wMjJdLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBbaHgsIGh5LCBoel0gb2YgaG9sZU9mZnNldHMpIHtcbiAgICAgIGNvbnN0IGhvbGUgPSBuZXcgVEhSRUUuTWVzaChob2xlR2VvbSwgaG9sZU1hdCk7XG4gICAgICBob2xlLnBvc2l0aW9uLnNldChoeCwgaHksIGh6KTtcbiAgICAgIHRoaXMuYmFsbE1lc2guYWRkKGhvbGUpO1xuICAgIH1cblxuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMuYmFsbE1lc2gpO1xuICB9XG5cbiAgLyoqXG4gICAqIFN1YnRsZSBkaWVnZXRpYyBmbG9vciBwb2ludGVyIHJpZ2h0IGF0IHRoZSBmb3VsIGxpbmUgc2hvd2luZyBvbmx5IGluaXRpYWwgZmFjaW5nIGRpcmVjdGlvblxuICAgKiAobm8gYXNzaXN0aXZlIGJ1bXBlcnMgb3IgZnVsbC1sYW5lIGNoZWF0IHRyYWplY3RvcnkgbGluZXMpLlxuICAgKi9cbiAgcHJpdmF0ZSBidWlsZEFpbUluZGljYXRvcigpOiB2b2lkIHtcbiAgICBjb25zdCBzaGFmdCA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgbmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMC4wNCwgMC43MiksXG4gICAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgICBjb2xvcjogMHgwMGU1ZmYsXG4gICAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgICBvcGFjaXR5OiAwLjc4LFxuICAgICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgICAgfSlcbiAgICApO1xuICAgIHNoYWZ0LnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gICAgc2hhZnQucG9zaXRpb24uc2V0KDAsIDAuMDA4LCAtMC40NSk7XG5cbiAgICBjb25zdCB0aXAgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5Db25lR2VvbWV0cnkoMC4wNzUsIDAuMjIsIDMpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgICAgY29sb3I6IDB4ZmZkMTY2LFxuICAgICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgICAgb3BhY2l0eTogMC45MixcbiAgICAgIH0pXG4gICAgKTtcbiAgICB0aXAucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICB0aXAuc2NhbGUuc2V0KDEsIDEsIDAuMTIpO1xuICAgIHRpcC5wb3NpdGlvbi5zZXQoMCwgMC4wMDksIC0wLjkpO1xuXG4gICAgdGhpcy5haW1BcnJvd0dyb3VwLmFkZChzaGFmdCwgdGlwKTtcbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLmFpbUFycm93R3JvdXApO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFNwYXJrUG9vbCgpOiB2b2lkIHtcbiAgICBjb25zdCBzcGFya0dlb20gPSBuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoMC4wMjUsIDUsIDUpO1xuICAgIGNvbnN0IGNvbG9ycyA9IFsweGZmZDE2NiwgMHhmZjZiMzUsIDB4MDBlNWZmLCAweGZmZmZmZl07XG4gICAgY29uc3QgbWF0cyA9IGNvbG9ycy5tYXAoXG4gICAgICAoYykgPT4gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IGMgfSlcbiAgICApO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgU1BBUktfUE9PTF9TSVpFOyBpKyspIHtcbiAgICAgIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaChzcGFya0dlb20sIG1hdHNbaSAlIG1hdHMubGVuZ3RoXSk7XG4gICAgICBtZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIHRoaXMuc2NlbmUuYWRkKG1lc2gpO1xuICAgICAgdGhpcy5zcGFya1Bvb2wucHVzaCh7XG4gICAgICAgIG1lc2gsXG4gICAgICAgIHZlbDogbmV3IFRIUkVFLlZlY3RvcjMoKSxcbiAgICAgICAgbGlmZTogMCxcbiAgICAgICAgbWF4TGlmZTogMC43LFxuICAgICAgICBhY3RpdmU6IGZhbHNlLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldEJhbGxTdHlsZShzdHlsZUlkOiBCYWxsU3R5bGVJZCk6IHZvaWQge1xuICAgIGNvbnN0IHRleCA9IHRoaXMuZ2V0T3JMb2FkQmFsbFRleHR1cmUoc3R5bGVJZCk7XG4gICAgaWYgKHRleCAmJiB0aGlzLmJhbGxNYXRlcmlhbC5tYXAgIT09IHRleCkge1xuICAgICAgdGhpcy5iYWxsTWF0ZXJpYWwubWFwID0gdGV4O1xuICAgICAgdGhpcy5iYWxsTWF0ZXJpYWwubmVlZHNVcGRhdGUgPSB0cnVlO1xuICAgIH1cbiAgICB0aGlzLm1hcmtEaXJ0eSgpO1xuICB9XG5cbiAgcHVibGljIHNldEJvd2xlcihpZDogQm93bGVySWQpOiB2b2lkIHtcbiAgICB0aGlzLmJvd2xlclNwcml0ZS5zZXRCb3dsZXIoaWQpO1xuICAgIHRoaXMubWFya0RpcnR5KCk7XG4gIH1cblxuICBwdWJsaWMgc2V0QWltVmlzdWFsKHZpc2libGU6IGJvb2xlYW4sIHg6IG51bWJlciwgYW5nbGVSYWQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuYWltQXJyb3dHcm91cC52aXNpYmxlID0gdmlzaWJsZTtcbiAgICB0aGlzLmFpbUFycm93R3JvdXAucG9zaXRpb24uc2V0KHgsIDAsIDAuMDUpO1xuICAgIHRoaXMuYWltQXJyb3dHcm91cC5yb3RhdGlvbi55ID0gLWFuZ2xlUmFkO1xuICB9XG5cbiAgcHVibGljIHNldEJhbGxWaXNpYmxlKHZpc2libGU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmJhbGxNZXNoLnZpc2libGUgPSB2aXNpYmxlO1xuICAgIHRoaXMucmVxdWVzdFNoYWRvd1VwZGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHN5bmNCYWxsKHBvczogVEhSRUUuVmVjdG9yMywgcXVhdDogVEhSRUUuUXVhdGVybmlvbik6IHZvaWQge1xuICAgIHRoaXMuYmFsbE1lc2gucG9zaXRpb24uc2V0KHBvcy54LCBwb3MueSwgcG9zLnopO1xuICAgIHRoaXMuYmFsbE1lc2gucXVhdGVybmlvbi5zZXQocXVhdC54LCBxdWF0LnksIHF1YXQueiwgcXVhdC53KTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jUGlucyhwb3NlczogUGluUG9zZVtdKTogdm9pZCB7XG4gICAgY29uc3QgaW5zdENvdW50ID0gdGhpcy5waW5JbnN0YW5jZWRNZXNoZXMubGVuZ3RoO1xuICAgIGlmIChpbnN0Q291bnQgPT09IDApIHJldHVybjtcbiAgICBjb25zdCBjb3VudCA9IE1hdGgubWluKHBvc2VzLmxlbmd0aCwgMTApO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgcCA9IHBvc2VzW2ldO1xuICAgICAgaWYgKCFwLmFjdGl2ZSkge1xuICAgICAgICBmb3IgKGxldCBtID0gMDsgbSA8IGluc3RDb3VudDsgbSsrKSB7XG4gICAgICAgICAgdGhpcy5waW5JbnN0YW5jZWRNZXNoZXNbbV0uc2V0TWF0cml4QXQoaSwgdGhpcy5waW5aZXJvTWF0cml4KTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5waW5UbXBNYXRyaXguY29tcG9zZShwLnBvc2l0aW9uLCBwLnF1YXRlcm5pb24sIHRoaXMucGluVW5pdFNjYWxlKTtcbiAgICAgICAgZm9yIChsZXQgbSA9IDA7IG0gPCBpbnN0Q291bnQ7IG0rKykge1xuICAgICAgICAgIHRoaXMucGluRmluYWxNYXRyaXgubXVsdGlwbHlNYXRyaWNlcyh0aGlzLnBpblRtcE1hdHJpeCwgdGhpcy5waW5Mb2NhbE1hdHJpY2VzW21dKTtcbiAgICAgICAgICB0aGlzLnBpbkluc3RhbmNlZE1lc2hlc1ttXS5zZXRNYXRyaXhBdChpLCB0aGlzLnBpbkZpbmFsTWF0cml4KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBmb3IgKGxldCBtID0gMDsgbSA8IGluc3RDb3VudDsgbSsrKSB7XG4gICAgICB0aGlzLnBpbkluc3RhbmNlZE1lc2hlc1ttXS5pbnN0YW5jZU1hdHJpeC5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRyaWdnZXJDYW1lcmFTaGFrZShpbnRlbnNpdHk6IG51bWJlciwgZGVjYXlSYXRlID0gMC4yOCk6IHZvaWQge1xuICAgIGlmIChpbnRlbnNpdHkgPiB0aGlzLnNoYWtlSW50ZW5zaXR5KSB7XG4gICAgICB0aGlzLnNoYWtlSW50ZW5zaXR5ID0gaW50ZW5zaXR5O1xuICAgICAgdGhpcy5zaGFrZURlY2F5ID0gZGVjYXlSYXRlO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyQ2VsZWJyYXRpb25MaWdodHMoa2luZDogJ3N0cmlrZScgfCAnc3BhcmUnLCBzdHJlYWsgPSAxKTogdm9pZCB7XG4gICAgdGhpcy5jZWxlYnJhdGlvbkxpZ2h0S2luZCA9IGtpbmQ7XG4gICAgdGhpcy5jZWxlYnJhdGlvbkxpZ2h0VGltZXIgPSBraW5kID09PSAnc3RyaWtlJyA/IChzdHJlYWsgPj0gMiA/IDIuNiA6IDIuMikgOiAxLjc7XG4gICAgdGhpcy5uZW9uRmxhc2ggPSAxLjA7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlclBvY2tldEltcGFjdEZYKHBvczogVEhSRUUuVmVjdG9yMywgaW1wYWN0U3BlZWRNcHMgPSA4LjUpOiB2b2lkIHtcbiAgICBjb25zdCBzcGVlZEZhY3RvciA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcChpbXBhY3RTcGVlZE1wcyAvIDguNSwgMC42NSwgMS4zNSk7XG4gICAgdGhpcy50cmlnZ2VyQ2FtZXJhU2hha2UoMC4wOTUgKiBzcGVlZEZhY3RvciwgMC4yNik7XG4gICAgaWYgKHRoaXMub3ZlcmhlYWROZW9uU3RyaXApIHtcbiAgICAgIHRoaXMubmVvbkZsYXNoID0gMS4wO1xuICAgICAgdGhpcy5vdmVyaGVhZE5lb25TdHJpcC5jb2xvci5zZXRIZXgoMHhmZmQxNjYpO1xuICAgIH1cbiAgICBpZiAodGhpcy5xdWFsaXR5TW9kZSA9PT0gJ2xpZ2h0JykgcmV0dXJuO1xuXG4gICAgdGhpcy5hY3RpdmVTcGFya0NvdW50ID0gU1BBUktfUE9PTF9TSVpFO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgU1BBUktfUE9PTF9TSVpFOyBpKyspIHtcbiAgICAgIGNvbnN0IHMgPSB0aGlzLnNwYXJrUG9vbFtpXTtcbiAgICAgIHMuYWN0aXZlID0gdHJ1ZTtcbiAgICAgIHMubGlmZSA9IDA7XG4gICAgICBzLm1heExpZmUgPSAwLjUgKyBNYXRoLnJhbmRvbSgpICogMC40O1xuICAgICAgcy5tZXNoLnZpc2libGUgPSB0cnVlO1xuICAgICAgcy5tZXNoLnBvc2l0aW9uLnNldChwb3MueCwgcG9zLnkgKyAwLjEyLCBwb3Mueik7XG4gICAgICBzLm1lc2guc2NhbGUuc2V0U2NhbGFyKDEuMik7XG4gICAgICBzLnZlbC5zZXQoXG4gICAgICAgIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDQuMixcbiAgICAgICAgMS4yICsgTWF0aC5yYW5kb20oKSAqIDMuNCxcbiAgICAgICAgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMy41XG4gICAgICApO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyU3dlZXBCYXIoKTogdm9pZCB7XG4gICAgdGhpcy5zd2VlcEFuaW0gPSAxLjA7XG4gIH1cblxuICBwdWJsaWMgc2V0Q2FtZXJhTW9kZShtb2RlOiBDYW1lcmFNb2RlKTogdm9pZCB7XG4gICAgdGhpcy5jYW1Nb2RlID0gbW9kZTtcbiAgfVxuXG4gIHB1YmxpYyBzbmFwQ2FtZXJhVG9UaXRsZSgpOiB2b2lkIHtcbiAgICB0aGlzLmNhbU1vZGUgPSAndGl0bGUnO1xuICAgIHRoaXMuY2FtUG9zVGFyZ2V0LnNldCgwLCAxLjY1LCA1LjIpO1xuICAgIHRoaXMuY2FtTG9va1RhcmdldC5zZXQoMCwgMC40NSwgLTE0LjUpO1xuICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLmNvcHkodGhpcy5jYW1Qb3NUYXJnZXQpO1xuICAgIHRoaXMuY2FtTG9va0N1cnJlbnQuY29weSh0aGlzLmNhbUxvb2tUYXJnZXQpO1xuICAgIGlmICh0aGlzLmNhbWVyYS5mb3YgIT09IDQ2KSB7XG4gICAgICB0aGlzLmNhbWVyYS5mb3YgPSA0NjtcbiAgICAgIHRoaXMuY2FtZXJhLnVwZGF0ZVByb2plY3Rpb25NYXRyaXgoKTtcbiAgICB9XG4gICAgdGhpcy5jYW1lcmEubG9va0F0KHRoaXMuY2FtTG9va0N1cnJlbnQpO1xuICAgIHRoaXMuYm93bGVyU3ByaXRlLnNldE9wYWNpdHkoMSk7XG4gICAgdGhpcy5tYXJrRGlydHkoKTtcbiAgfVxuXG4gIHB1YmxpYyBzbmFwQ2FtZXJhVG9BaW1pbmcoYWltWDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5jYW1Nb2RlID0gJ2FpbWluZyc7XG4gICAgdGhpcy5jYW1Qb3NUYXJnZXQuc2V0KGFpbVggKiAwLjcyICsgMC4yMiwgMS42OCwgNC45NSk7XG4gICAgdGhpcy5jYW1Mb29rVGFyZ2V0LnNldChhaW1YICogMC4zNSwgMC4zNiwgLTE2LjUpO1xuICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLmNvcHkodGhpcy5jYW1Qb3NUYXJnZXQpO1xuICAgIHRoaXMuY2FtTG9va0N1cnJlbnQuY29weSh0aGlzLmNhbUxvb2tUYXJnZXQpO1xuICAgIGlmICh0aGlzLmNhbWVyYS5mb3YgIT09IDQ2KSB7XG4gICAgICB0aGlzLmNhbWVyYS5mb3YgPSA0NjtcbiAgICAgIHRoaXMuY2FtZXJhLnVwZGF0ZVByb2plY3Rpb25NYXRyaXgoKTtcbiAgICB9XG4gICAgdGhpcy5jYW1lcmEubG9va0F0KHRoaXMuY2FtTG9va0N1cnJlbnQpO1xuICAgIHRoaXMuYm93bGVyU3ByaXRlLnNldE9wYWNpdHkoMSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlVmlzdWFscyhcbiAgICByZWFsRHQ6IG51bWJlcixcbiAgICBiYWxsUG9zOiBUSFJFRS5WZWN0b3IzLFxuICAgIGFpbVg6IG51bWJlcixcbiAgICBpc1Nsb3dNbzogYm9vbGVhblxuICApOiB2b2lkIHtcbiAgICB0aGlzLmJvd2xlclNwcml0ZS51cGRhdGUocmVhbER0KTtcblxuICAgIC8vIFVwZGF0ZSBzd2VlcCBiYXJcbiAgICBpZiAodGhpcy5zd2VlcEFuaW0gPiAwKSB7XG4gICAgICB0aGlzLnN3ZWVwQW5pbSA9IE1hdGgubWF4KDAsIHRoaXMuc3dlZXBBbmltIC0gcmVhbER0ICogMS40NSk7XG4gICAgICBjb25zdCBkaXAgPSBNYXRoLnNpbih0aGlzLnN3ZWVwQW5pbSAqIE1hdGguUEkpO1xuICAgICAgdGhpcy5zd2VlcEJhci5wb3NpdGlvbi55ID0gMC43NSAtIGRpcCAqIDAuNTg7XG4gICAgfSBlbHNlIGlmICh0aGlzLnN3ZWVwQmFyLnBvc2l0aW9uLnkgIT09IDAuNzUpIHtcbiAgICAgIHRoaXMuc3dlZXBCYXIucG9zaXRpb24ueSA9IDAuNzU7XG4gICAgfVxuXG4gICAgLy8gQ2VsZWJyYXRpb24gbmVvbiBsaWdodCBwdWxzZSBvciBlYXNlIGJhY2sgdG8gZGVmYXVsdCBjeWFuXG4gICAgaWYgKHRoaXMuY2VsZWJyYXRpb25MaWdodFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5jZWxlYnJhdGlvbkxpZ2h0VGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmNlbGVicmF0aW9uTGlnaHRUaW1lciAtIHJlYWxEdCk7XG4gICAgICBjb25zdCBwdWxzZSA9IE1hdGguZmxvb3IodGhpcy5jZWxlYnJhdGlvbkxpZ2h0VGltZXIgKiAxMCkgJSAzO1xuICAgICAgY29uc3QgY29sb3JIZXggPVxuICAgICAgICB0aGlzLmNlbGVicmF0aW9uTGlnaHRLaW5kID09PSAnc3RyaWtlJ1xuICAgICAgICAgID8gcHVsc2UgPT09IDBcbiAgICAgICAgICAgID8gMHhmZmQxNjZcbiAgICAgICAgICAgIDogcHVsc2UgPT09IDFcbiAgICAgICAgICAgICAgPyAweGZmNGQ2ZFxuICAgICAgICAgICAgICA6IDB4ZmZmZmZmXG4gICAgICAgICAgOiBwdWxzZSA9PT0gMFxuICAgICAgICAgICAgPyAweDAwZTVmZlxuICAgICAgICAgICAgOiBwdWxzZSA9PT0gMVxuICAgICAgICAgICAgICA/IDB4NzJlZmRkXG4gICAgICAgICAgICAgIDogMHhmZmZmZmY7XG4gICAgICBpZiAodGhpcy5vdmVyaGVhZE5lb25TdHJpcCkgdGhpcy5vdmVyaGVhZE5lb25TdHJpcC5jb2xvci5zZXRIZXgoY29sb3JIZXgpO1xuICAgICAgaWYgKHRoaXMubGFuZUxlZE1hdCkgdGhpcy5sYW5lTGVkTWF0LmNvbG9yLnNldEhleChjb2xvckhleCk7XG4gICAgICBpZiAodGhpcy5jZWxlYnJhdGlvbkxpZ2h0VGltZXIgPD0gMCkge1xuICAgICAgICBpZiAodGhpcy5vdmVyaGVhZE5lb25TdHJpcCkgdGhpcy5vdmVyaGVhZE5lb25TdHJpcC5jb2xvci5zZXRIZXgoMHgwMGU1ZmYpO1xuICAgICAgICBpZiAodGhpcy5sYW5lTGVkTWF0KSB0aGlzLmxhbmVMZWRNYXQuY29sb3Iuc2V0SGV4KDB4MDBkNGZmKTtcbiAgICAgICAgdGhpcy5uZW9uRmxhc2ggPSAwO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5uZW9uRmxhc2ggPiAwICYmIHRoaXMub3ZlcmhlYWROZW9uU3RyaXApIHtcbiAgICAgIHRoaXMubmVvbkZsYXNoID0gTWF0aC5tYXgoMCwgdGhpcy5uZW9uRmxhc2ggLSByZWFsRHQgKiAxLjgpO1xuICAgICAgaWYgKHRoaXMubmVvbkZsYXNoIDw9IDApIHtcbiAgICAgICAgdGhpcy5vdmVyaGVhZE5lb25TdHJpcC5jb2xvci5zZXRIZXgoMHgwMGU1ZmYpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBwb29sZWQgc3BhcmtzICh6ZXJvIGFsbG9jYXRpb25zKVxuICAgIGlmICh0aGlzLmFjdGl2ZVNwYXJrQ291bnQgPiAwKSB7XG4gICAgICBsZXQgcmVtYWluaW5nID0gMDtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgU1BBUktfUE9PTF9TSVpFOyBpKyspIHtcbiAgICAgICAgY29uc3QgcyA9IHRoaXMuc3BhcmtQb29sW2ldO1xuICAgICAgICBpZiAoIXMuYWN0aXZlKSBjb250aW51ZTtcbiAgICAgICAgcy5saWZlICs9IHJlYWxEdDtcbiAgICAgICAgaWYgKHMubGlmZSA+PSBzLm1heExpZmUpIHtcbiAgICAgICAgICBzLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgIHMubWVzaC52aXNpYmxlID0gZmFsc2U7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgcmVtYWluaW5nKys7XG4gICAgICAgIHMudmVsLnkgLT0gOC41ICogcmVhbER0O1xuICAgICAgICBzLm1lc2gucG9zaXRpb24uYWRkU2NhbGVkVmVjdG9yKHMudmVsLCByZWFsRHQpO1xuICAgICAgICBjb25zdCBhbHBoYSA9IDEgLSBzLmxpZmUgLyBzLm1heExpZmU7XG4gICAgICAgIHMubWVzaC5zY2FsZS5zZXRTY2FsYXIoMC4zICsgYWxwaGEgKiAxLjApO1xuICAgICAgfVxuICAgICAgdGhpcy5hY3RpdmVTcGFya0NvdW50ID0gcmVtYWluaW5nO1xuICAgIH1cblxuICAgIC8vIENhbWVyYSBmcmFtaW5nIHBlciBzdGF0ZVxuICAgIGxldCBsZXJwU3BlZWQgPSA1LjU7XG4gICAgaWYgKHRoaXMuY2FtTW9kZSA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5jYW1Qb3NUYXJnZXQuc2V0KDAsIDEuNjUsIDUuMik7XG4gICAgICB0aGlzLmNhbUxvb2tUYXJnZXQuc2V0KDAsIDAuNDUsIC0xNC41KTtcbiAgICAgIGxlcnBTcGVlZCA9IDQuMDtcbiAgICB9IGVsc2UgaWYgKHRoaXMuY2FtTW9kZSA9PT0gJ2FpbWluZycpIHtcbiAgICAgIHRoaXMuY2FtUG9zVGFyZ2V0LnNldChhaW1YICogMC43MiArIDAuMjIsIDEuNjgsIDQuOTUpO1xuICAgICAgdGhpcy5jYW1Mb29rVGFyZ2V0LnNldChhaW1YICogMC4zNSwgMC4zNiwgLTE2LjUpO1xuICAgICAgbGVycFNwZWVkID0gNi41O1xuICAgIH0gZWxzZSBpZiAodGhpcy5jYW1Nb2RlID09PSAncm9sbGluZycpIHtcbiAgICAgIGNvbnN0IGZvbGxvd1ogPSBNYXRoLm1heChIRUFEUElOX1ogKyA0LjMsIGJhbGxQb3MueiArIDMuNCk7XG4gICAgICB0aGlzLmNhbVBvc1RhcmdldC5zZXQoYmFsbFBvcy54ICogMC40NSwgMS4yNSwgZm9sbG93Wik7XG4gICAgICB0aGlzLmNhbUxvb2tUYXJnZXQuc2V0KGJhbGxQb3MueCAqIDAuMywgMC4yNiwgTWF0aC5taW4oSEVBRFBJTl9aIC0gMC41LCBiYWxsUG9zLnogLSA1LjApKTtcbiAgICAgIGxlcnBTcGVlZCA9IDYuMDtcbiAgICB9IGVsc2UgaWYgKHRoaXMuY2FtTW9kZSA9PT0gJ3Nsb3dtb19wb2NrZXQnKSB7XG4gICAgICBjb25zdCBzaWRlU2lnbiA9IGJhbGxQb3MueCA+PSAwID8gMSA6IC0xO1xuICAgICAgdGhpcy5jYW1Qb3NUYXJnZXQuc2V0KHNpZGVTaWduICogMC45MiwgMC41OCwgSEVBRFBJTl9aICsgMi4wNSk7XG4gICAgICB0aGlzLmNhbUxvb2tUYXJnZXQuc2V0KDAsIDAuMjQsIEhFQURQSU5fWiAtIDAuNDUpO1xuICAgICAgbGVycFNwZWVkID0gOS4wO1xuICAgIH0gZWxzZSBpZiAodGhpcy5jYW1Nb2RlID09PSAnc2V0dGxlJykge1xuICAgICAgdGhpcy5jYW1Qb3NUYXJnZXQuc2V0KDAsIDEuMzIsIEhFQURQSU5fWiArIDMuOSk7XG4gICAgICB0aGlzLmNhbUxvb2tUYXJnZXQuc2V0KDAsIDAuMjUsIEhFQURQSU5fWiAtIDAuNDUpO1xuICAgICAgbGVycFNwZWVkID0gNC4yO1xuICAgIH1cblxuICAgIGNvbnN0IGFscGhhID0gMSAtIE1hdGguZXhwKC1sZXJwU3BlZWQgKiByZWFsRHQpO1xuICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLmxlcnAodGhpcy5jYW1Qb3NUYXJnZXQsIGFscGhhKTtcbiAgICB0aGlzLmNhbUxvb2tDdXJyZW50LmxlcnAodGhpcy5jYW1Mb29rVGFyZ2V0LCBhbHBoYSk7XG5cbiAgICAvLyBGYWRlIGJvd2xlciBzcHJpdGUgc21vb3RobHkgYXMgdGhlIHJvbGxpbmcgY2FtZXJhIHN3b29wcyBwYXN0IHNvIGl0IG5ldmVyIGNsaXBzIGludG8gdGhlIGxlbnNcbiAgICBpZiAodGhpcy5jYW1Nb2RlID09PSAncm9sbGluZycgfHwgdGhpcy5jYW1Nb2RlID09PSAnc2xvd21vX3BvY2tldCcgfHwgdGhpcy5jYW1Nb2RlID09PSAnc2V0dGxlJykge1xuICAgICAgY29uc3QgZGlzdEJlaGluZEJvd2xlciA9IHRoaXMuY2FtZXJhLnBvc2l0aW9uLnogLSB0aGlzLmJvd2xlclNwcml0ZS5ncm91cC5wb3NpdGlvbi56O1xuICAgICAgY29uc3QgZmFkZSA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcCgoZGlzdEJlaGluZEJvd2xlciAtIDAuOTUpIC8gMC44NSwgMCwgMSk7XG4gICAgICB0aGlzLmJvd2xlclNwcml0ZS5zZXRPcGFjaXR5KGZhZGUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJvd2xlclNwcml0ZS5zZXRPcGFjaXR5KDEpO1xuICAgIH1cblxuICAgIC8vIFN1YnRsZSBGT1YgcHVuY2ggZHVyaW5nIHNsb3ctbW90aW9uIHpvb21cbiAgICBjb25zdCB0YXJnZXRGb3YgPSBpc1Nsb3dNbyA/IDM0IDogNDY7XG4gICAgaWYgKE1hdGguYWJzKHRoaXMuY2FtZXJhLmZvdiAtIHRhcmdldEZvdikgPiAwLjA1KSB7XG4gICAgICB0aGlzLmNhbWVyYS5mb3YgPSBUSFJFRS5NYXRoVXRpbHMubGVycCh0aGlzLmNhbWVyYS5mb3YsIHRhcmdldEZvdiwgMSAtIE1hdGguZXhwKC04ICogcmVhbER0KSk7XG4gICAgICB0aGlzLmNhbWVyYS51cGRhdGVQcm9qZWN0aW9uTWF0cml4KCk7XG4gICAgfVxuXG4gICAgLy8gSW1wYWN0ICYgY2VsZWJyYXRpb24gY2FtZXJhIHNoYWtlIChkYW1wZWQgb3NjaWxsYXRpb24gKyBzdWJ0bGUgaml0dGVyKVxuICAgIGlmICh0aGlzLnNoYWtlSW50ZW5zaXR5ID4gMC4wMDEpIHtcbiAgICAgIHRoaXMuc2hha2VQaGFzZSArPSByZWFsRHQgKiA0ODtcbiAgICAgIHRoaXMuc2hha2VJbnRlbnNpdHkgPSBNYXRoLm1heCgwLCB0aGlzLnNoYWtlSW50ZW5zaXR5IC0gcmVhbER0ICogdGhpcy5zaGFrZURlY2F5KTtcbiAgICAgIGNvbnN0IHN4ID0gKE1hdGguc2luKHRoaXMuc2hha2VQaGFzZSkgKiAwLjY1ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC43KSAqIHRoaXMuc2hha2VJbnRlbnNpdHk7XG4gICAgICBjb25zdCBzeSA9IChNYXRoLmNvcyh0aGlzLnNoYWtlUGhhc2UgKiAxLjMpICogMC42NSArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuNykgKiB0aGlzLnNoYWtlSW50ZW5zaXR5O1xuICAgICAgdGhpcy5jYW1lcmEucG9zaXRpb24ueCArPSBzeDtcbiAgICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLnkgKz0gc3k7XG4gICAgfVxuXG4gICAgdGhpcy5jYW1lcmEubG9va0F0KHRoaXMuY2FtTG9va0N1cnJlbnQpO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcigpOiB2b2lkIHtcbiAgICB0aGlzLnJlbmRlcmVyLnJlbmRlcih0aGlzLnNjZW5lLCB0aGlzLmNhbWVyYSk7XG4gIH1cblxuICBwdWJsaWMgaGFuZGxlUmVzaXplKCk6IHZvaWQge1xuICAgIGNvbnN0IHBhcmVudCA9IHRoaXMuY2FudmFzLnBhcmVudEVsZW1lbnQ7XG4gICAgY29uc3QgdyA9IHBhcmVudCA/IHBhcmVudC5jbGllbnRXaWR0aCA6IHdpbmRvdy5pbm5lcldpZHRoO1xuICAgIGNvbnN0IGggPSBwYXJlbnQgPyBwYXJlbnQuY2xpZW50SGVpZ2h0IDogd2luZG93LmlubmVySGVpZ2h0O1xuICAgIGlmICh3IDw9IDAgfHwgaCA8PSAwKSByZXR1cm47XG4gICAgdGhpcy5jYW1lcmEuYXNwZWN0ID0gdyAvIGg7XG4gICAgdGhpcy5jYW1lcmEudXBkYXRlUHJvamVjdGlvbk1hdHJpeCgpO1xuICAgIHRoaXMuYXBwbHlQaXhlbFJhdGlvKHcsIGgpO1xuICAgIHRoaXMucmVuZGVyZXIuc2V0U2l6ZSh3LCBoLCBmYWxzZSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgeyBDSEFSQUNURVJTLCB0eXBlIEJvd2xlcklkLCB0eXBlIENoYXJhY3RlclNwcml0ZUNvbmZpZyB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgdHlwZSBCb3dsZXJBbmltU3RhdGUgPSAnaWRsZScgfCAnd2luZHVwJyB8ICd0aHJvdycgfCAnZm9sbG93dGhyb3VnaCc7XG5cbmludGVyZmFjZSBMb2FkZWRCb3dsZXJUZXh0dXJlcyB7XG4gIGlkbGU/OiBUSFJFRS5UZXh0dXJlO1xuICBpZGxlUmVhZHk/OiBib29sZWFuO1xuICB0aHJvd1NoZWV0PzogVEhSRUUuVGV4dHVyZTtcbiAgdGhyb3dTaGVldFJlYWR5PzogYm9vbGVhbjtcbn1cblxuLyoqXG4gKiBSZW5kZXJzIHRoZSAyRCBhbmltZSBib3dsZXIgc3ByaXRlIGdyb3VuZGVkIG9uIHRoZSAzRCBib3dsaW5nIGxhbmUgYXBwcm9hY2guXG4gKiBCb3R0b20tY2VudGVyIGFuY2hvcmVkIGF0IHkgPSAwIHNvIHRoZSBib3dsZXIncyBzaG9lcyBzdGF5IHBsYW50ZWQgb24gdGhlIHdvb2QgZmxvb3IuXG4gKiBTcHJpdGUgcGF0aHMgJiBzaGVldCBtZXRhZGF0YSBhcmUgcmVhZCBmcm9tIGBzcmMvZGF0YS9jaGFyYWN0ZXJzLnRzYCAoYW5kIGBhc3NldHMvY2hhcmFjdGVycy5qc29uYCkuXG4gKi9cbmV4cG9ydCBjbGFzcyBCb3dsZXJTcHJpdGUzRCB7XG4gIHB1YmxpYyByZWFkb25seSBncm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIG1lc2g6IFRIUkVFLk1lc2g7XG4gIHByaXZhdGUgbWF0ZXJpYWw6IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsO1xuICBwcml2YXRlIHRleHR1cmVMb2FkZXI6IFRIUkVFLlRleHR1cmVMb2FkZXI7XG4gIHByaXZhdGUgdGV4dHVyZXMgPSBuZXcgTWFwPEJvd2xlcklkLCBMb2FkZWRCb3dsZXJUZXh0dXJlcz4oKTtcbiAgcHJpdmF0ZSBjdXJyZW50SWQ6IEJvd2xlcklkID0gJ2NsYXNzaWMnO1xuICBwcml2YXRlIGFuaW1TdGF0ZTogQm93bGVyQW5pbVN0YXRlID0gJ2lkbGUnO1xuICBwcml2YXRlIGFuaW1UaW1lID0gMDtcbiAgcHJpdmF0ZSBjdXJyZW50U2hlZXRGcmFtZSA9IDE7XG4gIHByaXZhdGUgYmFzZVogPSAyLjY1O1xuICBwcml2YXRlIHRocm93U3RhcnRaID0gMi4zO1xuICBwcml2YXRlIHRocm93UHJvZ3Jlc3MgPSAwO1xuICBwcml2YXRlIG1heEFuaXNvdHJvcHk6IG51bWJlcjtcblxuICBwcml2YXRlIG9uVGV4dHVyZUxvYWRlZD86ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25Jbml0VGV4dHVyZT86ICh0ZXg6IFRIUkVFLlRleHR1cmUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgdGV4dHVyZUxvYWRlcjogVEhSRUUuVGV4dHVyZUxvYWRlcixcbiAgICBvblRleHR1cmVMb2FkZWQ/OiAoKSA9PiB2b2lkLFxuICAgIG1heEFuaXNvdHJvcHkgPSA0LFxuICAgIG9uSW5pdFRleHR1cmU/OiAodGV4OiBUSFJFRS5UZXh0dXJlKSA9PiB2b2lkXG4gICkge1xuICAgIHRoaXMudGV4dHVyZUxvYWRlciA9IHRleHR1cmVMb2FkZXI7XG4gICAgdGhpcy5vblRleHR1cmVMb2FkZWQgPSBvblRleHR1cmVMb2FkZWQ7XG4gICAgdGhpcy5vbkluaXRUZXh0dXJlID0gb25Jbml0VGV4dHVyZTtcbiAgICB0aGlzLm1heEFuaXNvdHJvcHkgPSBNYXRoLm1pbig0LCBNYXRoLm1heCgxLCBtYXhBbmlzb3Ryb3B5KSk7XG4gICAgY29uc3QgZ2VvbSA9IG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDEsIDEpO1xuICAgIC8vIEFuY2hvciBib3R0b20tY2VudGVyIGF0IGxvY2FsIHkgPSAwXG4gICAgZ2VvbS50cmFuc2xhdGUoMCwgMC41LCAwKTtcblxuICAgIHRoaXMubWF0ZXJpYWwgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBhbHBoYVRlc3Q6IDAuMTIsXG4gICAgICBzaWRlOiBUSFJFRS5Gcm9udFNpZGUsXG4gICAgICBkZXB0aFdyaXRlOiB0cnVlLFxuICAgIH0pO1xuXG4gICAgdGhpcy5tZXNoID0gbmV3IFRIUkVFLk1lc2goZ2VvbSwgdGhpcy5tYXRlcmlhbCk7XG4gICAgdGhpcy5tZXNoLmNhc3RTaGFkb3cgPSBmYWxzZTtcbiAgICB0aGlzLm1lc2gucmVjZWl2ZVNoYWRvdyA9IGZhbHNlO1xuICAgIHRoaXMuZ3JvdXAuYWRkKHRoaXMubWVzaCk7XG5cbiAgICB0aGlzLnNldEJvd2xlcignY2xhc3NpYycpO1xuICAgIHRoaXMuZ3JvdXAucG9zaXRpb24uc2V0KDAsIDAuMDA1LCB0aGlzLmJhc2VaKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0TWFuaWZlc3QoaWQ6IEJvd2xlcklkKTogQ2hhcmFjdGVyU3ByaXRlQ29uZmlnIHtcbiAgICByZXR1cm4gQ0hBUkFDVEVSU1tpZF0uc3ByaXRlO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kTWFwKHRleDogVEhSRUUuVGV4dHVyZSk6IHZvaWQge1xuICAgIGNvbnN0IGhhZE1hcCA9IHRoaXMubWF0ZXJpYWwubWFwICE9PSBudWxsO1xuICAgIGlmICh0aGlzLm1hdGVyaWFsLm1hcCAhPT0gdGV4KSB7XG4gICAgICB0aGlzLm1hdGVyaWFsLm1hcCA9IHRleDtcbiAgICAgIC8vIE9ubHkgcmVjb21waWxlIHNoYWRlciB3aGVuIHRyYW5zaXRpb25pbmcgZnJvbSBudWxsIC0+IFRleHR1cmVcbiAgICAgIGlmICghaGFkTWFwKSB7XG4gICAgICAgIHRoaXMubWF0ZXJpYWwubmVlZHNVcGRhdGUgPSB0cnVlO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0T3JMb2FkSWRsZShpZDogQm93bGVySWQpOiBUSFJFRS5UZXh0dXJlIHtcbiAgICBsZXQgZW50cnkgPSB0aGlzLnRleHR1cmVzLmdldChpZCk7XG4gICAgaWYgKCFlbnRyeSkge1xuICAgICAgZW50cnkgPSB7fTtcbiAgICAgIHRoaXMudGV4dHVyZXMuc2V0KGlkLCBlbnRyeSk7XG4gICAgfVxuICAgIGlmICghZW50cnkuaWRsZSkge1xuICAgICAgY29uc3QgbSA9IHRoaXMuZ2V0TWFuaWZlc3QoaWQpO1xuICAgICAgY29uc3QgaWRsZVRleCA9IHRoaXMudGV4dHVyZUxvYWRlci5sb2FkKG0uaWRsZVBhdGgsIChsb2FkZWQpID0+IHtcbiAgICAgICAgLy8gR3VhcmQgYWdhaW5zdCBzdGFsZSBhc3luYyBsb2FkIGNvbXBsZXRpbmcgYWZ0ZXIgcmV0YWluT25seSgpIGV2aWN0ZWQgdGhpcyBjaGFyYWN0ZXJcbiAgICAgICAgY29uc3QgY3VycmVudCA9IHRoaXMudGV4dHVyZXMuZ2V0KGlkKTtcbiAgICAgICAgaWYgKCFjdXJyZW50IHx8IGN1cnJlbnQuaWRsZSAhPT0gbG9hZGVkKSB7XG4gICAgICAgICAgbG9hZGVkLmRpc3Bvc2UoKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY3VycmVudC5pZGxlUmVhZHkgPSB0cnVlO1xuICAgICAgICB0aGlzLm9uSW5pdFRleHR1cmU/Lihsb2FkZWQpO1xuICAgICAgICBpZiAodGhpcy5jdXJyZW50SWQgPT09IGlkICYmIHRoaXMuYW5pbVN0YXRlID09PSAnaWRsZScpIHtcbiAgICAgICAgICB0aGlzLmJpbmRNYXAobG9hZGVkKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm9uVGV4dHVyZUxvYWRlZD8uKCk7XG4gICAgICB9KTtcbiAgICAgIGlkbGVUZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgICAgaWRsZVRleC5nZW5lcmF0ZU1pcG1hcHMgPSBmYWxzZTtcbiAgICAgIGlkbGVUZXgubWluRmlsdGVyID0gVEhSRUUuTGluZWFyRmlsdGVyO1xuICAgICAgaWRsZVRleC5tYWdGaWx0ZXIgPSBUSFJFRS5MaW5lYXJGaWx0ZXI7XG4gICAgICBpZGxlVGV4LmFuaXNvdHJvcHkgPSAxO1xuICAgICAgZW50cnkuaWRsZSA9IGlkbGVUZXg7XG4gICAgfVxuICAgIHJldHVybiBlbnRyeS5pZGxlO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRPckxvYWRUaHJvd1NoZWV0KGlkOiBCb3dsZXJJZCk6IFRIUkVFLlRleHR1cmUge1xuICAgIGxldCBlbnRyeSA9IHRoaXMudGV4dHVyZXMuZ2V0KGlkKTtcbiAgICBpZiAoIWVudHJ5KSB7XG4gICAgICBlbnRyeSA9IHt9O1xuICAgICAgdGhpcy50ZXh0dXJlcy5zZXQoaWQsIGVudHJ5KTtcbiAgICB9XG4gICAgaWYgKCFlbnRyeS50aHJvd1NoZWV0KSB7XG4gICAgICBjb25zdCBtID0gdGhpcy5nZXRNYW5pZmVzdChpZCk7XG4gICAgICBjb25zdCBzaGVldFRleCA9IHRoaXMudGV4dHVyZUxvYWRlci5sb2FkKG0udGhyb3dTaGVldFBhdGgsIChsb2FkZWQpID0+IHtcbiAgICAgICAgLy8gR3VhcmQgYWdhaW5zdCBzdGFsZSBhc3luYyBsb2FkIGNvbXBsZXRpbmcgYWZ0ZXIgcmV0YWluT25seSgpIGV2aWN0ZWQgdGhpcyBjaGFyYWN0ZXJcbiAgICAgICAgY29uc3QgY3VycmVudCA9IHRoaXMudGV4dHVyZXMuZ2V0KGlkKTtcbiAgICAgICAgaWYgKCFjdXJyZW50IHx8IGN1cnJlbnQudGhyb3dTaGVldCAhPT0gbG9hZGVkKSB7XG4gICAgICAgICAgbG9hZGVkLmRpc3Bvc2UoKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY3VycmVudC50aHJvd1NoZWV0UmVhZHkgPSB0cnVlO1xuICAgICAgICB0aGlzLm9uSW5pdFRleHR1cmU/Lihsb2FkZWQpO1xuICAgICAgICAvLyBJZiB3ZSBhcmUgY3VycmVudGx5IG1pZC13aW5kdXAvdGhyb3cgd2FpdGluZyBvbiB0aGlzIHNoZWV0LCBzd2FwIGl0IGluIGNsZWFubHkgbm93XG4gICAgICAgIGlmICh0aGlzLmN1cnJlbnRJZCA9PT0gaWQgJiYgdGhpcy5hbmltU3RhdGUgIT09ICdpZGxlJykge1xuICAgICAgICAgIHRoaXMuYmluZE1hcChsb2FkZWQpO1xuICAgICAgICAgIGNvbnN0IGggPSB0aGlzLmdldE1hbmlmZXN0KGlkKS5zcHJpdGVIZWlnaHRNZXRlcnM7XG4gICAgICAgICAgdGhpcy5tZXNoLnNjYWxlLnNldChoLCBoLCAxKTtcbiAgICAgICAgICB0aGlzLmFwcGx5U2hlZXRGcmFtZSh0aGlzLmN1cnJlbnRTaGVldEZyYW1lKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm9uVGV4dHVyZUxvYWRlZD8uKCk7XG4gICAgICB9KTtcbiAgICAgIHNoZWV0VGV4LmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICAgIHNoZWV0VGV4LmdlbmVyYXRlTWlwbWFwcyA9IGZhbHNlO1xuICAgICAgc2hlZXRUZXgubWluRmlsdGVyID0gVEhSRUUuTGluZWFyRmlsdGVyO1xuICAgICAgc2hlZXRUZXgubWFnRmlsdGVyID0gVEhSRUUuTGluZWFyRmlsdGVyO1xuICAgICAgc2hlZXRUZXguYW5pc290cm9weSA9IDE7XG4gICAgICBzaGVldFRleC53cmFwUyA9IFRIUkVFLkNsYW1wVG9FZGdlV3JhcHBpbmc7XG4gICAgICBzaGVldFRleC53cmFwVCA9IFRIUkVFLkNsYW1wVG9FZGdlV3JhcHBpbmc7XG4gICAgICBzaGVldFRleC5yZXBlYXQuc2V0KDEgLyBtLnNoZWV0Q29scywgMSAvIG0uc2hlZXRSb3dzKTtcbiAgICAgIGVudHJ5LnRocm93U2hlZXQgPSBzaGVldFRleDtcbiAgICB9XG4gICAgcmV0dXJuIGVudHJ5LnRocm93U2hlZXQ7XG4gIH1cblxuICAvKiogUHJlbG9hZCBpZGxlIGFuZCB0aHJvdyBzcHJpdGVzaGVldCBmb3IgdGhlIHNwZWNpZmllZCBib3dsZXIgb24gZGVtYW5kLiAqL1xuICBwdWJsaWMgcHJlbG9hZFRocm93U2hlZXQoaWQ6IEJvd2xlcklkKTogdm9pZCB7XG4gICAgdGhpcy5nZXRPckxvYWRJZGxlKGlkKTtcbiAgICB0aGlzLmdldE9yTG9hZFRocm93U2hlZXQoaWQpO1xuICB9XG5cbiAgLyoqIERpc3Bvc2UgR1BVIHRleHR1cmVzIGZvciBjaGFyYWN0ZXJzIG5vdCBwYXJ0aWNpcGF0aW5nIGluIHRoZSBjdXJyZW50IG1hdGNoLiAqL1xuICBwdWJsaWMgcmV0YWluT25seShhY3RpdmVJZHM6IEJvd2xlcklkW10pOiB2b2lkIHtcbiAgICBjb25zdCBrZWVwID0gbmV3IFNldDxCb3dsZXJJZD4oYWN0aXZlSWRzKTtcbiAgICBmb3IgKGNvbnN0IFtpZCwgZW50cnldIG9mIHRoaXMudGV4dHVyZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoa2VlcC5oYXMoaWQpKSBjb250aW51ZTtcbiAgICAgIGlmIChlbnRyeS5pZGxlKSB7XG4gICAgICAgIGlmICh0aGlzLm1hdGVyaWFsLm1hcCA9PT0gZW50cnkuaWRsZSkge1xuICAgICAgICAgIHRoaXMubWF0ZXJpYWwubWFwID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgICBlbnRyeS5pZGxlLmRpc3Bvc2UoKTtcbiAgICAgICAgZW50cnkuaWRsZSA9IHVuZGVmaW5lZDtcbiAgICAgICAgZW50cnkuaWRsZVJlYWR5ID0gZmFsc2U7XG4gICAgICB9XG4gICAgICBpZiAoZW50cnkudGhyb3dTaGVldCkge1xuICAgICAgICBpZiAodGhpcy5tYXRlcmlhbC5tYXAgPT09IGVudHJ5LnRocm93U2hlZXQpIHtcbiAgICAgICAgICB0aGlzLm1hdGVyaWFsLm1hcCA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgICAgZW50cnkudGhyb3dTaGVldC5kaXNwb3NlKCk7XG4gICAgICAgIGVudHJ5LnRocm93U2hlZXQgPSB1bmRlZmluZWQ7XG4gICAgICAgIGVudHJ5LnRocm93U2hlZXRSZWFkeSA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgdGhpcy50ZXh0dXJlcy5kZWxldGUoaWQpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRCb3dsZXIoaWQ6IEJvd2xlcklkKTogdm9pZCB7XG4gICAgdGhpcy5jdXJyZW50SWQgPSBpZDtcbiAgICB0aGlzLnNldEFuaW1TdGF0ZSgnaWRsZScpO1xuICB9XG5cbiAgcHVibGljIHNldFBvc2l0aW9uWCh4OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmdyb3VwLnBvc2l0aW9uLnggPSB4O1xuICB9XG5cbiAgcHVibGljIHNldEZhY2luZ0FuZ2xlKGFuZ2xlUmFkOiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBTdWJ0bGUgeWF3IHNvIHRoZSAyRCBib3dsZXIgdGlsdHMgc2xpZ2h0bHkgd2l0aCB0aGUgYWltIGFuZ2xlIHdoaWxlIHJlbWFpbmluZyByZWFkYWJsZVxuICAgIHRoaXMuZ3JvdXAucm90YXRpb24ueSA9IGFuZ2xlUmFkICogMC40NTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRPcGFjaXR5KG9wYWNpdHk6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNsYW1wZWQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBvcGFjaXR5KSk7XG4gICAgY29uc3QgdmlzID0gY2xhbXBlZCA+IDAuMDI7XG4gICAgaWYgKHRoaXMubWVzaC52aXNpYmxlICE9PSB2aXMpIHtcbiAgICAgIHRoaXMubWVzaC52aXNpYmxlID0gdmlzO1xuICAgIH1cbiAgICBpZiAoTWF0aC5hYnModGhpcy5tYXRlcmlhbC5vcGFjaXR5IC0gY2xhbXBlZCkgPiAwLjAwNCkge1xuICAgICAgdGhpcy5tYXRlcmlhbC5vcGFjaXR5ID0gY2xhbXBlZDtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0QW5pbVN0YXRlKHN0YXRlOiBCb3dsZXJBbmltU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLmFuaW1TdGF0ZSA9IHN0YXRlO1xuICAgIHRoaXMuYW5pbVRpbWUgPSAwO1xuICAgIGNvbnN0IG1hbmlmZXN0ID0gdGhpcy5nZXRNYW5pZmVzdCh0aGlzLmN1cnJlbnRJZCk7XG5cbiAgICBpZiAoc3RhdGUgPT09ICdpZGxlJykge1xuICAgICAgdGhpcy50aHJvd1Byb2dyZXNzID0gMDtcbiAgICAgIHRoaXMuZ3JvdXAucG9zaXRpb24ueiA9IHRoaXMuYmFzZVo7XG4gICAgICBjb25zdCBpZGxlVGV4ID0gdGhpcy5nZXRPckxvYWRJZGxlKHRoaXMuY3VycmVudElkKTtcbiAgICAgIHRoaXMuYmluZE1hcChpZGxlVGV4KTtcbiAgICAgIGNvbnN0IGggPSBtYW5pZmVzdC5zcHJpdGVIZWlnaHRNZXRlcnM7XG4gICAgICB0aGlzLm1lc2guc2NhbGUuc2V0KGggKiBtYW5pZmVzdC5pZGxlQXNwZWN0LCBoLCAxKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3Qgc2hlZXRUZXggPSB0aGlzLmdldE9yTG9hZFRocm93U2hlZXQodGhpcy5jdXJyZW50SWQpO1xuICAgICAgY29uc3QgZW50cnkgPSB0aGlzLnRleHR1cmVzLmdldCh0aGlzLmN1cnJlbnRJZCk7XG4gICAgICBjb25zdCBoID0gbWFuaWZlc3Quc3ByaXRlSGVpZ2h0TWV0ZXJzO1xuICAgICAgLy8gTmV2ZXIgYmluZCBhbiB1bmxvYWRlZCB0aHJvdyBzaGVldCAod2hpY2ggd291bGQgbWFrZSB0aGUgYm93bGVyIHZhbmlzaCk7IGtlZXAgaWRsZSB2aXNpYmxlIHVudGlsIHJlYWR5XG4gICAgICBpZiAoZW50cnk/LnRocm93U2hlZXRSZWFkeSkge1xuICAgICAgICB0aGlzLmJpbmRNYXAoc2hlZXRUZXgpO1xuICAgICAgICB0aGlzLm1lc2guc2NhbGUuc2V0KGgsIGgsIDEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgaWRsZVRleCA9IHRoaXMuZ2V0T3JMb2FkSWRsZSh0aGlzLmN1cnJlbnRJZCk7XG4gICAgICAgIHRoaXMuYmluZE1hcChpZGxlVGV4KTtcbiAgICAgICAgdGhpcy5tZXNoLnNjYWxlLnNldChoICogbWFuaWZlc3QuaWRsZUFzcGVjdCwgaCwgMSk7XG4gICAgICB9XG4gICAgICBpZiAoc3RhdGUgPT09ICd3aW5kdXAnKSB7XG4gICAgICAgIHRoaXMuYXBwbHlTaGVldEZyYW1lKDEpO1xuICAgICAgfSBlbHNlIGlmIChzdGF0ZSA9PT0gJ3Rocm93Jykge1xuICAgICAgICB0aGlzLnRocm93U3RhcnRaID0gdGhpcy5ncm91cC5wb3NpdGlvbi56O1xuICAgICAgICB0aGlzLmFwcGx5U2hlZXRGcmFtZSgxMCk7XG4gICAgICB9IGVsc2UgaWYgKHN0YXRlID09PSAnZm9sbG93dGhyb3VnaCcpIHtcbiAgICAgICAgY29uc3QgZW5kRnJhbWUgPSBtYW5pZmVzdC50aHJvd0VuZEZyYW1lID8/IG1hbmlmZXN0LmZyYW1lQ291bnQgLSAyO1xuICAgICAgICB0aGlzLmFwcGx5U2hlZXRGcmFtZShlbmRGcmFtZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldFBlbmR1bHVtUGhhc2Uobm9ybWFsaXplZFBvd2VyOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5hbmltU3RhdGUgIT09ICd3aW5kdXAnKSByZXR1cm47XG4gICAgLy8gTWFwIHBlbmR1bHVtIGJhY2tzd2luZyAwLi4xIHRvIGZyYW1lcyAxLi4xMCBvZiB0aGUgdGhyb3cgc3ByaXRlc2hlZXRcbiAgICBjb25zdCBmcmFtZSA9IE1hdGgubWluKDEwLCBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKDEgKyBub3JtYWxpemVkUG93ZXIgKiA5KSkpO1xuICAgIHRoaXMuYXBwbHlTaGVldEZyYW1lKGZyYW1lKTtcbiAgICAvLyBTdWJ0bGUgYXBwcm9hY2ggc3RlcCBmb3J3YXJkIGFzIHBlbmR1bHVtIGJ1aWxkc1xuICAgIHRoaXMuZ3JvdXAucG9zaXRpb24ueiA9IHRoaXMuYmFzZVogLSBub3JtYWxpemVkUG93ZXIgKiAwLjQ1O1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgbWFuaWZlc3QgPSB0aGlzLmdldE1hbmlmZXN0KHRoaXMuY3VycmVudElkKTtcbiAgICBpZiAodGhpcy5hbmltU3RhdGUgPT09ICdpZGxlJykge1xuICAgICAgdGhpcy5hbmltVGltZSArPSBkdDtcbiAgICAgIC8vIFN1YnRsZSBicmVhdGhpbmcgbW90aW9uIG9uIGlkbGUgc3RhbmNlXG4gICAgICBjb25zdCBicmVhdGhlID0gMS4wICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDIuNCkgKiAwLjAxMjtcbiAgICAgIGNvbnN0IGggPSBtYW5pZmVzdC5zcHJpdGVIZWlnaHRNZXRlcnM7XG4gICAgICB0aGlzLm1lc2guc2NhbGUuc2V0KGggKiBtYW5pZmVzdC5pZGxlQXNwZWN0LCBoICogYnJlYXRoZSwgMSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmFuaW1TdGF0ZSA9PT0gJ3Rocm93Jykge1xuICAgICAgdGhpcy5hbmltVGltZSArPSBkdDtcbiAgICAgIC8vIFBsYXkgZm9yd2FyZCBkZWxpdmVyeSBmcmFtZXMgKDEwIC4uIGVuZEZyYW1lKSBvdmVyIH4wLjY1c1xuICAgICAgY29uc3Qgc3RhcnRGcmFtZSA9IDEwO1xuICAgICAgY29uc3QgZW5kRnJhbWUgPSBtYW5pZmVzdC50aHJvd0VuZEZyYW1lID8/IG1hbmlmZXN0LmZyYW1lQ291bnQgLSAxO1xuICAgICAgY29uc3Qgc3BhbiA9IE1hdGgubWF4KDEsIGVuZEZyYW1lIC0gc3RhcnRGcmFtZSk7XG4gICAgICBjb25zdCBmcmFjID0gTWF0aC5taW4oMSwgdGhpcy5hbmltVGltZSAvIDAuNjUpO1xuICAgICAgdGhpcy50aHJvd1Byb2dyZXNzID0gZnJhYztcbiAgICAgIGNvbnN0IGZyYW1lID0gTWF0aC5taW4oZW5kRnJhbWUsIHN0YXJ0RnJhbWUgKyBNYXRoLmZsb29yKGZyYWMgKiBzcGFuKSk7XG4gICAgICB0aGlzLmFwcGx5U2hlZXRGcmFtZShmcmFtZSk7XG4gICAgICAvLyBTbGlkZSBzbW9vdGhseSB1cCB0byB0aGUgZm91bCBsaW5lICh6ID0gMC41NSkgZnJvbSBjdXJyZW50IHdpbmR1cCBaXG4gICAgICB0aGlzLmdyb3VwLnBvc2l0aW9uLnogPSBUSFJFRS5NYXRoVXRpbHMubGVycCh0aGlzLnRocm93U3RhcnRaLCAwLjU1LCBmcmFjKTtcbiAgICAgIGlmIChmcmFjID49IDEpIHtcbiAgICAgICAgdGhpcy5hbmltU3RhdGUgPSAnZm9sbG93dGhyb3VnaCc7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhcHBseVNoZWV0RnJhbWUoZnJhbWVJZHg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG1hbmlmZXN0ID0gdGhpcy5nZXRNYW5pZmVzdCh0aGlzLmN1cnJlbnRJZCk7XG4gICAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKG1hbmlmZXN0LmZyYW1lQ291bnQgLSAxLCBmcmFtZUlkeCkpO1xuICAgIHRoaXMuY3VycmVudFNoZWV0RnJhbWUgPSBjbGFtcGVkO1xuICAgIGNvbnN0IHNoZWV0VGV4ID0gdGhpcy50ZXh0dXJlcy5nZXQodGhpcy5jdXJyZW50SWQpPy50aHJvd1NoZWV0O1xuICAgIGlmICghc2hlZXRUZXgpIHJldHVybjtcbiAgICBjb25zdCBjb2wgPSBjbGFtcGVkICUgbWFuaWZlc3Quc2hlZXRDb2xzO1xuICAgIGNvbnN0IHJvdyA9IE1hdGguZmxvb3IoY2xhbXBlZCAvIG1hbmlmZXN0LnNoZWV0Q29scyk7XG4gICAgLy8gVGhyZWUuanMgVVYgb3JpZ2luIGlzIGJvdHRvbS1sZWZ0LCBzcHJpdGVzaGVldCByb3dzIGFyZSB0b3AtdG8tYm90dG9tXG4gICAgY29uc3QgdSA9IGNvbCAvIG1hbmlmZXN0LnNoZWV0Q29scztcbiAgICBjb25zdCB2ID0gMSAtIChyb3cgKyAxKSAvIG1hbmlmZXN0LnNoZWV0Um93cztcbiAgICBzaGVldFRleC5vZmZzZXQuc2V0KHUsIHYpO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBCb3dsZXJJZCwgQ2hhcmFjdGVyUHJvZmlsZSB9IGZyb20gJy4uL3R5cGVzJztcblxuLyoqXG4gKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gKiBcdTMwQURcdTMwRTNcdTMwRTlcdTMwQUZcdTMwQkZcdTMwRkNcdTMwQzdcdTMwRkNcdTMwQkZcdTRFMkRcdTU5MkVcdTdCQTFcdTc0MDZcdTMwRDVcdTMwQTFcdTMwQTRcdTMwRUIgKENlbnRyYWwgQ2hhcmFjdGVyIENvbmZpZ3VyYXRpb24pXG4gKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gKiBcdTMwQURcdTMwRTNcdTMwRTlcdTMwQUZcdTMwQkZcdTMwRkNcdTMwNkVcdTU0MERcdTUyNERcdTMwRkJcdTMwQkZcdTMwQTRcdTMwRDdcdTMwRkJcdThBQUNcdTY2MEVcdTY1ODdcdTMwRkJcdTMwQjlcdTMwQzZcdTMwRkNcdTMwQkZcdTMwQjlcdTMwRkJcdTMwQkJcdTMwRUFcdTMwRDVcdTMwRkJcdTc1M0JcdTUwQ0ZcdTMwRDFcdTMwQjlcdTMwOTJcdTMwNTlcdTMwNzlcdTMwNjZcbiAqIFx1MzA1M1x1MzA1M1x1MzA2N1x1NEUwMFx1NTE0M1x1N0JBMVx1NzQwNlx1MzA1N1x1MzA2Nlx1MzA0NFx1MzA3RVx1MzA1OVx1MzAwMlxuICpcbiAqIFx1MzAxMERMXHU1RjhDXHUzMDZCXHUzMEQzXHUzMEVCXHUzMEM5XHUzMDZBXHUzMDU3XHUzMDY3XHU3QzIxXHU1MzU4XHUzMDZCXHUzMEFCXHUzMEI5XHUzMEJGXHUzMERFXHUzMEE0XHUzMEJBXHUzMDU5XHUzMDhCXHU2NUI5XHU2Q0Q1XHUzMDExXG4gKiAgIGBhc3NldHMvY2hhcmFjdGVycy5qc29uYCBcdTMwOTJcdTMwQzZcdTMwQURcdTMwQjlcdTMwQzhcdTMwQThcdTMwQzdcdTMwQTNcdTMwQkZcdTMwNjdcdTdERThcdTk2QzZcdTMwNTdcdTMwMDFcbiAqICAgYGFzc2V0cy9zcHJpdGVzL2Jvd2xlcnMvPFx1MzBBRFx1MzBFM1x1MzBFOUlEPi9gIFx1NTE4NVx1MzA2RVBOR1x1NzUzQlx1NTBDRlx1MzA5Mlx1NURFRVx1MzA1N1x1NjZGRlx1MzA0OFx1MzA4Qlx1MzA2MFx1MzA1MVx1MzA2N1xuICogICBcdTMwQjJcdTMwRkNcdTMwRTBcdTMwNkJcdTUzNzNcdTVFQTdcdTMwNkJcdTUzQ0RcdTY2MjBcdTMwNTVcdTMwOENcdTMwN0VcdTMwNTlcdUZGMDFcdUZGMDhcdThBNzNcdTMwNTdcdTMwNDRcdTYyNEJcdTk4MDZcdTMwNkYgUkVBRE1FLm1kIFx1MzA5Mlx1NTNDMlx1NzE2N1x1RkYwOVxuICpcbiAqIFx1MzAxMFR5cGVTY3JpcHRcdTMwQkRcdTMwRkNcdTMwQjlcdTMwNEJcdTMwODlcdTdERThcdTk2QzZcdTMwNTlcdTMwOEJcdTU4MzRcdTU0MDhcdTMwMTFcbiAqICAgXHUzMDUzXHUzMDZFXHUzMEQ1XHUzMEExXHUzMEE0XHUzMEVCIChgc3JjL2RhdGEvY2hhcmFjdGVycy50c2ApIFx1MzA5Mlx1N0RFOFx1OTZDNlx1MzA1N1x1MzA2NiBgcGYtYnVpbGRgIFx1MzA5Mlx1NUI5Rlx1ODg0Q1x1MzA1N1x1MzA2Nlx1MzA0Rlx1MzA2MFx1MzA1NVx1MzA0NFx1MzAwMlxuICogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICovXG5cbmV4cG9ydCBjb25zdCBERUZBVUxUX0NIQVJBQ1RFUlM6IFJlY29yZDxCb3dsZXJJZCwgQ2hhcmFjdGVyUHJvZmlsZT4gPSB7XG4gIGNsYXNzaWM6IHtcbiAgICBpZDogJ2NsYXNzaWMnLFxuICAgIG5hbWVKYTogJ1x1ODRCQ1x1NEU5NSBcdTMwQkZcdTMwQUZcdTMwQzgnLFxuICAgIHNob3J0TmFtZUphOiAnXHUzMEJGXHUzMEFGXHUzMEM4JyxcbiAgICB0eXBlSWQ6ICdjb250cm9sJyxcbiAgICB0eXBlTGFiZWxKYTogJ1x1MzBCM1x1MzBGM1x1MzBDOFx1MzBFRFx1MzBGQ1x1MzBFQlx1NTc4QicsXG4gICAgY3V0SW5QaHJhc2VKYTogJ1x1N0NCRVx1NUJDNlx1MzBFQVx1MzBFQVx1MzBGQ1x1MzBCOVx1RkYwMScsXG4gICAgdHJhaXRUaXRsZUphOiAnXHU3Q0JFXHU1QkM2XHUzMEIzXHUzMEYzXHUzMEM4XHUzMEVEXHUzMEZDXHUzMEVCJyxcbiAgICB0cmFpdERlc2NKYTpcbiAgICAgICdcdTYzMkZcdTMwOEFcdTVCNTBcdUZGMDZcdTMwRUFcdTMwRUFcdTMwRkNcdTMwQjlcdTMwQjJcdTMwRkNcdTMwQjhcdTMwNENcdTdERTlcdTMwODRcdTMwNEJcdTMwNjdcdTRFMkRcdTU5MkVcdTMwQjRcdTMwRkNcdTMwRUJcdTMwQzlcdTMwOTJcdTcyRDlcdTMwNDRcdTMwODRcdTMwNTlcdTMwNEZcdTMwMDFcdTYyOTVcdTc0MDNcdTMwRDZcdTMwRUNcdTMwODJcdTY3MDBcdTVDMEZcdTk2NTBcdTMwMDJcdTVCODlcdTVCOUFcdTYxMUZcdTYyOUNcdTdGQTRcdTMwNkVcdTdDQkVcdTVCQzZcdTZEM0VcdUZGMDEnLFxuICAgIGJhbGxJZDogJ2FtZXRoeXN0JyxcbiAgICBiYWxsTGFiZWxKYTogJ1x1MzBBRVx1MzBFM1x1MzBFOVx1MzBBRlx1MzBCN1x1MzBGQ1x1RkYwODE1XHUzMEREXHUzMEYzXHUzMEM5XHVGRjA5JyxcbiAgICBhY2NlbnRIZXg6ICcjYTc4YmZhJyxcbiAgICBhY2NlbnRHbG93OiAncmdiYSgxNjcsIDEzOSwgMjUwLCAwLjQ1KScsXG4gICAgZnVsbGJvZHlQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvYm93bGVycy9jbGFzc2ljL2Z1bGxib2R5LnBuZycsXG4gICAgZnJvbnRUaHJvd1BhdGg6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL2NsYXNzaWMvZnJvbnRfdGhyb3cucG5nJyxcbiAgICBleHByZXNzaW9uc1BhdGg6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL2NsYXNzaWMvZXhwcmVzc2lvbnNfNHgxLnBuZycsXG4gICAgc3ByaXRlOiB7XG4gICAgICBmb2xkZXI6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL2NsYXNzaWMnLFxuICAgICAgaWRsZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL2NsYXNzaWMvaWRsZS5wbmcnLFxuICAgICAgdGhyb3dTaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL2NsYXNzaWMvdGhyb3dfc2hlZXRfOHg0LnBuZycsXG4gICAgICBzaGVldENvbHM6IDgsXG4gICAgICBzaGVldFJvd3M6IDQsXG4gICAgICBmcmFtZUNvdW50OiAyOSxcbiAgICAgIGZwczogMTIsXG4gICAgICBpZGxlQXNwZWN0OiAyNTYgLyA1MTIsXG4gICAgICBzcHJpdGVIZWlnaHRNZXRlcnM6IDEuNzIsXG4gICAgfSxcbiAgICBzdGF0czogeyBwb3dlcjogMywgc3BlZWQ6IDMsIGN1cnZlOiAzLCBjb250cm9sOiA1IH0sXG4gICAgdHJhaXRzOiB7XG4gICAgICBiYWxsRGVuc2l0eTogMTI1MCxcbiAgICAgIHNwZWVkTXVsdDogMC45NixcbiAgICAgIGhvb2tNdWx0OiAxLjAsXG4gICAgICBiYWNrZW5kU3RhcnRaOiAtOS41LFxuICAgICAgZ2F1Z2VTcGVlZE11bHQ6IDAuNzgsXG4gICAgICByZWxlYXNlRXJyTXVsdDogMC41OCxcbiAgICAgIHBpbkltcGFjdEJvb3N0OiAxLjAsXG4gICAgfSxcbiAgICBxdW90ZXM6IHtcbiAgICAgIHN0YXJ0OiAnXHUzMDBDXHU4NDNEXHUzMDYxXHU3NzQwXHUzMDQ0XHUzMDVGXHU1MkREXHU4Q0EwXHUzMDkyXHUzMDU3XHUzMDg4XHUzMDQ2XHUzMDAyXHU1MEQ1XHUzMDZFXHUzMEIzXHUzMEYzXHUzMEM4XHUzMEVEXHUzMEZDXHUzMEVCXHUzMDAxXHU4OThCXHUzMDVCXHUzMDY2XHUzMDQyXHUzMDUyXHUzMDhCXHUzMDg4XHUzMDAyXHUzMDBEJyxcbiAgICAgIHBsYXllclN0cmlrZTogJ1x1MzAwQ1x1MzA2QVx1MzA2M1x1MjAyNlx1MzA1RFx1MzA2RVx1MzBCM1x1MzBGQ1x1MzBCOVx1MzA5Mlx1NUI4Q1x1NzRBN1x1MzA2Qlx1OTAxQVx1MzA1OVx1MzA2QVx1MzA5M1x1MzA2Nlx1RkYwMVx1MzAwRCcsXG4gICAgICBwbGF5ZXJTcGFyZTogJ1x1MzAwQ1x1ODk4Qlx1NEU4Qlx1MzA2QVx1MzBCOVx1MzBEQVx1MzBBMlx1MzBBQlx1MzBEMFx1MzBGQ1x1MzA2MFx1MzA2RFx1MzAwMlx1NkNCOVx1NjVBRFx1MzA2N1x1MzA0RFx1MzA2QVx1MzA0NFx1MzA2QVx1MzAwMlx1MzAwRCcsXG4gICAgICBwbGF5ZXJHdXR0ZXI6ICdcdTMwMENcdTMwNEFcdTMwNjNcdTMwNjhcdTMwMDFcdTVDMTFcdTMwNTdcdTUyOUJcdTMwN0ZcdTMwNTlcdTMwNEVcdTMwNUZcdTMwN0ZcdTMwNUZcdTMwNDRcdTMwNjBcdTMwNkRcdTMwMDJcdTMwMEQnLFxuICAgICAgcGxheWVyTWlzczogJ1x1MzAwQ1x1NjBEQ1x1MzA1N1x1MzA0NFx1MzAwMVx1MzBENFx1MzBGM1x1MzA5Mlx1NTkxNlx1MzA1N1x1MzA1Rlx1MzA2RFx1MzAwMlx1NkIyMVx1MzA2Rlx1NTFCN1x1OTc1OVx1MzA2Qlx1MzA0NFx1MzA1M1x1MzA0Nlx1MzAwMlx1MzAwRCcsXG4gICAgICBjcHVTdHJpa2U6ICdcdTMwMENcdThBMDhcdTdCOTdcdTkwMUFcdTMwOEFcdUZGMDFcdTVCOENcdTc0QTdcdTMwNkFcdTMwRERcdTMwQjFcdTMwQzNcdTMwQzhcdTMwNjBcdTMwMDJcdTMwMEQnLFxuICAgICAgY3B1U3BhcmU6ICdcdTMwMENcdTMwODhcdTMwNTdcdTMwMDFcdTcyRDlcdTMwNDRcdTkwMUFcdTMwOEFcdTMwNkJcdTMwNTdcdTMwNjNcdTMwNEJcdTMwOEFcdTYyRkVcdTMwNDhcdTMwNUZcdTMwODhcdTMwMDJcdTMwMEQnLFxuICAgICAgY3B1R3V0dGVyOiAnXHUzMDBDXHUzMDU3XHUzMDdFXHUzMDYzXHUzMDVGXHUyMDI2XHUzMEVBXHUzMEVBXHUzMEZDXHUzMEI5XHUzMDRDXHU1QzExXHUzMDU3XHU2NUU5XHUzMDU5XHUzMDRFXHUzMDVGXHUzMDRCXHVGRjAxXHUzMDBEJyxcbiAgICAgIGNwdU1pc3M6ICdcdTMwMENcdTMwNDZcdTMwNjNcdTMwMDFcdTMwRDRcdTMwRjNcdTMwOTJcdTMwNEJcdTMwNTlcdTMwODFcdTMwNUZcdTMwNEJcdTIwMjZcdTYwRENcdTMwNTdcdTMwNDRcdTMwREZcdTMwQjlcdTMwNjBcdTMwMDJcdTMwMEQnLFxuICAgICAgY3B1TG93RnJhbWU6ICdcdTMwMENcdTMwNDZcdTMwRkNcdTMwOTNcdTMwMDFcdTMwRUNcdTMwRkNcdTMwRjNcdTMwNkVcdTMwQUFcdTMwQTRcdTMwRUJcdTU5MDlcdTUzMTZcdTMwOTJcdThBQURcdTMwN0ZcdTkwNTVcdTMwNDhcdTMwNUZcdTMwNkFcdTIwMjZcdTMwMEQnLFxuICAgICAgcGxheWVyV2luOiAnXHUzMDBDXHU1QjhDXHU2NTU3XHUzMDYwXHUzMDg4XHUzMDAyXHUzMEFEXHUzMERGXHUzMDZFXHU1Qjg5XHU1QjlBXHU2MTFGXHUzMDAxXHU2NzJDXHU1RjUzXHUzMDZCXHU4OThCXHU0RThCXHUzMDYwXHUzMDYzXHUzMDVGXHVGRjAxXHUzMDBEJyxcbiAgICAgIGNwdVdpbjogJ1x1MzAwQ1x1NTBENVx1MzA2RVx1NTJERFx1MzA2MVx1MzA2MFx1MzA2RFx1MzAwMlx1MzA0NFx1MzA0NFx1NTJERFx1OENBMFx1MzA2MFx1MzA2M1x1MzA1Rlx1MzAwMVx1MzA3RVx1MzA1Rlx1NjMxMVx1NjIyNlx1MzA1N1x1MzA2Nlx1MzA0Rlx1MzA4Q1x1MzA4OFx1MzAwMlx1MzAwRCcsXG4gICAgICBkcmF3OiAnXHUzMDBDXHU1NDBDXHU3MEI5XHUzMDY4XHUzMDZGXHUyMDI2XHVGRjAxXHUzMDRBXHU0RTkyXHUzMDQ0XHUzMDZCXHU0RTAwXHU2QjY5XHUzMDgyXHU4QjcyXHUzMDg5XHUzMDZBXHUzMDQ0XHU1NDBEXHU1MkREXHU4Q0EwXHUzMDYwXHUzMDYzXHUzMDVGXHUzMDZEXHVGRjAxXHUzMDBEJyxcbiAgICB9LFxuICB9LFxuICBjcmltc29uOiB7XG4gICAgaWQ6ICdjcmltc29uJyxcbiAgICBuYW1lSmE6ICdcdTdEMDVcdTU3Q0UgXHUzMEVDXHUzMEE0XHUzMEI4JyxcbiAgICBzaG9ydE5hbWVKYTogJ1x1MzBFQ1x1MzBBNFx1MzBCOCcsXG4gICAgdHlwZUlkOiAnc3BlZWQnLFxuICAgIHR5cGVMYWJlbEphOiAnXHUzMEI5XHUzMEQ0XHUzMEZDXHUzMEM5XHU1NzhCJyxcbiAgICBjdXRJblBocmFzZUphOiAnXHU1MjVCXHU5MDFGXHUzMEI5XHUzMEM4XHUzMEVDXHUzMEZDXHUzMEM4XHVGRjAxJyxcbiAgICB0cmFpdFRpdGxlSmE6ICdcdTY3MDBcdTkwMUZcdTMwRDZcdTMwRUNcdTMwQTRcdTMwQUYnLFxuICAgIHRyYWl0RGVzY0phOlxuICAgICAgJ1x1NTE2OFx1MzBBRFx1MzBFM1x1MzBFOVx1NjcwMFx1OTAxRlx1MzA2RVx1NTI1Qlx1OTAxRlx1NzQwM1x1MzA2OFx1OTJFRFx1MzA0NFx1MzBBRFx1MzBFQ1x1MzA0Q1x1NkI2Nlx1NTY2OFx1MzAwMlx1OUFEOFx1OTAxRlx1MzBCOVx1MzBBNFx1MzBGM1x1MzBCMFx1MzA5Mlx1NTIzNlx1MzA1N1x1MzA2Nlx1MzBENFx1MzBGM1x1MzA5Mlx1NEUwMFx1NkMxN1x1MzA2Qlx1NTQzOVx1MzA0RFx1OThEQlx1MzA3MFx1MzA1OVx1OTAxRlx1NjUzQlx1MzBCOVx1MzBDOFx1MzBFOVx1MzBBNFx1MzBBQlx1MzBGQ1x1RkYwMScsXG4gICAgYmFsbElkOiAnc2FwcGhpcmUnLFxuICAgIGJhbGxMYWJlbEphOiAnXHUzMEI1XHUzMEQ1XHUzMEExXHUzMEE0XHUzMEEyXHVGRjA4MTQuNVx1MzBERFx1MzBGM1x1MzBDOVx1RkYwOScsXG4gICAgYWNjZW50SGV4OiAnIzM4YmRmOCcsXG4gICAgYWNjZW50R2xvdzogJ3JnYmEoNTYsIDE4OSwgMjQ4LCAwLjQ1KScsXG4gICAgZnVsbGJvZHlQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvYm93bGVycy9jcmltc29uL2Z1bGxib2R5LnBuZycsXG4gICAgZnJvbnRUaHJvd1BhdGg6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL2NyaW1zb24vZnJvbnRfdGhyb3cucG5nJyxcbiAgICBleHByZXNzaW9uc1BhdGg6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL2NyaW1zb24vZXhwcmVzc2lvbnNfNHgxLnBuZycsXG4gICAgc3ByaXRlOiB7XG4gICAgICBmb2xkZXI6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL2NyaW1zb24nLFxuICAgICAgaWRsZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL2NyaW1zb24vaWRsZS5wbmcnLFxuICAgICAgdGhyb3dTaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL2NyaW1zb24vdGhyb3dfc2hlZXRfOHg0LnBuZycsXG4gICAgICBzaGVldENvbHM6IDgsXG4gICAgICBzaGVldFJvd3M6IDQsXG4gICAgICBmcmFtZUNvdW50OiAyOSxcbiAgICAgIGZwczogMTIsXG4gICAgICBpZGxlQXNwZWN0OiA1MTIgLyA1MTIsXG4gICAgICBzcHJpdGVIZWlnaHRNZXRlcnM6IDEuNzIsXG4gICAgfSxcbiAgICBzdGF0czogeyBwb3dlcjogNCwgc3BlZWQ6IDUsIGN1cnZlOiAzLCBjb250cm9sOiAzIH0sXG4gICAgdHJhaXRzOiB7XG4gICAgICBiYWxsRGVuc2l0eTogMTIxMCxcbiAgICAgIHNwZWVkTXVsdDogMS4xNixcbiAgICAgIGhvb2tNdWx0OiAwLjk1LFxuICAgICAgYmFja2VuZFN0YXJ0WjogLTEwLjUsXG4gICAgICBnYXVnZVNwZWVkTXVsdDogMS4xMixcbiAgICAgIHJlbGVhc2VFcnJNdWx0OiAxLjA0LFxuICAgICAgcGluSW1wYWN0Qm9vc3Q6IDEuMDYsXG4gICAgfSxcbiAgICBxdW90ZXM6IHtcbiAgICAgIHN0YXJ0OiAnXHUzMDBDXHUzMDY0XHUzMDQ0XHUzMDY2XHUzMDUzXHUzMDg5XHUzMDhDXHUzMDhCXHUzMDRCXHVGRjFGXHU0RkZBXHUzMDZFXHU1MjVCXHU5MDFGXHU3NDAzXHUzMDkyXHU4OThCXHUzMDVCXHUzMDY2XHUzMDg0XHUzMDhCXHUzMDAyXHUzMDBEJyxcbiAgICAgIHBsYXllclN0cmlrZTogJ1x1MzAwQ1x1MzA3Qlx1MzA0Nlx1MjAyNlx1MzA4NFx1MzA4Qlx1MzA1OFx1MzA4M1x1MzA2QVx1MzA0NFx1MzA0Qlx1RkYwMVx1OTc2Mlx1NzY3RFx1MzA0Rlx1MzA2QVx1MzA2M1x1MzA2Nlx1MzA0RFx1MzA1Rlx1MzA1Q1x1RkYwMVx1MzAwRCcsXG4gICAgICBwbGF5ZXJTcGFyZTogJ1x1MzAwQ1x1MzBDMVx1MzBDM1x1MzAwMVx1N0M5OFx1MzA4Qlx1MzA2QVx1MzAwMlx1NjBBQVx1MzA0Rlx1MzA2QVx1MzA0NFx1MzBBQlx1MzBEMFx1MzBGQ1x1MzA2MFx1MzAwMlx1MzAwRCcsXG4gICAgICBwbGF5ZXJHdXR0ZXI6ICdcdTMwMENcdTc1MThcdTMwNDRcdTMwNkFcdTMwMDJcdTMwNURcdTMwNkVcdTdBMEJcdTVFQTZcdTMwNThcdTMwODNcdTRGRkFcdTMwNkJcdTMwNkZcdTUyRERcdTMwNjZcdTMwNkFcdTMwNDRcdTMwNUNcdTMwMDJcdTMwMEQnLFxuICAgICAgcGxheWVyTWlzczogJ1x1MzAwQ1x1MzBENVx1MzBDM1x1MzAwMVx1NTkxNlx1MzA1N1x1MzA1Rlx1MzA2QVx1MzAwMlx1NzJEOVx1MzA0NFx1MzA0Q1x1NzUxOFx1MzA0Qlx1MzA2M1x1MzA1Rlx1MzA1Q1x1MzAwMlx1MzAwRCcsXG4gICAgICBjcHVTdHJpa2U6ICdcdTMwMENcdTMwRDVcdTMwQzNcdTMwMDFcdTMwQjlcdTMwRDRcdTMwRkNcdTMwQzlcdTMwNjdcdTdDODlcdTc4MTVcdTMwNjBcdUZGMDFcdTMwMEQnLFxuICAgICAgY3B1U3BhcmU6ICdcdTMwMENcdTMwNTNcdTMwNkVcdTdBMEJcdTVFQTZcdTMwMDFcdTkwMjBcdTRGNUNcdTMwODJcdTMwNkFcdTMwNDRcdTMwMDJcdTMwMEQnLFxuICAgICAgY3B1R3V0dGVyOiAnXHUzMDBDXHUzMEFGXHUzMEJEXHUzMEMzXHUyMDI2XHU1MjlCXHUzMDdGXHUzMDU5XHUzMDRFXHUzMDVGXHUzMDRCXHVGRjAxXHUzMDBEJyxcbiAgICAgIGNwdU1pc3M6ICdcdTMwMENcdTMwQzFcdTMwQzNcdTIwMjZcdTYyOUNcdTMwNTFcdTMwNUZcdTMwNEJcdUZGMDFcdTMwMEQnLFxuICAgICAgY3B1TG93RnJhbWU6ICdcdTMwMENcdTMwQzFcdTMwQzNcdTMwMDFcdTMwRDRcdTMwRjNcdTMwNENcdTdDOThcdTMwOEFcdTMwODRcdTMwNENcdTMwNjNcdTMwNUZcdTMwNkFcdTIwMjZcdTMwMEQnLFxuICAgICAgcGxheWVyV2luOiAnXHUzMDBDXHUyMDI2XHU4QThEXHUzMDgxXHUzMDhCXHUzMDg4XHUzMDAxXHUzMDRBXHU1MjREXHUzMDZFXHU1MkREXHUzMDYxXHUzMDYwXHUzMDAyXHU2QjIxXHUzMDZGXHUzMDgyXHUzMDYzXHUzMDY4XHU5MDFGXHUzMDQ0XHU3NDAzXHUzMDY3XHU2QzdBXHUzMDgxXHUzMDhCXHUzMDAyXHUzMDBEJyxcbiAgICAgIGNwdVdpbjogJ1x1MzAwQ1x1MzBENVx1MzBDM1x1MzAwMVx1NEZGQVx1MzA2RVx1MzBCOVx1MzBENFx1MzBGQ1x1MzBDOVx1MzA2Qlx1MzA2Rlx1OEZGRFx1MzA0NFx1MzA2NFx1MzA1MVx1MzA2QVx1MzA0Qlx1MzA2M1x1MzA1Rlx1MzA2QVx1MzAwMlx1NTE4RFx1NjIyNlx1MzA2Rlx1MzA0NFx1MzA2NFx1MzA2N1x1MzA4Mlx1NTNEN1x1MzA1MVx1MzA2Nlx1MzA4NFx1MzA4Qlx1MzAwMlx1MzAwRCcsXG4gICAgICBkcmF3OiAnXHUzMDBDXHU1RjE1XHUzMDREXHU1MjA2XHUzMDUxXHUzMDRCXHUyMDI2XHU5NzYyXHU3NjdEXHUzMDQ0XHUzMDAyXHU2QzdBXHU3NzQwXHUzMDZGXHU2QjIxXHUzMDZFXHUzMEIyXHUzMEZDXHUzMEUwXHUzMDY3XHUzMDY0XHUzMDUxXHUzMDg4XHUzMDQ2XHUzMDVDXHUzMDAyXHUzMDBEJyxcbiAgICB9LFxuICB9LFxuICByaXZhbDoge1xuICAgIGlkOiAncml2YWwnLFxuICAgIG5hbWVKYTogJ1x1OEM2QVx1ODE1NSBcdTMwQjFcdTMwRjNcdTMwQjgnLFxuICAgIHNob3J0TmFtZUphOiAnXHUzMEIxXHUzMEYzXHUzMEI4JyxcbiAgICB0eXBlSWQ6ICdwb3dlcicsXG4gICAgdHlwZUxhYmVsSmE6ICdcdTMwRDFcdTMwRUZcdTMwRkNcdTU3OEInLFxuICAgIGN1dEluUGhyYXNlSmE6ICdcdThDNkFcdTgxNTVcdTMwQjlcdTMwQzhcdTMwRTlcdTMwQTRcdTMwQUZcdUZGMDEnLFxuICAgIHRyYWl0VGl0bGVKYTogJ1x1MzBEOFx1MzBEM1x1MzBGQ1x1MzBENFx1MzBGM1x1MzBBRFx1MzBFM1x1MzBFQVx1MzBGQycsXG4gICAgdHJhaXREZXNjSmE6XG4gICAgICAnMTZcdTMwRERcdTMwRjNcdTMwQzlcdTdEMUFcdTMwNkVcdTkxQ0RcdTkxQ0ZcdTMwRENcdTMwRkNcdTMwRUJcdTMwNjdcdTVGMzdcdTcwQzhcdTMwNkFcdTMwRDRcdTMwRjNcdTMwQTJcdTMwQUZcdTMwQjdcdTMwRTdcdTMwRjNcdUZGMDFcdTU5MUFcdTVDMTFcdTMwNkVcdTMwQkFcdTMwRUNcdTMwODJcdTU3MjdcdTUwMTJcdTc2ODRcdTMwNkFcdTMwRDFcdTMwRUZcdTMwRkNcdTMwNjdcdTVGM0VcdTMwNERcdTk4REJcdTMwNzBcdTMwNTlcdThDNkFcdTgxNTVcdTZEM0VcdUZGMDEnLFxuICAgIGJhbGxJZDogJ2VtZXJhbGQnLFxuICAgIGJhbGxMYWJlbEphOiAnXHUzMEE4XHUzMEUxXHUzMEU5XHUzMEVCXHUzMEM5XHVGRjA4MTZcdTMwRERcdTMwRjNcdTMwQzlcdUZGMDknLFxuICAgIGFjY2VudEhleDogJyMyZWM0YjYnLFxuICAgIGFjY2VudEdsb3c6ICdyZ2JhKDQ2LCAxOTYsIDE4MiwgMC40NSknLFxuICAgIGZ1bGxib2R5UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2Jvd2xlcnMvcml2YWwvZnVsbGJvZHkucG5nJyxcbiAgICBmcm9udFRocm93UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2Jvd2xlcnMvcml2YWwvZnJvbnRfdGhyb3cucG5nJyxcbiAgICBleHByZXNzaW9uc1BhdGg6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL3JpdmFsL2V4cHJlc3Npb25zXzR4MS5wbmcnLFxuICAgIHNwcml0ZToge1xuICAgICAgZm9sZGVyOiAnYXNzZXRzL3Nwcml0ZXMvYm93bGVycy9yaXZhbCcsXG4gICAgICBpZGxlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2Jvd2xlcnMvcml2YWwvaWRsZS5wbmcnLFxuICAgICAgdGhyb3dTaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL3JpdmFsL3Rocm93X3NoZWV0Xzh4NC5wbmcnLFxuICAgICAgc2hlZXRDb2xzOiA4LFxuICAgICAgc2hlZXRSb3dzOiA0LFxuICAgICAgZnJhbWVDb3VudDogMjgsXG4gICAgICBmcHM6IDEyLFxuICAgICAgaWRsZUFzcGVjdDogMjU2IC8gNTEyLFxuICAgICAgc3ByaXRlSGVpZ2h0TWV0ZXJzOiAxLjc2LFxuICAgICAgdGhyb3dFbmRGcmFtZTogMjIsXG4gICAgfSxcbiAgICBzdGF0czogeyBwb3dlcjogNSwgc3BlZWQ6IDQsIGN1cnZlOiAyLCBjb250cm9sOiAzIH0sXG4gICAgdHJhaXRzOiB7XG4gICAgICBiYWxsRGVuc2l0eTogMTU4MCxcbiAgICAgIHNwZWVkTXVsdDogMS4wNCxcbiAgICAgIGhvb2tNdWx0OiAwLjkyLFxuICAgICAgYmFja2VuZFN0YXJ0WjogLTkuOCxcbiAgICAgIGdhdWdlU3BlZWRNdWx0OiAxLjAzLFxuICAgICAgcmVsZWFzZUVyck11bHQ6IDEuMDgsXG4gICAgICBwaW5JbXBhY3RCb29zdDogMS4yOCxcbiAgICB9LFxuICAgIHF1b3Rlczoge1xuICAgICAgc3RhcnQ6ICdcdTMwMENcdTUyRERcdThDQTBcdTMwNjBcdUZGMDFcdTRGRkFcdTMwNkVcdThDNkFcdTgxNTVcdTMwQjlcdTMwQzhcdTMwRTlcdTMwQTRcdTMwQUZcdTMwMDFcdTg5OEJcdTMwNUJcdTMwNjZcdTMwODRcdTMwOEJcdTMwNUNcdUZGMDFcdTMwMEQnLFxuICAgICAgcGxheWVyU3RyaWtlOiAnXHUzMDBDXHUzMDQ2XHUzMDhGXHUzMDYzXHUzMDAxXHUzMERFXHUzMEI4XHUzMDRCXHUzMDg4XHVGRjAxXHVGRjFGXHU1QjhDXHU3NEE3XHUzMDZBXHUzMEREXHUzMEIxXHUzMEMzXHUzMEM4XHUzMDU4XHUzMDgzXHUzMDZBXHUzMDQ0XHUzMDRCXHVGRjAxXHUzMDBEJyxcbiAgICAgIHBsYXllclNwYXJlOiAnXHUzMDBDXHUzMDRGXHUzMDYzXHUzMDAxXHUzMDU3XHUzMDc2XHUzMDY4XHUzMDQ0XHUzMDZBXHVGRjAxXHUzMDYxXHUzMDgzXHUzMDkzXHUzMDY4XHU2MkZFXHUzMDYzXHUzMDY2XHUzMDRGXHUzMDhCXHUzMDRCXHVGRjAxXHUzMDBEJyxcbiAgICAgIHBsYXllckd1dHRlcjogJ1x1MzAwQ1x1MzA0QVx1MzA2M1x1MzA2OFx1MzAwMVx1MzBBQ1x1MzBCRlx1MzBGQ1x1MzA0Qlx1RkYxRlx1N0RDQVx1NUYzNVx1MzA1N1x1MzA2Nlx1MzA4Qlx1MzA2RVx1MzA0Qlx1MzA4OFx1RkYwMVx1MzAwRCcsXG4gICAgICBwbGF5ZXJNaXNzOiAnXHUzMDBDXHUzMDRBXHUzMDYzXHUzMDY4XHUzMDAxXHUzMERGXHUzMEI5XHUzMDRCXHVGRjAxXHUzMEQ0XHUzMEYzXHUzMDkyXHU3RDIwXHU5MDFBXHUzMDhBXHUzMDU3XHUzMDYxXHUzMDdFXHUzMDYzXHUzMDVGXHUzMDZBXHVGRjAxXHUzMDBEJyxcbiAgICAgIGNwdVN0cmlrZTogJ1x1MzAwQ1x1MzA4OFx1MzA2M1x1MzA1N1x1MzA4M1x1MzA0Mlx1RkYwMVx1MzA1M1x1MzA4Q1x1MzA0Q1x1NEZGQVx1MzA2RVx1NUI5Rlx1NTI5Qlx1MzA2MFx1MzA1Q1x1RkYwMVx1MzAwRCcsXG4gICAgICBjcHVTcGFyZTogJ1x1MzAwQ1x1MzA3NVx1MzA0NVx1MzAwMVx1MzA0RFx1MzA2M1x1MzA2MVx1MzA4QVx1MzBBQlx1MzBEMFx1MzBGQ1x1MzA1N1x1MzA1Rlx1MzA1Q1x1RkYwMVx1MzAwRCcsXG4gICAgICBjcHVHdXR0ZXI6ICdcdTMwMENcdTMwNkFcdTMwNjNcdTIwMjZcdUZGMDFcdUZGMUZcdTYyNEJcdTMwNENcdTZFRDFcdTMwNjNcdTMwNUZcdTMwNjBcdTMwNTFcdTMwNjBcdTMwNUVcdUZGMDFcdTMwMEQnLFxuICAgICAgY3B1TWlzczogJ1x1MzAwQ1x1MzA0Nlx1MzA4Rlx1MzA2M1x1MzAwMVx1MzBENFx1MzBGM1x1MzA5Mlx1NTkxNlx1MzA1N1x1MzA2MVx1MzA3RVx1MzA2M1x1MzA1Rlx1MjAyNlx1RkYwMVx1MzAwRCcsXG4gICAgICBjcHVMb3dGcmFtZTogJ1x1MzAwQ1x1MzA2MVx1MzA0Rlx1MzA1N1x1MzA4N1x1MzA0Nlx1MjAyNlx1MzBFQ1x1MzBGQ1x1MzBGM1x1MzA2RVx1MzBBQVx1MzBBNFx1MzBFQlx1MzA0Q1x1OEFBRFx1MzA4MVx1MzA2QVx1MzA0Qlx1MzA2M1x1MzA1Rlx1RkYwMVx1MzAwRCcsXG4gICAgICBwbGF5ZXJXaW46ICdcdTMwMENcdTMwNEZcdTMwNURcdTMwNjNcdTMwMDFcdTVCOENcdTUxNjhcdTMwNkJcdTMwODRcdTMwODlcdTMwOENcdTMwNUZcdTMwNUNcdTIwMjZcdUZGMDFcdTZCMjFcdTMwNkZcdTdENzZcdTVCRkVcdTMwRUFcdTMwRDlcdTMwRjNcdTMwQjhcdTMwNTdcdTMwNjZcdTMwODRcdTMwOEJcdTMwNEJcdTMwODlcdTMwNkFcdUZGMDFcdTMwMEQnLFxuICAgICAgY3B1V2luOiAnXHUzMDBDXHUzMDZGXHUzMDZGXHUzMDYzXHVGRjAxXHU0RkZBXHUzMDZFXHU1MkREXHUzMDYxXHUzMDYwXHUzMDVDXHVGRjAxXHU2MDk0XHUzMDU3XHUzMDRCXHUzMDYzXHUzMDVGXHUzMDg5XHUzMDgyXHUzMDQ2XHU0RTAwXHU2MjI2XHUzMDY5XHUzMDQ2XHUzMDYwXHVGRjFGXHUzMDBEJyxcbiAgICAgIGRyYXc6ICdcdTMwMENcdTMwREVcdTMwQjhcdTMwNEJcdTMwODhcdTMwMDFcdTU0MENcdTcwQjlcdUZGMDFcdUZGMUZcdTY3MDBcdTlBRDhcdTMwNkJcdTcxQjFcdTMwNDRcdTUyRERcdThDQTBcdTMwNjBcdTMwNjNcdTMwNUZcdTMwNUNcdUZGMDFcdTMwMEQnLFxuICAgIH0sXG4gIH0sXG4gIGN1cnZlOiB7XG4gICAgaWQ6ICdjdXJ2ZScsXG4gICAgbmFtZUphOiAnXHU2NjFGXHU5MUNFIFx1MzBFNlx1MzBDQScsXG4gICAgc2hvcnROYW1lSmE6ICdcdTMwRTZcdTMwQ0EnLFxuICAgIHR5cGVJZDogJ2N1cnZlJyxcbiAgICB0eXBlTGFiZWxKYTogJ1x1MzBBQlx1MzBGQ1x1MzBENlx1NTc4QicsXG4gICAgY3V0SW5QaHJhc2VKYTogJ1x1OUI1NFx1NzQwM1x1MzBBQlx1MzBGQ1x1MzBENlx1RkYwMScsXG4gICAgdHJhaXRUaXRsZUphOiAnXHU5QUQ4XHU1NkRFXHU4RUUyXHUzMEQ1XHUzMEMzXHUzMEFGJyxcbiAgICB0cmFpdERlc2NKYTpcbiAgICAgICdcdTVGMzdcdTcwQzhcdTMwNkFcdTMwQjlcdTMwRDRcdTMwRjNcdTMwNjdcdTMwRUNcdTMwRkNcdTMwRjNcdTU5NjVcdTMwNEJcdTMwODlcdTU5MjdcdTMwNERcdTMwNEZcdTY2RjJcdTMwNENcdTMwOEFcdThGQkNcdTMwODBcdTlCNTRcdTc0MDNcdTMwQUJcdTMwRkNcdTMwRDZcdUZGMDFcdTZERjFcdTMwNDRcdTMwRERcdTMwQjFcdTMwQzNcdTMwQzhcdTg5RDJcdTVFQTZcdTMwNjdcdTMwQjlcdTMwQzhcdTMwRTlcdTMwQTRcdTMwQUZcdTMwOTJcdTkxQ0ZcdTc1MjNcdTMwNTlcdTMwOEJcdTYyODBcdTVERTdcdTZEM0VcdUZGMDEnLFxuICAgIGJhbGxJZDogJ3J1YnknLFxuICAgIGJhbGxMYWJlbEphOiAnXHUzMEVCXHUzMEQzXHUzMEZDXHVGRjA4MTRcdTMwRERcdTMwRjNcdTMwQzlcdUZGMDknLFxuICAgIGFjY2VudEhleDogJyNmZjRkNmQnLFxuICAgIGFjY2VudEdsb3c6ICdyZ2JhKDI1NSwgNzcsIDEwOSwgMC40NSknLFxuICAgIGZ1bGxib2R5UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2Jvd2xlcnMvY3VydmUvZnVsbGJvZHkucG5nJyxcbiAgICBmcm9udFRocm93UGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2Jvd2xlcnMvY3VydmUvZnJvbnRfdGhyb3cucG5nJyxcbiAgICBleHByZXNzaW9uc1BhdGg6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL2N1cnZlL2V4cHJlc3Npb25zXzR4MS5wbmcnLFxuICAgIHNwcml0ZToge1xuICAgICAgZm9sZGVyOiAnYXNzZXRzL3Nwcml0ZXMvYm93bGVycy9jdXJ2ZScsXG4gICAgICBpZGxlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2Jvd2xlcnMvY3VydmUvaWRsZS5wbmcnLFxuICAgICAgdGhyb3dTaGVldFBhdGg6ICdhc3NldHMvc3ByaXRlcy9ib3dsZXJzL2N1cnZlL3Rocm93X3NoZWV0Xzh4NC5wbmcnLFxuICAgICAgc2hlZXRDb2xzOiA4LFxuICAgICAgc2hlZXRSb3dzOiA0LFxuICAgICAgZnJhbWVDb3VudDogMjcsXG4gICAgICBmcHM6IDEyLFxuICAgICAgaWRsZUFzcGVjdDogMjU2IC8gNTEyLFxuICAgICAgc3ByaXRlSGVpZ2h0TWV0ZXJzOiAxLjY2LFxuICAgICAgdGhyb3dFbmRGcmFtZTogMjIsXG4gICAgfSxcbiAgICBzdGF0czogeyBwb3dlcjogMywgc3BlZWQ6IDMsIGN1cnZlOiA1LCBjb250cm9sOiA0IH0sXG4gICAgdHJhaXRzOiB7XG4gICAgICBiYWxsRGVuc2l0eTogMTIyMCxcbiAgICAgIHNwZWVkTXVsdDogMC45NSxcbiAgICAgIGhvb2tNdWx0OiAxLjY1LFxuICAgICAgYmFja2VuZFN0YXJ0WjogLTguMCxcbiAgICAgIGdhdWdlU3BlZWRNdWx0OiAwLjk1LFxuICAgICAgcmVsZWFzZUVyck11bHQ6IDAuOTQsXG4gICAgICBwaW5JbXBhY3RCb29zdDogMS4wNCxcbiAgICB9LFxuICAgIHF1b3Rlczoge1xuICAgICAgc3RhcnQ6ICdcdTMwMENcdTMwODhcdTMwOERcdTMwNTdcdTMwNEZcdTMwNkRcdUZGMDFcdTMwOEZcdTMwNUZcdTMwNTdcdTMwNkVcdTgzRUZcdTlFOTdcdTMwNkFcdTMwQUJcdTMwRkNcdTMwRDZcdTMwMDFcdTg5OEJcdTMwNjhcdTMwOENcdTMwNjFcdTMwODNcdTMwQzBcdTMwRTFcdTMwNjBcdTMwODhcdUZGMUZcdTMwMEQnLFxuICAgICAgcGxheWVyU3RyaWtlOiAnXHUzMDBDXHUzMDQ4XHUzMDYzXHUzMDAxXHUzMDU5XHUzMDU0XHUzMEZDXHUzMDQ0XHVGRjAxXHU4Q0EwXHUzMDUxXHUzMDY2XHUzMDg5XHUzMDhDXHUzMDZBXHUzMDQ0XHUzMDZEXHVGRjAxXHUzMDBEJyxcbiAgICAgIHBsYXllclNwYXJlOiAnXHUzMDBDXHUzMDRBXHUzMDYzXHUzMDAxXHUzMENBXHUzMEE0XHUzMEI5XHUzMEI5XHUzMERBXHUzMEEyXHVGRjAxXHUzMDg0XHUzMDhCXHUzMDU4XHUzMDgzXHUzMDkzXHVGRjAxXHUzMDBEJyxcbiAgICAgIHBsYXllckd1dHRlcjogJ1x1MzAwQ1x1MzA0Mlx1MzA4OVx1MzA4OVx1MzAwMVx1MzBBQ1x1MzBCRlx1MzBGQ1x1RkYxRlx1MzBFQVx1MzBFOVx1MzBDM1x1MzBBRlx1MzBCOVx1MzAwMVx1MzBFQVx1MzBFOVx1MzBDM1x1MzBBRlx1MzBCOVx1RkYwMVx1MzAwRCcsXG4gICAgICBwbGF5ZXJNaXNzOiAnXHUzMDBDXHUzMDQyXHUzMDYxXHUzMDgzXHUzMEZDXHUzMDAxXHU2MERDXHUzMDU3XHUzMDQ0XHUzMERGXHUzMEI5XHVGRjAxXHUzMEQ0XHUzMEYzXHUzMDkyXHU5MDdGXHUzMDUxXHUzMDYxXHUzMDgzXHUzMDYzXHUzMDVGXHUzMDZEXHVGRjAxXHUzMDBEJyxcbiAgICAgIGNwdVN0cmlrZTogJ1x1MzAwQ1x1MzA4NFx1MzA2M1x1MzA1Rlx1MzA0MVx1RkYwMVx1NUI4Q1x1NzRBN1x1MzA2QVx1MzBENVx1MzBDM1x1MzBBRlx1MzA2N1x1MzBCOVx1MzBDOFx1MzBFOVx1MzBBNFx1MzBBRlx1RkYwMVx1MzAwRCcsXG4gICAgICBjcHVTcGFyZTogJ1x1MzAwQ1x1MzA3NVx1MzA3NVx1MzA2M1x1MzAwMVx1MzBEMFx1MzBDM1x1MzBDMVx1MzBFQVx1NTZERVx1NTNDRVx1NUI4Q1x1NEU4Nlx1RkYwMVx1MzAwRCcsXG4gICAgICBjcHVHdXR0ZXI6ICdcdTMwMENcdTMwNERcdTMwODNcdTMwNjNcdUZGMDFcdUZGMUZcdTY2RjJcdTMwNENcdTMwOEFcdTMwNTlcdTMwNEVcdTMwNjFcdTMwODNcdTMwNjNcdTMwNUZcdTMwNEJcdTMwODJcdUZGMDFcdTMwMEQnLFxuICAgICAgY3B1TWlzczogJ1x1MzAwQ1x1MzA0OFx1MzBGQ1x1MzA2M1x1MzAwMVx1MzBENFx1MzBGM1x1MzA5Mlx1MzA1OVx1MzA4QVx1NjI5Q1x1MzA1MVx1MzA2MVx1MzA4M1x1MzA2M1x1MzA1Rlx1MzA4OFx1MzAxQ1x1RkYwMVx1MzAwRCcsXG4gICAgICBjcHVMb3dGcmFtZTogJ1x1MzAwQ1x1MzA4MFx1MzA0NVx1MzAxQ1x1MzAwMVx1MzA0Mlx1MzA2OFx1NEUwMFx1NjcyQ1x1MzA2MFx1MzA2M1x1MzA1Rlx1MzA2RVx1MzA2Qlx1NjA5NFx1MzA1N1x1MzA0NFx1MzA2QVx1MzA0MVx1RkYwMVx1MzAwRCcsXG4gICAgICBwbGF5ZXJXaW46ICdcdTMwMENcdThDQTBcdTMwNTFcdTMwNjFcdTMwODNcdTMwNjNcdTMwNUZcdTMwMUNcdUZGMDFcdTMwNjdcdTMwODJcdTMwNTlcdTMwNjNcdTMwNTRcdTMwNEZcdTY5N0RcdTMwNTdcdTMwNEJcdTMwNjNcdTMwNUZcdTMwODhcdTMwMDFcdTMwN0VcdTMwNUZcdTUyRERcdThDQTBcdTMwNTdcdTMwODhcdTMwNjNcdUZGMDFcdTMwMEQnLFxuICAgICAgY3B1V2luOiAnXHUzMDBDXHUzMDg0XHUzMDYzXHUzMDVGXHUzMDQxXHUzMDAxXHUzMDhGXHUzMDVGXHUzMDU3XHUzMDZFXHU1MkREXHUzMDYxXHVGRjAxXHUzMEFCXHUzMEZDXHUzMEQ2XHUzMDZFXHUzMEFEXHUzMEVDXHUzMDAxXHUzMEQwXHUzMEMzXHUzMEMxXHUzMEVBXHUzMDYwXHUzMDYzXHUzMDVGXHUzMDY3XHUzMDU3XHUzMDg3XHVGRjFGXHUzMDBEJyxcbiAgICAgIGRyYXc6ICdcdTMwMENcdTMwOEZcdTMwNDFcdTMwMDFcdTMwNzRcdTMwNjNcdTMwNUZcdTMwOEFcdTU0MENcdTcwQjlcdUZGMDFcdTMwNTlcdTMwNTRcdTMwNDRcdTYzQTVcdTYyMjZcdTMwNjBcdTMwNjNcdTMwNUZcdTMwNkRcdUZGMDFcdTMwMEQnLFxuICAgIH0sXG4gIH0sXG59O1xuXG5mdW5jdGlvbiBjbG9uZUNoYXJhY3RlcihjOiBDaGFyYWN0ZXJQcm9maWxlKTogQ2hhcmFjdGVyUHJvZmlsZSB7XG4gIHJldHVybiB7XG4gICAgLi4uYyxcbiAgICBzcHJpdGU6IHsgLi4uYy5zcHJpdGUgfSxcbiAgICBzdGF0czogeyAuLi5jLnN0YXRzIH0sXG4gICAgdHJhaXRzOiB7IC4uLmMudHJhaXRzIH0sXG4gICAgcXVvdGVzOiB7IC4uLmMucXVvdGVzIH0sXG4gIH07XG59XG5cbi8qKlxuICogUnVudGltZSBjaGFyYWN0ZXIgcm9zdGVyLiBTdGFydHMgd2l0aCBERUZBVUxUX0NIQVJBQ1RFUlMgYW5kIG1lcmdlc1xuICogYW55IHVzZXIgZWRpdHMgZnJvbSBgYXNzZXRzL2NoYXJhY3RlcnMuanNvbmAgb24gYm9vdC5cbiAqL1xuZXhwb3J0IGNvbnN0IENIQVJBQ1RFUlM6IFJlY29yZDxCb3dsZXJJZCwgQ2hhcmFjdGVyUHJvZmlsZT4gPSB7XG4gIGNsYXNzaWM6IGNsb25lQ2hhcmFjdGVyKERFRkFVTFRfQ0hBUkFDVEVSUy5jbGFzc2ljKSxcbiAgY3JpbXNvbjogY2xvbmVDaGFyYWN0ZXIoREVGQVVMVF9DSEFSQUNURVJTLmNyaW1zb24pLFxuICByaXZhbDogY2xvbmVDaGFyYWN0ZXIoREVGQVVMVF9DSEFSQUNURVJTLnJpdmFsKSxcbiAgY3VydmU6IGNsb25lQ2hhcmFjdGVyKERFRkFVTFRfQ0hBUkFDVEVSUy5jdXJ2ZSksXG59O1xuXG5pbnRlcmZhY2UgRXh0ZXJuYWxDaGFyYWN0ZXJGaWxlIHtcbiAgY2hhcmFjdGVycz86IFBhcnRpYWw8UmVjb3JkPEJvd2xlcklkLCBQYXJ0aWFsPENoYXJhY3RlclByb2ZpbGU+Pj47XG59XG5cbi8qKlxuICogTG9hZHMgYGFzc2V0cy9jaGFyYWN0ZXJzLmpzb25gIGF0IHN0YXJ0dXAgc28gY3JlYXRvcnMgd2hvIGRvd25sb2FkIHRoZSBnYW1lXG4gKiBjYW4gZWRpdCBjaGFyYWN0ZXIgbmFtZXMsIGRlc2NyaXB0aW9ucywgc3RhdHMsIHF1b3RlcywgYW5kIGltYWdlIHBhdGhzXG4gKiBkaXJlY3RseSBpbiBKU09OIHdpdGhvdXQgcmVidWlsZGluZyBUeXBlU2NyaXB0LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZEV4dGVybmFsQ2hhcmFjdGVyc0NvbmZpZygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaCgnYXNzZXRzL2NoYXJhY3RlcnMuanNvbicsIHsgY2FjaGU6ICduby1jYWNoZScgfSk7XG4gICAgaWYgKCFyZXMub2spIHJldHVybjtcbiAgICBjb25zdCBkYXRhID0gKGF3YWl0IHJlcy5qc29uKCkpIGFzIEV4dGVybmFsQ2hhcmFjdGVyRmlsZTtcbiAgICBpZiAoIWRhdGE/LmNoYXJhY3RlcnMgfHwgdHlwZW9mIGRhdGEuY2hhcmFjdGVycyAhPT0gJ29iamVjdCcpIHJldHVybjtcblxuICAgIGNvbnN0IGlkczogQm93bGVySWRbXSA9IFsnY2xhc3NpYycsICdjcmltc29uJywgJ3JpdmFsJywgJ2N1cnZlJ107XG4gICAgZm9yIChjb25zdCBpZCBvZiBpZHMpIHtcbiAgICAgIGNvbnN0IG92ZXJyaWRlID0gZGF0YS5jaGFyYWN0ZXJzW2lkXTtcbiAgICAgIGlmICghb3ZlcnJpZGUgfHwgdHlwZW9mIG92ZXJyaWRlICE9PSAnb2JqZWN0JykgY29udGludWU7XG4gICAgICBjb25zdCB0YXJnZXQgPSBDSEFSQUNURVJTW2lkXTtcblxuICAgICAgaWYgKHR5cGVvZiBvdmVycmlkZS5uYW1lSmEgPT09ICdzdHJpbmcnKSB0YXJnZXQubmFtZUphID0gb3ZlcnJpZGUubmFtZUphO1xuICAgICAgaWYgKHR5cGVvZiBvdmVycmlkZS5zaG9ydE5hbWVKYSA9PT0gJ3N0cmluZycpIHRhcmdldC5zaG9ydE5hbWVKYSA9IG92ZXJyaWRlLnNob3J0TmFtZUphO1xuICAgICAgaWYgKHR5cGVvZiBvdmVycmlkZS50eXBlTGFiZWxKYSA9PT0gJ3N0cmluZycpIHRhcmdldC50eXBlTGFiZWxKYSA9IG92ZXJyaWRlLnR5cGVMYWJlbEphO1xuICAgICAgaWYgKHR5cGVvZiBvdmVycmlkZS5jdXRJblBocmFzZUphID09PSAnc3RyaW5nJykgdGFyZ2V0LmN1dEluUGhyYXNlSmEgPSBvdmVycmlkZS5jdXRJblBocmFzZUphO1xuICAgICAgaWYgKHR5cGVvZiBvdmVycmlkZS50cmFpdFRpdGxlSmEgPT09ICdzdHJpbmcnKSB0YXJnZXQudHJhaXRUaXRsZUphID0gb3ZlcnJpZGUudHJhaXRUaXRsZUphO1xuICAgICAgaWYgKHR5cGVvZiBvdmVycmlkZS50cmFpdERlc2NKYSA9PT0gJ3N0cmluZycpIHRhcmdldC50cmFpdERlc2NKYSA9IG92ZXJyaWRlLnRyYWl0RGVzY0phO1xuICAgICAgaWYgKHR5cGVvZiBvdmVycmlkZS5iYWxsTGFiZWxKYSA9PT0gJ3N0cmluZycpIHRhcmdldC5iYWxsTGFiZWxKYSA9IG92ZXJyaWRlLmJhbGxMYWJlbEphO1xuICAgICAgaWYgKHR5cGVvZiBvdmVycmlkZS5hY2NlbnRIZXggPT09ICdzdHJpbmcnKSB0YXJnZXQuYWNjZW50SGV4ID0gb3ZlcnJpZGUuYWNjZW50SGV4O1xuICAgICAgaWYgKHR5cGVvZiBvdmVycmlkZS5hY2NlbnRHbG93ID09PSAnc3RyaW5nJykgdGFyZ2V0LmFjY2VudEdsb3cgPSBvdmVycmlkZS5hY2NlbnRHbG93O1xuICAgICAgY29uc3QgcmF3QmFzZSA9IFsnYXNzZXRzJywgJ3Nwcml0ZXMnLCAnYm93bGVycycsIGlkXS5qb2luKCcvJyk7XG4gICAgICBpZiAodHlwZW9mIG92ZXJyaWRlLmZ1bGxib2R5UGF0aCA9PT0gJ3N0cmluZycgJiYgb3ZlcnJpZGUuZnVsbGJvZHlQYXRoICE9PSBgJHtyYXdCYXNlfS9mdWxsYm9keS5wbmdgKSB7XG4gICAgICAgIHRhcmdldC5mdWxsYm9keVBhdGggPSBvdmVycmlkZS5mdWxsYm9keVBhdGg7XG4gICAgICB9XG4gICAgICBpZiAodHlwZW9mIG92ZXJyaWRlLmZyb250VGhyb3dQYXRoID09PSAnc3RyaW5nJyAmJiBvdmVycmlkZS5mcm9udFRocm93UGF0aCAhPT0gYCR7cmF3QmFzZX0vZnJvbnRfdGhyb3cucG5nYCkge1xuICAgICAgICB0YXJnZXQuZnJvbnRUaHJvd1BhdGggPSBvdmVycmlkZS5mcm9udFRocm93UGF0aDtcbiAgICAgIH1cbiAgICAgIGlmICh0eXBlb2Ygb3ZlcnJpZGUuZXhwcmVzc2lvbnNQYXRoID09PSAnc3RyaW5nJyAmJiBvdmVycmlkZS5leHByZXNzaW9uc1BhdGggIT09IGAke3Jhd0Jhc2V9L2V4cHJlc3Npb25zXzR4MS5wbmdgKSB7XG4gICAgICAgIHRhcmdldC5leHByZXNzaW9uc1BhdGggPSBvdmVycmlkZS5leHByZXNzaW9uc1BhdGg7XG4gICAgICB9XG5cbiAgICAgIGlmIChvdmVycmlkZS5zdGF0cyAmJiB0eXBlb2Ygb3ZlcnJpZGUuc3RhdHMgPT09ICdvYmplY3QnKSB7XG4gICAgICAgIHRhcmdldC5zdGF0cyA9IHsgLi4udGFyZ2V0LnN0YXRzLCAuLi5vdmVycmlkZS5zdGF0cyB9O1xuICAgICAgfVxuICAgICAgaWYgKG92ZXJyaWRlLnRyYWl0cyAmJiB0eXBlb2Ygb3ZlcnJpZGUudHJhaXRzID09PSAnb2JqZWN0Jykge1xuICAgICAgICB0YXJnZXQudHJhaXRzID0geyAuLi50YXJnZXQudHJhaXRzLCAuLi5vdmVycmlkZS50cmFpdHMgfTtcbiAgICAgIH1cbiAgICAgIGlmIChvdmVycmlkZS5xdW90ZXMgJiYgdHlwZW9mIG92ZXJyaWRlLnF1b3RlcyA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgdGFyZ2V0LnF1b3RlcyA9IHsgLi4udGFyZ2V0LnF1b3RlcywgLi4ub3ZlcnJpZGUucXVvdGVzIH07XG4gICAgICB9XG4gICAgICBpZiAob3ZlcnJpZGUuc3ByaXRlICYmIHR5cGVvZiBvdmVycmlkZS5zcHJpdGUgPT09ICdvYmplY3QnKSB7XG4gICAgICAgIGNvbnN0IG5leHRTcHJpdGU6IFBhcnRpYWw8Q2hhcmFjdGVyUHJvZmlsZVsnc3ByaXRlJ10+ID0geyAuLi5vdmVycmlkZS5zcHJpdGUgfTtcbiAgICAgICAgaWYgKG5leHRTcHJpdGUuaWRsZVBhdGggPT09IGAke3Jhd0Jhc2V9L2lkbGUucG5nYCkge1xuICAgICAgICAgIGRlbGV0ZSBuZXh0U3ByaXRlLmlkbGVQYXRoO1xuICAgICAgICB9XG4gICAgICAgIGlmIChuZXh0U3ByaXRlLnRocm93U2hlZXRQYXRoID09PSBgJHtyYXdCYXNlfS90aHJvd19zaGVldF84eDQucG5nYCkge1xuICAgICAgICAgIGRlbGV0ZSBuZXh0U3ByaXRlLnRocm93U2hlZXRQYXRoO1xuICAgICAgICB9XG4gICAgICAgIHRhcmdldC5zcHJpdGUgPSB7IC4uLnRhcmdldC5zcHJpdGUsIC4uLm5leHRTcHJpdGUgfTtcbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIFNhZmUgZmFsbGJhY2sgdG8gYnVuZGxlZCBERUZBVUxUX0NIQVJBQ1RFUlMgKGUuZy4gZmlsZTovLyBvciByZXN0cmljdGVkIHByZXZpZXcpXG4gIH1cbn1cbiIsICJleHBvcnQgdHlwZSBTY3JlZW5TdGF0ZSA9ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInO1xuXG5leHBvcnQgdHlwZSBHYW1lUGhhc2UgPVxuICB8ICd0aXRsZSdcbiAgfCAnYWltaW5nJ1xuICB8ICdwb3dlcidcbiAgfCAncmVsZWFzZSdcbiAgfCAncm9sbGluZydcbiAgfCAncGluX3NldHRsZSdcbiAgfCAnY2VsZWJyYXRpbmcnXG4gIHwgJ2NwdV9pbnRybydcbiAgfCAnY3B1X3Rocm93J1xuICB8ICdnYW1lb3Zlcic7XG5cbmV4cG9ydCB0eXBlIEJvd2xlcklkID0gJ2NsYXNzaWMnIHwgJ2NyaW1zb24nIHwgJ3JpdmFsJyB8ICdjdXJ2ZSc7XG5leHBvcnQgY29uc3QgQUxMX0JPV0xFUl9JRFM6IEJvd2xlcklkW10gPSBbJ2NsYXNzaWMnLCAnY3JpbXNvbicsICdyaXZhbCcsICdjdXJ2ZSddO1xuXG5leHBvcnQgdHlwZSBDaGFyYWN0ZXJUeXBlSWQgPSAnY29udHJvbCcgfCAnc3BlZWQnIHwgJ3Bvd2VyJyB8ICdjdXJ2ZSc7XG5leHBvcnQgdHlwZSBCYWxsU3R5bGVJZCA9ICdydWJ5JyB8ICdzYXBwaGlyZScgfCAnZW1lcmFsZCcgfCAnYW1ldGh5c3QnO1xuZXhwb3J0IHR5cGUgSG9va01vZGUgPSAnbGVmdCcgfCAnc3RyYWlnaHQnIHwgJ3JpZ2h0JztcbmV4cG9ydCB0eXBlIFJpdmFsTW9vZCA9ICdjb25maWRlbnQnIHwgJ2hhcHB5JyB8ICdzaG9ja2VkJyB8ICdmcnVzdHJhdGVkJztcbmV4cG9ydCB0eXBlIFF1YWxpdHlNb2RlID0gJ3N0YW5kYXJkJyB8ICdsaWdodCc7XG5leHBvcnQgdHlwZSBEaWZmaWN1bHR5TGV2ZWwgPSAnZWFzeScgfCAnbm9ybWFsJyB8ICdoYXJkJztcbmV4cG9ydCBjb25zdCBBTExfRElGRklDVUxUSUVTOiBEaWZmaWN1bHR5TGV2ZWxbXSA9IFsnZWFzeScsICdub3JtYWwnLCAnaGFyZCddO1xuXG5leHBvcnQgY29uc3QgRElGRklDVUxUWV9NRVRBOiBSZWNvcmQ8XG4gIERpZmZpY3VsdHlMZXZlbCxcbiAgeyBsYWJlbEphOiBzdHJpbmc7IGFjY2VudEhleDogc3RyaW5nIH1cbj4gPSB7XG4gIGVhc3k6IHsgbGFiZWxKYTogJ1x1MzBBNFx1MzBGQ1x1MzBCOFx1MzBGQycsIGFjY2VudEhleDogJyMyZWM0YjYnIH0sXG4gIG5vcm1hbDogeyBsYWJlbEphOiAnXHUzMENFXHUzMEZDXHUzMERFXHUzMEVCJywgYWNjZW50SGV4OiAnI2ZmZDE2NicgfSxcbiAgaGFyZDogeyBsYWJlbEphOiAnXHUzMENGXHUzMEZDXHUzMEM5JywgYWNjZW50SGV4OiAnI2ZmNGQ2ZCcgfSxcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgQmFsbFN0eWxlQ29uZmlnIHtcbiAgaWQ6IEJhbGxTdHlsZUlkO1xuICBuYW1lSmE6IHN0cmluZztcbiAgdGV4dHVyZVBhdGg6IHN0cmluZztcbiAgYWNjZW50SGV4OiBzdHJpbmc7XG4gIHdlaWdodEtnOiBudW1iZXI7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ2hhcmFjdGVyVHJhaXRzIHtcbiAgYmFsbERlbnNpdHk6IG51bWJlcjsgLy8gUmFwaWVyIGJhbGwgZGVuc2l0eSAoMTI1MCA9IH4xNWxiLCAxNTgwID0gfjE2bGIgaGVhdnkpXG4gIHNwZWVkTXVsdDogbnVtYmVyOyAvLyBNdWx0aXBsaWVyIG9uIHJlbGVhc2Ugc3BlZWRcbiAgaG9va011bHQ6IG51bWJlcjsgLy8gTXVsdGlwbGllciBvbiBob29rIHNwaW4gJiBsYXRlcmFsIGJyZWFrXG4gIGJhY2tlbmRTdGFydFo6IG51bWJlcjsgLy8gTGFuZSBaIHdoZXJlIGJhY2tlbmQgaG9vayBhY3RpdmF0ZXMgKC05LjUgZGVmYXVsdClcbiAgZ2F1Z2VTcGVlZE11bHQ6IG51bWJlcjsgLy8gTXVsdGlwbGllciBvbiBwZW5kdWx1bSAmIHJlbGVhc2UgdGltaW5nIGJhciBzcGVlZFxuICByZWxlYXNlRXJyTXVsdDogbnVtYmVyOyAvLyBNdWx0aXBsaWVyIG9uIHJlbGVhc2UgdGltaW5nIGFuZ2xlIGRldmlhdGlvblxuICBwaW5JbXBhY3RCb29zdDogbnVtYmVyOyAvLyBFeHRyYSBwaW4tY2FycnkgbW9tZW50dW0gZmFjdG9yIG9uIGltcGFjdFxufVxuXG5leHBvcnQgaW50ZXJmYWNlIENoYXJhY3RlclF1b3RlcyB7XG4gIHN0YXJ0OiBzdHJpbmc7XG4gIHBsYXllclN0cmlrZTogc3RyaW5nO1xuICBwbGF5ZXJTcGFyZTogc3RyaW5nO1xuICBwbGF5ZXJHdXR0ZXI6IHN0cmluZztcbiAgcGxheWVyTWlzcz86IHN0cmluZztcbiAgY3B1U3RyaWtlOiBzdHJpbmc7XG4gIGNwdVNwYXJlOiBzdHJpbmc7XG4gIGNwdUd1dHRlcjogc3RyaW5nO1xuICBjcHVNaXNzPzogc3RyaW5nO1xuICBjcHVMb3dGcmFtZTogc3RyaW5nO1xuICBwbGF5ZXJXaW46IHN0cmluZztcbiAgY3B1V2luOiBzdHJpbmc7XG4gIGRyYXc6IHN0cmluZztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBDaGFyYWN0ZXJTcHJpdGVDb25maWcge1xuICBmb2xkZXI6IHN0cmluZztcbiAgaWRsZVBhdGg6IHN0cmluZztcbiAgdGhyb3dTaGVldFBhdGg6IHN0cmluZztcbiAgc2hlZXRDb2xzOiBudW1iZXI7XG4gIHNoZWV0Um93czogbnVtYmVyO1xuICBmcmFtZUNvdW50OiBudW1iZXI7XG4gIGZwczogbnVtYmVyO1xuICBpZGxlQXNwZWN0OiBudW1iZXI7XG4gIHNwcml0ZUhlaWdodE1ldGVyczogbnVtYmVyO1xuICB0aHJvd0VuZEZyYW1lPzogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIENoYXJhY3RlclByb2ZpbGUge1xuICBpZDogQm93bGVySWQ7XG4gIG5hbWVKYTogc3RyaW5nO1xuICBzaG9ydE5hbWVKYTogc3RyaW5nO1xuICB0eXBlSWQ6IENoYXJhY3RlclR5cGVJZDtcbiAgdHlwZUxhYmVsSmE6IHN0cmluZztcbiAgY3V0SW5QaHJhc2VKYTogc3RyaW5nO1xuICB0cmFpdFRpdGxlSmE6IHN0cmluZztcbiAgdHJhaXREZXNjSmE6IHN0cmluZztcbiAgYmFsbElkOiBCYWxsU3R5bGVJZDtcbiAgYmFsbExhYmVsSmE6IHN0cmluZztcbiAgYWNjZW50SGV4OiBzdHJpbmc7XG4gIGFjY2VudEdsb3c6IHN0cmluZztcbiAgZnVsbGJvZHlQYXRoOiBzdHJpbmc7XG4gIGZyb250VGhyb3dQYXRoOiBzdHJpbmc7XG4gIGV4cHJlc3Npb25zUGF0aDogc3RyaW5nO1xuICBzcHJpdGU6IENoYXJhY3RlclNwcml0ZUNvbmZpZztcbiAgc3RhdHM6IHtcbiAgICBwb3dlcjogbnVtYmVyOyAvLyAxLi41XG4gICAgc3BlZWQ6IG51bWJlcjsgLy8gMS4uNVxuICAgIGN1cnZlOiBudW1iZXI7IC8vIDEuLjVcbiAgICBjb250cm9sOiBudW1iZXI7IC8vIDEuLjVcbiAgfTtcbiAgdHJhaXRzOiBDaGFyYWN0ZXJUcmFpdHM7XG4gIHF1b3RlczogQ2hhcmFjdGVyUXVvdGVzO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEZyYW1lVmlldyB7XG4gIGZyYW1lSW5kZXg6IG51bWJlcjsgLy8gMC4uOVxuICByb2xsczogbnVtYmVyW107XG4gIHN5bWJvbHM6IHN0cmluZ1tdOyAvLyAnWCcsICcvJywgJ0cnLCAnLScsICc3JywgJydcbiAgY3VtdWxhdGl2ZVNjb3JlOiBudW1iZXIgfCBudWxsO1xuICBpc0NvbXBsZXRlOiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFNhdmVEYXRhIHtcbiAgYmVzdFNjb3JlOiBudW1iZXI7XG4gIHdpbnM6IG51bWJlcjtcbiAgYm93bGVySWQ6IEJvd2xlcklkO1xuICBkaWZmaWN1bHR5OiBEaWZmaWN1bHR5TGV2ZWw7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZUhhbmRsZSB7XG4gIHN0YXRlOiB7XG4gICAgc2NyZWVuOiBTY3JlZW5TdGF0ZTtcbiAgICBwaGFzZTogR2FtZVBoYXNlO1xuICAgIHNjb3JlOiBudW1iZXI7XG4gICAgY3B1U2NvcmU6IG51bWJlcjtcbiAgICBmcmFtZTogbnVtYmVyO1xuICAgIHJvbGxJbkZyYW1lOiBudW1iZXI7XG4gICAgYWN0aXZlVHVybjogJ3BsYXllcicgfCAnY3B1JztcbiAgICBsaXZlczogbnVtYmVyO1xuICAgIHBsYXllcjoge1xuICAgICAgYWltWDogbnVtYmVyO1xuICAgICAgYWltQW5nbGVEZWc6IG51bWJlcjtcbiAgICAgIHBvd2VyOiBudW1iZXI7XG4gICAgICByZWxlYXNlQWNjdXJhY3k6IG51bWJlcjtcbiAgICAgIGhvb2tNb2RlOiBIb29rTW9kZTtcbiAgICAgIGJvd2xlcklkOiBCb3dsZXJJZDtcbiAgICAgIGJhbGxJZDogQmFsbFN0eWxlSWQ7XG4gICAgfTtcbiAgICBjcHVCb3dsZXJJZDogQm93bGVySWQ7XG4gICAgZGlmZmljdWx0eTogRGlmZmljdWx0eUxldmVsO1xuICAgIHBpbnNTdGFuZGluZzogbnVtYmVyO1xuICAgIHNsb3dNb0FjdGl2ZTogYm9vbGVhbjtcbiAgICBjdXRJbkFjdGl2ZTogYm9vbGVhbjtcbiAgICBiYWxsSW5HdXR0ZXI6IGJvb2xlYW47XG4gICAgbGFzdFJvbGxPdXRjb21lOiBzdHJpbmcgfCBudWxsO1xuICB9O1xuICBzaW0oc2Vjb25kczogbnVtYmVyKTogdm9pZDtcbiAgcGF1c2UoKTogdm9pZDtcbiAgcmVzdW1lKCk6IHZvaWQ7XG4gIHN0YXJ0TWF0Y2goKTogdm9pZDtcbiAgcmV0dXJuVG9UaXRsZSgpOiB2b2lkO1xuICBzZWxlY3RDaGFyYWN0ZXIoaWQ6IEJvd2xlcklkKTogdm9pZDtcbiAgc2V0RGlmZmljdWx0eShsZXZlbDogRGlmZmljdWx0eUxldmVsKTogdm9pZDtcbiAgdHJpZ2dlclF1aWNrVGhyb3cocG93ZXI/OiBudW1iZXIsIGFjY3VyYWN5PzogbnVtYmVyKTogdm9pZDtcbiAgdHJpZ2dlclRlc3RDZWxlYnJhdGlvbj8oa2luZD86ICdzdHJpa2UnIHwgJ3NwYXJlJywgc3RyZWFrPzogbnVtYmVyLCBpc1BsYXllcj86IGJvb2xlYW4pOiB2b2lkO1xufVxuXG5kZWNsYXJlIGdsb2JhbCB7XG4gIGludGVyZmFjZSBXaW5kb3cge1xuICAgIGdhbWU/OiBHYW1lSGFuZGxlO1xuICAgIHBpbGxvd2ZvcnQ/OiB7XG4gICAgICBzdG9yYWdlPzoge1xuICAgICAgICBnZXQ/OiAoa2V5OiBzdHJpbmcpID0+IFByb21pc2U8c3RyaW5nIHwgbnVsbD47XG4gICAgICAgIHNldD86IChrZXk6IHN0cmluZywgdmFsdWU6IHN0cmluZykgPT4gUHJvbWlzZTx2b2lkPjtcbiAgICAgIH07XG4gICAgICBnYW1lcGFkPzoge1xuICAgICAgICBzZXRDb250cm9scz86IChjb25maWc6IHVua25vd24pID0+IHZvaWQ7XG4gICAgICB9O1xuICAgICAgbXVsdGlwbGF5ZXI/OiB1bmtub3duO1xuICAgIH07XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IEJBTExfU1RZTEVTOiBCYWxsU3R5bGVDb25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAncnVieScsXG4gICAgbmFtZUphOiAnXHUzMEVCXHUzMEQzXHUzMEZDXHUzMEQ1XHUzMEVDXHUzMEEyJyxcbiAgICB0ZXh0dXJlUGF0aDogJ2Fzc2V0cy90ZXh0dXJlcy9iYWxsX3J1YnkucG5nJyxcbiAgICBhY2NlbnRIZXg6ICcjZTYzOTQ2JyxcbiAgICB3ZWlnaHRLZzogNi41LFxuICB9LFxuICB7XG4gICAgaWQ6ICdzYXBwaGlyZScsXG4gICAgbmFtZUphOiAnXHUzMEI1XHUzMEQ1XHUzMEExXHUzMEE0XHUzMEEyXHUzMEE2XHUzMEE3XHUzMEZDXHUzMEQ2JyxcbiAgICB0ZXh0dXJlUGF0aDogJ2Fzc2V0cy90ZXh0dXJlcy9iYWxsX3NhcHBoaXJlLnBuZycsXG4gICAgYWNjZW50SGV4OiAnIzAwYjRkOCcsXG4gICAgd2VpZ2h0S2c6IDYuNixcbiAgfSxcbiAge1xuICAgIGlkOiAnZW1lcmFsZCcsXG4gICAgbmFtZUphOiAnXHUzMEE4XHUzMEUxXHUzMEU5XHUzMEVCXHUzMEM5XHUzMEI5XHUzMEM4XHUzMEZDXHUzMEUwJyxcbiAgICB0ZXh0dXJlUGF0aDogJ2Fzc2V0cy90ZXh0dXJlcy9iYWxsX2VtZXJhbGQucG5nJyxcbiAgICBhY2NlbnRIZXg6ICcjMmVjNGI2JyxcbiAgICB3ZWlnaHRLZzogNy4zLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhbWV0aHlzdCcsXG4gICAgbmFtZUphOiAnXHUzMEFFXHUzMEUzXHUzMEU5XHUzMEFGXHUzMEI3XHUzMEZDXHUzMEQwXHUzMEE0XHUzMEFBXHUzMEVDXHUzMEMzXHUzMEM4JyxcbiAgICB0ZXh0dXJlUGF0aDogJ2Fzc2V0cy90ZXh0dXJlcy9iYWxsX2FtZXRoeXN0LnBuZycsXG4gICAgYWNjZW50SGV4OiAnIzliNWRlNScsXG4gICAgd2VpZ2h0S2c6IDYuOCxcbiAgfSxcbl07XG5cbmV4cG9ydCB7XG4gIENIQVJBQ1RFUlMsXG4gIERFRkFVTFRfQ0hBUkFDVEVSUyxcbiAgbG9hZEV4dGVybmFsQ2hhcmFjdGVyc0NvbmZpZyxcbn0gZnJvbSAnLi9kYXRhL2NoYXJhY3RlcnMnO1xuXG4iLCAiaW1wb3J0IFJBUElFUiBmcm9tICdAZGltZm9yZ2UvcmFwaWVyM2QtY29tcGF0JztcbmltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB0eXBlIHsgSG9va01vZGUgfSBmcm9tICcuL3R5cGVzJztcblxuLy8gT2ZmaWNpYWwgVVNCQyBib3dsaW5nIGxhbmUgZGltZW5zaW9ucyAobWV0ZXJzKVxuZXhwb3J0IGNvbnN0IExBTkVfV0lEVEggPSAxLjA2O1xuZXhwb3J0IGNvbnN0IExBTkVfSEFMRl9XSURUSCA9IExBTkVfV0lEVEggLyAyOyAvLyAwLjUzbVxuZXhwb3J0IGNvbnN0IEdVVFRFUl9XSURUSCA9IDAuMjQ7XG5leHBvcnQgY29uc3QgTEFORV9TVEFSVF9aID0gMC4wOyAvLyBGb3VsIGxpbmVcbmV4cG9ydCBjb25zdCBIRUFEUElOX1ogPSAtMTguMjk7IC8vIDYwIGZ0IGZyb20gZm91bCBsaW5lXG5leHBvcnQgY29uc3QgUElOX0RFQ0tfRU5EX1ogPSAtMTkuNjU7XG5leHBvcnQgY29uc3QgUElOX1NQQUNJTkcgPSAwLjMwNDg7IC8vIDEyIGluY2hlc1xuZXhwb3J0IGNvbnN0IEJBTExfUkFESVVTID0gMC4xMDk7IC8vIH40LjI5IGluXG5leHBvcnQgY29uc3QgUElOX0hFSUdIVCA9IDAuMzgxO1xuXG5leHBvcnQgaW50ZXJmYWNlIFBpblBvc2Uge1xuICBpbmRleDogbnVtYmVyO1xuICBzdGFuZGluZzogYm9vbGVhbjtcbiAgYWN0aXZlOiBib29sZWFuO1xuICBwb3NpdGlvbjogVEhSRUUuVmVjdG9yMztcbiAgcXVhdGVybmlvbjogVEhSRUUuUXVhdGVybmlvbjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBUaHJvd1BhcmFtcyB7XG4gIHN0YXJ0WDogbnVtYmVyOyAvLyAtMC40NCAuLiArMC40NFxuICBhbmdsZVJhZDogbnVtYmVyOyAvLyBhaW0geWF3IGluIHJhZGlhbnMgKHBvc2l0aXZlID0gcmlnaHQsIG5lZ2F0aXZlID0gbGVmdClcbiAgcG93ZXI6IG51bWJlcjsgLy8gMC4uMSAocGVuZHVsdW0gYW1wbGl0dWRlKVxuICByZWxlYXNlT2Zmc2V0OiBudW1iZXI7IC8vIC0xLi4rMSAoMCA9IGRlYWQtY2VudGVyIGdvbGRlbiB0aW1pbmcpXG4gIGhvb2tNb2RlOiBIb29rTW9kZTtcbiAgYmFsbERlbnNpdHk/OiBudW1iZXI7XG4gIHNwZWVkTXVsdD86IG51bWJlcjtcbiAgaG9va011bHQ/OiBudW1iZXI7XG4gIHJlbGVhc2VFcnJNdWx0PzogbnVtYmVyO1xuICBiYWNrZW5kU3RhcnRaPzogbnVtYmVyO1xuICBwaW5JbXBhY3RCb29zdD86IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBQaHlzaWNzU3RlcEV2ZW50cyB7XG4gIGVudGVyZWRHdXR0ZXI6IGJvb2xlYW47XG4gIGhpdFBpbnM6IGJvb2xlYW47XG4gIGhpdEJhY2tzdG9wOiBib29sZWFuO1xuICBwaW5JbXBhY3RTcGVlZDogbnVtYmVyO1xuICBlbnRlcmVkUG9ja2V0V2luZG93OiBib29sZWFuO1xuICBiYWxsU3BlZWRNcHM6IG51bWJlcjtcbiAgYmFsbEluR3V0dGVyOiBib29sZWFuO1xuICBiYWxsSW5QaXQ6IGJvb2xlYW47XG4gIHBpbkNsYWNrczogbnVtYmVyW107XG4gIHBpbnNGYWxsZW46IG51bWJlcjtcbiAgYmFsbFBvczogVEhSRUUuVmVjdG9yMztcbiAgYmFsbFF1YXQ6IFRIUkVFLlF1YXRlcm5pb247XG59XG5cbmludGVyZmFjZSBQaW5Cb2R5RW50cnkge1xuICBpbmRleDogbnVtYmVyO1xuICBib2R5OiBSQVBJRVIuUmlnaWRCb2R5O1xuICBhY3RpdmU6IGJvb2xlYW47XG4gIGluaXRpYWxYOiBudW1iZXI7XG4gIGluaXRpYWxaOiBudW1iZXI7XG4gIHByZXZWeDogbnVtYmVyO1xuICBwcmV2Vnk6IG51bWJlcjtcbiAgcHJldlZ6OiBudW1iZXI7XG4gIHdhc1N0YW5kaW5nOiBib29sZWFuO1xufVxuXG4vKipcbiAqIEdlbmVyYXRlcyBvZmZpY2lhbCAxMC1waW4gZXF1aWxhdGVyYWwgdHJpYW5nbGUgcG9zaXRpb25zICgxLWluZGV4ZWQgcGluIG51bWJlcnMgMS4uMTApLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0T2ZmaWNpYWxQaW5Qb3NpdGlvbnMoKTogQXJyYXk8eyB4OiBudW1iZXI7IHo6IG51bWJlciB9PiB7XG4gIGNvbnN0IHJvd0R6ID0gUElOX1NQQUNJTkcgKiBNYXRoLnNpbihNYXRoLlBJIC8gMyk7IC8vIH4wLjI2NG1cbiAgY29uc3QgcG9zaXRpb25zOiBBcnJheTx7IHg6IG51bWJlcjsgejogbnVtYmVyIH0+ID0gW107XG4gIGZvciAobGV0IHJvdyA9IDA7IHJvdyA8IDQ7IHJvdysrKSB7XG4gICAgY29uc3QgeiA9IEhFQURQSU5fWiAtIHJvdyAqIHJvd0R6O1xuICAgIGNvbnN0IGNvdW50ID0gcm93ICsgMTtcbiAgICBmb3IgKGxldCBjb2wgPSAwOyBjb2wgPCBjb3VudDsgY29sKyspIHtcbiAgICAgIGNvbnN0IHggPSAoY29sIC0gcm93IC8gMikgKiBQSU5fU1BBQ0lORztcbiAgICAgIHBvc2l0aW9ucy5wdXNoKHsgeCwgeiB9KTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHBvc2l0aW9ucztcbn1cblxuZXhwb3J0IGNsYXNzIEJvd2xpbmdQaHlzaWNzIHtcbiAgcHJpdmF0ZSB3b3JsZCE6IFJBUElFUi5Xb3JsZDtcbiAgcHJpdmF0ZSBiYWxsQm9keSE6IFJBUElFUi5SaWdpZEJvZHk7XG4gIHByaXZhdGUgYmFsbENvbGxpZGVyITogUkFQSUVSLkNvbGxpZGVyO1xuICBwcml2YXRlIHBpbnM6IFBpbkJvZHlFbnRyeVtdID0gW107XG4gIHByaXZhdGUgcGluQ29vcmRzID0gZ2V0T2ZmaWNpYWxQaW5Qb3NpdGlvbnMoKTtcblxuICBwcml2YXRlIGJhbGxSZWxlYXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJhbGxJbkd1dHRlciA9IGZhbHNlO1xuICBwcml2YXRlIGJhbGxFbnRlcmVkUGl0ID0gZmFsc2U7XG4gIHByaXZhdGUgZ3V0dGVyTm90aWZpZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwaW5IaXROb3RpZmllZCA9IGZhbHNlO1xuICBwcml2YXRlIHBvY2tldE5vdGlmaWVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmFja3N0b3BOb3RpZmllZCA9IGZhbHNlO1xuICBwcml2YXRlIGhvb2tTcGluU3RyZW5ndGggPSAwOyAvLyBzaWduZWQgbGF0ZXJhbCBob29rIGZvcmNlIG9uIGRyeSBiYWNrZW5kXG4gIHByaXZhdGUgYWN0aXZlQmFja2VuZFN0YXJ0WiA9IC05LjU7XG4gIHByaXZhdGUgYWN0aXZlUGluSW1wYWN0Qm9vc3QgPSAxLjA7XG4gIHByaXZhdGUgYmFsbFBvc0NhY2hlID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcbiAgcHJpdmF0ZSBiYWxsUXVhdENhY2hlID0gbmV3IFRIUkVFLlF1YXRlcm5pb24oKTtcbiAgcHJpdmF0ZSBwaW5Qb3Nlc0NhY2hlOiBQaW5Qb3NlW10gPSBbXTtcbiAgcHJpdmF0ZSBjdXJyZW50RHQgPSAxIC8gNjA7XG4gIHByaXZhdGUgY3VycmVudEJhbGxEZW5zaXR5ID0gMTI1MDtcbiAgcHJpdmF0ZSBzdGFuZGluZ0NvdW50Q2FjaGUgPSAxMDtcbiAgcHJpdmF0ZSBhY3RpdmVDb3VudENhY2hlID0gMTA7XG4gIHByaXZhdGUgcGluc1NldHRsZWRDYWNoZSA9IHRydWU7XG4gIHByaXZhdGUgaW5pdGlhbGl6ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzY3JhdGNoVmVjID0geyB4OiAwLCB5OiAwLCB6OiAwIH07XG4gIHByaXZhdGUgc2NyYXRjaFF1YXQgPSB7IHg6IDAsIHk6IDAsIHo6IDAsIHc6IDEgfTtcblxuICBwdWJsaWMgaXNSZWFkeSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5pbml0aWFsaXplZDtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBpbml0KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmluaXRpYWxpemVkKSByZXR1cm47XG4gICAgYXdhaXQgUkFQSUVSLmluaXQoKTtcbiAgICB0aGlzLndvcmxkID0gbmV3IFJBUElFUi5Xb3JsZCh7IHg6IDAsIHk6IC05LjgxLCB6OiAwIH0pO1xuICAgIHRoaXMuY3VycmVudER0ID0gMSAvIDYwO1xuICAgIHRoaXMud29ybGQuaW50ZWdyYXRpb25QYXJhbWV0ZXJzLmR0ID0gdGhpcy5jdXJyZW50RHQ7XG4gICAgdGhpcy5idWlsZFN0YXRpY0xhbmUoKTtcbiAgICB0aGlzLmNyZWF0ZUJhbGxCb2R5KCk7XG4gICAgdGhpcy5jcmVhdGVQaW5zKCk7XG4gICAgLy8gV2FybSB1cCBSYXBpZXIgV0FTTSBzb2x2ZXIgb25jZSBhdCBib290IHNvIFdBU00gSklUIGNvbXBpbGF0aW9uIG5ldmVyIHN0YWxscyB0aGUgZmlyc3QgdGhyb3dcbiAgICB0aGlzLmJhbGxCb2R5LnNldEJvZHlUeXBlKFJBUElFUi5SaWdpZEJvZHlUeXBlLkR5bmFtaWMsIHRydWUpO1xuICAgIHRoaXMuc2NyYXRjaFZlYy54ID0gMDtcbiAgICB0aGlzLnNjcmF0Y2hWZWMueSA9IDA7XG4gICAgdGhpcy5zY3JhdGNoVmVjLnogPSAtNjtcbiAgICB0aGlzLmJhbGxCb2R5LnNldExpbnZlbCh0aGlzLnNjcmF0Y2hWZWMsIHRydWUpO1xuICAgIHRoaXMud29ybGQuc3RlcCgpO1xuICAgIHRoaXMucGxhY2VCYWxsQXRSZWFkeSgwLCAxLjY1KTtcbiAgICB0aGlzLnJlc2V0QWxsUGlucygpO1xuICAgIHRoaXMuaW5pdGlhbGl6ZWQgPSB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFN0YXRpY0xhbmUoKTogdm9pZCB7XG4gICAgLy8gTWFpbiB3b29kZW4gbGFuZSBzdXJmYWNlOiB6IGZyb20gKzQuNSAoYXBwcm9hY2gpIHRvIC0xOS42NSAoZW5kIG9mIHBpbiBkZWNrKVxuICAgIGNvbnN0IGxhbmVMZW4gPSAyNC4xNTtcbiAgICBjb25zdCBsYW5lQ2VudGVyWiA9ICg0LjUgKyBQSU5fREVDS19FTkRfWikgLyAyO1xuICAgIGNvbnN0IGxhbmVCb2R5ID0gdGhpcy53b3JsZC5jcmVhdGVSaWdpZEJvZHkoXG4gICAgICBSQVBJRVIuUmlnaWRCb2R5RGVzYy5maXhlZCgpLnNldFRyYW5zbGF0aW9uKDAsIC0wLjEsIGxhbmVDZW50ZXJaKVxuICAgICk7XG4gICAgdGhpcy53b3JsZC5jcmVhdGVDb2xsaWRlcihcbiAgICAgIFJBUElFUi5Db2xsaWRlckRlc2MuY3Vib2lkKExBTkVfSEFMRl9XSURUSCwgMC4xLCBsYW5lTGVuIC8gMilcbiAgICAgICAgLnNldEZyaWN0aW9uKDAuMTEpXG4gICAgICAgIC5zZXRSZXN0aXR1dGlvbigwLjE1KSxcbiAgICAgIGxhbmVCb2R5XG4gICAgKTtcblxuICAgIC8vIExlZnQgYW5kIFJpZ2h0IHJlY2Vzc2VkIGd1dHRlcnMgKG5vIGJ1bXBlcnMhIFB1cmUgb2ZmaWNpYWwgcnVsZXMpXG4gICAgZm9yIChjb25zdCBzaWduIG9mIFstMSwgMV0pIHtcbiAgICAgIGNvbnN0IGd4ID0gc2lnbiAqIChMQU5FX0hBTEZfV0lEVEggKyBHVVRURVJfV0lEVEggKiAwLjUpO1xuICAgICAgLy8gR3V0dGVyIGZsb29yIChsb3dlciB0aGFuIGxhbmUgc3VyZmFjZSBzbyBiYWxsIGdlbnVpbmVseSBkcm9wcyBpbilcbiAgICAgIGNvbnN0IGdGbG9vciA9IHRoaXMud29ybGQuY3JlYXRlUmlnaWRCb2R5KFxuICAgICAgICBSQVBJRVIuUmlnaWRCb2R5RGVzYy5maXhlZCgpLnNldFRyYW5zbGF0aW9uKGd4LCAtMC4xNzUsIC05LjgpXG4gICAgICApO1xuICAgICAgdGhpcy53b3JsZC5jcmVhdGVDb2xsaWRlcihcbiAgICAgICAgUkFQSUVSLkNvbGxpZGVyRGVzYy5jdWJvaWQoR1VUVEVSX1dJRFRIICogMC41MiwgMC4wOCwgMTAuNilcbiAgICAgICAgICAuc2V0RnJpY3Rpb24oMC4xNClcbiAgICAgICAgICAuc2V0UmVzdGl0dXRpb24oMC4xKSxcbiAgICAgICAgZ0Zsb29yXG4gICAgICApO1xuXG4gICAgICAvLyBPdXRlciBndXR0ZXIgd2FsbCAobGFuZSBkaXZpZGVyIHdhbGwgc28gYmFsbCBzdGF5cyBpbnNpZGUgZ3V0dGVyIGNoYW5uZWwpXG4gICAgICBjb25zdCBvdXRlclggPSBzaWduICogKExBTkVfSEFMRl9XSURUSCArIEdVVFRFUl9XSURUSCArIDAuMDQpO1xuICAgICAgY29uc3Qgd2FsbCA9IHRoaXMud29ybGQuY3JlYXRlUmlnaWRCb2R5KFxuICAgICAgICBSQVBJRVIuUmlnaWRCb2R5RGVzYy5maXhlZCgpLnNldFRyYW5zbGF0aW9uKG91dGVyWCwgMC4xOCwgLTkuOClcbiAgICAgICk7XG4gICAgICB0aGlzLndvcmxkLmNyZWF0ZUNvbGxpZGVyKFxuICAgICAgICBSQVBJRVIuQ29sbGlkZXJEZXNjLmN1Ym9pZCgwLjA1LCAwLjQyLCAxMS4yKVxuICAgICAgICAgIC5zZXRGcmljdGlvbigwLjIpXG4gICAgICAgICAgLnNldFJlc3RpdHV0aW9uKDAuMjUpLFxuICAgICAgICB3YWxsXG4gICAgICApO1xuICAgIH1cblxuICAgIC8vIFBpdCBmbG9vciAmIHJlYXIgY3VzaGlvbiBiYWNrc3RvcCBiZWhpbmQgcGluIGRlY2tcbiAgICBjb25zdCBwaXRGbG9vciA9IHRoaXMud29ybGQuY3JlYXRlUmlnaWRCb2R5KFxuICAgICAgUkFQSUVSLlJpZ2lkQm9keURlc2MuZml4ZWQoKS5zZXRUcmFuc2xhdGlvbigwLCAtMC41NSwgLTIwLjYpXG4gICAgKTtcbiAgICB0aGlzLndvcmxkLmNyZWF0ZUNvbGxpZGVyKFxuICAgICAgUkFQSUVSLkNvbGxpZGVyRGVzYy5jdWJvaWQoMS4xLCAwLjEsIDEuMykuc2V0RnJpY3Rpb24oMC42KS5zZXRSZXN0aXR1dGlvbigwLjEpLFxuICAgICAgcGl0Rmxvb3JcbiAgICApO1xuXG4gICAgY29uc3QgYmFja3N0b3AgPSB0aGlzLndvcmxkLmNyZWF0ZVJpZ2lkQm9keShcbiAgICAgIFJBUElFUi5SaWdpZEJvZHlEZXNjLmZpeGVkKCkuc2V0VHJhbnNsYXRpb24oMCwgMC4yNSwgLTIxLjQpXG4gICAgKTtcbiAgICB0aGlzLndvcmxkLmNyZWF0ZUNvbGxpZGVyKFxuICAgICAgUkFQSUVSLkNvbGxpZGVyRGVzYy5jdWJvaWQoMS4yLCAwLjksIDAuMTUpLnNldEZyaWN0aW9uKDAuNSkuc2V0UmVzdGl0dXRpb24oMC4yKSxcbiAgICAgIGJhY2tzdG9wXG4gICAgKTtcblxuICAgIC8vIFNpZGUga2lja2JhY2tzIG5leHQgdG8gcGluIGRlY2sgKHJlYWxpc3RpYyBwaW4gYm91bmNlIG9mZiBzaWRlIHdhbGxzISlcbiAgICBmb3IgKGNvbnN0IHNpZ24gb2YgWy0xLCAxXSkge1xuICAgICAgY29uc3Qga2lja1ggPSBzaWduICogKExBTkVfSEFMRl9XSURUSCArIEdVVFRFUl9XSURUSCArIDAuMDIpO1xuICAgICAgY29uc3Qga2IgPSB0aGlzLndvcmxkLmNyZWF0ZVJpZ2lkQm9keShcbiAgICAgICAgUkFQSUVSLlJpZ2lkQm9keURlc2MuZml4ZWQoKS5zZXRUcmFuc2xhdGlvbihraWNrWCwgMC4yNSwgLTE5LjIpXG4gICAgICApO1xuICAgICAgdGhpcy53b3JsZC5jcmVhdGVDb2xsaWRlcihcbiAgICAgICAgUkFQSUVSLkNvbGxpZGVyRGVzYy5jdWJvaWQoMC4wNSwgMC41LCAyLjIpXG4gICAgICAgICAgLnNldEZyaWN0aW9uKDAuMjUpXG4gICAgICAgICAgLnNldFJlc3RpdHV0aW9uKDAuNDUpLFxuICAgICAgICBrYlxuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUJhbGxCb2R5KCk6IHZvaWQge1xuICAgIGNvbnN0IGRlc2MgPSBSQVBJRVIuUmlnaWRCb2R5RGVzYy5keW5hbWljKClcbiAgICAgIC5zZXRUcmFuc2xhdGlvbigwLCBCQUxMX1JBRElVUyArIDAuMDA1LCAxLjQpXG4gICAgICAuc2V0TGluZWFyRGFtcGluZygwLjAzKVxuICAgICAgLnNldEFuZ3VsYXJEYW1waW5nKDAuMDgpO1xuICAgIHRoaXMuYmFsbEJvZHkgPSB0aGlzLndvcmxkLmNyZWF0ZVJpZ2lkQm9keShkZXNjKTtcbiAgICB0aGlzLmJhbGxDb2xsaWRlciA9IHRoaXMud29ybGQuY3JlYXRlQ29sbGlkZXIoXG4gICAgICBSQVBJRVIuQ29sbGlkZXJEZXNjLmJhbGwoQkFMTF9SQURJVVMpXG4gICAgICAgIC5zZXREZW5zaXR5KDEyNTApIC8vIH42Ljgga2cgZm9yIDE1IGxiIGJhbGxcbiAgICAgICAgLnNldEZyaWN0aW9uKDAuMTQpXG4gICAgICAgIC5zZXRSZXN0aXR1dGlvbigwLjIyKSxcbiAgICAgIHRoaXMuYmFsbEJvZHlcbiAgICApO1xuICAgIHRoaXMuYmFsbEJvZHkuc2V0Qm9keVR5cGUoUkFQSUVSLlJpZ2lkQm9keVR5cGUuS2luZW1hdGljUG9zaXRpb25CYXNlZCwgdHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVBpbnMoKTogdm9pZCB7XG4gICAgdGhpcy5waW5zID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnBpbkNvb3Jkcy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgeyB4LCB6IH0gPSB0aGlzLnBpbkNvb3Jkc1tpXTtcbiAgICAgIGNvbnN0IGJvZHkgPSB0aGlzLndvcmxkLmNyZWF0ZVJpZ2lkQm9keShcbiAgICAgICAgUkFQSUVSLlJpZ2lkQm9keURlc2MuZHluYW1pYygpXG4gICAgICAgICAgLnNldFRyYW5zbGF0aW9uKHgsIDAuMDAyLCB6KVxuICAgICAgICAgIC5zZXRMaW5lYXJEYW1waW5nKDAuMDgpXG4gICAgICAgICAgLnNldEFuZ3VsYXJEYW1waW5nKDAuMTYpXG4gICAgICApO1xuICAgICAgLy8gQ29tcG91bmQgY29sbGlkZXI6IHdpZGUgc3RhYmxlIGxvd2VyIGJlbGx5ICsgdXBwZXIgbmVjay9oZWFkXG4gICAgICAvLyBCYXNlIGN5bGluZGVyIGtlZXBzIHBpbnMgc3RhbmRpbmcgY2xlYW5seSBvbiB0aGUgZGVja1xuICAgICAgdGhpcy53b3JsZC5jcmVhdGVDb2xsaWRlcihcbiAgICAgICAgUkFQSUVSLkNvbGxpZGVyRGVzYy5jeWxpbmRlcigwLjA3NSwgMC4wNTQpXG4gICAgICAgICAgLnNldFRyYW5zbGF0aW9uKDAsIDAuMDc1LCAwKVxuICAgICAgICAgIC5zZXRNYXNzKDEuMTUpXG4gICAgICAgICAgLnNldEZyaWN0aW9uKDAuMzIpXG4gICAgICAgICAgLnNldFJlc3RpdHV0aW9uKDAuNDIpLFxuICAgICAgICBib2R5XG4gICAgICApO1xuICAgICAgLy8gVXBwZXIgYm9keS9oZWFkIGN5bGluZGVyXG4gICAgICB0aGlzLndvcmxkLmNyZWF0ZUNvbGxpZGVyKFxuICAgICAgICBSQVBJRVIuQ29sbGlkZXJEZXNjLmN5bGluZGVyKDAuMTEsIDAuMDM0KVxuICAgICAgICAgIC5zZXRUcmFuc2xhdGlvbigwLCAwLjI2LCAwKVxuICAgICAgICAgIC5zZXRNYXNzKDAuMzgpXG4gICAgICAgICAgLnNldEZyaWN0aW9uKDAuMjgpXG4gICAgICAgICAgLnNldFJlc3RpdHV0aW9uKDAuNDUpLFxuICAgICAgICBib2R5XG4gICAgICApO1xuXG4gICAgICB0aGlzLnBpbnMucHVzaCh7XG4gICAgICAgIGluZGV4OiBpLFxuICAgICAgICBib2R5LFxuICAgICAgICBhY3RpdmU6IHRydWUsXG4gICAgICAgIGluaXRpYWxYOiB4LFxuICAgICAgICBpbml0aWFsWjogeixcbiAgICAgICAgcHJldlZ4OiAwLFxuICAgICAgICBwcmV2Vnk6IDAsXG4gICAgICAgIHByZXZWejogMCxcbiAgICAgICAgd2FzU3RhbmRpbmc6IHRydWUsXG4gICAgICB9KTtcbiAgICAgIHRoaXMucGluUG9zZXNDYWNoZS5wdXNoKHtcbiAgICAgICAgaW5kZXg6IGksXG4gICAgICAgIHN0YW5kaW5nOiB0cnVlLFxuICAgICAgICBhY3RpdmU6IHRydWUsXG4gICAgICAgIHBvc2l0aW9uOiBuZXcgVEhSRUUuVmVjdG9yMyh4LCAwLjAwMiwgeiksXG4gICAgICAgIHF1YXRlcm5pb246IG5ldyBUSFJFRS5RdWF0ZXJuaW9uKCksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVzZXRBbGxQaW5zKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhbmRpbmdDb3VudENhY2hlID0gdGhpcy5waW5zLmxlbmd0aDtcbiAgICB0aGlzLmFjdGl2ZUNvdW50Q2FjaGUgPSB0aGlzLnBpbnMubGVuZ3RoO1xuICAgIHRoaXMucGluc1NldHRsZWRDYWNoZSA9IHRydWU7XG4gICAgY29uc3QgelZlYyA9IHRoaXMuc2NyYXRjaFZlYztcbiAgICBjb25zdCBpZFEgPSB0aGlzLnNjcmF0Y2hRdWF0O1xuICAgIGlkUS54ID0gMDsgaWRRLnkgPSAwOyBpZFEueiA9IDA7IGlkUS53ID0gMTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5waW5zLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5waW5zW2ldO1xuICAgICAgcC5hY3RpdmUgPSB0cnVlO1xuICAgICAgcC5wcmV2VnggPSAwO1xuICAgICAgcC5wcmV2VnkgPSAwO1xuICAgICAgcC5wcmV2VnogPSAwO1xuICAgICAgcC53YXNTdGFuZGluZyA9IHRydWU7XG4gICAgICBwLmJvZHkuc2V0RW5hYmxlZCh0cnVlKTtcbiAgICAgIHpWZWMueCA9IHAuaW5pdGlhbFg7IHpWZWMueSA9IDAuMDAyOyB6VmVjLnogPSBwLmluaXRpYWxaO1xuICAgICAgcC5ib2R5LnNldFRyYW5zbGF0aW9uKHpWZWMsIHRydWUpO1xuICAgICAgcC5ib2R5LnNldFJvdGF0aW9uKGlkUSwgdHJ1ZSk7XG4gICAgICB6VmVjLnggPSAwOyB6VmVjLnkgPSAwOyB6VmVjLnogPSAwO1xuICAgICAgcC5ib2R5LnNldExpbnZlbCh6VmVjLCB0cnVlKTtcbiAgICAgIHAuYm9keS5zZXRBbmd2ZWwoelZlYywgdHJ1ZSk7XG4gICAgICBwLmJvZHkuc2xlZXAoKTtcblxuICAgICAgY29uc3Qgb3V0ID0gdGhpcy5waW5Qb3Nlc0NhY2hlW2ldO1xuICAgICAgb3V0LmFjdGl2ZSA9IHRydWU7XG4gICAgICBvdXQuc3RhbmRpbmcgPSB0cnVlO1xuICAgICAgb3V0LnBvc2l0aW9uLnNldChwLmluaXRpYWxYLCAwLjAwMiwgcC5pbml0aWFsWik7XG4gICAgICBvdXQucXVhdGVybmlvbi5zZXQoMCwgMCwgMCwgMSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGNsZWFyRmFsbGVuUGluc09ubHkoKTogdm9pZCB7XG4gICAgbGV0IGFjdGl2ZUNvdW50ID0gMDtcbiAgICBsZXQgc3RhbmRpbmdDb3VudCA9IDA7XG4gICAgY29uc3QgelZlYyA9IHRoaXMuc2NyYXRjaFZlYztcbiAgICBjb25zdCBpZFEgPSB0aGlzLnNjcmF0Y2hRdWF0O1xuICAgIGlkUS54ID0gMDsgaWRRLnkgPSAwOyBpZFEueiA9IDA7IGlkUS53ID0gMTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5waW5zLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5waW5zW2ldO1xuICAgICAgY29uc3Qgb3V0ID0gdGhpcy5waW5Qb3Nlc0NhY2hlW2ldO1xuICAgICAgaWYgKCFwLmFjdGl2ZSkge1xuICAgICAgICBvdXQuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIG91dC5zdGFuZGluZyA9IGZhbHNlO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHAucHJldlZ4ID0gMDtcbiAgICAgIHAucHJldlZ5ID0gMDtcbiAgICAgIHAucHJldlZ6ID0gMDtcbiAgICAgIGlmICghdGhpcy5pc1BpblN0YW5kaW5nKHApKSB7XG4gICAgICAgIHAuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHAud2FzU3RhbmRpbmcgPSBmYWxzZTtcbiAgICAgICAgcC5ib2R5LnNldEVuYWJsZWQoZmFsc2UpO1xuICAgICAgICB6VmVjLnggPSBwLmluaXRpYWxYOyB6VmVjLnkgPSAtNTsgelZlYy56ID0gcC5pbml0aWFsWjtcbiAgICAgICAgcC5ib2R5LnNldFRyYW5zbGF0aW9uKHpWZWMsIGZhbHNlKTtcbiAgICAgICAgb3V0LmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICBvdXQuc3RhbmRpbmcgPSBmYWxzZTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZUNvdW50Kys7XG4gICAgICAgIHN0YW5kaW5nQ291bnQrKztcbiAgICAgICAgcC53YXNTdGFuZGluZyA9IHRydWU7XG4gICAgICAgIC8vIFJlLXNldHRsZSBzdGFuZGluZyBwaW5zIG5lYXRseSBvbiB0aGVpciBzcG90c1xuICAgICAgICB6VmVjLnggPSBwLmluaXRpYWxYOyB6VmVjLnkgPSAwLjAwMjsgelZlYy56ID0gcC5pbml0aWFsWjtcbiAgICAgICAgcC5ib2R5LnNldFRyYW5zbGF0aW9uKHpWZWMsIHRydWUpO1xuICAgICAgICBwLmJvZHkuc2V0Um90YXRpb24oaWRRLCB0cnVlKTtcbiAgICAgICAgelZlYy54ID0gMDsgelZlYy55ID0gMDsgelZlYy56ID0gMDtcbiAgICAgICAgcC5ib2R5LnNldExpbnZlbCh6VmVjLCB0cnVlKTtcbiAgICAgICAgcC5ib2R5LnNldEFuZ3ZlbCh6VmVjLCB0cnVlKTtcbiAgICAgICAgcC5ib2R5LnNsZWVwKCk7XG5cbiAgICAgICAgb3V0LmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIG91dC5zdGFuZGluZyA9IHRydWU7XG4gICAgICAgIG91dC5wb3NpdGlvbi5zZXQocC5pbml0aWFsWCwgMC4wMDIsIHAuaW5pdGlhbFopO1xuICAgICAgICBvdXQucXVhdGVybmlvbi5zZXQoMCwgMCwgMCwgMSk7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMuYWN0aXZlQ291bnRDYWNoZSA9IGFjdGl2ZUNvdW50O1xuICAgIHRoaXMuc3RhbmRpbmdDb3VudENhY2hlID0gc3RhbmRpbmdDb3VudDtcbiAgICB0aGlzLnBpbnNTZXR0bGVkQ2FjaGUgPSB0cnVlO1xuICB9XG5cbiAgcHVibGljIHBsYWNlQmFsbEF0UmVhZHkoeDogbnVtYmVyLCB6ID0gMS42NSk6IHZvaWQge1xuICAgIHRoaXMuYmFsbFJlbGVhc2VkID0gZmFsc2U7XG4gICAgdGhpcy5iYWxsSW5HdXR0ZXIgPSBmYWxzZTtcbiAgICB0aGlzLmJhbGxFbnRlcmVkUGl0ID0gZmFsc2U7XG4gICAgdGhpcy5ndXR0ZXJOb3RpZmllZCA9IGZhbHNlO1xuICAgIHRoaXMucGluSGl0Tm90aWZpZWQgPSBmYWxzZTtcbiAgICB0aGlzLnBvY2tldE5vdGlmaWVkID0gZmFsc2U7XG4gICAgdGhpcy5iYWNrc3RvcE5vdGlmaWVkID0gZmFsc2U7XG4gICAgdGhpcy5waW5zV29rZW5Gb3JSb2xsID0gZmFsc2U7XG4gICAgdGhpcy5ob29rU3BpblN0cmVuZ3RoID0gMDtcblxuICAgIGNvbnN0IHYgPSB0aGlzLnNjcmF0Y2hWZWM7XG4gICAgY29uc3QgaWRRID0gdGhpcy5zY3JhdGNoUXVhdDtcbiAgICBpZFEueCA9IDA7IGlkUS55ID0gMDsgaWRRLnogPSAwOyBpZFEudyA9IDE7XG5cbiAgICB0aGlzLmJhbGxCb2R5LnNldEJvZHlUeXBlKFJBUElFUi5SaWdpZEJvZHlUeXBlLktpbmVtYXRpY1Bvc2l0aW9uQmFzZWQsIHRydWUpO1xuICAgIHYueCA9IHg7IHYueSA9IEJBTExfUkFESVVTICsgMC4wMDQ7IHYueiA9IHo7XG4gICAgdGhpcy5iYWxsQm9keS5zZXRUcmFuc2xhdGlvbih2LCB0cnVlKTtcbiAgICB0aGlzLmJhbGxCb2R5LnNldFJvdGF0aW9uKGlkUSwgdHJ1ZSk7XG4gICAgdi54ID0gMDsgdi55ID0gMDsgdi56ID0gMDtcbiAgICB0aGlzLmJhbGxCb2R5LnNldExpbnZlbCh2LCB0cnVlKTtcbiAgICB0aGlzLmJhbGxCb2R5LnNldEFuZ3ZlbCh2LCB0cnVlKTtcblxuICAgIHRoaXMuYmFsbFBvc0NhY2hlLnNldCh4LCBCQUxMX1JBRElVUyArIDAuMDA0LCB6KTtcbiAgICB0aGlzLmJhbGxRdWF0Q2FjaGUuc2V0KDAsIDAsIDAsIDEpO1xuICB9XG5cbiAgLyoqXG4gICAqIENvbXB1dGVzIHJlYWxpc3RpYyBwZW5kdWx1bSByZWxlYXNlIG1vbWVudHVtOlxuICAgKiAgIHZfcGVuZHVsdW0gPSBzcXJ0KDIgKiBnICogTCAqICgxIC0gY29zKHRoZXRhX21heCkpKVxuICAgKiBzY2FsZWQgY2xlYW5seSB0byByZWFsaXN0aWMgYm93bGluZyByZWxlYXNlIHNwZWVkcyAoNS4yIC0gMTAuNiBtL3MgXHUyMjQ4IDE5IC0gMzgga20vaCkuXG4gICAqL1xuICBwdWJsaWMgbGF1bmNoQmFsbChwYXJhbXM6IFRocm93UGFyYW1zKTogbnVtYmVyIHtcbiAgICB0aGlzLmJhbGxSZWxlYXNlZCA9IHRydWU7XG4gICAgdGhpcy5iYWxsSW5HdXR0ZXIgPSBmYWxzZTtcbiAgICB0aGlzLmJhbGxFbnRlcmVkUGl0ID0gZmFsc2U7XG4gICAgdGhpcy5ndXR0ZXJOb3RpZmllZCA9IGZhbHNlO1xuICAgIHRoaXMucGluSGl0Tm90aWZpZWQgPSBmYWxzZTtcbiAgICB0aGlzLnBvY2tldE5vdGlmaWVkID0gZmFsc2U7XG4gICAgdGhpcy5iYWNrc3RvcE5vdGlmaWVkID0gZmFsc2U7XG4gICAgdGhpcy5waW5zV29rZW5Gb3JSb2xsID0gZmFsc2U7XG4gICAgdGhpcy5waW5zU2V0dGxlZENhY2hlID0gZmFsc2U7XG5cbiAgICBjb25zdCBnID0gOS44MTtcbiAgICBjb25zdCBhcm1MZW4gPSAwLjcyO1xuICAgIGNvbnN0IGNsYW1wZWRQb3dlciA9IE1hdGgubWF4KDAuMTgsIE1hdGgubWluKDEuMCwgcGFyYW1zLnBvd2VyKSk7XG4gICAgY29uc3QgbWF4QW5nbGUgPSAoMC4zNSArIGNsYW1wZWRQb3dlciAqIDEuMzUpICogTWF0aC5QSSAqIDAuNTsgLy8gdXAgdG8gfjE1MyBkZWcgYmFja3N3aW5nXG4gICAgY29uc3QgcmF3UGVuZHVsdW1TcGVlZCA9IE1hdGguc3FydCgyICogZyAqIGFybUxlbiAqICgxIC0gTWF0aC5jb3MobWF4QW5nbGUpKSk7XG4gICAgLy8gQXBwbHkgY2hhcmFjdGVyIHNwZWVkIHRyYWl0IG11bHRpcGxpZXJcbiAgICBjb25zdCBzcGVlZE11bHQgPSBwYXJhbXMuc3BlZWRNdWx0ID8/IDEuMDtcbiAgICBjb25zdCByZWxlYXNlU3BlZWQgPSAoNC42ICsgcmF3UGVuZHVsdW1TcGVlZCAqIDEuMjUpICogc3BlZWRNdWx0O1xuXG4gICAgLy8gQXBwbHkgY2hhcmFjdGVyIGJhbGwgZGVuc2l0eSBvbmx5IHdoZW4gaXQgYWN0dWFsbHkgY2hhbmdlcyAoYXZvaWRzIHJlZHVuZGFudCBSYXBpZXIgbWFzcyByZWNvbXB1dGF0aW9uKVxuICAgIGlmIChcbiAgICAgIHRoaXMuYmFsbENvbGxpZGVyICYmXG4gICAgICB0eXBlb2YgcGFyYW1zLmJhbGxEZW5zaXR5ID09PSAnbnVtYmVyJyAmJlxuICAgICAgcGFyYW1zLmJhbGxEZW5zaXR5ICE9PSB0aGlzLmN1cnJlbnRCYWxsRGVuc2l0eVxuICAgICkge1xuICAgICAgdGhpcy5jdXJyZW50QmFsbERlbnNpdHkgPSBwYXJhbXMuYmFsbERlbnNpdHk7XG4gICAgICB0aGlzLmJhbGxDb2xsaWRlci5zZXREZW5zaXR5KHBhcmFtcy5iYWxsRGVuc2l0eSk7XG4gICAgfVxuICAgIHRoaXMuYWN0aXZlQmFja2VuZFN0YXJ0WiA9IHBhcmFtcy5iYWNrZW5kU3RhcnRaID8/IC05LjU7XG4gICAgdGhpcy5hY3RpdmVQaW5JbXBhY3RCb29zdCA9IHBhcmFtcy5waW5JbXBhY3RCb29zdCA/PyAxLjA7XG5cbiAgICAvLyBSZWxlYXNlIHRpbWluZyBlcnJvciBzY2FsZWQgYnkgY2hhcmFjdGVyIGNvbnRyb2wgdHJhaXRcbiAgICBjb25zdCByZWxlYXNlRXJyTXVsdCA9IHBhcmFtcy5yZWxlYXNlRXJyTXVsdCA/PyAxLjA7XG4gICAgY29uc3QgdGltaW5nQW5nbGVFcnIgPSBwYXJhbXMucmVsZWFzZU9mZnNldCAqIDAuMDU1ICogcmVsZWFzZUVyck11bHQ7XG4gICAgY29uc3QgZmluYWxBbmdsZSA9IHBhcmFtcy5hbmdsZVJhZCArIHRpbWluZ0FuZ2xlRXJyO1xuXG4gICAgY29uc3QgdnggPSBNYXRoLnNpbihmaW5hbEFuZ2xlKSAqIHJlbGVhc2VTcGVlZDtcbiAgICBjb25zdCB2eiA9IC1NYXRoLmNvcyhmaW5hbEFuZ2xlKSAqIHJlbGVhc2VTcGVlZDtcblxuICAgIC8vIEhvb2sgc3BpbiBzdHJlbmd0aCBzY2FsZWQgYnkgY2hhcmFjdGVyIGN1cnZlIHRyYWl0XG4gICAgY29uc3QgYmFzZUhvb2sgPSBwYXJhbXMuaG9va01vZGUgPT09ICdsZWZ0JyA/IC0xIDogcGFyYW1zLmhvb2tNb2RlID09PSAncmlnaHQnID8gMSA6IDA7XG4gICAgY29uc3QgaG9va011bHQgPSBwYXJhbXMuaG9va011bHQgPz8gMS4wO1xuICAgIHRoaXMuaG9va1NwaW5TdHJlbmd0aCA9IGJhc2VIb29rICogKDEuMjUgKyBjbGFtcGVkUG93ZXIgKiAxLjE1KSAqIGhvb2tNdWx0O1xuXG4gICAgY29uc3QgdiA9IHRoaXMuc2NyYXRjaFZlYztcbiAgICB0aGlzLmJhbGxCb2R5LnNldEJvZHlUeXBlKFJBUElFUi5SaWdpZEJvZHlUeXBlLkR5bmFtaWMsIHRydWUpO1xuICAgIHYueCA9IHBhcmFtcy5zdGFydFg7IHYueSA9IEJBTExfUkFESVVTICsgMC4wMDY7IHYueiA9IDAuMTU7XG4gICAgdGhpcy5iYWxsQm9keS5zZXRUcmFuc2xhdGlvbih2LCB0cnVlKTtcbiAgICB2LnggPSB2eDsgdi55ID0gLTAuMDU7IHYueiA9IHZ6O1xuICAgIHRoaXMuYmFsbEJvZHkuc2V0TGludmVsKHYsIHRydWUpO1xuICAgIC8vIEZvcndhcmQgcm9sbGluZyBhbmd1bGFyIHZlbG9jaXR5ICsgc2lkZS1heGlzIGhvb2sgc3BpblxuICAgIHYueCA9IHZ6IC8gQkFMTF9SQURJVVM7XG4gICAgdi55ID0gLXRoaXMuaG9va1NwaW5TdHJlbmd0aCAqIDQuNTtcbiAgICB2LnogPSAtdGhpcy5ob29rU3BpblN0cmVuZ3RoICogNi4wO1xuICAgIHRoaXMuYmFsbEJvZHkuc2V0QW5ndmVsKHYsIHRydWUpO1xuXG4gICAgdGhpcy5iYWxsUG9zQ2FjaGUuc2V0KHBhcmFtcy5zdGFydFgsIEJBTExfUkFESVVTICsgMC4wMDYsIDAuMTUpO1xuXG4gICAgLy8gS2VlcCBwaW5zIGFzbGVlcCB3aGlsZSBiYWxsIHJvbGxzIGRvd24gdGhlIDE4bSBsYW5lOyBSYXBpZXIgd2FrZXMgdGhlbSBhdXRvbWF0aWNhbGx5IG9uIGNvbnRhY3RcbiAgICAvLyAod2UgYWxzbyB3YWtlIHRoZW0gcmlnaHQgYmVmb3JlIHRoZSBwaW4gZGVjayBpbiBzdGVwRml4ZWQgZm9yIHJlbGlhYmxlIGltcGFjdCB0cmFuc2ZlcikuXG4gICAgcmV0dXJuIHJlbGVhc2VTcGVlZDtcbiAgfVxuXG4gIHByaXZhdGUgcGluc1dva2VuRm9yUm9sbCA9IGZhbHNlO1xuICBwcml2YXRlIHBpbkNsYWNrc0NhY2hlOiBudW1iZXJbXSA9IFtdO1xuICBwcml2YXRlIHN0ZXBFdmVudHNDYWNoZTogUGh5c2ljc1N0ZXBFdmVudHMgPSB7XG4gICAgZW50ZXJlZEd1dHRlcjogZmFsc2UsXG4gICAgaGl0UGluczogZmFsc2UsXG4gICAgaGl0QmFja3N0b3A6IGZhbHNlLFxuICAgIHBpbkltcGFjdFNwZWVkOiAwLFxuICAgIGVudGVyZWRQb2NrZXRXaW5kb3c6IGZhbHNlLFxuICAgIGJhbGxTcGVlZE1wczogMCxcbiAgICBiYWxsSW5HdXR0ZXI6IGZhbHNlLFxuICAgIGJhbGxJblBpdDogZmFsc2UsXG4gICAgcGluQ2xhY2tzOiBbXSxcbiAgICBwaW5zRmFsbGVuOiAwLFxuICAgIGJhbGxQb3M6IG5ldyBUSFJFRS5WZWN0b3IzKCksXG4gICAgYmFsbFF1YXQ6IG5ldyBUSFJFRS5RdWF0ZXJuaW9uKCksXG4gIH07XG5cbiAgcHVibGljIGlzTmVhclBpbkRlY2soKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMucGluc1dva2VuRm9yUm9sbCB8fCB0aGlzLnBpbkhpdE5vdGlmaWVkO1xuICB9XG5cbiAgcHVibGljIGlzQmFsbEluR3V0dGVyKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmJhbGxJbkd1dHRlcjtcbiAgfVxuXG4gIC8qKiBGYXN0IGFsbG9jYXRpb24tZnJlZSB1cHJpZ2h0IGNoZWNrOiB5LWNvbXBvbmVudCBvZiAoMCwxLDApIHJvdGF0ZWQgYnkgcXVhdGVybmlvbiBxIGlzIDEgLSAyKihxeF4yICsgcXpeMikuICovXG4gIHByaXZhdGUgc3RhdGljIGlzUG9zZVN0YW5kaW5nKFxuICAgIHR4OiBudW1iZXIsXG4gICAgdHk6IG51bWJlcixcbiAgICB0ejogbnVtYmVyLFxuICAgIHF4OiBudW1iZXIsXG4gICAgcXo6IG51bWJlclxuICApOiBib29sZWFuIHtcbiAgICBpZiAodHkgPCAtMC4xMiB8fCB0eiA8IFBJTl9ERUNLX0VORF9aIC0gMC4zNSB8fCBNYXRoLmFicyh0eCkgPiBMQU5FX0hBTEZfV0lEVEggKyAwLjEpIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgY29uc3QgdXBZID0gMSAtIDIgKiAocXggKiBxeCArIHF6ICogcXopO1xuICAgIHJldHVybiB1cFkgPiAwLjcyO1xuICB9XG5cbiAgcHVibGljIHN0ZXBGaXhlZChkdCA9IDEgLyA2MCk6IFBoeXNpY3NTdGVwRXZlbnRzIHtcbiAgICBsZXQgZW50ZXJlZEd1dHRlciA9IGZhbHNlO1xuICAgIGxldCBoaXRQaW5zID0gZmFsc2U7XG4gICAgbGV0IGhpdEJhY2tzdG9wID0gZmFsc2U7XG4gICAgbGV0IHBpbkltcGFjdFNwZWVkID0gMDtcbiAgICBsZXQgZW50ZXJlZFBvY2tldFdpbmRvdyA9IGZhbHNlO1xuICAgIGNvbnN0IHBpbkNsYWNrcyA9IHRoaXMucGluQ2xhY2tzQ2FjaGU7XG4gICAgcGluQ2xhY2tzLmxlbmd0aCA9IDA7XG4gICAgbGV0IHBpbnNGYWxsZW4gPSAwO1xuICAgIGxldCBuZWFyUGluRGVjayA9IHRoaXMucGluSGl0Tm90aWZpZWQ7XG5cbiAgICBpZiAodGhpcy5iYWxsUmVsZWFzZWQpIHtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMuYmFsbEJvZHkudHJhbnNsYXRpb24oKTtcbiAgICAgIGNvbnN0IHZlbCA9IHRoaXMuYmFsbEJvZHkubGludmVsKCk7XG5cbiAgICAgIC8vIE9uY2UgdGhlIGJhbGwgcGFzc2VzIHRoZSBiYWNrIG9mIHRoZSBwaW4gZGVjayBpbnRvIHRoZSBwaXQsIGl0IGNhbm5vdCByZXRyb2FjdGl2ZWx5IHRyaWdnZXIgZ3V0dGVyXG4gICAgICBpZiAoIXRoaXMuYmFsbEVudGVyZWRQaXQgJiYgcG9zLnogPD0gUElOX0RFQ0tfRU5EX1opIHtcbiAgICAgICAgdGhpcy5iYWxsRW50ZXJlZFBpdCA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIC8vIENoZWNrIGd1dHRlciBkcm9wIChzdHJpY3RseSBvdXRzaWRlIHdvb2RlbiBsYW5lIGJvYXJkcywgYmVmb3JlIHJlYWNoaW5nIHRoZSBwaXQgb3IgaGl0dGluZyBwaW5zKVxuICAgICAgaWYgKFxuICAgICAgICAhdGhpcy5iYWxsSW5HdXR0ZXIgJiZcbiAgICAgICAgIXRoaXMuYmFsbEVudGVyZWRQaXQgJiZcbiAgICAgICAgIXRoaXMucGluSGl0Tm90aWZpZWQgJiZcbiAgICAgICAgTWF0aC5hYnMocG9zLngpID4gTEFORV9IQUxGX1dJRFRIICsgMC4wMTUgJiZcbiAgICAgICAgcG9zLnogPCAtMC4yICYmXG4gICAgICAgIHBvcy56ID4gUElOX0RFQ0tfRU5EX1pcbiAgICAgICkge1xuICAgICAgICB0aGlzLmJhbGxJbkd1dHRlciA9IHRydWU7XG4gICAgICAgIGlmICghdGhpcy5ndXR0ZXJOb3RpZmllZCkge1xuICAgICAgICAgIHRoaXMuZ3V0dGVyTm90aWZpZWQgPSB0cnVlO1xuICAgICAgICAgIGVudGVyZWRHdXR0ZXIgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIEFwcGx5IHJlYWxpc3RpYyBkcnktYmFja2VuZCBob29rIGN1cnZlIHdoZW4gb24gbGFuZSBwYXN0IHRoZSBvaWwgcGF0dGVyblxuICAgICAgaWYgKFxuICAgICAgICAhdGhpcy5iYWxsSW5HdXR0ZXIgJiZcbiAgICAgICAgTWF0aC5hYnModGhpcy5ob29rU3BpblN0cmVuZ3RoKSA+IDAuMDEgJiZcbiAgICAgICAgcG9zLnogPCB0aGlzLmFjdGl2ZUJhY2tlbmRTdGFydFogJiZcbiAgICAgICAgcG9zLnogPiBIRUFEUElOX1ogLSAwLjRcbiAgICAgICkge1xuICAgICAgICBjb25zdCBiYWNrZW5kU3BhbiA9IE1hdGgubWF4KDMuNSwgTWF0aC5hYnMoSEVBRFBJTl9aIC0gdGhpcy5hY3RpdmVCYWNrZW5kU3RhcnRaKSAtIDEuNSk7XG4gICAgICAgIGNvbnN0IGJhY2tlbmRGYWN0b3IgPSBNYXRoLm1pbigxLCAoLXBvcy56IC0gTWF0aC5hYnModGhpcy5hY3RpdmVCYWNrZW5kU3RhcnRaKSkgLyBiYWNrZW5kU3Bhbik7XG4gICAgICAgIGNvbnN0IGxhdGVyYWxGb3JjZSA9IHRoaXMuaG9va1NwaW5TdHJlbmd0aCAqIGJhY2tlbmRGYWN0b3IgKiAxLjQ1O1xuICAgICAgICB0aGlzLnNjcmF0Y2hWZWMueCA9IGxhdGVyYWxGb3JjZSAqIGR0O1xuICAgICAgICB0aGlzLnNjcmF0Y2hWZWMueSA9IDA7XG4gICAgICAgIHRoaXMuc2NyYXRjaFZlYy56ID0gMDtcbiAgICAgICAgdGhpcy5iYWxsQm9keS5hcHBseUltcHVsc2UodGhpcy5zY3JhdGNoVmVjLCB0cnVlKTtcbiAgICAgIH1cblxuICAgICAgLy8gV2FrZSBzbGVlcGluZyBwaW5zIG9ubHkgd2hlbiB0aGUgYmFsbCBlbnRlcnMgdGhlIGZpbmFsIDEuOG0gYXBwcm9hY2ggdG8gdGhlIHBpbiBkZWNrXG4gICAgICBpZiAoIXRoaXMucGluc1dva2VuRm9yUm9sbCAmJiBwb3MueiA8PSBIRUFEUElOX1ogKyAxLjgpIHtcbiAgICAgICAgdGhpcy5waW5zV29rZW5Gb3JSb2xsID0gdHJ1ZTtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnBpbnMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICBjb25zdCBwID0gdGhpcy5waW5zW2ldO1xuICAgICAgICAgIGlmIChwLmFjdGl2ZSkgcC5ib2R5Lndha2VVcCgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5waW5zV29rZW5Gb3JSb2xsIHx8IHBvcy56IDw9IEhFQURQSU5fWiArIDEuMikge1xuICAgICAgICBuZWFyUGluRGVjayA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIC8vIERldGVjdCBwb2NrZXQgc2xvdy1tbyB3aW5kb3c6IHJpZ2h0IGJlZm9yZSBoaXR0aW5nIHRoZSBoZWFkcGluIC8gMS0zIG9yIDEtMiBwb2NrZXQhXG4gICAgICBpZiAoXG4gICAgICAgICF0aGlzLnBvY2tldE5vdGlmaWVkICYmXG4gICAgICAgICF0aGlzLmJhbGxJbkd1dHRlciAmJlxuICAgICAgICBwb3MueiA8PSBIRUFEUElOX1ogKyAyLjIgJiZcbiAgICAgICAgcG9zLnogPj0gSEVBRFBJTl9aIC0gMC4yNSAmJlxuICAgICAgICBNYXRoLmFicyhwb3MueCkgPCAwLjQwICYmXG4gICAgICAgIHRoaXMuc3RhbmRpbmdDb3VudENhY2hlID49IDNcbiAgICAgICkge1xuICAgICAgICB0aGlzLnBvY2tldE5vdGlmaWVkID0gdHJ1ZTtcbiAgICAgICAgZW50ZXJlZFBvY2tldFdpbmRvdyA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIC8vIERldGVjdCBmaXJzdCBwaW4gaW1wYWN0XG4gICAgICBpZiAoIXRoaXMucGluSGl0Tm90aWZpZWQgJiYgIXRoaXMuYmFsbEluR3V0dGVyICYmIHBvcy56IDw9IEhFQURQSU5fWiArIDAuMjUpIHtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnBpbnMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICBjb25zdCBwID0gdGhpcy5waW5zW2ldO1xuICAgICAgICAgIGlmICghcC5hY3RpdmUpIGNvbnRpbnVlO1xuICAgICAgICAgIGNvbnN0IHB2ID0gcC5ib2R5LmxpbnZlbCgpO1xuICAgICAgICAgIGNvbnN0IHBTcGVlZFNxID0gcHYueCAqIHB2LnggKyBwdi55ICogcHYueSArIHB2LnogKiBwdi56O1xuICAgICAgICAgIGlmIChwU3BlZWRTcSA+IDAuMjAyNSkge1xuICAgICAgICAgICAgdGhpcy5waW5IaXROb3RpZmllZCA9IHRydWU7XG4gICAgICAgICAgICBoaXRQaW5zID0gdHJ1ZTtcbiAgICAgICAgICAgIHBpbkltcGFjdFNwZWVkID0gTWF0aC5oeXBvdCh2ZWwueCwgdmVsLnksIHZlbC56KTtcbiAgICAgICAgICAgIC8vIEFwcGx5IGNoYXJhY3RlciBwaW4tY2FycnkgcG93ZXIgYm9udXMgKGUuZy4sIFBvd2VyLXR5cGUgS2VuamkncyBleHBsb3NpdmUgcGluIGFjdGlvbilcbiAgICAgICAgICAgIGlmICh0aGlzLmFjdGl2ZVBpbkltcGFjdEJvb3N0ID4gMS4wMikge1xuICAgICAgICAgICAgICBjb25zdCBib29zdCA9IHRoaXMuYWN0aXZlUGluSW1wYWN0Qm9vc3QgLSAxLjA7XG4gICAgICAgICAgICAgIHRoaXMuc2NyYXRjaFZlYy54ID0gdmVsLnggKiBib29zdCAqIDAuNTU7XG4gICAgICAgICAgICAgIHRoaXMuc2NyYXRjaFZlYy55ID0gMDtcbiAgICAgICAgICAgICAgdGhpcy5zY3JhdGNoVmVjLnogPSB2ZWwueiAqIGJvb3N0ICogMC42NTtcbiAgICAgICAgICAgICAgdGhpcy5iYWxsQm9keS5hcHBseUltcHVsc2UodGhpcy5zY3JhdGNoVmVjLCB0cnVlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBEZXRlY3QgcmVhciBiYWNrc3RvcCBjdXNoaW9uIGltcGFjdCBpbiB0aGUgcGl0XG4gICAgICBpZiAoIXRoaXMuYmFja3N0b3BOb3RpZmllZCAmJiBwb3MueiA8PSBQSU5fREVDS19FTkRfWiAtIDEuMTUpIHtcbiAgICAgICAgdGhpcy5iYWNrc3RvcE5vdGlmaWVkID0gdHJ1ZTtcbiAgICAgICAgaGl0QmFja3N0b3AgPSB0cnVlO1xuICAgICAgfVxuXG4gICAgICAvLyBLZWVwIGJhbGwgZnJvbSBib3VuY2luZyBiYWNrd2FyZHMgb3V0IG9mIHRoZSBwaXQgb3IgZmFsbGluZyBvdXQgb2Ygd29ybGQgYm91bmRzXG4gICAgICBpZiAocG9zLnogPCBQSU5fREVDS19FTkRfWiAtIDAuNSAmJiB2ZWwueiA+IDAuMikge1xuICAgICAgICB0aGlzLnNjcmF0Y2hWZWMueCA9IHZlbC54ICogMC40O1xuICAgICAgICB0aGlzLnNjcmF0Y2hWZWMueSA9IHZlbC55O1xuICAgICAgICB0aGlzLnNjcmF0Y2hWZWMueiA9IDA7XG4gICAgICAgIHRoaXMuYmFsbEJvZHkuc2V0TGludmVsKHRoaXMuc2NyYXRjaFZlYywgdHJ1ZSk7XG4gICAgICB9IGVsc2UgaWYgKHBvcy55IDwgLTEuNSB8fCBwb3MueiA8IC0yNCkge1xuICAgICAgICB0aGlzLnNjcmF0Y2hWZWMueCA9IDA7XG4gICAgICAgIHRoaXMuc2NyYXRjaFZlYy55ID0gMDtcbiAgICAgICAgdGhpcy5zY3JhdGNoVmVjLnogPSAwO1xuICAgICAgICB0aGlzLmJhbGxCb2R5LnNldExpbnZlbCh0aGlzLnNjcmF0Y2hWZWMsIGZhbHNlKTtcbiAgICAgICAgdGhpcy5iYWxsQm9keS5zZXRBbmd2ZWwodGhpcy5zY3JhdGNoVmVjLCBmYWxzZSk7XG4gICAgICAgIHRoaXMuYmFsbEJvZHkuc2xlZXAoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBdm9pZCBhY2Nlc3Npbmcgd29ybGQuaW50ZWdyYXRpb25QYXJhbWV0ZXJzIFdBU00gd3JhcHBlciBvbiBldmVyeSBzdGVwIHdoZW4gZHQgaXMgdW5jaGFuZ2VkXG4gICAgaWYgKE1hdGguYWJzKGR0IC0gdGhpcy5jdXJyZW50RHQpID4gMWUtNikge1xuICAgICAgdGhpcy5jdXJyZW50RHQgPSBkdDtcbiAgICAgIHRoaXMud29ybGQuaW50ZWdyYXRpb25QYXJhbWV0ZXJzLmR0ID0gZHQ7XG4gICAgfVxuICAgIHRoaXMud29ybGQuc3RlcCgpO1xuXG4gICAgLy8gU2NhbiBwaW5zIE9OQ0UgcGVyIHBoeXNpY3Mgc3RlcCB3aGVuIG5lYXIgdGhlIHBpbiBkZWNrLCBwb3B1bGF0aW5nIHBvc2VzLCBzdGFuZGluZyBjb3VudCwgYW5kIHNldHRsZWQgc3RhdGVcbiAgICBpZiAodGhpcy5iYWxsUmVsZWFzZWQgJiYgbmVhclBpbkRlY2spIHtcbiAgICAgIGxldCBzdGFuZGluZ0NvdW50ID0gMDtcbiAgICAgIGxldCBhbGxTZXR0bGVkID0gdHJ1ZTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5waW5zLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHAgPSB0aGlzLnBpbnNbaV07XG4gICAgICAgIGNvbnN0IG91dCA9IHRoaXMucGluUG9zZXNDYWNoZVtpXTtcbiAgICAgICAgaWYgKCFwLmFjdGl2ZSkge1xuICAgICAgICAgIG91dC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICBvdXQuc3RhbmRpbmcgPSBmYWxzZTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCB0ID0gcC5ib2R5LnRyYW5zbGF0aW9uKCk7XG4gICAgICAgIGNvbnN0IHEgPSBwLmJvZHkucm90YXRpb24oKTtcbiAgICAgICAgb3V0LmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIG91dC5wb3NpdGlvbi5zZXQodC54LCB0LnksIHQueik7XG4gICAgICAgIG91dC5xdWF0ZXJuaW9uLnNldChxLngsIHEueSwgcS56LCBxLncpO1xuXG4gICAgICAgIC8vIFB1dCBlc2NhcGVkL2RlZXAtcGl0IHBpbnMgdG8gc2xlZXAgc28gUmFwaWVyIG5ldmVyIGV4cGFuZHMgaXRzIGJyb2FkcGhhc2Ugb3Igd2FzdGVzIHNvbHZlciBjeWNsZXNcbiAgICAgICAgaWYgKHQueSA8IC0wLjY1IHx8IHQueiA8IC0yMyB8fCBNYXRoLmFicyh0LngpID4gMi41KSB7XG4gICAgICAgICAgcC5ib2R5LnNsZWVwKCk7XG4gICAgICAgICAgb3V0LnN0YW5kaW5nID0gZmFsc2U7XG4gICAgICAgICAgaWYgKHAud2FzU3RhbmRpbmcpIHtcbiAgICAgICAgICAgIHAud2FzU3RhbmRpbmcgPSBmYWxzZTtcbiAgICAgICAgICAgIHBpbnNGYWxsZW4rKztcbiAgICAgICAgICB9XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBwdiA9IHAuYm9keS5saW52ZWwoKTtcbiAgICAgICAgY29uc3QgZHZ4ID0gcHYueCAtIHAucHJldlZ4O1xuICAgICAgICBjb25zdCBkdnkgPSBwdi55IC0gcC5wcmV2Vnk7XG4gICAgICAgIGNvbnN0IGR2eiA9IHB2LnogLSBwLnByZXZWejtcbiAgICAgICAgY29uc3QgZHZTcSA9IGR2eCAqIGR2eCArIGR2eSAqIGR2eSArIGR2eiAqIGR2ejtcbiAgICAgICAgaWYgKGR2U3EgPiAxLjgyMjUgJiYgcGluQ2xhY2tzLmxlbmd0aCA8IDMpIHtcbiAgICAgICAgICBjb25zdCBkdiA9IE1hdGguc3FydChkdlNxKTtcbiAgICAgICAgICBwaW5DbGFja3MucHVzaChNYXRoLm1heCgwLjIyLCBNYXRoLm1pbigxLjAsIChkdiAtIDEuMCkgLyA1LjIpKSk7XG4gICAgICAgIH1cbiAgICAgICAgcC5wcmV2VnggPSBwdi54O1xuICAgICAgICBwLnByZXZWeSA9IHB2Lnk7XG4gICAgICAgIHAucHJldlZ6ID0gcHYuejtcblxuICAgICAgICBjb25zdCBzdGFuZGluZyA9IEJvd2xpbmdQaHlzaWNzLmlzUG9zZVN0YW5kaW5nKHQueCwgdC55LCB0LnosIHEueCwgcS56KTtcbiAgICAgICAgb3V0LnN0YW5kaW5nID0gc3RhbmRpbmc7XG4gICAgICAgIGlmIChzdGFuZGluZykge1xuICAgICAgICAgIHN0YW5kaW5nQ291bnQrKztcbiAgICAgICAgfSBlbHNlIGlmIChwLndhc1N0YW5kaW5nKSB7XG4gICAgICAgICAgcC53YXNTdGFuZGluZyA9IGZhbHNlO1xuICAgICAgICAgIHBpbnNGYWxsZW4rKztcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChhbGxTZXR0bGVkICYmIHQueSA+PSAtMC4zKSB7XG4gICAgICAgICAgY29uc3Qgc3BlZWRTcSA9IHB2LnggKiBwdi54ICsgcHYueSAqIHB2LnkgKyBwdi56ICogcHYuejtcbiAgICAgICAgICBpZiAoc3BlZWRTcSA+IDAuMDMyNCkge1xuICAgICAgICAgICAgYWxsU2V0dGxlZCA9IGZhbHNlO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb25zdCB3ID0gcC5ib2R5LmFuZ3ZlbCgpO1xuICAgICAgICAgICAgaWYgKHcueCAqIHcueCArIHcueSAqIHcueSArIHcueiAqIHcueiA+IDAuMjAyNSkge1xuICAgICAgICAgICAgICBhbGxTZXR0bGVkID0gZmFsc2U7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0aGlzLnN0YW5kaW5nQ291bnRDYWNoZSA9IHN0YW5kaW5nQ291bnQ7XG4gICAgICB0aGlzLnBpbnNTZXR0bGVkQ2FjaGUgPSBhbGxTZXR0bGVkO1xuICAgIH1cblxuICAgIGNvbnN0IGJ0ID0gdGhpcy5iYWxsQm9keS50cmFuc2xhdGlvbigpO1xuICAgIGNvbnN0IGJxID0gdGhpcy5iYWxsQm9keS5yb3RhdGlvbigpO1xuICAgIGNvbnN0IGJ2ID0gdGhpcy5iYWxsQm9keS5saW52ZWwoKTtcbiAgICB0aGlzLmJhbGxQb3NDYWNoZS5zZXQoYnQueCwgYnQueSwgYnQueik7XG4gICAgdGhpcy5iYWxsUXVhdENhY2hlLnNldChicS54LCBicS55LCBicS56LCBicS53KTtcbiAgICBpZiAodGhpcy5iYWxsUmVsZWFzZWQgJiYgIXRoaXMuYmFsbEVudGVyZWRQaXQgJiYgYnQueiA8PSBQSU5fREVDS19FTkRfWikge1xuICAgICAgdGhpcy5iYWxsRW50ZXJlZFBpdCA9IHRydWU7XG4gICAgfVxuICAgIGNvbnN0IGJhbGxJblBpdCA9IGJ0LnogPCBQSU5fREVDS19FTkRfWiAtIDAuMTIgfHwgYnQueSA8IC0wLjAyO1xuXG4gICAgY29uc3QgZXYgPSB0aGlzLnN0ZXBFdmVudHNDYWNoZTtcbiAgICBldi5lbnRlcmVkR3V0dGVyID0gZW50ZXJlZEd1dHRlcjtcbiAgICBldi5oaXRQaW5zID0gaGl0UGlucztcbiAgICBldi5oaXRCYWNrc3RvcCA9IGhpdEJhY2tzdG9wO1xuICAgIGV2LnBpbkltcGFjdFNwZWVkID0gcGluSW1wYWN0U3BlZWQ7XG4gICAgZXYuZW50ZXJlZFBvY2tldFdpbmRvdyA9IGVudGVyZWRQb2NrZXRXaW5kb3c7XG4gICAgZXYuYmFsbFNwZWVkTXBzID0gTWF0aC5oeXBvdChidi54LCBidi55LCBidi56KTtcbiAgICBldi5iYWxsSW5HdXR0ZXIgPSB0aGlzLmJhbGxJbkd1dHRlcjtcbiAgICBldi5iYWxsSW5QaXQgPSBiYWxsSW5QaXQ7XG4gICAgZXYucGluQ2xhY2tzID0gcGluQ2xhY2tzO1xuICAgIGV2LnBpbnNGYWxsZW4gPSBwaW5zRmFsbGVuO1xuICAgIGV2LmJhbGxQb3MgPSB0aGlzLmJhbGxQb3NDYWNoZTtcbiAgICBldi5iYWxsUXVhdCA9IHRoaXMuYmFsbFF1YXRDYWNoZTtcbiAgICByZXR1cm4gZXY7XG4gIH1cblxuICBwdWJsaWMgaXNQaW5TdGFuZGluZyhwOiBQaW5Cb2R5RW50cnkpOiBib29sZWFuIHtcbiAgICBpZiAoIXAuYWN0aXZlKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgdCA9IHAuYm9keS50cmFuc2xhdGlvbigpO1xuICAgIGNvbnN0IHEgPSBwLmJvZHkucm90YXRpb24oKTtcbiAgICByZXR1cm4gQm93bGluZ1BoeXNpY3MuaXNQb3NlU3RhbmRpbmcodC54LCB0LnksIHQueiwgcS54LCBxLnopO1xuICB9XG5cbiAgcHVibGljIGNvdW50U3RhbmRpbmdQaW5zKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuc3RhbmRpbmdDb3VudENhY2hlO1xuICB9XG5cbiAgcHVibGljIGNvdW50QWN0aXZlUGlucygpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLmFjdGl2ZUNvdW50Q2FjaGU7XG4gIH1cblxuICBwdWJsaWMgYXJlUGluc1NldHRsZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMucGluc1NldHRsZWRDYWNoZTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRCYWxsUG9zaXRpb24oKTogVEhSRUUuVmVjdG9yMyB7XG4gICAgcmV0dXJuIHRoaXMuYmFsbFBvc0NhY2hlO1xuICB9XG5cbiAgcHVibGljIGdldEJhbGxRdWF0ZXJuaW9uKCk6IFRIUkVFLlF1YXRlcm5pb24ge1xuICAgIHJldHVybiB0aGlzLmJhbGxRdWF0Q2FjaGU7XG4gIH1cblxuICBwdWJsaWMgZ2V0UGluUG9zZXMoKTogUGluUG9zZVtdIHtcbiAgICByZXR1cm4gdGhpcy5waW5Qb3Nlc0NhY2hlO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBCb3dsZXJJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgdHlwZSBTZnhOYW1lID1cbiAgfCAncm9sbCdcbiAgfCAncGluX2hpdCdcbiAgfCAnc3RyaWtlJ1xuICB8ICdndXR0ZXInXG4gIHwgJ3Nsb3dtbydcbiAgfCAndWlfY2xpY2snO1xuXG5leHBvcnQgdHlwZSBDaGFyYWN0ZXJWb2ljZUtpbmQgPSAnc3RhcnQnIHwgJ3N0cmlrZScgfCAnc2hvY2tlZCcgfCAndGF1bnQnO1xuXG5leHBvcnQgdHlwZSBWb2ljZU5hbWUgPVxuICB8ICd2b19zdHJpa2UnXG4gIHwgJ3ZvX3NwYXJlJ1xuICB8ICd2b19jbGFzc2ljX3N0YXJ0J1xuICB8ICd2b19jbGFzc2ljX3N0cmlrZSdcbiAgfCAndm9fY2xhc3NpY19zaG9ja2VkJ1xuICB8ICd2b19jbGFzc2ljX3RhdW50J1xuICB8ICd2b19jcmltc29uX3N0YXJ0J1xuICB8ICd2b19jcmltc29uX3N0cmlrZSdcbiAgfCAndm9fY3JpbXNvbl9zaG9ja2VkJ1xuICB8ICd2b19jcmltc29uX3RhdW50J1xuICB8ICd2b19yaXZhbF9zdGFydCdcbiAgfCAndm9fcml2YWxfc3RyaWtlJ1xuICB8ICd2b19yaXZhbF9zaG9ja2VkJ1xuICB8ICd2b19yaXZhbF90YXVudCdcbiAgfCAndm9fY3VydmVfc3RhcnQnXG4gIHwgJ3ZvX2N1cnZlX3N0cmlrZSdcbiAgfCAndm9fY3VydmVfc2hvY2tlZCdcbiAgfCAndm9fY3VydmVfdGF1bnQnO1xuXG5jb25zdCBTRlhfUEFUSFM6IFJlY29yZDxTZnhOYW1lLCBzdHJpbmc+ID0ge1xuICByb2xsOiAnYXNzZXRzL2F1ZGlvL3NmeF9yb2xsLndhdicsXG4gIHBpbl9oaXQ6ICdhc3NldHMvYXVkaW8vc2Z4X3Bpbl9oaXQud2F2JyxcbiAgc3RyaWtlOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdHJpa2Uud2F2JyxcbiAgZ3V0dGVyOiAnYXNzZXRzL2F1ZGlvL3NmeF9ndXR0ZXIud2F2JyxcbiAgc2xvd21vOiAnYXNzZXRzL2F1ZGlvL3NmeF9zbG93bW8ud2F2JyxcbiAgdWlfY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X3VpX2NsaWNrLndhdicsXG59O1xuXG5jb25zdCBWT0lDRV9QQVRIUzogUmVjb3JkPFZvaWNlTmFtZSwgc3RyaW5nPiA9IHtcbiAgdm9fc3RyaWtlOiAnYXNzZXRzL2F1ZGlvL3ZvX3N0cmlrZS53YXYnLFxuICB2b19zcGFyZTogJ2Fzc2V0cy9hdWRpby92b19zcGFyZS53YXYnLFxuICB2b19jbGFzc2ljX3N0YXJ0OiAnYXNzZXRzL2F1ZGlvL3ZvX2NsYXNzaWNfc3RhcnQud2F2JyxcbiAgdm9fY2xhc3NpY19zdHJpa2U6ICdhc3NldHMvYXVkaW8vdm9fY2xhc3NpY19zdHJpa2Uud2F2JyxcbiAgdm9fY2xhc3NpY19zaG9ja2VkOiAnYXNzZXRzL2F1ZGlvL3ZvX2NsYXNzaWNfc2hvY2tlZC53YXYnLFxuICB2b19jbGFzc2ljX3RhdW50OiAnYXNzZXRzL2F1ZGlvL3ZvX2NsYXNzaWNfdGF1bnQud2F2JyxcbiAgdm9fY3JpbXNvbl9zdGFydDogJ2Fzc2V0cy9hdWRpby92b19jcmltc29uX3N0YXJ0LndhdicsXG4gIHZvX2NyaW1zb25fc3RyaWtlOiAnYXNzZXRzL2F1ZGlvL3ZvX2NyaW1zb25fc3RyaWtlLndhdicsXG4gIHZvX2NyaW1zb25fc2hvY2tlZDogJ2Fzc2V0cy9hdWRpby92b19jcmltc29uX3Nob2NrZWQud2F2JyxcbiAgdm9fY3JpbXNvbl90YXVudDogJ2Fzc2V0cy9hdWRpby92b19jcmltc29uX3RhdW50LndhdicsXG4gIHZvX3JpdmFsX3N0YXJ0OiAnYXNzZXRzL2F1ZGlvL3ZvX3JpdmFsX3N0YXJ0LndhdicsXG4gIHZvX3JpdmFsX3N0cmlrZTogJ2Fzc2V0cy9hdWRpby92b19yaXZhbF9zdHJpa2Uud2F2JyxcbiAgdm9fcml2YWxfc2hvY2tlZDogJ2Fzc2V0cy9hdWRpby92b19yaXZhbF9zaG9ja2VkLndhdicsXG4gIHZvX3JpdmFsX3RhdW50OiAnYXNzZXRzL2F1ZGlvL3ZvX3JpdmFsX3RhdW50LndhdicsXG4gIHZvX2N1cnZlX3N0YXJ0OiAnYXNzZXRzL2F1ZGlvL3ZvX2N1cnZlX3N0YXJ0LndhdicsXG4gIHZvX2N1cnZlX3N0cmlrZTogJ2Fzc2V0cy9hdWRpby92b19jdXJ2ZV9zdHJpa2Uud2F2JyxcbiAgdm9fY3VydmVfc2hvY2tlZDogJ2Fzc2V0cy9hdWRpby92b19jdXJ2ZV9zaG9ja2VkLndhdicsXG4gIHZvX2N1cnZlX3RhdW50OiAnYXNzZXRzL2F1ZGlvL3ZvX2N1cnZlX3RhdW50LndhdicsXG59O1xuXG5jb25zdCBNQVhfQ09OQ1VSUkVOVF9WT0lDRVMgPSA4O1xuXG5jb25zdCBTSU5fTFVUX1NJWkUgPSAyMDQ4O1xuY29uc3QgU0lOX0xVVF9NQVNLID0gU0lOX0xVVF9TSVpFIC0gMTtcbmNvbnN0IFNJTl9MVVQgPSBuZXcgRmxvYXQzMkFycmF5KFNJTl9MVVRfU0laRSk7XG5mb3IgKGxldCBpID0gMDsgaSA8IFNJTl9MVVRfU0laRTsgaSsrKSB7XG4gIFNJTl9MVVRbaV0gPSBNYXRoLnNpbigoaSAvIFNJTl9MVVRfU0laRSkgKiBNYXRoLlBJICogMik7XG59XG5jb25zdCBUV09fUElfSU5WX0xVVCA9IFNJTl9MVVRfU0laRSAvIChNYXRoLlBJICogMik7XG5cbmZ1bmN0aW9uIGZhc3RTaW4ocmFkOiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gU0lOX0xVVFsocmFkICogVFdPX1BJX0lOVl9MVVQpICYgU0lOX0xVVF9NQVNLXTtcbn1cblxuLyoqXG4gKiBEZXRlcm1pbmlzdGljIFBSTkcgZm9yIHByZS1iYWtpbmcgY3Jpc3AgYWNvdXN0aWMgYnVmZmVycyB3aXRoIHplcm8gcnVudGltZSBzeW50aCBjb3N0LlxuICovXG5mdW5jdGlvbiBtYWtlUm5nKHNlZWQ6IG51bWJlcik6ICgpID0+IG51bWJlciB7XG4gIGxldCBzID0gc2VlZCA+Pj4gMDtcbiAgcmV0dXJuICgpID0+IHtcbiAgICBzID0gKHMgKiAxNjY0NTI1ICsgMTAxMzkwNDIyMykgPj4+IDA7XG4gICAgcmV0dXJuIHMgLyAweGZmZmZmZmZmO1xuICB9O1xufVxuXG4vKipcbiAqIEFkZHMgY2hlYXAsIG5hdHVyYWwgaW5kb29yIGJvd2xpbmctYWxsZXkgZWFybHkgcmVmbGVjdGlvbnMgKyBzaG9ydCB3YXJtIHJvb20gdGFpbFxuICogZGlyZWN0bHkgaW50byBhIHN0ZXJlbyBidWZmZXIgZHVyaW5nIHByZS1iYWtlIChaRVJPIHJ1bnRpbWUgQ29udm9sdmVyTm9kZSBGRlQgY29zdCkuXG4gKi9cbmZ1bmN0aW9uIGJha2VBbGxleUFtYmllbmNlU3RlcmVvKFxuICBsZWZ0OiBGbG9hdDMyQXJyYXksXG4gIHJpZ2h0OiBGbG9hdDMyQXJyYXksXG4gIHNyOiBudW1iZXIsXG4gIHdldE1peDogbnVtYmVyXG4pOiB2b2lkIHtcbiAgY29uc3QgbGVuID0gbGVmdC5sZW5ndGg7XG4gIGNvbnN0IHRhcHMgPSBbXG4gICAgeyBtczogMTMsIGdsOiAwLjMyLCBncjogMC4xOSB9LFxuICAgIHsgbXM6IDI0LCBnbDogMC4xNywgZ3I6IDAuMjkgfSxcbiAgICB7IG1zOiAzOSwgZ2w6IDAuMjEsIGdyOiAwLjE1IH0sXG4gICAgeyBtczogNTgsIGdsOiAwLjEzLCBncjogMC4xNiB9LFxuICAgIHsgbXM6IDg0LCBnbDogMC4wOSwgZ3I6IDAuMTEgfSxcbiAgXTtcblxuICAvLyBXb3JrIGZyb20gYSBjb3B5IG9mIHRoZSBkcnkgc2lnbmFsIHNvIHJlZmxlY3Rpb25zIGRvbid0IGJsb3cgdXBcbiAgY29uc3QgZHJ5TCA9IG5ldyBGbG9hdDMyQXJyYXkobGVmdCk7XG4gIGNvbnN0IGRyeVIgPSBuZXcgRmxvYXQzMkFycmF5KHJpZ2h0KTtcblxuICBmb3IgKGxldCB0ID0gMDsgdCA8IHRhcHMubGVuZ3RoOyB0KyspIHtcbiAgICBjb25zdCB0YXAgPSB0YXBzW3RdO1xuICAgIGNvbnN0IGRlbGF5ID0gTWF0aC5mbG9vcigodGFwLm1zIC8gMTAwMCkgKiBzcik7XG4gICAgaWYgKGRlbGF5IDw9IDAgfHwgZGVsYXkgPj0gbGVuKSBjb250aW51ZTtcbiAgICBjb25zdCBnbCA9IHRhcC5nbCAqIHdldE1peDtcbiAgICBjb25zdCBnciA9IHRhcC5nciAqIHdldE1peDtcbiAgICBsZXQgbHBMID0gMDtcbiAgICBsZXQgbHBSID0gMDtcbiAgICBmb3IgKGxldCBpID0gZGVsYXk7IGkgPCBsZW47IGkrKykge1xuICAgICAgLy8gR2VudGxlIGhhbGwgZGFtcGluZyBvbiByZWZsZWN0aW9uc1xuICAgICAgbHBMID0gbHBMICogMC4zMiArIGRyeUxbaSAtIGRlbGF5XSAqIDAuNjg7XG4gICAgICBscFIgPSBscFIgKiAwLjMyICsgZHJ5UltpIC0gZGVsYXldICogMC42ODtcbiAgICAgIGxlZnRbaV0gKz0gbHBMICogZ2wgKyBscFIgKiAoZ3IgKiAwLjM1KTtcbiAgICAgIHJpZ2h0W2ldICs9IGxwUiAqIGdyICsgbHBMICogKGdsICogMC4zNSk7XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIG5vcm1hbGl6ZVN0ZXJlbyhsZWZ0OiBGbG9hdDMyQXJyYXksIHJpZ2h0OiBGbG9hdDMyQXJyYXksIHRhcmdldFBlYWsgPSAwLjkpOiB2b2lkIHtcbiAgbGV0IHBlYWsgPSAwLjAwMTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZWZ0Lmxlbmd0aDsgaSsrKSB7XG4gICAgY29uc3QgYSA9IE1hdGguYWJzKGxlZnRbaV0pO1xuICAgIGNvbnN0IGIgPSBNYXRoLmFicyhyaWdodFtpXSk7XG4gICAgaWYgKGEgPiBwZWFrKSBwZWFrID0gYTtcbiAgICBpZiAoYiA+IHBlYWspIHBlYWsgPSBiO1xuICB9XG4gIGNvbnN0IHNjYWxlID0gdGFyZ2V0UGVhayAvIHBlYWs7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgbGVmdC5sZW5ndGg7IGkrKykge1xuICAgIGxlZnRbaV0gKj0gc2NhbGU7XG4gICAgcmlnaHRbaV0gKj0gc2NhbGU7XG4gIH1cbn1cblxuZXhwb3J0IGNsYXNzIEF1ZGlvTWFuYWdlciB7XG4gIHByaXZhdGUgbXV0ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSB1bmxvY2tlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbTogSFRNTEF1ZGlvRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHZvaWNlUGxheWVyOiBIVE1MQXVkaW9FbGVtZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2Z4UG9vbCA9IG5ldyBNYXA8U2Z4TmFtZSwgSFRNTEF1ZGlvRWxlbWVudFtdPigpO1xuXG4gIC8vIFVsdHJhLWxpZ2h0d2VpZ2h0IFdlYiBBdWRpbyBncmFwaCB3aXRoIHBlcnNpc3RlbnQgcmV1c2FibGUgR2Fpbi9GaWx0ZXIgbm9kZXNcbiAgLy8gKHplcm8gcGVyLXRocm93IEdhaW5Ob2RlL0JpcXVhZEZpbHRlck5vZGUgYWxsb2NhdGlvbiBvciBFdmVudFRhcmdldCBidWlsZHVwISlcbiAgcHJpdmF0ZSBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcm9sbExvd3Bhc3M6IEJpcXVhZEZpbHRlck5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByb2xsT3V0R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB2b2ljZUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2Z4R2FpblBvb2w6IEdhaW5Ob2RlW10gPSBbXTtcbiAgcHJpdmF0ZSBzZnhHYWluRnJlZTogYm9vbGVhbltdID0gW107XG4gIHByaXZhdGUgYWN0aXZlU291cmNlcyA9IG5ldyBTZXQ8QXVkaW9CdWZmZXJTb3VyY2VOb2RlPigpO1xuICBwcml2YXRlIGFjdGl2ZVZvaWNlcyA9IDA7XG5cbiAgLy8gUHJlLWJha2VkIGNyaXNwIGFjb3VzdGljIGJ1ZmZlcnNcbiAgcHJpdmF0ZSBsYW5lUnVtYmxlQnVmOiBBdWRpb0J1ZmZlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHVpQ2xpY2tCdWY6IEF1ZGlvQnVmZmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2xvd21vQnVmOiBBdWRpb0J1ZmZlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBvY2tldEltcGFjdEJ1ZjogQXVkaW9CdWZmZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwaW5DbGFja0J1ZnM6IEF1ZGlvQnVmZmVyW10gPSBbXTtcbiAgcHJpdmF0ZSBwaW5TY2F0dGVyQnVmczogQXVkaW9CdWZmZXJbXSA9IFtdO1xuICBwcml2YXRlIGd1dHRlckRyb3BCdWY6IEF1ZGlvQnVmZmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYmFja3N0b3BUaHVkQnVmOiBBdWRpb0J1ZmZlciB8IG51bGwgPSBudWxsO1xuXG4gIC8vIExhemlseSBwcmUtYmFrZWQgY2VsZWJyYXRpb24gYnVmZmVycyAoY3Jvd2QgYnV6eiArIGx1eHVyaW91cyBmYW5mYXJlKVxuICBwcml2YXRlIHN0cmlrZUNyb3dkQnVmOiBBdWRpb0J1ZmZlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNwYXJlQ3Jvd2RCdWY6IEF1ZGlvQnVmZmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc3RyaWtlRmFuZmFyZUJ1ZjogQXVkaW9CdWZmZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB0dXJrZXlGYW5mYXJlQnVmOiBBdWRpb0J1ZmZlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNwYXJlRmFuZmFyZUJ1ZjogQXVkaW9CdWZmZXIgfCBudWxsID0gbnVsbDtcblxuICAvLyBCb3VuZGVkIFdlYkF1ZGlvIGNhY2hlIGZvciBkZWNvZGVkIHZvaWNlIGNsaXBzIChhdm9pZHMgSFRNTEF1ZGlvRWxlbWVudCBwaXBlbGluZSB0ZWFyZG93bi9yZS1jcmVhdGlvbilcbiAgcHJpdmF0ZSB2b2ljZUJ1ZkNhY2hlID0gbmV3IE1hcDxWb2ljZU5hbWUsIEF1ZGlvQnVmZmVyPigpO1xuICBwcml2YXRlIHZvaWNlRmV0Y2hJbkZsaWdodCA9IG5ldyBTZXQ8Vm9pY2VOYW1lPigpO1xuICBwcml2YXRlIGFjdGl2ZVZvaWNlU291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGUgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIHJvbGxTb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJvbGxBY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0Um9sbFVwZGF0ZU1zID0gMDtcblxuICAvLyBDb29sZG93bnMgdG8ga2VlcCBwaW4gc2NhdHRlciBjcmlzcCBhbmQgbGlnaHR3ZWlnaHRcbiAgcHJpdmF0ZSBsYXN0Q2xhY2tNcyA9IDA7XG4gIHByaXZhdGUgbGFzdEZhbGxNcyA9IDA7XG5cbiAgcHVibGljIHVubG9jaygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQpIHtcbiAgICAgIHRoaXMudW5sb2NrZWQgPSB0cnVlO1xuXG4gICAgICB0aGlzLmJnbSA9IG5ldyBBdWRpbygnYXNzZXRzL2F1ZGlvL2JnbV9hbGxleS5tcDMnKTtcbiAgICAgIHRoaXMuYmdtLmxvb3AgPSB0cnVlO1xuICAgICAgdGhpcy5iZ20udm9sdW1lID0gdGhpcy5tdXRlZCA/IDAgOiAwLjI1O1xuICAgICAgdGhpcy5iZ20ucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcblxuICAgICAgdGhpcy5pbml0V2ViQXVkaW8oKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuY3R4ICYmIHRoaXMuY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdGhpcy5jdHgucmVzdW1lKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbWF0Y2hBdWRpb1ByZXBhcmVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmFrZVF1ZXVlOiBBcnJheTwoKSA9PiB2b2lkPiA9IFtdO1xuICBwcml2YXRlIGJha2VTY2hlZHVsZWQgPSBmYWxzZTtcblxuICBwcml2YXRlIGluaXRXZWJBdWRpbygpOiB2b2lkIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICB3aW5kb3cuQXVkaW9Db250ZXh0IHx8XG4gICAgICAgICh3aW5kb3cgYXMgdW5rbm93biBhcyB7IHdlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHQgfSkud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgaWYgKCFBdWRpb0N0eCkgcmV0dXJuO1xuXG4gICAgICBjb25zdCBjdHggPSBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIGNvbnN0IG1hc3RlciA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBtYXN0ZXIuZ2Fpbi52YWx1ZSA9IHRoaXMubXV0ZWQgPyAwIDogMS4wO1xuICAgICAgbWFzdGVyLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcblxuICAgICAgLy8gUGVyc2lzdGVudCByb2xsIGZpbHRlciArIGdhaW4gY2hhaW4gKHJldXNlZCBhY3Jvc3MgZXZlcnkgdGhyb3cpXG4gICAgICBjb25zdCByb2xsTHAgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgICByb2xsTHAudHlwZSA9ICdsb3dwYXNzJztcbiAgICAgIHJvbGxMcC5mcmVxdWVuY3kudmFsdWUgPSAyNDA7XG4gICAgICByb2xsTHAuUS52YWx1ZSA9IDAuOTtcbiAgICAgIGNvbnN0IHJvbGxHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHJvbGxHYWluLmdhaW4udmFsdWUgPSAwO1xuICAgICAgcm9sbExwLmNvbm5lY3Qocm9sbEdhaW4pO1xuICAgICAgcm9sbEdhaW4uY29ubmVjdChtYXN0ZXIpO1xuXG4gICAgICAvLyBQZXJzaXN0ZW50IHZvaWNlIGdhaW4gbm9kZSAocmV1c2VkIGFjcm9zcyBldmVyeSB2b2ljZSBjbGlwKVxuICAgICAgY29uc3QgdkdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgdkdhaW4uZ2Fpbi52YWx1ZSA9IDAuODg7XG4gICAgICB2R2Fpbi5jb25uZWN0KG1hc3Rlcik7XG5cbiAgICAgIC8vIEZpeGVkIHBvb2wgb2YgcmV1c2FibGUgR2Fpbk5vZGVzIGZvciBvbmUtc2hvdCBTRlggKHByZXZlbnRzIHBlci1zb3VuZCBHYWluTm9kZSBjaHVybilcbiAgICAgIHRoaXMuc2Z4R2FpblBvb2wgPSBbXTtcbiAgICAgIHRoaXMuc2Z4R2FpbkZyZWUgPSBbXTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgTUFYX0NPTkNVUlJFTlRfVk9JQ0VTICsgNDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBnLmdhaW4udmFsdWUgPSAxO1xuICAgICAgICBnLmNvbm5lY3QobWFzdGVyKTtcbiAgICAgICAgdGhpcy5zZnhHYWluUG9vbC5wdXNoKGcpO1xuICAgICAgICB0aGlzLnNmeEdhaW5GcmVlLnB1c2godHJ1ZSk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuY3R4ID0gY3R4O1xuICAgICAgdGhpcy5tYXN0ZXJHYWluID0gbWFzdGVyO1xuICAgICAgdGhpcy5yb2xsTG93cGFzcyA9IHJvbGxMcDtcbiAgICAgIHRoaXMucm9sbE91dEdhaW4gPSByb2xsR2FpbjtcbiAgICAgIHRoaXMudm9pY2VHYWluID0gdkdhaW47XG5cbiAgICAgIC8vIE9ubHkgYmFrZSB0aGUgdGlueSA0MG1zIFVJIGNsaWNrIHN5bmNocm9ub3VzbHkgKDwwLjJtcykgc28gYnV0dG9uIGNsaWNrcyBORVZFUiBzdHV0dGVyLlxuICAgICAgLy8gQWxsIGdhbWVwbGF5ICYgY2VsZWJyYXRpb24gYnVmZmVycyBhcmUgYmFrZWQgbGF6aWx5IGluIHNtYWxsIGlkbGUgc2xpY2VzIGFmdGVyIG1hdGNoIHN0YXJ0LlxuICAgICAgdGhpcy51aUNsaWNrQnVmID0gdGhpcy5jcmVhdGVVaUNsaWNrQnVmZmVyKGN0eCk7XG5cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIGN0eC5yZXN1bWUoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICB0aGlzLmN0eCA9IG51bGw7XG4gICAgICB0aGlzLm1hc3RlckdhaW4gPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBRdWV1ZXMgbGlnaHR3ZWlnaHQgYmFja2dyb3VuZCBwcmUtYmFraW5nIG9mIGdhbWVwbGF5IFNGWCBidWZmZXJzIG9uY2UgYSBtYXRjaCBiZWdpbnMsXG4gICAqIGtlZXBpbmcgdGhlIHRpdGxlIHNjcmVlbiBjb21wbGV0ZWx5IGZyZWUgb2YgYXVkaW8gc3ludGhlc2lzIHdvcmsuXG4gICAqL1xuICBwdWJsaWMgcHJlcGFyZU1hdGNoQXVkaW8oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubWF0Y2hBdWRpb1ByZXBhcmVkIHx8ICF0aGlzLmN0eCkgcmV0dXJuO1xuICAgIHRoaXMubWF0Y2hBdWRpb1ByZXBhcmVkID0gdHJ1ZTtcblxuICAgIHRoaXMuYmFrZVF1ZXVlID0gW1xuICAgICAgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5jdHggJiYgIXRoaXMubGFuZVJ1bWJsZUJ1Zikge1xuICAgICAgICAgIHRoaXMubGFuZVJ1bWJsZUJ1ZiA9IHRoaXMuY3JlYXRlTGFuZVJ1bWJsZUJ1ZmZlcih0aGlzLmN0eCwgMS40KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuY3R4ICYmICF0aGlzLnNsb3dtb0J1Zikge1xuICAgICAgICAgIHRoaXMuc2xvd21vQnVmID0gdGhpcy5jcmVhdGVTbG93TW9CdWZmZXIodGhpcy5jdHgpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgKCkgPT4ge1xuICAgICAgICBpZiAoIXRoaXMuY3R4IHx8IHRoaXMucGluQ2xhY2tCdWZzLmxlbmd0aCA+IDApIHJldHVybjtcbiAgICAgICAgdGhpcy5waW5DbGFja0J1ZnMgPSBbXG4gICAgICAgICAgdGhpcy5jcmVhdGVQaW5DbGFja0J1ZmZlcih0aGlzLmN0eCwgMTAxLCAwLjk2KSxcbiAgICAgICAgICB0aGlzLmNyZWF0ZVBpbkNsYWNrQnVmZmVyKHRoaXMuY3R4LCAyMDIsIDEuMDQpLFxuICAgICAgICAgIHRoaXMuY3JlYXRlUGluQ2xhY2tCdWZmZXIodGhpcy5jdHgsIDMwMywgMS4xMiksXG4gICAgICAgIF07XG4gICAgICB9LFxuICAgICAgKCkgPT4ge1xuICAgICAgICBpZiAoIXRoaXMuY3R4IHx8IHRoaXMucG9ja2V0SW1wYWN0QnVmKSByZXR1cm47XG4gICAgICAgIGlmICh0aGlzLnBpbkNsYWNrQnVmcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICB0aGlzLnBpbkNsYWNrQnVmcyA9IFtcbiAgICAgICAgICAgIHRoaXMuY3JlYXRlUGluQ2xhY2tCdWZmZXIodGhpcy5jdHgsIDEwMSwgMC45NiksXG4gICAgICAgICAgICB0aGlzLmNyZWF0ZVBpbkNsYWNrQnVmZmVyKHRoaXMuY3R4LCAyMDIsIDEuMDQpLFxuICAgICAgICAgICAgdGhpcy5jcmVhdGVQaW5DbGFja0J1ZmZlcih0aGlzLmN0eCwgMzAzLCAxLjEyKSxcbiAgICAgICAgICBdO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucG9ja2V0SW1wYWN0QnVmID0gdGhpcy5jcmVhdGVQb2NrZXRJbXBhY3RCdWZmZXIodGhpcy5jdHgpO1xuICAgICAgfSxcbiAgICAgICgpID0+IHtcbiAgICAgICAgaWYgKCF0aGlzLmN0eCB8fCB0aGlzLnBpblNjYXR0ZXJCdWZzLmxlbmd0aCA+IDApIHJldHVybjtcbiAgICAgICAgdGhpcy5waW5TY2F0dGVyQnVmcyA9IFtcbiAgICAgICAgICB0aGlzLmNyZWF0ZVBpblNjYXR0ZXJCdWZmZXIodGhpcy5jdHgsIDUwMSwgMC45NiksXG4gICAgICAgICAgdGhpcy5jcmVhdGVQaW5TY2F0dGVyQnVmZmVyKHRoaXMuY3R4LCA2MDIsIDEuMDUpLFxuICAgICAgICAgIHRoaXMuY3JlYXRlUGluU2NhdHRlckJ1ZmZlcih0aGlzLmN0eCwgNzAzLCAxLjEzKSxcbiAgICAgICAgXTtcbiAgICAgIH0sXG4gICAgICAoKSA9PiB7XG4gICAgICAgIGlmICghdGhpcy5jdHgpIHJldHVybjtcbiAgICAgICAgaWYgKCF0aGlzLmd1dHRlckRyb3BCdWYpIHRoaXMuZ3V0dGVyRHJvcEJ1ZiA9IHRoaXMuY3JlYXRlR3V0dGVyRHJvcEJ1ZmZlcih0aGlzLmN0eCk7XG4gICAgICAgIGlmICghdGhpcy5iYWNrc3RvcFRodWRCdWYpIHRoaXMuYmFja3N0b3BUaHVkQnVmID0gdGhpcy5jcmVhdGVCYWNrc3RvcFRodWRCdWZmZXIodGhpcy5jdHgpO1xuICAgICAgfSxcbiAgICAgICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuY3R4ICYmICF0aGlzLnN0cmlrZUNyb3dkQnVmKSB7XG4gICAgICAgICAgdGhpcy5zdHJpa2VDcm93ZEJ1ZiA9IHRoaXMuY3JlYXRlU3RyaWtlQ3Jvd2RCdXp6QnVmZmVyKHRoaXMuY3R4LCAyLjEpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5jdHggJiYgIXRoaXMuc3RyaWtlRmFuZmFyZUJ1Zikge1xuICAgICAgICAgIHRoaXMuc3RyaWtlRmFuZmFyZUJ1ZiA9IHRoaXMuY3JlYXRlU3RyaWtlRmFuZmFyZUJ1ZmZlcih0aGlzLmN0eCwgZmFsc2UpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5jdHggJiYgIXRoaXMuc3BhcmVDcm93ZEJ1Zikge1xuICAgICAgICAgIHRoaXMuc3BhcmVDcm93ZEJ1ZiA9IHRoaXMuY3JlYXRlU3BhcmVDcm93ZEJ1ZmZlcih0aGlzLmN0eCwgMS40KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuY3R4ICYmICF0aGlzLnNwYXJlRmFuZmFyZUJ1Zikge1xuICAgICAgICAgIHRoaXMuc3BhcmVGYW5mYXJlQnVmID0gdGhpcy5jcmVhdGVTcGFyZUZhbmZhcmVCdWZmZXIodGhpcy5jdHgpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5jdHggJiYgIXRoaXMudHVya2V5RmFuZmFyZUJ1Zikge1xuICAgICAgICAgIHRoaXMudHVya2V5RmFuZmFyZUJ1ZiA9IHRoaXMuY3JlYXRlU3RyaWtlRmFuZmFyZUJ1ZmZlcih0aGlzLmN0eCwgdHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgXTtcbiAgICB0aGlzLnNjaGVkdWxlTmV4dEJha2VDaHVuaygxODApO1xuICB9XG5cbiAgcHJpdmF0ZSBzY2hlZHVsZU5leHRCYWtlQ2h1bmsoZGVsYXlNcyA9IDE2MCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmJha2VTY2hlZHVsZWQgfHwgdGhpcy5iYWtlUXVldWUubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgdGhpcy5iYWtlU2NoZWR1bGVkID0gdHJ1ZTtcbiAgICBjb25zdCBydW5DaHVuayA9ICgpID0+IHtcbiAgICAgIHRoaXMuYmFrZVNjaGVkdWxlZCA9IGZhbHNlO1xuICAgICAgY29uc3QgdGFzayA9IHRoaXMuYmFrZVF1ZXVlLnNoaWZ0KCk7XG4gICAgICBpZiAodGFzaykge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHRhc2soKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gTm9uLWNyaXRpY2FsXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmJha2VRdWV1ZS5sZW5ndGggPiAwKSB7XG4gICAgICAgIHRoaXMuc2NoZWR1bGVOZXh0QmFrZUNodW5rKDE2MCk7XG4gICAgICB9XG4gICAgfTtcbiAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGNvbnN0IHJpYyA9ICh3aW5kb3cgYXMgdW5rbm93biBhcyB7IHJlcXVlc3RJZGxlQ2FsbGJhY2s/OiAoY2I6ICgpID0+IHZvaWQsIG9wdHM/OiB7IHRpbWVvdXQ6IG51bWJlciB9KSA9PiB2b2lkIH0pLnJlcXVlc3RJZGxlQ2FsbGJhY2s7XG4gICAgICBpZiAodHlwZW9mIHJpYyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByaWMocnVuQ2h1bmssIHsgdGltZW91dDogMzAwIH0pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcnVuQ2h1bmsoKTtcbiAgICAgIH1cbiAgICB9LCBkZWxheU1zKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlU2xvd01vQnVmZmVyKGN0eDogQXVkaW9Db250ZXh0KTogQXVkaW9CdWZmZXIge1xuICAgIGNvbnN0IHNyID0gMjIwNTA7XG4gICAgY29uc3QgZHVyID0gMC41NTtcbiAgICBjb25zdCBsZW4gPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHNyICogZHVyKSk7XG4gICAgY29uc3QgYnVmID0gY3R4LmNyZWF0ZUJ1ZmZlcigxLCBsZW4sIHNyKTtcbiAgICBjb25zdCBkYXRhID0gYnVmLmdldENoYW5uZWxEYXRhKDApO1xuICAgIGxldCBwaGFzZSA9IDA7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgY29uc3QgdCA9IGkgLyBzcjtcbiAgICAgIGNvbnN0IGZyYWMgPSB0IC8gZHVyO1xuICAgICAgY29uc3QgZnJlcSA9IDEzNSAqIE1hdGgucG93KDAuMzIsIGZyYWMpO1xuICAgICAgcGhhc2UgKz0gKDIgKiBNYXRoLlBJICogZnJlcSkgLyBzcjtcbiAgICAgIGNvbnN0IGVudiA9ICgxIC0gTWF0aC5leHAoLXQgKiA0NSkpICogTWF0aC5leHAoLXQgKiA0LjgpO1xuICAgICAgZGF0YVtpXSA9IChmYXN0U2luKHBoYXNlKSAqIDAuNzUgKyBmYXN0U2luKHBoYXNlICogMikgKiAwLjIyKSAqIGVudiAqIDAuODU7XG4gICAgfVxuICAgIHJldHVybiBidWY7XG4gIH1cblxuICAvKipcbiAgICogU2VhbWxlc3Mgc3RlcmVvIHdvb2Rlbi1sYW5lIHJvbGxpbmcgcnVtYmxlIGJ1ZmZlciAoYmFrZWQgYXQgMjIwNTAgSHogZm9yIHVsdHJhLWxvdyBtZW1vcnkgJiBDUFUpLlxuICAgKi9cbiAgcHJpdmF0ZSBjcmVhdGVMYW5lUnVtYmxlQnVmZmVyKGN0eDogQXVkaW9Db250ZXh0LCBkdXJhdGlvblNlYzogbnVtYmVyKTogQXVkaW9CdWZmZXIge1xuICAgIGNvbnN0IHNyID0gMjIwNTA7XG4gICAgY29uc3QgbGVuID0gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcihzciAqIGR1cmF0aW9uU2VjKSk7XG4gICAgY29uc3QgYnVmID0gY3R4LmNyZWF0ZUJ1ZmZlcigyLCBsZW4sIHNyKTtcbiAgICBjb25zdCBybmcgPSBtYWtlUm5nKDk5MTAxKTtcblxuICAgIGZvciAobGV0IGNoID0gMDsgY2ggPCAyOyBjaCsrKSB7XG4gICAgICBjb25zdCBkYXRhID0gYnVmLmdldENoYW5uZWxEYXRhKGNoKTtcbiAgICAgIGxldCBiMCA9IDA7XG4gICAgICBsZXQgYjEgPSAwO1xuICAgICAgbGV0IGIyID0gMDtcbiAgICAgIGxldCBicm93biA9IDA7XG4gICAgICBsZXQgc2xvd1RleCA9IDA7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHcgPSBybmcoKSAqIDIgLSAxO1xuICAgICAgICBiMCA9IDAuOTk1ICogYjAgKyB3ICogMC4wMzY7XG4gICAgICAgIGIxID0gMC45NzUgKiBiMSArIHcgKiAwLjA0MjtcbiAgICAgICAgYjIgPSAwLjkyICogYjIgKyB3ICogMC4wNTU7XG4gICAgICAgIGNvbnN0IHBpbmsgPSAoYjAgKyBiMSArIGIyICsgdyAqIDAuMDE1KSAqIDEuMjU7XG4gICAgICAgIGJyb3duID0gKGJyb3duICsgMC4wNCAqIHcpIC8gMS4wNDtcblxuICAgICAgICBzbG93VGV4ID0gc2xvd1RleCAqIDAuOTk4NSArIChybmcoKSAqIDIgLSAxKSAqIDAuMDAxNTtcbiAgICAgICAgY29uc3QgbW9kID0gMC45MyArIE1hdGgubWF4KC0wLjEyLCBNYXRoLm1pbigwLjEyLCBzbG93VGV4ICogMTYpKTtcbiAgICAgICAgZGF0YVtpXSA9IChicm93biAqIDIuMiArIHBpbmsgKiAwLjUpICogbW9kO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBmYWRlID0gTWF0aC5taW4oMjA0OCwgTWF0aC5mbG9vcihsZW4gKiAwLjA4KSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGZhZGU7IGkrKykge1xuICAgICAgICBjb25zdCB0ID0gaSAvIGZhZGU7XG4gICAgICAgIGNvbnN0IHRhaWxJZHggPSBsZW4gLSBmYWRlICsgaTtcbiAgICAgICAgZGF0YVt0YWlsSWR4XSA9IGRhdGFbdGFpbElkeF0gKiAoMSAtIHQpICsgZGF0YVtpXSAqIHQ7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBidWY7XG4gIH1cblxuICAvKipcbiAgICogQ3Jpc3AsIGJyaWdodCBsYWNxdWVyZWQtbWFwbGUgJiBhY3J5bGljIFwiXHUzMEFCXHUzMEFEXHUzMEZDXHUzMEYzXHVGRjAxXCIgKEtBLUtFRU4hKSBwaW4tdG8tcGluIGNvbGxpc2lvbiBjcmFjay5cbiAgICogRW1waGFzaXplcyBzcGFya2xpbmcgMS40a0h6XHUyMDEzNS4ya0h6IGhhcmQtc2hlbGwgbW9kYWwgcmluZyArIHJhem9yLXNoYXJwIDEuNW1zIGNvbnRhY3Qgc25hcC5cbiAgICovXG4gIHByaXZhdGUgY3JlYXRlUGluQ2xhY2tCdWZmZXIoY3R4OiBBdWRpb0NvbnRleHQsIHNlZWQ6IG51bWJlciwgcGl0Y2hTY2FsZTogbnVtYmVyKTogQXVkaW9CdWZmZXIge1xuICAgIGNvbnN0IHNyID0gTWF0aC5taW4oMjQwMDAsIGN0eC5zYW1wbGVSYXRlKTtcbiAgICBjb25zdCBkdXIgPSAwLjE0NTtcbiAgICBjb25zdCBsZW4gPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHNyICogZHVyKSk7XG4gICAgY29uc3QgYnVmID0gY3R4LmNyZWF0ZUJ1ZmZlcigxLCBsZW4sIHNyKTtcbiAgICBjb25zdCBkYXRhID0gYnVmLmdldENoYW5uZWxEYXRhKDApO1xuICAgIGNvbnN0IHJuZyA9IG1ha2VSbmcoc2VlZCk7XG5cbiAgICAvLyBCcmlnaHQgaGFyZCByb2NrLW1hcGxlICsgU3VybHluIGFjcnlsaWMgcGluIG1vZGVzIChcIlx1MzBBQlx1MzBBRFx1MzBGQ1x1MzBGM1x1RkYwMVwiIHJpbmdpbmcgc25hcClcbiAgICBjb25zdCBtb2RlcyA9IFtcbiAgICAgIHsgZnJlcTogNTgwLCBhbXA6IDAuMjIsIGRlY2F5OiAzNCB9LFxuICAgICAgeyBmcmVxOiAxMTg1LCBhbXA6IDAuNDIsIGRlY2F5OiAyNiB9LFxuICAgICAgeyBmcmVxOiAxODYwLCBhbXA6IDAuNTIsIGRlY2F5OiAyMiB9LFxuICAgICAgeyBmcmVxOiAyNjkwLCBhbXA6IDAuNDgsIGRlY2F5OiAyOCB9LFxuICAgICAgeyBmcmVxOiAzNjQwLCBhbXA6IDAuMzYsIGRlY2F5OiAzOCB9LFxuICAgICAgeyBmcmVxOiA0NzgwLCBhbXA6IDAuMjQsIGRlY2F5OiA1NCB9LFxuICAgIF0ubWFwKChtKSA9PiAoe1xuICAgICAgb21lZ2E6IDIgKiBNYXRoLlBJICogbS5mcmVxICogcGl0Y2hTY2FsZSAqICgwLjk3ICsgcm5nKCkgKiAwLjA2KSxcbiAgICAgIGFtcDogbS5hbXAgKiAoMC44NiArIHJuZygpICogMC4yOCksXG4gICAgICBkZWNheTogbS5kZWNheSxcbiAgICAgIHBoYXNlOiBybmcoKSAqIE1hdGguUEkgKiAyLFxuICAgIH0pKTtcblxuICAgIGxldCBocFByZXZJbiA9IDA7XG4gICAgbGV0IGhwUHJldk91dCA9IDA7XG4gICAgbGV0IHBlYWsgPSAwLjAwMTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGNvbnN0IHQgPSBpIC8gc3I7XG5cbiAgICAgIC8vIDEuIFJhem9yLXNoYXJwIGFjcnlsaWMtbGFjcXVlciBjb250YWN0IHNuYXAgKFwiXHUzMEFCXHUzMEMzXHVGRjAxXCIpXG4gICAgICBjb25zdCB3ID0gcm5nKCkgKiAyIC0gMTtcbiAgICAgIGNvbnN0IGhwID0gMC43OCAqIChocFByZXZPdXQgKyB3IC0gaHBQcmV2SW4pO1xuICAgICAgaHBQcmV2SW4gPSB3O1xuICAgICAgaHBQcmV2T3V0ID0gaHA7XG4gICAgICBjb25zdCBzbmFwID0gaHAgKiBNYXRoLmV4cCgtdCAqIDQ2MCkgKiAxLjE7XG5cbiAgICAgIC8vIDIuIENyaXNwIDAuOW1zIGNvbnRhY3QgaW1wdWxzZVxuICAgICAgY29uc3QgY29udGFjdCA9IHQgPCAwLjAwMDkgPyBmYXN0U2luKCh0IC8gMC4wMDA5KSAqIE1hdGguUEkpICogMC42NSA6IDA7XG5cbiAgICAgIC8vIDMuIFNpbmdpbmcgYnJpZ2h0IG1hcGxlLWFjcnlsaWMgbW9kYWwgcmluZyAoXCJcdTMwQURcdTMwRkNcdTMwRjNcdUZGMDFcIilcbiAgICAgIGxldCBtb2RhbCA9IDA7XG4gICAgICBmb3IgKGxldCBtID0gMDsgbSA8IG1vZGVzLmxlbmd0aDsgbSsrKSB7XG4gICAgICAgIGNvbnN0IG1kID0gbW9kZXNbbV07XG4gICAgICAgIG1vZGFsICs9IGZhc3RTaW4obWQub21lZ2EgKiB0ICsgbWQucGhhc2UpICogbWQuYW1wICogTWF0aC5leHAoLXQgKiBtZC5kZWNheSk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHNhbXBsZSA9IChzbmFwICsgY29udGFjdCArIG1vZGFsICogMC43OCkgKiAoMSAtIE1hdGguZXhwKC10ICogMzYwMCkpO1xuICAgICAgZGF0YVtpXSA9IHNhbXBsZTtcbiAgICAgIGNvbnN0IGFicyA9IE1hdGguYWJzKHNhbXBsZSk7XG4gICAgICBpZiAoYWJzID4gcGVhaykgcGVhayA9IGFicztcbiAgICB9XG5cbiAgICAvLyBCYWtlIDIgdGlueSBjcmlzcCBoYWxsIGVjaG9lcyBkaXJlY3RseSBpbnRvIHRoZSBtb25vIGNsYWNrXG4gICAgY29uc3QgZWNobzEgPSBNYXRoLmZsb29yKDAuMDE1ICogc3IpO1xuICAgIGNvbnN0IGVjaG8yID0gTWF0aC5mbG9vcigwLjAzMiAqIHNyKTtcbiAgICBmb3IgKGxldCBpID0gbGVuIC0gMTsgaSA+PSBlY2hvMTsgaS0tKSB7XG4gICAgICBkYXRhW2ldICs9IGRhdGFbaSAtIGVjaG8xXSAqIDAuMjI7XG4gICAgICBpZiAoaSA+PSBlY2hvMikge1xuICAgICAgICBkYXRhW2ldICs9IGRhdGFbaSAtIGVjaG8yXSAqIDAuMTI7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3Qgbm9ybSA9IDAuOTQgLyBwZWFrO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGRhdGFbaV0gPSBNYXRoLnRhbmgoZGF0YVtpXSAqIG5vcm0gKiAxLjA1KTtcbiAgICB9XG4gICAgcmV0dXJuIGJ1ZjtcbiAgfVxuXG4gIC8qKlxuICAgKiBFeGhpbGFyYXRpbmcgc3RlcmVvIHBvY2tldCBpbXBhY3QgYnVmZmVyIChcIlx1MzBBQlx1MzBBRFx1MzBGQ1x1MzBGM1x1RkYwMVx1MzBBQ1x1MzBFOVx1MzBBQ1x1MzBFOVx1MzBBQ1x1MzBFOVx1MzBGQ1x1MzBGM1x1RkYwMVwiKTpcbiAgICogdGlnaHQgaGVhdnkgYmFsbCBwdW5jaCArIGV4cGxvc2l2ZSBoaWdoLWNsYXJpdHkgZG91YmxlIFwiXHUzMEFCXHUzMEFEXHUzMEZDXHUzMEYzXHVGRjAxXCIgY3JhY2tcbiAgICogKyAxMSBzdGFnZ2VyZWQgc3RlcmVvIGNhc2NhZGluZyBwaW4gY2xhY2tzICsgYmFrZWQtaW4gYWxsZXkgcmVmbGVjdGlvbnMuXG4gICAqL1xuICBwcml2YXRlIGNyZWF0ZVBvY2tldEltcGFjdEJ1ZmZlcihjdHg6IEF1ZGlvQ29udGV4dCk6IEF1ZGlvQnVmZmVyIHtcbiAgICBjb25zdCBzciA9IE1hdGgubWluKDI0MDAwLCBjdHguc2FtcGxlUmF0ZSk7XG4gICAgY29uc3QgZHVyID0gMC42ODtcbiAgICBjb25zdCBsZW4gPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHNyICogZHVyKSk7XG4gICAgY29uc3QgYnVmID0gY3R4LmNyZWF0ZUJ1ZmZlcigyLCBsZW4sIHNyKTtcbiAgICBjb25zdCBvdXRMID0gYnVmLmdldENoYW5uZWxEYXRhKDApO1xuICAgIGNvbnN0IG91dFIgPSBidWYuZ2V0Q2hhbm5lbERhdGEoMSk7XG4gICAgY29uc3Qgcm5nID0gbWFrZVJuZyg0NDExOSk7XG5cbiAgICAvLyAxLiBUaWdodCwgcHVuY2h5IHNvbGlkIGJhbGwtaW50by1wb2NrZXQgdGh1ZCAoY2VudGVyKVxuICAgIGxldCBscE5vaXNlID0gMDtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IE1hdGguZmxvb3IoMC4xOCAqIHNyKTsgaSsrKSB7XG4gICAgICBjb25zdCB0ID0gaSAvIHNyO1xuICAgICAgY29uc3QgYXR0YWNrID0gMSAtIE1hdGguZXhwKC10ICogMTgwMCk7XG4gICAgICBjb25zdCB0aHVkQm9keSA9XG4gICAgICAgIChmYXN0U2luKDIgKiBNYXRoLlBJICogOTIgKiB0KSAqIDAuNjIgK1xuICAgICAgICAgIGZhc3RTaW4oMiAqIE1hdGguUEkgKiAxNDggKiB0ICsgMC4zNSkgKiAwLjM4KSAqXG4gICAgICAgIE1hdGguZXhwKC10ICogMzIpO1xuICAgICAgY29uc3QgdyA9IHJuZygpICogMiAtIDE7XG4gICAgICBscE5vaXNlID0gbHBOb2lzZSAqIDAuODQgKyB3ICogMC4xNjtcbiAgICAgIGNvbnN0IHB1bmNoID0gKHRodWRCb2R5ICogMC41OCArIGxwTm9pc2UgKiBNYXRoLmV4cCgtdCAqIDU4KSAqIDAuNDUpICogYXR0YWNrO1xuICAgICAgb3V0TFtpXSArPSBwdW5jaDtcbiAgICAgIG91dFJbaV0gKz0gcHVuY2g7XG4gICAgfVxuXG4gICAgLy8gMi4gUHJpbWFyeSBcIlx1MzBBQlx1MzBBRFx1MzBGQ1x1MzBGM1x1RkYwMVwiIGV4cGxvc2l2ZSBjcmFjayArIHJhcGlkLWZpcmUgXCJcdTMwQUNcdTMwRTlcdTMwQUNcdTMwRTlcdTMwQUNcdTMwRTlcdTMwRkNcdTMwRjNcdUZGMDFcIiBwaW4gc2NhdHRlciBjYXNjYWRlXG4gICAgY29uc3QgY2FzY2FkZSA9IFtcbiAgICAgIHsgZGVsYXlNczogMCwgZ2FpbjogMS4wNSwgYnVmSWR4OiAxLCByYXRlOiAxLjA4LCBwYW46IC0wLjA4IH0sXG4gICAgICB7IGRlbGF5TXM6IDgsIGdhaW46IDAuOTIsIGJ1ZklkeDogMiwgcmF0ZTogMS4xOCwgcGFuOiAwLjE0IH0sXG4gICAgICB7IGRlbGF5TXM6IDIyLCBnYWluOiAwLjc2LCBidWZJZHg6IDAsIHJhdGU6IDEuMDIsIHBhbjogLTAuMzUgfSxcbiAgICAgIHsgZGVsYXlNczogNDEsIGdhaW46IDAuNzIsIGJ1ZklkeDogMiwgcmF0ZTogMS4xNCwgcGFuOiAwLjQyIH0sXG4gICAgICB7IGRlbGF5TXM6IDY1LCBnYWluOiAwLjY0LCBidWZJZHg6IDEsIHJhdGU6IDAuOTUsIHBhbjogLTAuNTIgfSxcbiAgICAgIHsgZGVsYXlNczogOTIsIGdhaW46IDAuNTgsIGJ1ZklkeDogMCwgcmF0ZTogMS4yMSwgcGFuOiAwLjI4IH0sXG4gICAgICB7IGRlbGF5TXM6IDEyNCwgZ2FpbjogMC41MiwgYnVmSWR4OiAyLCByYXRlOiAxLjA1LCBwYW46IC0wLjIyIH0sXG4gICAgICB7IGRlbGF5TXM6IDE2MiwgZ2FpbjogMC40NiwgYnVmSWR4OiAxLCByYXRlOiAwLjkyLCBwYW46IDAuNTggfSxcbiAgICAgIHsgZGVsYXlNczogMjA4LCBnYWluOiAwLjM5LCBidWZJZHg6IDAsIHJhdGU6IDEuMTUsIHBhbjogLTAuNDQgfSxcbiAgICAgIHsgZGVsYXlNczogMjYyLCBnYWluOiAwLjMzLCBidWZJZHg6IDIsIHJhdGU6IDAuOTgsIHBhbjogMC4zNiB9LFxuICAgICAgeyBkZWxheU1zOiAzMjUsIGdhaW46IDAuMjYsIGJ1ZklkeDogMSwgcmF0ZTogMS4wOSwgcGFuOiAtMC4xOCB9LFxuICAgICAgeyBkZWxheU1zOiAzOTgsIGdhaW46IDAuMiwgYnVmSWR4OiAwLCByYXRlOiAwLjkxLCBwYW46IDAuMjUgfSxcbiAgICBdO1xuXG4gICAgZm9yIChjb25zdCBoaXQgb2YgY2FzY2FkZSkge1xuICAgICAgY29uc3Qgc3JjQnVmID0gdGhpcy5waW5DbGFja0J1ZnNbaGl0LmJ1ZklkeCAlIHRoaXMucGluQ2xhY2tCdWZzLmxlbmd0aF07XG4gICAgICBpZiAoIXNyY0J1ZikgY29udGludWU7XG4gICAgICBjb25zdCBzcmNEYXRhID0gc3JjQnVmLmdldENoYW5uZWxEYXRhKDApO1xuICAgICAgY29uc3Qgc3RhcnRJZHggPSBNYXRoLmZsb29yKChoaXQuZGVsYXlNcyAvIDEwMDApICogc3IpO1xuICAgICAgY29uc3QgZ0wgPSBoaXQuZ2FpbiAqIE1hdGguY29zKCgoaGl0LnBhbiArIDEpICogMC41KSAqIE1hdGguUEkgKiAwLjUpO1xuICAgICAgY29uc3QgZ1IgPSBoaXQuZ2FpbiAqIE1hdGguc2luKCgoaGl0LnBhbiArIDEpICogMC41KSAqIE1hdGguUEkgKiAwLjUpO1xuXG4gICAgICBjb25zdCBvdXRTYW1wbGVzID0gTWF0aC5mbG9vcihzcmNEYXRhLmxlbmd0aCAvIGhpdC5yYXRlKTtcbiAgICAgIGZvciAobGV0IGogPSAwOyBqIDwgb3V0U2FtcGxlcyAmJiBzdGFydElkeCArIGogPCBsZW47IGorKykge1xuICAgICAgICBjb25zdCBzcmNQb3MgPSBqICogaGl0LnJhdGU7XG4gICAgICAgIGNvbnN0IGlkeDAgPSBNYXRoLmZsb29yKHNyY1Bvcyk7XG4gICAgICAgIGNvbnN0IGZyYWMgPSBzcmNQb3MgLSBpZHgwO1xuICAgICAgICBjb25zdCBzMCA9IHNyY0RhdGFbaWR4MF0gPz8gMDtcbiAgICAgICAgY29uc3QgczEgPSBzcmNEYXRhW2lkeDAgKyAxXSA/PyBzMDtcbiAgICAgICAgY29uc3QgdmFsID0gczAgKyAoczEgLSBzMCkgKiBmcmFjO1xuICAgICAgICBvdXRMW3N0YXJ0SWR4ICsgal0gKz0gdmFsICogZ0w7XG4gICAgICAgIG91dFJbc3RhcnRJZHggKyBqXSArPSB2YWwgKiBnUjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBiYWtlQWxsZXlBbWJpZW5jZVN0ZXJlbyhvdXRMLCBvdXRSLCBzciwgMC41NSk7XG4gICAgbm9ybWFsaXplU3RlcmVvKG91dEwsIG91dFIsIDAuOTUpO1xuICAgIHJldHVybiBidWY7XG4gIH1cblxuICAvKipcbiAgICogQnJpZ2h0LCBjcmlzcCB0dW1ibGluZyBcIlx1MzBBQ1x1MzBFOVx1MzBBQ1x1MzBFOVx1RkYwMVx1MzBBQlx1MzBFOVx1MzBGM1x1RkYwMVwiIHBpbi1kZWNrIGNsYXR0ZXIgJiBib3VuY2UgYnVmZmVyLlxuICAgKiBNdWx0aXBsZSByYXBpZCBoYXJkLW1hcGxlIGJvdW5jZXMgYWNyb3NzIHRoZSBoYXJkd29vZCBkZWNrIHdpdGggc3RlcmVvIHNwcmVhZC5cbiAgICovXG4gIHByaXZhdGUgY3JlYXRlUGluU2NhdHRlckJ1ZmZlcihjdHg6IEF1ZGlvQ29udGV4dCwgc2VlZDogbnVtYmVyLCBwaXRjaFNjYWxlOiBudW1iZXIpOiBBdWRpb0J1ZmZlciB7XG4gICAgY29uc3Qgc3IgPSBNYXRoLm1pbigyNDAwMCwgY3R4LnNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGR1ciA9IDAuMzY7XG4gICAgY29uc3QgbGVuID0gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcihzciAqIGR1cikpO1xuICAgIGNvbnN0IGJ1ZiA9IGN0eC5jcmVhdGVCdWZmZXIoMiwgbGVuLCBzcik7XG4gICAgY29uc3Qgb3V0TCA9IGJ1Zi5nZXRDaGFubmVsRGF0YSgwKTtcbiAgICBjb25zdCBvdXRSID0gYnVmLmdldENoYW5uZWxEYXRhKDEpO1xuICAgIGNvbnN0IHJuZyA9IG1ha2VSbmcoc2VlZCk7XG5cbiAgICAvLyBCcmlnaHQgbWFwbGUgcGluIHR1bWJsaW5nIG9uIGhhcmR3b29kIGRlY2sgKGNyaXNwIHVwcGVyLW1pZCBjbGF0dGVyLCBub3QgZHVsbCB0aHVkKVxuICAgIGNvbnN0IG1vZGVzID0gW1xuICAgICAgeyBmcmVxOiA0MjAsIGFtcDogMC4yNSwgZGVjYXk6IDQ0IH0sXG4gICAgICB7IGZyZXE6IDk2MCwgYW1wOiAwLjQyLCBkZWNheTogMzYgfSxcbiAgICAgIHsgZnJlcTogMTY4MCwgYW1wOiAwLjQ4LCBkZWNheTogMzQgfSxcbiAgICAgIHsgZnJlcTogMjU2MCwgYW1wOiAwLjM4LCBkZWNheTogNDYgfSxcbiAgICAgIHsgZnJlcTogMzY4MCwgYW1wOiAwLjI2LCBkZWNheTogNjggfSxcbiAgICBdLm1hcCgobSkgPT4gKHtcbiAgICAgIG9tZWdhOiAyICogTWF0aC5QSSAqIG0uZnJlcSAqIHBpdGNoU2NhbGUgKiAoMC45NSArIHJuZygpICogMC4xKSxcbiAgICAgIGFtcDogbS5hbXAsXG4gICAgICBkZWNheTogbS5kZWNheSxcbiAgICAgIHBoYXNlOiBybmcoKSAqIE1hdGguUEkgKiAyLFxuICAgIH0pKTtcblxuICAgIGNvbnN0IHRhcHMgPSBbXG4gICAgICB7IG1zOiAwLCBnYWluOiAwLjkyLCBwYW46IChybmcoKSAtIDAuNSkgKiAwLjcgfSxcbiAgICAgIHsgbXM6IDM0ICsgcm5nKCkgKiAxNCwgZ2FpbjogMC43NCwgcGFuOiAocm5nKCkgLSAwLjUpICogMC44IH0sXG4gICAgICB7IG1zOiA3NiArIHJuZygpICogMTgsIGdhaW46IDAuNTgsIHBhbjogKHJuZygpIC0gMC41KSAqIDAuODUgfSxcbiAgICAgIHsgbXM6IDEyOCArIHJuZygpICogMjIsIGdhaW46IDAuNDIsIHBhbjogKHJuZygpIC0gMC41KSAqIDAuNzUgfSxcbiAgICAgIHsgbXM6IDE5MiArIHJuZygpICogMjYsIGdhaW46IDAuMjYsIHBhbjogKHJuZygpIC0gMC41KSAqIDAuNjUgfSxcbiAgICBdO1xuXG4gICAgZm9yIChjb25zdCB0YXAgb2YgdGFwcykge1xuICAgICAgY29uc3Qgc3RhcnQgPSBNYXRoLmZsb29yKCh0YXAubXMgLyAxMDAwKSAqIHNyKTtcbiAgICAgIGNvbnN0IHRhcExlbiA9IE1hdGgubWluKGxlbiAtIHN0YXJ0LCBNYXRoLmZsb29yKDAuMTEgKiBzcikpO1xuICAgICAgY29uc3QgZ0wgPSB0YXAuZ2FpbiAqIE1hdGguY29zKCgodGFwLnBhbiArIDEpICogMC41KSAqIE1hdGguUEkgKiAwLjUpO1xuICAgICAgY29uc3QgZ1IgPSB0YXAuZ2FpbiAqIE1hdGguc2luKCgodGFwLnBhbiArIDEpICogMC41KSAqIE1hdGguUEkgKiAwLjUpO1xuICAgICAgY29uc3QgdGFwUGl0Y2ggPSAwLjkyICsgcm5nKCkgKiAwLjI7XG5cbiAgICAgIGxldCBocFByZXZJbiA9IDA7XG4gICAgICBsZXQgaHBQcmV2T3V0ID0gMDtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGFwTGVuOyBpKyspIHtcbiAgICAgICAgY29uc3QgdCA9IGkgLyBzcjtcbiAgICAgICAgY29uc3QgYXR0YWNrID0gMSAtIE1hdGguZXhwKC10ICogMjgwMCk7XG4gICAgICAgIGNvbnN0IHcgPSBybmcoKSAqIDIgLSAxO1xuICAgICAgICBjb25zdCBocCA9IDAuNzIgKiAoaHBQcmV2T3V0ICsgdyAtIGhwUHJldkluKTtcbiAgICAgICAgaHBQcmV2SW4gPSB3O1xuICAgICAgICBocFByZXZPdXQgPSBocDtcbiAgICAgICAgbGV0IHMgPSBocCAqIE1hdGguZXhwKC10ICogMzQwKSAqIDAuNjI7XG4gICAgICAgIGZvciAobGV0IG0gPSAwOyBtIDwgbW9kZXMubGVuZ3RoOyBtKyspIHtcbiAgICAgICAgICBjb25zdCBtZCA9IG1vZGVzW21dO1xuICAgICAgICAgIHMgKz0gZmFzdFNpbihtZC5vbWVnYSAqIHRhcFBpdGNoICogdCArIG1kLnBoYXNlKSAqIG1kLmFtcCAqIE1hdGguZXhwKC10ICogbWQuZGVjYXkpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHZhbCA9IHMgKiBhdHRhY2s7XG4gICAgICAgIG91dExbc3RhcnQgKyBpXSArPSB2YWwgKiBnTDtcbiAgICAgICAgb3V0UltzdGFydCArIGldICs9IHZhbCAqIGdSO1xuICAgICAgfVxuICAgIH1cblxuICAgIGJha2VBbGxleUFtYmllbmNlU3RlcmVvKG91dEwsIG91dFIsIHNyLCAwLjQyKTtcbiAgICBub3JtYWxpemVTdGVyZW8ob3V0TCwgb3V0UiwgMC45KTtcbiAgICByZXR1cm4gYnVmO1xuICB9XG5cbiAgLyoqXG4gICAqIEhvbGxvdyBjb21wb3NpdGUgZ3V0dGVyIGRyb3AgdGh1ZCArIGJyaWVmIHJhdHRsZS5cbiAgICovXG4gIHByaXZhdGUgY3JlYXRlR3V0dGVyRHJvcEJ1ZmZlcihjdHg6IEF1ZGlvQ29udGV4dCk6IEF1ZGlvQnVmZmVyIHtcbiAgICBjb25zdCBzciA9IDIyMDUwO1xuICAgIGNvbnN0IGR1ciA9IDAuMjI7XG4gICAgY29uc3QgbGVuID0gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcihzciAqIGR1cikpO1xuICAgIGNvbnN0IGJ1ZiA9IGN0eC5jcmVhdGVCdWZmZXIoMSwgbGVuLCBzcik7XG4gICAgY29uc3QgZGF0YSA9IGJ1Zi5nZXRDaGFubmVsRGF0YSgwKTtcbiAgICBjb25zdCBybmcgPSBtYWtlUm5nKDg4NDIxKTtcblxuICAgIGxldCBscCA9IDA7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgY29uc3QgdCA9IGkgLyBzcjtcbiAgICAgIGNvbnN0IGF0dGFjayA9IDEgLSBNYXRoLmV4cCgtdCAqIDk1MCk7XG4gICAgICBjb25zdCBob2xsb3cgPVxuICAgICAgICAoTWF0aC5zaW4oMiAqIE1hdGguUEkgKiAxMDggKiB0KSAqIDAuNTUgK1xuICAgICAgICAgIE1hdGguc2luKDIgKiBNYXRoLlBJICogMTg2ICogdCArIDAuOCkgKiAwLjMyICtcbiAgICAgICAgICBNYXRoLnNpbigyICogTWF0aC5QSSAqIDMxNSAqIHQgKyAxLjQpICogMC4xNikgKlxuICAgICAgICBNYXRoLmV4cCgtdCAqIDIxKTtcblxuICAgICAgY29uc3QgdyA9IHJuZygpICogMiAtIDE7XG4gICAgICBscCA9IGxwICogMC44MiArIHcgKiAwLjE4O1xuICAgICAgY29uc3QgcmF0dGxlID0gbHAgKiBNYXRoLmV4cCgtdCAqIDE2KSAqIDAuNDg7XG4gICAgICBkYXRhW2ldID0gKGhvbGxvdyArIHJhdHRsZSkgKiBhdHRhY2sgKiAwLjk7XG4gICAgfVxuICAgIHJldHVybiBidWY7XG4gIH1cblxuICAvKipcbiAgICogSGVhdnkgcGFkZGVkIHBpdCBiYWNrc3RvcCBjdXNoaW9uIHRodWQuXG4gICAqL1xuICBwcml2YXRlIGNyZWF0ZUJhY2tzdG9wVGh1ZEJ1ZmZlcihjdHg6IEF1ZGlvQ29udGV4dCk6IEF1ZGlvQnVmZmVyIHtcbiAgICBjb25zdCBzciA9IDIyMDUwO1xuICAgIGNvbnN0IGR1ciA9IDAuMjtcbiAgICBjb25zdCBsZW4gPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHNyICogZHVyKSk7XG4gICAgY29uc3QgYnVmID0gY3R4LmNyZWF0ZUJ1ZmZlcigxLCBsZW4sIHNyKTtcbiAgICBjb25zdCBkYXRhID0gYnVmLmdldENoYW5uZWxEYXRhKDApO1xuICAgIGNvbnN0IHJuZyA9IG1ha2VSbmcoMzMwMTkpO1xuXG4gICAgbGV0IGxwID0gMDtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBjb25zdCB0ID0gaSAvIHNyO1xuICAgICAgY29uc3QgYXR0YWNrID0gMSAtIE1hdGguZXhwKC10ICogNzAwKTtcbiAgICAgIGNvbnN0IHN1YiA9XG4gICAgICAgIChNYXRoLnNpbigyICogTWF0aC5QSSAqIDYwICogdCkgKiAwLjcyICtcbiAgICAgICAgICBNYXRoLnNpbigyICogTWF0aC5QSSAqIDk1ICogdCArIDAuNikgKiAwLjM1KSAqXG4gICAgICAgIE1hdGguZXhwKC10ICogMTgpO1xuICAgICAgY29uc3QgdyA9IHJuZygpICogMiAtIDE7XG4gICAgICBscCA9IGxwICogMC45MSArIHcgKiAwLjA5O1xuICAgICAgY29uc3QgY3VzaGlvbiA9IGxwICogTWF0aC5leHAoLXQgKiAyNikgKiAwLjUyO1xuICAgICAgZGF0YVtpXSA9IChzdWIgKyBjdXNoaW9uKSAqIGF0dGFjayAqIDAuOTI7XG4gICAgfVxuICAgIHJldHVybiBidWY7XG4gIH1cblxuICAvKipcbiAgICogR3JhbmQgU3RyaWtlIENyb3dkIEJ1enogKFwiXHUzMEI2XHUzMEVGXHUzMDY0XHUzMDREXCIpIC0+IFN3ZWxsaW5nIFN0YWRpdW0gQ2hlZXIgKFwiXHUzMEVGXHUzMEExXHUzMEExXHUzMEExXHUzMEMzXHVGRjAxXCIpIC0+IFN0ZXJlbyBBcHBsYXVzZS5cbiAgICogUHJlLWJha2VkIGF0IDI0MDAwIEh6IHN0ZXJlbyBzbyBydW50aW1lIHBsYXliYWNrIGNvc3RzIDEgc2luZ2xlIEJ1ZmZlclNvdXJjZSBub2RlLlxuICAgKi9cbiAgcHJpdmF0ZSBjcmVhdGVTdHJpa2VDcm93ZEJ1enpCdWZmZXIoY3R4OiBBdWRpb0NvbnRleHQsIGR1cmF0aW9uU2VjOiBudW1iZXIpOiBBdWRpb0J1ZmZlciB7XG4gICAgY29uc3Qgc3IgPSAxMjAwMDtcbiAgICBjb25zdCBsZW4gPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHNyICogZHVyYXRpb25TZWMpKTtcbiAgICBjb25zdCBidWYgPSBjdHguY3JlYXRlQnVmZmVyKDIsIGxlbiwgc3IpO1xuICAgIGNvbnN0IG91dEwgPSBidWYuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgY29uc3Qgb3V0UiA9IGJ1Zi5nZXRDaGFubmVsRGF0YSgxKTtcbiAgICBjb25zdCBybmcgPSBtYWtlUm5nKDU1MjA5KTtcblxuICAgIC8vIDEuIEV4Y2l0ZWQgYXVkaWVuY2UgbXVybXVyIC8gYnV6eiAoXCJcdTMwQjZcdTMwRUZcdTMwQjZcdTMwRUZcdTIwMjZcdTMwNEFcdTMwNEFcdTMwNjNcdUZGMDFcIikgXHUyMDE0IDEyIG92ZXJsYXBwaW5nIHN0ZXJlbyB2b2NhbCBjaGF0dGVyIGJ1cnN0c1xuICAgIGNvbnN0IGNoYXR0ZXJDb3VudCA9IDEyO1xuICAgIGZvciAobGV0IHYgPSAwOyB2IDwgY2hhdHRlckNvdW50OyB2KyspIHtcbiAgICAgIGNvbnN0IHN0YXJ0U2VjID0gcm5nKCkgKiAoZHVyYXRpb25TZWMgKiAwLjQyKTtcbiAgICAgIGNvbnN0IGR1clNlYyA9IDAuMjggKyBybmcoKSAqIDAuNjtcbiAgICAgIGNvbnN0IHN0YXJ0SWR4ID0gTWF0aC5mbG9vcihzdGFydFNlYyAqIHNyKTtcbiAgICAgIGNvbnN0IHZMZW4gPSBNYXRoLm1pbihsZW4gLSBzdGFydElkeCwgTWF0aC5mbG9vcihkdXJTZWMgKiBzcikpO1xuICAgICAgaWYgKHZMZW4gPD0gMTYpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBwYW4gPSBybmcoKTtcbiAgICAgIGNvbnN0IGdMID0gTWF0aC5jb3MocGFuICogTWF0aC5QSSAqIDAuNSkgKiAoMC4zNCArIHJuZygpICogMC4zNCk7XG4gICAgICBjb25zdCBnUiA9IE1hdGguc2luKHBhbiAqIE1hdGguUEkgKiAwLjUpICogKDAuMzQgKyBybmcoKSAqIDAuMzQpO1xuXG4gICAgICBjb25zdCBmMSA9IDM4MCArIHJuZygpICogMzQwO1xuICAgICAgY29uc3QgZjIgPSAxMDUwICsgcm5nKCkgKiA5MDA7XG4gICAgICBjb25zdCBzeWxsT21lZ2EgPSAyICogTWF0aC5QSSAqICg0LjIgKyBybmcoKSAqIDUuOCk7XG4gICAgICBjb25zdCBzeWxsUGhhc2UgPSBybmcoKSAqIE1hdGguUEkgKiAyO1xuICAgICAgY29uc3Qgdm9pY2VPbWVnYSA9IDIgKiBNYXRoLlBJICogKDEzNSArIHJuZygpICogMTY1KTtcbiAgICAgIGNvbnN0IHZvaWNlUGhhc2UgPSBybmcoKSAqIE1hdGguUEkgKiAyO1xuICAgICAgY29uc3QgZW52T21lZ2EgPSBNYXRoLlBJIC8gdkxlbjtcblxuICAgICAgY29uc3QgdzEgPSAoMiAqIE1hdGguUEkgKiBmMSkgLyBzcjtcbiAgICAgIGNvbnN0IGExID0gTWF0aC5zaW4odzEpIC8gKDIgKiAyLjgpO1xuICAgICAgY29uc3QgYjAxID0gYTEgLyAoMSArIGExKTtcbiAgICAgIGNvbnN0IGExMSA9ICgtMiAqIE1hdGguY29zKHcxKSkgLyAoMSArIGExKTtcbiAgICAgIGNvbnN0IGEyMSA9ICgxIC0gYTEpIC8gKDEgKyBhMSk7XG5cbiAgICAgIGNvbnN0IHcyID0gKDIgKiBNYXRoLlBJICogZjIpIC8gc3I7XG4gICAgICBjb25zdCBhMiA9IE1hdGguc2luKHcyKSAvICgyICogMi40KTtcbiAgICAgIGNvbnN0IGIwMiA9IGEyIC8gKDEgKyBhMik7XG4gICAgICBjb25zdCBhMTIgPSAoLTIgKiBNYXRoLmNvcyh3MikpIC8gKDEgKyBhMik7XG4gICAgICBjb25zdCBhMjIgPSAoMSAtIGEyKSAvICgxICsgYTIpO1xuXG4gICAgICBsZXQgeDFhID0gMCwgeDJhID0gMCwgeTFhID0gMCwgeTJhID0gMDtcbiAgICAgIGxldCB4MWIgPSAwLCB4MmIgPSAwLCB5MWIgPSAwLCB5MmIgPSAwO1xuXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHZMZW47IGkrKykge1xuICAgICAgICBjb25zdCB0ID0gaSAvIHNyO1xuICAgICAgICBjb25zdCBlbnYgPSBmYXN0U2luKGkgKiBlbnZPbWVnYSk7XG4gICAgICAgIGNvbnN0IHN5bGxhYmxlID0gMC41NSArIDAuNDUgKiBmYXN0U2luKHN5bGxPbWVnYSAqIHQgKyBzeWxsUGhhc2UpO1xuICAgICAgICBjb25zdCBnbG90dGFsID0gZmFzdFNpbih2b2ljZU9tZWdhICogdCArIHZvaWNlUGhhc2UpICogMC4zNSArIChybmcoKSAqIDIgLSAxKSAqIDAuNjU7XG5cbiAgICAgICAgY29uc3QgeTBhID0gYjAxICogKGdsb3R0YWwgLSB4MmEpIC0gYTExICogeTFhIC0gYTIxICogeTJhO1xuICAgICAgICB4MmEgPSB4MWE7IHgxYSA9IGdsb3R0YWw7IHkyYSA9IHkxYTsgeTFhID0geTBhO1xuXG4gICAgICAgIGNvbnN0IHkwYiA9IGIwMiAqIChnbG90dGFsIC0geDJiKSAtIGExMiAqIHkxYiAtIGEyMiAqIHkyYjtcbiAgICAgICAgeDJiID0geDFiOyB4MWIgPSBnbG90dGFsOyB5MmIgPSB5MWI7IHkxYiA9IHkwYjtcblxuICAgICAgICBjb25zdCBzYW1wbGUgPSAoeTBhICogMC43MiArIHkwYiAqIDAuNDUpICogZW52ICogc3lsbGFibGU7XG4gICAgICAgIG91dExbc3RhcnRJZHggKyBpXSArPSBzYW1wbGUgKiBnTDtcbiAgICAgICAgb3V0UltzdGFydElkeCArIGldICs9IHNhbXBsZSAqIGdSO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIFN3ZWxsaW5nIHdhcm0gY3Jvd2QgY2hlZXIgcm9hciAoXCJcdTMwRUZcdTMwQTFcdTMwQTFcdTMwQTFcdTMwQzNcdUZGMDFcIilcbiAgICBjb25zdCBiYW5kcyA9IFtcbiAgICAgIHsgZnJlcTogMzcwLCBxOiAyLjAsIGdhaW46IDAuNzIgfSxcbiAgICAgIHsgZnJlcTogNzgwLCBxOiAyLjIsIGdhaW46IDAuOTUgfSxcbiAgICAgIHsgZnJlcTogMTQyMCwgcTogMS45LCBnYWluOiAwLjY0IH0sXG4gICAgICB7IGZyZXE6IDIyMDAsIHE6IDEuNywgZ2FpbjogMC4zMiB9LFxuICAgIF07XG4gICAgZm9yIChsZXQgY2ggPSAwOyBjaCA8IDI7IGNoKyspIHtcbiAgICAgIGNvbnN0IHRhcmdldCA9IGNoID09PSAwID8gb3V0TCA6IG91dFI7XG4gICAgICBjb25zdCBwaW5rID0gbmV3IEZsb2F0MzJBcnJheShsZW4pO1xuICAgICAgbGV0IGIwID0gMCwgYjEgPSAwLCBiMiA9IDA7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHcgPSBybmcoKSAqIDIgLSAxO1xuICAgICAgICBiMCA9IDAuOTk1ICogYjAgKyB3ICogMC4wMzY7XG4gICAgICAgIGIxID0gMC45NzUgKiBiMSArIHcgKiAwLjA0MjtcbiAgICAgICAgYjIgPSAwLjkyICogYjIgKyB3ICogMC4wNTU7XG4gICAgICAgIHBpbmtbaV0gPSBiMCArIGIxICsgYjIgKyB3ICogMC4wMTY7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHJvYXIgPSBuZXcgRmxvYXQzMkFycmF5KGxlbik7XG4gICAgICBmb3IgKGNvbnN0IGJhbmQgb2YgYmFuZHMpIHtcbiAgICAgICAgY29uc3QgZjAgPSBiYW5kLmZyZXEgKiAoY2ggPT09IDAgPyAwLjk4NSA6IDEuMDE1KTtcbiAgICAgICAgY29uc3Qgb21lZ2EgPSAoMiAqIE1hdGguUEkgKiBmMCkgLyBzcjtcbiAgICAgICAgY29uc3QgYWxwaGEgPSBNYXRoLnNpbihvbWVnYSkgLyAoMiAqIGJhbmQucSk7XG4gICAgICAgIGNvbnN0IGEwID0gMSArIGFscGhhO1xuICAgICAgICBjb25zdCBiMGMgPSBhbHBoYSAvIGEwO1xuICAgICAgICBjb25zdCBhMWMgPSAoLTIgKiBNYXRoLmNvcyhvbWVnYSkpIC8gYTA7XG4gICAgICAgIGNvbnN0IGEyYyA9ICgxIC0gYWxwaGEpIC8gYTA7XG5cbiAgICAgICAgbGV0IHgxID0gMCwgeDIgPSAwLCB5MSA9IDAsIHkyID0gMDtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgICAgIGNvbnN0IHgwID0gcGlua1tpXTtcbiAgICAgICAgICBjb25zdCB5MCA9IGIwYyAqICh4MCAtIHgyKSAtIGExYyAqIHkxIC0gYTJjICogeTI7XG4gICAgICAgICAgeDIgPSB4MTsgeDEgPSB4MDsgeTIgPSB5MTsgeTEgPSB5MDtcbiAgICAgICAgICByb2FyW2ldICs9IHkwICogYmFuZC5nYWluO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgICAgY29uc3QgdCA9IGkgLyBzcjtcbiAgICAgICAgY29uc3Qgbm9ybVQgPSB0IC8gZHVyYXRpb25TZWM7XG4gICAgICAgIGNvbnN0IGZhZGVJbiA9IE1hdGgubWluKDEsIE1hdGgubWF4KDAsICh0IC0gMC4xMikgLyAwLjM0KSk7XG4gICAgICAgIGNvbnN0IGZhZGVPdXQgPSBub3JtVCA+IDAuNDggPyBNYXRoLnBvdyhNYXRoLm1heCgwLCAxIC0gKG5vcm1UIC0gMC40OCkgLyAwLjUyKSwgMS41NSkgOiAxO1xuICAgICAgICBjb25zdCBzd2VsbCA9IDAuOSArIDAuMSAqIGZhc3RTaW4odCAqIDQuOCArIGNoICogMS4yKTtcbiAgICAgICAgdGFyZ2V0W2ldICs9IHJvYXJbaV0gKiBmYWRlSW4gKiBmYWRlT3V0ICogc3dlbGwgKiAxLjM1O1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIE9yZ2FuaWMgc3RlcmVvIGFwcGxhdXNlICh+OTAgc2NhdHRlcmVkIG5hdHVyYWwgcGFsbS1jdXAgaGFuZCBjbGFwcylcbiAgICBjb25zdCBjbGFwQ291bnQgPSA5MDtcbiAgICBmb3IgKGxldCBjID0gMDsgYyA8IGNsYXBDb3VudDsgYysrKSB7XG4gICAgICBjb25zdCB1ID0gcm5nKCk7XG4gICAgICBjb25zdCBzdGFydFNlYyA9IDAuMTQgKyBNYXRoLnBvdyh1LCAxLjE1KSAqIChkdXJhdGlvblNlYyAtIDAuMjgpO1xuICAgICAgY29uc3Qgc3RhcnRJZHggPSBNYXRoLmZsb29yKHN0YXJ0U2VjICogc3IpO1xuICAgICAgY29uc3QgY2xhcER1ciA9IDAuMDA4ICsgcm5nKCkgKiAwLjAxO1xuICAgICAgY29uc3QgY2xhcExlbiA9IE1hdGguZmxvb3IoY2xhcER1ciAqIHNyKTtcblxuICAgICAgY29uc3QgcGFuID0gcm5nKCk7XG4gICAgICBjb25zdCBnTCA9IE1hdGguY29zKHBhbiAqIE1hdGguUEkgKiAwLjUpO1xuICAgICAgY29uc3QgZ1IgPSBNYXRoLnNpbihwYW4gKiBNYXRoLlBJICogMC41KTtcbiAgICAgIGNvbnN0IG5vcm1Qb3MgPSBzdGFydFNlYyAvIGR1cmF0aW9uU2VjO1xuICAgICAgY29uc3QgZW52U2NhbGUgPVxuICAgICAgICBNYXRoLm1pbigxLCAoc3RhcnRTZWMgLSAwLjEpIC8gMC4yNCkgKlxuICAgICAgICAobm9ybVBvcyA+IDAuNTUgPyBNYXRoLm1heCgwLjEsIDEgLSAobm9ybVBvcyAtIDAuNTUpIC8gMC40NSkgOiAxKSAqXG4gICAgICAgICgwLjQgKyBybmcoKSAqIDAuNTUpO1xuXG4gICAgICBjb25zdCBmMCA9IDkwMCArIHJuZygpICogMTQwMDtcbiAgICAgIGNvbnN0IG9tZWdhID0gKDIgKiBNYXRoLlBJICogZjApIC8gc3I7XG4gICAgICBjb25zdCBhbHBoYSA9IE1hdGguc2luKG9tZWdhKSAvICgyICogMS45KTtcbiAgICAgIGNvbnN0IGEwID0gMSArIGFscGhhO1xuICAgICAgY29uc3QgYjBjID0gYWxwaGEgLyBhMDtcbiAgICAgIGNvbnN0IGExYyA9ICgtMiAqIE1hdGguY29zKG9tZWdhKSkgLyBhMDtcbiAgICAgIGNvbnN0IGEyYyA9ICgxIC0gYWxwaGEpIC8gYTA7XG5cbiAgICAgIGxldCB4MSA9IDAsIHgyID0gMCwgeTEgPSAwLCB5MiA9IDA7XG4gICAgICBmb3IgKGxldCBqID0gMDsgaiA8IGNsYXBMZW4gJiYgc3RhcnRJZHggKyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgY29uc3QgdGogPSBqIC8gc3I7XG4gICAgICAgIGNvbnN0IHgwID0gKHJuZygpICogMiAtIDEpICogTWF0aC5leHAoLXRqIC8gKGNsYXBEdXIgKiAwLjM0KSk7XG4gICAgICAgIGNvbnN0IHkwID0gYjBjICogKHgwIC0geDIpIC0gYTFjICogeTEgLSBhMmMgKiB5MjtcbiAgICAgICAgeDIgPSB4MTsgeDEgPSB4MDsgeTIgPSB5MTsgeTEgPSB5MDtcbiAgICAgICAgY29uc3QgcyA9IHkwICogZW52U2NhbGUgKiAwLjk1O1xuICAgICAgICBvdXRMW3N0YXJ0SWR4ICsgal0gKz0gcyAqIGdMO1xuICAgICAgICBvdXRSW3N0YXJ0SWR4ICsgal0gKz0gcyAqIGdSO1xuICAgICAgfVxuICAgIH1cblxuICAgIGJha2VBbGxleUFtYmllbmNlU3RlcmVvKG91dEwsIG91dFIsIHNyLCAwLjUpO1xuICAgIG5vcm1hbGl6ZVN0ZXJlbyhvdXRMLCBvdXRSLCAwLjg4KTtcbiAgICByZXR1cm4gYnVmO1xuICB9XG5cbiAgLyoqXG4gICAqIFdhcm0gZ2FsbGVyeSBhcHBsYXVzZSAmIGxpZ2h0IGNoZWVyIGZvciBTcGFyZS5cbiAgICovXG4gIHByaXZhdGUgY3JlYXRlU3BhcmVDcm93ZEJ1ZmZlcihjdHg6IEF1ZGlvQ29udGV4dCwgZHVyYXRpb25TZWM6IG51bWJlcik6IEF1ZGlvQnVmZmVyIHtcbiAgICBjb25zdCBzciA9IDEyMDAwO1xuICAgIGNvbnN0IGxlbiA9IE1hdGgubWF4KDEsIE1hdGguZmxvb3Ioc3IgKiBkdXJhdGlvblNlYykpO1xuICAgIGNvbnN0IGJ1ZiA9IGN0eC5jcmVhdGVCdWZmZXIoMiwgbGVuLCBzcik7XG4gICAgY29uc3Qgb3V0TCA9IGJ1Zi5nZXRDaGFubmVsRGF0YSgwKTtcbiAgICBjb25zdCBvdXRSID0gYnVmLmdldENoYW5uZWxEYXRhKDEpO1xuICAgIGNvbnN0IHJuZyA9IG1ha2VSbmcoNjE4MjMpO1xuXG4gICAgY29uc3QgY2xhcENvdW50ID0gNTU7XG4gICAgZm9yIChsZXQgYyA9IDA7IGMgPCBjbGFwQ291bnQ7IGMrKykge1xuICAgICAgY29uc3Qgc3RhcnRTZWMgPSAwLjA1ICsgTWF0aC5wb3cocm5nKCksIDEuMikgKiAoZHVyYXRpb25TZWMgLSAwLjIyKTtcbiAgICAgIGNvbnN0IHN0YXJ0SWR4ID0gTWF0aC5mbG9vcihzdGFydFNlYyAqIHNyKTtcbiAgICAgIGNvbnN0IGNsYXBEdXIgPSAwLjAwOCArIHJuZygpICogMC4wMDk7XG4gICAgICBjb25zdCBjbGFwTGVuID0gTWF0aC5mbG9vcihjbGFwRHVyICogc3IpO1xuICAgICAgY29uc3QgcGFuID0gcm5nKCk7XG4gICAgICBjb25zdCBnTCA9IE1hdGguY29zKHBhbiAqIE1hdGguUEkgKiAwLjUpO1xuICAgICAgY29uc3QgZ1IgPSBNYXRoLnNpbihwYW4gKiBNYXRoLlBJICogMC41KTtcbiAgICAgIGNvbnN0IG5vcm1Qb3MgPSBzdGFydFNlYyAvIGR1cmF0aW9uU2VjO1xuICAgICAgY29uc3QgZW52U2NhbGUgPVxuICAgICAgICBNYXRoLm1pbigxLCBzdGFydFNlYyAvIDAuMTYpICpcbiAgICAgICAgKG5vcm1Qb3MgPiAwLjUgPyBNYXRoLm1heCgwLjEyLCAxIC0gKG5vcm1Qb3MgLSAwLjUpIC8gMC41KSA6IDEpICpcbiAgICAgICAgKDAuNDUgKyBybmcoKSAqIDAuNTUpO1xuXG4gICAgICBjb25zdCBmMCA9IDkwMCArIHJuZygpICogMTMwMDtcbiAgICAgIGNvbnN0IG9tZWdhID0gKDIgKiBNYXRoLlBJICogZjApIC8gc3I7XG4gICAgICBjb25zdCBhbHBoYSA9IE1hdGguc2luKG9tZWdhKSAvICgyICogMS44KTtcbiAgICAgIGNvbnN0IGEwID0gMSArIGFscGhhO1xuICAgICAgY29uc3QgYjBjID0gYWxwaGEgLyBhMDtcbiAgICAgIGNvbnN0IGExYyA9ICgtMiAqIE1hdGguY29zKG9tZWdhKSkgLyBhMDtcbiAgICAgIGNvbnN0IGEyYyA9ICgxIC0gYWxwaGEpIC8gYTA7XG5cbiAgICAgIGxldCB4MSA9IDAsIHgyID0gMCwgeTEgPSAwLCB5MiA9IDA7XG4gICAgICBmb3IgKGxldCBqID0gMDsgaiA8IGNsYXBMZW4gJiYgc3RhcnRJZHggKyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgY29uc3QgdGogPSBqIC8gc3I7XG4gICAgICAgIGNvbnN0IHgwID0gKHJuZygpICogMiAtIDEpICogTWF0aC5leHAoLXRqIC8gKGNsYXBEdXIgKiAwLjM0KSk7XG4gICAgICAgIGNvbnN0IHkwID0gYjBjICogKHgwIC0geDIpIC0gYTFjICogeTEgLSBhMmMgKiB5MjtcbiAgICAgICAgeDIgPSB4MTsgeDEgPSB4MDsgeTIgPSB5MTsgeTEgPSB5MDtcbiAgICAgICAgb3V0TFtzdGFydElkeCArIGpdICs9IHkwICogZW52U2NhbGUgKiBnTDtcbiAgICAgICAgb3V0UltzdGFydElkeCArIGpdICs9IHkwICogZW52U2NhbGUgKiBnUjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBiYWtlQWxsZXlBbWJpZW5jZVN0ZXJlbyhvdXRMLCBvdXRSLCBzciwgMC40Mik7XG4gICAgbm9ybWFsaXplU3RlcmVvKG91dEwsIG91dFIsIDAuODQpO1xuICAgIHJldHVybiBidWY7XG4gIH1cblxuICAvKipcbiAgICogQWRkcyBhIHdhcm0sIGx1c2ggc3RlcmVvIGJyYXNzIGVuc2VtYmxlIG5vdGUgKHRydW1wZXQgKyBob3JuIGhhcm1vbmljcyB3aXRoIGJyYXNzeSBibG9vbSlcbiAgICogZGlyZWN0bHkgaW50byBzdGVyZW8gYXJyYXlzIGR1cmluZyBwcmUtYmFrZS5cbiAgICovXG4gIHByaXZhdGUgbWl4QnJhc3NOb3RlKFxuICAgIG91dEw6IEZsb2F0MzJBcnJheSxcbiAgICBvdXRSOiBGbG9hdDMyQXJyYXksXG4gICAgc3I6IG51bWJlcixcbiAgICBmcmVxOiBudW1iZXIsXG4gICAgc3RhcnRTZWM6IG51bWJlcixcbiAgICBkdXJTZWM6IG51bWJlcixcbiAgICBhbXA6IG51bWJlcixcbiAgICBwYW46IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBzdGFydElkeCA9IE1hdGguZmxvb3Ioc3RhcnRTZWMgKiBzcik7XG4gICAgY29uc3QgbkxlbiA9IE1hdGgubWluKG91dEwubGVuZ3RoIC0gc3RhcnRJZHgsIE1hdGguZmxvb3IoZHVyU2VjICogc3IpKTtcbiAgICBpZiAobkxlbiA8PSAwKSByZXR1cm47XG5cbiAgICBjb25zdCBnTCA9IGFtcCAqIE1hdGguY29zKCgocGFuICsgMSkgKiAwLjUpICogTWF0aC5QSSAqIDAuNSk7XG4gICAgY29uc3QgZ1IgPSBhbXAgKiBNYXRoLnNpbigoKHBhbiArIDEpICogMC41KSAqIE1hdGguUEkgKiAwLjUpO1xuXG4gICAgY29uc3QgZkEgPSBmcmVxICogMC45OTc1O1xuICAgIGNvbnN0IGZCID0gZnJlcSAqIDEuMDAyNTtcbiAgICBjb25zdCB3QSA9IDIgKiBNYXRoLlBJICogZkE7XG4gICAgY29uc3Qgd0IgPSAyICogTWF0aC5QSSAqIGZCO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBuTGVuOyBpKyspIHtcbiAgICAgIGNvbnN0IHQgPSBpIC8gc3I7XG4gICAgICAvLyBCcmFzcyBhdHRhY2sgYmxvb20gKyBzbW9vdGggc3VzdGFpbiAmIHJlbGVhc2VcbiAgICAgIGNvbnN0IGF0dGFjayA9IE1hdGgubWluKDEsIHQgLyAwLjAzMik7XG4gICAgICBjb25zdCByZWxlYXNlU3RhcnQgPSBkdXJTZWMgLSAwLjE2O1xuICAgICAgY29uc3QgcmVsZWFzZSA9IHQgPiByZWxlYXNlU3RhcnQgPyBNYXRoLm1heCgwLCAxIC0gKHQgLSByZWxlYXNlU3RhcnQpIC8gMC4xNikgOiAxO1xuICAgICAgY29uc3QgZW52ID0gYXR0YWNrICogcmVsZWFzZSAqICgwLjc1ICsgMC4yNSAqIE1hdGguZXhwKC10ICogMy41KSk7XG5cbiAgICAgIC8vIFdhcm0gYnJhc3MgYnJpZ2h0bmVzcyBibG9vbSAodXBwZXIgaGFybW9uaWNzIG9wZW4gc2xpZ2h0bHkgYWZ0ZXIgYXR0YWNrKVxuICAgICAgY29uc3QgYnJpZ2h0ID0gTWF0aC5taW4oMSwgdCAvIDAuMDU1KSAqIE1hdGguZXhwKC10ICogMS40KTtcbiAgICAgIGNvbnN0IHBBID0gd0EgKiB0O1xuICAgICAgY29uc3QgcEIgPSB3QiAqIHQ7XG5cbiAgICAgIGNvbnN0IHNBID1cbiAgICAgICAgZmFzdFNpbihwQSkgKiAwLjUyICtcbiAgICAgICAgZmFzdFNpbihwQSAqIDIpICogKDAuMzQgKyAwLjEyICogYnJpZ2h0KSArXG4gICAgICAgIGZhc3RTaW4ocEEgKiAzKSAqICgwLjE4ICsgMC4xNCAqIGJyaWdodCkgK1xuICAgICAgICBmYXN0U2luKHBBICogNCkgKiAoMC4wOCArIDAuMSAqIGJyaWdodCk7XG5cbiAgICAgIGNvbnN0IHNCID1cbiAgICAgICAgZmFzdFNpbihwQiArIDAuNykgKiAwLjUyICtcbiAgICAgICAgZmFzdFNpbihwQiAqIDIgKyAxLjEpICogKDAuMzQgKyAwLjEyICogYnJpZ2h0KSArXG4gICAgICAgIGZhc3RTaW4ocEIgKiAzICsgMC40KSAqICgwLjE4ICsgMC4xNCAqIGJyaWdodCk7XG5cbiAgICAgIG91dExbc3RhcnRJZHggKyBpXSArPSAoc0EgKiAwLjY1ICsgc0IgKiAwLjM1KSAqIGVudiAqIGdMO1xuICAgICAgb3V0UltzdGFydElkeCArIGldICs9IChzQiAqIDAuNjUgKyBzQSAqIDAuMzUpICogZW52ICogZ1I7XG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIEFkZHMgYSBzcGFya2xpbmcgZ2xvY2tlbnNwaWVsIC8gYmVsbCBzaGltbWVyIGNoaW1lIG5vdGUgaW50byBzdGVyZW8gYXJyYXlzLlxuICAgKi9cbiAgcHJpdmF0ZSBtaXhCZWxsQ2hpbWUoXG4gICAgb3V0TDogRmxvYXQzMkFycmF5LFxuICAgIG91dFI6IEZsb2F0MzJBcnJheSxcbiAgICBzcjogbnVtYmVyLFxuICAgIGZyZXE6IG51bWJlcixcbiAgICBzdGFydFNlYzogbnVtYmVyLFxuICAgIGR1clNlYzogbnVtYmVyLFxuICAgIGFtcDogbnVtYmVyLFxuICAgIHBhbjogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHN0YXJ0SWR4ID0gTWF0aC5mbG9vcihzdGFydFNlYyAqIHNyKTtcbiAgICBjb25zdCBuTGVuID0gTWF0aC5taW4ob3V0TC5sZW5ndGggLSBzdGFydElkeCwgTWF0aC5mbG9vcihkdXJTZWMgKiBzcikpO1xuICAgIGlmIChuTGVuIDw9IDApIHJldHVybjtcblxuICAgIGNvbnN0IGdMID0gYW1wICogTWF0aC5jb3MoKChwYW4gKyAxKSAqIDAuNSkgKiBNYXRoLlBJICogMC41KTtcbiAgICBjb25zdCBnUiA9IGFtcCAqIE1hdGguc2luKCgocGFuICsgMSkgKiAwLjUpICogTWF0aC5QSSAqIDAuNSk7XG4gICAgY29uc3QgdyA9IDIgKiBNYXRoLlBJICogZnJlcTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbkxlbjsgaSsrKSB7XG4gICAgICBjb25zdCB0ID0gaSAvIHNyO1xuICAgICAgY29uc3QgYXR0YWNrID0gMSAtIE1hdGguZXhwKC10ICogOTAwKTtcbiAgICAgIGNvbnN0IHAgPSB3ICogdDtcbiAgICAgIGNvbnN0IHMgPVxuICAgICAgICAoZmFzdFNpbihwKSAqIDAuNzIgKiBNYXRoLmV4cCgtdCAqIDMuOCkgK1xuICAgICAgICAgIGZhc3RTaW4ocCAqIDIuMCkgKiAwLjI0ICogTWF0aC5leHAoLXQgKiA2LjUpICtcbiAgICAgICAgICBmYXN0U2luKHAgKiAzLjApICogMC4xICogTWF0aC5leHAoLXQgKiAxMC41KSkgKlxuICAgICAgICBhdHRhY2s7XG4gICAgICBvdXRMW3N0YXJ0SWR4ICsgaV0gKz0gcyAqIGdMO1xuICAgICAgb3V0UltzdGFydElkeCArIGldICs9IHMgKiBnUjtcbiAgICB9XG4gIH1cblxuICAvKipcbiAgICogTHV4dXJpb3VzIGNlbGVicmF0b3J5IFN0cmlrZSAvIERvdWJsZSAvIFR1cmtleSBicmFzcyArIGNoaW1lIHNoaW1tZXIgZmFuZmFyZSFcbiAgICovXG4gIHByaXZhdGUgY3JlYXRlU3RyaWtlRmFuZmFyZUJ1ZmZlcihjdHg6IEF1ZGlvQ29udGV4dCwgaXNCaWdTdHJlYWs6IGJvb2xlYW4pOiBBdWRpb0J1ZmZlciB7XG4gICAgY29uc3Qgc3IgPSAxNjAwMDtcbiAgICBjb25zdCBkdXIgPSBpc0JpZ1N0cmVhayA/IDIuMiA6IDIuMDtcbiAgICBjb25zdCBsZW4gPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHNyICogZHVyKSk7XG4gICAgY29uc3QgYnVmID0gY3R4LmNyZWF0ZUJ1ZmZlcigyLCBsZW4sIHNyKTtcbiAgICBjb25zdCBvdXRMID0gYnVmLmdldENoYW5uZWxEYXRhKDApO1xuICAgIGNvbnN0IG91dFIgPSBidWYuZ2V0Q2hhbm5lbERhdGEoMSk7XG4gICAgY29uc3Qgcm5nID0gbWFrZVJuZyhpc0JpZ1N0cmVhayA/IDkxMjAxIDogODEyMDEpO1xuXG4gICAgaWYgKCFpc0JpZ1N0cmVhaykge1xuICAgICAgLy8gQ2xhc3NpYyB0cml1bXBoYW50IFN0cmlrZSBicmFzcyBmYW5mYXJlOiBHNCAtPiBDNSAtPiBFNSAtPiBHNSEgKyBsdXNoIENtYWo5IGNob3JkXG4gICAgICB0aGlzLm1peEJyYXNzTm90ZShvdXRMLCBvdXRSLCBzciwgMzkyLjAsIDAuMDQsIDAuMTYsIDAuMzQsIC0wLjIpOyAvLyBHNFxuICAgICAgdGhpcy5taXhCcmFzc05vdGUob3V0TCwgb3V0Uiwgc3IsIDUyMy4yNSwgMC4xNywgMC4xNiwgMC4zOCwgMC4xNSk7IC8vIEM1XG4gICAgICB0aGlzLm1peEJyYXNzTm90ZShvdXRMLCBvdXRSLCBzciwgNjU5LjI1LCAwLjMwLCAwLjE3LCAwLjQyLCAtMC4xKTsgLy8gRTVcblxuICAgICAgLy8gQ2xpbWF4IHRyaXVtcGhhbnQgY2hvcmQgKDAuNDRzKTogQzQsIEc0LCBENSwgRTUsIEc1LCBDNlxuICAgICAgdGhpcy5taXhCcmFzc05vdGUob3V0TCwgb3V0Uiwgc3IsIDI2MS42MywgMC40NCwgMS4zMiwgMC4zNiwgLTAuMzUpOyAvLyBDNCBiYXNzIGJyYXNzXG4gICAgICB0aGlzLm1peEJyYXNzTm90ZShvdXRMLCBvdXRSLCBzciwgMzkyLjAsIDAuNDQsIDEuMzAsIDAuMzIsIDAuMzUpOyAvLyBHNCBob3JuXG4gICAgICB0aGlzLm1peEJyYXNzTm90ZShvdXRMLCBvdXRSLCBzciwgNTIzLjI1LCAwLjQ0LCAxLjI4LCAwLjM0LCAtMC4xNSk7IC8vIEM1XG4gICAgICB0aGlzLm1peEJyYXNzTm90ZShvdXRMLCBvdXRSLCBzciwgNjU5LjI1LCAwLjQ0LCAxLjI2LCAwLjM0LCAwLjIpOyAvLyBFNVxuICAgICAgdGhpcy5taXhCcmFzc05vdGUob3V0TCwgb3V0Uiwgc3IsIDc4My45OSwgMC40NCwgMS4zMiwgMC40MiwgMC4wKTsgLy8gRzUgbGVhZCB0cnVtcGV0XG5cbiAgICAgIC8vIFNwYXJrbGluZyBnbG9ja2Vuc3BpZWwgY2hpbWUgY2FzY2FkZSBvbiBjbGltYXhcbiAgICAgIGNvbnN0IGNoaW1lcyA9IFsxMDQ2LjUsIDEzMTguNTEsIDE1NjcuOTgsIDE5NzUuNTMsIDIwOTMuMF07XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNoaW1lcy5sZW5ndGg7IGkrKykge1xuICAgICAgICB0aGlzLm1peEJlbGxDaGltZShcbiAgICAgICAgICBvdXRMLFxuICAgICAgICAgIG91dFIsXG4gICAgICAgICAgc3IsXG4gICAgICAgICAgY2hpbWVzW2ldLFxuICAgICAgICAgIDAuNDYgKyBpICogMC4wNTUsXG4gICAgICAgICAgMC45LFxuICAgICAgICAgIDAuMjQsXG4gICAgICAgICAgLTAuNSArIGkgKiAwLjI1XG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIEdyYW5kIERvdWJsZSAvIFR1cmtleSBmYW5mYXJlOiBHNCAtPiBDNSAtPiBENSAtPiBFNSAtPiBHNSAtPiBDNiFcbiAgICAgIHRoaXMubWl4QnJhc3NOb3RlKG91dEwsIG91dFIsIHNyLCAzOTIuMCwgMC4wMywgMC4xNCwgMC4zNCwgLTAuMjUpO1xuICAgICAgdGhpcy5taXhCcmFzc05vdGUob3V0TCwgb3V0Uiwgc3IsIDUyMy4yNSwgMC4xNCwgMC4xNCwgMC4zNiwgMC4yKTtcbiAgICAgIHRoaXMubWl4QnJhc3NOb3RlKG91dEwsIG91dFIsIHNyLCA1ODcuMzMsIDAuMjUsIDAuMTQsIDAuMzgsIC0wLjE1KTtcbiAgICAgIHRoaXMubWl4QnJhc3NOb3RlKG91dEwsIG91dFIsIHNyLCA2NTkuMjUsIDAuMzYsIDAuMTUsIDAuNDIsIDAuMTUpO1xuICAgICAgdGhpcy5taXhCcmFzc05vdGUob3V0TCwgb3V0Uiwgc3IsIDc4My45OSwgMC40OCwgMC4xOCwgMC40NiwgLTAuMDUpO1xuXG4gICAgICAvLyBHcmFuZCBjbGltYXggY2hvcmQgKDAuNjJzKVxuICAgICAgdGhpcy5taXhCcmFzc05vdGUob3V0TCwgb3V0Uiwgc3IsIDI2MS42MywgMC42MiwgMS40LCAwLjQsIC0wLjQpO1xuICAgICAgdGhpcy5taXhCcmFzc05vdGUob3V0TCwgb3V0Uiwgc3IsIDM5Mi4wLCAwLjYyLCAxLjM4LCAwLjM0LCAwLjQpO1xuICAgICAgdGhpcy5taXhCcmFzc05vdGUob3V0TCwgb3V0Uiwgc3IsIDUyMy4yNSwgMC42MiwgMS4zNSwgMC4zNiwgLTAuMik7XG4gICAgICB0aGlzLm1peEJyYXNzTm90ZShvdXRMLCBvdXRSLCBzciwgNjU5LjI1LCAwLjYyLCAxLjM1LCAwLjM2LCAwLjIpO1xuICAgICAgdGhpcy5taXhCcmFzc05vdGUob3V0TCwgb3V0Uiwgc3IsIDc4My45OSwgMC42MiwgMS4zOCwgMC4zOCwgLTAuMSk7XG4gICAgICB0aGlzLm1peEJyYXNzTm90ZShvdXRMLCBvdXRSLCBzciwgMTA0Ni41LCAwLjYyLCAxLjQyLCAwLjQ0LCAwLjA1KTtcblxuICAgICAgY29uc3QgY2hpbWVzID0gWzEwNDYuNSwgMTMxOC41MSwgMTU2Ny45OCwgMjA5My4wLCAyNjM3LjAyLCAzMTM1Ljk2XTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY2hpbWVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHRoaXMubWl4QmVsbENoaW1lKFxuICAgICAgICAgIG91dEwsXG4gICAgICAgICAgb3V0UixcbiAgICAgICAgICBzcixcbiAgICAgICAgICBjaGltZXNbaV0sXG4gICAgICAgICAgMC42MyArIGkgKiAwLjA1LFxuICAgICAgICAgIDAuOTUsXG4gICAgICAgICAgMC4yNixcbiAgICAgICAgICAtMC42ICsgaSAqIDAuMjRcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBaXJ5IGNlbGVicmF0b3J5IGNyYXNoIGN5bWJhbCBzaGltbWVyIG9uIHRoZSBjbGltYXggZG93bmJlYXRcbiAgICBjb25zdCBjcmFzaFN0YXJ0ID0gTWF0aC5mbG9vcigoaXNCaWdTdHJlYWsgPyAwLjYyIDogMC40NCkgKiBzcik7XG4gICAgY29uc3QgY3Jhc2hMZW4gPSBNYXRoLm1pbihsZW4gLSBjcmFzaFN0YXJ0LCBNYXRoLmZsb29yKDEuMCAqIHNyKSk7XG4gICAgbGV0IGhwSW5MID0gMCwgaHBPdXRMID0gMCwgaHBJblIgPSAwLCBocE91dFIgPSAwO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY3Jhc2hMZW47IGkrKykge1xuICAgICAgY29uc3QgdCA9IGkgLyBzcjtcbiAgICAgIGNvbnN0IGVudiA9ICgxIC0gTWF0aC5leHAoLXQgKiAxNjApKSAqIE1hdGguZXhwKC10ICogMy4xKSAqIDAuMTQ7XG4gICAgICBjb25zdCB3TCA9IHJuZygpICogMiAtIDE7XG4gICAgICBjb25zdCB3UiA9IHJuZygpICogMiAtIDE7XG4gICAgICBocE91dEwgPSAwLjg1ICogKGhwT3V0TCArIHdMIC0gaHBJbkwpOyBocEluTCA9IHdMO1xuICAgICAgaHBPdXRSID0gMC44NSAqIChocE91dFIgKyB3UiAtIGhwSW5SKTsgaHBJblIgPSB3UjtcbiAgICAgIG91dExbY3Jhc2hTdGFydCArIGldICs9IGhwT3V0TCAqIGVudjtcbiAgICAgIG91dFJbY3Jhc2hTdGFydCArIGldICs9IGhwT3V0UiAqIGVudjtcbiAgICB9XG5cbiAgICBiYWtlQWxsZXlBbWJpZW5jZVN0ZXJlbyhvdXRMLCBvdXRSLCBzciwgMC42Mik7XG4gICAgbm9ybWFsaXplU3RlcmVvKG91dEwsIG91dFIsIDAuODgpO1xuICAgIHJldHVybiBidWY7XG4gIH1cblxuICAvKipcbiAgICogQnJpZ2h0LCBjbGFzc3kgRy1tYWpvciBicmFzcyAmIGNoaW1lIGZsb3VyaXNoIGZvciBTcGFyZS5cbiAgICovXG4gIHByaXZhdGUgY3JlYXRlU3BhcmVGYW5mYXJlQnVmZmVyKGN0eDogQXVkaW9Db250ZXh0KTogQXVkaW9CdWZmZXIge1xuICAgIGNvbnN0IHNyID0gMTYwMDA7XG4gICAgY29uc3QgZHVyID0gMS40NTtcbiAgICBjb25zdCBsZW4gPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHNyICogZHVyKSk7XG4gICAgY29uc3QgYnVmID0gY3R4LmNyZWF0ZUJ1ZmZlcigyLCBsZW4sIHNyKTtcbiAgICBjb25zdCBvdXRMID0gYnVmLmdldENoYW5uZWxEYXRhKDApO1xuICAgIGNvbnN0IG91dFIgPSBidWYuZ2V0Q2hhbm5lbERhdGEoMSk7XG5cbiAgICB0aGlzLm1peEJyYXNzTm90ZShvdXRMLCBvdXRSLCBzciwgMzkyLjAsIDAuMDMsIDAuMTYsIDAuMywgLTAuMik7IC8vIEc0XG4gICAgdGhpcy5taXhCcmFzc05vdGUob3V0TCwgb3V0Uiwgc3IsIDQ5My44OCwgMC4xNSwgMC4xNiwgMC4zMiwgMC4yKTsgLy8gQjRcbiAgICB0aGlzLm1peEJyYXNzTm90ZShvdXRMLCBvdXRSLCBzciwgNTg3LjMzLCAwLjI3LCAwLjg1LCAwLjM0LCAtMC4xKTsgLy8gRDVcbiAgICB0aGlzLm1peEJyYXNzTm90ZShvdXRMLCBvdXRSLCBzciwgNzgzLjk5LCAwLjI3LCAwLjksIDAuMzYsIDAuMSk7IC8vIEc1XG5cbiAgICB0aGlzLm1peEJlbGxDaGltZShvdXRMLCBvdXRSLCBzciwgNzgzLjk5LCAwLjI4LCAwLjgsIDAuMjQsIC0wLjMpO1xuICAgIHRoaXMubWl4QmVsbENoaW1lKG91dEwsIG91dFIsIHNyLCAxMTc0LjY2LCAwLjM1LCAwLjgsIDAuMjIsIDAuMyk7XG4gICAgdGhpcy5taXhCZWxsQ2hpbWUob3V0TCwgb3V0Uiwgc3IsIDE1NjcuOTgsIDAuNDIsIDAuODUsIDAuMiwgMC4wKTtcblxuICAgIGJha2VBbGxleUFtYmllbmNlU3RlcmVvKG91dEwsIG91dFIsIHNyLCAwLjUpO1xuICAgIG5vcm1hbGl6ZVN0ZXJlbyhvdXRMLCBvdXRSLCAwLjgyKTtcbiAgICByZXR1cm4gYnVmO1xuICB9XG5cbiAgLyoqXG4gICAqIFN0b3BzIGFuZCBkaXNjb25uZWN0cyBhbGwgYWN0aXZlIG9uZS1zaG90IFNGWCwgcm9sbCBzb3VuZCwgYW5kIHZvaWNlIHNvdXJjZXMuXG4gICAqIENhbGxlZCBvbiBtYXRjaCBzdGFydCBhbmQgcmV0dXJuLXRvLXRpdGxlIHNvIHplcm8gc3RyYXkgYXVkaW8gbm9kZXMgc3Vydml2ZSBhY3Jvc3MgbWF0Y2hlcy5cbiAgICovXG4gIHB1YmxpYyBzdG9wQWxsT25lU2hvdHMoKTogdm9pZCB7XG4gICAgdGhpcy5zdG9wUm9sbFNvdW5kKCk7XG4gICAgdGhpcy5zdG9wQWN0aXZlVm9pY2UoKTtcbiAgICBmb3IgKGNvbnN0IHNyYyBvZiB0aGlzLmFjdGl2ZVNvdXJjZXMpIHtcbiAgICAgIHNyYy5vbmVuZGVkID0gbnVsbDtcbiAgICAgIHRyeSB7XG4gICAgICAgIHNyYy5zdG9wKCk7XG4gICAgICAgIHNyYy5kaXNjb25uZWN0KCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gSWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMuYWN0aXZlU291cmNlcy5jbGVhcigpO1xuICAgIHRoaXMuYWN0aXZlVm9pY2VzID0gMDtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuc2Z4R2FpbkZyZWUubGVuZ3RoOyBpKyspIHtcbiAgICAgIHRoaXMuc2Z4R2FpbkZyZWVbaV0gPSB0cnVlO1xuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBFdmljdHMgY2FjaGVkIGRlY29kZWQgdm9pY2UgQXVkaW9CdWZmZXJzIGZvciBjaGFyYWN0ZXJzIG5vdCBpbiB0aGUgY3VycmVudCBtYXRjaCxcbiAgICoga2VlcGluZyBzaGFyZWQgc3RyaWtlL3NwYXJlIGNhbGxvdXRzIGFuZCBhY3RpdmUgcGFydGljaXBhbnRzJyB2b2ljZXMgd2FybS5cbiAgICovXG4gIHB1YmxpYyByZXRhaW5DaGFyYWN0ZXJWb2ljZXMoYWN0aXZlSWRzOiBCb3dsZXJJZFtdKTogdm9pZCB7XG4gICAgY29uc3Qga2VlcFByZWZpeGVzID0gYWN0aXZlSWRzLm1hcCgoaWQpID0+IGB2b18ke2lkfV9gKTtcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBBcnJheS5mcm9tKHRoaXMudm9pY2VCdWZDYWNoZS5rZXlzKCkpKSB7XG4gICAgICBpZiAoa2V5ID09PSAndm9fc3RyaWtlJyB8fCBrZXkgPT09ICd2b19zcGFyZScpIGNvbnRpbnVlO1xuICAgICAgY29uc3Qga2VlcCA9IGtlZXBQcmVmaXhlcy5zb21lKChwKSA9PiBrZXkuc3RhcnRzV2l0aChwKSk7XG4gICAgICBpZiAoIWtlZXApIHtcbiAgICAgICAgdGhpcy52b2ljZUJ1ZkNhY2hlLmRlbGV0ZShrZXkpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBVbHRyYS1saWdodHdlaWdodCBvbmUtc2hvdCBhY291c3RpYyBidWZmZXIgcGxheWVyIHVzaW5nIGEgZml4ZWQgcG9vbCBvZiByZXVzYWJsZSBHYWluTm9kZXMuXG4gICAqIEd1YXJkcyBhZ2FpbnN0IHN1c3BlbmRlZCBBdWRpb0NvbnRleHQgc28gdW5wbGF5ZWQgbm9kZXMgbmV2ZXIgYWNjdW11bGF0ZSBpbiB0aGUgYXVkaW8gZ3JhcGguXG4gICAqL1xuICBwcml2YXRlIHBsYXlCdWZmZXIoXG4gICAgYnVmZmVyOiBBdWRpb0J1ZmZlciB8IG51bGwsXG4gICAgb3B0aW9uczoge1xuICAgICAgZ2FpbjogbnVtYmVyO1xuICAgICAgcmF0ZT86IG51bWJlcjtcbiAgICAgIGRlbGF5U2VjPzogbnVtYmVyO1xuICAgICAgcHJpb3JpdHk/OiBib29sZWFuO1xuICAgIH1cbiAgKTogdm9pZCB7XG4gICAgaWYgKCFidWZmZXIgfHwgIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4gfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLmN0eC5zdGF0ZSAhPT0gJ3J1bm5pbmcnKSB7XG4gICAgICB0aGlzLmN0eC5yZXN1bWUoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICghb3B0aW9ucy5wcmlvcml0eSAmJiB0aGlzLmFjdGl2ZVZvaWNlcyA+PSBNQVhfQ09OQ1VSUkVOVF9WT0lDRVMpIHJldHVybjtcblxuICAgIC8vIEFjcXVpcmUgYSBwb29sZWQgR2Fpbk5vZGUgc2xvdCAoemVybyBwZXItc291bmQgR2Fpbk5vZGUgYWxsb2NhdGlvbilcbiAgICBsZXQgc2xvdElkeCA9IC0xO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5zZnhHYWluRnJlZS5sZW5ndGg7IGkrKykge1xuICAgICAgaWYgKHRoaXMuc2Z4R2FpbkZyZWVbaV0pIHtcbiAgICAgICAgc2xvdElkeCA9IGk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoc2xvdElkeCA9PT0gLTEpIHJldHVybjtcblxuICAgIGNvbnN0IGdhaW5Ob2RlID0gdGhpcy5zZnhHYWluUG9vbFtzbG90SWR4XTtcbiAgICB0aGlzLnNmeEdhaW5GcmVlW3Nsb3RJZHhdID0gZmFsc2U7XG5cbiAgICB0cnkge1xuICAgICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWUgKyAob3B0aW9ucy5kZWxheVNlYyA/PyAwKTtcblxuICAgICAgY29uc3Qgc3JjID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgc3JjLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIGlmIChvcHRpb25zLnJhdGUgJiYgb3B0aW9ucy5yYXRlICE9PSAxKSB7XG4gICAgICAgIHNyYy5wbGF5YmFja1JhdGUuc2V0VmFsdWVBdFRpbWUob3B0aW9ucy5yYXRlLCBub3cpO1xuICAgICAgfVxuXG4gICAgICBnYWluTm9kZS5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcyhub3cpO1xuICAgICAgZ2Fpbk5vZGUuZ2Fpbi5zZXRWYWx1ZUF0VGltZShvcHRpb25zLmdhaW4sIG5vdyk7XG4gICAgICBzcmMuY29ubmVjdChnYWluTm9kZSk7XG5cbiAgICAgIHRoaXMuYWN0aXZlVm9pY2VzKys7XG4gICAgICB0aGlzLmFjdGl2ZVNvdXJjZXMuYWRkKHNyYyk7XG4gICAgICBzcmMub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgc3JjLm9uZW5kZWQgPSBudWxsO1xuICAgICAgICB0aGlzLmFjdGl2ZVNvdXJjZXMuZGVsZXRlKHNyYyk7XG4gICAgICAgIHRoaXMuYWN0aXZlVm9pY2VzID0gTWF0aC5tYXgoMCwgdGhpcy5hY3RpdmVWb2ljZXMgLSAxKTtcbiAgICAgICAgdGhpcy5zZnhHYWluRnJlZVtzbG90SWR4XSA9IHRydWU7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgc3JjLmRpc2Nvbm5lY3QoKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gSWdub3JlXG4gICAgICAgIH1cbiAgICAgIH07XG5cbiAgICAgIHNyYy5zdGFydChub3cpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgdGhpcy5zZnhHYWluRnJlZVtzbG90SWR4XSA9IHRydWU7XG4gICAgICB0aGlzLmFjdGl2ZVZvaWNlcyA9IE1hdGgubWF4KDAsIHRoaXMuYWN0aXZlVm9pY2VzIC0gMSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLm11dGVkID0gIXRoaXMubXV0ZWQ7XG4gICAgaWYgKHRoaXMuYmdtKSB7XG4gICAgICB0aGlzLmJnbS52b2x1bWUgPSB0aGlzLm11dGVkID8gMCA6IDAuMjU7XG4gICAgfVxuICAgIGlmICh0aGlzLm1hc3RlckdhaW4gJiYgdGhpcy5jdHgpIHtcbiAgICAgIHRoaXMubWFzdGVyR2Fpbi5nYWluLnNldFRhcmdldEF0VGltZSh0aGlzLm11dGVkID8gMCA6IDEuMCwgdGhpcy5jdHguY3VycmVudFRpbWUsIDAuMDE1KTtcbiAgICB9XG4gICAgaWYgKHRoaXMubXV0ZWQpIHtcbiAgICAgIHRoaXMuc3RvcEFsbE9uZVNob3RzKCk7XG4gICAgICBpZiAodGhpcy52b2ljZVBsYXllcikge1xuICAgICAgICB0aGlzLnZvaWNlUGxheWVyLnBhdXNlKCk7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB0aGlzLm11dGVkO1xuICB9XG5cbiAgcHVibGljIHNldFNsb3dNb0R1Y2soYWN0aXZlOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmJnbSB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgLy8gRHVjayB2b2x1bWUgb25seSBcdTIwMTQgbXV0YXRpbmcgSFRNTEF1ZGlvRWxlbWVudC5wbGF5YmFja1JhdGUgdHJpZ2dlcnMgQ2hyb21pdW0gV1NPTEEgcmVidWZmZXJpbmcgc3RhbGxzXG4gICAgdGhpcy5iZ20udm9sdW1lID0gYWN0aXZlID8gMC4xMSA6IDAuMjU7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVVpQ2xpY2tCdWZmZXIoY3R4OiBBdWRpb0NvbnRleHQpOiBBdWRpb0J1ZmZlciB7XG4gICAgY29uc3Qgc3IgPSAyMjA1MDtcbiAgICBjb25zdCBsZW4gPSBNYXRoLmZsb29yKHNyICogMC4wNCk7XG4gICAgY29uc3QgYnVmID0gY3R4LmNyZWF0ZUJ1ZmZlcigxLCBsZW4sIHNyKTtcbiAgICBjb25zdCBkYXRhID0gYnVmLmdldENoYW5uZWxEYXRhKDApO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGNvbnN0IHQgPSBpIC8gc3I7XG4gICAgICBjb25zdCBlbnYgPSBNYXRoLmV4cCgtdCAqIDE0MCkgKiAoMSAtIE1hdGguZXhwKC10ICogMjQwMCkpO1xuICAgICAgZGF0YVtpXSA9IChmYXN0U2luKDIgKiBNYXRoLlBJICogMTE4MCAqIHQpICogMC42NSArIGZhc3RTaW4oMiAqIE1hdGguUEkgKiAyMzYwICogdCkgKiAwLjM1KSAqIGVudjtcbiAgICB9XG4gICAgcmV0dXJuIGJ1ZjtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2Z4KG5hbWU6IFNmeE5hbWUsIHZvbHVtZSA9IDAuNzIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQgfHwgdGhpcy5tdXRlZCB8fCBuYW1lID09PSAncm9sbCcpIHJldHVybjtcbiAgICBpZiAobmFtZSA9PT0gJ3VpX2NsaWNrJyAmJiB0aGlzLnVpQ2xpY2tCdWYgJiYgdGhpcy5jdHggJiYgdGhpcy5tYXN0ZXJHYWluKSB7XG4gICAgICB0aGlzLnBsYXlCdWZmZXIodGhpcy51aUNsaWNrQnVmLCB7IGdhaW46IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHZvbHVtZSkpICogMC41NSwgcHJpb3JpdHk6IHRydWUgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChuYW1lID09PSAnc2xvd21vJyAmJiB0aGlzLmN0eCAmJiB0aGlzLm1hc3RlckdhaW4pIHtcbiAgICAgIGlmICghdGhpcy5zbG93bW9CdWYpIHtcbiAgICAgICAgdGhpcy5zbG93bW9CdWYgPSB0aGlzLmNyZWF0ZVNsb3dNb0J1ZmZlcih0aGlzLmN0eCk7XG4gICAgICB9XG4gICAgICB0aGlzLnBsYXlCdWZmZXIodGhpcy5zbG93bW9CdWYsIHsgZ2FpbjogTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgdm9sdW1lKSkgKiAwLjY1LCBwcmlvcml0eTogdHJ1ZSB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgbGV0IHBvb2wgPSB0aGlzLnNmeFBvb2wuZ2V0KG5hbWUpO1xuICAgIGlmICghcG9vbCkge1xuICAgICAgY29uc3QgYSA9IG5ldyBBdWRpbyhTRlhfUEFUSFNbbmFtZV0pO1xuICAgICAgYS5wcmVsb2FkID0gJ2F1dG8nO1xuICAgICAgcG9vbCA9IFthXTtcbiAgICAgIHRoaXMuc2Z4UG9vbC5zZXQobmFtZSwgcG9vbCk7XG4gICAgfVxuICAgIGxldCBhdWRpbyA9IHBvb2wuZmluZCgoYSkgPT4gYS5wYXVzZWQgfHwgYS5lbmRlZCk7XG4gICAgaWYgKCFhdWRpbykge1xuICAgICAgaWYgKHBvb2wubGVuZ3RoIDwgMykge1xuICAgICAgICBhdWRpbyA9IG5ldyBBdWRpbyhTRlhfUEFUSFNbbmFtZV0pO1xuICAgICAgICBwb29sLnB1c2goYXVkaW8pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYXVkaW8gPSBwb29sWzBdO1xuICAgICAgfVxuICAgIH1cbiAgICBhdWRpby5jdXJyZW50VGltZSA9IDA7XG4gICAgYXVkaW8udm9sdW1lID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgdm9sdW1lKSk7XG4gICAgYXVkaW8ucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgfVxuXG4gIC8qKlxuICAgKiBTdGFydHMgdGhlIHdvb2Rlbi1sYW5lIGJvd2xpbmcgYmFsbCByb2xsaW5nIHJ1bWJsZSB1c2luZyBwZXJzaXN0ZW50IHJvbGxMb3dwYXNzIC0+IHJvbGxPdXRHYWluIG5vZGVzLlxuICAgKi9cbiAgcHVibGljIHN0YXJ0Um9sbFNvdW5kKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy51bmxvY2tlZCB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgdGhpcy5zdG9wUm9sbFNvdW5kKCk7XG4gICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5yb2xsTG93cGFzcyB8fCAhdGhpcy5yb2xsT3V0R2FpbikgcmV0dXJuO1xuICAgIGlmICghdGhpcy5sYW5lUnVtYmxlQnVmKSB7XG4gICAgICB0aGlzLmxhbmVSdW1ibGVCdWYgPSB0aGlzLmNyZWF0ZUxhbmVSdW1ibGVCdWZmZXIodGhpcy5jdHgsIDEuNCk7XG4gICAgfVxuICAgIGlmICh0aGlzLmN0eC5zdGF0ZSAhPT0gJ3J1bm5pbmcnKSB7XG4gICAgICB0aGlzLmN0eC5yZXN1bWUoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gdGhpcy5sYW5lUnVtYmxlQnVmO1xuICAgICAgc291cmNlLmxvb3AgPSB0cnVlO1xuICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS5zZXRWYWx1ZUF0VGltZSgwLjk1LCBub3cpO1xuXG4gICAgICB0aGlzLnJvbGxMb3dwYXNzLmZyZXF1ZW5jeS5jYW5jZWxTY2hlZHVsZWRWYWx1ZXMobm93KTtcbiAgICAgIHRoaXMucm9sbExvd3Bhc3MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDI0MCwgbm93KTtcblxuICAgICAgdGhpcy5yb2xsT3V0R2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcyhub3cpO1xuICAgICAgdGhpcy5yb2xsT3V0R2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBub3cpO1xuICAgICAgdGhpcy5yb2xsT3V0R2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMzgsIG5vdyArIDAuMDgpO1xuXG4gICAgICBzb3VyY2UuY29ubmVjdCh0aGlzLnJvbGxMb3dwYXNzKTtcbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBzb3VyY2Uub25lbmRlZCA9IG51bGw7XG4gICAgICAgIGlmICh0aGlzLnJvbGxTb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIHRoaXMucm9sbFNvdXJjZSA9IG51bGw7XG4gICAgICAgICAgdGhpcy5yb2xsQWN0aXZlID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBzb3VyY2UuZGlzY29ubmVjdCgpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBJZ25vcmVcbiAgICAgICAgfVxuICAgICAgfTtcblxuICAgICAgc291cmNlLnN0YXJ0KG5vdyk7XG4gICAgICB0aGlzLnJvbGxTb3VyY2UgPSBzb3VyY2U7XG4gICAgICB0aGlzLnJvbGxBY3RpdmUgPSB0cnVlO1xuICAgICAgdGhpcy5sYXN0Um9sbFVwZGF0ZU1zID0gMDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHRoaXMucm9sbFNvdXJjZSA9IG51bGw7XG4gICAgICB0aGlzLnJvbGxBY3RpdmUgPSBmYWxzZTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlUm9sbFNvdW5kKHNwZWVkTXBzOiBudW1iZXIsIGluR3V0dGVyOiBib29sZWFuLCBpblBpdCA9IGZhbHNlKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnJvbGxBY3RpdmUgfHwgIXRoaXMucm9sbFNvdXJjZSB8fCAhdGhpcy5yb2xsTG93cGFzcyB8fCAhdGhpcy5yb2xsT3V0R2FpbiB8fCAhdGhpcy5jdHggfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuXG4gICAgaWYgKGluR3V0dGVyIHx8IGluUGl0IHx8IHNwZWVkTXBzIDwgMC4zNSkge1xuICAgICAgdGhpcy5zdG9wUm9sbFNvdW5kKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gVGhyb3R0bGUgQXVkaW9QYXJhbSBzY2hlZHVsaW5nIHRvIH4xOEh6IHRvIGF2b2lkIHBlci1mcmFtZSBhdWRpby10aHJlYWQgbG9jayBjaHVyblxuICAgIGNvbnN0IG5vd01zID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgaWYgKG5vd01zIC0gdGhpcy5sYXN0Um9sbFVwZGF0ZU1zIDwgNTUpIHJldHVybjtcbiAgICB0aGlzLmxhc3RSb2xsVXBkYXRlTXMgPSBub3dNcztcblxuICAgIGNvbnN0IG5vdyA9IHRoaXMuY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IG5vcm0gPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBzcGVlZE1wcyAvIDEwLjUpKTtcbiAgICB0aGlzLnJvbGxPdXRHYWluLmdhaW4uc2V0VGFyZ2V0QXRUaW1lKDAuMSArIG5vcm0gKiAwLjM0LCBub3csIDAuMDUpO1xuICAgIHRoaXMucm9sbExvd3Bhc3MuZnJlcXVlbmN5LnNldFRhcmdldEF0VGltZSgxNjAgKyBub3JtICogMjIwLCBub3csIDAuMDUpO1xuICAgIHRoaXMucm9sbFNvdXJjZS5wbGF5YmFja1JhdGUuc2V0VGFyZ2V0QXRUaW1lKDAuODIgKyBub3JtICogMC4zNCwgbm93LCAwLjA2KTtcbiAgfVxuXG4gIHB1YmxpYyBzdG9wUm9sbFNvdW5kKCk6IHZvaWQge1xuICAgIGNvbnN0IHNyYyA9IHRoaXMucm9sbFNvdXJjZTtcbiAgICB0aGlzLnJvbGxTb3VyY2UgPSBudWxsO1xuICAgIHRoaXMucm9sbEFjdGl2ZSA9IGZhbHNlO1xuICAgIGlmICghc3JjKSByZXR1cm47XG5cbiAgICBzcmMub25lbmRlZCA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmICh0aGlzLmN0eCAmJiB0aGlzLnJvbGxPdXRHYWluKSB7XG4gICAgICAgIGNvbnN0IG5vdyA9IHRoaXMuY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICB0aGlzLnJvbGxPdXRHYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzKG5vdyk7XG4gICAgICAgIHRoaXMucm9sbE91dEdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLCBub3cpO1xuICAgICAgfVxuICAgICAgc3JjLnN0b3AoKTtcbiAgICAgIHNyYy5kaXNjb25uZWN0KCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmVcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheUd1dHRlckRyb3AoKTogdm9pZCB7XG4gICAgdGhpcy5zdG9wUm9sbFNvdW5kKCk7XG4gICAgaWYgKCF0aGlzLnVubG9ja2VkIHx8IHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICB0aGlzLnBsYXlCdWZmZXIodGhpcy5ndXR0ZXJEcm9wQnVmLCB7XG4gICAgICBnYWluOiAwLjY4LFxuICAgICAgcmF0ZTogMC45NCArIE1hdGgucmFuZG9tKCkgKiAwLjEyLFxuICAgICAgcHJpb3JpdHk6IHRydWUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUJhY2tzdG9wVGh1ZChzcGVlZE1wcyA9IDYuNSk6IHZvaWQge1xuICAgIGlmICghdGhpcy51bmxvY2tlZCB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3QgaW50ZW5zaXR5ID0gTWF0aC5tYXgoMC4zNSwgTWF0aC5taW4oMS4wLCBzcGVlZE1wcyAvIDguNSkpO1xuICAgIHRoaXMucGxheUJ1ZmZlcih0aGlzLmJhY2tzdG9wVGh1ZEJ1Ziwge1xuICAgICAgZ2FpbjogMC41MiAqIGludGVuc2l0eSxcbiAgICAgIHJhdGU6IDAuOTIgKyBNYXRoLnJhbmRvbSgpICogMC4xNCxcbiAgICB9KTtcbiAgfVxuXG4gIC8qKlxuICAgKiBDcmlzcCwgZXhoaWxhcmF0aW5nIFwiXHUzMEFCXHUzMEFEXHUzMEZDXHUzMEYzXHVGRjAxXHUzMEFDXHUzMEU5XHUzMEFDXHUzMEU5XHUzMEFDXHUzMEU5XHUzMEZDXHUzMEYzXHVGRjAxXCIgcG9ja2V0IGltcGFjdCAoMSBzaW5nbGUgc3RlcmVvIEJ1ZmZlclNvdXJjZSEpLlxuICAgKi9cbiAgcHVibGljIHBsYXlQaW5JbXBhY3Qoc3BlZWRNcHMgPSA4LjUpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQgfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGludGVuc2l0eSA9IE1hdGgubWF4KDAuNSwgTWF0aC5taW4oMS4wLCBzcGVlZE1wcyAvIDkuMCkpO1xuXG4gICAgdGhpcy5wbGF5QnVmZmVyKHRoaXMucG9ja2V0SW1wYWN0QnVmLCB7XG4gICAgICBnYWluOiAwLjk2ICogaW50ZW5zaXR5LFxuICAgICAgcmF0ZTogMC45NyArIE1hdGgucmFuZG9tKCkgKiAwLjA4LFxuICAgICAgcHJpb3JpdHk6IHRydWUsXG4gICAgfSk7XG4gIH1cblxuICAvKipcbiAgICogQnJpZ2h0IGhhcmQtbWFwbGUgXCJcdTMwQUJcdTMwQURcdTMwRkNcdTMwRjNcdUZGMDFcIiBwaW4tdG8tcGluIGNvbGxpc2lvbiBjcmFjay5cbiAgICovXG4gIHB1YmxpYyBwbGF5UGluQ2xhY2soaW50ZW5zaXR5ID0gMC42NSk6IHZvaWQge1xuICAgIGlmICghdGhpcy51bmxvY2tlZCB8fCB0aGlzLm11dGVkIHx8IHRoaXMucGluQ2xhY2tCdWZzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgY29uc3Qgbm93TXMgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICBpZiAobm93TXMgLSB0aGlzLmxhc3RDbGFja01zIDwgNDIpIHJldHVybjtcbiAgICB0aGlzLmxhc3RDbGFja01zID0gbm93TXM7XG5cbiAgICBjb25zdCB2b2wgPSBNYXRoLm1heCgwLjIsIE1hdGgubWluKDAuOTUsIGludGVuc2l0eSkpO1xuICAgIGNvbnN0IGJ1ZiA9IHRoaXMucGluQ2xhY2tCdWZzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHRoaXMucGluQ2xhY2tCdWZzLmxlbmd0aCldO1xuICAgIHRoaXMucGxheUJ1ZmZlcihidWYsIHtcbiAgICAgIGdhaW46IDAuNTYgKiB2b2wsXG4gICAgICByYXRlOiAwLjkyICsgTWF0aC5yYW5kb20oKSAqIDAuMjQsXG4gICAgfSk7XG4gIH1cblxuICAvKipcbiAgICogQ3Jpc3AgdHVtYmxpbmcgXCJcdTMwQUNcdTMwRTlcdTMwQUNcdTMwRTlcdUZGMDFcdTMwQUJcdTMwRTlcdTMwRjNcdUZGMDFcIiBwaW4gc2NhdHRlciBhY3Jvc3MgdGhlIGhhcmR3b29kIGRlY2suXG4gICAqL1xuICBwdWJsaWMgcGxheVBpbkZhbGwoaW50ZW5zaXR5ID0gMC41NSk6IHZvaWQge1xuICAgIGlmICghdGhpcy51bmxvY2tlZCB8fCB0aGlzLm11dGVkIHx8IHRoaXMucGluU2NhdHRlckJ1ZnMubGVuZ3RoID09PSAwKSByZXR1cm47XG5cbiAgICBjb25zdCBub3dNcyA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICAgIGlmIChub3dNcyAtIHRoaXMubGFzdEZhbGxNcyA8IDY4KSByZXR1cm47XG4gICAgdGhpcy5sYXN0RmFsbE1zID0gbm93TXM7XG5cbiAgICBjb25zdCB2b2wgPSBNYXRoLm1heCgwLjIyLCBNYXRoLm1pbigwLjksIGludGVuc2l0eSkpO1xuICAgIGNvbnN0IGJ1ZiA9IHRoaXMucGluU2NhdHRlckJ1ZnNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogdGhpcy5waW5TY2F0dGVyQnVmcy5sZW5ndGgpXTtcbiAgICB0aGlzLnBsYXlCdWZmZXIoYnVmLCB7XG4gICAgICBnYWluOiAwLjU4ICogdm9sLFxuICAgICAgcmF0ZTogMC45MiArIE1hdGgucmFuZG9tKCkgKiAwLjIsXG4gICAgfSk7XG4gIH1cblxuICAvKipcbiAgICogR3JhbmQgU3RyaWtlIGNyb3dkIGJ1enogKFwiXHUzMEI2XHUzMEVGXHUzMDY0XHUzMDREXCIpICsgcm9hcmluZyBjaGVlciArIGx1eHVyaW91cyBicmFzcy9jaGltZSBmYW5mYXJlIVxuICAgKiBQbGF5cyBqdXN0IDIgcHJlLWJha2VkIHN0ZXJlbyBidWZmZXJzICh6ZXJvIHJ1bnRpbWUgb3NjaWxsYXRvci9jb252b2x2ZXIgb3ZlcmhlYWQpLlxuICAgKi9cbiAgcHVibGljIHBsYXlDZWxlYnJhdGlvbkF1ZGlvKGtpbmQ6ICdzdHJpa2UnIHwgJ3NwYXJlJywgc3RyZWFrID0gMSwgaXNQbGF5ZXIgPSB0cnVlKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnVubG9ja2VkIHx8IHRoaXMubXV0ZWQgfHwgIXRoaXMuY3R4KSByZXR1cm47XG5cbiAgICBjb25zdCBzY2FsZSA9IGlzUGxheWVyID8gMS4wIDogMC43ODtcbiAgICBjb25zdCBpc0JpZ1N0cmVhayA9IGtpbmQgPT09ICdzdHJpa2UnICYmIHN0cmVhayA+PSAyO1xuXG4gICAgaWYgKGtpbmQgPT09ICdzdHJpa2UnKSB7XG4gICAgICBpZiAoIXRoaXMuc3RyaWtlQ3Jvd2RCdWYpIHtcbiAgICAgICAgdGhpcy5zdHJpa2VDcm93ZEJ1ZiA9IHRoaXMuY3JlYXRlU3RyaWtlQ3Jvd2RCdXp6QnVmZmVyKHRoaXMuY3R4LCAyLjMpO1xuICAgICAgfVxuICAgICAgY29uc3QgZmFuZmFyZSA9IGlzQmlnU3RyZWFrXG4gICAgICAgID8gKHRoaXMudHVya2V5RmFuZmFyZUJ1ZiA/PyAodGhpcy50dXJrZXlGYW5mYXJlQnVmID0gdGhpcy5jcmVhdGVTdHJpa2VGYW5mYXJlQnVmZmVyKHRoaXMuY3R4LCB0cnVlKSkpXG4gICAgICAgIDogKHRoaXMuc3RyaWtlRmFuZmFyZUJ1ZiA/PyAodGhpcy5zdHJpa2VGYW5mYXJlQnVmID0gdGhpcy5jcmVhdGVTdHJpa2VGYW5mYXJlQnVmZmVyKHRoaXMuY3R4LCBmYWxzZSkpKTtcbiAgICAgIHRoaXMucGxheUJ1ZmZlcih0aGlzLnN0cmlrZUNyb3dkQnVmLCB7XG4gICAgICAgIGdhaW46IChpc0JpZ1N0cmVhayA/IDAuNzggOiAwLjY4KSAqIHNjYWxlLFxuICAgICAgICByYXRlOiBpc0JpZ1N0cmVhayA/IDEuMDMgOiAxLjAsXG4gICAgICAgIHByaW9yaXR5OiB0cnVlLFxuICAgICAgfSk7XG4gICAgICB0aGlzLnBsYXlCdWZmZXIoZmFuZmFyZSwge1xuICAgICAgICBnYWluOiAoaXNCaWdTdHJlYWsgPyAwLjY0IDogMC41NikgKiBzY2FsZSxcbiAgICAgICAgZGVsYXlTZWM6IDAuMDUsXG4gICAgICAgIHByaW9yaXR5OiB0cnVlLFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICghdGhpcy5zcGFyZUNyb3dkQnVmKSB7XG4gICAgICAgIHRoaXMuc3BhcmVDcm93ZEJ1ZiA9IHRoaXMuY3JlYXRlU3BhcmVDcm93ZEJ1ZmZlcih0aGlzLmN0eCwgMS41KTtcbiAgICAgIH1cbiAgICAgIGlmICghdGhpcy5zcGFyZUZhbmZhcmVCdWYpIHtcbiAgICAgICAgdGhpcy5zcGFyZUZhbmZhcmVCdWYgPSB0aGlzLmNyZWF0ZVNwYXJlRmFuZmFyZUJ1ZmZlcih0aGlzLmN0eCk7XG4gICAgICB9XG4gICAgICB0aGlzLnBsYXlCdWZmZXIodGhpcy5zcGFyZUNyb3dkQnVmLCB7XG4gICAgICAgIGdhaW46IDAuNTIgKiBzY2FsZSxcbiAgICAgICAgcHJpb3JpdHk6IHRydWUsXG4gICAgICB9KTtcbiAgICAgIHRoaXMucGxheUJ1ZmZlcih0aGlzLnNwYXJlRmFuZmFyZUJ1Ziwge1xuICAgICAgICBnYWluOiAwLjQ0ICogc2NhbGUsXG4gICAgICAgIGRlbGF5U2VjOiAwLjA0LFxuICAgICAgICBwcmlvcml0eTogdHJ1ZSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RvcEFjdGl2ZVZvaWNlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmFjdGl2ZVZvaWNlU291cmNlKSB7XG4gICAgICBjb25zdCBzcmMgPSB0aGlzLmFjdGl2ZVZvaWNlU291cmNlO1xuICAgICAgdGhpcy5hY3RpdmVWb2ljZVNvdXJjZSA9IG51bGw7XG4gICAgICBzcmMub25lbmRlZCA9IG51bGw7XG4gICAgICB0cnkge1xuICAgICAgICBzcmMuc3RvcCgpO1xuICAgICAgICBzcmMuZGlzY29ubmVjdCgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIElnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcGxheURlY29kZWRWb2ljZUJ1ZmZlcihidWY6IEF1ZGlvQnVmZmVyLCB2b2x1bWU6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMudm9pY2VHYWluIHx8IHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICBpZiAodGhpcy5jdHguc3RhdGUgIT09ICdydW5uaW5nJykge1xuICAgICAgdGhpcy5jdHgucmVzdW1lKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnN0b3BBY3RpdmVWb2ljZSgpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBzcmMgPSB0aGlzLmN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIHNyYy5idWZmZXIgPSBidWY7XG4gICAgICB0aGlzLnZvaWNlR2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHZvbHVtZSkpLCB0aGlzLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICBzcmMuY29ubmVjdCh0aGlzLnZvaWNlR2Fpbik7XG4gICAgICB0aGlzLmFjdGl2ZVZvaWNlU291cmNlID0gc3JjO1xuICAgICAgc3JjLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIHNyYy5vbmVuZGVkID0gbnVsbDtcbiAgICAgICAgaWYgKHRoaXMuYWN0aXZlVm9pY2VTb3VyY2UgPT09IHNyYykge1xuICAgICAgICAgIHRoaXMuYWN0aXZlVm9pY2VTb3VyY2UgPSBudWxsO1xuICAgICAgICB9XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgc3JjLmRpc2Nvbm5lY3QoKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gSWdub3JlXG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzcmMuc3RhcnQoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIE5vbi1jcml0aWNhbFxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcGxheVZvaWNlRmFsbGJhY2tFbGVtZW50KHBhdGg6IHN0cmluZywgdm9sdW1lOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudm9pY2VQbGF5ZXIpIHtcbiAgICAgIHRoaXMudm9pY2VQbGF5ZXIgPSBuZXcgQXVkaW8oKTtcbiAgICAgIHRoaXMudm9pY2VQbGF5ZXIucHJlbG9hZCA9ICdub25lJztcbiAgICB9XG4gICAgdGhpcy52b2ljZVBsYXllci5wYXVzZSgpO1xuICAgIGlmICghdGhpcy52b2ljZVBsYXllci5zcmMuZW5kc1dpdGgocGF0aCkpIHtcbiAgICAgIHRoaXMudm9pY2VQbGF5ZXIuc3JjID0gcGF0aDtcbiAgICB9XG4gICAgdGhpcy52b2ljZVBsYXllci5jdXJyZW50VGltZSA9IDA7XG4gICAgdGhpcy52b2ljZVBsYXllci52b2x1bWUgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCB2b2x1bWUpKTtcbiAgICB0aGlzLnZvaWNlUGxheWVyLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVZvaWNlKG5hbWU6IFZvaWNlTmFtZSwgdm9sdW1lID0gMC44OCk6IHZvaWQge1xuICAgIGlmICghdGhpcy51bmxvY2tlZCB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3QgcGF0aCA9IFZPSUNFX1BBVEhTW25hbWVdO1xuICAgIGlmICghcGF0aCkgcmV0dXJuO1xuXG4gICAgLy8gUHJlZmVyIFdlYkF1ZGlvIGNhY2hlZCBBdWRpb0J1ZmZlciAoYm91bmRlZCB0byAxMCBjbGlwcykgdG8gYXZvaWQgSFRNTEF1ZGlvRWxlbWVudCBzcmMgdGVhcmRvd24gc3RhbGxzXG4gICAgaWYgKHRoaXMuY3R4ICYmIHRoaXMudm9pY2VHYWluKSB7XG4gICAgICBjb25zdCBjYWNoZWQgPSB0aGlzLnZvaWNlQnVmQ2FjaGUuZ2V0KG5hbWUpO1xuICAgICAgaWYgKGNhY2hlZCkge1xuICAgICAgICB0aGlzLnBsYXlEZWNvZGVkVm9pY2VCdWZmZXIoY2FjaGVkLCB2b2x1bWUpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoIXRoaXMudm9pY2VGZXRjaEluRmxpZ2h0LmhhcyhuYW1lKSkge1xuICAgICAgICB0aGlzLnZvaWNlRmV0Y2hJbkZsaWdodC5hZGQobmFtZSk7XG4gICAgICAgIGZldGNoKHBhdGgpXG4gICAgICAgICAgLnRoZW4oKHJlcykgPT4gKHJlcy5vayA/IHJlcy5hcnJheUJ1ZmZlcigpIDogbnVsbCkpXG4gICAgICAgICAgLnRoZW4oKGFycikgPT4gKGFyciAmJiB0aGlzLmN0eCA/IHRoaXMuY3R4LmRlY29kZUF1ZGlvRGF0YShhcnIpIDogbnVsbCkpXG4gICAgICAgICAgLnRoZW4oKGRlY29kZWQpID0+IHtcbiAgICAgICAgICAgIGlmICghZGVjb2RlZCkgcmV0dXJuO1xuICAgICAgICAgICAgLy8gRXZpY3Qgb2xkZXN0IGVudHJ5IHdoZW4gY2FjaGUgZXhjZWVkcyAxMCBjbGlwc1xuICAgICAgICAgICAgaWYgKHRoaXMudm9pY2VCdWZDYWNoZS5zaXplID49IDEwKSB7XG4gICAgICAgICAgICAgIGNvbnN0IG9sZGVzdCA9IHRoaXMudm9pY2VCdWZDYWNoZS5rZXlzKCkubmV4dCgpLnZhbHVlO1xuICAgICAgICAgICAgICBpZiAob2xkZXN0KSB0aGlzLnZvaWNlQnVmQ2FjaGUuZGVsZXRlKG9sZGVzdCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLnZvaWNlQnVmQ2FjaGUuc2V0KG5hbWUsIGRlY29kZWQpO1xuICAgICAgICAgICAgaWYgKCF0aGlzLm11dGVkKSB7XG4gICAgICAgICAgICAgIHRoaXMucGxheURlY29kZWRWb2ljZUJ1ZmZlcihkZWNvZGVkLCB2b2x1bWUpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pXG4gICAgICAgICAgLmNhdGNoKCgpID0+IHtcbiAgICAgICAgICAgIGlmICghdGhpcy5tdXRlZCkge1xuICAgICAgICAgICAgICB0aGlzLnBsYXlWb2ljZUZhbGxiYWNrRWxlbWVudChwYXRoLCB2b2x1bWUpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pXG4gICAgICAgICAgLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy52b2ljZUZldGNoSW5GbGlnaHQuZGVsZXRlKG5hbWUpO1xuICAgICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMucGxheVZvaWNlRmFsbGJhY2tFbGVtZW50KHBhdGgsIHZvbHVtZSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUNoYXJhY3RlclZvaWNlKGJvd2xlcklkOiBCb3dsZXJJZCwga2luZDogQ2hhcmFjdGVyVm9pY2VLaW5kLCB2b2x1bWUgPSAwLjg4KTogdm9pZCB7XG4gICAgY29uc3Qga2V5ID0gYHZvXyR7Ym93bGVySWR9XyR7a2luZH1gIGFzIFZvaWNlTmFtZTtcbiAgICB0aGlzLnBsYXlWb2ljZShrZXksIHZvbHVtZSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IEZyYW1lVmlldyB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgdHlwZSBSb2xsT3V0Y29tZSA9ICdzdHJpa2UnIHwgJ3NwYXJlJyB8ICdndXR0ZXInIHwgJ21pc3MnIHwgJ29wZW4nO1xuXG5leHBvcnQgaW50ZXJmYWNlIFJvbGxSZWNvcmRSZXN1bHQge1xuICBvdXRjb21lOiBSb2xsT3V0Y29tZTtcbiAgZnJhbWVDb21wbGV0ZTogYm9vbGVhbjtcbiAgZ2FtZUNvbXBsZXRlOiBib29sZWFuO1xuICBuZWVkc0Z1bGxQaW5SZXNldDogYm9vbGVhbjtcbiAgcGluc0tub2NrZWQ6IG51bWJlcjtcbiAgc3RyaWtlU3RyZWFrOiBudW1iZXI7XG59XG5cbi8qKlxuICogUHVyZSBvZmZpY2lhbCAxMC1mcmFtZSBib3dsaW5nIHJ1bGVzIGVuZ2luZSAoVVNCQyBzdGFuZGFyZCkuXG4gKiAtIEZyYW1lcyAxLTk6IHVwIHRvIDIgcm9sbHM7IFN0cmlrZSAoMTAgb24gMXN0IHJvbGwpIGVuZHMgZnJhbWUsIFNwYXJlICh0b3RhbCAxMCBvbiAybmQgcm9sbCkgc2NvcmVzIDEwICsgbmV4dCAxIHJvbGwuXG4gKiAtIEZyYW1lIDEwOiB1cCB0byAzIHJvbGxzOyBTdHJpa2Ugb24gcm9sbCAxIG9yIFNwYXJlIG9uIHJvbGxzIDErMiBlYXJucyBib251cyByb2xsKHMpLlxuICogLSBDdW11bGF0aXZlIGZyYW1lIHNjb3JlIGRpc3BsYXlzIG9ubHkgd2hlbiBwZW5kaW5nIGJvbnVzIHJvbGxzIGhhdmUgYmVlbiBib3dsZWQuXG4gKi9cbmV4cG9ydCBjbGFzcyBCb3dsaW5nU2NvcmVjYXJkIHtcbiAgcHJpdmF0ZSByb2xsczogbnVtYmVyW10gPSBbXTtcbiAgcHJpdmF0ZSByb2xsR3V0dGVyRmxhZ3M6IGJvb2xlYW5bXSA9IFtdO1xuICBwcml2YXRlIGZyYW1lUm9sbFN0YXJ0czogbnVtYmVyW10gPSBbMF07XG4gIHByaXZhdGUgY3VycmVudEZyYW1lSW5kZXggPSAwOyAvLyAwLi45XG4gIHByaXZhdGUgY3VycmVudEZyYW1lUm9sbHM6IG51bWJlcltdID0gW107XG4gIHB1YmxpYyBzdHJpa2VzQ291bnQgPSAwO1xuICBwdWJsaWMgc3BhcmVzQ291bnQgPSAwO1xuICBwdWJsaWMgY29uc2VjdXRpdmVTdHJpa2VzID0gMDtcblxuICBwdWJsaWMgcmVzZXQoKTogdm9pZCB7XG4gICAgdGhpcy5yb2xscyA9IFtdO1xuICAgIHRoaXMucm9sbEd1dHRlckZsYWdzID0gW107XG4gICAgdGhpcy5mcmFtZVJvbGxTdGFydHMgPSBbMF07XG4gICAgdGhpcy5jdXJyZW50RnJhbWVJbmRleCA9IDA7XG4gICAgdGhpcy5jdXJyZW50RnJhbWVSb2xscyA9IFtdO1xuICAgIHRoaXMuc3RyaWtlc0NvdW50ID0gMDtcbiAgICB0aGlzLnNwYXJlc0NvdW50ID0gMDtcbiAgICB0aGlzLmNvbnNlY3V0aXZlU3RyaWtlcyA9IDA7XG4gIH1cblxuICBwdWJsaWMgZ2V0RnJhbWVJbmRleCgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLmN1cnJlbnRGcmFtZUluZGV4O1xuICB9XG5cbiAgcHVibGljIGdldFJvbGxJbmRleEluRnJhbWUoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5jdXJyZW50RnJhbWVSb2xscy5sZW5ndGg7XG4gIH1cblxuICBwdWJsaWMgaXNHYW1lQ29tcGxldGUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuY3VycmVudEZyYW1lSW5kZXggPj0gMTA7XG4gIH1cblxuICBwdWJsaWMgZ2V0UmVtYWluaW5nUGlucygpOiBudW1iZXIge1xuICAgIGlmICh0aGlzLmlzR2FtZUNvbXBsZXRlKCkpIHJldHVybiAxMDtcbiAgICBpZiAodGhpcy5jdXJyZW50RnJhbWVJbmRleCA8IDkpIHtcbiAgICAgIGlmICh0aGlzLmN1cnJlbnRGcmFtZVJvbGxzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIDEwO1xuICAgICAgcmV0dXJuIE1hdGgubWF4KDAsIDEwIC0gdGhpcy5jdXJyZW50RnJhbWVSb2xsc1swXSk7XG4gICAgfVxuICAgIC8vIDEwdGggZnJhbWVcbiAgICBjb25zdCByID0gdGhpcy5jdXJyZW50RnJhbWVSb2xscztcbiAgICBpZiAoci5sZW5ndGggPT09IDApIHJldHVybiAxMDtcbiAgICBpZiAoci5sZW5ndGggPT09IDEpIHtcbiAgICAgIHJldHVybiByWzBdID09PSAxMCA/IDEwIDogTWF0aC5tYXgoMCwgMTAgLSByWzBdKTtcbiAgICB9XG4gICAgaWYgKHIubGVuZ3RoID09PSAyKSB7XG4gICAgICBpZiAoclswXSA9PT0gMTApIHtcbiAgICAgICAgcmV0dXJuIHJbMV0gPT09IDEwID8gMTAgOiBNYXRoLm1heCgwLCAxMCAtIHJbMV0pO1xuICAgICAgfVxuICAgICAgaWYgKHJbMF0gKyByWzFdID09PSAxMCkge1xuICAgICAgICByZXR1cm4gMTA7XG4gICAgICB9XG4gICAgICByZXR1cm4gMDtcbiAgICB9XG4gICAgcmV0dXJuIDA7XG4gIH1cblxuICBwdWJsaWMgcmVjb3JkUm9sbChyYXdQaW5zS25vY2tlZDogbnVtYmVyLCBpc0d1dHRlciA9IGZhbHNlKTogUm9sbFJlY29yZFJlc3VsdCB7XG4gICAgaWYgKHRoaXMuaXNHYW1lQ29tcGxldGUoKSkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgb3V0Y29tZTogJ29wZW4nLFxuICAgICAgICBmcmFtZUNvbXBsZXRlOiB0cnVlLFxuICAgICAgICBnYW1lQ29tcGxldGU6IHRydWUsXG4gICAgICAgIG5lZWRzRnVsbFBpblJlc2V0OiB0cnVlLFxuICAgICAgICBwaW5zS25vY2tlZDogMCxcbiAgICAgICAgc3RyaWtlU3RyZWFrOiB0aGlzLmNvbnNlY3V0aXZlU3RyaWtlcyxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgY29uc3QgbWF4UG9zc2libGUgPSB0aGlzLmdldFJlbWFpbmluZ1BpbnMoKTtcbiAgICBjb25zdCBwaW5zID0gTWF0aC5tYXgoMCwgTWF0aC5taW4obWF4UG9zc2libGUsIE1hdGgucm91bmQocmF3UGluc0tub2NrZWQpKSk7XG4gICAgY29uc3QgZWZmZWN0aXZlR3V0dGVyID0gcGlucyA9PT0gMCAmJiBpc0d1dHRlcjtcbiAgICBjb25zdCB6ZXJvT3V0Y29tZTogUm9sbE91dGNvbWUgPSBlZmZlY3RpdmVHdXR0ZXIgPyAnZ3V0dGVyJyA6ICdtaXNzJztcblxuICAgIHRoaXMucm9sbHMucHVzaChwaW5zKTtcbiAgICB0aGlzLnJvbGxHdXR0ZXJGbGFncy5wdXNoKGVmZmVjdGl2ZUd1dHRlcik7XG4gICAgdGhpcy5jdXJyZW50RnJhbWVSb2xscy5wdXNoKHBpbnMpO1xuXG4gICAgbGV0IG91dGNvbWU6IFJvbGxPdXRjb21lID0gJ29wZW4nO1xuICAgIGxldCBmcmFtZUNvbXBsZXRlID0gZmFsc2U7XG4gICAgbGV0IG5lZWRzRnVsbFBpblJlc2V0ID0gZmFsc2U7XG5cbiAgICBpZiAodGhpcy5jdXJyZW50RnJhbWVJbmRleCA8IDkpIHtcbiAgICAgIC8vIEZyYW1lcyAxLi45XG4gICAgICBpZiAodGhpcy5jdXJyZW50RnJhbWVSb2xscy5sZW5ndGggPT09IDEpIHtcbiAgICAgICAgaWYgKHBpbnMgPT09IDEwKSB7XG4gICAgICAgICAgb3V0Y29tZSA9ICdzdHJpa2UnO1xuICAgICAgICAgIHRoaXMuc3RyaWtlc0NvdW50Kys7XG4gICAgICAgICAgZnJhbWVDb21wbGV0ZSA9IHRydWU7XG4gICAgICAgICAgbmVlZHNGdWxsUGluUmVzZXQgPSB0cnVlO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIG91dGNvbWUgPSBwaW5zID09PSAwID8gemVyb091dGNvbWUgOiAnb3Blbic7XG4gICAgICAgICAgZnJhbWVDb21wbGV0ZSA9IGZhbHNlO1xuICAgICAgICAgIG5lZWRzRnVsbFBpblJlc2V0ID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IHRvdGFsID0gdGhpcy5jdXJyZW50RnJhbWVSb2xsc1swXSArIHBpbnM7XG4gICAgICAgIGlmICh0b3RhbCA9PT0gMTApIHtcbiAgICAgICAgICBvdXRjb21lID0gJ3NwYXJlJztcbiAgICAgICAgICB0aGlzLnNwYXJlc0NvdW50Kys7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgb3V0Y29tZSA9IHBpbnMgPT09IDAgPyB6ZXJvT3V0Y29tZSA6ICdvcGVuJztcbiAgICAgICAgfVxuICAgICAgICBmcmFtZUNvbXBsZXRlID0gdHJ1ZTtcbiAgICAgICAgbmVlZHNGdWxsUGluUmVzZXQgPSB0cnVlO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyAxMHRoIEZyYW1lXG4gICAgICBjb25zdCByID0gdGhpcy5jdXJyZW50RnJhbWVSb2xscztcbiAgICAgIGlmIChyLmxlbmd0aCA9PT0gMSkge1xuICAgICAgICBpZiAocGlucyA9PT0gMTApIHtcbiAgICAgICAgICBvdXRjb21lID0gJ3N0cmlrZSc7XG4gICAgICAgICAgdGhpcy5zdHJpa2VzQ291bnQrKztcbiAgICAgICAgICBuZWVkc0Z1bGxQaW5SZXNldCA9IHRydWU7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgb3V0Y29tZSA9IHBpbnMgPT09IDAgPyB6ZXJvT3V0Y29tZSA6ICdvcGVuJztcbiAgICAgICAgICBuZWVkc0Z1bGxQaW5SZXNldCA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGZyYW1lQ29tcGxldGUgPSBmYWxzZTtcbiAgICAgIH0gZWxzZSBpZiAoci5sZW5ndGggPT09IDIpIHtcbiAgICAgICAgaWYgKHJbMF0gPT09IDEwKSB7XG4gICAgICAgICAgaWYgKHBpbnMgPT09IDEwKSB7XG4gICAgICAgICAgICBvdXRjb21lID0gJ3N0cmlrZSc7XG4gICAgICAgICAgICB0aGlzLnN0cmlrZXNDb3VudCsrO1xuICAgICAgICAgICAgbmVlZHNGdWxsUGluUmVzZXQgPSB0cnVlO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBvdXRjb21lID0gcGlucyA9PT0gMCA/IHplcm9PdXRjb21lIDogJ29wZW4nO1xuICAgICAgICAgICAgbmVlZHNGdWxsUGluUmVzZXQgPSBmYWxzZTtcbiAgICAgICAgICB9XG4gICAgICAgICAgZnJhbWVDb21wbGV0ZSA9IGZhbHNlO1xuICAgICAgICB9IGVsc2UgaWYgKHJbMF0gKyByWzFdID09PSAxMCkge1xuICAgICAgICAgIG91dGNvbWUgPSAnc3BhcmUnO1xuICAgICAgICAgIHRoaXMuc3BhcmVzQ291bnQrKztcbiAgICAgICAgICBuZWVkc0Z1bGxQaW5SZXNldCA9IHRydWU7XG4gICAgICAgICAgZnJhbWVDb21wbGV0ZSA9IGZhbHNlO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIG91dGNvbWUgPSBwaW5zID09PSAwID8gemVyb091dGNvbWUgOiAnb3Blbic7XG4gICAgICAgICAgZnJhbWVDb21wbGV0ZSA9IHRydWU7XG4gICAgICAgICAgbmVlZHNGdWxsUGluUmVzZXQgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyAzcmQgcm9sbCBpbiAxMHRoIGZyYW1lXG4gICAgICAgIGlmIChwaW5zID09PSAxMCAmJiAoclsxXSA9PT0gMTAgfHwgclswXSArIHJbMV0gPT09IDEwKSkge1xuICAgICAgICAgIG91dGNvbWUgPSAnc3RyaWtlJztcbiAgICAgICAgICB0aGlzLnN0cmlrZXNDb3VudCsrO1xuICAgICAgICB9IGVsc2UgaWYgKHJbMF0gPT09IDEwICYmIHJbMV0gPCAxMCAmJiByWzFdICsgcGlucyA9PT0gMTApIHtcbiAgICAgICAgICBvdXRjb21lID0gJ3NwYXJlJztcbiAgICAgICAgICB0aGlzLnNwYXJlc0NvdW50Kys7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgb3V0Y29tZSA9IHBpbnMgPT09IDAgPyB6ZXJvT3V0Y29tZSA6ICdvcGVuJztcbiAgICAgICAgfVxuICAgICAgICBmcmFtZUNvbXBsZXRlID0gdHJ1ZTtcbiAgICAgICAgbmVlZHNGdWxsUGluUmVzZXQgPSB0cnVlO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChvdXRjb21lID09PSAnc3RyaWtlJykge1xuICAgICAgdGhpcy5jb25zZWN1dGl2ZVN0cmlrZXMrKztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5jb25zZWN1dGl2ZVN0cmlrZXMgPSAwO1xuICAgIH1cblxuICAgIGlmIChmcmFtZUNvbXBsZXRlKSB7XG4gICAgICB0aGlzLmN1cnJlbnRGcmFtZUluZGV4Kys7XG4gICAgICB0aGlzLmN1cnJlbnRGcmFtZVJvbGxzID0gW107XG4gICAgICBpZiAodGhpcy5jdXJyZW50RnJhbWVJbmRleCA8IDEwKSB7XG4gICAgICAgIHRoaXMuZnJhbWVSb2xsU3RhcnRzLnB1c2godGhpcy5yb2xscy5sZW5ndGgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICBvdXRjb21lLFxuICAgICAgZnJhbWVDb21wbGV0ZSxcbiAgICAgIGdhbWVDb21wbGV0ZTogdGhpcy5pc0dhbWVDb21wbGV0ZSgpLFxuICAgICAgbmVlZHNGdWxsUGluUmVzZXQsXG4gICAgICBwaW5zS25vY2tlZDogcGlucyxcbiAgICAgIHN0cmlrZVN0cmVhazogdGhpcy5jb25zZWN1dGl2ZVN0cmlrZXMsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRGcmFtZXNWaWV3KCk6IEZyYW1lVmlld1tdIHtcbiAgICBjb25zdCB2aWV3czogRnJhbWVWaWV3W10gPSBbXTtcbiAgICBsZXQgcnVubmluZ1RvdGFsID0gMDtcbiAgICBjb25zdCB6ZXJvU3ltYm9sID0gKHJvbGxHbG9iYWxJZHg6IG51bWJlcik6IHN0cmluZyA9PlxuICAgICAgdGhpcy5yb2xsR3V0dGVyRmxhZ3Nbcm9sbEdsb2JhbElkeF0gPyAnRycgOiAnLSc7XG5cbiAgICBmb3IgKGxldCBmID0gMDsgZiA8IDEwOyBmKyspIHtcbiAgICAgIGNvbnN0IHN0YXJ0SWR4ID0gdGhpcy5mcmFtZVJvbGxTdGFydHNbZl07XG4gICAgICBpZiAoc3RhcnRJZHggPT09IHVuZGVmaW5lZCB8fCBzdGFydElkeCA+PSB0aGlzLnJvbGxzLmxlbmd0aCkge1xuICAgICAgICB2aWV3cy5wdXNoKHtcbiAgICAgICAgICBmcmFtZUluZGV4OiBmLFxuICAgICAgICAgIHJvbGxzOiBbXSxcbiAgICAgICAgICBzeW1ib2xzOiBmID09PSA5ID8gWycnLCAnJywgJyddIDogWycnLCAnJ10sXG4gICAgICAgICAgY3VtdWxhdGl2ZVNjb3JlOiBudWxsLFxuICAgICAgICAgIGlzQ29tcGxldGU6IGZhbHNlLFxuICAgICAgICB9KTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGVuZElkeCA9XG4gICAgICAgIGYgPCA5ICYmIHRoaXMuZnJhbWVSb2xsU3RhcnRzW2YgKyAxXSAhPT0gdW5kZWZpbmVkXG4gICAgICAgICAgPyB0aGlzLmZyYW1lUm9sbFN0YXJ0c1tmICsgMV1cbiAgICAgICAgICA6IHRoaXMucm9sbHMubGVuZ3RoO1xuICAgICAgY29uc3QgZlJvbGxzID0gdGhpcy5yb2xscy5zbGljZShzdGFydElkeCwgZW5kSWR4KTtcblxuICAgICAgaWYgKGYgPCA5KSB7XG4gICAgICAgIGNvbnN0IHIwID0gZlJvbGxzWzBdO1xuICAgICAgICBjb25zdCByMSA9IGZSb2xsc1sxXTtcbiAgICAgICAgY29uc3QgaXNTdHJpa2UgPSByMCA9PT0gMTA7XG4gICAgICAgIGNvbnN0IGlzU3BhcmUgPSAhaXNTdHJpa2UgJiYgcjEgIT09IHVuZGVmaW5lZCAmJiByMCArIHIxID09PSAxMDtcbiAgICAgICAgY29uc3QgaXNDb21wbGV0ZSA9IGlzU3RyaWtlIHx8IHIxICE9PSB1bmRlZmluZWQ7XG5cbiAgICAgICAgY29uc3Qgc3ltYm9scyA9IFsnJywgJyddO1xuICAgICAgICBpZiAoaXNTdHJpa2UpIHtcbiAgICAgICAgICBzeW1ib2xzWzBdID0gJyc7XG4gICAgICAgICAgc3ltYm9sc1sxXSA9ICdYJztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzeW1ib2xzWzBdID0gcjAgPT09IDAgPyB6ZXJvU3ltYm9sKHN0YXJ0SWR4KSA6IFN0cmluZyhyMCk7XG4gICAgICAgICAgaWYgKHIxICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIHN5bWJvbHNbMV0gPSBpc1NwYXJlID8gJy8nIDogcjEgPT09IDAgPyB6ZXJvU3ltYm9sKHN0YXJ0SWR4ICsgMSkgOiBTdHJpbmcocjEpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGxldCBjdW06IG51bWJlciB8IG51bGwgPSBudWxsO1xuICAgICAgICBpZiAoaXNTdHJpa2UpIHtcbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICB0aGlzLnJvbGxzW3N0YXJ0SWR4ICsgMV0gIT09IHVuZGVmaW5lZCAmJlxuICAgICAgICAgICAgdGhpcy5yb2xsc1tzdGFydElkeCArIDJdICE9PSB1bmRlZmluZWRcbiAgICAgICAgICApIHtcbiAgICAgICAgICAgIHJ1bm5pbmdUb3RhbCArPSAxMCArIHRoaXMucm9sbHNbc3RhcnRJZHggKyAxXSArIHRoaXMucm9sbHNbc3RhcnRJZHggKyAyXTtcbiAgICAgICAgICAgIGN1bSA9IHJ1bm5pbmdUb3RhbDtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoaXNTcGFyZSkge1xuICAgICAgICAgIGlmICh0aGlzLnJvbGxzW3N0YXJ0SWR4ICsgMl0gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgcnVubmluZ1RvdGFsICs9IDEwICsgdGhpcy5yb2xsc1tzdGFydElkeCArIDJdO1xuICAgICAgICAgICAgY3VtID0gcnVubmluZ1RvdGFsO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChpc0NvbXBsZXRlKSB7XG4gICAgICAgICAgcnVubmluZ1RvdGFsICs9IHIwICsgcjE7XG4gICAgICAgICAgY3VtID0gcnVubmluZ1RvdGFsO1xuICAgICAgICB9XG5cbiAgICAgICAgdmlld3MucHVzaCh7XG4gICAgICAgICAgZnJhbWVJbmRleDogZixcbiAgICAgICAgICByb2xsczogZlJvbGxzLFxuICAgICAgICAgIHN5bWJvbHMsXG4gICAgICAgICAgY3VtdWxhdGl2ZVNjb3JlOiBjdW0sXG4gICAgICAgICAgaXNDb21wbGV0ZSxcbiAgICAgICAgfSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyAxMHRoIEZyYW1lXG4gICAgICAgIGNvbnN0IHIwID0gZlJvbGxzWzBdO1xuICAgICAgICBjb25zdCByMSA9IGZSb2xsc1sxXTtcbiAgICAgICAgY29uc3QgcjIgPSBmUm9sbHNbMl07XG4gICAgICAgIGNvbnN0IHN5bWJvbHMgPSBbJycsICcnLCAnJ107XG5cbiAgICAgICAgaWYgKHIwICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICBzeW1ib2xzWzBdID0gcjAgPT09IDEwID8gJ1gnIDogcjAgPT09IDAgPyB6ZXJvU3ltYm9sKHN0YXJ0SWR4KSA6IFN0cmluZyhyMCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHIxICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICBpZiAocjAgPT09IDEwKSB7XG4gICAgICAgICAgICBzeW1ib2xzWzFdID0gcjEgPT09IDEwID8gJ1gnIDogcjEgPT09IDAgPyB6ZXJvU3ltYm9sKHN0YXJ0SWR4ICsgMSkgOiBTdHJpbmcocjEpO1xuICAgICAgICAgIH0gZWxzZSBpZiAocjAgKyByMSA9PT0gMTApIHtcbiAgICAgICAgICAgIHN5bWJvbHNbMV0gPSAnLyc7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHN5bWJvbHNbMV0gPSByMSA9PT0gMCA/IHplcm9TeW1ib2woc3RhcnRJZHggKyAxKSA6IFN0cmluZyhyMSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmIChyMiAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgaWYgKHIwID09PSAxMCAmJiByMSA9PT0gMTApIHtcbiAgICAgICAgICAgIHN5bWJvbHNbMl0gPSByMiA9PT0gMTAgPyAnWCcgOiByMiA9PT0gMCA/IHplcm9TeW1ib2woc3RhcnRJZHggKyAyKSA6IFN0cmluZyhyMik7XG4gICAgICAgICAgfSBlbHNlIGlmIChyMCA9PT0gMTAgJiYgcjEgIT09IHVuZGVmaW5lZCAmJiByMSA8IDEwICYmIHIxICsgcjIgPT09IDEwKSB7XG4gICAgICAgICAgICBzeW1ib2xzWzJdID0gJy8nO1xuICAgICAgICAgIH0gZWxzZSBpZiAocjAgIT09IHVuZGVmaW5lZCAmJiByMSAhPT0gdW5kZWZpbmVkICYmIHIwICsgcjEgPT09IDEwKSB7XG4gICAgICAgICAgICBzeW1ib2xzWzJdID0gcjIgPT09IDEwID8gJ1gnIDogcjIgPT09IDAgPyB6ZXJvU3ltYm9sKHN0YXJ0SWR4ICsgMikgOiBTdHJpbmcocjIpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBzeW1ib2xzWzJdID0gcjIgPT09IDAgPyB6ZXJvU3ltYm9sKHN0YXJ0SWR4ICsgMikgOiBTdHJpbmcocjIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGlzQ29tcGxldGUgPSB0aGlzLmN1cnJlbnRGcmFtZUluZGV4ID49IDEwO1xuICAgICAgICBsZXQgY3VtOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgICAgICAgaWYgKGlzQ29tcGxldGUpIHtcbiAgICAgICAgICBydW5uaW5nVG90YWwgKz0gZlJvbGxzLnJlZHVjZSgoYWNjLCB2KSA9PiBhY2MgKyB2LCAwKTtcbiAgICAgICAgICBjdW0gPSBydW5uaW5nVG90YWw7XG4gICAgICAgIH1cblxuICAgICAgICB2aWV3cy5wdXNoKHtcbiAgICAgICAgICBmcmFtZUluZGV4OiA5LFxuICAgICAgICAgIHJvbGxzOiBmUm9sbHMsXG4gICAgICAgICAgc3ltYm9scyxcbiAgICAgICAgICBjdW11bGF0aXZlU2NvcmU6IGN1bSxcbiAgICAgICAgICBpc0NvbXBsZXRlLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gdmlld3M7XG4gIH1cblxuICBwdWJsaWMgZ2V0VG90YWxTY29yZSgpOiBudW1iZXIge1xuICAgIGNvbnN0IHZpZXdzID0gdGhpcy5nZXRGcmFtZXNWaWV3KCk7XG4gICAgbGV0IGJlc3QgPSAwO1xuICAgIGZvciAoY29uc3QgdiBvZiB2aWV3cykge1xuICAgICAgaWYgKHYuY3VtdWxhdGl2ZVNjb3JlICE9PSBudWxsKSB7XG4gICAgICAgIGJlc3QgPSB2LmN1bXVsYXRpdmVTY29yZTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGJlc3Q7XG4gIH1cbn1cbiIsICJleHBvcnQgdHlwZSBDZWxlYnJhdGlvbktpbmQgPSAnc3RyaWtlJyB8ICdzcGFyZSc7XG5cbmludGVyZmFjZSBGeFBhcnRpY2xlIHtcbiAgYWN0aXZlOiBib29sZWFuO1xuICBpc1N0YXI6IGJvb2xlYW47XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBzaXplOiBudW1iZXI7XG4gIGFzcGVjdDogbnVtYmVyO1xuICByb3Q6IG51bWJlcjtcbiAgdlJvdDogbnVtYmVyO1xuICBmbGlwOiBudW1iZXI7XG4gIHZGbGlwOiBudW1iZXI7XG4gIGNvbG9yOiBzdHJpbmc7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xufVxuXG5jb25zdCBNQVhfUEFSVElDTEVTID0gNzY7XG5cbmNvbnN0IFNUUklLRV9QQUxFVFRFID0gWycjZmZkMTY2JywgJyNmZjlmMWMnLCAnI2ZmNGQ2ZCcsICcjZmZmZmZmJywgJyMwMGU1ZmYnLCAnI2ZmZTY5OSddO1xuY29uc3QgVFVSS0VZX1BBTEVUVEUgPSBbJyNmZmQxNjYnLCAnI2ZmNGQ2ZCcsICcjYzc3ZGZmJywgJyMwMGU1ZmYnLCAnI2ZmZmZmZicsICcjZmY5ZjFjJ107XG5jb25zdCBTUEFSRV9QQUxFVFRFID0gWycjMDBlNWZmJywgJyM3MmVmZGQnLCAnIzJlYzRiNicsICcjZmZmZmZmJywgJyNmZmQxNjYnLCAnIzkwZTBlZiddO1xuXG4vKipcbiAqIExpZ2h0d2VpZ2h0LCBHUFUtZnJpZW5kbHkgMkQgY2FudmFzIGZ1bGwtc2NyZWVuIGNlbGVicmF0aW9uIG92ZXJsYXkuXG4gKiBSZW5kZXJzIHJhZGlhbCBmbGFzaCwgc3VuYnVyc3QgcmF5cywgc2hvY2t3YXZlIHJpbmdzLCBjb25mZXR0aSByaWJib25zLCBhbmQgNC1wb2ludCBzcGFya2xlcy5cbiAqIFplcm8gcGVyLWZyYW1lIGNvc3Qgd2hlbiBpZGxlIChvbmx5IGRyYXdzIHdoaWxlIGEgY2VsZWJyYXRpb24gaXMgYWN0aXZlKS5cbiAqL1xuZXhwb3J0IGNsYXNzIENlbGVicmF0aW9uRlgge1xuICBwcml2YXRlIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEO1xuICBwcml2YXRlIHdpZHRoID0gMTI4MDtcbiAgcHJpdmF0ZSBoZWlnaHQgPSA3MjA7XG4gIHByaXZhdGUgcGFydGljbGVzOiBGeFBhcnRpY2xlW10gPSBbXTtcblxuICBwcml2YXRlIGFjdGl2ZSA9IGZhbHNlO1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuICBwcml2YXRlIGR1cmF0aW9uID0gMi42O1xuICBwcml2YXRlIGtpbmQ6IENlbGVicmF0aW9uS2luZCA9ICdzdHJpa2UnO1xuICBwcml2YXRlIHN0cmVhayA9IDE7XG4gIHByaXZhdGUgbGlnaHRNb2RlID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IocHJpdmF0ZSBjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50KSB7XG4gICAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJywgeyBhbHBoYTogdHJ1ZSB9KTtcbiAgICBpZiAoIWN0eCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdDb3VsZCBub3QgYWNxdWlyZSAyRCBjb250ZXh0IGZvciBjZWxlYnJhdGlvbiBmeCBjYW52YXMnKTtcbiAgICB9XG4gICAgdGhpcy5jdHggPSBjdHg7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IE1BWF9QQVJUSUNMRVM7IGkrKykge1xuICAgICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIGFjdGl2ZTogZmFsc2UsXG4gICAgICAgIGlzU3RhcjogZmFsc2UsXG4gICAgICAgIHg6IDAsXG4gICAgICAgIHk6IDAsXG4gICAgICAgIHZ4OiAwLFxuICAgICAgICB2eTogMCxcbiAgICAgICAgc2l6ZTogOCxcbiAgICAgICAgYXNwZWN0OiAwLjUsXG4gICAgICAgIHJvdDogMCxcbiAgICAgICAgdlJvdDogMCxcbiAgICAgICAgZmxpcDogMCxcbiAgICAgICAgdkZsaXA6IDAsXG4gICAgICAgIGNvbG9yOiAnI2ZmZDE2NicsXG4gICAgICAgIGxpZmU6IDAsXG4gICAgICAgIG1heExpZmU6IDEsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmNhbnZhcy5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgIHRoaXMuaGFuZGxlUmVzaXplKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0TGlnaHRNb2RlKGxpZ2h0OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5saWdodE1vZGUgPSBsaWdodDtcbiAgfVxuXG4gIHB1YmxpYyBoYW5kbGVSZXNpemUoKTogdm9pZCB7XG4gICAgY29uc3QgcGFyZW50ID0gdGhpcy5jYW52YXMucGFyZW50RWxlbWVudDtcbiAgICBjb25zdCB2dyA9IE1hdGgubWF4KDEsIHBhcmVudCA/IHBhcmVudC5jbGllbnRXaWR0aCA6IHdpbmRvdy5pbm5lcldpZHRoKTtcbiAgICBjb25zdCB2aCA9IE1hdGgubWF4KDEsIHBhcmVudCA/IHBhcmVudC5jbGllbnRIZWlnaHQgOiB3aW5kb3cuaW5uZXJIZWlnaHQpO1xuICAgIC8vIFJlbmRlciBjZWxlYnJhdGlvbiBGWCBhdCBoYWxmLXJlcyAoY2FwcGVkIGF0IDk2MHg1NDApIHRvIGN1dCBHUFUgY29tcG9zaXRvciB1cGxvYWQgYmFuZHdpZHRoIGJ5IH43NSVcbiAgICBjb25zdCBtYXhXID0gdGhpcy5saWdodE1vZGUgPyA2NDAgOiA5NjA7XG4gICAgY29uc3QgbWF4SCA9IHRoaXMubGlnaHRNb2RlID8gMzYwIDogNTQwO1xuICAgIGNvbnN0IHNjYWxlID0gTWF0aC5taW4oMC42NSwgbWF4VyAvIHZ3LCBtYXhIIC8gdmgpO1xuICAgIGNvbnN0IHcgPSBNYXRoLm1heCgyNDAsIE1hdGgucm91bmQodncgKiBzY2FsZSkpO1xuICAgIGNvbnN0IGggPSBNYXRoLm1heCgxMzUsIE1hdGgucm91bmQodmggKiBzY2FsZSkpO1xuICAgIHRoaXMud2lkdGggPSB3O1xuICAgIHRoaXMuaGVpZ2h0ID0gaDtcbiAgICBpZiAodGhpcy5jYW52YXMud2lkdGggIT09IHcgfHwgdGhpcy5jYW52YXMuaGVpZ2h0ICE9PSBoKSB7XG4gICAgICB0aGlzLmNhbnZhcy53aWR0aCA9IHc7XG4gICAgICB0aGlzLmNhbnZhcy5oZWlnaHQgPSBoO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBpc0FjdGl2ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hY3RpdmU7XG4gIH1cblxuICBwdWJsaWMgY2xlYXIoKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLmVsYXBzZWQgPSAwO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgTUFYX1BBUlRJQ0xFUzsgaSsrKSB7XG4gICAgICB0aGlzLnBhcnRpY2xlc1tpXS5hY3RpdmUgPSBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5jdHguc2V0VHJhbnNmb3JtKDEsIDAsIDAsIDEsIDAsIDApO1xuICAgIHRoaXMuY3R4Lmdsb2JhbEFscGhhID0gMTtcbiAgICB0aGlzLmN0eC5jbGVhclJlY3QoMCwgMCwgdGhpcy53aWR0aCwgdGhpcy5oZWlnaHQpO1xuICAgIHRoaXMuY2FudmFzLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlcihraW5kOiBDZWxlYnJhdGlvbktpbmQsIHN0cmVhayA9IDEsIGR1cmF0aW9uU2VjPzogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5jYW52YXMuc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XG4gICAgdGhpcy5oYW5kbGVSZXNpemUoKTtcbiAgICB0aGlzLmtpbmQgPSBraW5kO1xuICAgIHRoaXMuc3RyZWFrID0gTWF0aC5tYXgoMSwgc3RyZWFrKTtcbiAgICB0aGlzLmVsYXBzZWQgPSAwO1xuICAgIHRoaXMuZHVyYXRpb24gPSBkdXJhdGlvblNlYyA/PyAoa2luZCA9PT0gJ3N0cmlrZScgPyAoc3RyZWFrID49IDIgPyAyLjE1IDogMi4wKSA6IDEuODUpO1xuICAgIHRoaXMuYWN0aXZlID0gdHJ1ZTtcblxuICAgIGNvbnN0IHBhbGV0dGUgPVxuICAgICAga2luZCA9PT0gJ3NwYXJlJ1xuICAgICAgICA/IFNQQVJFX1BBTEVUVEVcbiAgICAgICAgOiBzdHJlYWsgPj0gM1xuICAgICAgICAgID8gVFVSS0VZX1BBTEVUVEVcbiAgICAgICAgICA6IFNUUklLRV9QQUxFVFRFO1xuXG4gICAgY29uc3QgYmFzZUNvdW50ID0ga2luZCA9PT0gJ3N0cmlrZScgPyAoc3RyZWFrID49IDIgPyA3MiA6IDYwKSA6IDQ4O1xuICAgIGNvbnN0IGNvdW50ID0gTWF0aC5taW4oTUFYX1BBUlRJQ0xFUywgdGhpcy5saWdodE1vZGUgPyBNYXRoLnJvdW5kKGJhc2VDb3VudCAqIDAuNTUpIDogYmFzZUNvdW50KTtcblxuICAgIGNvbnN0IGN4ID0gdGhpcy53aWR0aCAqIDAuNTtcbiAgICBjb25zdCBjeSA9IHRoaXMuaGVpZ2h0ICogMC40MjtcbiAgICBjb25zdCBtaW5EaW0gPSBNYXRoLm1pbih0aGlzLndpZHRoLCB0aGlzLmhlaWdodCk7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IE1BWF9QQVJUSUNMRVM7IGkrKykge1xuICAgICAgY29uc3QgcCA9IHRoaXMucGFydGljbGVzW2ldO1xuICAgICAgaWYgKGkgPj0gY291bnQpIHtcbiAgICAgICAgcC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIHAuYWN0aXZlID0gdHJ1ZTtcbiAgICAgIHAubGlmZSA9IDA7XG4gICAgICBwLmNvbG9yID0gcGFsZXR0ZVtpICUgcGFsZXR0ZS5sZW5ndGhdO1xuXG4gICAgICAvLyAzMCUgY2VudGVyIHNwYXJrbGUgYnVyc3QsIDQ1JSBjZW50ZXIgY29uZmV0dGkgZXhwbG9zaW9uLCAyNSUgdG9wIHNob3dlclxuICAgICAgY29uc3QgYnVja2V0ID0gaSAvIGNvdW50O1xuICAgICAgaWYgKGJ1Y2tldCA8IDAuMykge1xuICAgICAgICBwLmlzU3RhciA9IHRydWU7XG4gICAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgICBjb25zdCBzcGVlZCA9IG1pbkRpbSAqICgwLjI4ICsgTWF0aC5yYW5kb20oKSAqIDAuNjIpO1xuICAgICAgICBwLnggPSBjeCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIChtaW5EaW0gKiAwLjA4KTtcbiAgICAgICAgcC55ID0gY3kgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAobWluRGltICogMC4wNik7XG4gICAgICAgIHAudnggPSBNYXRoLmNvcyhhbmdsZSkgKiBzcGVlZDtcbiAgICAgICAgcC52eSA9IE1hdGguc2luKGFuZ2xlKSAqIHNwZWVkIC0gbWluRGltICogMC4wODtcbiAgICAgICAgcC5zaXplID0gbWluRGltICogKDAuMDE0ICsgTWF0aC5yYW5kb20oKSAqIDAuMDIpO1xuICAgICAgICBwLmFzcGVjdCA9IDE7XG4gICAgICAgIHAucm90ID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEk7XG4gICAgICAgIHAudlJvdCA9IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDY7XG4gICAgICAgIHAuZmxpcCA9IDA7XG4gICAgICAgIHAudkZsaXAgPSAwO1xuICAgICAgICBwLm1heExpZmUgPSBNYXRoLm1pbih0aGlzLmR1cmF0aW9uIC0gMC4xNSwgMC43NSArIE1hdGgucmFuZG9tKCkgKiAwLjc1KTtcbiAgICAgIH0gZWxzZSBpZiAoYnVja2V0IDwgMC43NSkge1xuICAgICAgICBwLmlzU3RhciA9IGZhbHNlO1xuICAgICAgICBjb25zdCBhbmdsZSA9IC1NYXRoLlBJICogMC41ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogTWF0aC5QSSAqIDEuNDU7XG4gICAgICAgIGNvbnN0IHNwZWVkID0gbWluRGltICogKDAuMzUgKyBNYXRoLnJhbmRvbSgpICogMC43NSk7XG4gICAgICAgIHAueCA9IGN4ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogKHRoaXMud2lkdGggKiAwLjE2KTtcbiAgICAgICAgcC55ID0gY3kgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAobWluRGltICogMC4wNyk7XG4gICAgICAgIHAudnggPSBNYXRoLmNvcyhhbmdsZSkgKiBzcGVlZDtcbiAgICAgICAgcC52eSA9IE1hdGguc2luKGFuZ2xlKSAqIHNwZWVkIC0gbWluRGltICogMC4xODtcbiAgICAgICAgcC5zaXplID0gbWluRGltICogKDAuMDE3ICsgTWF0aC5yYW5kb20oKSAqIDAuMDE3KTtcbiAgICAgICAgcC5hc3BlY3QgPSAwLjQyICsgTWF0aC5yYW5kb20oKSAqIDAuMzU7XG4gICAgICAgIHAucm90ID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgICBwLnZSb3QgPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA5O1xuICAgICAgICBwLmZsaXAgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgICAgIHAudkZsaXAgPSA2ICsgTWF0aC5yYW5kb20oKSAqIDg7XG4gICAgICAgIHAubWF4TGlmZSA9IE1hdGgubWluKHRoaXMuZHVyYXRpb24sIDEuMTUgKyBNYXRoLnJhbmRvbSgpICogMC44NSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwLmlzU3RhciA9IGZhbHNlO1xuICAgICAgICBwLnggPSBNYXRoLnJhbmRvbSgpICogdGhpcy53aWR0aDtcbiAgICAgICAgcC55ID0gLTggLSBNYXRoLnJhbmRvbSgpICogKG1pbkRpbSAqIDAuMTIpO1xuICAgICAgICBwLnZ4ID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogKG1pbkRpbSAqIDAuMjgpO1xuICAgICAgICBwLnZ5ID0gbWluRGltICogKDAuMTggKyBNYXRoLnJhbmRvbSgpICogMC4yOCk7XG4gICAgICAgIHAuc2l6ZSA9IG1pbkRpbSAqICgwLjAxNSArIE1hdGgucmFuZG9tKCkgKiAwLjAxNSk7XG4gICAgICAgIHAuYXNwZWN0ID0gMC40NSArIE1hdGgucmFuZG9tKCkgKiAwLjM7XG4gICAgICAgIHAucm90ID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgICBwLnZSb3QgPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA3O1xuICAgICAgICBwLmZsaXAgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgICAgIHAudkZsaXAgPSA1ICsgTWF0aC5yYW5kb20oKSAqIDc7XG4gICAgICAgIHAubWF4TGlmZSA9IE1hdGgubWluKHRoaXMuZHVyYXRpb24sIDEuMjUgKyBNYXRoLnJhbmRvbSgpICogMC44KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYWN0aXZlKSByZXR1cm47XG5cbiAgICB0aGlzLmVsYXBzZWQgKz0gZHQ7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY29uc3QgdyA9IHRoaXMud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuaGVpZ2h0O1xuICAgIGN0eC5zZXRUcmFuc2Zvcm0oMSwgMCwgMCwgMSwgMCwgMCk7XG4gICAgY3R4Lmdsb2JhbEFscGhhID0gMTtcbiAgICBjdHguY2xlYXJSZWN0KDAsIDAsIHcsIGgpO1xuXG4gICAgY29uc3QgY3ggPSB3ICogMC41O1xuICAgIGNvbnN0IGN5ID0gaCAqIDAuNDI7XG4gICAgY29uc3QgbWF4UiA9IE1hdGguaHlwb3QodywgaCkgKiAwLjYyO1xuICAgIGNvbnN0IGlzU3RyaWtlID0gdGhpcy5raW5kID09PSAnc3RyaWtlJztcblxuICAgIC8vIDEuIFZpYnJhbnQgcmFkaWFsIGZsYXNoIChxdWljayBwZWFrLCBzbW9vdGggZmFkZSBvdmVyIGZpcnN0IDAuNTVzKVxuICAgIGlmICh0aGlzLmVsYXBzZWQgPCAwLjU1KSB7XG4gICAgICBjb25zdCB0ID0gdGhpcy5lbGFwc2VkIC8gMC41NTtcbiAgICAgIGNvbnN0IGZsYXNoQWxwaGEgPVxuICAgICAgICB0IDwgMC4xNFxuICAgICAgICAgID8gKHQgLyAwLjE0KSAqIChpc1N0cmlrZSA/IDAuNTIgOiAwLjM4KVxuICAgICAgICAgIDogKDEgLSAodCAtIDAuMTQpIC8gMC44NikgKiAoaXNTdHJpa2UgPyAwLjUyIDogMC4zOCk7XG4gICAgICBpZiAoZmxhc2hBbHBoYSA+IDAuMDA1KSB7XG4gICAgICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoY3gsIGN5LCBtYXhSICogMC4wNSwgY3gsIGN5LCBtYXhSKTtcbiAgICAgICAgaWYgKGlzU3RyaWtlKSB7XG4gICAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgYHJnYmEoMjU1LCAyNTAsIDIxMCwgJHsoZmxhc2hBbHBoYSAqIDEuMTUpLnRvRml4ZWQoMyl9KWApO1xuICAgICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuNDIsIGByZ2JhKDI1NSwgMTk2LCA0NiwgJHsoZmxhc2hBbHBoYSAqIDAuNzIpLnRvRml4ZWQoMyl9KWApO1xuICAgICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDI1NSwgNzcsIDEwOSwgMCknKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLCBgcmdiYSgyMjUsIDI1NSwgMjU1LCAkeyhmbGFzaEFscGhhICogMS4xKS50b0ZpeGVkKDMpfSlgKTtcbiAgICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLjQ1LCBgcmdiYSgwLCAyMjksIDI1NSwgJHsoZmxhc2hBbHBoYSAqIDAuNjUpLnRvRml4ZWQoMyl9KWApO1xuICAgICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDQ2LCAxOTYsIDE4MiwgMCknKTtcbiAgICAgICAgfVxuICAgICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIFJvdGF0aW5nIHN1bmJ1cnN0IGVuZXJneSByYXlzIChmaXJzdCAxLjZzKVxuICAgIGlmICh0aGlzLmVsYXBzZWQgPCAxLjY1KSB7XG4gICAgICBjb25zdCByYXlQcm9ncmVzcyA9IHRoaXMuZWxhcHNlZCAvIDEuNjU7XG4gICAgICBjb25zdCBmYWRlSW4gPSBNYXRoLm1pbigxLCB0aGlzLmVsYXBzZWQgLyAwLjEyKTtcbiAgICAgIGNvbnN0IGZhZGVPdXQgPSAxIC0gTWF0aC5tYXgoMCwgKHJheVByb2dyZXNzIC0gMC40NSkgLyAwLjU1KTtcbiAgICAgIGNvbnN0IHJheUFscGhhID0gZmFkZUluICogZmFkZU91dCAqIChpc1N0cmlrZSA/IDAuMjQgOiAwLjE4KTtcbiAgICAgIGlmIChyYXlBbHBoYSA+IDAuMDA1KSB7XG4gICAgICAgIGNvbnN0IHJheUNvdW50ID0gaXNTdHJpa2UgPyAodGhpcy5zdHJlYWsgPj0gMiA/IDE2IDogMTIpIDogMTA7XG4gICAgICAgIGNvbnN0IHJvdE9mZnNldCA9IHRoaXMuZWxhcHNlZCAqIChpc1N0cmlrZSA/IDAuNDggOiAwLjM2KTtcbiAgICAgICAgY29uc3QgY29zUiA9IE1hdGguY29zKHJvdE9mZnNldCk7XG4gICAgICAgIGNvbnN0IHNpblIgPSBNYXRoLnNpbihyb3RPZmZzZXQpO1xuICAgICAgICBjdHguc2V0VHJhbnNmb3JtKGNvc1IsIHNpblIsIC1zaW5SLCBjb3NSLCBjeCwgY3kpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gaXNTdHJpa2VcbiAgICAgICAgICA/IGByZ2JhKDI1NSwgMjE4LCAxMDIsICR7cmF5QWxwaGEudG9GaXhlZCgzKX0pYFxuICAgICAgICAgIDogYHJnYmEoMTE0LCAyMzksIDIyMSwgJHtyYXlBbHBoYS50b0ZpeGVkKDMpfSlgO1xuICAgICAgICBjb25zdCBzdGVwID0gKE1hdGguUEkgKiAyKSAvIHJheUNvdW50O1xuICAgICAgICBjb25zdCBoYWxmU3ByZWFkID0gc3RlcCAqIDAuMjI7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgZm9yIChsZXQgciA9IDA7IHIgPCByYXlDb3VudDsgcisrKSB7XG4gICAgICAgICAgY29uc3QgYSA9IHIgKiBzdGVwO1xuICAgICAgICAgIGN0eC5tb3ZlVG8oMCwgMCk7XG4gICAgICAgICAgY3R4LmxpbmVUbyhNYXRoLmNvcyhhIC0gaGFsZlNwcmVhZCkgKiBtYXhSLCBNYXRoLnNpbihhIC0gaGFsZlNwcmVhZCkgKiBtYXhSKTtcbiAgICAgICAgICBjdHgubGluZVRvKE1hdGguY29zKGEgKyBoYWxmU3ByZWFkKSAqIG1heFIsIE1hdGguc2luKGEgKyBoYWxmU3ByZWFkKSAqIG1heFIpO1xuICAgICAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgICAgfVxuICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgICBjdHguc2V0VHJhbnNmb3JtKDEsIDAsIDAsIDEsIDAsIDApO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIEV4cGFuZGluZyBzaG9ja3dhdmUgcmluZ3MgKDIgc3RhZ2dlcmVkIHJpbmdzKVxuICAgIGNvbnN0IHJpbmdDb3VudCA9IGlzU3RyaWtlID8gMiA6IDE7XG4gICAgZm9yIChsZXQgcklkeCA9IDA7IHJJZHggPCByaW5nQ291bnQ7IHJJZHgrKykge1xuICAgICAgY29uc3QgcnQgPSB0aGlzLmVsYXBzZWQgLSAocklkeCA9PT0gMCA/IDAgOiAwLjE0KTtcbiAgICAgIGlmIChydCA+IDAgJiYgcnQgPCAwLjcyKSB7XG4gICAgICAgIGNvbnN0IHAgPSBydCAvIDAuNzI7XG4gICAgICAgIGNvbnN0IGVhc2UgPSAxIC0gKDEgLSBwKSAqICgxIC0gcCk7XG4gICAgICAgIGNvbnN0IHJhZGl1cyA9IDE0ICsgZWFzZSAqIE1hdGgubWluKHcsIGgpICogKHJJZHggPT09IDAgPyAwLjU4IDogMC40NCk7XG4gICAgICAgIGNvbnN0IGFscGhhID0gKDEgLSBwKSAqIChySWR4ID09PSAwID8gMC43NSA6IDAuNTIpO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5hcmMoY3gsIGN5LCByYWRpdXMsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IE1hdGgubWF4KDEuMiwgKDEgLSBwKSAqIChpc1N0cmlrZSA/IDYgOiA0LjUpKTtcbiAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gaXNTdHJpa2VcbiAgICAgICAgICA/IHJJZHggPT09IDBcbiAgICAgICAgICAgID8gYHJnYmEoMjU1LCAyMjQsIDEwMiwgJHthbHBoYS50b0ZpeGVkKDMpfSlgXG4gICAgICAgICAgICA6IGByZ2JhKDI1NSwgMTA3LCAxMzgsICR7YWxwaGEudG9GaXhlZCgzKX0pYFxuICAgICAgICAgIDogYHJnYmEoMCwgMjI5LCAyNTUsICR7YWxwaGEudG9GaXhlZCgzKX0pYDtcbiAgICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIENvbmZldHRpIHJpYmJvbnMgJiA0LXBvaW50IHNwYXJrbGVzICh6ZXJvIGN0eC5zYXZlL3Jlc3RvcmUgcGVyIHBhcnRpY2xlKVxuICAgIGNvbnN0IGdyYXZpdHkgPSBoICogMC42MjtcbiAgICBjb25zdCBzdGFyRHJhZyA9IE1hdGguZXhwKC0yLjQgKiBkdCk7XG4gICAgY29uc3QgY29uZmV0dGlEcmFnID0gTWF0aC5leHAoLTEuMTUgKiBkdCk7XG4gICAgbGV0IGFsaXZlQ291bnQgPSAwO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgTUFYX1BBUlRJQ0xFUzsgaSsrKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wYXJ0aWNsZXNbaV07XG4gICAgICBpZiAoIXAuYWN0aXZlKSBjb250aW51ZTtcblxuICAgICAgcC5saWZlICs9IGR0O1xuICAgICAgaWYgKHAubGlmZSA+PSBwLm1heExpZmUgfHwgcC55ID4gaCArIDI4KSB7XG4gICAgICAgIHAuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgYWxpdmVDb3VudCsrO1xuXG4gICAgICBjb25zdCBkcmFnID0gcC5pc1N0YXIgPyBzdGFyRHJhZyA6IGNvbmZldHRpRHJhZztcbiAgICAgIHAudnggKj0gZHJhZztcbiAgICAgIHAudnkgPSBwLnZ5ICogZHJhZyArIChwLmlzU3RhciA/IGdyYXZpdHkgKiAwLjI1IDogZ3Jhdml0eSkgKiBkdDtcbiAgICAgIHAueCArPSBwLnZ4ICogZHQ7XG4gICAgICBwLnkgKz0gcC52eSAqIGR0O1xuICAgICAgcC5yb3QgKz0gcC52Um90ICogZHQ7XG4gICAgICBwLmZsaXAgKz0gcC52RmxpcCAqIGR0O1xuXG4gICAgICBjb25zdCBsaWZlTm9ybSA9IHAubGlmZSAvIHAubWF4TGlmZTtcbiAgICAgIGNvbnN0IGFscGhhID0gbGlmZU5vcm0gPiAwLjcyID8gKDEgLSBsaWZlTm9ybSkgLyAwLjI4IDogMTtcblxuICAgICAgY29uc3QgYyA9IE1hdGguY29zKHAucm90KTtcbiAgICAgIGNvbnN0IHMgPSBNYXRoLnNpbihwLnJvdCk7XG4gICAgICBjdHguc2V0VHJhbnNmb3JtKGMsIHMsIC1zLCBjLCBwLngsIHAueSk7XG4gICAgICBjdHguZ2xvYmFsQWxwaGEgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBhbHBoYSkpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IHAuY29sb3I7XG5cbiAgICAgIGlmIChwLmlzU3Rhcikge1xuICAgICAgICBjb25zdCBzeiA9IHAuc2l6ZSAqICgwLjY1ICsgMC4zNSAqIE1hdGguc2luKHAubGlmZSAqIDE2KSk7XG4gICAgICAgIGNvbnN0IGlubmVyID0gc3ogKiAwLjI2O1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5tb3ZlVG8oMCwgLXN6KTtcbiAgICAgICAgY3R4LmxpbmVUbyhpbm5lciwgLWlubmVyKTtcbiAgICAgICAgY3R4LmxpbmVUbyhzeiwgMCk7XG4gICAgICAgIGN0eC5saW5lVG8oaW5uZXIsIGlubmVyKTtcbiAgICAgICAgY3R4LmxpbmVUbygwLCBzeik7XG4gICAgICAgIGN0eC5saW5lVG8oLWlubmVyLCBpbm5lcik7XG4gICAgICAgIGN0eC5saW5lVG8oLXN6LCAwKTtcbiAgICAgICAgY3R4LmxpbmVUbygtaW5uZXIsIC1pbm5lcik7XG4gICAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IHdSZWN0ID0gcC5zaXplO1xuICAgICAgICBjb25zdCBoUmVjdCA9IHAuc2l6ZSAqIHAuYXNwZWN0ICogKDAuMjIgKyAwLjc4ICogTWF0aC5hYnMoTWF0aC5jb3MocC5mbGlwKSkpO1xuICAgICAgICBjdHguZmlsbFJlY3QoLXdSZWN0ICogMC41LCAtaFJlY3QgKiAwLjUsIHdSZWN0LCBoUmVjdCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY3R4LnNldFRyYW5zZm9ybSgxLCAwLCAwLCAxLCAwLCAwKTtcbiAgICBjdHguZ2xvYmFsQWxwaGEgPSAxO1xuXG4gICAgaWYgKHRoaXMuZWxhcHNlZCA+PSB0aGlzLmR1cmF0aW9uICYmIGFsaXZlQ291bnQgPT09IDApIHtcbiAgICAgIHRoaXMuYWN0aXZlID0gZmFsc2U7XG4gICAgICBjdHguY2xlYXJSZWN0KDAsIDAsIHcsIGgpO1xuICAgICAgdGhpcy5jYW52YXMuc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgeyBCQUxMX1JBRElVUywgSEVBRFBJTl9aLCB0eXBlIFBpblBvc2UgfSBmcm9tICcuL3BoeXNpY3MnO1xuaW1wb3J0IHR5cGUgeyBDaGFyYWN0ZXJQcm9maWxlLCBEaWZmaWN1bHR5TGV2ZWwsIEhvb2tNb2RlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ3B1U2hvdFBsYW4ge1xuICBhaW1YOiBudW1iZXI7XG4gIGFuZ2xlUmFkOiBudW1iZXI7XG4gIHBvd2VyOiBudW1iZXI7XG4gIHJlbGVhc2VPZmZzZXQ6IG51bWJlcjtcbiAgaG9va01vZGU6IEhvb2tNb2RlO1xufVxuXG5jb25zdCBCQUxMX1ZPTFVNRSA9ICg0IC8gMykgKiBNYXRoLlBJICogQkFMTF9SQURJVVMgKiBCQUxMX1JBRElVUyAqIEJBTExfUkFESVVTO1xuY29uc3QgR1JBVklUWSA9IDkuODE7XG4vLyBFbXBpcmljYWxseSBjYWxpYnJhdGVkIGFnYWluc3QgUmFwaWVyIDNEIHNwaGVyZS1wbGFuZSByb2xsaW5nIGZyaWN0aW9uIChtYXggZXJyb3IgPCAyLjljbSBhY3Jvc3MgYWxsIDQgYm93bGVycylcbmNvbnN0IExBVEVSQUxfUk9MTF9GQUNUT1IgPSAwLjk0O1xuY29uc3QgU1BJTl9EUklGVF9DT0VGRiA9IDAuMDA1O1xuY29uc3QgQkFDS0VORF9JTVBVTFNFX1NDQUxFID0gMi45O1xuXG5mdW5jdGlvbiBjbGFtcCh2OiBudW1iZXIsIGxvOiBudW1iZXIsIGhpOiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgobG8sIE1hdGgubWluKGhpLCB2KSk7XG59XG5cbi8qKlxuICogRm9yd2FyZC1zaW11bGF0ZXMgdGhlIGJhbGwncyAoeCwgeikgcGF0aCBkb3duIHRoZSBsYW5lLCBjYWxpYnJhdGVkIHRvIG1hdGNoXG4gKiBCb3dsaW5nUGh5c2ljcyAoUmFwaWVyIDNEKSBhY3Jvc3MgYWxsIDQgY2hhcmFjdGVycycgc3BlZWQsIGRlbnNpdHksIGFuZCBob29rIHRyYWl0cy5cbiAqL1xuZnVuY3Rpb24gc2ltdWxhdGVCYWxsWEF0WihcbiAgc3RhcnRYOiBudW1iZXIsXG4gIGFuZ2xlUmFkOiBudW1iZXIsXG4gIHRhcmdldFo6IG51bWJlcixcbiAgcG93ZXI6IG51bWJlcixcbiAgaG9va01vZGU6IEhvb2tNb2RlLFxuICBwcm9maWxlOiBDaGFyYWN0ZXJQcm9maWxlXG4pOiB7IHhBdFRhcmdldDogbnVtYmVyOyBtYXhBYnNYOiBudW1iZXIgfSB7XG4gIGNvbnN0IGNsYW1wZWRQb3dlciA9IGNsYW1wKHBvd2VyLCAwLjE4LCAxLjApO1xuICBjb25zdCBtYXhBbmdsZSA9ICgwLjM1ICsgY2xhbXBlZFBvd2VyICogMS4zNSkgKiBNYXRoLlBJICogMC41O1xuICBjb25zdCByYXdQZW5kdWx1bVNwZWVkID0gTWF0aC5zcXJ0KDIgKiBHUkFWSVRZICogMC43MiAqICgxIC0gTWF0aC5jb3MobWF4QW5nbGUpKSk7XG4gIGNvbnN0IHJlbGVhc2VTcGVlZCA9ICg0LjYgKyByYXdQZW5kdWx1bVNwZWVkICogMS4yNSkgKiBwcm9maWxlLnRyYWl0cy5zcGVlZE11bHQ7XG5cbiAgY29uc3QgYmFzZUhvb2sgPSBob29rTW9kZSA9PT0gJ2xlZnQnID8gLTEgOiBob29rTW9kZSA9PT0gJ3JpZ2h0JyA/IDEgOiAwO1xuICBjb25zdCBob29rU3BpblN0cmVuZ3RoID1cbiAgICBiYXNlSG9vayAqICgxLjI1ICsgY2xhbXBlZFBvd2VyICogMS4xNSkgKiBwcm9maWxlLnRyYWl0cy5ob29rTXVsdDtcbiAgY29uc3QgYmFsbE1hc3MgPSBCQUxMX1ZPTFVNRSAqIHByb2ZpbGUudHJhaXRzLmJhbGxEZW5zaXR5O1xuICBjb25zdCBiYWNrZW5kU3RhcnRaID0gcHJvZmlsZS50cmFpdHMuYmFja2VuZFN0YXJ0WjtcbiAgY29uc3QgYmFja2VuZFNwYW4gPSBNYXRoLm1heCgzLjUsIE1hdGguYWJzKEhFQURQSU5fWiAtIGJhY2tlbmRTdGFydFopIC0gMS41KTtcblxuICBjb25zdCBkdCA9IDEgLyA2MDtcbiAgY29uc3QgbGluRGFtcCA9IDEgLyAoMSArIDAuMDMgKiBkdCk7XG5cbiAgbGV0IHggPSBzdGFydFg7XG4gIGxldCB6ID0gMC4xNTtcbiAgbGV0IHZ4ID1cbiAgICBNYXRoLnNpbihhbmdsZVJhZCkgKiByZWxlYXNlU3BlZWQgKiBMQVRFUkFMX1JPTExfRkFDVE9SICtcbiAgICBob29rU3BpblN0cmVuZ3RoICogU1BJTl9EUklGVF9DT0VGRjtcbiAgbGV0IHZ6ID0gLU1hdGguY29zKGFuZ2xlUmFkKSAqIHJlbGVhc2VTcGVlZDtcbiAgbGV0IG1heEFic1ggPSBNYXRoLmFicyh4KTtcblxuICBmb3IgKGxldCBzdGVwID0gMDsgc3RlcCA8IDMwMCAmJiB6ID4gdGFyZ2V0Wjsgc3RlcCsrKSB7XG4gICAgaWYgKFxuICAgICAgTWF0aC5hYnMoaG9va1NwaW5TdHJlbmd0aCkgPiAwLjAxICYmXG4gICAgICB6IDwgYmFja2VuZFN0YXJ0WiAmJlxuICAgICAgeiA+IEhFQURQSU5fWiAtIDAuNFxuICAgICkge1xuICAgICAgY29uc3QgYmFja2VuZEZhY3RvciA9IE1hdGgubWluKFxuICAgICAgICAxLFxuICAgICAgICAoLXogLSBNYXRoLmFicyhiYWNrZW5kU3RhcnRaKSkgLyBiYWNrZW5kU3BhblxuICAgICAgKTtcbiAgICAgIGNvbnN0IGxhdGVyYWxGb3JjZSA9XG4gICAgICAgIGhvb2tTcGluU3RyZW5ndGggKiBiYWNrZW5kRmFjdG9yICogMS40NSAqIEJBQ0tFTkRfSU1QVUxTRV9TQ0FMRTtcbiAgICAgIHZ4ICs9IChsYXRlcmFsRm9yY2UgLyBiYWxsTWFzcykgKiBkdDtcbiAgICB9XG5cbiAgICB2eCAqPSBsaW5EYW1wO1xuICAgIHZ6ICo9IGxpbkRhbXA7XG4gICAgeCArPSB2eCAqIGR0O1xuICAgIHogKz0gdnogKiBkdDtcbiAgICBjb25zdCBhYnNYID0gTWF0aC5hYnMoeCk7XG4gICAgaWYgKGFic1ggPiBtYXhBYnNYKSBtYXhBYnNYID0gYWJzWDtcbiAgfVxuXG4gIHJldHVybiB7IHhBdFRhcmdldDogeCwgbWF4QWJzWCB9O1xufVxuXG4vKipcbiAqIFVzZXMgYmluYXJ5IHNlYXJjaCBvdmVyIGBhbmdsZVJhZGAgd2l0aCB0aGUgZnJpY3Rpb24tY291cGxlZCB0cmFqZWN0b3J5IHNpbXVsYXRvclxuICogdG8gZmluZCB0aGUgZXhhY3QgbGF1bmNoIHlhdyBhbmdsZSB0aGF0IGxhbmRzIHRoZSBiYWxsIGF0IGAodGFyZ2V0WCwgdGFyZ2V0WilgLlxuICovXG5mdW5jdGlvbiBzb2x2ZUxhdW5jaEFuZ2xlUmFkKFxuICBzdGFydFg6IG51bWJlcixcbiAgdGFyZ2V0WDogbnVtYmVyLFxuICB0YXJnZXRaOiBudW1iZXIsXG4gIHBvd2VyOiBudW1iZXIsXG4gIGhvb2tNb2RlOiBIb29rTW9kZSxcbiAgcHJvZmlsZTogQ2hhcmFjdGVyUHJvZmlsZVxuKTogbnVtYmVyIHtcbiAgbGV0IGxvID0gLTAuMjI7XG4gIGxldCBoaSA9IDAuMjI7XG4gIGZvciAobGV0IGl0ZXIgPSAwOyBpdGVyIDwgMTI7IGl0ZXIrKykge1xuICAgIGNvbnN0IG1pZCA9IChsbyArIGhpKSAqIDAuNTtcbiAgICBjb25zdCB7IHhBdFRhcmdldCB9ID0gc2ltdWxhdGVCYWxsWEF0WihcbiAgICAgIHN0YXJ0WCxcbiAgICAgIG1pZCxcbiAgICAgIHRhcmdldFosXG4gICAgICBwb3dlcixcbiAgICAgIGhvb2tNb2RlLFxuICAgICAgcHJvZmlsZVxuICAgICk7XG4gICAgaWYgKHhBdFRhcmdldCA8IHRhcmdldFgpIHtcbiAgICAgIGxvID0gbWlkO1xuICAgIH0gZWxzZSB7XG4gICAgICBoaSA9IG1pZDtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIChsbyArIGhpKSAqIDAuNTtcbn1cblxuLyoqXG4gKiBDb21wdXRlcyB0aGUgb3B0aW1hbCBzcGFyZSB0YXJnZXQgY29vcmRpbmF0ZXMgKHgsIHopIGZvciB0aGUgcmVtYWluaW5nIHN0YW5kaW5nIHBpbnMuXG4gKiBIYW5kbGVzIHNpbmdsZSBwaW5zLCBjb3JuZXIgcGlucyAoNyAvIDEwKSwgbXVsdGktcGluIGNsdXN0ZXJzLCBhbmQgc3BsaXRzLlxuICovXG5mdW5jdGlvbiBjb21wdXRlU3BhcmVUYXJnZXQoXG4gIHN0YW5kaW5nUGluczogUGluUG9zZVtdLFxuICBkaWZmaWN1bHR5OiAnbm9ybWFsJyB8ICdoYXJkJ1xuKTogeyB0YXJnZXRYOiBudW1iZXI7IHRhcmdldFo6IG51bWJlcjsgaXNDb3JuZXI6IGJvb2xlYW4gfSB7XG4gIGlmIChzdGFuZGluZ1BpbnMubGVuZ3RoID09PSAxKSB7XG4gICAgY29uc3QgcCA9IHN0YW5kaW5nUGluc1swXS5wb3NpdGlvbjtcbiAgICBjb25zdCB0eCA9IGNsYW1wKHAueCwgLTAuNDI1LCAwLjQyNSk7XG4gICAgcmV0dXJuIHsgdGFyZ2V0WDogdHgsIHRhcmdldFo6IHAueiwgaXNDb3JuZXI6IE1hdGguYWJzKHAueCkgPiAwLjIyIH07XG4gIH1cblxuICBsZXQgbWluWCA9IEluZmluaXR5O1xuICBsZXQgbWF4WCA9IC1JbmZpbml0eTtcbiAgbGV0IHN1bVggPSAwO1xuICBsZXQgc3VtWiA9IDA7XG4gIGxldCBmcm9udFBpbiA9IHN0YW5kaW5nUGluc1swXTtcblxuICBmb3IgKGNvbnN0IHBpbiBvZiBzdGFuZGluZ1BpbnMpIHtcbiAgICBjb25zdCB7IHgsIHogfSA9IHBpbi5wb3NpdGlvbjtcbiAgICBpZiAoeCA8IG1pblgpIG1pblggPSB4O1xuICAgIGlmICh4ID4gbWF4WCkgbWF4WCA9IHg7XG4gICAgc3VtWCArPSB4O1xuICAgIHN1bVogKz0gejtcbiAgICBpZiAoeiA+IGZyb250UGluLnBvc2l0aW9uLnopIHtcbiAgICAgIGZyb250UGluID0gcGluO1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGF2Z1ggPSBzdW1YIC8gc3RhbmRpbmdQaW5zLmxlbmd0aDtcbiAgY29uc3QgYXZnWiA9IHN1bVogLyBzdGFuZGluZ1BpbnMubGVuZ3RoO1xuICBjb25zdCBzcGFuWCA9IG1heFggLSBtaW5YO1xuXG4gIC8vIERldGVjdCB3aWRlIHNwbGl0IChlLmcuIDctMTAsIDQtNiwgNC05LCA2LTcpOiBubyBwaW4gbmVhciB0aGUgaG9yaXpvbnRhbCBtaWRwb2ludFxuICBjb25zdCBtaWRYID0gKG1pblggKyBtYXhYKSAqIDAuNTtcbiAgY29uc3QgaGFzQ2VudGVyUGluID0gc3RhbmRpbmdQaW5zLnNvbWUoXG4gICAgKHApID0+IE1hdGguYWJzKHAucG9zaXRpb24ueCAtIG1pZFgpIDwgMC4xNFxuICApO1xuXG4gIGlmIChzcGFuWCA+IDAuMzYgJiYgIWhhc0NlbnRlclBpbikge1xuICAgIGxldCBjaG9zZW4gPSBzdGFuZGluZ1BpbnNbMF07XG4gICAgZm9yIChjb25zdCBwaW4gb2Ygc3RhbmRpbmdQaW5zKSB7XG4gICAgICBpZiAoXG4gICAgICAgIHBpbi5wb3NpdGlvbi56ID4gY2hvc2VuLnBvc2l0aW9uLnogKyAwLjA1IHx8XG4gICAgICAgIChNYXRoLmFicyhwaW4ucG9zaXRpb24ueiAtIGNob3Nlbi5wb3NpdGlvbi56KSA8PSAwLjA1ICYmXG4gICAgICAgICAgTWF0aC5hYnMocGluLnBvc2l0aW9uLngpIDwgTWF0aC5hYnMoY2hvc2VuLnBvc2l0aW9uLngpKVxuICAgICAgKSB7XG4gICAgICAgIGNob3NlbiA9IHBpbjtcbiAgICAgIH1cbiAgICB9XG4gICAgY29uc3QgcHggPSBjaG9zZW4ucG9zaXRpb24ueDtcbiAgICBjb25zdCBlZGdlT2Zmc2V0ID1cbiAgICAgIGRpZmZpY3VsdHkgPT09ICdoYXJkJyA/IC1NYXRoLnNpZ24ocHggfHwgMSkgKiAwLjA3MiA6IDA7XG4gICAgY29uc3QgdHggPSBjbGFtcChweCArIGVkZ2VPZmZzZXQsIC0wLjQyNSwgMC40MjUpO1xuICAgIHJldHVybiB7XG4gICAgICB0YXJnZXRYOiB0eCxcbiAgICAgIHRhcmdldFo6IGNob3Nlbi5wb3NpdGlvbi56LFxuICAgICAgaXNDb3JuZXI6IE1hdGguYWJzKHB4KSA+IDAuMjIsXG4gICAgfTtcbiAgfVxuXG4gIC8vIFRpZ2h0IGNsdXN0ZXIgb3IgYmFieSBzcGxpdDogYmxlbmQgdG93YXJkIGZyb250LW1vc3QgcGluIHNvIGJhbGwgZHJpdmVzIHRocm91Z2ggdGhlIGNsdXN0ZXJcbiAgY29uc3QgYmxlbmRYID0gZnJvbnRQaW4ucG9zaXRpb24ueCAqIDAuNTUgKyBhdmdYICogMC40NTtcbiAgY29uc3QgYmxlbmRaID0gZnJvbnRQaW4ucG9zaXRpb24ueiAqIDAuNSArIGF2Z1ogKiAwLjU7XG4gIGNvbnN0IHR4ID0gY2xhbXAoYmxlbmRYLCAtMC40MjUsIDAuNDI1KTtcbiAgcmV0dXJuIHtcbiAgICB0YXJnZXRYOiB0eCxcbiAgICB0YXJnZXRaOiBibGVuZFosXG4gICAgaXNDb3JuZXI6IE1hdGguYWJzKHR4KSA+IDAuMjIsXG4gIH07XG59XG5cbi8qKlxuICogUGxhbnMgdGhlIENQVSdzIHRocm93IGJhc2VkIG9uIHRoZSBzZWxlY3RlZCBkaWZmaWN1bHR5IGxldmVsLCBjaGFyYWN0ZXIgdHJhaXRzLFxuICogYW5kIGN1cnJlbnRseSBzdGFuZGluZyBwaW5zLlxuICpcbiAqIC0gZWFzeTogT3JpZ2luYWwgYmFzZWxpbmUgQ1BVIGJlaGF2aW9yICh1bm1vZGlmaWVkIGFpbWluZyAmIHZhcmlhbmNlKS5cbiAqIC0gbm9ybWFsOiBUYXJnZXRzIHRoZSBzdHJpa2UgcG9ja2V0IGFuZCByZW1haW5pbmcgc3BhcmUgcGlucyB3aXRoIG1vZGVyYXRlIHZhcmlhbmNlLlxuICogLSBoYXJkOiBIaWdoLXNraWxsIHJpdmFsIEFJIGFjY291bnRpbmcgZm9yIGNoYXJhY3RlciBjdXJ2ZS9zcGVlZCB0cmFpdHMsIHBvY2tldCBlbnRyeSxcbiAqICAgICAgICAgY29ybmVyL3NwbGl0IHNwYXJlIGxpbmVzLCBhbmQgbWluaW1hbCByZWxlYXNlIGVycm9yLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcGxhbkNwdVNob3QoXG4gIGRpZmZpY3VsdHk6IERpZmZpY3VsdHlMZXZlbCxcbiAgY3B1UHJvZmlsZTogQ2hhcmFjdGVyUHJvZmlsZSxcbiAgcGluUG9zZXM6IFBpblBvc2VbXVxuKTogQ3B1U2hvdFBsYW4ge1xuICBjb25zdCBzdGFuZGluZ1BpbnMgPSBwaW5Qb3Nlcy5maWx0ZXIoKHApID0+IHAuYWN0aXZlICYmIHAuc3RhbmRpbmcpO1xuICBjb25zdCBzdGFuZGluZ0NvdW50ID0gc3RhbmRpbmdQaW5zLmxlbmd0aDtcblxuICAvLyA9PT0gRUFTWTogS2VlcCBleGFjdCBvcmlnaW5hbCBiYXNlbGluZSBDUFUgYmVoYXZpb3IgPT09XG4gIGlmIChkaWZmaWN1bHR5ID09PSAnZWFzeScpIHtcbiAgICBjb25zdCBjdXJ2ZUJpYXMgPSBjcHVQcm9maWxlLnR5cGVJZCA9PT0gJ2N1cnZlJyA/IDAuMTkgOiAwLjExO1xuICAgIGNvbnN0IGFpbVggPVxuICAgICAgc3RhbmRpbmdDb3VudCA9PT0gMTBcbiAgICAgICAgPyBjdXJ2ZUJpYXMgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjEzXG4gICAgICAgIDogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC4yNTtcbiAgICBjb25zdCBhbmdsZVJhZCA9IFRIUkVFLk1hdGhVdGlscy5kZWdUb1JhZChcbiAgICAgIC1haW1YICogNS44ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMS40XG4gICAgKTtcbiAgICBjb25zdCBwb3dlciA9IDAuNzIgKyBNYXRoLnJhbmRvbSgpICogMC4yNDtcbiAgICBjb25zdCBzcHJlYWQgPSBjcHVQcm9maWxlLnR5cGVJZCA9PT0gJ2NvbnRyb2wnID8gMC4yNCA6IDAuNDI7XG4gICAgY29uc3QgcmVsZWFzZU9mZnNldCA9IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIHNwcmVhZDtcbiAgICBjb25zdCBob29rTW9kZTogSG9va01vZGUgPSBhaW1YID49IDAgPyAnbGVmdCcgOiAncmlnaHQnO1xuICAgIHJldHVybiB7IGFpbVgsIGFuZ2xlUmFkLCBwb3dlciwgcmVsZWFzZU9mZnNldCwgaG9va01vZGUgfTtcbiAgfVxuXG4gIGNvbnN0IGlzSGFyZCA9IGRpZmZpY3VsdHkgPT09ICdoYXJkJztcblxuICAvLyA9PT0gU1RSSUtFIFNIT1QgKGFsbCAxMCBwaW5zIHN0YW5kaW5nKSA9PT1cbiAgaWYgKHN0YW5kaW5nQ291bnQgPT09IDEwIHx8IHN0YW5kaW5nQ291bnQgPT09IDApIHtcbiAgICAvLyBDaG9vc2Ugc3RhcnRpbmcgYm9hcmQgbWF0Y2hlZCB0byBjaGFyYWN0ZXIncyBjdXJ2ZS9zcGVlZCB0cmFpdHMgc28gYmFsbCBzdGF5cyB3ZWxsIGluc2lkZSBsYW5lXG4gICAgbGV0IGJhc2VTdGFydFggPSAwLjE2O1xuICAgIGxldCBwb3dlck1pbiA9IDAuODA7XG4gICAgbGV0IHBvd2VyUmFuZ2UgPSAwLjE0O1xuXG4gICAgaWYgKGlzSGFyZCkge1xuICAgICAgaWYgKGNwdVByb2ZpbGUudHlwZUlkID09PSAnY3VydmUnKSB7XG4gICAgICAgIGJhc2VTdGFydFggPSAwLjIyO1xuICAgICAgICBwb3dlck1pbiA9IDAuODY7XG4gICAgICAgIHBvd2VyUmFuZ2UgPSAwLjA4O1xuICAgICAgfSBlbHNlIGlmIChjcHVQcm9maWxlLnR5cGVJZCA9PT0gJ3Bvd2VyJykge1xuICAgICAgICBiYXNlU3RhcnRYID0gMC4xNjtcbiAgICAgICAgcG93ZXJNaW4gPSAwLjkwO1xuICAgICAgICBwb3dlclJhbmdlID0gMC4wNztcbiAgICAgIH0gZWxzZSBpZiAoY3B1UHJvZmlsZS50eXBlSWQgPT09ICdzcGVlZCcpIHtcbiAgICAgICAgYmFzZVN0YXJ0WCA9IDAuMTU7XG4gICAgICAgIHBvd2VyTWluID0gMC44ODtcbiAgICAgICAgcG93ZXJSYW5nZSA9IDAuMDg7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBiYXNlU3RhcnRYID0gMC4xNztcbiAgICAgICAgcG93ZXJNaW4gPSAwLjg2O1xuICAgICAgICBwb3dlclJhbmdlID0gMC4wNztcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgYmFzZVN0YXJ0WCA9IGNwdVByb2ZpbGUudHlwZUlkID09PSAnY3VydmUnID8gMC4yMCA6IDAuMTQ7XG4gICAgICBwb3dlck1pbiA9IDAuNzg7XG4gICAgICBwb3dlclJhbmdlID0gMC4xNTtcbiAgICB9XG5cbiAgICBjb25zdCBzdGFydEppdHRlciA9IGlzSGFyZCA/IDAuMDEgOiAwLjAzMjtcbiAgICBjb25zdCBhaW1YID0gY2xhbXAoXG4gICAgICBiYXNlU3RhcnRYICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogc3RhcnRKaXR0ZXIgKiAyLFxuICAgICAgLTAuMzYsXG4gICAgICAwLjM2XG4gICAgKTtcbiAgICBjb25zdCBwb3dlciA9IHBvd2VyTWluICsgTWF0aC5yYW5kb20oKSAqIHBvd2VyUmFuZ2U7XG4gICAgY29uc3QgaG9va01vZGU6IEhvb2tNb2RlID0gJ2xlZnQnO1xuXG4gICAgLy8gVGFyZ2V0IHRoZSAxLTMgc3RyaWtlIHBvY2tldCAoZW1waXJpY2FsbHkgdmVyaWZpZWQgc3dlZXQgc3BvdCBwZXIgY2hhcmFjdGVyIHR5cGUgaW4gUmFwaWVyIHBoeXNpY3MpXG4gICAgY29uc3QgcG9ja2V0WCA9IGNwdVByb2ZpbGUudHlwZUlkID09PSAnc3BlZWQnID8gMC4wNjIgOiAwLjA3MztcbiAgICBjb25zdCB0YXJnZXRKaXR0ZXIgPSBpc0hhcmQgPyAwLjAxMiA6IDAuMDQ4O1xuICAgIGNvbnN0IHRhcmdldFggPSBwb2NrZXRYICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogdGFyZ2V0Sml0dGVyICogMjtcblxuICAgIGNvbnN0IGFuZ2xlUmFkID0gc29sdmVMYXVuY2hBbmdsZVJhZChcbiAgICAgIGFpbVgsXG4gICAgICB0YXJnZXRYLFxuICAgICAgSEVBRFBJTl9aLFxuICAgICAgcG93ZXIsXG4gICAgICBob29rTW9kZSxcbiAgICAgIGNwdVByb2ZpbGVcbiAgICApO1xuXG4gICAgY29uc3Qgc3ByZWFkID0gaXNIYXJkXG4gICAgICA/IGNwdVByb2ZpbGUudHlwZUlkID09PSAnY29udHJvbCdcbiAgICAgICAgPyAwLjAyMlxuICAgICAgICA6IDAuMDM4XG4gICAgICA6IGNwdVByb2ZpbGUudHlwZUlkID09PSAnY29udHJvbCdcbiAgICAgICAgPyAwLjEwXG4gICAgICAgIDogMC4xNztcbiAgICBjb25zdCByZWxlYXNlT2Zmc2V0ID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogc3ByZWFkO1xuXG4gICAgcmV0dXJuIHsgYWltWCwgYW5nbGVSYWQsIHBvd2VyLCByZWxlYXNlT2Zmc2V0LCBob29rTW9kZSB9O1xuICB9XG5cbiAgLy8gPT09IFNQQVJFIFNIT1QgKDwgMTAgcGlucyBzdGFuZGluZykgPT09XG4gIGNvbnN0IHNwYXJlID0gY29tcHV0ZVNwYXJlVGFyZ2V0KHN0YW5kaW5nUGlucywgaXNIYXJkID8gJ2hhcmQnIDogJ25vcm1hbCcpO1xuICBjb25zdCB0YXJnZXRKaXR0ZXIgPSBpc0hhcmQgPyAwLjAxMiA6IDAuMDU1O1xuICBjb25zdCB0YXJnZXRYID0gY2xhbXAoXG4gICAgc3BhcmUudGFyZ2V0WCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIHRhcmdldEppdHRlciAqIDIsXG4gICAgLTAuNDMsXG4gICAgMC40M1xuICApO1xuXG4gIC8vIFN0cmFpZ2h0IGNyb3NzLWxhbmUgc2hvdCBmb3IgcmVsaWFibGUgc3BhcmUgY29udmVyc2lvbiAoZXNwZWNpYWxseSBjb3JuZXIgcGlucylcbiAgY29uc3QgaG9va01vZGU6IEhvb2tNb2RlID0gJ3N0cmFpZ2h0JztcbiAgY29uc3QgYmFzZVN0YXJ0WCA9IHNwYXJlLmlzQ29ybmVyXG4gICAgPyBjbGFtcCgtc3BhcmUudGFyZ2V0WCAqIDAuNTUsIC0wLjMwLCAwLjMwKVxuICAgIDogY2xhbXAoc3BhcmUudGFyZ2V0WCAqIDAuNDUsIC0wLjIyLCAwLjIyKTtcbiAgY29uc3Qgc3RhcnRKaXR0ZXIgPSBpc0hhcmQgPyAwLjAxIDogMC4wMztcbiAgY29uc3QgYWltWCA9IGNsYW1wKFxuICAgIGJhc2VTdGFydFggKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiBzdGFydEppdHRlciAqIDIsXG4gICAgLTAuMzYsXG4gICAgMC4zNlxuICApO1xuICBjb25zdCBwb3dlciA9IGlzSGFyZFxuICAgID8gMC44NSArIE1hdGgucmFuZG9tKCkgKiAwLjA4XG4gICAgOiAwLjc2ICsgTWF0aC5yYW5kb20oKSAqIDAuMTQ7XG5cbiAgY29uc3QgYW5nbGVSYWQgPSBzb2x2ZUxhdW5jaEFuZ2xlUmFkKFxuICAgIGFpbVgsXG4gICAgdGFyZ2V0WCxcbiAgICBzcGFyZS50YXJnZXRaLFxuICAgIHBvd2VyLFxuICAgIGhvb2tNb2RlLFxuICAgIGNwdVByb2ZpbGVcbiAgKTtcblxuICBjb25zdCBzcHJlYWQgPSBpc0hhcmRcbiAgICA/IGNwdVByb2ZpbGUudHlwZUlkID09PSAnY29udHJvbCdcbiAgICAgID8gMC4wMlxuICAgICAgOiAwLjAzMlxuICAgIDogY3B1UHJvZmlsZS50eXBlSWQgPT09ICdjb250cm9sJ1xuICAgICAgPyAwLjEwXG4gICAgICA6IDAuMTg7XG4gIGNvbnN0IHJlbGVhc2VPZmZzZXQgPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiBzcHJlYWQ7XG5cbiAgcmV0dXJuIHsgYWltWCwgYW5nbGVSYWQsIHBvd2VyLCByZWxlYXNlT2Zmc2V0LCBob29rTW9kZSB9O1xufVxuIiwgImltcG9ydCB7XG4gIEFMTF9CT1dMRVJfSURTLFxuICBBTExfRElGRklDVUxUSUVTLFxuICB0eXBlIEJvd2xlcklkLFxuICB0eXBlIERpZmZpY3VsdHlMZXZlbCxcbiAgdHlwZSBTYXZlRGF0YSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IFNUT1JBR0VfS0VZID0gJ3N0cmlrZV9kdWVsXzNkX3NhdmVfdjInO1xuY29uc3QgbWVtU3RvcmUgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPigpO1xuXG5jb25zdCBERUZBVUxUX1NBVkU6IFNhdmVEYXRhID0ge1xuICBiZXN0U2NvcmU6IDAsXG4gIHdpbnM6IDAsXG4gIGJvd2xlcklkOiAnY2xhc3NpYycsXG4gIGRpZmZpY3VsdHk6ICdlYXN5Jyxcbn07XG5cbmZ1bmN0aW9uIGlzVmFsaWRCb3dsZXJJZCh2YWw6IHVua25vd24pOiB2YWwgaXMgQm93bGVySWQge1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ3N0cmluZycgJiYgKEFMTF9CT1dMRVJfSURTIGFzIHN0cmluZ1tdKS5pbmNsdWRlcyh2YWwpO1xufVxuXG5mdW5jdGlvbiBpc1ZhbGlkRGlmZmljdWx0eSh2YWw6IHVua25vd24pOiB2YWwgaXMgRGlmZmljdWx0eUxldmVsIHtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdzdHJpbmcnICYmIChBTExfRElGRklDVUxUSUVTIGFzIHN0cmluZ1tdKS5pbmNsdWRlcyh2YWwpO1xufVxuXG5mdW5jdGlvbiBzYWZlTG9jYWxHZXQoa2V5OiBzdHJpbmcpOiBzdHJpbmcgfCBudWxsIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gd2luZG93LmxvY2FsU3RvcmFnZS5nZXRJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBtZW1TdG9yZS5nZXQoa2V5KSA/PyBudWxsO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhZmVMb2NhbFNldChrZXk6IHN0cmluZywgdmFsdWU6IHN0cmluZyk6IHZvaWQge1xuICBtZW1TdG9yZS5zZXQoa2V5LCB2YWx1ZSk7XG4gIHRyeSB7XG4gICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKGtleSwgdmFsdWUpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgU2VjdXJpdHlFcnJvciBpbiBzYW5kYm94ZWQgaWZyYW1lc1xuICB9XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU2F2ZURhdGEoKTogUHJvbWlzZTxTYXZlRGF0YT4ge1xuICB0cnkge1xuICAgIGxldCByYXc6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICAgIGlmICh3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZT8uZ2V0KSB7XG4gICAgICByYXcgPSBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgICB3aW5kb3cucGlsbG93Zm9ydC5zdG9yYWdlLmdldChTVE9SQUdFX0tFWSksXG4gICAgICAgIG5ldyBQcm9taXNlPG51bGw+KChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KCgpID0+IHJlc29sdmUobnVsbCksIDMwMCkpLFxuICAgICAgXSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJhdyA9IHNhZmVMb2NhbEdldChTVE9SQUdFX0tFWSk7XG4gICAgfVxuICAgIGlmICghcmF3KSByZXR1cm4geyAuLi5ERUZBVUxUX1NBVkUgfTtcbiAgICBjb25zdCBwYXJzZWQgPSBKU09OLnBhcnNlKHJhdykgYXMgUGFydGlhbDxTYXZlRGF0YT47XG4gICAgcmV0dXJuIHtcbiAgICAgIGJlc3RTY29yZTogdHlwZW9mIHBhcnNlZC5iZXN0U2NvcmUgPT09ICdudW1iZXInID8gcGFyc2VkLmJlc3RTY29yZSA6IDAsXG4gICAgICB3aW5zOiB0eXBlb2YgcGFyc2VkLndpbnMgPT09ICdudW1iZXInID8gcGFyc2VkLndpbnMgOiAwLFxuICAgICAgYm93bGVySWQ6IGlzVmFsaWRCb3dsZXJJZChwYXJzZWQuYm93bGVySWQpID8gcGFyc2VkLmJvd2xlcklkIDogJ2NsYXNzaWMnLFxuICAgICAgZGlmZmljdWx0eTogaXNWYWxpZERpZmZpY3VsdHkocGFyc2VkLmRpZmZpY3VsdHkpID8gcGFyc2VkLmRpZmZpY3VsdHkgOiAnZWFzeScsXG4gICAgfTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHsgLi4uREVGQVVMVF9TQVZFIH07XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhdmVHYW1lRGF0YShkYXRhOiBTYXZlRGF0YSk6IHZvaWQge1xuICBjb25zdCBwYXlsb2FkID0gSlNPTi5zdHJpbmdpZnkoZGF0YSk7XG4gIGlmICh3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZT8uc2V0KSB7XG4gICAgd2luZG93LnBpbGxvd2ZvcnQuc3RvcmFnZS5zZXQoU1RPUkFHRV9LRVksIHBheWxvYWQpLmNhdGNoKCgpID0+IHtcbiAgICAgIHNhZmVMb2NhbFNldChTVE9SQUdFX0tFWSwgcGF5bG9hZCk7XG4gICAgfSk7XG4gIH0gZWxzZSB7XG4gICAgc2FmZUxvY2FsU2V0KFNUT1JBR0VfS0VZLCBwYXlsb2FkKTtcbiAgfVxufVxuIiwgImltcG9ydCB7XG4gIENIQVJBQ1RFUlMsXG4gIERJRkZJQ1VMVFlfTUVUQSxcbiAgdHlwZSBCb3dsZXJJZCxcbiAgdHlwZSBEaWZmaWN1bHR5TGV2ZWwsXG4gIHR5cGUgRnJhbWVWaWV3LFxuICB0eXBlIEdhbWVQaGFzZSxcbiAgdHlwZSBIb29rTW9kZSxcbiAgdHlwZSBRdWFsaXR5TW9kZSxcbiAgdHlwZSBSaXZhbE1vb2QsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFVpQ2FsbGJhY2tzIHtcbiAgb25TdGFydE1hdGNoOiAoKSA9PiB2b2lkO1xuICBvblNlbGVjdEJvd2xlcjogKGlkOiBCb3dsZXJJZCkgPT4gdm9pZDtcbiAgb25TZWxlY3REaWZmaWN1bHR5OiAobGV2ZWw6IERpZmZpY3VsdHlMZXZlbCkgPT4gdm9pZDtcbiAgb25TZWxlY3RIb29rOiAobW9kZTogSG9va01vZGUpID0+IHZvaWQ7XG4gIG9uTnVkZ2VBaW06IChkeDogbnVtYmVyKSA9PiB2b2lkO1xuICBvbkFjdGlvblRhcDogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVNdXRlOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZVF1YWxpdHk6ICgpID0+IHZvaWQ7XG4gIG9uUmV0dXJuVG9UaXRsZTogKCkgPT4gdm9pZDtcbiAgb25SZW1hdGNoOiAoKSA9PiB2b2lkO1xufVxuXG5jb25zdCBNT09EX0NFTExfSU5ERVg6IFJlY29yZDxSaXZhbE1vb2QsIG51bWJlcj4gPSB7XG4gIGNvbmZpZGVudDogMCxcbiAgaGFwcHk6IDEsXG4gIHNob2NrZWQ6IDIsXG4gIGZydXN0cmF0ZWQ6IDMsXG59O1xuXG5leHBvcnQgY2xhc3MgR2FtZVVJIHtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZE92ZXJsYXk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJlc3VsdE92ZXJsYXk6IEhUTUxFbGVtZW50O1xuXG4gIC8vIFRpdGxlIENoYXJhY3RlciBTZWxlY3QgU2hvd2Nhc2UgZWxlbWVudHNcbiAgcHJpdmF0ZSBjaGFyRnVsbGJvZHlJbWdzOiBIVE1MSW1hZ2VFbGVtZW50W10gPSBbXTtcbiAgcHJpdmF0ZSBjaGFyVGh1bWJJbWdzOiBIVE1MSW1hZ2VFbGVtZW50W10gPSBbXTtcbiAgcHJpdmF0ZSBjaGFyRGV0YWlsTmFtZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgY2hhckRldGFpbFR5cGU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNoYXJEZXRhaWxCYWxsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjaGFyRGV0YWlsVHJhaXRUaXRsZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgY2hhckRldGFpbFRyYWl0RGVzYzogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgY2hhclNob3djYXNlRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0YXRQb3dlckZpbGw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0YXRTcGVlZEZpbGw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0YXRDdXJ2ZUZpbGw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0YXRDb250cm9sRmlsbDogSFRNTEVsZW1lbnQ7XG5cbiAgLy8gSFVEIGVsZW1lbnRzXG4gIHByaXZhdGUgcGxheWVyUm93RWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNwdVJvd0VsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBwbGF5ZXJOYW1lRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNwdU5hbWVFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcGxheWVyVG90YWxFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgY3B1VG90YWxFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdHVybkJhZGdlRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZERpZmZpY3VsdHlCYWRnZUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjYWxsb3V0RWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNlbEJhbm5lckVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjZWxFbkVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjZWxKYUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjZWxTdWJFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcml2YWxCb3hFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcml2YWxQb3J0cmFpdEltZzogSFRNTEltYWdlRWxlbWVudDtcbiAgcHJpdmF0ZSByaXZhbFNwZWVjaE5hbWVFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcml2YWxUZXh0RWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGN1dEluRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGN1dEluSW1nczogSFRNTEltYWdlRWxlbWVudFtdID0gW107XG4gIHByaXZhdGUgY3V0SW5OYW1lRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGN1dEluUGhyYXNlRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGFpbURvY2tFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZ2F1Z2VEb2NrRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRpbWluZ1RyYWNrRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHBvd2VyRmlsbEVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBwZW5kdWx1bUFybUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0aW1pbmdOZWVkbGVXcmFwRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGdhdWdlUHJvbXB0RWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHNwZWVkUmVhZG91dEVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBtdXRlQnRuRWw6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHF1YWxpdHlCdG5FbHM6IEhUTUxCdXR0b25FbGVtZW50W10gPSBbXTtcbiAgcHJpdmF0ZSBiZXN0U2NvcmVFbDogSFRNTEVsZW1lbnQ7XG5cbiAgLy8gUmVzdWx0IGVsZW1lbnRzXG4gIHByaXZhdGUgcmVzdWx0VGl0bGVFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVzdWx0UGxheWVyTGFiZWxFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVzdWx0Q3B1TGFiZWxFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVzdWx0UGxheWVyU2NvcmVFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVzdWx0Q3B1U2NvcmVFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVzdWx0U3RhdHNFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVzdWx0Uml2YWxRdW90ZUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSByZXN1bHRSaXZhbFBvcnRyYWl0SW1nOiBIVE1MSW1hZ2VFbGVtZW50O1xuXG4gIHByaXZhdGUgY2FsbG91dFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBjZWxUaW1lciA9IDA7XG4gIHByaXZhdGUgcml2YWxUaW1lciA9IDA7XG4gIHByaXZhdGUgY3V0SW5UaW1lciA9IDA7XG4gIHByaXZhdGUgY3V0SW5SYWZJZCA9IDA7XG4gIHByaXZhdGUgbGFzdEttaCA9IC0xO1xuICBwcml2YXRlIGFjdGl2ZVBsYXllcklkOiBCb3dsZXJJZCA9ICdjbGFzc2ljJztcbiAgcHJpdmF0ZSBhY3RpdmVDcHVJZDogQm93bGVySWQgPSAncml2YWwnO1xuICBwcml2YXRlIGFjdGl2ZURpZmZpY3VsdHk6IERpZmZpY3VsdHlMZXZlbCA9ICdlYXN5JztcbiAgcHJpdmF0ZSBibG9iVXJsQ2FjaGUgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPigpO1xuICBwcml2YXRlIGJsb2JGZXRjaEluRmxpZ2h0ID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8c3RyaW5nIHwgbnVsbD4+KCk7XG4gIHByaXZhdGUgcGxheWVyRnJhbWVDZWxsczogQXJyYXk8e1xuICAgIGZyYW1lRWw6IEhUTUxFbGVtZW50O1xuICAgIHJvbGxFbHM6IEhUTUxTcGFuRWxlbWVudFtdO1xuICAgIGN1bUVsOiBIVE1MRWxlbWVudDtcbiAgfT4gPSBbXTtcbiAgcHJpdmF0ZSBjcHVGcmFtZUNlbGxzOiBBcnJheTx7XG4gICAgZnJhbWVFbDogSFRNTEVsZW1lbnQ7XG4gICAgcm9sbEVsczogSFRNTFNwYW5FbGVtZW50W107XG4gICAgY3VtRWw6IEhUTUxFbGVtZW50O1xuICB9PiA9IFtdO1xuXG4gIGNvbnN0cnVjdG9yKHByaXZhdGUgY2I6IFVpQ2FsbGJhY2tzKSB7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgICB0aGlzLmh1ZE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLW92ZXJsYXknKSE7XG4gICAgdGhpcy5yZXN1bHRPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdC1vdmVybGF5JykhO1xuXG4gICAgdGhpcy5jaGFyRnVsbGJvZHlJbWdzID0gQXJyYXkuZnJvbShcbiAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEltYWdlRWxlbWVudD4oJ1tkYXRhLWZ1bGxib2R5XScpXG4gICAgKTtcbiAgICB0aGlzLmNoYXJUaHVtYkltZ3MgPSBBcnJheS5mcm9tKFxuICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MSW1hZ2VFbGVtZW50PignW2RhdGEtdGh1bWJdJylcbiAgICApO1xuICAgIHRoaXMuY2hhckRldGFpbE5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hhci1kZXRhaWwtbmFtZScpITtcbiAgICB0aGlzLmNoYXJEZXRhaWxUeXBlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NoYXItZGV0YWlsLXR5cGUnKSE7XG4gICAgdGhpcy5jaGFyRGV0YWlsQmFsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGFyLWRldGFpbC1iYWxsJykhO1xuICAgIHRoaXMuY2hhckRldGFpbFRyYWl0VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hhci1kZXRhaWwtdHJhaXQtdGl0bGUnKSE7XG4gICAgdGhpcy5jaGFyRGV0YWlsVHJhaXREZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NoYXItZGV0YWlsLXRyYWl0LWRlc2MnKSE7XG4gICAgdGhpcy5jaGFyU2hvd2Nhc2VFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGFyLXNob3djYXNlJykhO1xuICAgIHRoaXMuc3RhdFBvd2VyRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXBvd2VyLWZpbGwnKSE7XG4gICAgdGhpcy5zdGF0U3BlZWRGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtc3BlZWQtZmlsbCcpITtcbiAgICB0aGlzLnN0YXRDdXJ2ZUZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1jdXJ2ZS1maWxsJykhO1xuICAgIHRoaXMuc3RhdENvbnRyb2xGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtY29udHJvbC1maWxsJykhO1xuXG4gICAgdGhpcy5wbGF5ZXJSb3dFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzYi1wbGF5ZXItZnJhbWVzJykhO1xuICAgIHRoaXMuY3B1Um93RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2ItY3B1LWZyYW1lcycpITtcbiAgICB0aGlzLnBsYXllck5hbWVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzYi1wbGF5ZXItbmFtZScpITtcbiAgICB0aGlzLmNwdU5hbWVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzYi1jcHUtbmFtZScpITtcbiAgICB0aGlzLnBsYXllclRvdGFsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2ItcGxheWVyLXRvdGFsJykhO1xuICAgIHRoaXMuY3B1VG90YWxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzYi1jcHUtdG90YWwnKSE7XG4gICAgdGhpcy50dXJuQmFkZ2VFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXJuLWJhZGdlJykhO1xuICAgIHRoaXMuaHVkRGlmZmljdWx0eUJhZGdlRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWRpZmZpY3VsdHktYmFkZ2UnKSE7XG4gICAgdGhpcy5jYWxsb3V0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHJhbWF0aWMtY2FsbG91dCcpITtcbiAgICB0aGlzLmNlbEJhbm5lckVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NlbGVicmF0aW9uLWJhbm5lcicpITtcbiAgICB0aGlzLmNlbEVuRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2VsLWVuJykhO1xuICAgIHRoaXMuY2VsSmFFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjZWwtamEnKSE7XG4gICAgdGhpcy5jZWxTdWJFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjZWwtc3ViJykhO1xuICAgIHRoaXMucml2YWxCb3hFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyaXZhbC1yZWFjdGlvbicpITtcbiAgICB0aGlzLnJpdmFsUG9ydHJhaXRJbWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncml2YWwtcG9ydHJhaXQtaW1nJykgYXMgSFRNTEltYWdlRWxlbWVudDtcbiAgICB0aGlzLnJpdmFsU3BlZWNoTmFtZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JpdmFsLXNwZWVjaC1uYW1lJykhO1xuICAgIHRoaXMucml2YWxUZXh0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncml2YWwtdGV4dCcpITtcbiAgICB0aGlzLmN1dEluRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGhyb3ctY3V0aW4nKSE7XG4gICAgdGhpcy5jdXRJbkltZ3MgPSBBcnJheS5mcm9tKFxuICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MSW1hZ2VFbGVtZW50PignW2RhdGEtY3V0aW5dJylcbiAgICApO1xuICAgIHRoaXMuY3V0SW5OYW1lRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3V0aW4tbmFtZScpITtcbiAgICB0aGlzLmN1dEluUGhyYXNlRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3V0aW4tcGhyYXNlJykhO1xuICAgIHRoaXMuYWltRG9ja0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FpbS1kb2NrJykhO1xuICAgIHRoaXMuZ2F1Z2VEb2NrRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2F1Z2UtZG9jaycpITtcbiAgICB0aGlzLnRpbWluZ1RyYWNrRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGltaW5nLXRyYWNrJykhO1xuICAgIHRoaXMucG93ZXJGaWxsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG93ZXItZmlsbCcpITtcbiAgICB0aGlzLnBlbmR1bHVtQXJtRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGVuZHVsdW0tYXJtJykhO1xuICAgIHRoaXMudGltaW5nTmVlZGxlV3JhcEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpbWluZy1uZWVkbGUtd3JhcCcpITtcbiAgICB0aGlzLmdhdWdlUHJvbXB0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2F1Z2UtcHJvbXB0JykhO1xuICAgIHRoaXMuc3BlZWRSZWFkb3V0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3BlZWQtcmVhZG91dCcpITtcbiAgICB0aGlzLm11dGVCdG5FbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMucXVhbGl0eUJ0bkVscyA9IEFycmF5LmZyb20oXG4gICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtcXVhbGl0eS10b2dnbGVdJylcbiAgICApO1xuICAgIHRoaXMuYmVzdFNjb3JlRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtYmVzdC1zY29yZScpITtcblxuICAgIHRoaXMucmVzdWx0VGl0bGVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXN1bHQtdGl0bGUnKSE7XG4gICAgdGhpcy5yZXN1bHRQbGF5ZXJMYWJlbEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdC1wbGF5ZXItbGFiZWwnKSE7XG4gICAgdGhpcy5yZXN1bHRDcHVMYWJlbEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdC1jcHUtbGFiZWwnKSE7XG4gICAgdGhpcy5yZXN1bHRQbGF5ZXJTY29yZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdC1wbGF5ZXItc2NvcmUnKSE7XG4gICAgdGhpcy5yZXN1bHRDcHVTY29yZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdC1jcHUtc2NvcmUnKSE7XG4gICAgdGhpcy5yZXN1bHRTdGF0c0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdC1zdGF0cycpITtcbiAgICB0aGlzLnJlc3VsdFJpdmFsUXVvdGVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXN1bHQtcml2YWwtcXVvdGUnKSE7XG4gICAgdGhpcy5yZXN1bHRSaXZhbFBvcnRyYWl0SW1nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXG4gICAgICAncmVzdWx0LXJpdmFsLXBvcnRyYWl0LWltZydcbiAgICApIGFzIEhUTUxJbWFnZUVsZW1lbnQ7XG5cbiAgICB0aGlzLnBsYXllckZyYW1lQ2VsbHMgPSB0aGlzLmJ1aWxkU2NvcmVib2FyZFJvd0NlbGxzKHRoaXMucGxheWVyUm93RWwpO1xuICAgIHRoaXMuY3B1RnJhbWVDZWxscyA9IHRoaXMuYnVpbGRTY29yZWJvYXJkUm93Q2VsbHModGhpcy5jcHVSb3dFbCk7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5zeW5jQ2hhcmFjdGVyUm9zdGVyVUkoKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRTY29yZWJvYXJkUm93Q2VsbHMoY29udGFpbmVyOiBIVE1MRWxlbWVudCk6IEFycmF5PHtcbiAgICBmcmFtZUVsOiBIVE1MRWxlbWVudDtcbiAgICByb2xsRWxzOiBIVE1MU3BhbkVsZW1lbnRbXTtcbiAgICBjdW1FbDogSFRNTEVsZW1lbnQ7XG4gIH0+IHtcbiAgICBjb250YWluZXIudGV4dENvbnRlbnQgPSAnJztcbiAgICBjb25zdCBjZWxsczogQXJyYXk8e1xuICAgICAgZnJhbWVFbDogSFRNTEVsZW1lbnQ7XG4gICAgICByb2xsRWxzOiBIVE1MU3BhbkVsZW1lbnRbXTtcbiAgICAgIGN1bUVsOiBIVE1MRWxlbWVudDtcbiAgICB9PiA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTA7IGkrKykge1xuICAgICAgY29uc3QgZnJhbWVFbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgZnJhbWVFbC5jbGFzc05hbWUgPSBpID09PSA5ID8gJ3NiLWZyYW1lIGZyYW1lLTEwJyA6ICdzYi1mcmFtZSc7XG4gICAgICBjb25zdCByb2xsc0VsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByb2xsc0VsLmNsYXNzTmFtZSA9ICdzYi1yb2xscyc7XG4gICAgICBjb25zdCByb2xsQ291bnQgPSBpID09PSA5ID8gMyA6IDI7XG4gICAgICBjb25zdCByb2xsRWxzOiBIVE1MU3BhbkVsZW1lbnRbXSA9IFtdO1xuICAgICAgZm9yIChsZXQgciA9IDA7IHIgPCByb2xsQ291bnQ7IHIrKykge1xuICAgICAgICBjb25zdCBzcGFuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICBzcGFuLmNsYXNzTmFtZSA9ICdyb2xsLWNlbGwnO1xuICAgICAgICBzcGFuLnRleHRDb250ZW50ID0gJ1xcdTAwQTAnO1xuICAgICAgICByb2xsc0VsLmFwcGVuZENoaWxkKHNwYW4pO1xuICAgICAgICByb2xsRWxzLnB1c2goc3Bhbik7XG4gICAgICB9XG4gICAgICBjb25zdCBjdW1FbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY3VtRWwuY2xhc3NOYW1lID0gJ3NiLWN1bSc7XG4gICAgICBmcmFtZUVsLmFwcGVuZENoaWxkKHJvbGxzRWwpO1xuICAgICAgZnJhbWVFbC5hcHBlbmRDaGlsZChjdW1FbCk7XG4gICAgICBjb250YWluZXIuYXBwZW5kQ2hpbGQoZnJhbWVFbCk7XG4gICAgICBjZWxscy5wdXNoKHsgZnJhbWVFbCwgcm9sbEVscywgY3VtRWwgfSk7XG4gICAgfVxuICAgIHJldHVybiBjZWxscztcbiAgfVxuXG4gIC8qKlxuICAgKiBGZXRjaGVzIGFuIGltYWdlIGFzc2V0IHZpYSBmZXRjaCgpIGFuZCBjYWNoZXMgYW4gT2JqZWN0VVJMIHNvIGltYWdlcyBzdGlsbCByZW5kZXJcbiAgICogcmVsaWFibHkgaW4gc2FuZGJveGVkL3ByZXZpZXcgZW52aXJvbm1lbnRzIHRoYXQgaW50ZXJjZXB0IGZldGNoKCkgcmF0aGVyIHRoYW4gc3RhdGljIEhUTUwvQ1NTIFVSTHMuXG4gICAqL1xuICBwcml2YXRlIGZldGNoQXNzZXRCbG9iVXJsKHBhdGg6IHN0cmluZyk6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICAgIGNvbnN0IGNhY2hlZCA9IHRoaXMuYmxvYlVybENhY2hlLmdldChwYXRoKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKGNhY2hlZCk7XG5cbiAgICBjb25zdCBwZW5kaW5nID0gdGhpcy5ibG9iRmV0Y2hJbkZsaWdodC5nZXQocGF0aCk7XG4gICAgaWYgKHBlbmRpbmcpIHJldHVybiBwZW5kaW5nO1xuXG4gICAgY29uc3QgcmVxID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKHBhdGgpO1xuICAgICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICAgIGNvbnN0IGJsb2IgPSBhd2FpdCByZXMuYmxvYigpO1xuICAgICAgICBpZiAoIWJsb2IgfHwgYmxvYi5zaXplID09PSAwIHx8IGJsb2IudHlwZS5pbmNsdWRlcygndGV4dC9odG1sJykpIHJldHVybiBudWxsO1xuICAgICAgICBjb25zdCB1cmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKGJsb2IpO1xuICAgICAgICB0aGlzLmJsb2JVcmxDYWNoZS5zZXQocGF0aCwgdXJsKTtcbiAgICAgICAgcmV0dXJuIHVybDtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHRoaXMuYmxvYkZldGNoSW5GbGlnaHQuZGVsZXRlKHBhdGgpO1xuICAgICAgfVxuICAgIH0pKCk7XG5cbiAgICB0aGlzLmJsb2JGZXRjaEluRmxpZ2h0LnNldChwYXRoLCByZXEpO1xuICAgIHJldHVybiByZXE7XG4gIH1cblxuICAvKipcbiAgICogQXNzaWducyBhbiBpbWFnZSBhc3NldCBwYXRoIHZpYSBKUyAoY29tcGF0aWJsZSB3aXRoIEhUTUxJbWFnZUVsZW1lbnQucHJvdG90eXBlLnNyYyBpbnRlcmNlcHRvcnNcbiAgICogbGlrZSBUaHJlZS5qcyBUZXh0dXJlTG9hZGVyKSBhbmQgYXV0b21hdGljYWxseSBmYWxscyBiYWNrIHRvIGZldGNoKCktPkJsb2IgVVJMIGlmIGRpcmVjdCBsb2FkaW5nIGZhaWxzLlxuICAgKi9cbiAgcHJpdmF0ZSBhc3NpZ25Bc3NldEltYWdlKGltZzogSFRNTEltYWdlRWxlbWVudCwgcGF0aDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKGltZy5kYXRhc2V0LmxvYWRlZFBhdGggPT09IHBhdGggJiYgaW1nLmNvbXBsZXRlICYmIGltZy5uYXR1cmFsV2lkdGggPiAwKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGltZy5kYXRhc2V0LmxvYWRlZFBhdGggPSBwYXRoO1xuICAgIGltZy5kYXRhc2V0LmZhbGxiYWNrU3RhZ2UgPSAnMCc7XG4gICAgaW1nLmxvYWRpbmcgPSAnZWFnZXInO1xuICAgIGltZy5kZWNvZGluZyA9ICdhc3luYyc7XG5cbiAgICBpbWcub25lcnJvciA9ICgpID0+IHtcbiAgICAgIGlmIChpbWcuZGF0YXNldC5sb2FkZWRQYXRoICE9PSBwYXRoKSByZXR1cm47XG4gICAgICBjb25zdCBzdGFnZSA9IGltZy5kYXRhc2V0LmZhbGxiYWNrU3RhZ2UgPz8gJzAnO1xuICAgICAgaWYgKHN0YWdlID09PSAnMCcpIHtcbiAgICAgICAgaW1nLmRhdGFzZXQuZmFsbGJhY2tTdGFnZSA9ICcxJztcbiAgICAgICAgdm9pZCB0aGlzLmZldGNoQXNzZXRCbG9iVXJsKHBhdGgpLnRoZW4oKGJsb2JVcmwpID0+IHtcbiAgICAgICAgICBpZiAoaW1nLmRhdGFzZXQubG9hZGVkUGF0aCAhPT0gcGF0aCkgcmV0dXJuO1xuICAgICAgICAgIGlmIChibG9iVXJsKSB7XG4gICAgICAgICAgICBpbWcuc3JjID0gYmxvYlVybDtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaW1nLmRhdGFzZXQuZmFsbGJhY2tTdGFnZSA9ICcyJztcbiAgICAgICAgICAgIGltZy5jcm9zc09yaWdpbiA9ICdhbm9ueW1vdXMnO1xuICAgICAgICAgICAgaW1nLnNyYyA9IHBhdGg7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSBpZiAoc3RhZ2UgPT09ICcxJykge1xuICAgICAgICBpbWcuZGF0YXNldC5mYWxsYmFja1N0YWdlID0gJzInO1xuICAgICAgICBpbWcuY3Jvc3NPcmlnaW4gPSAnYW5vbnltb3VzJztcbiAgICAgICAgaW1nLnNyYyA9IHBhdGg7XG4gICAgICB9XG4gICAgfTtcblxuICAgIGNvbnN0IGNhY2hlZEJsb2IgPSB0aGlzLmJsb2JVcmxDYWNoZS5nZXQocGF0aCk7XG4gICAgaW1nLnNyYyA9IGNhY2hlZEJsb2IgPz8gcGF0aDtcbiAgfVxuXG4gIC8qKlxuICAgKiBTeW5jcyBhbGwgY2hhcmFjdGVyIHNlbGVjdCBjYXJkcywgZnVsbC1ib2R5IHBvcnRyYWl0cywgYW5kIGN1dC1pbiBpbWFnZXNcbiAgICogd2l0aCB0aGUgcnVudGltZSBDSEFSQUNURVJTIGRhdGEgKGluY2x1ZGluZyBhbnkgdXNlciBlZGl0cyBpbiBhc3NldHMvY2hhcmFjdGVycy5qc29uKS5cbiAgICovXG4gIHB1YmxpYyBzeW5jQ2hhcmFjdGVyUm9zdGVyVUkoKTogdm9pZCB7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWJvd2xlcl0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGNvbnN0IGlkID0gYnRuLmRhdGFzZXQuYm93bGVyIGFzIEJvd2xlcklkO1xuICAgICAgY29uc3QgcHJvZmlsZSA9IENIQVJBQ1RFUlNbaWRdO1xuICAgICAgaWYgKCFwcm9maWxlKSByZXR1cm47XG4gICAgICBjb25zdCBuYW1lRWwgPSBidG4ucXVlcnlTZWxlY3RvcjxIVE1MRWxlbWVudD4oJy5jaGFyLWNhcmQtbmFtZScpO1xuICAgICAgY29uc3QgdHlwZUVsID0gYnRuLnF1ZXJ5U2VsZWN0b3I8SFRNTEVsZW1lbnQ+KCcuY2hhci1jYXJkLXR5cGUnKTtcbiAgICAgIGlmIChuYW1lRWwpIG5hbWVFbC50ZXh0Q29udGVudCA9IHByb2ZpbGUubmFtZUphO1xuICAgICAgaWYgKHR5cGVFbCkge1xuICAgICAgICB0eXBlRWwudGV4dENvbnRlbnQgPSBwcm9maWxlLnR5cGVMYWJlbEphO1xuICAgICAgICB0eXBlRWwuc3R5bGUuYmFja2dyb3VuZCA9IHByb2ZpbGUuYWNjZW50SGV4O1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgZm9yIChjb25zdCBpbWcgb2YgdGhpcy5jaGFyVGh1bWJJbWdzKSB7XG4gICAgICBjb25zdCBpZCA9IGltZy5kYXRhc2V0LnRodW1iIGFzIEJvd2xlcklkO1xuICAgICAgY29uc3QgcHJvZmlsZSA9IENIQVJBQ1RFUlNbaWRdO1xuICAgICAgaWYgKCFwcm9maWxlKSBjb250aW51ZTtcbiAgICAgIGltZy5hbHQgPSBwcm9maWxlLm5hbWVKYTtcbiAgICAgIHRoaXMuYXNzaWduQXNzZXRJbWFnZShpbWcsIHByb2ZpbGUuZXhwcmVzc2lvbnNQYXRoKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IGltZyBvZiB0aGlzLmNoYXJGdWxsYm9keUltZ3MpIHtcbiAgICAgIGNvbnN0IGlkID0gaW1nLmRhdGFzZXQuZnVsbGJvZHkgYXMgQm93bGVySWQ7XG4gICAgICBjb25zdCBwcm9maWxlID0gQ0hBUkFDVEVSU1tpZF07XG4gICAgICBpZiAoIXByb2ZpbGUpIGNvbnRpbnVlO1xuICAgICAgaW1nLmFsdCA9IHByb2ZpbGUubmFtZUphO1xuICAgICAgLy8gT25seSBsb2FkIHRoZSBjdXJyZW50bHkgc2VsZWN0ZWQgY2hhcmFjdGVyJ3MgZnVsbGJvZHkgaW1hZ2UgYXQgYm9vdDsgbG9hZCBvdGhlcnMgb24gZGVtYW5kIHdoZW4gY2xpY2tlZFxuICAgICAgaWYgKGlkID09PSB0aGlzLmFjdGl2ZVBsYXllcklkKSB7XG4gICAgICAgIHRoaXMuYXNzaWduQXNzZXRJbWFnZShpbWcsIHByb2ZpbGUuZnVsbGJvZHlQYXRoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDdXQtaW4gaW1hZ2VzIGFyZSBsb2FkZWQgb24gZGVtYW5kIGluIHByZWxvYWRNYXRjaEN1dElucygpIGZvciB0aGUgMiBhY3RpdmUgcGFydGljaXBhbnRzIG9ubHlcbiAgICBmb3IgKGNvbnN0IGltZyBvZiB0aGlzLmN1dEluSW1ncykge1xuICAgICAgY29uc3QgaWQgPSBpbWcuZGF0YXNldC5jdXRpbiBhcyBCb3dsZXJJZDtcbiAgICAgIGNvbnN0IHByb2ZpbGUgPSBDSEFSQUNURVJTW2lkXTtcbiAgICAgIGlmICghcHJvZmlsZSkgY29udGludWU7XG4gICAgICBpbWcuYWx0ID0gcHJvZmlsZS5uYW1lSmE7XG4gICAgfVxuXG4gICAgdGhpcy5zZXRDaGFyYWN0ZXJTZWxlY3Rpb24odGhpcy5hY3RpdmVQbGF5ZXJJZCk7XG4gIH1cblxuICBwdWJsaWMgc2V0U3RhcnRMb2FkaW5nKGxvYWRpbmc6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBidG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQgfCBudWxsO1xuICAgIGlmICghYnRuKSByZXR1cm47XG4gICAgYnRuLmRpc2FibGVkID0gbG9hZGluZztcbiAgICBidG4udGV4dENvbnRlbnQgPSBsb2FkaW5nID8gJ1x1NkU5Nlx1NTA5OVx1NEUyRFx1MjAyNicgOiAnXHU1QkZFXHU2MjI2XHUzMEI5XHUzMEJGXHUzMEZDXHUzMEM4XHVGRjAxJztcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkTWF0Y2hDdXRJbnMocGxheWVySWQ6IEJvd2xlcklkLCBjcHVJZDogQm93bGVySWQpOiB2b2lkIHtcbiAgICAvLyBFbnN1cmUgYWN0aXZlIG1hdGNoIGN1dC1pbiBpbGx1c3RyYXRpb25zIGFyZSBsb2FkZWQgYW5kIGRlY29kZWQgYmVmb3JlIGZpcnN0IHRocm93XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldDxCb3dsZXJJZD4oW3BsYXllcklkLCBjcHVJZF0pO1xuICAgIGZvciAoY29uc3QgaW1nIG9mIHRoaXMuY3V0SW5JbWdzKSB7XG4gICAgICBjb25zdCBpZCA9IGltZy5kYXRhc2V0LmN1dGluIGFzIEJvd2xlcklkO1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkgY29udGludWU7XG4gICAgICBjb25zdCBwcm9maWxlID0gQ0hBUkFDVEVSU1tpZF07XG4gICAgICBpZiAocHJvZmlsZSkge1xuICAgICAgICB0aGlzLmFzc2lnbkFzc2V0SW1hZ2UoaW1nLCBwcm9maWxlLmZyb250VGhyb3dQYXRoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25TdGFydE1hdGNoKCkpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVtYXRjaCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25SZW1hdGNoKCkpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmV0dXJuLXRpdGxlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vblJldHVyblRvVGl0bGUoKSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1odWQtdGl0bGUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uUmV0dXJuVG9UaXRsZSgpKTtcbiAgICB0aGlzLm11dGVCdG5FbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25Ub2dnbGVNdXRlKCkpO1xuICAgIGZvciAoY29uc3QgYnRuIG9mIHRoaXMucXVhbGl0eUJ0bkVscykge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vblRvZ2dsZVF1YWxpdHkoKSk7XG4gICAgfVxuXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWJvd2xlcl0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgaWQgPSBidG4uZGF0YXNldC5ib3dsZXIgYXMgQm93bGVySWQ7XG4gICAgICAgIHRoaXMuY2Iub25TZWxlY3RCb3dsZXIoaWQpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtZGlmZmljdWx0eV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgbGV2ZWwgPSBidG4uZGF0YXNldC5kaWZmaWN1bHR5IGFzIERpZmZpY3VsdHlMZXZlbDtcbiAgICAgICAgdGhpcy5jYi5vblNlbGVjdERpZmZpY3VsdHkobGV2ZWwpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtaG9va10nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgbW9kZSA9IGJ0bi5kYXRhc2V0Lmhvb2sgYXMgSG9va01vZGU7XG4gICAgICAgIHRoaXMuY2Iub25TZWxlY3RIb29rKG1vZGUpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFpbS1sZWZ0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vbk51ZGdlQWltKC0wLjA3KSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1haW0tcmlnaHQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uTnVkZ2VBaW0oMC4wNykpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdGhyb3ctc3RhcnQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uQWN0aW9uVGFwKCkpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2F1Z2UtdGFwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vbkFjdGlvblRhcCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXREaWZmaWN1bHR5KGxldmVsOiBEaWZmaWN1bHR5TGV2ZWwpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZURpZmZpY3VsdHkgPSBsZXZlbDtcbiAgICBjb25zdCBtZXRhID0gRElGRklDVUxUWV9NRVRBW2xldmVsXTtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtZGlmZmljdWx0eV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBidG4uZGF0YXNldC5kaWZmaWN1bHR5ID09PSBsZXZlbDtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdzZWxlY3RlZCcsIGlzU2VsZWN0ZWQpO1xuICAgICAgYnRuLnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJywgU3RyaW5nKGlzU2VsZWN0ZWQpKTtcbiAgICB9KTtcbiAgICBpZiAodGhpcy5odWREaWZmaWN1bHR5QmFkZ2VFbCkge1xuICAgICAgdGhpcy5odWREaWZmaWN1bHR5QmFkZ2VFbC50ZXh0Q29udGVudCA9IGBcdTk2RTNcdTY2MTNcdTVFQTY6ICR7bWV0YS5sYWJlbEphfWA7XG4gICAgICB0aGlzLmh1ZERpZmZpY3VsdHlCYWRnZUVsLmNsYXNzTmFtZSA9IGBkaWZmLWJhZGdlIGRpZmYtJHtsZXZlbH1gO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRDaGFyYWN0ZXJTZWxlY3Rpb24oYm93bGVySWQ6IEJvd2xlcklkKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVQbGF5ZXJJZCA9IGJvd2xlcklkO1xuICAgIGNvbnN0IHByb2ZpbGUgPSBDSEFSQUNURVJTW2Jvd2xlcklkXTtcblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1ib3dsZXJdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnc2VsZWN0ZWQnLCBidG4uZGF0YXNldC5ib3dsZXIgPT09IGJvd2xlcklkKTtcbiAgICB9KTtcblxuICAgIGZvciAoY29uc3QgaW1nIG9mIHRoaXMuY2hhckZ1bGxib2R5SW1ncykge1xuICAgICAgY29uc3QgaXNNYXRjaCA9IGltZy5kYXRhc2V0LmZ1bGxib2R5ID09PSBib3dsZXJJZDtcbiAgICAgIGltZy5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBpc01hdGNoKTtcbiAgICAgIGlmIChpc01hdGNoKSB7XG4gICAgICAgIGltZy5hbHQgPSBwcm9maWxlLm5hbWVKYTtcbiAgICAgICAgdGhpcy5hc3NpZ25Bc3NldEltYWdlKGltZywgcHJvZmlsZS5mdWxsYm9keVBhdGgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuY2hhckRldGFpbE5hbWUudGV4dENvbnRlbnQgPSBwcm9maWxlLm5hbWVKYTtcbiAgICB0aGlzLmNoYXJEZXRhaWxUeXBlLnRleHRDb250ZW50ID0gcHJvZmlsZS50eXBlTGFiZWxKYTtcbiAgICB0aGlzLmNoYXJEZXRhaWxUeXBlLnN0eWxlLmJhY2tncm91bmQgPSBwcm9maWxlLmFjY2VudEhleDtcbiAgICB0aGlzLmNoYXJEZXRhaWxCYWxsLnRleHRDb250ZW50ID0gYFx1NUMwMlx1NzUyOFx1MzBEQ1x1MzBGQ1x1MzBFQjogJHtwcm9maWxlLmJhbGxMYWJlbEphfWA7XG4gICAgdGhpcy5jaGFyRGV0YWlsVHJhaXRUaXRsZS50ZXh0Q29udGVudCA9IGBcdTcyNzlcdTYwMjdcdUZGMUEke3Byb2ZpbGUudHJhaXRUaXRsZUphfWA7XG4gICAgdGhpcy5jaGFyRGV0YWlsVHJhaXREZXNjLnRleHRDb250ZW50ID0gcHJvZmlsZS50cmFpdERlc2NKYTtcbiAgICB0aGlzLmNoYXJTaG93Y2FzZUVsLnN0eWxlLnNldFByb3BlcnR5KCctLWNoYXItYWNjZW50JywgcHJvZmlsZS5hY2NlbnRIZXgpO1xuICAgIHRoaXMuY2hhclNob3djYXNlRWwuc3R5bGUuc2V0UHJvcGVydHkoJy0tY2hhci1nbG93JywgcHJvZmlsZS5hY2NlbnRHbG93KTtcblxuICAgIHRoaXMuc3RhdFBvd2VyRmlsbC5zdHlsZS50cmFuc2Zvcm0gPSBgc2NhbGVYKCR7KHByb2ZpbGUuc3RhdHMucG93ZXIgKiAwLjIpLnRvRml4ZWQoMil9KWA7XG4gICAgdGhpcy5zdGF0U3BlZWRGaWxsLnN0eWxlLnRyYW5zZm9ybSA9IGBzY2FsZVgoJHsocHJvZmlsZS5zdGF0cy5zcGVlZCAqIDAuMikudG9GaXhlZCgyKX0pYDtcbiAgICB0aGlzLnN0YXRDdXJ2ZUZpbGwuc3R5bGUudHJhbnNmb3JtID0gYHNjYWxlWCgkeyhwcm9maWxlLnN0YXRzLmN1cnZlICogMC4yKS50b0ZpeGVkKDIpfSlgO1xuICAgIHRoaXMuc3RhdENvbnRyb2xGaWxsLnN0eWxlLnRyYW5zZm9ybSA9IGBzY2FsZVgoJHsocHJvZmlsZS5zdGF0cy5jb250cm9sICogMC4yKS50b0ZpeGVkKDIpfSlgO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXRQb3J0cmFpdENoYXJhY3RlcihpbWc6IEhUTUxJbWFnZUVsZW1lbnQsIGJvd2xlcklkOiBCb3dsZXJJZCk6IHZvaWQge1xuICAgIGNvbnN0IHByb2ZpbGUgPSBDSEFSQUNURVJTW2Jvd2xlcklkXTtcbiAgICBpbWcuYWx0ID0gcHJvZmlsZS5uYW1lSmE7XG4gICAgdGhpcy5hc3NpZ25Bc3NldEltYWdlKGltZywgcHJvZmlsZS5leHByZXNzaW9uc1BhdGgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXRQb3J0cmFpdE1vb2QoaW1nOiBIVE1MSW1hZ2VFbGVtZW50LCBtb29kOiBSaXZhbE1vb2QpOiB2b2lkIHtcbiAgICBjb25zdCBpZHggPSBNT09EX0NFTExfSU5ERVhbbW9vZF07XG4gICAgaW1nLnN0eWxlLnRyYW5zZm9ybSA9IGB0cmFuc2xhdGUzZCgtJHtpZHggKiAyNX0lLCAwLCAwKWA7XG4gIH1cblxuICBwdWJsaWMgc2V0TWF0Y2hQYXJ0aWNpcGFudHMocGxheWVySWQ6IEJvd2xlcklkLCBjcHVJZDogQm93bGVySWQpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZVBsYXllcklkID0gcGxheWVySWQ7XG4gICAgdGhpcy5hY3RpdmVDcHVJZCA9IGNwdUlkO1xuICAgIGNvbnN0IHBsYXllciA9IENIQVJBQ1RFUlNbcGxheWVySWRdO1xuICAgIGNvbnN0IGNwdSA9IENIQVJBQ1RFUlNbY3B1SWRdO1xuXG4gICAgdGhpcy5wbGF5ZXJOYW1lRWwudGV4dENvbnRlbnQgPSBgXHUzMDQyXHUzMDZBXHUzMDVGKCR7cGxheWVyLnNob3J0TmFtZUphfSlgO1xuICAgIHRoaXMuY3B1TmFtZUVsLnRleHRDb250ZW50ID0gYCR7Y3B1LnNob3J0TmFtZUphfShDUFUpYDtcbiAgICB0aGlzLnJpdmFsU3BlZWNoTmFtZUVsLnRleHRDb250ZW50ID0gYCR7Y3B1Lm5hbWVKYX1cdUZGMDgke2NwdS50eXBlTGFiZWxKYX1cdUZGMDlgO1xuICAgIHRoaXMucml2YWxTcGVlY2hOYW1lRWwuc3R5bGUuY29sb3IgPSBjcHUuYWNjZW50SGV4O1xuICAgIHRoaXMucml2YWxCb3hFbC5zdHlsZS5ib3JkZXJDb2xvciA9IGNwdS5hY2NlbnRIZXg7XG4gICAgdGhpcy5zZXRQb3J0cmFpdENoYXJhY3Rlcih0aGlzLnJpdmFsUG9ydHJhaXRJbWcsIGNwdUlkKTtcbiAgICB0aGlzLnNldFBvcnRyYWl0Q2hhcmFjdGVyKHRoaXMucmVzdWx0Uml2YWxQb3J0cmFpdEltZywgY3B1SWQpO1xuXG4gICAgLy8gQ29udHJvbC10eXBlIGdldHMgYSB2aXN1YWxseSB3aWRlciBnb2xkZW4gc3dlZXQgc3BvdCBpbmRpY2F0b3Igb24gdGhlIHRpbWluZyBiYXJcbiAgICB0aGlzLnRpbWluZ1RyYWNrRWwuY2xhc3NMaXN0LnRvZ2dsZSgnd2lkZS1zd2VldHNwb3QnLCBwbGF5ZXIudHlwZUlkID09PSAnY29udHJvbCcpO1xuICB9XG5cbiAgcHVibGljIHNldEhvb2tTZWxlY3Rpb24obW9kZTogSG9va01vZGUpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtaG9va10nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdzZWxlY3RlZCcsIGJ0bi5kYXRhc2V0Lmhvb2sgPT09IG1vZGUpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHNldEJlc3RTY29yZShiZXN0OiBudW1iZXIsIHdpbnM6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuYmVzdFNjb3JlRWwudGV4dENvbnRlbnQgPSBgXHUzMENGXHUzMEE0XHUzMEI5XHUzMEIzXHUzMEEyOiAke2Jlc3R9ICAvICBcdTkwMUFcdTdCOTdcdTUyRERcdTUyMjk6ICR7d2luc31cdTUyRERgO1xuICB9XG5cbiAgcHVibGljIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5tdXRlQnRuRWwudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcgXHU2RDg4XHU5N0YzJyA6ICdcdUQ4M0RcdUREMEEgXHU5N0YzXHU1OEYwJztcbiAgfVxuXG4gIHB1YmxpYyBzZXRRdWFsaXR5TW9kZShtb2RlOiBRdWFsaXR5TW9kZSk6IHZvaWQge1xuICAgIGNvbnN0IGxhYmVsID0gbW9kZSA9PT0gJ2xpZ2h0JyA/ICdcdTI2QTEgXHU4RUZEXHU5MUNGJyA6ICdcdTI3MjggXHU2QTE5XHU2RTk2JztcbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLnF1YWxpdHlCdG5FbHMpIHtcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9IGxhYmVsO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRTY3JlZW4oc2NyZWVuOiAndGl0bGUnIHwgJ3BsYXlpbmcnIHwgJ2dhbWVvdmVyJyk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5odWRPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNjcmVlbiAhPT0gJ3BsYXlpbmcnKTtcbiAgICB0aGlzLnJlc3VsdE92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc2NyZWVuICE9PSAnZ2FtZW92ZXInKTtcbiAgICBpZiAoc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuaGlkZVRocm93Q3V0SW4oKTtcbiAgICAgIHRoaXMuaGlkZUNlbGVicmF0aW9uQmFubmVyKCk7XG4gICAgICB0aGlzLmNhbGxvdXRUaW1lciA9IDA7XG4gICAgICB0aGlzLmNhbGxvdXRFbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLnJpdmFsVGltZXIgPSAwO1xuICAgICAgdGhpcy5yaXZhbEJveEVsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0UGhhc2VVSShwaGFzZTogR2FtZVBoYXNlLCBhY3RpdmVUdXJuOiAncGxheWVyJyB8ICdjcHUnLCBmcmFtZUluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBmTnVtID0gTWF0aC5taW4oMTAsIGZyYW1lSW5kZXggKyAxKTtcbiAgICBjb25zdCBwTmFtZSA9IENIQVJBQ1RFUlNbdGhpcy5hY3RpdmVQbGF5ZXJJZF0uc2hvcnROYW1lSmE7XG4gICAgY29uc3QgY05hbWUgPSBDSEFSQUNURVJTW3RoaXMuYWN0aXZlQ3B1SWRdLnNob3J0TmFtZUphO1xuICAgIGlmIChhY3RpdmVUdXJuID09PSAncGxheWVyJykge1xuICAgICAgdGhpcy50dXJuQmFkZ2VFbC50ZXh0Q29udGVudCA9IGBcdTdCMkMke2ZOdW19XHUzMEQ1XHUzMEVDXHUzMEZDXHUzMEUwIFx1MjAxNCBcdTMwNDJcdTMwNkFcdTMwNUYoJHtwTmFtZX0pXHUzMDZFXHUzMEJGXHUzMEZDXHUzMEYzYDtcbiAgICAgIHRoaXMudHVybkJhZGdlRWwuY2xhc3NOYW1lID0gJ3R1cm4tYmFkZ2UgcGxheWVyLXR1cm4nO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnR1cm5CYWRnZUVsLnRleHRDb250ZW50ID0gYFx1N0IyQyR7Zk51bX1cdTMwRDVcdTMwRUNcdTMwRkNcdTMwRTAgXHUyMDE0ICR7Y05hbWV9IChDUFUpIFx1MzA2RVx1MzBCRlx1MzBGQ1x1MzBGM2A7XG4gICAgICB0aGlzLnR1cm5CYWRnZUVsLmNsYXNzTmFtZSA9ICd0dXJuLWJhZGdlIGNwdS10dXJuJztcbiAgICB9XG5cbiAgICB0aGlzLmFpbURvY2tFbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBwaGFzZSAhPT0gJ2FpbWluZycpO1xuICAgIGNvbnN0IHNob3dHYXVnZSA9IHBoYXNlID09PSAncG93ZXInIHx8IHBoYXNlID09PSAncmVsZWFzZSc7XG4gICAgdGhpcy5nYXVnZURvY2tFbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhc2hvd0dhdWdlKTtcblxuICAgIGlmIChwaGFzZSA9PT0gJ3Bvd2VyJykge1xuICAgICAgdGhpcy5nYXVnZVByb21wdEVsLnRleHRDb250ZW50ID0gJ1x1MzBCRlx1MzBDM1x1MzBENyAvIFNQQUNFIFx1MzA2N1x1MzBEMVx1MzBFRlx1MzBGQ1x1NkM3QVx1NUI5QVx1RkYwMSc7XG4gICAgfSBlbHNlIGlmIChwaGFzZSA9PT0gJ3JlbGVhc2UnKSB7XG4gICAgICB0aGlzLmdhdWdlUHJvbXB0RWwudGV4dENvbnRlbnQgPSAnXHU0RTJEXHU1OTJFXHUzMEI0XHUzMEZDXHUzMEVCXHUzMEM5XHUzMDY3XHUzMEVBXHUzMEVBXHUzMEZDXHUzMEI5XHVGRjAxJztcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlR2F1Z2UocG93ZXI6IG51bWJlciwgdGltaW5nUG9zOiBudW1iZXIsIHBoYXNlOiBHYW1lUGhhc2UsIHNwZWVkTXVsdCA9IDEuMCk6IHZvaWQge1xuICAgIGNvbnN0IGNsYW1wZWRQb3dlciA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHBvd2VyKSk7XG4gICAgdGhpcy5wb3dlckZpbGxFbC5zdHlsZS50cmFuc2Zvcm0gPSBgc2NhbGUzZCgke2NsYW1wZWRQb3dlci50b0ZpeGVkKDMpfSwgMSwgMSlgO1xuXG4gICAgY29uc3Qgc3dpbmdEZWcgPSBwaGFzZSA9PT0gJ3Bvd2VyJyA/IC1jbGFtcGVkUG93ZXIgKiA3MiA6IHRpbWluZ1BvcyAqIDQyO1xuICAgIHRoaXMucGVuZHVsdW1Bcm1FbC5zdHlsZS50cmFuc2Zvcm0gPSBgcm90YXRlM2QoMCwgMCwgMSwgJHtzd2luZ0RlZy50b0ZpeGVkKDEpfWRlZylgO1xuXG4gICAgY29uc3Qgb2Zmc2V0UGN0ID0gTWF0aC5tYXgoLTQ4LCBNYXRoLm1pbig0OCwgdGltaW5nUG9zICogNDYpKTtcbiAgICB0aGlzLnRpbWluZ05lZWRsZVdyYXBFbC5zdHlsZS50cmFuc2Zvcm0gPSBgdHJhbnNsYXRlM2QoJHtvZmZzZXRQY3QudG9GaXhlZCgxKX0lLCAwLCAwKWA7XG5cbiAgICBjb25zdCBrbWggPSBNYXRoLnJvdW5kKCgxOCArIGNsYW1wZWRQb3dlciAqIDE5KSAqIHNwZWVkTXVsdCk7XG4gICAgaWYgKGttaCAhPT0gdGhpcy5sYXN0S21oKSB7XG4gICAgICB0aGlzLmxhc3RLbWggPSBrbWg7XG4gICAgICB0aGlzLnNwZWVkUmVhZG91dEVsLnRleHRDb250ZW50ID0gYCR7a21ofSBrbS9oYDtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlU2NvcmVib2FyZChcbiAgICBwbGF5ZXJGcmFtZXM6IEZyYW1lVmlld1tdLFxuICAgIHBsYXllclRvdGFsOiBudW1iZXIsXG4gICAgY3B1RnJhbWVzOiBGcmFtZVZpZXdbXSxcbiAgICBjcHVUb3RhbDogbnVtYmVyLFxuICAgIGFjdGl2ZVR1cm46ICdwbGF5ZXInIHwgJ2NwdScsXG4gICAgY3VycmVudEZyYW1lSWR4OiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5yZW5kZXJGcmFtZVJvdyhcbiAgICAgIHRoaXMucGxheWVyRnJhbWVDZWxscyxcbiAgICAgIHBsYXllckZyYW1lcyxcbiAgICAgIGFjdGl2ZVR1cm4gPT09ICdwbGF5ZXInID8gY3VycmVudEZyYW1lSWR4IDogLTFcbiAgICApO1xuICAgIHRoaXMucmVuZGVyRnJhbWVSb3coXG4gICAgICB0aGlzLmNwdUZyYW1lQ2VsbHMsXG4gICAgICBjcHVGcmFtZXMsXG4gICAgICBhY3RpdmVUdXJuID09PSAnY3B1JyA/IGN1cnJlbnRGcmFtZUlkeCA6IC0xXG4gICAgKTtcbiAgICBjb25zdCBwU3RyID0gU3RyaW5nKHBsYXllclRvdGFsKTtcbiAgICBpZiAodGhpcy5wbGF5ZXJUb3RhbEVsLnRleHRDb250ZW50ICE9PSBwU3RyKSB0aGlzLnBsYXllclRvdGFsRWwudGV4dENvbnRlbnQgPSBwU3RyO1xuICAgIGNvbnN0IGNTdHIgPSBTdHJpbmcoY3B1VG90YWwpO1xuICAgIGlmICh0aGlzLmNwdVRvdGFsRWwudGV4dENvbnRlbnQgIT09IGNTdHIpIHRoaXMuY3B1VG90YWxFbC50ZXh0Q29udGVudCA9IGNTdHI7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckZyYW1lUm93KFxuICAgIGNlbGxzOiBBcnJheTx7IGZyYW1lRWw6IEhUTUxFbGVtZW50OyByb2xsRWxzOiBIVE1MU3BhbkVsZW1lbnRbXTsgY3VtRWw6IEhUTUxFbGVtZW50IH0+LFxuICAgIGZyYW1lczogRnJhbWVWaWV3W10sXG4gICAgYWN0aXZlRnJhbWVJZHg6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDEwOyBpKyspIHtcbiAgICAgIGNvbnN0IGNlbGwgPSBjZWxsc1tpXTtcbiAgICAgIGNvbnN0IGYgPSBmcmFtZXNbaV07XG4gICAgICBpZiAoIWNlbGwgfHwgIWYpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBpc0FjdGl2ZSA9IGkgPT09IGFjdGl2ZUZyYW1lSWR4O1xuICAgICAgY2VsbC5mcmFtZUVsLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGlzQWN0aXZlKTtcblxuICAgICAgZm9yIChsZXQgciA9IDA7IHIgPCBjZWxsLnJvbGxFbHMubGVuZ3RoOyByKyspIHtcbiAgICAgICAgY29uc3Qgc3BhbiA9IGNlbGwucm9sbEVsc1tyXTtcbiAgICAgICAgY29uc3Qgc3ltID0gZi5zeW1ib2xzW3JdID8/ICcnO1xuICAgICAgICBjb25zdCBjbHMgPVxuICAgICAgICAgIHN5bSA9PT0gJ1gnXG4gICAgICAgICAgICA/ICdyb2xsLWNlbGwgc3RyaWtlJ1xuICAgICAgICAgICAgOiBzeW0gPT09ICcvJ1xuICAgICAgICAgICAgICA/ICdyb2xsLWNlbGwgc3BhcmUnXG4gICAgICAgICAgICAgIDogc3ltID09PSAnRydcbiAgICAgICAgICAgICAgICA/ICdyb2xsLWNlbGwgZ3V0dGVyJ1xuICAgICAgICAgICAgICAgIDogc3ltID09PSAnLSdcbiAgICAgICAgICAgICAgICAgID8gJ3JvbGwtY2VsbCBtaXNzJ1xuICAgICAgICAgICAgICAgICAgOiAncm9sbC1jZWxsJztcbiAgICAgICAgaWYgKHNwYW4uY2xhc3NOYW1lICE9PSBjbHMpIHNwYW4uY2xhc3NOYW1lID0gY2xzO1xuICAgICAgICBjb25zdCBuZXh0VGV4dCA9IHN5bSB8fCAnXFx1MDBBMCc7XG4gICAgICAgIGlmIChzcGFuLnRleHRDb250ZW50ICE9PSBuZXh0VGV4dCkgc3Bhbi50ZXh0Q29udGVudCA9IG5leHRUZXh0O1xuICAgICAgfVxuXG4gICAgICBjb25zdCBzY29yZVRleHQgPSBmLmN1bXVsYXRpdmVTY29yZSAhPT0gbnVsbCA/IFN0cmluZyhmLmN1bXVsYXRpdmVTY29yZSkgOiAnJztcbiAgICAgIGlmIChjZWxsLmN1bUVsLnRleHRDb250ZW50ICE9PSBzY29yZVRleHQpIHtcbiAgICAgICAgY2VsbC5jdW1FbC50ZXh0Q29udGVudCA9IHNjb3JlVGV4dDtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2hvd0NhbGxvdXQoXG4gICAgdGV4dDogc3RyaW5nLFxuICAgIHN0eWxlQ2xhc3M6ICdzdHJpa2UnIHwgJ3NwYXJlJyB8ICdndXR0ZXInIHwgJ21pc3MnIHwgJ2luZm8nIHwgJ3Nsb3dtbycsXG4gICAgZHVyYXRpb24gPSAxLjlcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5jYWxsb3V0RWwudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIHRoaXMuY2FsbG91dEVsLmNsYXNzTmFtZSA9IGBkcmFtYXRpYy1jYWxsb3V0IHZpc2libGUgJHtzdHlsZUNsYXNzfWA7XG4gICAgdGhpcy5jYWxsb3V0VGltZXIgPSBkdXJhdGlvbjtcbiAgfVxuXG4gIHB1YmxpYyBzaG93Q2VsZWJyYXRpb25CYW5uZXIoXG4gICAga2luZDogJ3N0cmlrZScgfCAnc3BhcmUnLFxuICAgIHN0cmVhayA9IDEsXG4gICAgYWN0b3JMYWJlbD86IHN0cmluZyxcbiAgICBkdXJhdGlvbiA9IDIuMzVcbiAgKTogdm9pZCB7XG4gICAgLy8gQ2xlYXIgYW55IHBsYWluIGNlbnRlciBjYWxsb3V0IHNvIGl0IG5ldmVyIG92ZXJsYXBzIHRoZSBkcmFtYXRpYyBiYW5uZXJcbiAgICB0aGlzLmNhbGxvdXRUaW1lciA9IDA7XG4gICAgdGhpcy5jYWxsb3V0RWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuXG4gICAgbGV0IGVuVGV4dCA9ICdTVFJJS0UhISc7XG4gICAgbGV0IGphVGV4dCA9ICdcdTMwQjlcdTMwQzhcdTMwRTlcdTMwQTRcdTMwQUZcdUZGMDFcdUZGMDEnO1xuICAgIGxldCBzdWJUZXh0ID0gYWN0b3JMYWJlbCA/IGAke2FjdG9yTGFiZWx9IFx1MjAxNCBQRVJGRUNUIFNUUklLRSFgIDogJ1x1MzBEMVx1MzBGQ1x1MzBENVx1MzBBN1x1MzBBRlx1MzBDOFx1MzBERFx1MzBCMVx1MzBDM1x1MzBDOFx1RkYwMVx1RkYwMSc7XG4gICAgbGV0IHN0eWxlQ2xhc3MgPSAnY2VsLXN0cmlrZSc7XG5cbiAgICBpZiAoa2luZCA9PT0gJ3NwYXJlJykge1xuICAgICAgZW5UZXh0ID0gJ1NQQVJFISEnO1xuICAgICAgamFUZXh0ID0gJ1x1MzBCOVx1MzBEQVx1MzBBMlx1RkYwMVx1RkYwMSc7XG4gICAgICBzdWJUZXh0ID0gYWN0b3JMYWJlbCA/IGAke2FjdG9yTGFiZWx9IFx1MjAxNCBcdTMwQ0FcdTMwQTRcdTMwQjlcdTMwQUJcdTMwRDBcdTMwRkNcdUZGMDFgIDogJ1x1MzBDQVx1MzBBNFx1MzBCOVx1MzBBQlx1MzBEMFx1MzBGQ1x1RkYwMVx1RkYwMSc7XG4gICAgICBzdHlsZUNsYXNzID0gJ2NlbC1zcGFyZSc7XG4gICAgfSBlbHNlIGlmIChzdHJlYWsgPj0gNCkge1xuICAgICAgZW5UZXh0ID0gYCR7c3RyZWFrfS1CQUdHRVIhIWA7XG4gICAgICBqYVRleHQgPSBgJHtzdHJlYWt9XHU5MDIzXHU3RDlBXHUzMEI5XHUzMEM4XHUzMEU5XHUzMEE0XHUzMEFGXHVGRjAxXHVGRjAxYDtcbiAgICAgIHN1YlRleHQgPSBhY3RvckxhYmVsID8gYCR7YWN0b3JMYWJlbH0gXHUzMDRDXHU2QjYyXHUzMDdFXHUzMDg5XHUzMDZBXHUzMDQ0XHVGRjAxYCA6ICdcdTc5NUVcdTMwNENcdTMwNEJcdTMwOEFcdTMwNkVcdTkwMjNcdTdEOUFcdTMwQjlcdTMwQzhcdTMwRTlcdTMwQTRcdTMwQUZcdUZGMDFcdUZGMDEnO1xuICAgICAgc3R5bGVDbGFzcyA9ICdjZWwtdHVya2V5JztcbiAgICB9IGVsc2UgaWYgKHN0cmVhayA9PT0gMykge1xuICAgICAgZW5UZXh0ID0gJ1RVUktFWSEhJztcbiAgICAgIGphVGV4dCA9ICdcdTMwQkZcdTMwRkNcdTMwQURcdTMwRkNcdUZGMDFcdUZGMDEnO1xuICAgICAgc3ViVGV4dCA9IGFjdG9yTGFiZWwgPyBgJHthY3RvckxhYmVsfSBcdTIwMTQgM1x1OTAyM1x1N0Q5QVx1MzBCOVx1MzBDOFx1MzBFOVx1MzBBNFx1MzBBRlx1RkYwMWAgOiAnM1x1OTAyM1x1N0Q5QVx1MzBCOVx1MzBDOFx1MzBFOVx1MzBBNFx1MzBBRlx1OTA1NFx1NjIxMFx1RkYwMVx1RkYwMSc7XG4gICAgICBzdHlsZUNsYXNzID0gJ2NlbC10dXJrZXknO1xuICAgIH0gZWxzZSBpZiAoc3RyZWFrID09PSAyKSB7XG4gICAgICBlblRleHQgPSAnRE9VQkxFISEnO1xuICAgICAgamFUZXh0ID0gJ1x1MzBDMFx1MzBENlx1MzBFQlx1RkYwMVx1RkYwMSc7XG4gICAgICBzdWJUZXh0ID0gYWN0b3JMYWJlbCA/IGAke2FjdG9yTGFiZWx9IFx1MjAxNCAyXHU5MDIzXHU3RDlBXHUzMEI5XHUzMEM4XHUzMEU5XHUzMEE0XHUzMEFGXHVGRjAxYCA6ICcyXHU5MDIzXHU3RDlBXHUzMEI5XHUzMEM4XHUzMEU5XHUzMEE0XHUzMEFGXHVGRjAxXHVGRjAxJztcbiAgICAgIHN0eWxlQ2xhc3MgPSAnY2VsLXN0cmlrZSc7XG4gICAgfVxuXG4gICAgdGhpcy5jZWxFbkVsLnRleHRDb250ZW50ID0gZW5UZXh0O1xuICAgIHRoaXMuY2VsSmFFbC50ZXh0Q29udGVudCA9IGphVGV4dDtcbiAgICB0aGlzLmNlbFN1YkVsLnRleHRDb250ZW50ID0gc3ViVGV4dDtcbiAgICB0aGlzLmNlbEJhbm5lckVsLmNsYXNzTmFtZSA9IGAke3N0eWxlQ2xhc3N9IHZpc2libGUgYW5pbWF0ZS1zbGFtYDtcbiAgICB0aGlzLmNlbFRpbWVyID0gZHVyYXRpb247XG4gIH1cblxuICBwdWJsaWMgaGlkZUNlbGVicmF0aW9uQmFubmVyKCk6IHZvaWQge1xuICAgIHRoaXMuY2VsVGltZXIgPSAwO1xuICAgIHRoaXMuY2VsQmFubmVyRWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScsICdhbmltYXRlLXNsYW0nKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93Uml2YWxSZWFjdGlvbihtb29kOiBSaXZhbE1vb2QsIHRleHQ6IHN0cmluZywgZHVyYXRpb24gPSAzLjYpOiB2b2lkIHtcbiAgICB0aGlzLnNldFBvcnRyYWl0TW9vZCh0aGlzLnJpdmFsUG9ydHJhaXRJbWcsIG1vb2QpO1xuICAgIHRoaXMucml2YWxUZXh0RWwudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIHRoaXMucml2YWxCb3hFbC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5yaXZhbFRpbWVyID0gZHVyYXRpb247XG4gIH1cblxuICAvKipcbiAgICogU2hvd3MgdGhlIGZyb250LWZhY2luZyB0aHJvd2luZyBpbGx1c3RyYXRpb24gKFx1NkI2M1x1OTc2Mlx1MzBBNFx1MzBFOVx1MzBCOVx1MzBDOCkgYXMgYW4gZW5lcmdldGljIHNpZGUgY3V0LWluLlxuICAgKiBQbGF5ZXIgc2xpZGVzIGluIGZyb20gdGhlIGxlZnQ7IENQVSBzbGlkZXMgaW4gZnJvbSB0aGUgcmlnaHQuXG4gICAqL1xuICBwdWJsaWMgc2hvd1Rocm93Q3V0SW4oYm93bGVySWQ6IEJvd2xlcklkLCBpc1BsYXllcjogYm9vbGVhbiwgZHVyYXRpb24gPSAxLjc1KTogdm9pZCB7XG4gICAgaWYgKHRoaXMuY3V0SW5SYWZJZCkge1xuICAgICAgY2FuY2VsQW5pbWF0aW9uRnJhbWUodGhpcy5jdXRJblJhZklkKTtcbiAgICAgIHRoaXMuY3V0SW5SYWZJZCA9IDA7XG4gICAgfVxuICAgIGNvbnN0IHByb2ZpbGUgPSBDSEFSQUNURVJTW2Jvd2xlcklkXTtcbiAgICBmb3IgKGNvbnN0IGltZyBvZiB0aGlzLmN1dEluSW1ncykge1xuICAgICAgY29uc3QgaXNNYXRjaCA9IGltZy5kYXRhc2V0LmN1dGluID09PSBib3dsZXJJZDtcbiAgICAgIGltZy5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBpc01hdGNoKTtcbiAgICAgIGlmIChpc01hdGNoKSB7XG4gICAgICAgIGltZy5hbHQgPSBwcm9maWxlLm5hbWVKYTtcbiAgICAgICAgdGhpcy5hc3NpZ25Bc3NldEltYWdlKGltZywgcHJvZmlsZS5mcm9udFRocm93UGF0aCk7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMuY3V0SW5OYW1lRWwudGV4dENvbnRlbnQgPSBwcm9maWxlLm5hbWVKYTtcbiAgICB0aGlzLmN1dEluUGhyYXNlRWwudGV4dENvbnRlbnQgPSBwcm9maWxlLmN1dEluUGhyYXNlSmE7XG4gICAgdGhpcy5jdXRJbkVsLnN0eWxlLnNldFByb3BlcnR5KCctLWN1dGluLWFjY2VudCcsIHByb2ZpbGUuYWNjZW50SGV4KTtcbiAgICB0aGlzLmN1dEluRWwuc3R5bGUuc2V0UHJvcGVydHkoJy0tY3V0aW4tZ2xvdycsIHByb2ZpbGUuYWNjZW50R2xvdyk7XG5cbiAgICB0aGlzLmN1dEluRWwuY2xhc3NMaXN0LnJlbW92ZSgnY3V0aW4tbGVmdCcsICdjdXRpbi1yaWdodCcsICd2aXNpYmxlJyk7XG4gICAgLy8gRm9yY2Ugc2lkZSBjbGFzcyBiZWZvcmUgcmV2ZWFsaW5nIHNvIHRoZSBzbGlkZS1pbiBkaXJlY3Rpb24gbWF0Y2hlcyB3aXRob3V0IHN5bmNocm9ub3VzIHJlZmxvd1xuICAgIHRoaXMuY3V0SW5FbC5jbGFzc0xpc3QuYWRkKGlzUGxheWVyID8gJ2N1dGluLWxlZnQnIDogJ2N1dGluLXJpZ2h0Jyk7XG4gICAgdGhpcy5jdXRJblRpbWVyID0gZHVyYXRpb247XG4gICAgdGhpcy5jdXRJblJhZklkID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHtcbiAgICAgIHRoaXMuY3V0SW5SYWZJZCA9IDA7XG4gICAgICBpZiAodGhpcy5jdXRJblRpbWVyID4gMCkge1xuICAgICAgICB0aGlzLmN1dEluRWwuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGhpZGVUaHJvd0N1dEluKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmN1dEluUmFmSWQpIHtcbiAgICAgIGNhbmNlbEFuaW1hdGlvbkZyYW1lKHRoaXMuY3V0SW5SYWZJZCk7XG4gICAgICB0aGlzLmN1dEluUmFmSWQgPSAwO1xuICAgIH1cbiAgICB0aGlzLmN1dEluVGltZXIgPSAwO1xuICAgIHRoaXMuY3V0SW5FbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gIH1cblxuICBwdWJsaWMgaXNDdXRJbkFjdGl2ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5jdXRJblRpbWVyID4gMDtcbiAgfVxuXG4gIHB1YmxpYyBzaG93UmVzdWx0U2NyZWVuKFxuICAgIHBsYXllclNjb3JlOiBudW1iZXIsXG4gICAgY3B1U2NvcmU6IG51bWJlcixcbiAgICBwbGF5ZXJTdHJpa2VzOiBudW1iZXIsXG4gICAgcGxheWVyU3BhcmVzOiBudW1iZXIsXG4gICAgY3B1U3RyaWtlczogbnVtYmVyLFxuICAgIGNwdVNwYXJlczogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHBsYXllciA9IENIQVJBQ1RFUlNbdGhpcy5hY3RpdmVQbGF5ZXJJZF07XG4gICAgY29uc3QgY3B1ID0gQ0hBUkFDVEVSU1t0aGlzLmFjdGl2ZUNwdUlkXTtcblxuICAgIHRoaXMuc2V0U2NyZWVuKCdnYW1lb3ZlcicpO1xuICAgIGNvbnN0IGRpZmZMYWJlbCA9IERJRkZJQ1VMVFlfTUVUQVt0aGlzLmFjdGl2ZURpZmZpY3VsdHldLmxhYmVsSmE7XG4gICAgdGhpcy5yZXN1bHRQbGF5ZXJMYWJlbEVsLnRleHRDb250ZW50ID0gYFx1MzA0Mlx1MzA2QVx1MzA1Rlx1RkYwOCR7cGxheWVyLnNob3J0TmFtZUphfVx1RkYwOWA7XG4gICAgdGhpcy5yZXN1bHRDcHVMYWJlbEVsLnRleHRDb250ZW50ID0gYCR7Y3B1LnNob3J0TmFtZUphfSAoQ1BVXHUzMEZCJHtkaWZmTGFiZWx9KWA7XG4gICAgdGhpcy5yZXN1bHRQbGF5ZXJTY29yZUVsLnRleHRDb250ZW50ID0gU3RyaW5nKHBsYXllclNjb3JlKTtcbiAgICB0aGlzLnJlc3VsdENwdVNjb3JlRWwudGV4dENvbnRlbnQgPSBTdHJpbmcoY3B1U2NvcmUpO1xuICAgIHRoaXMucmVzdWx0U3RhdHNFbC50ZXh0Q29udGVudCA9IGBcdTMwNDJcdTMwNkFcdTMwNUY6IFx1MzBCOVx1MzBDOFx1MzBFOVx1MzBBNFx1MzBBRiAke3BsYXllclN0cmlrZXN9XHU1NkRFIC8gXHUzMEI5XHUzMERBXHUzMEEyICR7cGxheWVyU3BhcmVzfVx1NTZERSAgXHVGRjVDICAke2NwdS5zaG9ydE5hbWVKYX06IFx1MzBCOVx1MzBDOFx1MzBFOVx1MzBBNFx1MzBBRiAke2NwdVN0cmlrZXN9XHU1NkRFIC8gXHUzMEI5XHUzMERBXHUzMEEyICR7Y3B1U3BhcmVzfVx1NTZERWA7XG5cbiAgICBsZXQgbW9vZDogUml2YWxNb29kID0gJ2NvbmZpZGVudCc7XG4gICAgbGV0IHF1b3RlID0gJyc7XG4gICAgaWYgKHBsYXllclNjb3JlID4gY3B1U2NvcmUpIHtcbiAgICAgIHRoaXMucmVzdWx0VGl0bGVFbC50ZXh0Q29udGVudCA9ICdcdTUyRERcdTUyMjlcdUZGMDFcdTMwNDJcdTMwNkFcdTMwNUZcdTMwNkVcdTUyRERcdTMwNjFcdUZGMDEnO1xuICAgICAgdGhpcy5yZXN1bHRUaXRsZUVsLmNsYXNzTmFtZSA9ICdyZXN1bHQtdGl0bGUgd2luJztcbiAgICAgIG1vb2QgPSAnZnJ1c3RyYXRlZCc7XG4gICAgICBxdW90ZSA9IGNwdS5xdW90ZXMucGxheWVyV2luO1xuICAgIH0gZWxzZSBpZiAocGxheWVyU2NvcmUgPCBjcHVTY29yZSkge1xuICAgICAgdGhpcy5yZXN1bHRUaXRsZUVsLnRleHRDb250ZW50ID0gYFx1NjU1N1x1NTMxN1x1MjAyNiAke2NwdS5zaG9ydE5hbWVKYX1cdTMwNkVcdTUyRERcdTUyMjlcdUZGMDFgO1xuICAgICAgdGhpcy5yZXN1bHRUaXRsZUVsLmNsYXNzTmFtZSA9ICdyZXN1bHQtdGl0bGUgbG9zZSc7XG4gICAgICBtb29kID0gJ2hhcHB5JztcbiAgICAgIHF1b3RlID0gY3B1LnF1b3Rlcy5jcHVXaW47XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucmVzdWx0VGl0bGVFbC50ZXh0Q29udGVudCA9ICdcdTVGMTVcdTMwNERcdTUyMDZcdTMwNTFcdUZGMDFcdTU5N0RcdTUyRERcdThDQTBcdUZGMDEnO1xuICAgICAgdGhpcy5yZXN1bHRUaXRsZUVsLmNsYXNzTmFtZSA9ICdyZXN1bHQtdGl0bGUgZHJhdyc7XG4gICAgICBtb29kID0gJ3Nob2NrZWQnO1xuICAgICAgcXVvdGUgPSBjcHUucXVvdGVzLmRyYXc7XG4gICAgfVxuXG4gICAgdGhpcy5zZXRQb3J0cmFpdE1vb2QodGhpcy5yZXN1bHRSaXZhbFBvcnRyYWl0SW1nLCBtb29kKTtcbiAgICB0aGlzLnJlc3VsdFJpdmFsUXVvdGVFbC50ZXh0Q29udGVudCA9IGAke2NwdS5uYW1lSmF9XHVGRjFBJHtxdW90ZX1gO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuY2FsbG91dFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5jYWxsb3V0VGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5jYWxsb3V0VGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLmNhbGxvdXRFbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICh0aGlzLmNlbFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5jZWxUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmNlbFRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5jZWxCYW5uZXJFbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJywgJ2FuaW1hdGUtc2xhbScpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy5yaXZhbFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5yaXZhbFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMucml2YWxUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMucml2YWxCb3hFbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICh0aGlzLmN1dEluVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmN1dEluVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5jdXRJblRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5jdXRJbkVsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxZQUFZQSxZQUFXOzs7QUNBdkIsWUFBWUMsWUFBVztBQUN2QixTQUFTLGtCQUFrQjs7O0FDRDNCLFlBQVksV0FBVzs7O0FDbUJoQixJQUFNLHFCQUF5RDtBQUFBLEVBQ3BFLFNBQVM7QUFBQSxJQUNQLElBQUk7QUFBQSxJQUNKLFFBQVE7QUFBQSxJQUNSLGFBQWE7QUFBQSxJQUNiLFFBQVE7QUFBQSxJQUNSLGFBQWE7QUFBQSxJQUNiLGVBQWU7QUFBQSxJQUNmLGNBQWM7QUFBQSxJQUNkLGFBQ0U7QUFBQSxJQUNGLFFBQVE7QUFBQSxJQUNSLGFBQWE7QUFBQSxJQUNiLFdBQVc7QUFBQSxJQUNYLFlBQVk7QUFBQSxJQUNaLGNBQWM7QUFBQSxJQUNkLGdCQUFnQjtBQUFBLElBQ2hCLGlCQUFpQjtBQUFBLElBQ2pCLFFBQVE7QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFVBQVU7QUFBQSxNQUNWLGdCQUFnQjtBQUFBLE1BQ2hCLFdBQVc7QUFBQSxNQUNYLFdBQVc7QUFBQSxNQUNYLFlBQVk7QUFBQSxNQUNaLEtBQUs7QUFBQSxNQUNMLFlBQVksTUFBTTtBQUFBLE1BQ2xCLG9CQUFvQjtBQUFBLElBQ3RCO0FBQUEsSUFDQSxPQUFPLEVBQUUsT0FBTyxHQUFHLE9BQU8sR0FBRyxPQUFPLEdBQUcsU0FBUyxFQUFFO0FBQUEsSUFDbEQsUUFBUTtBQUFBLE1BQ04sYUFBYTtBQUFBLE1BQ2IsV0FBVztBQUFBLE1BQ1gsVUFBVTtBQUFBLE1BQ1YsZUFBZTtBQUFBLE1BQ2YsZ0JBQWdCO0FBQUEsTUFDaEIsZ0JBQWdCO0FBQUEsTUFDaEIsZ0JBQWdCO0FBQUEsSUFDbEI7QUFBQSxJQUNBLFFBQVE7QUFBQSxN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LFlBQUksS0FBSyxXQUFXLFVBQVcsTUFBSyxXQUFXO0FBQy9DLGFBQUssYUFBYTtBQUNsQixhQUFLLHNCQUFzQjtBQUMzQixhQUFLO0FBQUEsVUFDSCxLQUFLO0FBQUEsVUFDQyxpQkFBVSxTQUFTLEtBQUssV0FBVztBQUFBLFVBQ3pDO0FBQUEsVUFDQTtBQUFBLFVBQ0EsS0FBSztBQUFBLFFBQ1A7QUFBQSxNQUNGO0FBQUEsTUFDQSx1QkFBdUIsT0FBMkIsVUFBVSxTQUFTLEdBQUcsV0FBVyxNQUFNO0FBQ3ZGLFlBQUksS0FBSyxXQUFXLFVBQVcsTUFBSyxXQUFXO0FBQy9DLGFBQUssTUFBTSxPQUFPO0FBQ2xCLGFBQUssbUJBQW1CLE1BQU0sUUFBUSxRQUFRO0FBQUEsTUFDaEQ7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGO0FBRUEsSUFBTSxPQUFPLElBQUksZUFBZTtBQUNoQyxLQUFLLEtBQUssRUFBRSxNQUFNLENBQUMsUUFBUTtBQUN6QixVQUFRLE1BQU0sa0NBQWtDLEdBQUc7QUFDckQsQ0FBQzsiLAogICJuYW1lcyI6IFsiVEhSRUUiLCAiVEhSRUUiLCAiVEhSRUUiLCAiYWxwaGEiLCAiVEhSRUUiLCAidHgiLCAiYWltWCIsICJhbmdsZVJhZCIsICJwb3dlciIsICJzcHJlYWQiLCAicmVsZWFzZU9mZnNldCIsICJob29rTW9kZSIsICJiYXNlU3RhcnRYIiwgInN0YXJ0Sml0dGVyIiwgInRhcmdldEppdHRlciIsICJ0YXJnZXRYIl0KfQo=
