# ストライクデュエル 3D (Strike Duel 3D) — カスタマイズガイド

ダウンロードしたプロジェクトの**キャラクター説明文・名前・セリフ・画像**を簡単に差し替えられるように設計されています。

---

## 1. キャラクターの名前・説明文・セリフを変える（ビルド不要！）

`assets/characters.json` をメモ帳や VS Code などのテキストエディタで開いて書き換えるだけで、**TypeScript の再ビルドなしで**ゲームに反映されます。

> ※ ローカルで確認する場合は `npx serve .` や `python3 -m http.server` など簡易ローカルサーバー経由で `index.html` を開いてください（`file://` 直接起動時はセキュリティ制限で JSON 読込がスキップされ、内蔵デフォルト値が使われます）。

### 編集できる主な項目 (`assets/characters.json`)

| キー名 | 内容 |
| --- | --- |
| `nameJa` | キャラのフルネーム（選択画面・カットイン・会話欄に表示） |
| `shortNameJa` | 短縮名（スコアボード・ターン表示） |
| `typeLabelJa` | タイプバッジ（例: `コントロール型`） |
| `cutInPhraseJa` | 投球カットイン時の決め台詞（例: `精密リリース！`） |
| `traitTitleJa` | 特性タイトル |
| `traitDescJa` | キャラ選択画面の説明文 |
| `ballLabelJa` | 専用ボール名表示 |
| `accentHex` | テーマカラー（例: `#a78bfa`） |
| `stats` | `power` / `speed` / `curve` / `control`（各 1〜5） |
| `quotes` | 試合開始・ストライク・スペア・ガター・勝敗時のセリフ |

TypeScript ソース側を直接編集してビルドする場合は `src/data/characters.ts` がマスターデータになっています。

---

## 2. キャラクター画像を差し替える

各キャラクターの画像は、以下のフォルダに種類ごとに整理されています。**同じファイル名で透過PNGを上書きするだけ**で差し替え完了です！

```text
assets/sprites/bowlers/
├── classic/   # 蒼井 タクト（コントロール型）
├── crimson/   # 紅城 レイジ（スピード型）
├── rival/     # 豪腕 ケンジ（パワー型）
└── curve/     # 星野 ユナ（カーブ型）
```

各キャラフォルダ内のファイル一覧：

| ファイル名 | 用途 | 推奨サイズ（透過PNG） |
| --- | --- | --- |
| `fullbody.png` | タイトル画面の全身立ち絵 | 約 `300 x 768` px（縦長） |
| `front_throw.png` | 投球時の正面カットインイラスト | 約 `450 x 640` px（縦長） |
| `expressions_4x1.png` | 表情アイコン（横4コマ：自信・喜び・驚き・悔しがり） | `1024 x 256` px（1コマ `256x256`） |
| `idle.png` | レーン上での待機ポーズ（背面） | `256 x 512` または `512 x 512` px |
| `throw_sheet_8x4.png` | 投球アニメーションシート（横8列×縦4行） | `2048 x 1024` px（1コマ `256x256`） |

別のファイル名を使いたい場合は、`assets/characters.json` の `fullbodyPath` / `frontThrowPath` / `expressionsPath` / `sprite.idlePath` / `sprite.throwSheetPath` を変更してください。

---

## 3. ボイス音声を差し替える（任意）

`assets/audio/` にキャラ別のボイスファイルが配置されています（同じファイル名で `.wav` を差し替え可能）：

- `vo_<キャラID>_start.wav`（試合開始）
- `vo_<キャラID>_strike.wav`（ストライク）
- `vo_<キャラID>_shocked.wav`（プレイヤーのストライクに驚く）
- `vo_<キャラID>_taunt.wav`（プレイヤーのガター時の挑発）

---

## English Quick Guide

- **Edit text / stats / quotes without rebuilding:** Edit `assets/characters.json` (master TypeScript defaults live in `src/data/characters.ts`).
- **Swap character art:** Replace the transparent PNGs inside `assets/sprites/bowlers/<id>/` (`classic`, `crimson`, `rival`, `curve`):
  - `fullbody.png` — Character select full-body portrait
  - `front_throw.png` — Side throw cut-in illustration
  - `expressions_4x1.png` — 4-frame horizontal expression strip
  - `idle.png` — Back-view idle sprite on the lane
  - `throw_sheet_8x4.png` — 8x4 back-view throw animation spritesheet (`2048x1024`, 256x256/frame)
