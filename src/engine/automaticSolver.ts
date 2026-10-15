import {
  experimentalSolve3x3x3IgnoringCenters,
} from "cubing/search";

import { cubeXToKPattern } from "./solverAdapter";
import { applyCubeMove } from "./cubeMoves";
import { validateCube } from "./cubeValidation";

import {
  FACE_COLORS,
  type CubeStickers,
  type Face,
} from "../store/cubeStore";

import type { MoveDirection } from "./cubeMoves";

export type SolutionMove = {
  face: Face;
  direction: MoveDirection;
  notation: string;
};

export type AutomaticSolverResult = {
  solution: string;
  moves: SolutionMove[];
  moveCount: number;
};

const FACES: Face[] = ["U", "R", "F", "D", "L", "B"];

export function parseSolution(
  solution: string
): SolutionMove[] {
  const trimmed = solution.trim();

  if (!trimmed) {
    return [];
  }

  return trimmed.split(/\s+/).map((notation) => {
    const face = notation[0] as Face;

    if (!FACES.includes(face)) {
      throw new Error(
        `Unsupported solution move: ${notation}`
      );
    }

    let direction: MoveDirection = 1;

    if (notation === `${face}'`) {
      direction = -1;
    } else if (notation === `${face}2`) {
      direction = 2;
    } else if (notation !== face) {
      throw new Error(
        `Unsupported solution notation: ${notation}`
      );
    }

    return {
      face,
      direction,
      notation,
    };
  });
}

export function isCubeSolved(
  stickers: CubeStickers
): boolean {
  return FACES.every((face) =>
    stickers[face].every(
      (color) => color === FACE_COLORS[face]
    )
  );
}

export function verifySolution(
  stickers: CubeStickers,
  moves: SolutionMove[]
): boolean {
  let current = stickers;

  for (const move of moves) {
    current = applyCubeMove(
      current,
      move.face,
      move.direction
    );
  }

  return isCubeSolved(current);
}

export async function solveCube(
  stickers: CubeStickers
): Promise<AutomaticSolverResult> {
  const validation = validateCube(stickers);

  if (!validation.isValid) {
    throw new Error(
      `Cannot solve invalid cube: ${
        validation.errors[0]?.message ??
        "Unknown validation error"
      }`
    );
  }
  if (isCubeSolved(stickers)) {
    return {
      solution: "",
      moves: [],
      moveCount: 0,
    };
  }
  const pattern = await cubeXToKPattern(stickers);
  const algorithm =
    await experimentalSolve3x3x3IgnoringCenters(
      pattern
    );

  const solution = algorithm.toString();
  const moves = parseSolution(solution);
  const verified = verifySolution(stickers, moves);

  if (!verified) {
    throw new Error(
      "Solver generated a solution, but CubeX verification failed."
    );
  }
  return {
    solution,
    moves,
    moveCount: moves.length,
  };
}