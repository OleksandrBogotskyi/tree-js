import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { Cube } from './Cube';
import { CameraZoom } from './CameraZoom';

type SceneCanvasProps = {
  autoRotate: boolean;
  rotationSpeed: number;
  resetSignal: number;
};

export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  autoRotate,
  rotationSpeed,
  resetSignal,
}) => {
  return (
    <Canvas shadows camera={{ position: [0, 0, 6], fov: 45 }}>
      <Suspense fallback={null}>
        <ambientLight intensity={1} />
        <directionalLight
          castShadow
          intensity={1.4}
          position={[4, 6, 4]}
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <CameraZoom />
        <Cube
          autoRotate={autoRotate}
          rotationSpeed={rotationSpeed}
          resetSignal={resetSignal}
        />
        <Environment preset="sunset" />
      </Suspense>
    </Canvas>
  );
};
