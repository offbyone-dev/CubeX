import type {
  CubeStickers,
  Face,
  StickerColor,
} from "../store/cubeStore";

import {
  FACE_COLORS,
  faceIndexFromPosition,
} from "../store/cubeStore";


export type ValidationErrorCode =
  | "MISSING_STICKERS"
  | "INVALID_COLOR_COUNT"
  | "INVALID_CENTER"
  | "INVALID_EDGE"
  | "INVALID_CORNER"
  | "INVALID_ORIENTATION"
  | "INVALID_PARITY";

export type ValidationError = {
  code: ValidationErrorCode;
  message: string;
};

export type CubeValidationResult = {
  isValid: boolean;
  errors: ValidationError[];
};

type Vector = [number, number, number];

type Color = Exclude<StickerColor, null>;

type PieceDefinition = {
  name: string;
  faces: Face[];
  position: Vector;
};


const FACES: Face[] = [
  "U",
  "R",
  "F",
  "D",
  "L",
  "B",
];

const COLORS: Color[] = [
  "white",
  "yellow",
  "red",
  "orange",
  "blue",
  "green",
];

const CORNERS: PieceDefinition[] = [
  {
    name: "URF",
    faces: ["U", "R", "F"],
    position: [1, 1, 1],
  },
  {
    name: "UFL",
    faces: ["U", "F", "L"],
    position: [-1, 1, 1],
  },
  {
    name: "ULB",
    faces: ["U", "L", "B"],
    position: [-1, 1, -1],
  },
  {
    name: "UBR",
    faces: ["U", "B", "R"],
    position: [1, 1, -1],
  },
  {
    name: "DFR",
    faces: ["D", "F", "R"],
    position: [1, -1, 1],
  },
  {
    name: "DLF",
    faces: ["D", "L", "F"],
    position: [-1, -1, 1],
  },
  {
    name: "DBL",
    faces: ["D", "B", "L"],
    position: [-1, -1, -1],
  },
  {
    name: "DRB",
    faces: ["D", "R", "B"],
    position: [1, -1, -1],
  },
];

const EDGES: PieceDefinition[] = [
  {
    name: "UR",
    faces: ["U", "R"],
    position: [1, 1, 0],
  },
  {
    name: "UF",
    faces: ["U", "F"],
    position: [0, 1, 1],
  },
  {
    name: "UL",
    faces: ["U", "L"],
    position: [-1, 1, 0],
  },
  {
    name: "UB",
    faces: ["U", "B"],
    position: [0, 1, -1],
  },
  {
    name: "DR",
    faces: ["D", "R"],
    position: [1, -1, 0],
  },
  {
    name: "DF",
    faces: ["D", "F"],
    position: [0, -1, 1],
  },
  {
    name: "DL",
    faces: ["D", "L"],
    position: [-1, -1, 0],
  },
  {
    name: "DB",
    faces: ["D", "B"],
    position: [0, -1, -1],
  },
  {
    name: "FR",
    faces: ["F", "R"],
    position: [1, 0, 1],
  },
  {
    name: "FL",
    faces: ["F", "L"],
    position: [-1, 0, 1],
  },
  {
    name: "BL",
    faces: ["B", "L"],
    position: [-1, 0, -1],
  },
  {
    name: "BR",
    faces: ["B", "R"],
    position: [1, 0, -1],
  },
];

function getPieceColors(
  stickers: CubeStickers,
  piece: PieceDefinition
): StickerColor[] {
  return piece.faces.map((face) => {
    const index = faceIndexFromPosition(
      face,
      piece.position
    );

    return stickers[face][index];
  });
}

function expectedColors(
  piece: PieceDefinition
): Color[] {
  return piece.faces.map(
    (face) => FACE_COLORS[face]
  );
}

function colorKey(
  colors: StickerColor[]
): string {
  return [...colors].sort().join("-");
}

function getPermutationParity(
  permutation: number[]
): number {
  let inversions = 0;

  for (
    let i = 0;
    i < permutation.length;
    i++
  ) {
    for (
      let j = i + 1;
      j < permutation.length;
      j++
    ) {
      if (
        permutation[i] >
        permutation[j]
      ) {
        inversions++;
      }
    }
  }

  return inversions % 2;
}


function validateBasic(
  stickers: CubeStickers
): ValidationError[] {
  const errors: ValidationError[] = [];

  let missingCount = 0;

  const colorCounts: Record<Color, number> = {
    white: 0,
    yellow: 0,
    red: 0,
    orange: 0,
    blue: 0,
    green: 0,
  };

  for (const face of FACES) {
    for (const color of stickers[face]) {
      if (color === null) {
        missingCount++;
      } else {
        colorCounts[color]++;
      }
    }
  }

  if (missingCount > 0) {
    errors.push({
      code: "MISSING_STICKERS",
      message:
        `${missingCount} sticker(s) are missing. ` +
        "Complete all 54 stickers.",
    });
  }

  for (const color of COLORS) {
    if (colorCounts[color] !== 9) {
      errors.push({
        code: "INVALID_COLOR_COUNT",
        message:
          `${color} has ${colorCounts[color]} ` +
          "stickers. Expected exactly 9.",
      });
    }
  }

  for (const face of FACES) {
    if (
      stickers[face][4] !==
      FACE_COLORS[face]
    ) {
      errors.push({
        code: "INVALID_CENTER",
        message:
          `${face} face center must be ` +
          `${FACE_COLORS[face]}.`,
      });
    }
  }

  return errors;
}

function decodeEdges(
  stickers: CubeStickers
): {
  permutation: number[];
  orientations: number[];
  errors: ValidationError[];
} {
  const permutation: number[] = [];
  const orientations: number[] = [];
  const errors: ValidationError[] = [];

  const seen = new Set<number>();

  for (const position of EDGES) {
    const colors = getPieceColors(
      stickers,
      position
    );

    const key = colorKey(colors);

    const pieceIndex = EDGES.findIndex(
      (piece) =>
        colorKey(expectedColors(piece)) ===
        key
    );

    if (pieceIndex === -1) {
      errors.push({
        code: "INVALID_EDGE",
        message:
          `Invalid edge at ${position.name}.`,
      });

      continue;
    }

    if (seen.has(pieceIndex)) {
      errors.push({
        code: "INVALID_EDGE",
        message:
          `Duplicate edge piece: ` +
          `${EDGES[pieceIndex].name}.`,
      });

      continue;
    }

    seen.add(pieceIndex);

    const expected = expectedColors(
      EDGES[pieceIndex]
    );

    const orientation =
      colors[0] === expected[0] &&
      colors[1] === expected[1]
        ? 0
        : 1;

    permutation.push(pieceIndex);
    orientations.push(orientation);
  }

  return {
    permutation,
    orientations,
    errors,
  };
}



function decodeCorners(
  stickers: CubeStickers
): {
  permutation: number[];
  orientations: number[];
  errors: ValidationError[];
} {
  const permutation: number[] = [];
  const orientations: number[] = [];
  const errors: ValidationError[] = [];

  const seen = new Set<number>();

  for (const position of CORNERS) {
    const colors = getPieceColors(
      stickers,
      position
    );

    const key = colorKey(colors);

    const pieceIndex = CORNERS.findIndex(
      (piece) =>
        colorKey(expectedColors(piece)) ===
        key
    );

    if (pieceIndex === -1) {
      errors.push({
        code: "INVALID_CORNER",
        message:
          `Invalid corner at ${position.name}.`,
      });

      continue;
    }

    if (seen.has(pieceIndex)) {
      errors.push({
        code: "INVALID_CORNER",
        message:
          `Duplicate corner piece: ` +
          `${CORNERS[pieceIndex].name}.`,
      });

      continue;
    }

    seen.add(pieceIndex);

    const expected = expectedColors(
      CORNERS[pieceIndex]
    );

    const udColor = expected[0];

    const orientation = colors.findIndex(
      (color) => color === udColor
    );

    if (orientation === -1) {
      errors.push({
        code: "INVALID_CORNER",
        message:
          `Corner orientation could not ` +
          `be determined at ${position.name}.`,
      });

      continue;
    }


    const second =
      colors[(orientation + 1) % 3];

    const third =
      colors[(orientation + 2) % 3];

    if (
      second !== expected[1] ||
      third !== expected[2]
    ) {
      errors.push({
        code: "INVALID_CORNER",
        message:
          `Corner ${position.name} has ` +
          "an impossible sticker orientation.",
      });

      continue;
    }

    permutation.push(pieceIndex);
    orientations.push(orientation);
  }

  return {
    permutation,
    orientations,
    errors,
  };
}


export function validateCube(
  stickers: CubeStickers
): CubeValidationResult {
  const errors = validateBasic(stickers);

  const edges = decodeEdges(stickers);
  const corners = decodeCorners(stickers);

  errors.push(...edges.errors);
  errors.push(...corners.errors);
  if (
    edges.errors.length === 0 &&
    corners.errors.length === 0 &&
    edges.permutation.length === 12 &&
    corners.permutation.length === 8
  ) {
    const edgeOrientationSum =
      edges.orientations.reduce(
        (sum, value) => sum + value,
        0
      );

    if (edgeOrientationSum % 2 !== 0) {
      errors.push({
        code: "INVALID_ORIENTATION",
        message:
          "Invalid edge orientation: " +
          "the cube contains an odd " +
          "number of flipped edges.",
      });
    }

    const cornerOrientationSum =
      corners.orientations.reduce(
        (sum, value) => sum + value,
        0
      );

    if (cornerOrientationSum % 3 !== 0) {
      errors.push({
        code: "INVALID_ORIENTATION",
        message:
          "Invalid corner orientation: " +
          "corner twists do not satisfy " +
          "the cube's orientation rule.",
      });
    }
    
    const edgeParity =
      getPermutationParity(
        edges.permutation
      );

    const cornerParity =
      getPermutationParity(
        corners.permutation
      );

    if (edgeParity !== cornerParity) {
      errors.push({
        code: "INVALID_PARITY",
        message:
          "Invalid permutation parity: " +
          "edge and corner permutations " +
          "do not match.",
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}