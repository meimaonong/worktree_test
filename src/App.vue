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
