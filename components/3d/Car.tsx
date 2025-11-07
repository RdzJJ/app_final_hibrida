import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS, GAME_CONFIG } from '../../constants/gameConfig';

interface CarProps {
  steerInput: number;
  speedMultiplier?: number;
}

export const Car: React.FC<CarProps> = ({ steerInput, speedMultiplier = 1 }) => {
  const groupRef = useRef<THREE.Group>(null);
  const carBodyRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.position.set(
        GAME_CONFIG.CAR_START_POSITION[0],
        GAME_CONFIG.CAR_START_POSITION[1],
        GAME_CONFIG.CAR_START_POSITION[2]
      );
    }
  }, []);

  useFrame(() => {
    if (groupRef.current) {
      // Smooth steering
      groupRef.current.position.x += steerInput * 0.15;

      // Keep car on track (clamped to track width)
      groupRef.current.position.x = Math.max(
        -(GAME_CONFIG.TRACK_WIDTH / 2),
        Math.min(GAME_CONFIG.TRACK_WIDTH / 2, groupRef.current.position.x)
      );

      // Slight rotation based on steering
      groupRef.current.rotation.z = steerInput * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={GAME_CONFIG.CAR_START_POSITION}>
      {/* Car Body */}
      <mesh ref={carBodyRef} position={[0, 0, 0]}>
        <boxGeometry args={[0.8, 0.5, 1.5]} />
        <meshStandardMaterial color={COLORS.car} metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Car Top */}
      <mesh position={[0, 0.35, -0.15]}>
        <boxGeometry args={[0.6, 0.3, 0.8]} />
        <meshStandardMaterial color={COLORS.car} metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Front Window */}
      <mesh position={[0, 0.35, 0.4]}>
        <boxGeometry args={[0.5, 0.2, 0.3]} />
        <meshStandardMaterial color="#87ceeb" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Wheels */}
      {[
        [-0.5, -0.3, 0.4],
        [0.5, -0.3, 0.4],
        [-0.5, -0.3, -0.4],
        [0.5, -0.3, -0.4],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.25, 0.25, 0.2, 16]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
      ))}

      {/* Bumper Light */}
      <mesh position={[0, 0.1, 0.75]}>
        <boxGeometry args={[0.7, 0.15, 0.1]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" />
      </mesh>
    </group>
  );
};

