import { useMemo } from "react";
import * as THREE from "three";

import Cubie from "./Cubie";
import { getCubeState } from "../../engine/cubeStates";

type CubeModelProps = {
  state?: "scrambled" | "partial" | "solved";
};

export default function CubeModel({
  state = "solved",
}: CubeModelProps) {
  const cubies = useMemo(() => {
    return getCubeState(state);
  }, [state]);

  return (
    <group rotation={[0.25, -0.55, 0]}>
      {cubies.map((cubie) => {
        const { x, y, z } = cubie.orientation;

        const matrix = new THREE.Matrix4().makeBasis(
          new THREE.Vector3(...x),
          new THREE.Vector3(...y),
          new THREE.Vector3(...z)
        );

        const quaternion = new THREE.Quaternion().setFromRotationMatrix(
          matrix
        );

        const originalPosition = cubie.id
          .split(",")
          .map(Number) as [number, number, number];

        return (
          <group
            key={cubie.id}
            position={cubie.position}
            quaternion={quaternion}
          >
            <Cubie homePosition={originalPosition} />
          </group>
        );
      })}
    </group>
  );
}