import { MatchResult } from '@/types';

interface TextSegment {
  text: string;
  isMatch: boolean;
  matchIndex?: number;
  groupIndex?: number;
}

export function splitTextForHighlight(
  text: string,
  matches: MatchResult[]
): TextSegment[] {
  if (!matches.length || !text) {
    return [{ text, isMatch: false }];
  }

  const sortedMatches = [...matches].sort((a, b) => a.index - b.index);
  const segments: TextSegment[] = [];
  let lastIndex = 0;

  for (let matchIdx = 0; matchIdx < sortedMatches.length; matchIdx++) {
    const match = sortedMatches[matchIdx];
    
    if (match.index > lastIndex) {
      segments.push({
        text: text.slice(lastIndex, match.index),
        isMatch: false,
      });
    }

    segments.push({
      text: match.fullMatch,
      isMatch: true,
      matchIndex: matchIdx,
    });

    lastIndex = match.index + match.length;
  }

  if (lastIndex < text.length) {
    segments.push({
      text: text.slice(lastIndex),
      isMatch: false,
    });
  }

  return segments;
}

export function getGroupColorClass(groupIndex: number): string {
  const colors = ['group-1', 'group-2', 'group-3', 'group-4'];
  return colors[(groupIndex - 1) % colors.length];
}
