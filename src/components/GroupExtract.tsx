import React from 'react';
import { Brackets } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { getGroupColorClass } from '@/utils/highlight';

function getGroupBgColor(groupIndex: number): string {
  const colors = ['bg-orange-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500'];
  return colors[(groupIndex - 1) % colors.length];
}

const GroupExtract: React.FC = () => {
  const { matchResults, matchStats } = useAppStore();

  const hasGroups = matchStats && matchStats.totalGroups > 0;

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <Brackets className="w-5 h-5 text-green-400" />
        <h2 className="text-lg font-semibold text-slate-100">分组提取</h2>
      </div>

      {!hasGroups || matchResults.length === 0 ? (
        <div className="text-center py-8 text-slate-500">
          <Brackets className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="text-sm">暂无分组匹配结果</p>
          <p className="text-xs mt-1">在正则表达式中使用 () 创建捕获组</p>
        </div>
      ) : (
        <div className="space-y-4 max-h-[350px] overflow-y-auto scrollbar-thin pr-1">
          {matchResults.map((result, matchIdx) => (
            <div
              key={matchIdx}
              className="bg-slate-800/30 border border-slate-700/30 rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-300">
                  匹配 #{matchIdx + 1}
                </span>
                <code className="text-xs font-mono text-accent-cyan bg-accent-cyan/10 px-2 py-0.5 rounded">
                  {result.fullMatch}
                </code>
              </div>

              {result.groups.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-700/30">
                        <th className="text-left py-2 px-3 text-slate-400 font-medium text-xs">
                          组索引
                        </th>
                        <th className="text-left py-2 px-3 text-slate-400 font-medium text-xs">
                          组名
                        </th>
                        <th className="text-left py-2 px-3 text-slate-400 font-medium text-xs">
                          匹配值
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.groups.map((group) => (
                        <tr
                          key={group.index}
                          className="border-b border-slate-700/20 last:border-0"
                        >
                          <td className="py-2 px-3">
                            <span className={`inline-block w-6 h-6 rounded text-center text-xs font-mono text-white ${getGroupBgColor(group.index)}`}>
                              {group.index}
                            </span>
                          </td>
                          <td className="py-2 px-3 text-slate-300 font-mono text-xs">
                            {group.name || '-'}
                          </td>
                          <td className="py-2 px-3">
                            <mark className={getGroupColorClass(group.index)}>
                              {group.value}
                            </mark>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-sm text-slate-500 text-center py-2">
                  此匹配无捕获组
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GroupExtract;
