import { BenchmarkData, CompanySize, ImplementationStep } from '../types';

// DORA 2024 行业基准数据
export const doraBenchmarks: BenchmarkData[] = [
  {
    level: 'Elite',
    deploymentFrequency: '按需部署（每日多次）',
    leadTimeForChanges: '少于一天',
    changeFailureRate: '5%',
    timeToRestore: '少于一小时',
    percentage: 19
  },
  {
    level: 'High',
    deploymentFrequency: '每天一次到每周一次',
    leadTimeForChanges: '一天到一周',
    changeFailureRate: '20%',
    timeToRestore: '少于一天',
    percentage: 22
  },
  {
    level: 'Medium',
    deploymentFrequency: '每周一次到每月一次',
    leadTimeForChanges: '一周到一个月',
    changeFailureRate: '10%',
    timeToRestore: '少于一天',
    percentage: 35
  },
  {
    level: 'Low',
    deploymentFrequency: '每月一次到每半年一次',
    leadTimeForChanges: '一个月到六个月',
    changeFailureRate: '40%',
    timeToRestore: '一周到一个月',
    percentage: 25
  }
];

// 公司规模分类
export const companySizes: CompanySize[] = [
  {
    id: 'startup',
    name: '初创公司',
    description: '10-50人',
    minEmployees: 10,
    maxEmployees: 50,
    recommendations: [
      '聚焦交付周期和客户满意度',
      '无需复杂度量体系',
      '鼓励快速试错和紧密协作',
      '每日站会和直接沟通'
    ]
  },
  {
    id: 'growth',
    name: '成长型公司',
    description: '50-300人',
    minEmployees: 50,
    maxEmployees: 300,
    recommendations: [
      '引入DORA指标作为健康检查',
      '建立标准化CI/CD流程',
      '实施自动化测试',
      '定期开发者满意度调查'
    ]
  },
  {
    id: 'mature',
    name: '成熟型公司',
    description: '300人以上',
    minEmployees: 300,
    recommendations: [
      '建立专门的效能工程团队',
      '采用SPACE等多维度框架',
      '投资内部开发者平台',
      '数据驱动的深度分析'
    ]
  }
];

// 实施步骤指南
export const implementationSteps: ImplementationStep[] = [
  {
    id: 'step1',
    title: '现状评估',
    description: '评估当前团队的研发效能基线，识别主要痛点',
    duration: '1-2周',
    difficulty: 'Easy',
    prerequisites: ['团队管理层支持'],
    outcomes: ['基线指标数据', '问题清单', '改进优先级']
  },
  {
    id: 'step2',
    title: '工具选型',
    description: '根据公司规模和技术栈选择合适的效能分析工具',
    duration: '2-3周',
    difficulty: 'Medium',
    prerequisites: ['现状评估完成', '预算确认'],
    outcomes: ['工具选型方案', '成本评估', '实施计划']
  },
  {
    id: 'step3',
    title: '数据采集',
    description: '配置数据源连接，建立自动化数据采集流程',
    duration: '3-4周',
    difficulty: 'Hard',
    prerequisites: ['工具部署完成', '权限配置'],
    outcomes: ['数据采集管道', 'DORA指标监控', '数据质量验证']
  },
  {
    id: 'step4',
    title: '团队培训',
    description: '培训团队成员理解指标含义，建立改进文化',
    duration: '2周',
    difficulty: 'Medium',
    prerequisites: ['数据采集稳定运行'],
    outcomes: ['团队指标理解', '改进意识', '反馈机制']
  },
  {
    id: 'step5',
    title: '持续优化',
    description: '基于数据洞察持续改进流程，定期回顾和调整',
    duration: '持续进行',
    difficulty: 'Medium',
    prerequisites: ['团队培训完成'],
    outcomes: ['流程改进', '指标提升', '文化建设']
  }
];

// SPACE框架评估问题
export const spaceQuestions = {
  satisfaction: [
    '开发者对当前工作环境的满意度如何？',
    '团队成员是否感到工作有意义和价值？',
    '工作与生活平衡是否得到保障？'
  ],
  performance: [
    '代码质量是否达到预期标准？',
    '功能交付是否按时完成？',
    '系统可靠性和性能是否满足要求？'
  ],
  activity: [
    '代码提交频率是否合理？',
    '代码审查参与度如何？',
    '技术分享和学习活动是否活跃？'
  ],
  communication: [
    '团队内部沟通是否顺畅？',
    '跨团队协作效率如何？',
    '技术决策是否透明和及时？'
  ],
  efficiency: [
    '开发工具和环境是否高效？',
    '流程瓶颈是否得到及时解决？',
    '重复性工作是否得到自动化？'
  ]
};
