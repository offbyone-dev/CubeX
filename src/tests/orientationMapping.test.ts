import { puzzles } from "cubing/puzzles";

const FACES = ["U", "R", "F", "D", "L", "B"] as const;

async function inspectOrientations() {
  const kpuzzle = await puzzles["3x3x3"].kpuzzle();
  const solved = kpuzzle.defaultPattern();
  console.log("=== CUBING ORIENTATION MAPPING ===");
  for (const face of FACES) {
    const moved = solved.applyAlg(face);

    console.log(`\n${face} MOVE`);

    console.log(
      "Edges:",
      moved.patternData.EDGES.orientation
    );

    console.log(
      "Corners:",
      moved.patternData.CORNERS.orientation
    );
  }
}

inspectOrientations().catch((error) => {
  console.error(error);
  throw error;
});