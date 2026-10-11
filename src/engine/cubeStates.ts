export type Vector3Tuple = [number, number, number];

export type Axis = "x" | "y" | "z";

export type CubeMove = {
  axis: Axis;
  layer: number;
  turns: number;
};

export type CubieState = {
  id: string;
  position: Vector3Tuple;
  rotation: Vector3Tuple;
};

const scrambleMoves: CubeMove[] = [
  { axis: "x", layer: 1, turns: -1 },
  { axis: "y", layer: 1, turns: 1 },
  { axis: "z", layer: 1, turns: -1 },
  { axis: "x", layer: -1, turns: 1 },
  { axis: "y", layer: -1, turns: -1 },
  { axis: "z", layer: -1, turns: 1 },
  { axis: "x", layer: 1, turns: 2 },
  { axis: "y", layer: 1, turns: -1 },
  { axis: "z", layer: 1, turns: 2 },
  { axis: "x", layer: -1, turns: -1 },

  { axis: "y", layer: -1, turns: 2 },
  { axis: "z", layer: -1, turns: -1 },
  { axis: "x", layer: 1, turns: 1 },
  { axis: "y", layer: 1, turns: 2 },
  { axis: "z", layer: 1, turns: 1 },
  { axis: "x", layer: -1, turns: 2 },
  { axis: "y", layer: -1, turns: 1 },
  { axis: "z", layer: -1, turns: 2 },
  { axis: "x", layer: 1, turns: -1 },
  { axis: "y", layer: 1, turns: 1 },
];

function rotateVector(
  vector: Vector3Tuple,
  axis: Axis,
  turns: number
): Vector3Tuple {
  let [x, y, z] = vector;

  const normalizedTurns = ((turns % 4) + 4) % 4;

  for (let i = 0; i < normalizedTurns; i++) {
    if (axis === "x") {
      [y, z] = [-z, y];
    } else if (axis === "y") {
      [x, z] = [z, -x];
    } else {
      [x, y] = [-y, x];
    }
  }

  return [x, y, z];
}

type InternalCubie = {
  id: string;
  position: Vector3Tuple;
  orientation: {
    x: Vector3Tuple;
    y: Vector3Tuple;
    z: Vector3Tuple;
  };
};

function createSolvedCubies(): InternalCubie[] {
  const cubies: InternalCubie[] = [];

  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        if (x === 0 && y === 0 && z === 0) continue;

        cubies.push({
          id: `${x},${y},${z}`,
          position: [x, y, z],
          orientation: {
            x: [1, 0, 0],
            y: [0, 1, 0],
            z: [0, 0, 1],
          },
        });
      }
    }
  }

  return cubies;
}

function applyMove(
  cubies: InternalCubie[],
  move: CubeMove
): void {
  for (const cubie of cubies) {
    const axisIndex = {
      x: 0,
      y: 1,
      z: 2,
    }[move.axis];

    if (cubie.position[axisIndex] !== move.layer) continue;

    cubie.position = rotateVector(
      cubie.position,
      move.axis,
      move.turns
    );

    cubie.orientation.x = rotateVector(
      cubie.orientation.x,
      move.axis,
      move.turns
    );

    cubie.orientation.y = rotateVector(
      cubie.orientation.y,
      move.axis,
      move.turns
    );

    cubie.orientation.z = rotateVector(
      cubie.orientation.z,
      move.axis,
      move.turns
    );
  }
}

export function getCubeState(
  state: "scrambled" | "partial" | "solved"
): InternalCubie[] {
  const cubies = createSolvedCubies();

  if (state === "solved") return cubies;

  const moves =
    state === "scrambled"
      ? scrambleMoves
      : scrambleMoves.slice(0, 10);

  for (const move of moves) {
    applyMove(cubies, move);
  }

  return cubies;
}