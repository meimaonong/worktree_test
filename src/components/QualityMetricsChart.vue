<script setup lang="ts">
import { computed } from 'vue';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { RadarChart, LineChart } from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  MarkLineComponent
} from 'echarts/components';
import VChart from 'vue-echarts';
import ChartCard from './ChartCard.vue';
import type { QualityMetrics } from '../types';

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
