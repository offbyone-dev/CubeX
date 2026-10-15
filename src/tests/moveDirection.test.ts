import { applyCubeMove } from "../engine/cubeMoves";

import {
  FACE_COLORS,
  type CubeStickers,
  type Face,
} from "../store/cubeStore";

const FACES: Face[] = [
  "U",
  "R",
  "F",
  "D",
  "L",
  "B",
];

function createSolvedCube(): CubeStickers {
  return {
    U: Array(9).fill(FACE_COLORS.U),
    R: Array(9).fill(FACE_COLORS.R),
    F: Array(9).fill(FACE_COLORS.F),
    D: Array(9).fill(FACE_COLORS.D),
    L: Array(9).fill(FACE_COLORS.L),
    B: Array(9).fill(FACE_COLORS.B),
  };
}

function getFaceSignature(
  cube: CubeStickers
): string {
  return FACES.map(
    (face) => cube[face].join(",")
  ).join("|");
}

console.log("=== CUBEX MOVE DIRECTION TEST ===");

for (const face of FACES) {
  const solved = createSolvedCube();

  const clockwise = applyCubeMove(
    solved,
    face,
    1
  );

  const counterclockwise = applyCubeMove(
    clockwise,
    face,
    -1
  );

  const restored =
    getFaceSignature(counterclockwise) ===
    getFaceSignature(solved);

  console.log(
    `${face}: clockwise + counterclockwise restores cube = ${restored}`
  );

  if (!restored) {
    throw new Error(
      `${face} move direction is inconsistent!`
    );
  }
}

console.log("CubeX move direction test PASSED!");