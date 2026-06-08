import { MatchResult, MatchStats, GroupMatch } from '@/types';

export function buildFlagsString(flags: {
  global: boolean;
  ignoreCase: boolean;
  multiline: boolean;
}): string {
  let str = '';
  if (flags.global) str += 'g';
  if (flags.ignoreCase) str += 'i';
  if (flags.multiline) str += 'm';
  return str;
}

export function parseFlagsString(flagsStr: string): {
  global: boolean;
  ignoreCase: boolean;
  multiline: boolean;
} {
  return {
    global: flagsStr.includes('g'),
    ignoreCase: flagsStr.includes('i'),
    multiline: flagsStr.includes('m'),
  };
}

export function executeRegex(
  pattern: string,
  flagsStr: string,
  testText: string
): {
  results: MatchResult[];
  stats: MatchStats | null;
  error: string | null;
} {
  if (!pattern.trim()) {
    return { results: [], stats: null, error: null };
  }

  try {
    const regex = new RegExp(pattern, flagsStr);
    const results: MatchResult[] = [];
    const positions: Array<{ start: number; end: number }> = [];
    let maxGroups = 0;

    if (flagsStr.includes('g')) {
      let match: RegExpExecArray | null;
      while ((match = regex.exec(testText)) !== null) {
        const groups: GroupMatch[] = [];
        
        for (let i = 1; i < match.length; i++) {
          const groupValue = match[i];
          if (groupValue !== undefined) {
            let groupName: string | undefined;
            if (match.groups) {
              const names = Object.keys(match.groups);
              for (const name of names) {
                if (match.groups[name] === groupValue) {
                  groupName = name;
                  break;
                }
              }
            }
            groups.push({
              index: i,
              name: groupName,
              value: groupValue,
            });
          }
        }

        maxGroups = Math.max(maxGroups, groups.length);

        results.push({
          fullMatch: match[0],
          index: match.index,
          length: match[0].length,
          groups,
        });

        positions.push({
          start: match.index,
          end: match.index + match[0].length,
        });

        if (match[0].length === 0) {
          regex.lastIndex++;
        }
      }
    } else {
      const match = regex.exec(testText);
      if (match) {
        const groups: GroupMatch[] = [];
        
        for (let i = 1; i < match.length; i++) {
          const groupValue = match[i];
          if (groupValue !== undefined) {
            let groupName: string | undefined;
            if (match.groups) {
              const names = Object.keys(match.groups);
              for (const name of names) {
                if (match.groups[name] === groupValue) {
                  groupName = name;
                  break;
                }
              }
            }
            groups.push({
              index: i,
              name: groupName,
              value: groupValue,
            });
          }
        }

        maxGroups = groups.length;

        results.push({
          fullMatch: match[0],
          index: match.index,
          length: match[0].length,
          groups,
        });

        positions.push({
          start: match.index,
          end: match.index + match[0].length,
        });
      }
    }

    const stats: MatchStats = {
      totalMatches: results.length,
      totalGroups: maxGroups,
      positions,
    };

    return { results, stats, error: null };
  } catch (err) {
    return {
      results: [],
      stats: null,
      error: err instanceof Error ? err.message : '正则表达式语法错误',
    };
  }
}

export function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
