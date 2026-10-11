import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

import CubeModel from "./CubeModel";
function RotatingCube() {
  const cubeRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (cubeRef.current) {
      cubeRef.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={cubeRef}>
      <CubeModel />
    </group>
  );
}
export default function HeroCube() {
  return (
    <div className="relative h-full w-full">
      <Canvas
        camera={{
          position: [7, 6, 9],
          fov: 40,
        }}
        gl={{
          antialias: true,
          alpha: true,
        }}
      >
        <ambientLight intensity={1.6} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={3}
        />
        <directionalLight
          position={[-5, 3, -5]}
          intensity={1}
          color="#8EA4FF"
        />
        <RotatingCube />
        <ContactShadows
          position={[0, -2.3, 0]}
          opacity={0.3}
          scale={8}
          blur={2.5}
          far={4}
          color="#000000"
        />
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={5}
          maxDistance={16}
          enableDamping={true}
          dampingFactor={0.06}
        />
      </Canvas>
    </div>
  );
}