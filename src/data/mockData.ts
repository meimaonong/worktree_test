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

import type { QualityMetrics } from '../types';

export const generateQualityMetrics = (): QualityMetrics => {
  return {
    accuracy: random(92, 99),
    recovery: random(85, 98),
    satisfaction: random(85, 98),
    readmission: random(2, 8),
    monthlyScores: generateMonths(12).map((month) => ({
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
