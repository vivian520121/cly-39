import React from 'react';
import { Heart, Trash2, Play, Clock } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { formatDate } from '@/utils/storage';
import { FavoriteRegex } from '@/types';

const FavoriteList: React.FC = () => {
  const { favorites, removeFavorite, applyFavorite } = useAppStore();

  const handleApply = (favorite: FavoriteRegex) => {
    applyFavorite(favorite);
  };

  const handleRemove = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    removeFavorite(id);
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <Heart className="w-5 h-5 text-pink-400" />
        <h2 className="text-lg font-semibold text-slate-100">我的收藏</h2>
        <span className="ml-auto text-xs text-slate-500">
          {favorites.length}/50
        </span>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          <Heart className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="text-sm">暂无收藏的正则表达式</p>
          <p className="text-xs mt-1">点击输入区的心形图标收藏常用正则</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-[500px] overflow-y-auto scrollbar-thin pr-1">
          {favorites.map((favorite) => (
            <div
              key={favorite.id}
              className="group p-4 bg-slate-800/30 border border-slate-700/30 rounded-lg hover:bg-slate-700/40 hover:border-pink-500/30 transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-slate-200 group-hover:text-pink-400 transition-colors">
                    {favorite.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500">
                    <Clock className="w-3 h-3" />
                    {formatDate(favorite.createdAt)}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleApply(favorite)}
                    className="p-2 rounded-lg hover:bg-accent-cyan/20 text-slate-400 hover:text-accent-cyan transition-all opacity-0 group-hover:opacity-100"
                    title="应用此正则"
                  >
                    <Play className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => handleRemove(favorite.id, e)}
                    className="p-2 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all opacity-0 group-hover:opacity-100"
                    title="删除收藏"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <code className="block text-xs font-mono text-slate-400 bg-slate-900/50 px-2 py-1.5 rounded truncate">
                /{favorite.pattern}/{favorite.flags}
              </code>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoriteList;
