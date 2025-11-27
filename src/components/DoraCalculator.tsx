import React, { useState } from 'react';
import { Calculator, TrendingUp, AlertCircle, Clock } from 'lucide-react';
import { calculateDoraMetrics, evaluateDoraLevel, formatMetric, getMetricRecommendations } from '../utils/calculations';
import { MetricCalculatorInput, DoraMetrics } from '../types';

const DoraCalculator: React.FC = () => {
  const [input, setInput] = useState<MetricCalculatorInput>({
    totalDeployments: 30,
    timePeriodDays: 30,
    totalCommits: 150,
    totalDeployTime: 120,
    failedDeployments: 3,
    totalIncidents: 2,
    totalRecoveryTime: 4
  });

  const [results, setResults] = useState<DoraMetrics | null>(null);
  const [level, setLevel] = useState<string>('');

  const handleCalculate = () => {
    const metrics = calculateDoraMetrics(input);
    const performanceLevel = evaluateDoraLevel(metrics);
    setResults(metrics);
    setLevel(performanceLevel);
  };

  const handleInputChange = (field: keyof MetricCalculatorInput, value: string) => {
    setInput(prev => ({
      ...prev,
      [field]: parseFloat(value) || 0
    }));
  };

  const getLevelColor = (level: string) => {
    const colors = {
      'Elite': 'text-green-600 bg-green-50 border-green-200',
      'High': 'text-blue-600 bg-blue-50 border-blue-200',
      'Medium': 'text-yellow-600 bg-yellow-50 border-yellow-200',
      'Low': 'text-red-600 bg-red-50 border-red-200'
    };
    return colors[level as keyof typeof colors] || '';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center mb-6">
        <Calculator className="h-6 w-6 text-blue-600 mr-2" />
        <h2 className="text-2xl font-bold text-gray-900">DORA 四大指标计算器</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 输入表单 */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">输入数据</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                总部署次数
              </label>
              <input
                type="number"
                value={input.totalDeployments}
                onChange={(e) => handleInputChange('totalDeployments', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                统计周期（天）
              </label>
              <input
                type="number"
                value={input.timePeriodDays}
                onChange={(e) => handleInputChange('timePeriodDays', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                总代码提交数
              </label>
              <input
                type="number"
                value={input.totalCommits}
                onChange={(e) => handleInputChange('totalCommits', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                总部署时长（小时）
              </label>
              <input
                type="number"
                value={input.totalDeployTime}
                onChange={(e) => handleInputChange('totalDeployTime', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                失败部署次数
              </label>
              <input
                type="number"
                value={input.failedDeployments}
                onChange={(e) => handleInputChange('failedDeployments', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                故障事件数
              </label>
              <input
                type="number"
                value={input.totalIncidents}
                onChange={(e) => handleInputChange('totalIncidents', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              总恢复时长（小时）
            </label>
            <input
              type="number"
              value={input.totalRecoveryTime}
              onChange={(e) => handleInputChange('totalRecoveryTime', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={handleCalculate}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium"
          >
            计算 DORA 指标
          </button>
        </div>

        {/* 结果显示 */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">计算结果</h3>
          
          {results && (
            <>
              <div className={`p-4 rounded-lg border-2 ${getLevelColor(level)}`}>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold">团队绩效等级</span>
                  <span className="text-2xl font-bold">{level}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <TrendingUp className="h-5 w-5 text-blue-600 mr-2" />
                    <span className="font-medium text-gray-900">部署频率</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">
                    {formatMetric(results.deploymentFrequency, 'frequency')}
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <Clock className="h-5 w-5 text-green-600 mr-2" />
                    <span className="font-medium text-gray-900">变更前置时间</span>
                  </div>
                  <p className="text-2xl font-bold text-green-600">
                    {formatMetric(results.leadTimeForChanges, 'time')}
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <AlertCircle className="h-5 w-5 text-orange-600 mr-2" />
                    <span className="font-medium text-gray-900">变更失败率</span>
                  </div>
                  <p className="text-2xl font-bold text-orange-600">
                    {formatMetric(results.changeFailureRate, 'percentage')}
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <Clock className="h-5 w-5 text-red-600 mr-2" />
                    <span className="font-medium text-gray-900">服务恢复时间</span>
                  </div>
                  <p className="text-2xl font-bold text-red-600">
                    {formatMetric(results.timeToRestore, 'time')}
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">改进建议</h4>
                <ul className="space-y-1">
                  {getMetricRecommendations(level).map((recommendation, index) => (
                    <li key={index} className="text-blue-800 text-sm">
                      • {recommendation}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoraCalculator;
