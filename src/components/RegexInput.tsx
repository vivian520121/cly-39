import React, { useState } from 'react';
import { Code2, AlertCircle, Heart, RotateCcw, Copy, Check } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { buildFlagsString } from '@/utils/regex';

const RegexInput: React.FC = () => {
  const {
    pattern,
    flags,
    error,
    setPattern,
    setFlag,
    addFavorite,
    clearAll,
  } = useAppStore();

  const [showFavDialog, setShowFavDialog] = useState(false);
  const [favName, setFavName] = useState('');
  const [copied, setCopied] = useState(false);

  const handleFlagToggle = (flag: 'global' | 'ignoreCase' | 'multiline') => {
    setFlag(flag, !flags[flag]);
  };

  const handleCopy = async () => {
    const flagsStr = buildFlagsString(flags);
    const fullRegex = `/${pattern}/${flagsStr}`;
    await navigator.clipboard.writeText(fullRegex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddFavorite = () => {
    if (favName.trim()) {
      addFavorite(favName.trim());
      setFavName('');
      setShowFavDialog(false);
    }
  };

  return (
    <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Code2 className="w-5 h-5 text-accent-cyan" />
          <h2 className="text-lg font-semibold text-slate-100">正则表达式</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors text-slate-400 hover:text-slate-200"
            title="复制正则表达式"
          >
            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
          </button>
          <button
            onClick={() => pattern.trim() && setShowFavDialog(true)}
            disabled={!pattern.trim()}
            className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors text-slate-400 hover:text-pink-400 disabled:opacity-50 disabled:cursor-not-allowed"
            title="收藏当前正则"
          >
            <Heart className="w-4 h-4" />
          </button>
          <button
            onClick={clearAll}
            className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors text-slate-400 hover:text-slate-200"
            title="清空所有"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="relative mb-4">
        <div className="flex items-center bg-slate-900/50 border border-slate-700/50 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-accent-cyan/50 focus-within:border-accent-cyan/50 transition-all">
          <span className="px-3 py-3 text-slate-500 font-mono text-lg">/</span>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="输入正则表达式..."
            className="flex-1 bg-transparent py-3 text-slate-100 font-mono text-sm focus:outline-none placeholder-slate-500"
            spellCheck={false}
          />
          <span className="px-3 py-3 text-slate-500 font-mono text-lg">
            /{buildFlagsString(flags)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <span className="text-sm text-slate-400">修饰符：</span>
        <div className="flex gap-2">
          <button
            onClick={() => handleFlagToggle('global')}
            className={`flag-btn ${flags.global ? 'flag-btn-active' : 'flag-btn-inactive'}`}
            title="全局匹配 (global)"
          >
            g
          </button>
          <button
            onClick={() => handleFlagToggle('ignoreCase')}
            className={`flag-btn ${flags.ignoreCase ? 'flag-btn-active' : 'flag-btn-inactive'}`}
            title="忽略大小写 (ignoreCase)"
          >
            i
          </button>
          <button
            onClick={() => handleFlagToggle('multiline')}
            className={`flag-btn ${flags.multiline ? 'flag-btn-active' : 'flag-btn-inactive'}`}
            title="多行匹配 (multiline)"
          >
            m
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg animate-shake">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-400">语法错误</p>
            <p className="text-xs text-red-300/80 mt-1">{error}</p>
          </div>
        </div>
      )}

      {showFavDialog && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="glass-card p-6 w-96 animate-slide-up">
            <h3 className="text-lg font-semibold text-slate-100 mb-4">收藏正则表达式</h3>
            <input
              type="text"
              value={favName}
              onChange={(e) => setFavName(e.target.value)}
              placeholder="输入名称以便识别..."
              className="input-field mb-4"
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleAddFavorite()}
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowFavDialog(false)}
                className="btn-secondary"
              >
                取消
              </button>
              <button
                onClick={handleAddFavorite}
                disabled={!favName.trim()}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                收藏
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegexInput;
