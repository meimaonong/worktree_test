# 医疗系统数据看板实施计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 构建一个面向医院管理层的医疗数据看板,展示患者统计、财务指标、资源使用率和医疗质量四大类核心数据。

**Architecture:** 采用 Vue 3 Composition API + TypeScript + ECharts 技术栈。使用模块化组件设计,顶部展示关键指标卡片,主体区域使用响应式网格布局展示各类图表。

**Tech Stack:** Vue 3 (Script Setup), TypeScript, Vite, ECharts, vue-echarts

---

## 前置准备

### Task 1: 安装必要的依赖包

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`

**Step 1: 安装 ECharts 和 vue-echarts**

```bash
npm install echarts vue-echarts
```

**Step 2: 验证安装成功**

运行: `npm list echarts vue-echarts`
预期输出: 显示已安装的版本号

**Step 3: 提交**

```bash
git add package.json package-lock.json
git commit -m "feat: 安装 echarts 和 vue-echarts 依赖

添加图表库支持用于数据可视化"
```

---

## 数据层

### Task 2: 创建类型定义文件

**Files:**
- Create: `src/types/index.ts`

**Step 1: 创建类型定义文件**

```typescript
// KPI指标数据
export interface KPIMetric {
  id: string;
  title: string;
  value: number | string;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  icon: string;
}

// 患者统计数据
export interface PatientStats {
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
export interface FinanceMetrics {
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
export interface ResourceUsage {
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
export interface QualityMetrics {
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

**Step 2: 提交**

```bash
git add src/types/index.ts
git commit -m "feat: 添加数据类型定义

定义了KPI指标、患者统计、财务指标、资源使用率和医疗质量的核心数据类型"
```

---

### Task 3: 创建模拟数据生成器

**Files:**
- Create: `src/data/mockData.ts`

**Step 1: 创建工具函数**

```typescript
// 生成随机数
export const random = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// 生成日期数组
export const generateDates = (days: number): string[] => {
  const dates: string[] = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dates.push(`${date.getMonth() + 1}/${date.getDate()}`);
  }
  return dates;
};

// 生成月份数组
export const generateMonths = (count: number): string[] => {
  const months: string[] = [];
  const today = new Date();
  for (let i = count - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setMonth(date.getMonth() - i);
    months.push(`${date.getMonth() + 1}月`);
  }
  return months;
};
```

**Step 2: 提交**

```bash
git add src/data/mockData.ts
git commit -m "feat: 添加模拟数据工具函数

提供随机数生成、日期和月份数组生成等工具函数"
```

---

### Task 4: 创建KPI指标数据生成器

**Files:**
- Modify: `src/data/mockData.ts`

**Step 1: 添加KPI指标数据生成**

```typescript
import type { KPIMetric } from '../types';

export const generateKPIMetrics = (): KPIMetric[] => {
  return [
    {
      id: 'outpatient',
      title: '今日门诊量',
      value: random(800, 1200),
      unit: '人次',
      trend: Math.random() > 0.5 ? 'up' : 'down',
      trendValue: random(-10, 15),
      icon: '🏥'
    },
    {
      id: 'inpatients',
      title: '当前住院人数',
      value: random(400, 500),
      unit: '人',
      trend: Math.random() > 0.5 ? 'up' : 'down',
      trendValue: random(-5, 8),
      icon: '🛏️'
    },
    {
      id: 'revenue',
      title: '本月收入',
      value: random(2000, 3000),
      unit: '万元',
      trend: Math.random() > 0.5 ? 'up' : 'down',
      trendValue: random(-8, 12),
      icon: '💰'
    },
    {
      id: 'bed-occupancy',
      title: '床位使用率',
      value: random(75, 95),
      unit: '%',
      trend: Math.random() > 0.5 ? 'up' : 'down',
      trendValue: random(-3, 5),
      icon: '📊'
    },
    {
      id: 'satisfaction',
      title: '患者满意度',
      value: random(85, 98),
      unit: '分',
      trend: Math.random() > 0.5 ? 'up' : 'down',
      trendValue: random(-2, 3),
      icon: '⭐'
    },
    {
      id: 'emergency',
      title: '今日急诊量',
      value: random(100, 200),
      unit: '人次',
      trend: Math.random() > 0.5 ? 'up' : 'down',
      trendValue: random(-15, 20),
      icon: '🚨'
    }
  ];
};
```

**Step 2: 提交**

```bash
git add src/data/mockData.ts
git commit -m "feat: 添加KPI指标数据生成器

生成6个核心KPI指标的模拟数据"
```

---

### Task 5: 创建患者统计数据生成器

**Files:**
- Modify: `src/data/mockData.ts`

**Step 1: 添加患者统计数据生成**

```typescript
import type { PatientStats } from '../types';

export const generatePatientStats = (): PatientStats => {
  const departments = ['内科', '外科', '儿科', '妇产科', '骨科', '眼科', '耳鼻喉科'];

  return {
    daily: Array.from({ length: 30 }, () => random(800, 1200)),
    inpatients: {
      current: random(400, 500),
      byDepartment: departments.reduce((acc, dept) => {
        acc[dept] = random(30, 80);
        return acc;
      }, {} as Record<string, number>)
    },
    emergency: {
      today: random(100, 200),
      avgWaitTime: random(15, 45)
    }
  };
};
```

**Step 2: 提交**

```bash
git add src/data/mockData.ts
git commit -m "feat: 添加患者统计数据生成器

生成门诊量、住院人数、急诊量等患者统计模拟数据"
```

---

### Task 6: 创建财务指标数据生成器

**Files:**
- Modify: `src/data/mockData.ts`

**Step 1: 添加财务指标数据生成**

```typescript
import type { FinanceMetrics } from '../types';

export const generateFinanceMetrics = (): FinanceMetrics => {
  return {
    monthlyRevenue: Array.from({ length: 12 }, () => random(2000, 3000)),
    monthlyExpense: Array.from({ length: 12 }, () => random(1500, 2200)),
    settlementRate: random(85, 98),
    revenueByType: {
      outpatient: random(800, 1200),
      inpatient: random(700, 1000),
      pharmacy: random(400, 600),
      other: random(100, 200)
    }
  };
};
```

**Step 2: 提交**

```bash
git add src/data/mockData.ts
git commit -m "feat: 添加财务指标数据生成器

生成月度收支、医保结算率、收入构成等财务模拟数据"
```

---

### Task 7: 创建资源使用率数据生成器

**Files:**
- Modify: `src/data/mockData.ts`

**Step 1: 添加资源使用率数据生成**

```typescript
import type { ResourceUsage } from '../types';

export const generateResourceUsage = (): ResourceUsage => {
  const departments = ['内科', '外科', '儿科', '妇产科', '骨科', 'ICU'];

  const byDepartment = departments.reduce((acc, dept) => {
    const total = random(50, 100);
    acc[dept] = {
      total,
      used: Math.floor(total * random(70, 95) / 100)
    };
    return acc;
  }, {} as Record<string, { total: number; used: number }>);

  const totalBeds = Object.values(byDepartment).reduce((sum, dept) => sum + dept.total, 0);
  const usedBeds = Object.values(byDepartment).reduce((sum, dept) => sum + dept.used, 0);

  return {
    bedOccupancy: {
      total: totalBeds,
      used: usedBeds,
      byDepartment
    },
    equipmentUtilization: {
      'CT机': random(75, 95),
      'MRI': random(70, 90),
      'X光机': random(80, 95),
      'B超机': random(85, 98)
    },
    staffWorkload: {
      doctors: { total: random(100, 150), active: random(80, 130) },
      nurses: { total: random(200, 300), active: random(170, 270) }
    }
  };
};
```

**Step 2: 提交**

```bash
git add src/data/mockData.ts
git commit -m "feat: 添加资源使用率数据生成器

生成床位使用率、设备利用率、人员工作负荷等资源模拟数据"
```

---

### Task 8: 创建医疗质量数据生成器

**Files:**
- Modify: `src/data/mockData.ts`

**Step 1: 添加医疗质量数据生成**

```typescript
import type { QualityMetrics } from '../types';
import { generateMonths } from './mockData';

export const generateQualityMetrics = (): QualityMetrics => {
  return {
    accuracy: random(92, 99),
    recovery: random(85, 98),
    satisfaction: random(85, 98),
    readmission: random(2, 8),
    monthlyScores: generateMonths(12).map((month, index) => ({
      month,
      score: random(85, 95)
    }))
  };
};

// 导出所有数据生成函数
export const getAllMockData = () => ({
  kpiMetrics: generateKPIMetrics(),
  patientStats: generatePatientStats(),
  financeMetrics: generateFinanceMetrics(),
  resourceUsage: generateResourceUsage(),
  qualityMetrics: generateQualityMetrics()
});
```

**Step 2: 提交**

```bash
git add src/data/mockData.ts
git commit -m "feat: 添加医疗质量数据生成器和导出函数

生成诊断准确率、治愈率、满意度等质量指标数据,
并提供统一的数据导出函数"
```

---

## UI组件层

### Task 9: 创建KPICard组件

**Files:**
- Create: `src/components/KPICard.vue`

**Step 1: 创建KPICard单文件组件**

```vue
<script setup lang="ts">
import type { KPIMetric } from '../types';

interface Props {
  metric: KPIMetric;
}

defineProps<Props>();
</script>

<template>
  <div class="kpi-card">
    <div class="kpi-icon">{{ metric.icon }}</div>
    <div class="kpi-content">
      <div class="kpi-title">{{ metric.title }}</div>
      <div class="kpi-value">
        <span class="value">{{ metric.value }}</span>
        <span class="unit">{{ metric.unit }}</span>
      </div>
    </div>
    <div class="kpi-trend" :class="metric.trend">
      <span v-if="metric.trend === 'up'" class="trend-icon">↑</span>
      <span v-else-if="metric.trend === 'down'" class="trend-icon">↓</span>
      <span v-else class="trend-icon">−</span>
      <span class="trend-value">{{ Math.abs(metric.trendValue) }}%</span>
    </div>
  </div>
</template>

<style scoped>
.kpi-card {
  display: flex;
  align-items: center;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
  min-height: 120px;
}

.kpi-card:hover {
  transform: scale(1.02);
}

.kpi-icon {
  font-size: 32px;
  margin-right: 16px;
}

.kpi-content {
  flex: 1;
}

.kpi-title {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.kpi-value {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.value {
  font-size: 28px;
  font-weight: bold;
  font-family: 'Courier New', monospace;
  color: #333;
}

.unit {
  font-size: 14px;
  color: #999;
}

.kpi-trend {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.trend-icon {
  font-size: 18px;
  font-weight: bold;
}

.trend-value {
  font-size: 12px;
  font-weight: 500;
}

.kpi-trend.up {
  color: #28a745;
}

.kpi-trend.down {
  color: #dc3545;
}

.kpi-trend.stable {
  color: #6c757d;
}
</style>
```

**Step 2: 提交**

```bash
git add src/components/KPICard.vue
git commit -m "feat: 添加KPICard组件

实现单个KPI指标卡片组件,支持图标、数值、趋势显示"
```

---

### Task 10: 创建KPICards容器组件

**Files:**
- Create: `src/components/KPICards.vue`

**Step 1: 创建KPICards容器组件**

```vue
<script setup lang="ts">
import KPICard from './KPICard.vue';
import type { KPIMetric } from '../types';

interface Props {
  metrics: KPIMetric[];
}

defineProps<Props>();
</script>

<template>
  <div class="kpi-cards">
    <KPICard
      v-for="metric in metrics"
      :key="metric.id"
      :metric="metric"
    />
  </div>
</template>

<style scoped>
.kpi-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

@media (max-width: 768px) {
  .kpi-cards {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 12px;
  }
}
</style>
```

**Step 2: 提交**

```bash
git add src/components/KPICards.vue
git commit -m "feat: 添加KPICards容器组件

实现KPI指标卡片的网格布局容器"
```

---

### Task 11: 创建图表基础容器组件

**Files:**
- Create: `src/components/ChartCard.vue`

**Step 1: 创建图表卡片容器**

```vue
<script setup lang="ts">
interface Props {
  title: string;
}

defineProps<Props>();
</script>

<template>
  <div class="chart-card">
    <div class="chart-header">
      <h3 class="chart-title">{{ title }}</h3>
    </div>
    <div class="chart-content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.chart-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 20px;
  min-height: 350px;
}

.chart-header {
  margin-bottom: 16px;
  border-bottom: 1px solid #eee;
  padding-bottom: 12px;
}

.chart-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.chart-content {
  height: 300px;
}
</style>
```

**Step 2: 提交**

```bash
git add src/components/ChartCard.vue
git commit -m "feat: 添加ChartCard基础容器组件

提供图表的统一样式容器"
```

---

### Task 12: 创建患者统计图表组件

**Files:**
- Create: `src/components/PatientStatsChart.vue`

**Step 1: 创建患者统计图表**

```vue
<script setup lang="ts">
import { computed } from 'vue';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { LineChart, BarChart } from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  DataZoomComponent
} from 'echarts/components';
import VChart from 'vue-echarts';
import type { PatientStats } from '../types';
import { generateDates } from '../data/mockData';

use([
  CanvasRenderer,
  LineChart,
  BarChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  DataZoomComponent
]);

interface Props {
  data: PatientStats;
}

const props = defineProps<Props>();

const outpatientOption = computed(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'cross' }
  },
  legend: {
    data: ['门诊量'],
    bottom: 0
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '15%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: generateDates(30),
    boundaryGap: false
  },
  yAxis: {
    type: 'value'
  },
  dataZoom: [
    {
      type: 'slider',
      show: true,
      xAxisIndex: [0],
      start: 70,
      end: 100
    }
  ],
  series: [
    {
      name: '门诊量',
      type: 'line',
      smooth: true,
      data: props.data.daily,
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(0, 123, 255, 0.3)' },
            { offset: 1, color: 'rgba(0, 123, 255, 0.05)' }
          ]
        }
      },
      itemStyle: { color: '#007bff' }
    }
  ]
}));

const inpatientOption = computed(() => {
  const departments = Object.keys(props.data.inpatients.byDepartment);
  const values = Object.values(props.data.inpatients.byDepartment);

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: departments
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '住院人数',
        type: 'bar',
        data: values,
        itemStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: '#28a745' },
            { offset: 1, color: '#20c997' }
          ]
        }
      }
    ]
  };
});
</script>

<template>
  <div class="patient-stats">
    <ChartCard title="门诊量趋势 (近30天)">
      <v-chart :option="outpatientOption" autoresize />
    </ChartCard>
    <ChartCard title="各科室住院人数">
      <v-chart :option="inpatientOption" autoresize />
    </ChartCard>
  </div>
</template>

<style scoped>
.patient-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
}

@media (max-width: 768px) {
  .patient-stats {
    grid-template-columns: 1fr;
  }
}
</style>
```

**Step 2: 提交**

```bash
git add src/components/PatientStatsChart.vue
git commit -m "feat: 添加患者统计图表组件

实现门诊量趋势折线图和各科室住院人数柱状图"
```

---

### Task 13: 创建财务指标图表组件

**Files:**
- Create: `src/components/FinanceChart.vue`

**Step 1: 创建财务指标图表**

```vue
<script setup lang="ts">
import { computed } from 'vue';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { LineChart, PieChart } from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components';
import VChart from 'vue-echarts';
import type { FinanceMetrics } from '../types';
import { generateMonths } from '../data/mockData';

use([
  CanvasRenderer,
  LineChart,
  PieChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
]);

interface Props {
  data: FinanceMetrics;
}

const props = defineProps<Props>();

const trendOption = computed(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'cross' }
  },
  legend: {
    data: ['收入', '支出'],
    bottom: 0
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '12%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: generateMonths(12)
  },
  yAxis: [
    {
      type: 'value',
      name: '收入(万元)',
      position: 'left'
    },
    {
      type: 'value',
      name: '支出(万元)',
      position: 'right'
    }
  ],
  series: [
    {
      name: '收入',
      type: 'line',
      yAxisIndex: 0,
      data: props.data.monthlyRevenue,
      smooth: true,
      itemStyle: { color: '#007bff' }
    },
    {
      name: '支出',
      type: 'line',
      yAxisIndex: 1,
      data: props.data.monthlyExpense,
      smooth: true,
      lineStyle: { type: 'dashed' },
      itemStyle: { color: '#fd7e14' }
    }
  ]
}));

const compositionOption = computed(() => {
  const data = props.data.revenueByType;
  return {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}万元 ({d}%)'
    },
    legend: {
      orient: 'vertical',
      right: '10%',
      top: 'center'
    },
    series: [
      {
        name: '收入构成',
        type: 'pie',
        radius: ['40%', '70%'],
        data: [
          { value: data.outpatient, name: '门诊收入' },
          { value: data.inpatient, name: '住院收入' },
          { value: data.pharmacy, name: '药品收入' },
          { value: data.other, name: '其他收入' }
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  };
});
</script>

<template>
  <div class="finance-charts">
    <ChartCard title="月度收支趋势 (近12月)">
      <v-chart :option="trendOption" autoresize />
    </ChartCard>
    <ChartCard title="收入构成分析">
      <v-chart :option="compositionOption" autoresize />
    </ChartCard>
  </div>
</template>

<style scoped>
.finance-charts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
}

@media (max-width: 768px) {
  .finance-charts {
    grid-template-columns: 1fr;
  }
}
</style>
```

**Step 2: 提交**

```bash
git add src/components/FinanceChart.vue
git commit -m "feat: 添加财务指标图表组件

实现月度收支趋势双轴图和收入构成环形饼图"
```

---

### Task 14: 创建资源使用率图表组件

**Files:**
- Create: `src/components/ResourceUsageChart.vue`

**Step 1: 创建资源使用率图表**

```vue
<script setup lang="ts">
import { computed } from 'vue';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { GaugeChart, BarChart } from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components';
import VChart from 'vue-echarts';
import type { ResourceUsage } from '../types';

use([
  CanvasRenderer,
  GaugeChart,
  BarChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
]);

interface Props {
  data: ResourceUsage;
}

const props = defineProps<Props>();

const occupancyRate = computed(() => {
  const { total, used } = props.data.bedOccupancy;
  return Math.round((used / total) * 100);
});

const gaugeOption = computed(() => ({
  series: [
    {
      type: 'gauge',
      startAngle: 180,
      endAngle: 0,
      min: 0,
      max: 100,
      splitNumber: 10,
      axisLine: {
        lineStyle: {
          width: 20,
          color: [
            [0.6, '#28a745'],
            [0.85, '#ffc107'],
            [1, '#dc3545']
          ]
        }
      },
      pointer: {
        icon: 'path://M12.8,0.7l12,40.1H0.7L12.8,0.7z',
        length: '12%',
        width: 20,
        offsetCenter: [0, '-60%'],
        itemStyle: { color: 'auto' }
      },
      axisTick: { length: 12, lineStyle: { color: 'auto', width: 2 } },
      splitLine: { length: 20, lineStyle: { color: 'auto', width: 5 } },
      axisLabel: {
        color: '#464646',
        fontSize: 14,
        distance: -60
      },
      title: {
        offsetCenter: [0, '-20%'],
        fontSize: 20
      },
      detail: {
        fontSize: 30,
        offsetCenter: [0, '0%'],
        valueAnimation: true,
        formatter: '{value}%'
      },
      data: [{ value: occupancyRate.value, name: '床位使用率' }]
    }
  ]
}));

const departmentOption = computed(() => {
  const departments = Object.keys(props.data.bedOccupancy.byDepartment);
  const usedData = departments.map(d => props.data.bedOccupancy.byDepartment[d].used);
  const totalData = departments.map(d => props.data.bedOccupancy.byDepartment[d].total);
  const freeData = totalData.map((t, i) => t - usedData[i]);

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    legend: {
      data: ['已用床位', '空余床位'],
      bottom: 0
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '12%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: departments
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '已用床位',
        type: 'bar',
        stack: 'bed',
        data: usedData,
        itemStyle: { color: '#007bff' }
      },
      {
        name: '空余床位',
        type: 'bar',
        stack: 'bed',
        data: freeData,
        itemStyle: { color: '#e9ecef' }
      }
    ]
  };
});
</script>

<template>
  <div class="resource-usage">
    <ChartCard title="床位总体使用率">
      <v-chart :option="gaugeOption" autoresize />
    </ChartCard>
    <ChartCard title="各科室床位使用情况">
      <v-chart :option="departmentOption" autoresize />
    </ChartCard>
  </div>
</template>

<style scoped>
.resource-usage {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
}

@media (max-width: 768px) {
  .resource-usage {
    grid-template-columns: 1fr;
  }
}
</style>
```

**Step 2: 提交**

```bash
git add src/components/ResourceUsageChart.vue
git commit -m "feat: 添加资源使用率图表组件

实现床位使用率仪表盘和科室床位堆叠柱状图"
```

---

### Task 15: 创建医疗质量图表组件

**Files:**
- Create: `src/components/QualityMetricsChart.vue`

**Step 1: 创建医疗质量图表**

```vue
<script setup lang="ts">
import { computed } from 'vue';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { RadarChart, LineChart, MarkLineComponent } from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components';
import VChart from 'vue-echarts';
import type { QualityMetrics } from '../types';
import { generateMonths } from '../data/mockData';

use([
  CanvasRenderer,
  RadarChart,
  LineChart,
  MarkLineComponent,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
]);

interface Props {
  data: QualityMetrics;
}

const props = defineProps<Props>();

const radarOption = computed(() => {
  const data = props.data;
  return {
    tooltip: {},
    legend: {
      data: ['当前指标'],
      bottom: 0
    },
    radar: {
      indicator: [
        { name: '诊断准确率', max: 100 },
        { name: '治愈率', max: 100 },
        { name: '患者满意度', max: 100 },
        { name: '再入院率(反向)', max: 10 },
        { name: '手术成功率', max: 100 }
      ],
      radius: '60%'
    },
    series: [
      {
        name: '质量指标',
        type: 'radar',
        data: [
          {
            value: [
              data.accuracy,
              data.recovery,
              data.satisfaction,
              10 - data.readmission,
              95
            ],
            name: '当前指标',
            areaStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  { offset: 0, color: 'rgba(0, 123, 255, 0.3)' },
                  { offset: 1, color: 'rgba(0, 123, 255, 0.1)' }
                ]
              }
            }
          }
        ]
      }
    ]
  };
});

const trendOption = computed(() => ({
  tooltip: {
    trigger: 'axis'
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: props.data.monthlyScores.map(s => s.month)
  },
  yAxis: {
    type: 'value',
    min: 80,
    max: 100
  },
  series: [
    {
      name: '综合评分',
      type: 'line',
      data: props.data.monthlyScores.map(s => s.score),
      smooth: true,
      markLine: {
        data: [{ yAxis: 90, name: '目标值' }],
        lineStyle: { color: '#28a745', type: 'dashed' }
      },
      itemStyle: { color: '#28a745' },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(40, 167, 69, 0.3)' },
            { offset: 1, color: 'rgba(40, 167, 69, 0.05)' }
          ]
        }
      }
    }
  ]
}));
</script>

<template>
  <div class="quality-metrics">
    <ChartCard title="医疗质量雷达图">
      <v-chart :option="radarOption" autoresize />
    </ChartCard>
    <ChartCard title="月度质量评分趋势 (目标90分)">
      <v-chart :option="trendOption" autoresize />
    </ChartCard>
  </div>
</template>

<style scoped>
.quality-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
}

@media (max-width: 768px) {
  .quality-metrics {
    grid-template-columns: 1fr;
  }
}
</style>
```

**Step 2: 提交**

```bash
git add src/components/QualityMetricsChart.vue
git commit -m "feat: 添加医疗质量图表组件

实现质量指标雷达图和月度评分趋势图"
```

---

## 应用集成

### Task 16: 更新主应用组件

**Files:**
- Modify: `src/App.vue`

**Step 1: 替换App.vue内容**

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import KPICards from './components/KPICards.vue';
import PatientStatsChart from './components/PatientStatsChart.vue';
import FinanceChart from './components/FinanceChart.vue';
import ResourceUsageChart from './components/ResourceUsageChart.vue';
import QualityMetricsChart from './components/QualityMetricsChart.vue';
import { getAllMockData } from './data/mockData';
import type { KPIMetric, PatientStats, FinanceMetrics, ResourceUsage, QualityMetrics } from './types';

const kpiMetrics = ref<KPIMetric[]>([]);
const patientStats = ref<PatientStats | null>(null);
const financeMetrics = ref<FinanceMetrics | null>(null);
const resourceUsage = ref<ResourceUsage | null>(null);
const qualityMetrics = ref<QualityMetrics | null>(null);

onMounted(() => {
  const data = getAllMockData();
  kpiMetrics.value = data.kpiMetrics;
  patientStats.value = data.patientStats;
  financeMetrics.value = data.financeMetrics;
  resourceUsage.value = data.resourceUsage;
  qualityMetrics.value = data.qualityMetrics;
});
</script>

<template>
  <div class="dashboard">
    <header class="dashboard-header">
      <h1>医院运营数据看板</h1>
      <p class="subtitle">实时监控医院核心运营指标</p>
    </header>

    <KPICards :metrics="kpiMetrics" />

    <section class="charts-section">
      <h2 class="section-title">患者统计</h2>
      <PatientStatsChart v-if="patientStats" :data="patientStats" />
    </section>

    <section class="charts-section">
      <h2 class="section-title">财务指标</h2>
      <FinanceChart v-if="financeMetrics" :data="financeMetrics" />
    </section>

    <section class="charts-section">
      <h2 class="section-title">资源使用率</h2>
      <ResourceUsageChart v-if="resourceUsage" :data="resourceUsage" />
    </section>

    <section class="charts-section">
      <h2 class="section-title">医疗质量</h2>
      <QualityMetricsChart v-if="qualityMetrics" :data="qualityMetrics" />
    </section>
  </div>
</template>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 24px;
}

.dashboard-header {
  margin-bottom: 32px;
  text-align: center;
}

.dashboard-header h1 {
  font-size: 32px;
  color: #333;
  margin: 0 0 8px 0;
}

.subtitle {
  font-size: 16px;
  color: #666;
  margin: 0;
}

.charts-section {
  margin-bottom: 32px;
}

.section-title {
  font-size: 20px;
  color: #333;
  margin: 0 0 16px 0;
  padding-left: 16px;
  border-left: 4px solid #007bff;
}

@media (max-width: 768px) {
  .dashboard {
    padding: 16px;
  }

  .dashboard-header h1 {
    font-size: 24px;
  }

  .subtitle {
    font-size: 14px;
  }
}
</style>
```

**Step 2: 提交**

```bash
git add src/App.vue
git commit -m "feat: 集成所有组件到主应用

完成医疗数据看板的主要功能集成"
```

---

### Task 17: 更新全局样式

**Files:**
- Modify: `src/style.css`

**Step 1: 更新全局样式**

```css
:root {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', sans-serif;
  line-height: 1.5;
  font-weight: 400;

  color-scheme: light;
  color: rgba(0, 0, 0, 0.87);
  background-color: #f5f7fa;

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0;
  display: flex;
  place-items: center;
  min-width: 320px;
  min-height: 100vh;
}

#app {
  width: 100%;
  margin: 0;
}

@media (max-width: 768px) {
  body {
    place-items: flex-start;
  }
}
```

**Step 2: 提交**

```bash
git add src/style.css
git commit -m "style: 更新全局样式

优化响应式布局和移动端适配"
```

---

## 验证与测试

### Task 18: 构建验证

**Step 1: 运行开发服务器**

```bash
npm run dev
```

预期: 服务器启动成功,显示可访问的URL (如 http://localhost:5173)

**Step 2: 在浏览器中打开应用**

访问显示的URL,验证:
- 所有KPI卡片正确显示
- 所有图表正确渲染
- 响应式布局正常工作

**Step 3: 运行生产构建**

```bash
npm run build
```

预期: 构建成功,无TypeScript错误

**Step 4: 提交**

```bash
git add .
git commit -m "test: 验证应用构建和运行

确认所有组件正常工作,构建成功"
```

---

### Task 19: 添加README文档

**Files:**
- Modify: `README.md`

**Step 1: 更新README**

```markdown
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

\`\`\`bash
npm install
\`\`\`

### 开发模式

\`\`\`bash
npm run dev
\`\`\`

### 构建生产版本

\`\`\`bash
npm run build
\`\`\`

### 预览生产构建

\`\`\`bash
npm run preview
\`\`\`

## 项目结构

\`\`\`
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
\`\`\`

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
```

**Step 2: 提交**

```bash
git add README.md
git commit -m "docs: 更新README文档

添加项目介绍、功能特性、技术栈和使用说明"
```

---

### Task 20: 最终验证和清理

**Step 1: 检查是否有未提交的更改**

```bash
git status
```

预期: 显示工作目录干净 (working tree clean)

**Step 2: 查看提交历史**

```bash
git log --oneline -10
```

预期: 显示所有任务提交记录

**Step 3: 最终构建测试**

```bash
npm run build
```

预期: 构建成功,无错误

**Step 4: 清理并提交**

```bash
git add .
git commit -m "feat: 完成医疗系统数据看板实施

实现完整的医疗数据可视化看板,包含:
- KPI关键指标展示
- 患者统计分析
- 财务指标监控
- 资源使用率追踪
- 医疗质量评估

所有功能已完成并通过构建验证"
```

---

## 实施完成检查清单

- [ ] 所有依赖包已安装
- [ ] 类型定义文件已创建
- [ ] 模拟数据生成器已实现
- [ ] 所有UI组件已开发
- [ ] 主应用已集成
- [ ] 应用可正常构建和运行
- [ ] README文档已更新
- [ ] 所有更改已提交到git

---

**实施完成后,使用 `superpowers:finishing-a-development-branch` 技能来合并工作到主分支。**
