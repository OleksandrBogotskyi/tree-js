import React, { useEffect, useMemo, useRef, useState } from 'react';
import { type ThreeEvent, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const createRandomColor = () =>
  `#${Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, '0')}`;

const initialColors = [
  '#ff4d4f',
  '#40a9ff',
  '#73d13d',
  '#faad14',
  '#9254de',
  '#13c2c2',
] as const;

const materialAttachments = [
  'material-0',
  'material-1',
  'material-2',
  'material-3',
  'material-4',
  'material-5',
] as const;

type MaterialAttach = (typeof materialAttachments)[number];

type CubeProps = {
  autoRotate: boolean;
  rotationSpeed: number;
  resetSignal: number;
};

const AUTO_ROTATE_DELAY = 2;
const ROTATE_SENSITIVITY = 0.008;
const CLICK_MOVE_THRESHOLD = 5;

export const Cube: React.FC<CubeProps> = React.memo(
  ({ autoRotate, rotationSpeed, resetSignal }) => {
    const meshRef = useRef<THREE.Mesh | null>(null);

    const [colors, setColors] = useState<string[]>([...initialColors]);
    const [isDragging, setIsDragging] = useState(false);

    const dragStart = useRef<{ x: number; y: number } | null>(null);
    const dragStartRotation = useRef<{ x: number; y: number } | null>(null);
    const dragDistance = useRef(0);
    const clickAllowed = useRef(true);
    const idleTime = useRef(0);

    useEffect(() => {
      if (!meshRef.current) return;
      meshRef.current.rotation.set(0, 0, 0);
      idleTime.current = 0;
    }, [resetSignal]);

    useFrame((_, delta) => {
      if (!meshRef.current) return;
      if (isDragging) {
        idleTime.current = 0;
        return;
      }

      idleTime.current += delta;
      if (!autoRotate) return;
      if (idleTime.current < AUTO_ROTATE_DELAY) return;

      meshRef.current.rotation.y += delta * 0.6 * rotationSpeed;
      meshRef.current.rotation.x += delta * 0.25 * rotationSpeed;
    });

    const registerInteraction = () => {
      idleTime.current = 0;
    };

    const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
      event.stopPropagation();
      if (!meshRef.current) return;

      setIsDragging(true);
      dragStart.current = { x: event.clientX, y: event.clientY };
      dragStartRotation.current = {
        x: meshRef.current.rotation.x,
        y: meshRef.current.rotation.y,
      };
      dragDistance.current = 0;
      clickAllowed.current = true;
      registerInteraction();
    };

    const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
      if (
        !isDragging ||
        !meshRef.current ||
        !dragStart.current ||
        !dragStartRotation.current
      ) {
        return;
      }

      event.stopPropagation();

      const dx = event.clientX - dragStart.current.x;
      const dy = event.clientY - dragStart.current.y;

      const distance = Math.hypot(dx, dy);
      dragDistance.current = distance;
      if (distance > CLICK_MOVE_THRESHOLD) {
        clickAllowed.current = false;
      }

      meshRef.current.rotation.y =
        dragStartRotation.current.y + dx * ROTATE_SENSITIVITY;
      meshRef.current.rotation.x =
        dragStartRotation.current.x + dy * ROTATE_SENSITIVITY;

      registerInteraction();
    };

    const handlePointerUp = (event: ThreeEvent<PointerEvent>) => {
      event.stopPropagation();
      setIsDragging(false);
      dragStart.current = null;
      dragStartRotation.current = null;
      registerInteraction();
    };

    const handleClick = (event: ThreeEvent<MouseEvent>) => {
      event.stopPropagation();
      if (!clickAllowed.current) return;
      if (event.faceIndex == null) return;

      const sideIndex = Math.floor(event.faceIndex / 2);
      if (sideIndex < 0 || sideIndex >= colors.length) return;

      setColors((prev) =>
        prev.map((color, index) =>
          index === sideIndex ? createRandomColor() : color
        )
      );
    };

    const materials = useMemo(
      () =>
        colors.map((color, index) => {
          const attach: MaterialAttach = materialAttachments[index];
          return (
            <meshStandardMaterial
              key={attach}
              attach={attach}
              color={color}
              roughness={0.35}
              metalness={0.2}
            />
          );
        }),
      [colors]
    );

    return (
      <mesh
        ref={meshRef}
        castShadow
        receiveShadow
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerOut={handlePointerUp}
        onClick={handleClick}
      >
        <boxGeometry args={[2, 2, 2]} />
        {materials}
      </mesh>
    );
  }
);
