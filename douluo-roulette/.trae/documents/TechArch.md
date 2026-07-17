# 斗罗大陆·穿越转盘游戏 技术架构

## 1. 架构设计

纯前端单页应用，无后端。状态由 Zustand 管理，并持久化到 localStorage 以支持"继续上次"。

```mermaid
flowchart LR
    "A[React UI]" --> "B[Zustand Store]"
    "B" --> "C[localStorage 持久化]"
    "B" --> "D[数据层 data/*.ts]"
    "A --> E[转盘动画 Canvas/SVG]"
    "A --> F[故事生成器 utils/storyGen]"
```

## 2. 技术栈

- **前端**：React@18 + TypeScript + Tailwind CSS@3
- **构建**：Vite
- **状态管理**：Zustand（含 persist 中间件）
- **图标**：lucide-react
- **字体**：Google Fonts（ZCOOL XiaoWei / Noto Serif SC）
- **后端**：无
- **数据库**：无（localStorage 持久化）

## 3. 路由定义

单页应用，仅一个根路由，内部用组件切换"阶段"：
| 阶段 | 组件 | 用途 |
|-----|------|------|
| start | StartScreen | 开始页 |
| casting | CastingStage | 角色铸造（6 转盘） |
| fate | FateStage | 命运流转事件循环 |
| ending | EndingModal | 结局展示 |

## 4. 数据模型

### 4.1 角色 CharacterState
```ts
interface CharacterState {
  era: EraOption;          // 穿越时代
  race: RaceOption;        // 种族
  gender: GenderOption;    // 性别
  age: AgeOption;          // 觉醒年龄
  spirit: SpiritOption;    // 武魂
  innatePower: number;     // 先天魂力 0-10
  level: number;           // 当前等级 0-100
  spiritRings: number;     // 魂环数
  spiritBones: string[];   // 魂骨
  abilities: string[];     // 能力标签
  darkValue: number;       // 邪神值 0-100
  fortune: number;         // 气运值
  turn: number;            // 命运回合数
}
```

### 4.2 故事 StoryLog
```ts
interface StoryEntry {
  id: string;
  phase: 'casting' | 'fate';
  step: string;            // 阶段名
  title: string;           // 事件名
  narrative: string;       // 叙事段落
  delta: Partial<CharacterState>; // 变化
  timestamp: number;
}
```

### 4.3 魂师头衔映射
| 等级 | 头衔 |
|-----|------|
| 0-10 | 魂士 |
| 11-20 | 魂师 |
| 21-30 | 大魂师 |
| 31-40 | 魂尊 |
| 41-50 | 魂宗 |
| 51-60 | 魂王 |
| 61-70 | 魂帝 |
| 71-80 | 魂圣 |
| 81-90 | 魂斗罗 |
| 91-95 | 封号斗罗 |
| 96-98 | 超级斗罗 |
| 99 | 极限斗罗 |
| 100 | 百级成神 |

## 5. 项目结构

```
douluo-roulette/
  src/
    components/
      RouletteWheel.tsx
      CharacterPanel.tsx
      StoryLog.tsx
      EventResult.tsx
      StartScreen.tsx
      EndingModal.tsx
      ParticleBackground.tsx
    data/
      eras.ts
      races.ts
      genders.ts
      ages.ts
      spirits.ts
      innatePowers.ts
      events.ts
      soulRanks.ts
    store/
      gameStore.ts
    types/
      index.ts
    utils/
      storyGen.ts
      soulRank.ts
    App.tsx
    main.tsx
    index.css
```
