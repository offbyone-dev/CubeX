import type { Face } from "../store/cubeStore";
import type { MoveDirection } from "./cubeMoves";
export type ScrambleMove = {
  face: Face;
  direction: MoveDirection;
};

const FACES: Face[] = [
  "U",
  "D",
  "L",
  "R",
  "F",
  "B",
];

const DIRECTIONS: MoveDirection[] = [
  1,
  -1,
  2,
];

const FACE_AXIS: Record<Face, string> = {
  U: "y",
  D: "y",
  L: "x",
  R: "x",
  F: "z",
  B: "z",
};

export function generateScramble(
  length = 25
): ScrambleMove[] {
  const moves: ScrambleMove[] = [];

  let previousFace: Face | null = null;

  for (let i = 0; i < length; i++) {
    const availableFaces = FACES.filter((face) => {
      if (previousFace === null) return true;

      return (
        FACE_AXIS[face] !==
        FACE_AXIS[previousFace]
      );
    });

    const face =
      availableFaces[
        Math.floor(
          Math.random() * availableFaces.length
        )
      ];

    const direction =
      DIRECTIONS[
        Math.floor(
          Math.random() * DIRECTIONS.length
        )
      ];

    moves.push({
      face,
      direction,
    });

    previousFace = face;
  }

  return moves;
}

export function moveToNotation(
  move: ScrambleMove
): string {
  if (move.direction === -1) {
    return `${move.face}'`;
  }

  if (move.direction === 2) {
    return `${move.face}2`;
  }

  return move.face;
}
export function scrambleToNotation(
  moves: ScrambleMove[]
): string {
  return moves
    .map(moveToNotation)
    .join(" ");
}