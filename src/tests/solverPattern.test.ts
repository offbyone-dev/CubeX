import { puzzles } from "cubing/puzzles";

async function inspectSolverPattern() {
  const kpuzzle = await puzzles["3x3x3"].kpuzzle();

  const solvedPattern = kpuzzle.defaultPattern();

  console.log("=== SOLVED PATTERN ===");

  console.log(
    JSON.stringify(
      solvedPattern.patternData,
      null,
      2
    )
  );

  console.log("\n=== SCRAMBLED PATTERN ===");

  const scrambledPattern =
    solvedPattern.applyAlg("R U R' U'");

  console.log(
    JSON.stringify(
      scrambledPattern.patternData,
      null,
      2
    )
  );

  console.log("\n=== PATTERN STRUCTURE ===");

  console.log(
    Object.keys(solvedPattern.patternData)
  );
}

inspectSolverPattern().catch((error) => {
  console.error(error);
  throw error;
});