import type { FrameView } from './types';

export type RollOutcome = 'strike' | 'spare' | 'gutter' | 'miss' | 'open';

export interface RollRecordResult {
  outcome: RollOutcome;
  frameComplete: boolean;
  gameComplete: boolean;
  needsFullPinReset: boolean;
  pinsKnocked: number;
  strikeStreak: number;
}

/**
 * Pure official 10-frame bowling rules engine (USBC standard).
 * - Frames 1-9: up to 2 rolls; Strike (10 on 1st roll) ends frame, Spare (total 10 on 2nd roll) scores 10 + next 1 roll.
 * - Frame 10: up to 3 rolls; Strike on roll 1 or Spare on rolls 1+2 earns bonus roll(s).
 * - Cumulative frame score displays only when pending bonus rolls have been bowled.
 */
export class BowlingScorecard {
  private rolls: number[] = [];
  private rollGutterFlags: boolean[] = [];
  private frameRollStarts: number[] = [0];
  private currentFrameIndex = 0; // 0..9
  private currentFrameRolls: number[] = [];
  public strikesCount = 0;
  public sparesCount = 0;
  public consecutiveStrikes = 0;

  public reset(): void {
    this.rolls = [];
    this.rollGutterFlags = [];
    this.frameRollStarts = [0];
    this.currentFrameIndex = 0;
    this.currentFrameRolls = [];
    this.strikesCount = 0;
    this.sparesCount = 0;
    this.consecutiveStrikes = 0;
  }

  public getFrameIndex(): number {
    return this.currentFrameIndex;
  }

  public getRollIndexInFrame(): number {
    return this.currentFrameRolls.length;
  }

  public isGameComplete(): boolean {
    return this.currentFrameIndex >= 10;
  }

  public getRemainingPins(): number {
    if (this.isGameComplete()) return 10;
    if (this.currentFrameIndex < 9) {
      if (this.currentFrameRolls.length === 0) return 10;
      return Math.max(0, 10 - this.currentFrameRolls[0]);
    }
    // 10th frame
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

  public recordRoll(rawPinsKnocked: number, isGutter = false): RollRecordResult {
    if (this.isGameComplete()) {
      return {
        outcome: 'open',
        frameComplete: true,
        gameComplete: true,
        needsFullPinReset: true,
        pinsKnocked: 0,
        strikeStreak: this.consecutiveStrikes,
      };
    }

    const maxPossible = this.getRemainingPins();
    const pins = Math.max(0, Math.min(maxPossible, Math.round(rawPinsKnocked)));
    const effectiveGutter = pins === 0 && isGutter;
    const zeroOutcome: RollOutcome = effectiveGutter ? 'gutter' : 'miss';

    this.rolls.push(pins);
    this.rollGutterFlags.push(effectiveGutter);
    this.currentFrameRolls.push(pins);

    let outcome: RollOutcome = 'open';
    let frameComplete = false;
    let needsFullPinReset = false;

    if (this.currentFrameIndex < 9) {
      // Frames 1..9
      if (this.currentFrameRolls.length === 1) {
        if (pins === 10) {
          outcome = 'strike';
          this.strikesCount++;
          frameComplete = true;
          needsFullPinReset = true;
        } else {
          outcome = pins === 0 ? zeroOutcome : 'open';
          frameComplete = false;
          needsFullPinReset = false;
        }
      } else {
        const total = this.currentFrameRolls[0] + pins;
        if (total === 10) {
          outcome = 'spare';
          this.sparesCount++;
        } else {
          outcome = pins === 0 ? zeroOutcome : 'open';
        }
        frameComplete = true;
        needsFullPinReset = true;
      }
    } else {
      // 10th Frame
      const r = this.currentFrameRolls;
      if (r.length === 1) {
        if (pins === 10) {
          outcome = 'strike';
          this.strikesCount++;
          needsFullPinReset = true;
        } else {
          outcome = pins === 0 ? zeroOutcome : 'open';
          needsFullPinReset = false;
        }
        frameComplete = false;
      } else if (r.length === 2) {
        if (r[0] === 10) {
          if (pins === 10) {
            outcome = 'strike';
            this.strikesCount++;
            needsFullPinReset = true;
          } else {
            outcome = pins === 0 ? zeroOutcome : 'open';
            needsFullPinReset = false;
          }
          frameComplete = false;
        } else if (r[0] + r[1] === 10) {
          outcome = 'spare';
          this.sparesCount++;
          needsFullPinReset = true;
          frameComplete = false;
        } else {
          outcome = pins === 0 ? zeroOutcome : 'open';
          frameComplete = true;
          needsFullPinReset = true;
        }
      } else {
        // 3rd roll in 10th frame
        if (pins === 10 && (r[1] === 10 || r[0] + r[1] === 10)) {
          outcome = 'strike';
          this.strikesCount++;
        } else if (r[0] === 10 && r[1] < 10 && r[1] + pins === 10) {
          outcome = 'spare';
          this.sparesCount++;
        } else {
          outcome = pins === 0 ? zeroOutcome : 'open';
        }
        frameComplete = true;
        needsFullPinReset = true;
      }
    }

    if (outcome === 'strike') {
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
      strikeStreak: this.consecutiveStrikes,
    };
  }

  public getFramesView(): FrameView[] {
    const views: FrameView[] = [];
    let runningTotal = 0;
    const zeroSymbol = (rollGlobalIdx: number): string =>
      this.rollGutterFlags[rollGlobalIdx] ? 'G' : '-';

    for (let f = 0; f < 10; f++) {
      const startIdx = this.frameRollStarts[f];
      if (startIdx === undefined || startIdx >= this.rolls.length) {
        views.push({
          frameIndex: f,
          rolls: [],
          symbols: f === 9 ? ['', '', ''] : ['', ''],
          cumulativeScore: null,
          isComplete: false,
        });
        continue;
      }

      const endIdx =
        f < 9 && this.frameRollStarts[f + 1] !== undefined
          ? this.frameRollStarts[f + 1]
          : this.rolls.length;
      const fRolls = this.rolls.slice(startIdx, endIdx);

      if (f < 9) {
        const r0 = fRolls[0];
        const r1 = fRolls[1];
        const isStrike = r0 === 10;
        const isSpare = !isStrike && r1 !== undefined && r0 + r1 === 10;
        const isComplete = isStrike || r1 !== undefined;

        const symbols = ['', ''];
        if (isStrike) {
          symbols[0] = '';
          symbols[1] = 'X';
        } else {
          symbols[0] = r0 === 0 ? zeroSymbol(startIdx) : String(r0);
          if (r1 !== undefined) {
            symbols[1] = isSpare ? '/' : r1 === 0 ? zeroSymbol(startIdx + 1) : String(r1);
          }
        }

        let cum: number | null = null;
        if (isStrike) {
          if (
            this.rolls[startIdx + 1] !== undefined &&
            this.rolls[startIdx + 2] !== undefined
          ) {
            runningTotal += 10 + this.rolls[startIdx + 1] + this.rolls[startIdx + 2];
            cum = runningTotal;
          }
        } else if (isSpare) {
          if (this.rolls[startIdx + 2] !== undefined) {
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
          isComplete,
        });
      } else {
        // 10th Frame
        const r0 = fRolls[0];
        const r1 = fRolls[1];
        const r2 = fRolls[2];
        const symbols = ['', '', ''];

        if (r0 !== undefined) {
          symbols[0] = r0 === 10 ? 'X' : r0 === 0 ? zeroSymbol(startIdx) : String(r0);
        }
        if (r1 !== undefined) {
          if (r0 === 10) {
            symbols[1] = r1 === 10 ? 'X' : r1 === 0 ? zeroSymbol(startIdx + 1) : String(r1);
          } else if (r0 + r1 === 10) {
            symbols[1] = '/';
          } else {
            symbols[1] = r1 === 0 ? zeroSymbol(startIdx + 1) : String(r1);
          }
        }
        if (r2 !== undefined) {
          if (r0 === 10 && r1 === 10) {
            symbols[2] = r2 === 10 ? 'X' : r2 === 0 ? zeroSymbol(startIdx + 2) : String(r2);
          } else if (r0 === 10 && r1 !== undefined && r1 < 10 && r1 + r2 === 10) {
            symbols[2] = '/';
          } else if (r0 !== undefined && r1 !== undefined && r0 + r1 === 10) {
            symbols[2] = r2 === 10 ? 'X' : r2 === 0 ? zeroSymbol(startIdx + 2) : String(r2);
          } else {
            symbols[2] = r2 === 0 ? zeroSymbol(startIdx + 2) : String(r2);
          }
        }

        const isComplete = this.currentFrameIndex >= 10;
        let cum: number | null = null;
        if (isComplete) {
          runningTotal += fRolls.reduce((acc, v) => acc + v, 0);
          cum = runningTotal;
        }

        views.push({
          frameIndex: 9,
          rolls: fRolls,
          symbols,
          cumulativeScore: cum,
          isComplete,
        });
      }
    }

    return views;
  }

  public getTotalScore(): number {
    const views = this.getFramesView();
    let best = 0;
    for (const v of views) {
      if (v.cumulativeScore !== null) {
        best = v.cumulativeScore;
      }
    }
    return best;
  }
}
