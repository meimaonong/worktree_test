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
import ChartCard from './ChartCard.vue';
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
