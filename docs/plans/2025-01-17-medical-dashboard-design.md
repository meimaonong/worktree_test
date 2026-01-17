# 医疗系统数据看板设计文档

## 概述

本设计文档描述了一个面向医院管理层/行政人员的医疗数据看板系统。该看板提供患者统计、财务指标、资源使用率和医疗质量四大类核心数据的可视化展示,帮助管理层快速了解医院运营状况。

## 技术栈

- **前端框架**: Vue 3 (Composition API + `<script setup>`)
- **类型系统**: TypeScript
- **构建工具**: Vite
- **图表库**: ECharts 5.x
- **数据源**: 模拟数据

## 整体架构

### 页面布局

采用经典仪表盘布局:

- **顶部区域**: 关键指标卡片(KPI Cards),横向排列4-6个核心数据卡片
  - 显示今日门诊量、当前住院人数、本月收入、床位使用率等核心指标
  - 大号数字配合趋势图标和涨跌幅百分比
  - 悬停时轻微放大效果

- **主体区域**: 响应式网格布局
  - 2-3行,每行2-3个图表组件
  - 使用 CSS Grid 实现自适应
  - 大屏幕3列,中屏幕2列,小屏幕1列

### 组件结构

```
App.vue (主容器)
├── DashboardHeader.vue (标题栏)
├── KPICards.vue (关键指标卡片容器)
│   ├── KPICard.vue (单个指标卡片)
└── ChartsGrid.vue (图表网格容器)
    ├── PatientStatsChart.vue (患者统计图表)
    ├── FinanceChart.vue (财务指标图表)
    ├── ResourceUsageChart.vue (资源使用率图表)
    ├── QualityMetricsChart.vue (医疗质量图表)
    └── DepartmentComparison.vue (科室对比图表)
```

## 数据模型

### 核心类型定义

```typescript
// KPI指标数据
interface KPIMetric {
  id: string;
  title: string;
  value: number | string;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  icon: string;
}

// 患者统计数据
interface PatientStats {
  daily: number[];        // 近30天每日门诊量
  inpatients: {
    current: number;
    byDepartment: Record<string, number>;
  };
  emergency: {
    today: number;
    avgWaitTime: number;
  };
}

// 财务指标数据
interface FinanceMetrics {
  monthlyRevenue: number[];
  monthlyExpense: number[];
  settlementRate: number;
  revenueByType: {
    outpatient: number;
    inpatient: number;
    pharmacy: number;
    other: number;
  };
}

// 资源使用率数据
interface ResourceUsage {
  bedOccupancy: {
    total: number;
    used: number;
    byDepartment: Record<string, { total: number; used: number }>;
  };
  equipmentUtilization: Record<string, number>;
  staffWorkload: {
    doctors: { total: number; active: number };
    nurses: { total: number; active: number };
  };
}

// 医疗质量数据
interface QualityMetrics {
  accuracy: number;
  recovery: number;
  satisfaction: number;
  readmission: number;
  monthlyScores: {
    month: string;
    score: number;
  }[];
}
```

### 模拟数据生成

- 使用随机算法生成合理范围的数值
- 确保数据间的逻辑关联性
- 生成时间序列数据(近30天、近12个月)

## UI设计

### 视觉风格

- **主色调**: 蓝色 `#007bff`、绿色 `#28a745`
- **背景色**: 浅灰 `#f5f7fa`
- **卡片背景**: 白色,带轻微阴影
- **圆角**: 8px
- **间距**: 16px
- **字体**: 数字使用等宽字体

### 关键指标卡片

- 尺寸: 高度 120px,宽度自适应
- 布局: 左侧图标 | 中间指标名称和数值 | 右侧趋势
- 趋势颜色: 上升绿色、下降红色
- 悬停效果: 轻微放大

### 图表容器

- 标题栏: 图表名称 + 图例说明
- 最小高度: 300px
- 圆角边框 + 白色背景
- 响应式布局

## 图表配置

### 通用配置

- 主题: 亮色,医疗蓝绿色系
- 动画: 1000ms,缓动效果
- 提示框: axis触发,半透明背景
- 图例: 顶部居中或右侧
- 网格线: 浅灰色虚线

### 具体图表

#### 1. 患者统计-趋势折线图
- 类型: 折线图 + 面积填充
- X轴: 近30天日期
- Y轴: 门诊人数
- 特性: 平滑曲线、渐变填充、最大最小值标记、数据缩放滑动条

#### 2. 患者统计-科室对比柱状图
- 类型: 柱状图
- X轴: 科室名称
- Y轴: 住院人数
- 特性: 不同科室不同颜色、显示数值标签

#### 3. 财务指标-收支双轴图
- 类型: 双轴折线图
- X轴: 近12个月份
- 左Y轴: 收入(万元)
- 右Y轴: 支出(万元)
- 系列: 收入蓝色实线,支出橙色虚线

#### 4. 财务指标-收入构成饼图
- 类型: 环形饼图
- 内径: 40%
- 特性: 显示百分比标签、图例右侧

#### 5. 资源使用率-床位仪表盘
- 类型: 仪表盘(gauge)
- 刻度: 0-100%
- 颜色分段: 0-60%绿色, 60-85%黄色, 85-100%红色
- 详情: 显示具体数量

#### 6. 资源使用率-科室床位堆叠柱状图
- 类型: 堆叠柱状图
- X轴: 科室名称
- Y轴: 床位数
- 系列: 已用床位(深色), 空余床位(浅色)

#### 7. 医疗质量-雷达图
- 指标: 诊断准确率、治愈率、患者满意度、手术成功率、再入院率、平均住院日
- 系列: 当月、上月(对比)
- 特性: 半透明区域填充

#### 8. 医疗质量-月度评分折线图
- 类型: 折线图
- X轴: 近12个月份
- Y轴: 综合评分(0-100)
- 特性: 目标值标记线(90分)

## 交互设计

- 所有图表支持鼠标悬停显示详细数据
- 图例可点击切换显示/隐藏数据系列
- 图表响应窗口大小变化自动调整
- 卡片悬停有轻微放大效果

## 开发计划

### 第一阶段:基础架构
- 创建项目结构
- 安装依赖(vue-echarts, echarts)
- 设置路由和布局

### 第二阶段:数据层
- 创建 TypeScript 类型定义
- 实现模拟数据生成器
- 创建数据服务层

### 第三阶段:UI组件
- 开发 KPICard 组件
- 开发图表容器组件
- 实现响应式布局

### 第四阶段:图表集成
- 集成患者统计图表
- 集成财务指标图表
- 集成资源使用率图表
- 集成医疗质量图表

### 第五阶段:优化和完善
- 性能优化
- 样式调整
- 代码重构
- 添加注释和文档

## 文件结构

```
src/
├── components/
│   ├── DashboardHeader.vue
│   ├── KPICard.vue
│   ├── KPICards.vue
│   ├── ChartsGrid.vue
│   ├── PatientStatsChart.vue
│   ├── FinanceChart.vue
│   ├── ResourceUsageChart.vue
│   ├── QualityMetricsChart.vue
│   └── DepartmentComparison.vue
├── types/
│   └── index.ts
├── data/
│   └── mockData.ts
├── App.vue
├── main.ts
└── style.css
```

## 依赖项

需要安装的npm包:
- `echarts`: 图表库核心
- `vue-echarts`: Vue 3 集成

```bash
npm install echarts vue-echarts
```

## 总结

本设计文档描述了一个功能完整的医疗数据看板系统,采用现代化的技术栈(Vue 3 + TypeScript + ECharts),提供了清晰的数据可视化方案,帮助医院管理层更好地了解和决策。
