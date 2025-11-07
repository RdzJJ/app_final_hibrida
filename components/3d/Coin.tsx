import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS } from '../../constants/gameConfig';

interface CoinProps {
  position: [number, number, number];
  onCollect?: () => void;
  collected?: boolean;
}

export const Coin: React.FC<CoinProps> = ({ position, onCollect, collected = false }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [isCollected, setIsCollected] = useState(collected);
  const collectionAnimationRef = useRef(0);

  useFrame(({ camera }) => {
    if (meshRef.current && !isCollected) {
      // Spin coin
      meshRef.current.rotation.y += 0.05;

      // Bob up and down
      meshRef.current.position.y = position[1] + Math.sin(Date.now() * 0.003) * 0.3;

      // Check if car has reached coin (simple distance check)
      const distance = Math.hypot(
        meshRef.current.position.x - 0, // Car is at x=0
        meshRef.current.position.z - (camera.position.z - 1)
      );

      if (distance < 0.8) {
        setIsCollected(true);
        if (onCollect) {
          onCollect();
        }
      }
    }

    // Collection animation (scale down and move up)
    if (isCollected && meshRef.current) {
      collectionAnimationRef.current += 0.05;
      const progress = Math.min(collectionAnimationRef.current, 1);

      meshRef.current.scale.setScalar(1 - progress * 0.8);
      meshRef.current.position.y += progress * 0.05;

      if (progress === 1) {
        setIsCollected(true); // Hide after animation
      }
    }
  });

  if (isCollected && collectionAnimationRef.current > 1) {
    return null; // Don't render after collection
  }

  return (
    <group>
      {/* Coin body */}
      <mesh ref={meshRef} position={position} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.05, 32]} />
        <meshStandardMaterial
          color={COLORS.coin}
          metalness={0.8}
          roughness={0.2}
          emissive={COLORS.coin}
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Coin glow */}
      {!isCollected && (
        <pointLight
          position={[position[0], position[1], position[2]]}
          color={COLORS.coin}
          intensity={0.8}
          distance={2}
        />
      )}
    </group>
  );
};

