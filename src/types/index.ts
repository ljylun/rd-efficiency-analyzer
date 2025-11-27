// 研发人效分析工具类型定义

export interface DoraMetrics {
  deploymentFrequency: number;
  leadTimeForChanges: number;
  changeFailureRate: number;
  timeToRestore: number;
}

export interface SpaceMetrics {
  satisfaction: number;
  performance: number;
  activity: number;
  communication: number;
  efficiency: number;
}

export interface TeamMetrics {
  teamName: string;
  doraMetrics: DoraMetrics;
  spaceMetrics: SpaceMetrics;
  overallScore: number;
  benchmarkLevel: 'Elite' | 'High' | 'Medium' | 'Low';
}

export interface BenchmarkData {
  level: string;
  deploymentFrequency: string;
  leadTimeForChanges: string;
  changeFailureRate: string;
  timeToRestore: string;
  percentage: number;
}

export interface MetricCalculatorInput {
  totalDeployments: number;
  timePeriodDays: number;
  totalCommits: number;
  totalDeployTime: number;
  failedDeployments: number;
  totalIncidents: number;
  totalRecoveryTime: number;
}

export interface CompanySize {
  id: string;
  name: string;
  description: string;
  minEmployees: number;
  maxEmployees?: number;
  recommendations: string[];
}

export interface ImplementationStep {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prerequisites: string[];
  outcomes: string[];
}
