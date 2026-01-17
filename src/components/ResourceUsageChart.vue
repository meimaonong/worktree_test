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
import ChartCard from './ChartCard.vue';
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
  const usedData = departments.map(d => props.data.bedOccupancy.byDepartment[d]?.used || 0);
  const totalData = departments.map(d => props.data.bedOccupancy.byDepartment[d]?.total || 0);
  const freeData = totalData.map((t, i) => t - (usedData[i] || 0));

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
