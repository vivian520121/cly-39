import React, { useState } from 'react';
import { Bookmark, ChevronRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { regexTemplates, templateCategories } from '@/data/templates';
import { RegexTemplate } from '@/types';

const TemplateList: React.FC = () => {
  const { applyTemplate } = useAppStore();
  const [activeCategory, setActiveCategory] = useState('全部');
  const [hoveredTemplate, setHoveredTemplate] = useState<string | null>(null);

  const filteredTemplates = activeCategory === '全部'
    ? regexTemplates
    : regexTemplates.filter(t => t.category === activeCategory);

  const handleApplyTemplate = (template: RegexTemplate) => {
    applyTemplate(template);
  };

  return (
    <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
      <div className="flex items-center gap-2 mb-4">
        <Bookmark className="w-5 h-5 text-accent-cyan" />
        <h2 className="text-lg font-semibold text-slate-100">常用模板</h2>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {templateCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
              activeCategory === category
                ? 'bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/50'
                : 'bg-slate-700/30 text-slate-400 border border-transparent hover:bg-slate-700/50 hover:text-slate-300'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="space-y-2 max-h-[300px] overflow-y-auto scrollbar-thin pr-1">
        {filteredTemplates.map((template) => (
          <div
            key={template.id}
            onMouseEnter={() => setHoveredTemplate(template.id)}
            onMouseLeave={() => setHoveredTemplate(null)}
            onClick={() => handleApplyTemplate(template)}
            className="group p-3 bg-slate-800/30 hover:bg-slate-700/40 border border-slate-700/30 hover:border-accent-cyan/30 rounded-lg cursor-pointer transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-slate-200 group-hover:text-accent-cyan transition-colors">
                {template.name}
              </span>
              <ChevronRight className={`w-4 h-4 transition-all duration-200 ${
                hoveredTemplate === template.id
                  ? 'text-accent-cyan translate-x-1'
                  : 'text-slate-500'
              }`} />
            </div>
            <p className="text-xs text-slate-500 mb-2">{template.description}</p>
            <code className="block text-xs font-mono text-slate-400 bg-slate-900/50 px-2 py-1 rounded truncate">
              /{template.pattern}/{template.flags}
            </code>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateList;
