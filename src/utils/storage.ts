import { FavoriteRegex } from '@/types';

const FAVORITES_KEY = 'regex-tester-favorites';
const MAX_FAVORITES = 50;

export function loadFavorites(): FavoriteRegex[] {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (err) {
    console.error('Failed to load favorites:', err);
  }
  return [];
}

export function saveFavorites(favorites: FavoriteRegex[]): void {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (err) {
    console.error('Failed to save favorites:', err);
  }
}

export function addFavorite(
  favorites: FavoriteRegex[],
  pattern: string,
  flags: string,
  name: string
): FavoriteRegex[] {
  if (favorites.length >= MAX_FAVORITES) {
    throw new Error(`最多只能收藏 ${MAX_FAVORITES} 条正则表达式`);
  }

  const exists = favorites.some(
    (f) => f.pattern === pattern && f.flags === flags
  );
  if (exists) {
    throw new Error('该正则表达式已存在于收藏中');
  }

  const newFavorite: FavoriteRegex = {
    id: Date.now().toString(36) + Math.random().toString(36).substr(2),
    name,
    pattern,
    flags,
    createdAt: Date.now(),
  };

  const updated = [newFavorite, ...favorites];
  saveFavorites(updated);
  return updated;
}

export function removeFavorite(
  favorites: FavoriteRegex[],
  id: string
): FavoriteRegex[] {
  const updated = favorites.filter((f) => f.id !== id);
  saveFavorites(updated);
  return updated;
}

export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}
