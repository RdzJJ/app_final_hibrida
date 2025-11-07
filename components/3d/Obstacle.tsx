import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS } from '../../constants/gameConfig';

interface ObstacleProps {
  position: [number, number, number];
  type?: 'cube' | 'sphere' | 'pyramid';
  scale?: number;
  onPassedCallback?: () => void;
}

export const Obstacle: React.FC<ObstacleProps> = ({
  position,
  type = 'cube',
  scale = 0.6,
  onPassedCallback,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const hasPassedRef = useRef(false);

  useFrame(({ camera }) => {
    if (meshRef.current) {
      // Rotate for visual effect
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;

      // Check if car has passed (Z position behind camera)
      if (!hasPassedRef.current && meshRef.current.position.z < camera.position.z - 2) {
        hasPassedRef.current = true;
        if (onPassedCallback) {
          onPassedCallback();
        }
      }
    }
  });

  const renderObstacle = () => {
    switch (type) {
      case 'sphere':
        return (
          <mesh ref={meshRef} position={position}>
            <sphereGeometry args={[scale, 32, 32]} />
            <meshStandardMaterial color={COLORS.obstacle} metalness={0.5} roughness={0.5} />
          </mesh>
        );
      case 'pyramid':
        return (
          <mesh ref={meshRef} position={position}>
            <coneGeometry args={[scale, scale * 2, 4]} />
            <meshStandardMaterial color={COLORS.obstacle} metalness={0.5} roughness={0.5} />
          </mesh>
        );
      case 'cube':
      default:
        return (
          <mesh ref={meshRef} position={position}>
            <boxGeometry args={[scale, scale, scale]} />
            <meshStandardMaterial color={COLORS.obstacle} metalness={0.5} roughness={0.5} />
          </mesh>
        );
    }
  };

  return (
    <group>
      {renderObstacle()}
      {/* Shadow */}
      <mesh position={[position[0], -0.45, position[2]]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[scale * 2, scale * 2]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.2} />
      </mesh>
    </group>
  );
};

