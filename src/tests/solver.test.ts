import { puzzles } from "cubing/puzzles";

import {
  experimentalSolve3x3x3IgnoringCenters,
} from "cubing/search";

async function testSolver() {
  console.log("CubeX Solver Test Started...");
  const kpuzzle = await puzzles["3x3x3"].kpuzzle();
  const solvedState = kpuzzle.defaultPattern();
  console.log("Solved cube created.");
  const scrambledState = solvedState.applyAlg(
    "R U R' U'"
  );

  console.log("Scrambled cube created.");
  console.log("Calculating solution...");

  const solution =
    await experimentalSolve3x3x3IgnoringCenters(
      scrambledState
    );

  console.log(
    "Solution:",
    solution.toString()
  );

  const finalState =
    scrambledState.applyAlg(solution);

  const isSolved =
    finalState.isIdentical(solvedState);

  console.log(
    "Cube solved successfully:",
    isSolved
  );

  if (!isSolved) {
    throw new Error(
      "Solver returned an incorrect solution!"
    );
  }

  console.log("CubeX Solver Test PASSED!");
}

testSolver().catch((error) => {
  console.error("CubeX Solver Test FAILED:", error);
  throw error;
});