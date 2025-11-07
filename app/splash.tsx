import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS } from '@/constants/gameConfig';

interface SplashScreenProps {
  onFinish: () => void;
}

export default function SplashScreen() {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);

  useFocusEffect(
    React.useCallback(() => {
      // Start animations
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]).start();

      // Auto-transition after 3 seconds
      const timer = setTimeout(() => {
        // Navigate to home
        // We'll handle this in the root layout
      }, 3000);

      return () => clearTimeout(timer);
    }, [fadeAnim, scaleAnim])
  );

  return (
    <View style={styles.container}>
      {/* Background gradient effect with colors */}
      <View style={styles.background} />

      {/* Logo/Title */}
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.logoBox}>
          <Text style={styles.logoEmoji}>🏎️</Text>
        </View>

        <Animated.Text style={[styles.title, { opacity: fadeAnim }]}>
          SPEED RACE
        </Animated.Text>

        <Animated.Text style={[styles.subtitle, { opacity: fadeAnim }]}>
          3D Racing Adventure
        </Animated.Text>

        {/* Loading indicator */}
        <View style={styles.loadingContainer}>
          <View style={[styles.loadingBar, { width: '33%' }]} />
        </View>
      </Animated.View>

      {/* Developer credit */}
      <Animated.Text style={[styles.credit, { opacity: fadeAnim }]}>
        Developed by Samuel Pérez © 2025
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0f3460',
    opacity: 0.5,
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBox: {
    width: 120,
    height: 120,
    backgroundColor: 'rgba(255, 107, 107, 0.2)',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    borderColor: COLORS.car,
    borderWidth: 2,
  },
  logoEmoji: {
    fontSize: 60,
  },
  title: {
    fontSize: 48,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 10,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#cccccc',
    marginBottom: 30,
    letterSpacing: 1,
  },
  loadingContainer: {
    width: 200,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 20,
  },
  loadingBar: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  credit: {
    position: 'absolute',
    bottom: 40,
    fontSize: 12,
    color: '#999999',
    fontStyle: 'italic',
  },
});

