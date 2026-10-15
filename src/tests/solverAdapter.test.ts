import { cubeXToFacelets } from "../engine/solverAdapter";

import {
  FACE_COLORS,
  type CubeStickers,
  type Face,
} from "../store/cubeStore";

import { applyCubeMove } from "../engine/cubeMoves";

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

const expectedSolved =
  "UUUUUUUUU" +
  "RRRRRRRRR" +
  "FFFFFFFFF" +
  "DDDDDDDDD" +
  "LLLLLLLLL" +
  "BBBBBBBBB";

console.log("=== SOLVER ADAPTER TEST ===");
const solved = createSolvedCube();

const solvedFacelets = cubeXToFacelets(solved);

if (solvedFacelets !== expectedSolved) {
  throw new Error(
    "Solved cube facelet conversion failed!"
  );
}

console.log("PASS: Solved cube conversion");
if (solvedFacelets.length !== 54) {
  throw new Error(
    "Facelet string must contain 54 characters."
  );
}

console.log("PASS: 54 facelets");
for (const face of FACES) {
  const moved = applyCubeMove(
    createSolvedCube(),
    face,
    1
  );

  const facelets = cubeXToFacelets(moved);

  if (facelets.length !== 54) {
    throw new Error(
      `${face} move conversion failed.`
    );
  }

  console.log(`PASS: ${face} move conversion`);
}

const invalid = createSolvedCube();

invalid.U[0] = "red";

let rejected = false;

try {
  cubeXToFacelets(invalid);
} catch {
  rejected = true;
}

if (!rejected) {
  throw new Error(
    "Invalid cube was not rejected!"
  );
}

console.log("PASS: Invalid cube rejected");
console.log("\nCubeX Solver Adapter Tests PASSED!");