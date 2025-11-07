import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '@/constants/gameConfig';

const { height } = Dimensions.get('window');

export default function CreditsScreen() {
  const router = useRouter();
  const scrollY = new Animated.Value(0);
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    // Auto-scroll credits
    Animated.loop(
      Animated.timing(scrollY, {
        toValue: 1,
        duration: 8000,
        useNativeDriver: true,
      })
    ).start();

    // Fade in
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const translateY = scrollY.interpolate({
    inputRange: [0, 1],
    outputRange: [height * 0.3, -height],
  });

  return (
    <View style={styles.container}>
      {/* Background */}
      <View style={styles.background} />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <Text style={styles.headerTitle}>ℹ️ CREDITS</Text>
      </Animated.View>

      {/* Scrolling Credits */}
      <View style={styles.creditsContainer}>
        <Animated.View
          style={[
            styles.creditsContent,
            {
              transform: [{ translateY }],
            },
          ]}
        >
          {/* Title */}
          <View style={styles.creditSection}>
            <Text style={styles.creditSectionTitle}>🏎️ SPEED RACE</Text>
            <Text style={styles.creditSectionSubtitle}>3D Racing Adventure</Text>
            <Text style={styles.creditSectionSubtitle}>Version 1.0.0</Text>
          </View>

          {/* Developer */}
          <View style={styles.creditSection}>
            <Text style={styles.creditLabel}>DEVELOPED BY</Text>
            <Text style={styles.creditName}>Samuel Pérez</Text>
            <Text style={styles.creditYear}>© 2025</Text>
          </View>

          {/* Technology */}
          <View style={styles.creditSection}>
            <Text style={styles.creditLabel}>BUILT WITH</Text>
            <Text style={styles.creditItem}>React Native + Expo</Text>
            <Text style={styles.creditItem}>React Three Fiber</Text>
            <Text style={styles.creditItem}>Three.js</Text>
            <Text style={styles.creditItem}>AsyncStorage</Text>
            <Text style={styles.creditItem}>React Navigation</Text>
          </View>

          {/* Special Thanks */}
          <View style={styles.creditSection}>
            <Text style={styles.creditLabel}>SPECIAL THANKS TO</Text>
            <Text style={styles.creditItem}>Universidad de Pontificia Bolivariana</Text>
            <Text style={styles.creditItem}>Facultad de Ingeniería de Sistemas e Informática</Text>
            <Text style={styles.creditItem}>The Open Source Community</Text>
          </View>

          {/* Features */}
          <View style={styles.creditSection}>
            <Text style={styles.creditLabel}>FEATURES</Text>
            <Text style={styles.creditItem}>✓ 3D Graphics with WebGL</Text>
            <Text style={styles.creditItem}>✓ 3 Difficulty Levels</Text>
            <Text style={styles.creditItem}>✓ Persistent High Scores</Text>
            <Text style={styles.creditItem}>✓ Cross-Platform Support</Text>
            <Text style={styles.creditItem}>✓ Dynamic Obstacles & Collectibles</Text>
          </View>

          {/* Music & Sound */}
          <View style={styles.creditSection}>
            <Text style={styles.creditLabel}>AUDIO</Text>
            <Text style={styles.creditItem}>Background Music - Custom</Text>
            <Text style={styles.creditItem}>Sound Effects - Mixed</Text>
            <Text style={styles.creditItem}>Powered by Expo Audio (expo-av)</Text>
          </View>

          {/* End Credits */}
          <View style={styles.endCredits}>
            <Text style={styles.endCreditsText}>THANK YOU FOR PLAYING!</Text>
            <Text style={styles.endCreditsText}>Enjoy the race! 🏁</Text>
            <View style={styles.emptySpace} />
          </View>
        </Animated.View>
      </View>

      {/* Footer Button */}
      <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => router.push('/home')}
        >
          <Text style={styles.buttonText}>← Back to Menu</Text>
        </Pressable>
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
    paddingBottom: 15,
    alignItems: 'center',
    borderBottomColor: COLORS.primary,
    borderBottomWidth: 2,
    marginHorizontal: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 1,
  },
  creditsContainer: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    marginVertical: 10,
  },
  creditsContent: {
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  creditSection: {
    alignItems: 'center',
    marginVertical: 30,
    width: '100%',
  },
  creditSectionTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 8,
    letterSpacing: 1,
  },
  creditSectionSubtitle: {
    fontSize: 14,
    color: '#aaaaaa',
    marginVertical: 3,
  },
  creditLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 12,
    letterSpacing: 2,
  },
  creditName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginVertical: 6,
  },
  creditYear: {
    fontSize: 14,
    color: '#cccccc',
    marginTop: 8,
  },
  creditItem: {
    fontSize: 14,
    color: '#dddddd',
    marginVertical: 6,
    textAlign: 'center',
  },
  endCredits: {
    alignItems: 'center',
    marginTop: 30,
  },
  endCreditsText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginVertical: 12,
    letterSpacing: 1,
  },
  emptySpace: {
    height: 100,
  },
  footer: {
    borderTopColor: COLORS.primary,
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    backgroundColor: COLORS.primary,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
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

