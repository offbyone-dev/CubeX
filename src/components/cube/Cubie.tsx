import { RoundedBox } from "@react-three/drei";
import type { ThreeElements } from "@react-three/fiber";

type CubieProps = {
  homePosition: [number, number, number];
};

const COLORS = {
  white: "#F5F5F5",
  yellow: "#FFD500",
  red: "#E53945",
  orange: "#FF851B",
  blue: "#2563EB",
  green: "#19B87B",
  black: "#101116",
};

export default function Cubie({ homePosition }: CubieProps) {
  const [x, y, z] = homePosition;

  const stickers = [
    {
      color: COLORS.red,
      pos: [0.501, 0, 0],
      rot: [0, Math.PI / 2, 0],
      visible: x === 1,
    },
    {
      color: COLORS.orange,
      pos: [-0.501, 0, 0],
      rot: [0, -Math.PI / 2, 0],
      visible: x === -1,
    },
    {
      color: COLORS.white,
      pos: [0, 0.501, 0],
      rot: [-Math.PI / 2, 0, 0],
      visible: y === 1,
    },
    {
      color: COLORS.yellow,
      pos: [0, -0.501, 0],
      rot: [Math.PI / 2, 0, 0],
      visible: y === -1,
    },
    {
      color: COLORS.green,
      pos: [0, 0, 0.501],
      rot: [0, 0, 0],
      visible: z === 1,
    },
    {
      color: COLORS.blue,
      pos: [0, 0, -0.501],
      rot: [0, Math.PI, 0],
      visible: z === -1,
    },
  ];

  return (
    <group>
      <RoundedBox
        args={[0.98, 0.98, 0.98]}
        radius={0.045}
        smoothness={4}
      >
        <meshStandardMaterial
          color={COLORS.black}
          roughness={0.55}
        />
      </RoundedBox>

      {stickers.map((sticker, index) =>
        sticker.visible ? (
          <mesh
            key={index}
            position={
              sticker.pos as ThreeElements["mesh"]["position"]
            }
            rotation={
              sticker.rot as ThreeElements["mesh"]["rotation"]
            }
          >
            <planeGeometry args={[0.83, 0.83]} />

            <meshStandardMaterial
              color={sticker.color}
              roughness={0.35}
              metalness={0.05}
              side={2}
            />
          </mesh>
        ) : null
      )}
    </group>
  );
}