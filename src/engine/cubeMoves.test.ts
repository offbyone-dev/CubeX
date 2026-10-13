import { applyCubeMove } from "./cubeMoves";
import type { CubeStickers,Face } from "../store/cubeStore";

const faces: Face[] = ["U", "R", "F", "D", "L", "B"];

function solvedCube(): CubeStickers {
  return {
    U: Array(9).fill("white"),
    R: Array(9).fill("red"),
    F: Array(9).fill("green"),
    D: Array(9).fill("yellow"),
    L: Array(9).fill("orange"),
    B: Array(9).fill("blue"),
  };
}

function sameCube(a: CubeStickers, b: CubeStickers):boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function testCubeMoves() {
  const original = solvedCube();

  for (const face of faces) {
    // A move followed by its inverse must restore the cube.
    const moved = applyCubeMove(original, face, 1);
    const restored = applyCubeMove(moved, face, -1);

    if (!sameCube(original, restored)) {
      throw new Error(`${face} inverse test failed`);
    }

    // Four quarter turns must restore the cube.
    let rotated = original;

    for (let i = 0; i < 4; i++) {
      rotated = applyCubeMove(rotated, face, 1);
    }

    if (!sameCube(original, rotated)) {
      throw new Error(`${face} four-turn test failed`);
    }

    // Two half-turns must restore the cube.
    const halfTurned = applyCubeMove(original, face, 2);
    const halfRestored = applyCubeMove(halfTurned, face, 2);

    if (!sameCube(original, halfRestored)) {
      throw new Error(`${face} half-turn test failed`);
    }
  }

  console.log("CubeX rotation engine: all basic tests passed!");
}