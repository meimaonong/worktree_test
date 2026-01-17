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
