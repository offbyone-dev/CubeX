import { puzzles } from "cubing/puzzles";
import {
  experimentalSolve3x3x3IgnoringCenters,
} from "cubing/search";

async function test() {
  console.log("\n=== CUBEX AUTOMATIC SOLVER TEST ===");
  const kpuzzle = await puzzles["3x3x3"].kpuzzle();
  const solved = kpuzzle.defaultPattern();
  const scramble = "R U R' U' F2 L D2";
  const scrambled = solved.applyAlg(scramble);
  console.log("Scramble:", scramble);
  console.log("Calculating solution...");
  const solution =
    await experimentalSolve3x3x3IgnoringCenters(scrambled);

  const solutionString = solution.toString();
  console.log("Solution:", solutionString);
  const result = scrambled.applyAlg(solution);

  if (!result.isIdentical(solved)) {
    throw new Error(
      "Solver verification failed: cube is not solved."
    );
  }

  console.log("PASS: Solution verified!");
  console.log("AUTOMATIC SOLVER TEST PASSED!");
}

test().catch((error) => {
  console.error("AUTOMATIC SOLVER TEST FAILED:", error);
  throw error;
});