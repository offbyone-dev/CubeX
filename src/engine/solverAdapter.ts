import { puzzles } from "cubing/puzzles";
import { KPattern } from "cubing/kpuzzle";
import {
  FACE_COLORS,
  type CubeStickers,
  type Face,
  type StickerColor,
} from "../store/cubeStore";

import { validateCube } from "./cubeValidation";
const FACES: Face[] = [
  "U",
  "R",
  "F",
  "D",
  "L",
  "B",
];

const COLOR_TO_FACE = Object.fromEntries(
  FACES.map((face) => [FACE_COLORS[face], face])
) as Record<Exclude<StickerColor, null>, Face>;

export function cubeXToFacelets(
  stickers: CubeStickers
): string {
  const validation = validateCube(stickers);

  if (!validation.isValid) {
    throw new Error(
      `Cannot convert invalid cube: ${
        validation.errors[0]?.message ??
        "Unknown validation error"
      }`
    );
  }

  return FACES.map((face) =>
    stickers[face]
      .map((color) => {
        if (color === null) {
          throw new Error(
            "Cannot convert missing sticker."
          );
        }

        return COLOR_TO_FACE[color];
      })
      .join("")
  ).join("");
}

export async function createSolvedKPattern(): Promise<KPattern> {
  const kpuzzle = await puzzles["3x3x3"].kpuzzle();

  return kpuzzle.defaultPattern();
}

export async function createKPatternFromMoves(
  moves: string
): Promise<KPattern> {
  const solved = await createSolvedKPattern();

  return solved.applyAlg(moves);
}

type FaceletPosition = {
  face: Face;
  index: number;
};

const EDGE_FACELETS: FaceletPosition[][] = [
  [
    { face: "U", index: 7 },
    { face: "F", index: 1 },
  ], 

  [
    { face: "U", index: 5 },
    { face: "R", index: 1 },
  ], 

  [
    { face: "U", index: 1 },
    { face: "B", index: 1 },
  ], 

  [
    { face: "U", index: 3 },
    { face: "L", index: 1 },
  ], 

  [
    { face: "D", index: 1 },
    { face: "F", index: 7 },
  ], 

  [
    { face: "D", index: 5 },
    { face: "R", index: 7 },
  ], 

  [
    { face: "D", index: 7 },
    { face: "B", index: 7 },
  ], 

  [
    { face: "D", index: 3 },
    { face: "L", index: 7 },
  ], 

  [
    { face: "F", index: 5 },
    { face: "R", index: 3 },
  ], 

  [
    { face: "F", index: 3 },
    { face: "L", index: 5 },
  ], 

  [
    { face: "B", index: 3 },
    { face: "R", index: 5 },
  ], 

  [
    { face: "B", index: 5 },
    { face: "L", index: 3 },
  ], 
];

const CORNER_FACELETS: FaceletPosition[][] = [
  [
    { face: "U", index: 8 },
    { face: "F", index: 2 },
    { face: "R", index: 0 },
  ], 

  [
    { face: "U", index: 2 },
    { face: "R", index: 2 },
    { face: "B", index: 0 },
  ], 

  [
    { face: "U", index: 0 },
    { face: "B", index: 2 },
    { face: "L", index: 0 },
  ], 

  [
    { face: "U", index: 6 },
    { face: "L", index: 2 },
    { face: "F", index: 0 },
  ], 

  [
    { face: "D", index: 2 },
    { face: "F", index: 8 },
    { face: "R", index: 6 },
  ], 

  [
    { face: "D", index: 0 },
    { face: "L", index: 8 },
    { face: "F", index: 6 },
  ], 

  [
    { face: "D", index: 6 },
    { face: "B", index: 8 },
    { face: "L", index: 6 },
  ], 

  [
    { face: "D", index: 8 },
    { face: "R", index: 8 },
    { face: "B", index: 6 },
  ], 
];

function readColors(
  stickers: CubeStickers,
  positions: FaceletPosition[]
): Face[] {
  return positions.map(({ face, index }) => {
    const color = stickers[face][index];

    if (color === null) {
      throw new Error(
        `Missing sticker at ${face}[${index}].`
      );
    }

    return COLOR_TO_FACE[color];
  });
}

function sameColors(
  first: Face[],
  second: Face[]
): boolean {
  return (
    [...first].sort().join("") ===
    [...second].sort().join("")
  );
}

function findPieceIndex(
  colors: Face[],
  mapping: FaceletPosition[][]
): number {
  return mapping.findIndex((candidate) =>
    sameColors(
      colors,
      candidate.map(({ face }) => face)
    )
  );
}

function getCornerOrientation(
  colors: Face[],
  positionIndex: number
): number {
  const orientation = colors.findIndex(
    (color) =>
      color === "U" || color === "D"
  );

  if (orientation === -1) {
    throw new Error(
      "Corner does not contain a U/D sticker."
    );
  }

  const reversedPositions = new Set([
    0, 
    1, 
    2, 
    3, 
  ]);

  if (reversedPositions.has(positionIndex)) {
    return (3 - orientation) % 3;
  }

  return orientation;
}

export function debugCornerMapping(
  stickers: CubeStickers
): void {
  console.log("\n=== CUBEX CORNER DEBUG ===");

  CORNER_FACELETS.forEach(
    (positions, positionIndex) => {
      const colors = readColors(
        stickers,
        positions
      );

      console.log(
        `Corner ${positionIndex}:`,
        positions
          .map(
            ({ face, index }) =>
              `${face}[${index}]`
          )
          .join(", "),
        "=>",
        colors.join("")
      );
    }
  );
}


export async function cubeXToKPattern(
  stickers: CubeStickers
): Promise<KPattern> {
  cubeXToFacelets(stickers);
  const kpuzzle =
    await puzzles["3x3x3"].kpuzzle();

  const solved = kpuzzle.defaultPattern();

  const edgePieces: number[] = [];
  const edgeOrientations: number[] = [];

  const cornerPieces: number[] = [];
  const cornerOrientations: number[] = [];
  for (const positions of EDGE_FACELETS) {
    const colors = readColors(
      stickers,
      positions
    );

    const pieceIndex = findPieceIndex(
      colors,
      EDGE_FACELETS
    );

    if (pieceIndex === -1) {
      throw new Error(
        `Unknown edge piece: ${colors.join("")}`
      );
    }

    edgePieces.push(pieceIndex);

    const expectedColors =
      EDGE_FACELETS[pieceIndex].map(
        ({ face }) => face
      );

    const orientation =
      colors[0] === expectedColors[0]
        ? 0
        : 1;

    edgeOrientations.push(orientation);
  }

  for (
    let positionIndex = 0;
    positionIndex < CORNER_FACELETS.length;
    positionIndex++
  ) {
    const positions =
      CORNER_FACELETS[positionIndex];

    const colors = readColors(
      stickers,
      positions
    );

    const pieceIndex = findPieceIndex(
      colors,
      CORNER_FACELETS
    );

    if (pieceIndex === -1) {
      throw new Error(
        `Unknown corner piece: ${colors.join("")}`
      );
    }

    cornerPieces.push(pieceIndex);

    const orientation = getCornerOrientation(
      colors,
      positionIndex
    );

    cornerOrientations.push(orientation);
  }

  return new KPattern(kpuzzle, {
    EDGES: {
      pieces: edgePieces,
      orientation: edgeOrientations,
    },

    CORNERS: {
      pieces: cornerPieces,
      orientation: cornerOrientations,
    },

    CENTERS: solved.patternData.CENTERS,
  });
}