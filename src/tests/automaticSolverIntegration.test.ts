import {
  solveCube,
  verifySolution,
  isCubeSolved,
} from "../engine/automaticSolver";

import { applyCubeMove } from "../engine/cubeMoves";
import {
  FACE_COLORS,
  type CubeStickers,
  type Face,
} from "../store/cubeStore";

import type { MoveDirection } from "../engine/cubeMoves";
const FACES: Face[] = ["U", "R", "F", "D", "L", "B"];

type TestMove = {
  face: Face;
  direction: MoveDirection;
};


function solvedCube(): CubeStickers {
  return {
    U: Array(9).fill(FACE_COLORS.U),
    R: Array(9).fill(FACE_COLORS.R),
    F: Array(9).fill(FACE_COLORS.F),
    D: Array(9).fill(FACE_COLORS.D),
    L: Array(9).fill(FACE_COLORS.L),
    B: Array(9).fill(FACE_COLORS.B),
  };
}

function applyScramble(
  moves: TestMove[]
): CubeStickers {
  let stickers = solvedCube();
  for (const move of moves) {
    stickers = applyCubeMove(
      stickers,
      move.face,
      move.direction
    );
  }

  return stickers;
}


function randomScramble(length: number): TestMove[] {
  const moves: TestMove[] = [];
  const directions: MoveDirection[] = [1, -1, 2];
  let previousFace: Face | null = null;
  for (let i = 0; i < length; i++) {
    const available = FACES.filter(
      (face) => face !== previousFace
    );

    const face =
      available[Math.floor(Math.random() * available.length)];
    const direction =
      directions[Math.floor(Math.random() * directions.length)];
    moves.push({ face, direction });
    previousFace = face;
  }

  return moves;
}

async function checkScramble(
  label: string,
  moves: TestMove[]
): Promise<void> {
  const scrambled = applyScramble(moves);
  const result = await solveCube(scrambled);

  if (!verifySolution(scrambled, result.moves)) {
    throw new Error(`${label}: solution verification failed.`);
  }
  console.log(
    `PASS: ${label} (${result.moveCount} solution moves)`
  );
}

async function test() {
  console.log("\n=== CUBEX SOLVER INTEGRATION TEST ===");

  const solved = solvedCube();
  const solvedResult = await solveCube(solved);

  if (
    solvedResult.moveCount !== 0 ||
    !isCubeSolved(solved)
  ) {
    throw new Error("Solved cube test failed.");
  }

  console.log("PASS: Already solved cube");
  await checkScramble("Single R move", [
    { face: "R", direction: 1 },
  ]);
  await checkScramble("Multiple moves", [
    { face: "R", direction: 1 },
    { face: "U", direction: 1 },
    { face: "R", direction: -1 },
    { face: "U", direction: -1 },
  ]);
  await checkScramble("Double moves", [
    { face: "F", direction: 2 },
    { face: "L", direction: 2 },
    { face: "D", direction: 2 },
  ]);

  for (let i = 1; i <= 10; i++) {
    await checkScramble(
      `Random scramble ${i}/10`,
      randomScramble(25)
    );
  }
  const invalid = solvedCube();

  invalid.U[0] = null;

  let rejected = false;

  try {
    await solveCube(invalid);
  } catch {
    rejected = true;
  }

  if (!rejected) {
    throw new Error(
      "Invalid cube should have been rejected."
    );
  }

  console.log("PASS: Invalid cube rejected");
  console.log("\n================================");
  console.log("ALL SOLVER INTEGRATION TESTS PASSED!");
  console.log("================================");
}

test().catch((error) => {
  console.error(
    "\nSOLVER INTEGRATION TEST FAILED:",
    error
  );

  throw error;
});