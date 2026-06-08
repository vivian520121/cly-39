import React from 'react';
import { List, MapPin, Hash, Layers } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const MatchDetails: React.FC = () => {
  const { matchResults, matchStats } = useAppStore();

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <List className="w-5 h-5 text-purple-400" />
        <h2 className="text-lg font-semibold text-slate-100">匹配详情</h2>
      </div>

      {!matchStats || matchStats.totalMatches === 0 ? (
        <div className="text-center py-8 text-slate-500">
          <List className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="text-sm">暂无匹配结果</p>
          <p className="text-xs mt-1">输入正则表达式和测试文本开始匹配</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-accent-cyan/10 border border-accent-cyan/30 rounded-xl p-3 text-center">
              <Hash className="w-5 h-5 mx-auto mb-1 text-accent-cyan" />
              <p className="text-2xl font-bold text-accent-cyan">{matchStats.totalMatches}</p>
              <p className="text-xs text-slate-400">匹配数量</p>
            </div>
            <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-3 text-center">
              <Layers className="w-5 h-5 mx-auto mb-1 text-green-400" />
              <p className="text-2xl font-bold text-green-400">{matchStats.totalGroups}</p>
              <p className="text-xs text-slate-400">捕获组数</p>
            </div>
            <div className="bg-accent-orange/10 border border-accent-orange/30 rounded-xl p-3 text-center">
              <MapPin className="w-5 h-5 mx-auto mb-1 text-accent-orange" />
              <p className="text-2xl font-bold text-accent-orange">{matchResults.reduce((acc, r) => acc + r.length, 0)}</p>
              <p className="text-xs text-slate-400">匹配字符</p>
            </div>
          </div>

          <div className="space-y-2 max-h-[280px] overflow-y-auto scrollbar-thin pr-1">
            {matchResults.map((result, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-slate-800/30 border border-slate-700/30 rounded-lg hover:bg-slate-700/30 transition-colors"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-accent-cyan/20 flex items-center justify-center text-accent-cyan font-mono text-sm font-medium">
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <code className="block text-sm font-mono text-slate-200 truncate">
                    {result.fullMatch}
                  </code>
                  <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      索引: {result.index}
                    </span>
                    <span className="flex items-center gap-1">
                      <Hash className="w-3 h-3" />
                      长度: {result.length}
                    </span>
                    <span>
                      位置: {result.index} - {result.index + result.length}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MatchDetails;
