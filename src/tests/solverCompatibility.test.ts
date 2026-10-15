import { puzzles } from "cubing/puzzles";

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

async function testCompatibility() {
  const kpuzzle =
    await puzzles["3x3x3"].kpuzzle();

  const solvedPattern =
    kpuzzle.defaultPattern();

  const cubeXState = createSolvedCube();

  console.log("=== CUBEX R MOVE ===");

  const cubeXAfterR = applyCubeMove(
    cubeXState,
    "R",
    1
  );

  for (const face of FACES) {
    console.log(
      face,
      cubeXAfterR[face]
    );
  }
   console.log("\n=== CUBEX R MOVE SUMMARY ===");

for (const face of FACES) {
  console.log(
    `${face}: ${cubeXAfterR[face].join(", ")}`
  );
}
  console.log("\n=== CUBING R MOVE ===");

  const cubingAfterR =
    solvedPattern.applyAlg("R");

  console.log(
    JSON.stringify(
      cubingAfterR.patternData,
      null,
      2
    )
  );
}

testCompatibility().catch((error) => {
  console.error(error);
  throw error;
});