import { puzzles } from "cubing/puzzles";

async function inspectMapping() {
  const kpuzzle = await puzzles["3x3x3"].kpuzzle();

  const solved = kpuzzle.defaultPattern();

  const moves = ["R", "U", "F", "D", "L", "B"];

  for (const move of moves) {
    const moved = solved.applyAlg(move);

    console.log(`\n========== ${move} MOVE ==========`);

    console.log("EDGES:");
    console.log(
      JSON.stringify(moved.patternData.EDGES, null, 2)
    );

    console.log("CORNERS:");
    console.log(
      JSON.stringify(moved.patternData.CORNERS, null, 2)
    );
  }
}

inspectMapping().catch((error) => {
  console.error(error);
  throw error;
});