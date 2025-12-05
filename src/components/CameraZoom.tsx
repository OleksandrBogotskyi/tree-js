import React, { useEffect } from 'react';
import { useThree } from '@react-three/fiber';

const MIN_Z = 1;
const MAX_Z = 7;
const ZOOM_SPEED = 0.01;

export const CameraZoom: React.FC = () => {
  const { camera, gl } = useThree();

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const delta = event.deltaY;
      const nextZ = Math.min(
        MAX_Z,
        Math.max(MIN_Z, camera.position.z + delta * ZOOM_SPEED)
      );
      camera.position.z = nextZ;
    };

    const element = gl.domElement;
    element.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      element.removeEventListener('wheel', handleWheel);
    };
  }, [camera, gl]);

  return null;
};
