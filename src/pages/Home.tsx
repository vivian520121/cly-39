import React, { useState } from 'react';
import { Regex, Github, Info, List, Heart } from 'lucide-react';
import RegexInput from '@/components/RegexInput';
import TestTextArea from '@/components/TestTextArea';
import TemplateList from '@/components/TemplateList';
import MatchDetails from '@/components/MatchDetails';
import GroupExtract from '@/components/GroupExtract';
import FavoriteList from '@/components/FavoriteList';
import { useAppStore } from '@/store/useAppStore';

type RightTab = 'details' | 'groups' | 'favorites';

const Home: React.FC = () => {
  const { activeTab, setActiveTab } = useAppStore();
  const [rightTab, setRightTab] = useState<RightTab>('details');
  const [showAbout, setShowAbout] = useState(false);

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-700/30 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-orange flex items-center justify-center">
                <Regex className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-100">Regex Tester</h1>
                <p className="text-xs text-slate-500">在线正则表达式测试工具</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAbout(true)}
                className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors text-slate-400 hover:text-slate-200"
                title="关于"
              >
                <Info className="w-5 h-5" />
              </button>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors text-slate-400 hover:text-slate-200"
                title="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1800px] mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <RegexInput />
            <TemplateList />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <TestTextArea />
            
            <div className="flex border-b border-slate-700/30">
              <button
                onClick={() => setActiveTab('details')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                  activeTab === 'details'
                    ? 'border-accent-cyan text-accent-cyan'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <List className="w-4 h-4" />
                匹配详情
              </button>
              <button
                onClick={() => setActiveTab('favorites')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                  activeTab === 'favorites'
                    ? 'border-pink-500 text-pink-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Heart className="w-4 h-4" />
                我的收藏
              </button>
            </div>

            <div className="min-h-[400px]">
              {activeTab === 'details' ? (
                <MatchDetails />
              ) : (
                <FavoriteList />
              )}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="flex border-b border-slate-700/30">
              <button
                onClick={() => setRightTab('details')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                  rightTab === 'details'
                    ? 'border-purple-500 text-purple-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <List className="w-4 h-4" />
                匹配列表
              </button>
              <button
                onClick={() => setRightTab('groups')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                  rightTab === 'groups'
                    ? 'border-green-500 text-green-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Regex className="w-4 h-4" />
                分组提取
              </button>
              <button
                onClick={() => setRightTab('favorites')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                  rightTab === 'favorites'
                    ? 'border-pink-500 text-pink-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Heart className="w-4 h-4" />
                收藏管理
              </button>
            </div>

            <div className="min-h-[500px]">
              {rightTab === 'details' && <MatchDetails />}
              {rightTab === 'groups' && <GroupExtract />}
              {rightTab === 'favorites' && <FavoriteList />}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-700/30 mt-12 py-6">
        <div className="max-w-[1800px] mx-auto px-6 text-center">
          <p className="text-sm text-slate-500">
            Regex Tester - 专为前端开发者打造的在线正则表达式测试工具
          </p>
        </div>
      </footer>

      {showAbout && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="glass-card p-8 w-[500px] max-w-[90vw] animate-slide-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-orange flex items-center justify-center">
                <Regex className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-100">Regex Tester</h2>
                <p className="text-sm text-slate-500">版本 1.0.0</p>
              </div>
            </div>
            
            <div className="space-y-4 text-sm text-slate-300">
              <p>
                一款专为前端开发者设计的在线正则表达式测试工具，支持实时匹配、语法高亮、分组提取、常用模板和本地收藏等功能。
              </p>
              
              <div className="space-y-2">
                <h3 className="font-semibold text-slate-200">主要功能：</h3>
                <ul className="list-disc list-inside space-y-1 text-slate-400">
                  <li>正则表达式输入与修饰符选择 (g/i/m)</li>
                  <li>实时匹配结果高亮显示</li>
                  <li>12+ 常用正则模板一键填入</li>
                  <li>捕获分组内容提取展示</li>
                  <li>匹配详情统计（数量、索引、位置）</li>
                  <li>本地收藏常用正则表达式</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowAbout(false)}
                className="btn-primary"
              >
                知道了
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
