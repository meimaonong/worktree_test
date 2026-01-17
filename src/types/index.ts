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
