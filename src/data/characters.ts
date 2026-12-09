import type { BowlerId, CharacterProfile } from '../types';

/**
 * ============================================================================
 * キャラクターデータ中央管理ファイル (Central Character Configuration)
 * ============================================================================
 * キャラクターの名前・タイプ・説明文・ステータス・セリフ・画像パスをすべて
 * ここで一元管理しています。
 *
 * 【DL後にビルドなしで簡単にカスタマイズする方法】
 *   `assets/characters.json` をテキストエディタで編集し、
 *   `assets/sprites/bowlers/<キャラID>/` 内のPNG画像を差し替えるだけで
 *   ゲームに即座に反映されます！（詳しい手順は README.md を参照）
 *
 * 【TypeScriptソースから編集する場合】
 *   このファイル (`src/data/characters.ts`) を編集して `pf-build` を実行してください。
 * ============================================================================
 */

export const DEFAULT_CHARACTERS: Record<BowlerId, CharacterProfile> = {
  classic: {
    id: 'classic',
    nameJa: '蒼井 タクト',
    shortNameJa: 'タクト',
    typeId: 'control',
    typeLabelJa: 'コントロール型',
    cutInPhraseJa: '精密リリース！',
    traitTitleJa: '精密コントロール',
    traitDescJa:
      '振り子＆リリースゲージが緩やかで中央ゴールドを狙いやすく、投球ブレも最小限。安定感抜群の精密派！',
    ballId: 'amethyst',
    ballLabelJa: 'ギャラクシー（15ポンド）',
    accentHex: '#a78bfa',
    accentGlow: 'rgba(167, 139, 250, 0.45)',
    fullbodyPath: 'assets/sprites/bowlers/classic/fullbody.png',
    frontThrowPath: 'assets/sprites/bowlers/classic/front_throw.png',
    expressionsPath: 'assets/sprites/bowlers/classic/expressions_4x1.png',
    sprite: {
      folder: 'assets/sprites/bowlers/classic',
      idlePath: 'assets/sprites/bowlers/classic/idle.png',
      throwSheetPath: 'assets/sprites/bowlers/classic/throw_sheet_8x4.png',
      sheetCols: 8,
      sheetRows: 4,
      frameCount: 29,
      fps: 12,
      idleAspect: 256 / 512,
      spriteHeightMeters: 1.72,
    },
    stats: { power: 3, speed: 3, curve: 3, control: 5 },
    traits: {
      ballDensity: 1250,
      speedMult: 0.96,
      hookMult: 1.0,
      backendStartZ: -9.5,
      gaugeSpeedMult: 0.78,
      releaseErrMult: 0.58,
      pinImpactBoost: 1.0,
    },
    quotes: {
      start: '「落ち着いた勝負をしよう。僕のコントロール、見せてあげるよ。」',
      playerStrike: '「なっ…そのコースを完璧に通すなんて！」',
      playerSpare: '「見事なスペアカバーだね。油断できないな。」',
      playerGutter: '「おっと、少し力みすぎたみたいだね。」',
      playerMiss: '「惜しい、ピンを外したね。次は冷静にいこう。」',
      cpuStrike: '「計算通り！完璧なポケットだ。」',
      cpuSpare: '「よし、狙い通りにしっかり拾えたよ。」',
      cpuGutter: '「しまった…リリースが少し早すぎたか！」',
      cpuMiss: '「うっ、ピンをかすめたか…惜しいミスだ。」',
      cpuLowFrame: '「うーん、レーンのオイル変化を読み違えたな…」',
      playerWin: '「完敗だよ。キミの安定感、本当に見事だった！」',
      cpuWin: '「僕の勝ちだね。いい勝負だった、また挑戦してくれよ。」',
      draw: '「同点とは…！お互いに一歩も譲らない名勝負だったね！」',
    },
  },
  crimson: {
    id: 'crimson',
    nameJa: '紅城 レイジ',
    shortNameJa: 'レイジ',
    typeId: 'speed',
    typeLabelJa: 'スピード型',
    cutInPhraseJa: '剛速ストレート！',
    traitTitleJa: '最速ブレイク',
    traitDescJa:
      '全キャラ最速の剛速球と鋭いキレが武器。高速スイングを制してピンを一気に吹き飛ばす速攻ストライカー！',
    ballId: 'sapphire',
    ballLabelJa: 'サファイア（14.5ポンド）',
    accentHex: '#38bdf8',
    accentGlow: 'rgba(56, 189, 248, 0.45)',
    fullbodyPath: 'assets/sprites/bowlers/crimson/fullbody.png',
    frontThrowPath: 'assets/sprites/bowlers/crimson/front_throw.png',
    expressionsPath: 'assets/sprites/bowlers/crimson/expressions_4x1.png',
    sprite: {
      folder: 'assets/sprites/bowlers/crimson',
      idlePath: 'assets/sprites/bowlers/crimson/idle.png',
      throwSheetPath: 'assets/sprites/bowlers/crimson/throw_sheet_8x4.png',
      sheetCols: 8,
      sheetRows: 4,
      frameCount: 29,
      fps: 12,
      idleAspect: 512 / 512,
      spriteHeightMeters: 1.72,
    },
    stats: { power: 4, speed: 5, curve: 3, control: 3 },
    traits: {
      ballDensity: 1210,
      speedMult: 1.16,
      hookMult: 0.95,
      backendStartZ: -10.5,
      gaugeSpeedMult: 1.12,
      releaseErrMult: 1.04,
      pinImpactBoost: 1.06,
    },
    quotes: {
      start: '「ついてこられるか？俺の剛速球を見せてやる。」',
      playerStrike: '「ほう…やるじゃないか！面白くなってきたぜ！」',
      playerSpare: '「チッ、粘るな。悪くないカバーだ。」',
      playerGutter: '「甘いな。その程度じゃ俺には勝てないぜ。」',
      playerMiss: '「フッ、外したな。狙いが甘かったぜ。」',
      cpuStrike: '「フッ、スピードで粉砕だ！」',
      cpuSpare: '「この程度、造作もない。」',
      cpuGutter: '「クソッ…力みすぎたか！」',
      cpuMiss: '「チッ…抜けたか！」',
      cpuLowFrame: '「チッ、ピンが粘りやがったな…」',
      playerWin: '「…認めるよ、お前の勝ちだ。次はもっと速い球で決める。」',
      cpuWin: '「フッ、俺のスピードには追いつけなかったな。再戦はいつでも受けてやる。」',
      draw: '「引き分けか…面白い。決着は次のゲームでつけようぜ。」',
    },
  },
  rival: {
    id: 'rival',
    nameJa: '豪腕 ケンジ',
    shortNameJa: 'ケンジ',
    typeId: 'power',
    typeLabelJa: 'パワー型',
    cutInPhraseJa: '豪腕ストライク！',
    traitTitleJa: 'ヘビーピンキャリー',
    traitDescJa:
      '16ポンド級の重量ボールで強烈なピンアクション！多少のズレも圧倒的なパワーで弾き飛ばす豪腕派！',
    ballId: 'emerald',
    ballLabelJa: 'エメラルド（16ポンド）',
    accentHex: '#2ec4b6',
    accentGlow: 'rgba(46, 196, 182, 0.45)',
    fullbodyPath: 'assets/sprites/bowlers/rival/fullbody.png',
    frontThrowPath: 'assets/sprites/bowlers/rival/front_throw.png',
    expressionsPath: 'assets/sprites/bowlers/rival/expressions_4x1.png',
    sprite: {
      folder: 'assets/sprites/bowlers/rival',
      idlePath: 'assets/sprites/bowlers/rival/idle.png',
      throwSheetPath: 'assets/sprites/bowlers/rival/throw_sheet_8x4.png',
      sheetCols: 8,
      sheetRows: 4,
      frameCount: 28,
      fps: 12,
      idleAspect: 256 / 512,
      spriteHeightMeters: 1.76,
      throwEndFrame: 22,
    },
    stats: { power: 5, speed: 4, curve: 2, control: 3 },
    traits: {
      ballDensity: 1580,
      speedMult: 1.04,
      hookMult: 0.92,
      backendStartZ: -9.8,
      gaugeSpeedMult: 1.03,
      releaseErrMult: 1.08,
      pinImpactBoost: 1.28,
    },
    quotes: {
      start: '「勝負だ！俺の豪腕ストライク、見せてやるぜ！」',
      playerStrike: '「うわっ、マジかよ！？完璧なポケットじゃないか！」',
      playerSpare: '「くっ、しぶといな！ちゃんと拾ってくるか！」',
      playerGutter: '「おっと、ガターか？緊張してるのかよ！」',
      playerMiss: '「おっと、ミスか！ピンを素通りしちまったな！」',
      cpuStrike: '「よっしゃあ！これが俺の実力だぜ！」',
      cpuSpare: '「ふぅ、きっちりカバーしたぜ！」',
      cpuGutter: '「なっ…！？手が滑っただけだぞ！」',
      cpuMiss: '「うわっ、ピンを外しちまった…！」',
      cpuLowFrame: '「ちくしょう…レーンのオイルが読めなかった！」',
      playerWin: '「くそっ、完全にやられたぜ…！次は絶対リベンジしてやるからな！」',
      cpuWin: '「ははっ！俺の勝ちだぜ！悔しかったらもう一戦どうだ？」',
      draw: '「マジかよ、同点！？最高に熱い勝負だったぜ！」',
    },
  },
  curve: {
    id: 'curve',
    nameJa: '星野 ユナ',
    shortNameJa: 'ユナ',
    typeId: 'curve',
    typeLabelJa: 'カーブ型',
    cutInPhraseJa: '魔球カーブ！',
    traitTitleJa: '高回転フック',
    traitDescJa:
      '強烈なスピンでレーン奥から大きく曲がり込む魔球カーブ！深いポケット角度でストライクを量産する技巧派！',
    ballId: 'ruby',
    ballLabelJa: 'ルビー（14ポンド）',
    accentHex: '#ff4d6d',
    accentGlow: 'rgba(255, 77, 109, 0.45)',
    fullbodyPath: 'assets/sprites/bowlers/curve/fullbody.png',
    frontThrowPath: 'assets/sprites/bowlers/curve/front_throw.png',
    expressionsPath: 'assets/sprites/bowlers/curve/expressions_4x1.png',
    sprite: {
      folder: 'assets/sprites/bowlers/curve',
      idlePath: 'assets/sprites/bowlers/curve/idle.png',
      throwSheetPath: 'assets/sprites/bowlers/curve/throw_sheet_8x4.png',
      sheetCols: 8,
      sheetRows: 4,
      frameCount: 27,
      fps: 12,
      idleAspect: 256 / 512,
      spriteHeightMeters: 1.66,
      throwEndFrame: 22,
    },
    stats: { power: 3, speed: 3, curve: 5, control: 4 },
    traits: {
      ballDensity: 1220,
      speedMult: 0.95,
      hookMult: 1.65,
      backendStartZ: -8.0,
      gaugeSpeedMult: 0.95,
      releaseErrMult: 0.94,
      pinImpactBoost: 1.04,
    },
    quotes: {
      start: '「よろしくね！わたしの華麗なカーブ、見とれちゃダメだよ？」',
      playerStrike: '「えっ、すごーい！負けてられないね！」',
      playerSpare: '「おっ、ナイススペア！やるじゃん！」',
      playerGutter: '「あらら、ガター？リラックス、リラックス！」',
      playerMiss: '「あちゃー、惜しいミス！ピンを避けちゃったね！」',
      cpuStrike: '「やったぁ！完璧なフックでストライク！」',
      cpuSpare: '「ふふっ、バッチリ回収完了！」',
      cpuGutter: '「きゃっ！？曲がりすぎちゃったかも！」',
      cpuMiss: '「えーっ、ピンをすり抜けちゃったよ〜！」',
      cpuLowFrame: '「むぅ〜、あと一本だったのに悔しいなぁ！」',
      playerWin: '「負けちゃった〜！でもすっごく楽しかったよ、また勝負しよっ！」',
      cpuWin: '「やったぁ、わたしの勝ち！カーブのキレ、バッチリだったでしょ？」',
      draw: '「わぁ、ぴったり同点！すごい接戦だったね！」',
    },
  },
};

function cloneCharacter(c: CharacterProfile): CharacterProfile {
  return {
    ...c,
    sprite: { ...c.sprite },
    stats: { ...c.stats },
    traits: { ...c.traits },
    quotes: { ...c.quotes },
  };
}

/**
 * Runtime character roster. Starts with DEFAULT_CHARACTERS and merges
 * any user edits from `assets/characters.json` on boot.
 */
export const CHARACTERS: Record<BowlerId, CharacterProfile> = {
  classic: cloneCharacter(DEFAULT_CHARACTERS.classic),
  crimson: cloneCharacter(DEFAULT_CHARACTERS.crimson),
  rival: cloneCharacter(DEFAULT_CHARACTERS.rival),
  curve: cloneCharacter(DEFAULT_CHARACTERS.curve),
};

interface ExternalCharacterFile {
  characters?: Partial<Record<BowlerId, Partial<CharacterProfile>>>;
}

/**
 * Loads `assets/characters.json` at startup so creators who download the game
 * can edit character names, descriptions, stats, quotes, and image paths
 * directly in JSON without rebuilding TypeScript.
 */
export async function loadExternalCharactersConfig(): Promise<void> {
  try {
    const res = await fetch('assets/characters.json', { cache: 'no-cache' });
    if (!res.ok) return;
    const data = (await res.json()) as ExternalCharacterFile;
    if (!data?.characters || typeof data.characters !== 'object') return;

    const ids: BowlerId[] = ['classic', 'crimson', 'rival', 'curve'];
    for (const id of ids) {
      const override = data.characters[id];
      if (!override || typeof override !== 'object') continue;
      const target = CHARACTERS[id];

      if (typeof override.nameJa === 'string') target.nameJa = override.nameJa;
      if (typeof override.shortNameJa === 'string') target.shortNameJa = override.shortNameJa;
      if (typeof override.typeLabelJa === 'string') target.typeLabelJa = override.typeLabelJa;
      if (typeof override.cutInPhraseJa === 'string') target.cutInPhraseJa = override.cutInPhraseJa;
      if (typeof override.traitTitleJa === 'string') target.traitTitleJa = override.traitTitleJa;
      if (typeof override.traitDescJa === 'string') target.traitDescJa = override.traitDescJa;
      if (typeof override.ballLabelJa === 'string') target.ballLabelJa = override.ballLabelJa;
      if (typeof override.accentHex === 'string') target.accentHex = override.accentHex;
      if (typeof override.accentGlow === 'string') target.accentGlow = override.accentGlow;
      const rawBase = ['assets', 'sprites', 'bowlers', id].join('/');
      if (typeof override.fullbodyPath === 'string' && override.fullbodyPath !== `${rawBase}/fullbody.png`) {
        target.fullbodyPath = override.fullbodyPath;
      }
      if (typeof override.frontThrowPath === 'string' && override.frontThrowPath !== `${rawBase}/front_throw.png`) {
        target.frontThrowPath = override.frontThrowPath;
      }
      if (typeof override.expressionsPath === 'string' && override.expressionsPath !== `${rawBase}/expressions_4x1.png`) {
        target.expressionsPath = override.expressionsPath;
      }

      if (override.stats && typeof override.stats === 'object') {
        target.stats = { ...target.stats, ...override.stats };
      }
      if (override.traits && typeof override.traits === 'object') {
        target.traits = { ...target.traits, ...override.traits };
      }
      if (override.quotes && typeof override.quotes === 'object') {
        target.quotes = { ...target.quotes, ...override.quotes };
      }
      if (override.sprite && typeof override.sprite === 'object') {
        const nextSprite: Partial<CharacterProfile['sprite']> = { ...override.sprite };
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
    // Safe fallback to bundled DEFAULT_CHARACTERS (e.g. file:// or restricted preview)
  }
}
