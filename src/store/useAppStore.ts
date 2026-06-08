import { create } from 'zustand';
import { AppState, AppActions, RegexTemplate, FavoriteRegex } from '@/types';
import { buildFlagsString, parseFlagsString, executeRegex } from '@/utils/regex';
import { loadFavorites, addFavorite as addFavToStorage, removeFavorite as removeFavFromStorage } from '@/utils/storage';

const initialState: AppState = {
  pattern: '',
  flags: {
    global: true,
    ignoreCase: false,
    multiline: false,
  },
  testText: '',
  matchResults: [],
  matchStats: null,
  error: null,
  favorites: [],
  activeTab: 'details',
};

export const useAppStore = create<AppState & AppActions>((set, get) => ({
  ...initialState,

  setPattern: (pattern: string) => {
    set({ pattern });
    get().performMatch();
  },

  setFlag: (flag: 'global' | 'ignoreCase' | 'multiline', value: boolean) => {
    set((state) => ({
      flags: { ...state.flags, [flag]: value },
    }));
    get().performMatch();
  },

  setTestText: (text: string) => {
    set({ testText: text });
    get().performMatch();
  },

  setMatchResults: (results, stats) => {
    set({ matchResults: results, matchStats: stats });
  },

  setError: (error: string | null) => {
    set({ error });
  },

  performMatch: () => {
    const { pattern, flags, testText } = get();
    const flagsStr = buildFlagsString(flags);
    const { results, stats, error } = executeRegex(pattern, flagsStr, testText);
    set({ matchResults: results, matchStats: stats, error });
  },

  addFavorite: (name: string) => {
    const { pattern, flags, favorites } = get();
    const flagsStr = buildFlagsString(flags);
    if (!pattern.trim()) return;

    try {
      const updated = addFavToStorage(favorites, pattern, flagsStr, name);
      set({ favorites: updated });
    } catch (err) {
      console.error(err);
    }
  },

  removeFavorite: (id: string) => {
    const { favorites } = get();
    const updated = removeFavFromStorage(favorites, id);
    set({ favorites: updated });
  },

  applyFavorite: (favorite: FavoriteRegex) => {
    const parsedFlags = parseFlagsString(favorite.flags);
    set({
      pattern: favorite.pattern,
      flags: parsedFlags,
    });
    get().performMatch();
  },

  applyTemplate: (template: RegexTemplate) => {
    const parsedFlags = parseFlagsString(template.flags);
    set({
      pattern: template.pattern,
      flags: parsedFlags,
    });
    get().performMatch();
  },

  setActiveTab: (tab: 'details' | 'favorites') => {
    set({ activeTab: tab });
  },

  clearAll: () => {
    set({
      pattern: '',
      testText: '',
      matchResults: [],
      matchStats: null,
      error: null,
    });
  },

  initialize: () => {
    const favorites = loadFavorites();
    set({ favorites });
  },
}));

export function initializeStore() {
  useAppStore.getState().initialize();
}
