import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, PanResponder, Animated, Dimensions, Alert } from 'react-native';
import { Canvas } from '@react-three/fiber';
import { useRouter } from 'expo-router';
import { GameScene } from '../components/3d/GameScene';
import { GameHUD } from '../components/GameHUD';
import { useGameState } from '../hooks/useGameState';
import { StorageService } from '../utils/storage';
import { GAME_LEVELS } from '../constants/gameConfig';

export default function GameScreen() {
  const router = useRouter();
  const { gameState, reset, collectCoin, hitObstacle, togglePause, nextLevel, updateTimeSurvived } =
    useGameState();
  const [steerInput, setSteerInput] = useState(0);
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (evt, gestureState) => {
        const { moveX } = gestureState;
        const { width } = Dimensions.get('window');
        // Normalize to -1 to 1
        const normalized = (moveX - width / 2) / (width / 2);
        setSteerInput(Math.max(-1, Math.min(1, normalized)));
      },
      onPanResponderRelease: () => {
        setSteerInput(0);
      },
    })
  ).current;

  const timerRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    reset(gameState.level);

    // Start timer
    timerRef.current = setInterval(() => {
      if (!gameState.isPaused && !gameState.gameOver) {
        updateTimeSurvived(gameState.timeSurvived + 0.016); // ~60fps
      }
    }, 16);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (gameState.gameOver) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      // Save score
      const score = {
        id: Date.now().toString(),
        playerName: 'Player',
        score: gameState.score,
        level: gameState.level,
        timestamp: Date.now(),
        timeSurvived: gameState.timeSurvived,
        coinsCollected: gameState.coinsCollected,
      };

      StorageService.saveScore(score);

      // Show game over alert
      setTimeout(() => {
        Alert.alert('Game Over', `Final Score: ${gameState.score}\nLevel: ${gameState.level}`, [
          {
            text: 'Back to Menu',
            onPress: () => router.push('/home'),
          },
          {
            text: 'Retry Level',
            onPress: () => {
              reset(gameState.level);
            },
          },
          {
            text: 'Next Level',
            onPress: () => {
              if (gameState.level < GAME_LEVELS.length) {
                nextLevel();
              } else {
                Alert.alert('Congratulations!', 'You completed all levels!', [
                  { text: 'Back to Menu', onPress: () => router.push('/home') },
                ]);
              }
            },
          },
        ]);
      }, 500);
    }
  }, [gameState.gameOver]);

  const handleLevelComplete = async () => {
    if (gameState.level < GAME_LEVELS.length) {
      // Award bonus points for completing level
      const bonusPoints = 500 * gameState.level;
      // You can add a bonus animation here
      nextLevel();
    } else {
      Alert.alert('🎉 Congratulations!', 'You completed all levels!', [
        { text: 'Back to Menu', onPress: () => router.push('/home') },
      ]);
    }
  };

  const handleQuitGame = () => {
    Alert.alert('Quit Game?', 'Are you sure you want to quit?', [
      { text: 'No', onPress: () => {} },
      { text: 'Yes', onPress: () => router.push('/home') },
    ]);
  };

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      {/* 3D Game Scene */}
      <Canvas
        style={styles.canvas}
        camera={{
          position: [0, 3, 5],
          fov: 60,
        }}
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        dpr={[1, 2]}
        performance={{ min: 0.5 }}
      >
        <GameScene
          level={gameState.level}
          isPaused={gameState.isPaused}
          steerInput={steerInput}
          onCollectCoin={collectCoin}
          onHitObstacle={hitObstacle}
          onLevelComplete={handleLevelComplete}
        />
      </Canvas>

      {/* HUD Overlay */}
      <GameHUD
        gameState={gameState}
        onPauseToggle={togglePause}
        onQuit={handleQuitGame}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  canvas: {
    flex: 1,
  },
});

