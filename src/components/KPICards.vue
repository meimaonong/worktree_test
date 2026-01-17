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
