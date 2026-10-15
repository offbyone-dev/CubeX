import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import SolverAnimatedCube from "../cube/SolverAnimatedCube";
import type { CubeStickers } from "../../store/cubeStore";
import type { SolutionMove } from "../../engine/automaticSolver";

type SolverViewerProps = {
  stickers: CubeStickers;
  activeMove: SolutionMove | null;
  moveId: number;
  speed: number;
  onMoveComplete: () => void;
};

export default function SolverViewer({
  stickers,
  activeMove,
  moveId,
  speed,
  onMoveComplete,
}: SolverViewerProps) {
  return (
    <div className="relative h-full min-h-[360px] w-full">
      <Canvas
        camera={{
          position: [6, 5, 8],
          fov: 42,
        }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#080B13"]} />

        <ambientLight intensity={1.7} />
        <directionalLight
          position={[5, 8, 6]}
          intensity={3}
        />
        <directionalLight
          position={[-5, 2, -4]}
          intensity={1.2}
        />
        <Suspense fallback={null}>
          <SolverAnimatedCube
            stickers={stickers}
            activeMove={activeMove}
            moveId={moveId}
            speed={speed}
            onMoveComplete={onMoveComplete}
          />
        </Suspense>

        <OrbitControls
          enablePan={false}
          minDistance={5}
          maxDistance={14}
        />
      </Canvas>
    </div>
  );
}