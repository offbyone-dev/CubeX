import { RoundedBox } from "@react-three/drei";
import { useCubeStore } from "../../store/cubeStore";
import {
  COLOR_HEX,
  type Face,
  type StickerColor,
  faceIndexFromPosition,
} from "../../store/cubeStore";

type Vector = [number, number, number];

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

function EditableCubie({ position }: { position: Vector }) {
  const stickers = useCubeStore((state) => state.stickers);

  return (
    <group position={position}>
      <RoundedBox
        args={[0.98, 0.98, 0.98]}
        radius={0.045}
        smoothness={4}
      >
        <meshStandardMaterial color="#101116" roughness={0.55} />
      </RoundedBox>

      {FACE_DATA.filter(
        ({ normal }) =>
          position[0] * normal[0] +
            position[1] * normal[1] +
            position[2] * normal[2] ===
          1
      ).map(({ face, position: stickerPosition, rotation }) => {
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
              side={2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function EditableCube() {
  const positions: Vector[] = [];

  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        if (x === 0 && y === 0 && z === 0) continue;
        positions.push([x, y, z]);
      }
    }
  }

  return (
    <group rotation={[0.25, -0.55, 0]}>
      {positions.map((position) => (
        <EditableCubie
          key={position.join(",")}
          position={position}
        />
      ))}
    </group>
  );
}