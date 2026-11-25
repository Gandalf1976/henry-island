import { GameType } from '../types';
import { getTodayDateKey } from './dailyClock';

const PREFIX = 'henry_island_progress_';

function keyFor(game: GameType, playerId: string, dateKey: string): string {
  return `${PREFIX}${dateKey}_${playerId}_${game}`;
}

export function loadGameProgress<T>(game: GameType, playerId: string, dateKey = getTodayDateKey()): T | null {
  try {
    const raw = localStorage.getItem(keyFor(game, playerId, dateKey));
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function saveGameProgress<T>(game: GameType, playerId: string, data: T, dateKey = getTodayDateKey()): void {
  try {
    localStorage.setItem(keyFor(game, playerId, dateKey), JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

export function clearGameProgress(game: GameType, playerId: string, dateKey = getTodayDateKey()): void {
  try {
    localStorage.removeItem(keyFor(game, playerId, dateKey));
  } catch {
    // ignore
  }
}

export function clearAllGameProgressForPlayer(playerId: string, dateKey = getTodayDateKey()): void {
  const games: GameType[] = ['wordle', 'lake', 'quiz', 'wordLadder', 'target24'];
  for (const g of games) {
    clearGameProgress(g, playerId, dateKey);
  }
}
