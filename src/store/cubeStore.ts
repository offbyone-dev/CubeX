import { create } from "zustand";

import { getCubeState } from "../engine/cubeStates";

import {
  applyCubeMove,
  type MoveDirection,
} from "../engine/cubeMoves";

import {
  generateScramble,
  type ScrambleMove,
} from "../engine/scramble";
export type Face = "U" | "R" | "F" | "D" | "L" | "B";

export type StickerColor =
  | "white"
  | "yellow"
  | "red"
  | "orange"
  | "blue"
  | "green"
  | null;

export type CubeStickers = Record<Face, StickerColor[]>;

export type CubePreset = "scrambled" | "solved";

export type MoveSource =
  | "manual"
  | "scramble"
  | "undo"
  | "redo";

export type QueuedMove = {
  id: number;
  face: Face;
  direction: MoveDirection;
  source: MoveSource;
};

type Vector = [number, number, number];

export const FACE_COLORS: Record<
  Face,
  Exclude<StickerColor, null>
> = {
  U: "white",
  R: "red",
  F: "green",
  D: "yellow",
  L: "orange",
  B: "blue",
};

export const COLOR_HEX: Record<
  Exclude<StickerColor, null>,
  string
> = {
  white: "#F5F5F5",
  yellow: "#FFD500",
  red: "#E53945",
  orange: "#FF851B",
  blue: "#2563EB",
  green: "#19B87B",
};

const FACE_NORMALS: Record<Face, Vector> = {
  U: [0, 1, 0],
  R: [1, 0, 0],
  F: [0, 0, 1],
  D: [0, -1, 0],
  L: [-1, 0, 0],
  B: [0, 0, -1],
};

function vectorKey(vector: Vector): string {
  return vector.join(",");
}

function dot(a: Vector, b: Vector): number {
  return (
    a[0] * b[0] +
    a[1] * b[1] +
    a[2] * b[2]
  );
}

const FACE_BASIS: Record<
  Face,
  {
    right: Vector;
    up: Vector;
  }
> = {
  U: {
    right: [1, 0, 0],
    up: [0, 0, -1],
  },

  R: {
    right: [0, 0, -1],
    up: [0, 1, 0],
  },

  F: {
    right: [1, 0, 0],
    up: [0, 1, 0],
  },

  D: {
    right: [1, 0, 0],
    up: [0, 0, 1],
  },

  L: {
    right: [0, 0, 1],
    up: [0, 1, 0],
  },

  B: {
    right: [-1, 0, 0],
    up: [0, 1, 0],
  },
};

export function faceIndexFromPosition(
  face: Face,
  position: Vector
): number {
  const { right, up } = FACE_BASIS[face];

  const column = dot(position, right) + 1;
  const row = 1 - dot(position, up);

  return row * 3 + column;
}

export function faceFromNormal(
  normal: Vector
): Face {
  const key = vectorKey(normal);

  for (const face of Object.keys(FACE_NORMALS) as Face[]) {
    if (vectorKey(FACE_NORMALS[face]) === key) {
      return face;
    }
  }

  throw new Error(`Unknown face normal: ${key}`);
}

function createEmptyStickers(): CubeStickers {
  return {
    U: Array(9).fill(null),
    R: Array(9).fill(null),
    F: Array(9).fill(null),
    D: Array(9).fill(null),
    L: Array(9).fill(null),
    B: Array(9).fill(null),
  };
}

function createSolvedStickers(): CubeStickers {
  return {
    U: Array(9).fill("white"),
    R: Array(9).fill("red"),
    F: Array(9).fill("green"),
    D: Array(9).fill("yellow"),
    L: Array(9).fill("orange"),
    B: Array(9).fill("blue"),
  };
}
function createScrambledStickers(): CubeStickers {
  const stickers = createEmptyStickers();

  const cubies = getCubeState("scrambled");

  const originalFaces: Face[] = [
    "U",
    "R",
    "F",
    "D",
    "L",
    "B",
  ];

  for (const cubie of cubies) {
    const home = cubie.id
      .split(",")
      .map(Number) as Vector;

    for (const originalFace of originalFaces) {
      const originalNormal =
        FACE_NORMALS[originalFace];

      if (dot(home, originalNormal) !== 1) {
        continue;
      }

      const [nx, ny, nz] = originalNormal;

      const { x, y, z } = cubie.orientation;

      const currentNormal: Vector = [
        x[0] * nx + y[0] * ny + z[0] * nz,
        x[1] * nx + y[1] * ny + z[1] * nz,
        x[2] * nx + y[2] * ny + z[2] * nz,
      ];

      const currentFace =
        faceFromNormal(currentNormal);

      const index = faceIndexFromPosition(
        currentFace,
        cubie.position
      );

      stickers[currentFace][index] =
        FACE_COLORS[originalFace];
    }
  }

  return stickers;
}

function inverseDirection(
  direction: MoveDirection
): MoveDirection {
  if (direction === 1) return -1;
  if (direction === -1) return 1;
  return 2;
}

function createQueuedMove(
  face: Face,
  direction: MoveDirection,
  source: MoveSource
): QueuedMove {
  return {
    id: ++nextMoveId,
    face,
    direction,
    source,
  };
}

function isCubeBusy(state: {
  isAnimating: boolean;
  activeMove: QueuedMove | null;
  moveQueue: QueuedMove[];
}): boolean {
  return (
    state.isAnimating ||
    state.activeMove !== null ||
    state.moveQueue.length > 0
  );
}

type CubeStore = {
  stickers: CubeStickers;

  selectedFace: Face;
  selectedColor: Exclude<StickerColor, null>;

  isAnimating: boolean;
  activeMove: QueuedMove | null;
  moveQueue: QueuedMove[];

  moveHistory: ScrambleMove[];
  redoStack: ScrambleMove[];
  lastScramble: ScrambleMove[];

  setSelectedFace: (face: Face) => void;

  setSelectedColor: (
    color: Exclude<StickerColor, null>
  ) => void;

  paintSticker: (
    face: Face,
    index: number
  ) => void;

  clearFace: (face: Face) => void;

  resetCube: (
    preset?: CubePreset
  ) => void;
  rotateFace: (
    face: Face,
    direction?: MoveDirection
  ) => void;

  setIsAnimating: (value: boolean) => void;

  queueMove: (
    face: Face,
    direction?: MoveDirection
  ) => void;

  startNextMove: () => void;

  completeMove: () => void;
  scrambleCube: (length?: number) => void;

  undoMove: () => void;

  redoMove: () => void;
};

let nextMoveId = 0;

export const useCubeStore = create<CubeStore>((set, get) => ({

  stickers: createScrambledStickers(),

  selectedFace: "U",

  selectedColor: "white",

  isAnimating: false,

  activeMove: null,

  moveQueue: [],

  moveHistory: [],

  redoStack: [],

  lastScramble: [],

  setSelectedFace: (face) =>
    set({
      selectedFace: face,
    }),
  setSelectedColor: (color) =>
    set({
      selectedColor: color,
    }),
  setIsAnimating: (value) =>
    set({
      isAnimating: value,
    }),

  paintSticker: (face, index) =>
    set((state) => {
      if (
        isCubeBusy(state) ||
        index < 0 ||
        index > 8 ||
        index === 4
      ) {
        return state;
      }

      return {
        stickers: {
          ...state.stickers,

          [face]: state.stickers[face].map(
            (color, i) =>
              i === index
                ? state.selectedColor
                : color
          ),
        },
        moveHistory: [],
        redoStack: [],
        lastScramble: [],
      };
    }),
  clearFace: (face) =>
    set((state) => {
      if (isCubeBusy(state)) {
        return state;
      }

      return {
        stickers: {
          ...state.stickers,

          [face]: state.stickers[face].map(
            (color, index) =>
              index === 4 ? color : null
          ),
        },

        moveHistory: [],
        redoStack: [],
        lastScramble: [],
      };
    }),
  resetCube: (preset = "scrambled") =>
    set((state) => {
      if (isCubeBusy(state)) {
        return state;
      }

      return {
        stickers:
          preset === "solved"
            ? createSolvedStickers()
            : createScrambledStickers(),

        moveHistory: [],
        redoStack: [],
        lastScramble: [],
      };
    }),
  rotateFace: (face, direction = 1) =>
    set((state) => {
      if (isCubeBusy(state)) {
        return state;
      }

      return {
        stickers: applyCubeMove(
          state.stickers,
          face,
          direction
        ),
        moveHistory: [],
        redoStack: [],
        lastScramble: [],
      };
    }),

  queueMove: (face, direction = 1) =>
    set((state) => ({
      moveQueue: [
        ...state.moveQueue,
        createQueuedMove(
          face,
          direction,
          "manual"
        ),
      ],
    })),

  startNextMove: () => {
    const state = get();

    if (
      state.activeMove !== null ||
      state.moveQueue.length === 0
    ) {
      return;
    }

    const [nextMove, ...remaining] =
      state.moveQueue;

    set({
      activeMove: nextMove,
      moveQueue: remaining,
      isAnimating: true,
    });
  },

  completeMove: () => {
    const state = get();

    if (!state.activeMove) {
      return;
    }

    const {
      face,
      direction,
      source,
    } = state.activeMove;

    const completedMove: ScrambleMove = {
      face,
      direction,
    };

    const nextStickers = applyCubeMove(
      state.stickers,
      face,
      direction
    );

    if (source === "undo") {
      const lastMove =
        state.moveHistory[
          state.moveHistory.length - 1
        ];

      if (!lastMove) {
        set({
          activeMove: null,
          isAnimating: false,
        });

        return;
      }

      set({
        stickers: nextStickers,

        moveHistory:
          state.moveHistory.slice(0, -1),

        redoStack: [
          ...state.redoStack,
          lastMove,
        ],

        activeMove: null,
        isAnimating: false,
      });

      return;
    }

    if (source === "redo") {
      set({
        stickers: nextStickers,

        moveHistory: [
          ...state.moveHistory,
          completedMove,
        ],

        redoStack:
          state.redoStack.slice(0, -1),

        activeMove: null,
        isAnimating: false,
      });

      return;
    }
    set({
      stickers: nextStickers,

      moveHistory: [
        ...state.moveHistory,
        completedMove,
      ],

      redoStack: [],

      activeMove: null,
      isAnimating: false,
    });
  },

  scrambleCube: (length = 25) => {
    const state = get();
    if (isCubeBusy(state)) {
      return;
    }

    const scramble = generateScramble(length);

    if (scramble.length === 0) {
      return;
    }

    const queuedMoves = scramble.map(
      ({ face, direction }) =>
        createQueuedMove(
          face,
          direction,
          "scramble"
        )
    );

    set({
      lastScramble: scramble,
      moveQueue: queuedMoves,
      redoStack: [],
    });
  },
  undoMove: () => {
    const state = get();

    if (
      isCubeBusy(state) ||
      state.moveHistory.length === 0
    ) {
      return;
    }

    const lastMove =
      state.moveHistory[
        state.moveHistory.length - 1
      ];

    const inverseMove = createQueuedMove(
      lastMove.face,
      inverseDirection(lastMove.direction),
      "undo"
    );

    set({
      moveQueue: [inverseMove],
    });
  },
  redoMove: () => {
    const state = get();

    if (
      isCubeBusy(state) ||
      state.redoStack.length === 0
    ) {
      return;
    }

    const lastUndoneMove =
      state.redoStack[
        state.redoStack.length - 1
      ];

    const redoMove = createQueuedMove(
      lastUndoneMove.face,
      lastUndoneMove.direction,
      "redo"
    );

    set({
      moveQueue: [redoMove],
    });
  },
}));