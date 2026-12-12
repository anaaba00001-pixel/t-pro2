import { Environment, Float, OrbitControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";

import { Book } from "./Book";

export const Experience = () => {
  const { viewport } = useThree();
  const compact = viewport.width < 5;
  return (
    <>
      <Float
        rotation-x={-Math.PI / 4}
        floatIntensity={1}
        speed={2}
        rotationIntensity={2}
      >
        <Book scale={compact ? 0.72 : 0.92} position-y={compact ? 0.12 : 0} />
      </Float>
      <OrbitControls enablePan={false} minDistance={2.8} maxDistance={6} />
      <Environment preset="studio"></Environment>
      <directionalLight
        position={[2, 5, 2]}
        intensity={2.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0001}
      />
      <mesh position-y={-1.5} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <shadowMaterial transparent opacity={0.2} />
      </mesh>
    </>
  );
};
