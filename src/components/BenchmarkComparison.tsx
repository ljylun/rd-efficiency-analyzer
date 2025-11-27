import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Target, Award, AlertTriangle } from 'lucide-react';
import { doraBenchmarks, companySizes } from '../data/benchmarks';

const BenchmarkComparison: React.FC = () => {
  const [selectedSize, setSelectedSize] = useState(companySizes[0].id);
  const [viewMode, setViewMode] = useState<'overview' | 'detailed'>('overview');

  const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444'];

  const chartData = doraBenchmarks.map(benchmark => ({
    level: benchmark.level,
    percentage: benchmark.percentage,
    deployments: benchmark.level === 'Elite' ? 7 : benchmark.level === 'High' ? 3 : benchmark.level === 'Medium' ? 0.5 : 0.1,
    leadTime: benchmark.level === 'Elite' ? 0.5 : benchmark.level === 'High' ? 3 : benchmark.level === 'Medium' ? 14 : 90,
    failureRate: benchmark.level === 'Elite' ? 5 : benchmark.level === 'High' ? 20 : benchmark.level === 'Medium' ? 10 : 40,
    recoveryTime: benchmark.level === 'Elite' ? 0.5 : benchmark.level === 'High' ? 12 : benchmark.level === 'Medium' ? 12 : 168
  }));

  const selectedCompany = companySizes.find(size => size.id === selectedSize);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Target className="h-6 w-6 text-blue-600 mr-2" />
          <h2 className="text-2xl font-bold text-gray-900">行业对标分析</h2>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setViewMode('overview')}
            className={`px-4 py-2 rounded-md ${
              viewMode === 'overview'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            总览
          </button>
          <button
            onClick={() => setViewMode('detailed')}
            className={`px-4 py-2 rounded-md ${
              viewMode === 'detailed'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            详细
          </button>
        </div>
      </div>

      {viewMode === 'overview' && (
        <>
          {/* 行业分布饼图 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                全球软件交付性能分布 (DORA 2024)
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={doraBenchmarks}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ level, percentage }) => `${level} ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="percentage"
                  >
                    {doraBenchmarks.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">关键洞察</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Award className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">精英团队占比</p>
                    <p className="text-sm text-gray-600">
                      仅有19%的团队达到精英水平，实现了速度与稳定性的完美平衡
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">主流表现</p>
                    <p className="text-sm text-gray-600">
                      57%的团队处于中高水平，显示DevOps实践的广泛应用
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <AlertTriangle className="h-5 w-5 text-orange-600 mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">改进空间</p>
                    <p className="text-sm text-gray-600">
                      25%的团队仍处于低水平，存在巨大的提升潜力
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* DORA指标对比 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">DORA 指标基准对比</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="font-medium text-gray-700 mb-2">部署频率 (次/周)</h4>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="level" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value} 次/周`, '部署频率']} />
                    <Bar dataKey="deployments" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div>
                <h4 className="font-medium text-gray-700 mb-2">变更前置时间 (天)</h4>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="level" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value} 天`, '前置时间']} />
                    <Bar dataKey="leadTime" fill="#10B981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}

      {viewMode === 'detailed' && (
        <>
          {/* 公司规模选择 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">选择公司规模</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {companySizes.map((size) => (
                <button
                  key={size.id}
                  onClick={() => setSelectedSize(size.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-colors ${
                    selectedSize === size.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <h4 className="font-semibold text-gray-900">{size.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{size.description}</p>
                  <p className="text-xs text-gray-500">
                    {size.minEmployees}
                    {size.maxEmployees ? `-${size.maxEmployees}` : '+'} 人
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* 详细基准表格 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">DORA 2024 详细基准数据</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-2 text-left">绩效集群</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">部署频率</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">变更前置时间</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">变更失败率</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">服务恢复时间</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">占比</th>
                  </tr>
                </thead>
                <tbody>
                  {doraBenchmarks.map((benchmark, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="border border-gray-300 px-4 py-2 font-medium">
                        {benchmark.level}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        {benchmark.deploymentFrequency}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        {benchmark.leadTimeForChanges}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        {benchmark.changeFailureRate}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        {benchmark.timeToRestore}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        {benchmark.percentage}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 针对性建议 */}
          {selectedCompany && (
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-900 mb-4">
                {selectedCompany.name} 专属建议
              </h3>
              <ul className="space-y-2">
                {selectedCompany.recommendations.map((recommendation, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    <span className="text-blue-800">{recommendation}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BenchmarkComparison;
