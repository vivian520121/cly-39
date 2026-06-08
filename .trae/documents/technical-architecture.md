## 1. 架构设计

```mermaid
graph TD
    subgraph "前端应用"
        A["React 组件层"] --> B["状态管理层 (Zustand)"]
        B --> C["工具函数层"]
        C --> D["本地存储层 (localStorage)"]
    end
    
    A --> E["正则输入组件"]
    A --> F["测试文本组件"]
    A --> G["模板组件"]
    A --> H["分组提取组件"]
    A --> I["匹配详情组件"]
    A --> J["收藏管理组件"]
    
    C --> K["正则匹配工具"]
    C --> L["高亮渲染工具"]
    C --> M["存储管理工具"]
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite@5
- **样式方案**：Tailwind CSS@3
- **状态管理**：Zustand
- **图标库**：Lucide React
- **数据存储**：浏览器 localStorage（本地收藏功能）
- **代码高亮**：自定义高亮渲染

## 3. 目录结构

```
src/
├── components/
│   ├── RegexInput.tsx        # 正则输入组件
│   ├── TestTextArea.tsx      # 测试文本区组件
│   ├── TemplateList.tsx      # 常用模板组件
│   ├── GroupExtract.tsx      # 分组提取组件
│   ├── MatchDetails.tsx      # 匹配详情组件
│   └── FavoriteList.tsx      # 收藏管理组件
├── hooks/
│   └── useRegexMatch.ts      # 正则匹配 Hook
├── store/
│   └── useAppStore.ts        # 应用状态管理
├── utils/
│   ├── regex.ts              # 正则工具函数
│   ├── highlight.ts          # 高亮渲染工具
│   └── storage.ts            # 本地存储工具
├── types/
│   └── index.ts              # 类型定义
├── data/
│   └── templates.ts          # 常用模板数据
├── App.tsx
├── main.tsx
└── index.css
```

## 4. 数据模型

### 4.1 类型定义

```typescript
// 正则模板
interface RegexTemplate {
  id: string;
  name: string;
  pattern: string;
  flags: string;
  description: string;
  category: string;
}

// 收藏的正则
interface FavoriteRegex {
  id: string;
  name: string;
  pattern: string;
  flags: string;
  createdAt: number;
}

// 匹配结果
interface MatchResult {
  fullMatch: string;
  index: number;
  length: number;
  groups: GroupMatch[];
}

// 分组匹配
interface GroupMatch {
  index: number;
  name?: string;
  value: string;
}

// 匹配统计
interface MatchStats {
  totalMatches: number;
  totalGroups: number;
  positions: Array<{ start: number; end: number }>;
}
```

### 4.2 应用状态

```typescript
interface AppState {
  pattern: string;
  flags: {
    global: boolean;
    ignoreCase: boolean;
    multiline: boolean;
  };
  testText: string;
  matchResults: MatchResult[];
  matchStats: MatchStats | null;
  error: string | null;
  favorites: FavoriteRegex[];
  activeTab: 'details' | 'favorites';
}
```

## 5. 核心功能实现方案

### 5.1 正则匹配引擎

- 使用原生 `RegExp` 和 `String.matchAll()` 进行匹配
- 支持 g (全局)、i (忽略大小写)、m (多行) 修饰符
- 实时匹配：使用防抖优化性能，避免频繁计算
- 语法错误捕获：try-catch 包裹正则构造，友好提示错误

### 5.2 高亮渲染

- 基于匹配结果的索引位置，将文本分割为多个片段
- 使用 `<mark>` 标签包裹匹配内容，自定义样式
- 支持多匹配同时高亮，不同分组使用不同色调
- 保持原文本的换行和空格格式

### 5.3 本地收藏

- 使用 localStorage 存储收藏数据
- 支持添加、删除、一键应用收藏
- 数据持久化，刷新页面不丢失
- 收藏数量限制（最多 50 条）

### 5.4 性能优化

- 匹配计算使用 requestIdleCallback 或 setTimeout 调度
- 大文本检测，超过 10000 字符时提示性能警告
- 防抖处理输入事件，延迟 150ms 后执行匹配
