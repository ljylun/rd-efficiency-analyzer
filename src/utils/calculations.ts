import { DoraMetrics, SpaceMetrics, MetricCalculatorInput } from '../types';

// DORA指标计算函数
export const calculateDoraMetrics = (input: MetricCalculatorInput): DoraMetrics => {
  const {
    totalDeployments,
    timePeriodDays,
    totalCommits,
    totalDeployTime,
    failedDeployments,
    totalIncidents,
    totalRecoveryTime
  } = input;

  // 部署频率 (每天)
  const deploymentFrequency = totalDeployments / timePeriodDays;

  // 变更前置时间 (小时)
  const leadTimeForChanges = totalCommits > 0 ? totalDeployTime / totalCommits : 0;

  // 变更失败率 (百分比)
  const changeFailureRate = totalDeployments > 0 ? (failedDeployments / totalDeployments) * 100 : 0;

  // 服务恢复时间 (小时)
  const timeToRestore = totalIncidents > 0 ? totalRecoveryTime / totalIncidents : 0;

  return {
    deploymentFrequency,
    leadTimeForChanges,
    changeFailureRate,
    timeToRestore
  };
};

// 评估DORA指标等级
export const evaluateDoraLevel = (metrics: DoraMetrics): 'Elite' | 'High' | 'Medium' | 'Low' => {
  const { deploymentFrequency, leadTimeForChanges, changeFailureRate, timeToRestore } = metrics;

  // Elite: 按需部署(>7/week), <24h前置时间, <5%失败率, <1h恢复时间
  if (deploymentFrequency > 1 && leadTimeForChanges < 24 && changeFailureRate < 5 && timeToRestore < 1) {
    return 'Elite';
  }

  // High: 每日到每周部署, 1-7天前置时间, <20%失败率, <24h恢复时间
  if (deploymentFrequency > 0.14 && leadTimeForChanges < 168 && changeFailureRate < 20 && timeToRestore < 24) {
    return 'High';
  }

  // Medium: 每周到每月部署, 7-30天前置时间, <10%失败率, <24h恢复时间
  if (deploymentFrequency > 0.03 && leadTimeForChanges < 720 && changeFailureRate < 10 && timeToRestore < 24) {
    return 'Medium';
  }

  return 'Low';
};

// 计算SPACE指标
export const calculateSpaceScore = (responses: { [key: string]: number }): SpaceMetrics => {
  const categories = ['satisfaction', 'performance', 'activity', 'communication', 'efficiency'];
  const scores: { [key: string]: number } = {};

  categories.forEach(category => {
    const categoryResponses = Object.keys(responses)
      .filter(key => key.startsWith(category))
      .map(key => responses[key]);
    
    scores[category] = categoryResponses.length > 0 
      ? categoryResponses.reduce((sum, score) => sum + score, 0) / categoryResponses.length
      : 0;
  });

  return {
    satisfaction: scores.satisfaction || 0,
    performance: scores.performance || 0,
    activity: scores.activity || 0,
    communication: scores.communication || 0,
    efficiency: scores.efficiency || 0
  };
};

// 计算综合效能评分
export const calculateOverallScore = (doraMetrics: DoraMetrics, spaceMetrics: SpaceMetrics): number => {
  // DORA指标评分 (40%权重)
  const doraScore = evaluateDoraScore(doraMetrics) * 0.4;

  // SPACE指标评分 (60%权重)
  const spaceScore = Object.values(spaceMetrics).reduce((sum, score) => sum + score, 0) / 5 * 0.6;

  return Math.round((doraScore + spaceScore) * 10) / 10;
};

// DORA指标转换为0-100评分
const evaluateDoraScore = (metrics: DoraMetrics): number => {
  const level = evaluateDoraLevel(metrics);
  const scoreMap = {
    'Elite': 90,
    'High': 70,
    'Medium': 50,
    'Low': 30
  };
  return scoreMap[level];
};

// 格式化指标显示
export const formatMetric = (value: number, type: 'frequency' | 'time' | 'percentage'): string => {
  switch (type) {
    case 'frequency':
      return `${value.toFixed(2)} 次/天`;
    case 'time':
      if (value < 1) {
        return `${(value * 60).toFixed(0)} 分钟`;
      } else if (value < 24) {
        return `${value.toFixed(1)} 小时`;
      } else {
        return `${(value / 24).toFixed(1)} 天`;
      }
    case 'percentage':
      return `${value.toFixed(1)}%`;
    default:
      return value.toString();
  }
};

// 获取指标建议
export const getMetricRecommendations = (level: string): string[] => {
  const recommendations = {
    'Elite': [
      '继续保持卓越表现',
      '分享最佳实践给其他团队',
      '关注新兴技术和方法',
      '帮助组织整体提升'
    ],
    'High': [
      '向精英水平看齐',
      '进一步自动化流程',
      '提升监控和告警能力',
      '加强团队协作'
    ],
    'Medium': [
      '建立更完善的CI/CD流程',
      '加强自动化测试覆盖',
      '优化部署流程',
      '提升团队技能'
    ],
    'Low': [
      '制定明确的改进计划',
      '投资基础设施和工具',
      '加强团队培训',
      '建立标准化流程'
    ]
  };

  return recommendations[level as keyof typeof recommendations] || [];
};

// 计算改进潜力
export const calculateImprovementPotential = (currentLevel: string, targetLevel: string): number => {
  const levelScores = {
    'Low': 30,
    'Medium': 50,
    'High': 70,
    'Elite': 90
  };

  const current = levelScores[currentLevel as keyof typeof levelScores];
  const target = levelScores[targetLevel as keyof typeof levelScores];

  return target - current;
};
