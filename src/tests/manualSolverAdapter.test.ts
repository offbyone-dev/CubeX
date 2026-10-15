import { cubeXToKPattern } from "../engine/solverAdapter";
import {
  applyCubeMove,
  type MoveDirection,
} from "../engine/cubeMoves";

import {
  FACE_COLORS,
  type CubeStickers,
  type Face,
} from "../store/cubeStore";

import { puzzles } from "cubing/puzzles";


const FACES: Face[] = ["U", "R", "F", "D", "L", "B"];
const DIRECTIONS: MoveDirection[] = [1, -1, 2];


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

function moveNotation(
  face: Face,
  direction: MoveDirection
): string {
  if (direction === -1) {
    return `${face}'`;
  }

  if (direction === 2) {
    return `${face}2`;
  }

  return face;
}


function applyAlgorithm(
  algorithm: string
): CubeStickers {
  let stickers = solvedCube();

  const moves = algorithm.trim().split(/\s+/);
  for (const move of moves) {
    if (!move) continue;
    const face = move[0] as Face;
    if (!FACES.includes(face)) {
      throw new Error(`Unknown move: ${move}`);
    }
    let direction: MoveDirection = 1;
    if (move.endsWith("'")) {
      direction = -1;
    } else if (move.endsWith("2")) {
      direction = 2;
    }
    stickers = applyCubeMove(
      stickers,
      face,
      direction
    );
  }

  return stickers;
}


function randomScramble(length = 25): string {
  const moves: string[] = [];
  let previousFace: Face | null = null;
  for (let i = 0; i < length; i++) {
    const availableFaces = FACES.filter(
      (face) => face !== previousFace
    );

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

    moves.push(moveNotation(face, direction));
    previousFace = face;
  }

  return moves.join(" ");
}


async function test() {
  const kpuzzle = await puzzles["3x3x3"].kpuzzle();
  const solved = kpuzzle.defaultPattern();
  let passed = 0;
  let failed = 0;

  async function checkAlgorithm(
    algorithm: string,
    label: string
  ) {
    try {
      const cubeXState = applyAlgorithm(algorithm);
      const converted =
        await cubeXToKPattern(cubeXState);

      const expected = solved.applyAlg(algorithm);
      if (!converted.isIdentical(expected)) {
        console.error(
          `\nMISMATCH: ${label}`
        );

        console.error(
          "Algorithm:",
          algorithm
        );
        console.error(
          "CubeX EDGES:",
          JSON.stringify(
            converted.patternData.EDGES
          )
        );

        console.error(
          "Expected EDGES:",
          JSON.stringify(
            expected.patternData.EDGES
          )
        );
        console.error(
          "CubeX CORNERS:",
          JSON.stringify(
            converted.patternData.CORNERS
          )
        );

        console.error(
          "Expected CORNERS:",
          JSON.stringify(
            expected.patternData.CORNERS
          )
        );
        failed++;
        return;
      }

      passed++;

      console.log(`PASS: ${label}`);
    } catch (error) {
      failed++;

      console.error(
        `FAIL: ${label}`,
        error
      );
    }
  }

  console.log(
    "\n================================"
  );

  console.log(
    "CUBEX ADVANCED SOLVER ADAPTER TEST"
  );

  console.log(
    "================================\n"
  );

  const convertedSolved =
    await cubeXToKPattern(solvedCube());

  if (!convertedSolved.isIdentical(solved)) {
    throw new Error(
      "Solved conversion failed."
    );
  }

  passed++;

  console.log(
    "PASS: Solved cube conversion"
  );

  console.log("\n--- SINGLE MOVES ---");

  for (const face of FACES) {
    await checkAlgorithm(
      face,
      `${face} move`
    );
  }

  console.log("\n--- INVERSE MOVES ---");

  for (const face of FACES) {
    await checkAlgorithm(
      `${face}'`,
      `${face}' inverse move`
    );
  }

  console.log("\n--- DOUBLE MOVES ---");

  for (const face of FACES) {
    await checkAlgorithm(
      `${face}2`,
      `${face}2 double move`
    );
  }

  console.log(
    "\n--- MULTIPLE MOVE ALGORITHMS ---"
  );

  const algorithms = [
    "R U R' U'",
    "F R U R' U' F'",
    "R U2 R' U' R U' R'",
    "L' U' L U F U F'",
    "R2 U2 F2 D2 L2 B2",
    "F U R U' R' F'",
    "R U R' U R U2 R'",
    "L F R B U D",
    "R2 F' U2 L D' B2",
    "U R F D L B",
  ];

  for (const algorithm of algorithms) {
    await checkAlgorithm(
      algorithm,
      algorithm
    );
  }


  console.log(
    "\n--- RANDOM SCRAMBLE TESTS ---"
  );

  for (let i = 1; i <= 100; i++) {
    const scramble = randomScramble(25);

    await checkAlgorithm(
      scramble,
      `Random scramble ${i}/100`
    );
  }

  console.log(
    "\n================================"
  );

  console.log(
    "FINAL TEST RESULT"
  );

  console.log(
    "================================"
  );

  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${failed}`);

  if (failed > 0) {
    throw new Error(
      `${failed} adapter test(s) failed.`
    );
  }

  console.log(
    "\nALL ADVANCED ADAPTER TESTS PASSED!"
  );
}

test().catch((error) => {
  console.error(
    "\nAdvanced Solver Adapter Test FAILED:",
    error
  );

  throw error;
});