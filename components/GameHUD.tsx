import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { COLORS, GAME_LEVELS } from '../constants/gameConfig';
import { GameState } from '../types';

interface GameHUDProps {
  gameState: GameState;
  onPauseToggle: () => void;
  onQuit: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({ gameState, onPauseToggle, onQuit }) => {
  const getLevelName = () => {
    const level = GAME_LEVELS.find((l) => l.id === gameState.level);
    return level?.name || 'Unknown';
  };

  return (
    <View style={styles.container}>
      {/* Top left - Score and Level */}
      <View style={styles.topLeft}>
        <View style={styles.statsBox}>
          <Text style={styles.label}>SCORE</Text>
          <Text style={styles.value}>{gameState.score}</Text>
        </View>

        <View style={styles.statsBox}>
          <Text style={styles.label}>LEVEL</Text>
          <Text style={styles.value}>{getLevelName()}</Text>
        </View>
      </View>

      {/* Top right - Lives and Time */}
      <View style={styles.topRight}>
        <View style={styles.statsBox}>
          <Text style={styles.label}>LIVES</Text>
          <View style={styles.livesContainer}>
            {Array.from({ length: gameState.lives }).map((_, i) => (
              <View key={i} style={styles.life} />
            ))}
          </View>
        </View>

        <View style={styles.statsBox}>
          <Text style={styles.label}>TIME</Text>
          <Text style={styles.value}>{Math.floor(gameState.timeSurvived)}s</Text>
        </View>
      </View>

      {/* Center - Coins */}
      <View style={styles.center}>
        <View style={styles.coinsBox}>
          <Text style={styles.coinsLabel}>🪙</Text>
          <Text style={styles.coinsValue}>{gameState.coinsCollected}</Text>
        </View>
      </View>

      {/* Bottom - Controls */}
      <View style={styles.bottom}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={onPauseToggle}
        >
          <Text style={styles.buttonText}>{gameState.isPaused ? '▶' : '⏸'}</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.button, styles.quitButton, pressed && styles.buttonPressed]}
          onPress={onQuit}
        >
          <Text style={styles.buttonText}>✕</Text>
        </Pressable>
      </View>

      {/* Pause Overlay */}
      {gameState.isPaused && (
        <View style={styles.pauseOverlay}>
          <View style={styles.pauseBox}>
            <Text style={styles.pauseTitle}>PAUSED</Text>
            <Text style={styles.pauseText}>Tap pause button to continue</Text>
          </View>
        </View>
      )}

      {/* Game Over Overlay */}
      {gameState.gameOver && (
        <View style={styles.gameOverOverlay}>
          <View style={styles.gameOverBox}>
            <Text style={styles.gameOverTitle}>GAME OVER</Text>
            <Text style={styles.gameOverScore}>Final Score: {gameState.score}</Text>
            <Text style={styles.gameOverStats}>Level: {gameState.level}</Text>
            <Text style={styles.gameOverStats}>Coins: {gameState.coinsCollected}</Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    pointerEvents: 'box-none',
  },
  topLeft: {
    position: 'absolute',
    top: 20,
    left: 20,
    flexDirection: 'row',
    gap: 10,
  },
  topRight: {
    position: 'absolute',
    top: 20,
    right: 20,
    flexDirection: 'row',
    gap: 10,
  },
  statsBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderColor: COLORS.primary,
    borderWidth: 1,
    minWidth: 70,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 2,
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  livesContainer: {
    flexDirection: 'row',
    gap: 4,
  },
  life: {
    width: 8,
    height: 8,
    backgroundColor: COLORS.error,
    borderRadius: 4,
  },
  center: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -40 }, { translateY: -20 }],
  },
  coinsBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    borderColor: COLORS.coin,
    borderWidth: 2,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  coinsLabel: {
    fontSize: 24,
  },
  coinsValue: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.coin,
  },
  bottom: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    flexDirection: 'column',
    gap: 10,
    pointerEvents: 'auto',
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  quitButton: {
    backgroundColor: COLORS.error,
  },
  buttonText: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  pauseOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    pointerEvents: 'none',
  },
  pauseBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    paddingHorizontal: 40,
    paddingVertical: 30,
    borderRadius: 16,
    borderColor: COLORS.primary,
    borderWidth: 2,
    alignItems: 'center',
  },
  pauseTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 10,
  },
  pauseText: {
    fontSize: 14,
    color: '#ffffff',
    textAlign: 'center',
  },
  gameOverOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    pointerEvents: 'none',
  },
  gameOverBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    paddingHorizontal: 40,
    paddingVertical: 40,
    borderRadius: 16,
    borderColor: COLORS.error,
    borderWidth: 3,
    alignItems: 'center',
  },
  gameOverTitle: {
    fontSize: 40,
    fontWeight: '700',
    color: COLORS.error,
    marginBottom: 20,
  },
  gameOverScore: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 10,
  },
  gameOverStats: {
    fontSize: 16,
    color: '#cccccc',
    marginVertical: 4,
  },
});
