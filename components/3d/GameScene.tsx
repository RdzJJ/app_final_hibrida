import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Car } from './Car';
import { Obstacle } from './Obstacle';
import { Coin } from './Coin';
import { GAME_LEVELS, GAME_CONFIG, COLORS } from '../../constants/gameConfig';
import { PhysicsUtils } from '../../utils/physics';

interface GameSceneProps {
  level: number;
  isPaused: boolean;
  onCollectCoin: () => void;
  onHitObstacle: () => void;
  onLevelComplete: () => void;
  steerInput: number;
}

interface GameObject {
  id: string;
  position: [number, number, number];
  type: 'obstacle' | 'coin';
  obstacleType?: 'cube' | 'sphere' | 'pyramid';
  collected?: boolean;
}

export const GameScene: React.FC<GameSceneProps> = ({
  level,
  isPaused,
  onCollectCoin,
  onHitObstacle,
  onLevelComplete,
  steerInput,
}) => {
  const cameraRef = useRef<THREE.Camera>(null);
  const carRef = useRef<THREE.Group>(null);
  const [gameObjects, setGameObjects] = useState<GameObject[]>([]);
  const [carZ, setCarZ] = useState(0);
  const gameObjectsRef = useRef<{ [key: string]: boolean }>({});
  const levelConfig = GAME_LEVELS[level - 1];
  const speedMultiplier = levelConfig.speed;

  // Initialize game objects (obstacles and coins)
  useEffect(() => {
    const objects: GameObject[] = [];

    for (let i = 0; i < levelConfig.obstacleCount; i++) {
      const distance = 5 + i * (levelConfig.trackLength / levelConfig.obstacleCount);
      const randomX = (Math.random() - 0.5) * (GAME_CONFIG.TRACK_WIDTH - 0.5);
      const randomType = ['cube', 'sphere', 'pyramid'][Math.floor(Math.random() * 3)] as
        | 'cube'
        | 'sphere'
        | 'pyramid';

      objects.push({
        id: `obstacle-${i}`,
        position: [randomX, 0.5, -distance],
        type: 'obstacle',
        obstacleType: randomType,
      });
    }

    for (let i = 0; i < levelConfig.coinCount; i++) {
      const distance = 3 + i * (levelConfig.trackLength / levelConfig.coinCount);
      const randomX = (Math.random() - 0.5) * GAME_CONFIG.TRACK_WIDTH;

      objects.push({
        id: `coin-${i}`,
        position: [randomX, 1, -distance],
        type: 'coin',
      });
    }

    setGameObjects(objects);
  }, [level, levelConfig]);

  useFrame(({ camera }) => {
    if (isPaused) return;

    // Move camera forward (track scrolling)
    setCarZ((prev) => prev + speedMultiplier);

    if (camera) {
      camera.position.z = carZ;
    }

    // Check collision with obstacles
    gameObjects.forEach((obj) => {
      if (obj.type === 'obstacle' && !gameObjectsRef.current[obj.id]) {
        const distance = Math.hypot(0 - obj.position[0], carZ - Math.abs(obj.position[2]));
        if (distance < 0.8) {
          gameObjectsRef.current[obj.id] = true;
          onHitObstacle();
        }
      }
    });

    // Check level complete
    if (carZ > Math.abs(GAME_LEVELS[level - 1].trackLength * -1)) {
      onLevelComplete();
    }
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.6} color={COLORS.track} />
      <directionalLight position={[5, 10, 7]} intensity={0.8} castShadow />
      <pointLight position={[0, 5, 0]} intensity={0.3} />

      {/* Sky */}
      <mesh position={[0, 5, carZ]}>
        <sphereGeometry args={[50, 32, 32]} />
        <meshBasicMaterial color="#87ceeb" side={THREE.BackSide} />
      </mesh>

      {/* Ground/Track */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, carZ]}>
        <planeGeometry args={[50, 500]} />
        <meshStandardMaterial color={COLORS.track} />
      </mesh>

      {/* Track boundaries */}
      {[-GAME_CONFIG.TRACK_WIDTH / 2, GAME_CONFIG.TRACK_WIDTH / 2].map((x, idx) => (
        <mesh key={idx} position={[x, 0.1, carZ]}>
          <boxGeometry args={[0.2, 0.3, 500]} />
          <meshStandardMaterial color="#ffff00" />
        </mesh>
      ))}

      {/* Car */}
      <Car ref={carRef} steerInput={steerInput} speedMultiplier={speedMultiplier} />

      {/* Game Objects */}
      {gameObjects.map((obj) => {
        if (obj.type === 'obstacle') {
          return (
            <Obstacle
              key={obj.id}
              position={obj.position}
              type={obj.obstacleType}
              scale={0.6}
              onPassedCallback={() => {
                // Mark as passed for scoring later
              }}
            />
          );
        } else if (obj.type === 'coin') {
          return (
            <Coin
              key={obj.id}
              position={obj.position}
              onCollect={() => {
                onCollectCoin();
              }}
            />
          );
        }
        return null;
      })}
    </>
  );
};

