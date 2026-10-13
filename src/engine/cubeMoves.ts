import type { CubeStickers,Face } from "../store/cubeStore";
import { faceIndexFromPosition } from "../store/cubeStore";

type Vector = [number, number, number];

export type MoveFace = Face;
export type MoveDirection = 1 | -1 | 2;

const FACE_NORMALS: Record<Face, Vector> = {
  U: [0, 1, 0],
  R: [1, 0, 0],
  F: [0, 0, 1],
  D: [0, -1, 0],
  L: [-1, 0, 0],
  B: [0, 0, -1],
};

const FACE_BASIS: Record<
  Face,
  { right: Vector; up: Vector }
> = {
  U: { right: [1, 0, 0], up: [0, 0, -1] },
  R: { right: [0, 0, -1], up: [0, 1, 0] },
  F: { right: [1, 0, 0], up: [0, 1, 0] },
  D: { right: [1, 0, 0], up: [0, 0, 1] },
  L: { right: [0, 0, 1], up: [0, 1, 0] },
  B: { right: [-1, 0, 0], up: [0, 1, 0] },
};

function dot(a: Vector, b: Vector): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function add(a: Vector, b: Vector): Vector {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}

function scale(v: Vector, amount: number): Vector {
  return [v[0] * amount, v[1] * amount, v[2] * amount];
}

function rotate90(v: Vector, axis: "x" | "y" | "z"): Vector {
  const [x, y, z] = v;

  if (axis === "x") return [x, -z, y];
  if (axis === "y") return [z, y, -x];

  return [-y, x, z];
}

function rotate(
  vector: Vector,
  axis: "x" | "y" | "z",
  turns: number
): Vector {
  let result = vector;

  const count = ((turns % 4) + 4) % 4;

  for (let i = 0; i < count; i++) {
    result = rotate90(result, axis);
  }

  return result;
}

function faceFromNormal(normal: Vector): Face {
  const key = normal.join(",");

  for (const face of Object.keys(FACE_NORMALS) as Face[]) {
    if (FACE_NORMALS[face].join(",") === key) {
      return face;
    }
  }

  throw new Error(`Invalid face normal: ${key}`);
}

function stickerPosition(face: Face, index: number): Vector {
  const row = Math.floor(index / 3);
  const column = index % 3;

  const { right, up } = FACE_BASIS[face];

  return add(
    add(
      FACE_NORMALS[face],
      scale(right, column - 1)
    ),
    scale(up, 1 - row)
  );
}

export function applyCubeMove(
  stickers: CubeStickers,
  face: MoveFace,
  direction: MoveDirection = 1
): CubeStickers {
  const normal = FACE_NORMALS[face];

  const axis: "x" | "y" | "z" =
    normal[0] !== 0
      ? "x"
      : normal[1] !== 0
      ? "y"
      : "z";

  const layer = normal[0] || normal[1] || normal[2];

  //Clockwise when looking directly at the selected face.
  const turns = -layer * direction;

  const result: CubeStickers = {
    U: Array(9).fill(null),
    R: Array(9).fill(null),
    F: Array(9).fill(null),
    D: Array(9).fill(null),
    L: Array(9).fill(null),
    B: Array(9).fill(null),
  };

  const faces = Object.keys(FACE_NORMALS) as Face[];

  for (const sourceFace of faces) {
    for (let index = 0; index < 9; index++) {
      let position = stickerPosition(sourceFace, index);
      let stickerNormal = FACE_NORMALS[sourceFace];

      if (dot(position, normal) === 1) {
        position = rotate(position, axis, turns);
        stickerNormal = rotate(stickerNormal, axis, turns);
      }

      const targetFace = faceFromNormal(stickerNormal);

      const targetIndex = faceIndexFromPosition(
        targetFace,
        position
      );

      result[targetFace][targetIndex] =
        stickers[sourceFace][index];
    }
  }

  return result;
}