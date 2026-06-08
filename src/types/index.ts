export interface RegexTemplate {
  id: string;
  name: string;
  pattern: string;
  flags: string;
  description: string;
  category: string;
}

export interface FavoriteRegex {
  id: string;
  name: string;
  pattern: string;
  flags: string;
  createdAt: number;
}

export interface GroupMatch {
  index: number;
  name?: string;
  value: string;
}

export interface MatchResult {
  fullMatch: string;
  index: number;
  length: number;
  groups: GroupMatch[];
}

export interface MatchStats {
  totalMatches: number;
  totalGroups: number;
  positions: Array<{ start: number; end: number }>;
}

export interface AppState {
  pattern: string;
  flags: {
    global: boolean;
    ignoreCase: boolean;
    multiline: boolean;
  };
  testText: string;
  matchResults: MatchResult[];
  matchStats: MatchStats | null;
  error: string | null;
  favorites: FavoriteRegex[];
  activeTab: 'details' | 'favorites';
}

export interface AppActions {
  setPattern: (pattern: string) => void;
  setFlag: (flag: 'global' | 'ignoreCase' | 'multiline', value: boolean) => void;
  setTestText: (text: string) => void;
  setMatchResults: (results: MatchResult[], stats: MatchStats | null) => void;
  setError: (error: string | null) => void;
  performMatch: () => void;
  addFavorite: (name: string) => void;
  removeFavorite: (id: string) => void;
  applyFavorite: (favorite: FavoriteRegex) => void;
  applyTemplate: (template: RegexTemplate) => void;
  setActiveTab: (tab: 'details' | 'favorites') => void;
  clearAll: () => void;
  initialize: () => void;
}
