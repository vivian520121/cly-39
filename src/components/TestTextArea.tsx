import React, { useRef, useEffect } from 'react';
import { FileText, Hash } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { splitTextForHighlight } from '@/utils/highlight';

const TestTextArea: React.FC = () => {
  const { testText, matchResults, matchStats, setTestText } = useAppStore();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);

  const segments = splitTextForHighlight(testText, matchResults);

  const handleScroll = () => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  useEffect(() => {
    handleScroll();
  }, [testText, matchResults]);

  const sampleText = `示例文本：
手机号：13812345678, 15987654321
邮箱：test@example.com, hello.world@company.cn
网址：https://www.example.com, http://test.org/path?query=1
身份证：110101199003076543, 310102198512129876
日期：2024-01-15, 2023/12/25
时间：09:30, 14:25:30
IP地址：192.168.1.1, 10.0.0.255
颜色：#fff, #FF5733, #0ea5e9
中文：这是一段中文测试文本
数字：123, -45.67, 3.14159`;

  const handleLoadSample = () => {
    setTestText(sampleText);
  };

  return (
    <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-accent-orange" />
          <h2 className="text-lg font-semibold text-slate-100">测试文本</h2>
        </div>
        <div className="flex items-center gap-3">
          {matchStats && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-cyan/10 border border-accent-cyan/30 rounded-full">
              <Hash className="w-4 h-4 text-accent-cyan" />
              <span className="text-sm font-medium text-accent-cyan">
                {matchStats.totalMatches} 个匹配
              </span>
            </div>
          )}
          {!testText && (
            <button
              onClick={handleLoadSample}
              className="text-sm text-accent-cyan hover:text-cyan-400 transition-colors"
            >
              加载示例
            </button>
          )}
        </div>
      </div>

      <div className="relative h-[400px]">
        <div
          ref={highlightRef}
          className="absolute inset-0 p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap break-words overflow-auto scrollbar-thin pointer-events-none"
          aria-hidden="true"
        >
          {segments.map((segment, index) => (
            segment.isMatch ? (
              <mark key={index}>{segment.text}</mark>
            ) : (
              <span key={index} className="text-transparent">{segment.text}</span>
            )
          ))}
        </div>

        <textarea
          ref={textareaRef}
          value={testText}
          onChange={(e) => setTestText(e.target.value)}
          onScroll={handleScroll}
          placeholder="在此粘贴或输入待测试的文本..."
          className="absolute inset-0 w-full h-full p-4 bg-transparent font-mono text-sm leading-relaxed text-slate-100 resize-none focus:outline-none placeholder-slate-500 scrollbar-thin z-10"
          spellCheck={false}
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
        <span>字符数：{testText.length}</span>
        <span>行数：{testText ? testText.split('\n').length : 0}</span>
      </div>
    </div>
  );
};

export default TestTextArea;
