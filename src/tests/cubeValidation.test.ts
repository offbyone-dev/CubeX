import { applyCubeMove, type MoveDirection } from "../engine/cubeMoves";
import { validateCube } from "../engine/cubeValidation";
import {
  FACE_COLORS,
  type CubeStickers,
  type Face,
} from "../store/cubeStore";

const FACES: Face[] = ["U", "R", "F", "D", "L", "B"];
const DIRECTIONS: MoveDirection[] = [1, -1, 2];

function createSolvedCube(): CubeStickers {
  return {
    U: Array(9).fill(FACE_COLORS.U),
    R: Array(9).fill(FACE_COLORS.R),
    F: Array(9).fill(FACE_COLORS.F),
    D: Array(9).fill(FACE_COLORS.D),
    L: Array(9).fill(FACE_COLORS.L),
    B: Array(9).fill(FACE_COLORS.B),
  };
}

function runTest(
  name: string,
  cube: CubeStickers,
  expectedValid: boolean
): boolean {
  const result = validateCube(cube);

  const passed = result.isValid === expectedValid;

  console.log(
    `${passed ? "PASS" : "FAIL"} | ${name}`
  );

  if (!passed) {
    console.log("Expected valid:", expectedValid);
    console.log("Actual valid:", result.isValid);
    console.log("Errors:", result.errors);
  }

  return passed;
}

let passed = 0;
let failed = 0;

function test(
  name: string,
  cube: CubeStickers,
  expectedValid: boolean
) {
  if (runTest(name, cube, expectedValid)) {
    passed++;
  } else {
    failed++;
  }
}

test("Solved cube", createSolvedCube(), true);


for (const face of FACES) {
  for (const direction of DIRECTIONS) {
    const cube = applyCubeMove(
      createSolvedCube(),
      face,
      direction
    );

    test(
      `${face} direction ${direction}`,
      cube,
      true
    );
  }
}

for (let trial = 1; trial <= 100; trial++) {
  let cube = createSolvedCube();

  for (let move = 0; move < 25; move++) {
    const face =
      FACES[Math.floor(Math.random() * FACES.length)];

    const direction =
      DIRECTIONS[
        Math.floor(Math.random() * DIRECTIONS.length)
      ];

    cube = applyCubeMove(cube, face, direction);
  }

  test(`Random scramble ${trial}`, cube, true);
}

const missingStickerCube = createSolvedCube();
missingStickerCube.F[0] = null;
test("Missing sticker", missingStickerCube, false);

const wrongCountCube = createSolvedCube();
wrongCountCube.F[0] = "red";
test("Invalid color count", wrongCountCube, false);

const impossibleEdgeCube = createSolvedCube();
impossibleEdgeCube.U[1] = "yellow";

test(
  "Impossible edge colors",
  impossibleEdgeCube,
  false
);

const flippedEdgeCube = createSolvedCube();
const tempEdge = flippedEdgeCube.U[7];

flippedEdgeCube.U[7] = flippedEdgeCube.F[1];
flippedEdgeCube.F[1] = tempEdge;

test(
  "Single flipped edge",
  flippedEdgeCube,
  false
);


const twistedCornerCube = createSolvedCube();
const tempCorner = twistedCornerCube.U[8];

twistedCornerCube.U[8] =
  twistedCornerCube.R[0];

twistedCornerCube.R[0] =
  twistedCornerCube.F[2];

twistedCornerCube.F[2] = tempCorner;

test(
  "Single twisted corner",
  twistedCornerCube,
  false
);


const swappedEdgesCube = createSolvedCube();

const tempUR = [
  swappedEdgesCube.U[5],
  swappedEdgesCube.R[1],
];

swappedEdgesCube.U[5] =
  swappedEdgesCube.U[7];

swappedEdgesCube.R[1] =
  swappedEdgesCube.F[1];

swappedEdgesCube.U[7] = tempUR[0];
swappedEdgesCube.F[1] = tempUR[1];

test(
  "Two swapped edges",
  swappedEdgesCube,
  false
);

console.log("\n==========================");
console.log("CUBEX VALIDATION TESTS");
console.log("==========================");
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);
console.log("==========================");

if (failed > 0) {
  throw new Error(`${failed} validation test(s) failed.`);
}