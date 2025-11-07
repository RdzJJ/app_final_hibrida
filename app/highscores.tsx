import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StorageService } from '../utils/storage';
import { GameScore } from '../types';
import { COLORS } from '../constants/gameConfig';

export default function HighScoresScreen() {
  const router = useRouter();
  const [scores, setScores] = useState<GameScore[]>([]);
  const [loading, setLoading] = useState(true);
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    loadScores();
  }, []);

  const loadScores = async () => {
    setLoading(true);
    const loadedScores = await StorageService.getHighScores();
    setScores(loadedScores);
    setLoading(false);

    // Animate in
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  };

  const handleClearScores = () => {
    Alert.alert('Clear All Scores?', 'This action cannot be undone.', [
      { text: 'Cancel' },
      {
        text: 'Clear',
        onPress: async () => {
          await StorageService.clearAllScores();
          setScores([]);
        },
        style: 'destructive',
      },
    ]);
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getMedalEmoji = (index: number) => {
    switch (index) {
      case 0:
        return '🥇';
      case 1:
        return '🥈';
      case 2:
        return '🥉';
      default:
        return '⭐';
    }
  };

  return (
    <View style={styles.container}>
      {/* Background */}
      <View style={styles.background} />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <Text style={styles.headerTitle}>🏆 HIGH SCORES 🏆</Text>
        <Text style={styles.headerSubtitle}>Top 10 Players</Text>
      </Animated.View>

      {/* Content */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scoresList} scrollIndicatorInsets={{ right: 1 }}>
          {scores.length === 0 ? (
            <Animated.View style={[styles.emptyState, { opacity: fadeAnim }]}>
              <Text style={styles.emptyEmoji}>🎮</Text>
              <Text style={styles.emptyText}>No scores yet!</Text>
              <Text style={styles.emptySubtext}>Play the game to earn your first score.</Text>
            </Animated.View>
          ) : (
            scores.map((score, index) => (
              <Animated.View
                key={score.id}
                style={[
                  styles.scoreCard,
                  {
                    opacity: fadeAnim,
                    transform: [
                      {
                        translateX: fadeAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [-50, 0],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <View style={styles.rankContainer}>
                  <Text style={styles.medalEmoji}>{getMedalEmoji(index)}</Text>
                  <Text style={styles.rankNumber}>#{index + 1}</Text>
                </View>

                <View style={styles.scoreInfo}>
                  <Text style={styles.playerName}>{score.playerName}</Text>
                  <View style={styles.scoreDetails}>
                    <Text style={styles.scoreDetailText}>Level {score.level}</Text>
                    <Text style={styles.scoreDetailText}>
                      💰 {score.coinsCollected} coins
                    </Text>
                    <Text style={styles.scoreDetailText}>⏱ {Math.floor(score.timeSurvived)}s</Text>
                  </View>
                  <Text style={styles.scoreDate}>{formatDate(score.timestamp)}</Text>
                </View>

                <View style={styles.scoreValueContainer}>
                  <Text style={styles.scoreValue}>{score.score}</Text>
                </View>
              </Animated.View>
            ))
          )}
        </ScrollView>
      )}

      {/* Footer Buttons */}
      <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.secondaryButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push('/home')}
        >
          <Text style={styles.buttonText}>← Back to Menu</Text>
        </Pressable>

        {scores.length > 0 && (
          <Pressable
            style={({ pressed }) => [styles.button, styles.dangerButton, pressed && styles.buttonPressed]}
            onPress={handleClearScores}
          >
            <Text style={styles.buttonText}>🗑️ Clear Scores</Text>
          </Pressable>
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#16213e',
    opacity: 0.5,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 20,
    alignItems: 'center',
    borderBottomColor: COLORS.primary,
    borderBottomWidth: 2,
    marginHorizontal: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 5,
    letterSpacing: 1,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#aaaaaa',
    letterSpacing: 0.5,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoresList: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#aaaaaa',
    textAlign: 'center',
  },
  scoreCard: {
    backgroundColor: 'rgba(24, 144, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderColor: COLORS.primary,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  rankContainer: {
    alignItems: 'center',
    minWidth: 60,
  },
  medalEmoji: {
    fontSize: 28,
    marginBottom: 4,
  },
  rankNumber: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  scoreInfo: {
    flex: 1,
  },
  playerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 6,
  },
  scoreDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 6,
  },
  scoreDetailText: {
    fontSize: 12,
    color: '#cccccc',
  },
  scoreDate: {
    fontSize: 11,
    color: '#888888',
    fontStyle: 'italic',
  },
  scoreValueContainer: {
    alignItems: 'flex-end',
    minWidth: 80,
  },
  scoreValue: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.primary,
  },
  footer: {
    borderTopColor: COLORS.primary,
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  secondaryButton: {
    backgroundColor: COLORS.primary,
  },
  dangerButton: {
    backgroundColor: COLORS.error,
  },
  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
});

import { Alert } from 'react-native';

