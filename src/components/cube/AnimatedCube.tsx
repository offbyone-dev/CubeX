import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

import {
  useCubeStore,
  COLOR_HEX,
  faceIndexFromPosition,
  type CubeStickers,
  type Face,
  type StickerColor,
} from "../../store/cubeStore";

type Vector = [number, number, number];
type Axis = "x" | "y" | "z";

const DURATION = 0.35;

const FACE_DATA: {
  face: Face;
  normal: Vector;
  position: Vector;
  rotation: Vector;
}[] = [
  {
    face: "R",
    normal: [1, 0, 0],
    position: [0.501, 0, 0],
    rotation: [0, Math.PI / 2, 0],
  },
  {
    face: "L",
    normal: [-1, 0, 0],
    position: [-0.501, 0, 0],
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    face: "U",
    normal: [0, 1, 0],
    position: [0, 0.501, 0],
    rotation: [-Math.PI / 2, 0, 0],
  },
  {
    face: "D",
    normal: [0, -1, 0],
    position: [0, -0.501, 0],
    rotation: [Math.PI / 2, 0, 0],
  },
  {
    face: "F",
    normal: [0, 0, 1],
    position: [0, 0, 0.501],
    rotation: [0, 0, 0],
  },
  {
    face: "B",
    normal: [0, 0, -1],
    position: [0, 0, -0.501],
    rotation: [0, Math.PI, 0],
  },
];

const POSITIONS: Vector[] = [];

for (let x = -1; x <= 1; x++) {
  for (let y = -1; y <= 1; y++) {
    for (let z = -1; z <= 1; z++) {
      if (x === 0 && y === 0 && z === 0) continue;
      POSITIONS.push([x, y, z]);
    }
  }
}

function getMoveConfig(face: Face): {
  axis: Axis;
  layer: number;
} {
  switch (face) {
    case "R":
      return { axis: "x", layer: 1 };
    case "L":
      return { axis: "x", layer: -1 };
    case "U":
      return { axis: "y", layer: 1 };
    case "D":
      return { axis: "y", layer: -1 };
    case "F":
      return { axis: "z", layer: 1 };
    case "B":
      return { axis: "z", layer: -1 };
  }
}

function CubePiece({
  position,
  stickers,
}: {
  position: Vector;
  stickers: CubeStickers;
}) {
  return (
    <group position={position}>
      <RoundedBox
        args={[0.98, 0.98, 0.98]}
        radius={0.045}
        smoothness={4}
      >
        <meshStandardMaterial
          color="#101116"
          roughness={0.55}
        />
      </RoundedBox>

      {FACE_DATA.filter(({ normal }) => {
        return (
          position[0] * normal[0] +
            position[1] * normal[1] +
            position[2] * normal[2] ===
          1
        );
      }).map(({ face, position: stickerPosition, rotation }) => {
        const index = faceIndexFromPosition(face, position);
        const color: StickerColor = stickers[face][index];

        return (
          <mesh
            key={face}
            position={stickerPosition}
            rotation={rotation}
          >
            <planeGeometry args={[0.83, 0.83]} />
            <meshStandardMaterial
              color={color ? COLOR_HEX[color] : "#252A36"}
              roughness={0.35}
              metalness={0.05}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function AnimatedCube() {
  const stickers = useCubeStore((state) => state.stickers);
  const activeMove = useCubeStore((state) => state.activeMove);
  const moveQueue = useCubeStore((state) => state.moveQueue);

  const startNextMove = useCubeStore(
    (state) => state.startNextMove
  );

  const completeMove = useCubeStore(
    (state) => state.completeMove
  );

  const rotationGroup = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  useEffect(() => {
    if (!activeMove && moveQueue.length > 0) {
      startNextMove();
    }
  }, [activeMove, moveQueue, startNextMove]);
  useEffect(() => {
    elapsed.current = 0;

    if (rotationGroup.current) {
      rotationGroup.current.rotation.set(0, 0, 0);
    }
  }, [activeMove?.id]);

  useFrame((_, delta) => {
    if (!activeMove || !rotationGroup.current) return;

    const { axis, layer } = getMoveConfig(activeMove.face);

    elapsed.current += delta;

    const progress = Math.min(
      elapsed.current / DURATION,
      1
    );

    const eased =
      progress * progress * (3 - 2 * progress);

    // Clockwise rotation is positive for R, U, F and negative for L, D, B.
    const angle =
      (-layer * activeMove.direction * Math.PI) / 2;

    rotationGroup.current.rotation[axis] =
      angle * eased;

    if (progress >= 1) {
      completeMove();
      rotationGroup.current.rotation.set(0, 0, 0);
    }
  });

  const config = activeMove
    ? getMoveConfig(activeMove.face)
    : null;

  const rotatingPieces = config
    ? POSITIONS.filter(
        (position) =>
          position[
            config.axis === "x"
              ? 0
              : config.axis === "y"
              ? 1
              : 2
          ] === config.layer
      )
    : [];

  const staticPieces = config
    ? POSITIONS.filter(
        (position) =>
          position[
            config.axis === "x"
              ? 0
              : config.axis === "y"
              ? 1
              : 2
          ] !== config.layer
      )
    : POSITIONS;

  return (
    <group rotation={[0.25, -0.55, 0]}>
      {staticPieces.map((position) => (
        <CubePiece
          key={position.join(",")}
          position={position}
          stickers={stickers}
        />
      ))}

      {activeMove && (
        <group ref={rotationGroup}>
          {rotatingPieces.map((position) => (
            <CubePiece
              key={position.join(",")}
              position={position}
              stickers={stickers}
            />
          ))}
        </group>
      )}
    </group>
  );
}