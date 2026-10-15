import {
  createSolvedKPattern,
  createKPatternFromMoves,
} from "../engine/solverAdapter";

async function runTests() {
  console.log("=== KPATTERN ADAPTER TEST ===");
  const solved = await createSolvedKPattern();
  const scrambled = await createKPatternFromMoves(
    "R U R' U'"
  );

  if (scrambled.isIdentical(solved)) {
    throw new Error(
      "Scrambled pattern should not be solved."
    );
  }

  console.log("PASS: Scrambled pattern created");
  const restored = scrambled.applyAlg(
    "U R U' R'"
  );

  if (!restored.isIdentical(solved)) {
    throw new Error(
      "Inverse moves did not restore cube."
    );
  }

  console.log("PASS: Inverse moves restore cube");
  console.log("KPattern Adapter Tests PASSED!");
}

runTests().catch((error) => {
  console.error(error);
  throw error;
});