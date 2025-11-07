import { useState, useEffect, useCallback } from 'react';
import { Audio } from 'expo-av';

interface AudioAsset {
  uri: string;
  name: string;
}

export const useAudio = () => {
  const [soundObject, setSoundObject] = useState<{ [key: string]: Audio.Sound }>({});
  const [musicObject, setMusicObject] = useState<Audio.Sound | null>(null);

  const initializeAudio = useCallback(async () => {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        interruptionMode: Audio.INTERRUPTION_MODE_IOS_DEFAULT,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });
    } catch (error) {
      console.error('Error initializing audio:', error);
    }
  }, []);

  const loadSound = useCallback(async (soundUri: string, soundName: string) => {
    try {
      const { sound } = await Audio.Sound.createAsync(
        typeof soundUri === 'string' ? { uri: soundUri } : soundUri,
        { shouldPlay: false }
      );
      setSoundObject((prev) => ({
        ...prev,
        [soundName]: sound,
      }));
    } catch (error) {
      console.error(`Error loading sound ${soundName}:`, error);
    }
  }, []);

  const playSound = useCallback(
    async (soundName: string) => {
      try {
        const sound = soundObject[soundName];
        if (sound) {
          await sound.replayAsync();
        }
      } catch (error) {
        console.error(`Error playing sound ${soundName}:`, error);
      }
    },
    [soundObject]
  );

  const playBackgroundMusic = useCallback(async (musicUri: string) => {
    try {
      // Stop previous music if any
      if (musicObject) {
        await musicObject.stopAsync();
        await musicObject.unloadAsync();
      }

      const { sound } = await Audio.Sound.createAsync(
        typeof musicUri === 'string' ? { uri: musicUri } : musicUri,
        { shouldPlay: false, isLooping: true }
      );

      setMusicObject(sound);
      await sound.playAsync();
    } catch (error) {
      console.error('Error playing background music:', error);
    }
  }, [musicObject]);

  const stopBackgroundMusic = useCallback(async () => {
    try {
      if (musicObject) {
        await musicObject.stopAsync();
      }
    } catch (error) {
      console.error('Error stopping background music:', error);
    }
  }, [musicObject]);

  const pauseBackgroundMusic = useCallback(async () => {
    try {
      if (musicObject) {
        await musicObject.pauseAsync();
      }
    } catch (error) {
      console.error('Error pausing background music:', error);
    }
  }, [musicObject]);

  const resumeBackgroundMusic = useCallback(async () => {
    try {
      if (musicObject) {
        await musicObject.playAsync();
      }
    } catch (error) {
      console.error('Error resuming background music:', error);
    }
  }, [musicObject]);

  const unloadAllSounds = useCallback(async () => {
    try {
      Object.values(soundObject).forEach(async (sound) => {
        await sound.unloadAsync();
      });
      setSoundObject({});

      if (musicObject) {
        await musicObject.unloadAsync();
        setMusicObject(null);
      }
    } catch (error) {
      console.error('Error unloading sounds:', error);
    }
  }, [soundObject, musicObject]);

  useEffect(() => {
    initializeAudio();

    return () => {
      unloadAllSounds();
    };
  }, [initializeAudio, unloadAllSounds]);

  return {
    loadSound,
    playSound,
    playBackgroundMusic,
    stopBackgroundMusic,
    pauseBackgroundMusic,
    resumeBackgroundMusic,
    unloadAllSounds,
  };
};

