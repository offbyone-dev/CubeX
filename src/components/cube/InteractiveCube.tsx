import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls,ContactShadows } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import AnimatedCube from "./AnimatedCube";

export default function InteractiveCube() {
  const controlsRef = useRef<OrbitControlsImpl>(null);

  const handleDoubleClick = () => {
    controlsRef.current?.reset();
  };

  return (
    <div
      className="relative h-full w-full"
      onDoubleClick={handleDoubleClick}
    >

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#344CBB]/[0.07] blur-[100px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] max-w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8EA4FF]/[0.06]" />
      <Canvas
        camera={{
          position: [7, 5, 10],
          fov: 35,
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
          intensity={0.8}
          color="#8EA4FF"
        />
        <group scale={0.78}>
          <AnimatedCube />
        </group>

        <ContactShadows
          position={[0, -2.3, 0]}
          opacity={0.25}
          scale={7}
          blur={2.5}
          far={4}
        />
        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableZoom
          enableRotate
          minDistance={5}
          maxDistance={15}
          enableDamping
          dampingFactor={0.06}
        />
      </Canvas>
    </div>
  );
}