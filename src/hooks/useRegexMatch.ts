import { useEffect, useCallback, useRef } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { MatchResult, MatchStats } from '@/types';

export function useRegexMatch() {
  const {
    pattern,
    flags,
    testText,
    matchResults,
    matchStats,
    error,
    setPattern,
    setFlag,
    setTestText,
    setMatchResults,
    setError,
  } = useAppStore();

  const debounceRef = useRef<number | null>(null);

  const debouncedMatch = useCallback(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = window.setTimeout(() => {
      useAppStore.getState().performMatch();
    }, 150);
  }, []);

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const handlePatternChange = useCallback((newPattern: string) => {
    setPattern(newPattern);
  }, [setPattern]);

  const handleFlagToggle = useCallback((flag: 'global' | 'ignoreCase' | 'multiline') => {
    const currentValue = useAppStore.getState().flags[flag];
    setFlag(flag, !currentValue);
  }, [setFlag]);

  const handleTestTextChange = useCallback((newText: string) => {
    setTestText(newText);
  }, [setTestText]);

  return {
    pattern,
    flags,
    testText,
    matchResults,
    matchStats,
    error,
    handlePatternChange,
    handleFlagToggle,
    handleTestTextChange,
    setMatchResults,
    setError,
    debouncedMatch,
  };
}
