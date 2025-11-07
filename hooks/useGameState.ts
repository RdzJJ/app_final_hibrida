import { useState, useCallback } from 'react';
import { GameState } from '../types';
import { GAME_CONFIG } from '../constants/gameConfig';

const initialState: GameState = {
  score: 0,
  lives: GAME_CONFIG.START_LIVES,
  level: 1,
  coinsCollected: 0,
  timeSurvived: 0,
  gameOver: false,
  isPaused: false,
  hasWon: false,
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(initialState);

  const reset = useCallback((level: number = 1) => {
    setGameState({
      ...initialState,
      level,
    });
  }, []);

  const addScore = useCallback((points: number) => {
    setGameState((prev) => ({
      ...prev,
      score: Math.min(prev.score + points, GAME_CONFIG.MAX_SCORE),
    }));
  }, []);

  const collectCoin = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      coinsCollected: prev.coinsCollected + 1,
      score: Math.min(prev.score + GAME_CONFIG.COIN_POINTS, GAME_CONFIG.MAX_SCORE),
    }));
  }, []);

  const hitObstacle = useCallback(() => {
    setGameState((prev) => {
      const newLives = prev.lives - 1;
      return {
        ...prev,
        lives: newLives,
        gameOver: newLives <= 0,
      };
    });
  }, []);

  const togglePause = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      isPaused: !prev.isPaused,
    }));
  }, []);

  const setWon = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      hasWon: true,
    }));
  }, []);

  const updateTimeSurvived = useCallback((time: number) => {
    setGameState((prev) => ({
      ...prev,
      timeSurvived: time,
    }));
  }, []);

  const nextLevel = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      level: prev.level + 1,
      coinsCollected: 0,
      timeSurvived: 0,
    }));
  }, []);

  return {
    gameState,
    reset,
    addScore,
    collectCoin,
    hitObstacle,
    togglePause,
    setWon,
    updateTimeSurvived,
    nextLevel,
  };
};

