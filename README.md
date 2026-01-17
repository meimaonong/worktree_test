# 医疗系统数据看板

一个面向医院管理层的医疗数据可视化看板,使用 Vue 3 + TypeScript + ECharts 构建。

## 功能特性

- 📊 关键指标卡片: 实时展示门诊量、住院人数、收入等核心KPI
- 📈 患者统计: 门诊量趋势、各科室住院人数对比
- 💰 财务指标: 月度收支趋势、收入构成分析
- 🛏️ 资源使用率: 床位使用率仪表盘、科室床位对比
- ⭐ 医疗质量: 质量指标雷达图、月度评分趋势

## 技术栈

- **框架**: Vue 3 (Composition API + Script Setup)
- **语言**: TypeScript
- **构建工具**: Vite
- **图表库**: ECharts + vue-echarts

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```
src/
├── components/          # Vue组件
│   ├── KPICard.vue
│   ├── KPICards.vue
│   ├── ChartCard.vue
│   ├── PatientStatsChart.vue
│   ├── FinanceChart.vue
│   ├── ResourceUsageChart.vue
│   └── QualityMetricsChart.vue
├── data/               # 数据层
│   └── mockData.ts     # 模拟数据生成器
├── types/              # TypeScript类型定义
│   └── index.ts
├── App.vue             # 主应用组件
├── main.ts             # 应用入口
└── style.css           # 全局样式
```

## 数据说明

当前版本使用模拟数据,数据通过 `src/data/mockData.ts` 中的生成函数创建。生产环境应替换为真实的API调用。

## 浏览器支持

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

## 开发说明

- 使用 Composition API 和 `<script setup>` 语法
- 遵循 TypeScript 严格模式
- 组件采用模块化设计,便于维护和扩展

## License

MIT
