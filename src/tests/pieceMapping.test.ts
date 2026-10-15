import { puzzles } from "cubing/puzzles";

const FACES = ["U", "R", "F", "D", "L", "B"] as const;

async function inspectPieceMapping() {
  const kpuzzle = await puzzles["3x3x3"].kpuzzle();
  const solved = kpuzzle.defaultPattern();
  console.log("=== CUBING PIECE MAPPING ===");

  for (const face of FACES) {
    const moved = solved.applyAlg(face);
    const edgePieces = moved.patternData.EDGES.pieces;
    const cornerPieces = moved.patternData.CORNERS.pieces;
    const movedEdges: number[] = [];
    const movedCorners: number[] = [];

    for (let i = 0; i < edgePieces.length; i++) {
      if (edgePieces[i] !== i) {
        movedEdges.push(i);
      }
    }

    for (let i = 0; i < cornerPieces.length; i++) {
      if (cornerPieces[i] !== i) {
        movedCorners.push(i);
      }
    }

    console.log(`\n${face} FACE`);

    console.log(
      "Moved edge positions:",
      movedEdges.join(", ")
    );

    console.log(
      "Moved corner positions:",
      movedCorners.join(", ")
    );
  }
}

inspectPieceMapping().catch((error) => {
  console.error(error);
  throw error;
});