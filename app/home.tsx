import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Animated, Dimensions, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { StorageService } from '../utils/storage';
import { COLORS, GAME_LEVELS } from '../constants/gameConfig';

export default function HomeScreen() {
  const router = useRouter();
  const [bestScore, setBestScore] = useState(0);
  const fadeAnim = new Animated.Value(0);
  const slideAnim = new Animated.Value(50);
  const { width } = Dimensions.get('window');

  useEffect(() => {
    // Load best score
    StorageService.getBestScore().then(setBestScore);

    // Start animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handlePlayPress = () => {
    router.push('/game');
  };

  const handleHighScoresPress = () => {
    router.push('/highscores');
  };

  const handleCreditsPress = () => {
    router.push('/credits');
  };

  const MenuButton = ({
    label,
    onPress,
    variant = 'primary',
    delay = 0,
  }: {
    label: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'danger';
    delay?: number;
  }) => {
    const buttonAnim = new Animated.Value(0);

    useEffect(() => {
      Animated.timing(buttonAnim, {
        toValue: 1,
        duration: 500,
        delay,
        useNativeDriver: true,
      }).start();
    }, [buttonAnim, delay]);

    const backgroundColor = {
      primary: COLORS.primary,
      secondary: COLORS.warning,
      danger: COLORS.error,
    }[variant];

    return (
      <Animated.View
        style={[
          {
            opacity: buttonAnim,
            transform: [{ translateY: buttonAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0],
            }) }],
          },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.button,
            { backgroundColor, opacity: pressed ? 0.8 : 1 },
          ]}
          onPress={onPress}
        >
          <Text style={styles.buttonLabel}>{label}</Text>
        </Pressable>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Background */}
      <View style={styles.background} />

      <ScrollView contentContainerStyle={styles.content} scrollEnabled={false}>
        {/* Header */}
        <Animated.View
          style={[
            styles.header,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.titleBox}>
            <Text style={styles.carEmoji}>🏎️</Text>
            <Text style={styles.title}>SPEED RACE</Text>
          </View>
          <Text style={styles.tagline}>Master the Road. Collect Coins. Break Records!</Text>
        </Animated.View>

        {/* Best Score */}
        <Animated.View
          style={[
            styles.scoreBox,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.scoreLabel}>🏆 BEST SCORE 🏆</Text>
          <Text style={styles.scoreValue}>{bestScore}</Text>
        </Animated.View>

        {/* Levels Preview */}
        <Animated.View
          style={[
            styles.levelsPreview,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.levelsTitle}>Available Levels</Text>
          <View style={styles.levelsList}>
            {GAME_LEVELS.map((level, idx) => (
              <View key={level.id} style={styles.levelBadge}>
                <Text style={styles.levelEmoji}>
                  {idx === 0 ? '🟢' : idx === 1 ? '🟡' : '🔴'}
                </Text>
                <Text style={styles.levelName}>{level.name}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Menu Buttons */}
        <View style={styles.buttonsContainer}>
          <MenuButton label="▶ PLAY" onPress={handlePlayPress} variant="primary" delay={100} />
          <MenuButton
            label="🏆 HIGH SCORES"
            onPress={handleHighScoresPress}
            variant="secondary"
            delay={200}
          />
          <MenuButton
            label="ℹ️ CREDITS"
            onPress={handleCreditsPress}
            variant="secondary"
            delay={300}
          />
        </View>

        {/* Footer */}
        <Animated.Text
          style={[
            styles.footer,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          Tap PLAY to start your racing adventure!
        </Animated.Text>
      </ScrollView>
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
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  titleBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  carEmoji: {
    fontSize: 48,
    marginRight: 15,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 14,
    color: '#aaaaaa',
    marginTop: 8,
    fontStyle: 'italic',
    letterSpacing: 0.5,
  },
  scoreBox: {
    backgroundColor: 'rgba(255, 107, 107, 0.15)',
    paddingHorizontal: 30,
    paddingVertical: 20,
    borderRadius: 12,
    borderColor: COLORS.car,
    borderWidth: 2,
    marginBottom: 30,
    alignItems: 'center',
    minWidth: '80%',
  },
  scoreLabel: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 1,
  },
  scoreValue: {
    fontSize: 36,
    fontWeight: '700',
    color: '#ffffff',
  },
  levelsPreview: {
    width: '100%',
    marginBottom: 40,
    alignItems: 'center',
  },
  levelsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 15,
    letterSpacing: 1,
  },
  levelsList: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
    flexWrap: 'wrap',
  },
  levelBadge: {
    backgroundColor: 'rgba(24, 144, 255, 0.15)',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    borderColor: COLORS.primary,
    borderWidth: 1,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  levelEmoji: {
    fontSize: 16,
  },
  levelName: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
  buttonsContainer: {
    width: '100%',
    gap: 15,
    marginBottom: 30,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  buttonLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 1,
  },
  footer: {
    fontSize: 12,
    color: '#777777',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

