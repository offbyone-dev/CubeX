import { applyCubeMove } from "./cubeMoves";

import type { CubeStickers } from "../store/cubeStore";

import type { SolutionMove } from "./automaticSolver";

export type PlaybackStep = {
  index: number;
  stickers: CubeStickers;
  completedMove: SolutionMove | null;
};

function cloneStickers(
  stickers: CubeStickers
): CubeStickers {
  return {
    U: [...stickers.U],
    R: [...stickers.R],
    F: [...stickers.F],
    D: [...stickers.D],
    L: [...stickers.L],
    B: [...stickers.B],
  };
}

export function generatePlaybackSteps(
  initialStickers: CubeStickers,
  moves: SolutionMove[]
): PlaybackStep[] {
  const steps: PlaybackStep[] = [];

  let current = cloneStickers(initialStickers);
  steps.push({
    index: 0,
    stickers: cloneStickers(current),
    completedMove: null,
  });
  for (let i = 0; i < moves.length; i++) {
    const move = moves[i];

    current = applyCubeMove(
      current,
      move.face,
      move.direction
    );

    steps.push({
      index: i + 1,
      stickers: cloneStickers(current),
      completedMove: move,
    });
  }

  return steps;
}

export function getPlaybackStep(
  steps: PlaybackStep[],
  index: number
): PlaybackStep {
  if (steps.length === 0) {
    throw new Error("No playback steps available.");
  }

  const safeIndex = Math.max(
    0,
    Math.min(index, steps.length - 1)
  );

  return steps[safeIndex];
}