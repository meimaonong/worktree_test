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
import ChartCard from './ChartCard.vue';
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
