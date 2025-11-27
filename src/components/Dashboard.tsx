import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, LineChart, Line } from 'recharts';
import { Activity, TrendingUp, Users, Target, Download } from 'lucide-react';
import { calculateDoraMetrics, evaluateDoraLevel, calculateSpaceScore, calculateOverallScore } from '../utils/calculations';

const Dashboard: React.FC = () => {
  const [teamData, setTeamData] = useState({
    team1: {
      name: '前端团队',
      doraMetrics: {
        deploymentFrequency: 2.5,
        leadTimeForChanges: 18,
        changeFailureRate: 8,
        timeToRestore: 2.5
      },
      spaceMetrics: {
        satisfaction: 7.8,
        performance: 8.2,
        activity: 7.5,
        communication: 8.0,
        efficiency: 7.2
      }
    },
    team2: {
      name: '后端团队',
      doraMetrics: {
        deploymentFrequency: 1.8,
        leadTimeForChanges: 24,
        changeFailureRate: 12,
        timeToRestore: 4.0
      },
      spaceMetrics: {
        satisfaction: 7.2,
        performance: 7.8,
        activity: 8.1,
        communication: 7.6,
        efficiency: 7.8
      }
    },
    team3: {
      name: '移动端团队',
      doraMetrics: {
        deploymentFrequency: 0.8,
        leadTimeForChanges: 72,
        changeFailureRate: 15,
        timeToRestore: 8.0
      },
      spaceMetrics: {
        satisfaction: 6.8,
        performance: 7.0,
        activity: 6.5,
        communication: 7.2,
        efficiency: 6.8
      }
    }
  });

  const [trendData, setTrendData] = useState([
    { month: '1月', deployments: 45, leadTime: 28, failureRate: 15 },
    { month: '2月', deployments: 52, leadTime: 24, failureRate: 12 },
    { month: '3月', deployments: 48, leadTime: 22, failureRate: 10 },
    { month: '4月', deployments: 65, leadTime: 18, failureRate: 8 },
    { month: '5月', deployments: 72, leadTime: 16, failureRate: 6 },
    { month: '6月', deployments: 78, leadTime: 14, failureRate: 5 }
  ]);

  // 准备图表数据
  const teamsComparison = Object.values(teamData).map(team => ({
    name: team.name,
    level: evaluateDoraLevel(team.doraMetrics),
    deploymentFrequency: team.doraMetrics.deploymentFrequency,
    leadTime: team.doraMetrics.leadTimeForChanges,
    failureRate: team.doraMetrics.changeFailureRate,
    overallScore: calculateOverallScore(team.doraMetrics, team.spaceMetrics),
    ...team.spaceMetrics
  }));

  const spaceRadarData = [
    { dimension: '满意度', ...Object.fromEntries(Object.values(teamData).map(team => [team.name, team.spaceMetrics.satisfaction])) },
    { dimension: '绩效', ...Object.fromEntries(Object.values(teamData).map(team => [team.name, team.spaceMetrics.performance])) },
    { dimension: '活动', ...Object.fromEntries(Object.values(teamData).map(team => [team.name, team.spaceMetrics.activity])) },
    { dimension: '沟通', ...Object.fromEntries(Object.values(teamData).map(team => [team.name, team.spaceMetrics.communication])) },
    { dimension: '效率', ...Object.fromEntries(Object.values(teamData).map(team => [team.name, team.spaceMetrics.efficiency])) }
  ];

  const exportData = () => {
    const data = {
      teams: teamData,
      trends: trendData,
      exportTime: new Date().toISOString(),
      summary: {
        totalTeams: Object.keys(teamData).length,
        averageScore: teamsComparison.reduce((sum, team) => sum + team.overallScore, 0) / teamsComparison.length
      }
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rd-efficiency-report-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Activity className="h-6 w-6 text-blue-600 mr-2" />
          <h2 className="text-2xl font-bold text-gray-900">研发效能仪表板</h2>
        </div>
        <button
          onClick={exportData}
          className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
        >
          <Download className="h-4 w-4 mr-2" />
          导出数据
        </button>
      </div>

      {/* 关键指标卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">团队数量</p>
              <p className="text-2xl font-bold">{Object.keys(teamData).length}</p>
            </div>
            <Users className="h-8 w-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">平均部署频率</p>
              <p className="text-2xl font-bold">
                {(teamsComparison.reduce((sum, team) => sum + team.deploymentFrequency, 0) / teamsComparison.length).toFixed(1)}
              </p>
              <p className="text-green-100 text-xs">次/天</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">平均综合评分</p>
              <p className="text-2xl font-bold">
                {(teamsComparison.reduce((sum, team) => sum + team.overallScore, 0) / teamsComparison.length).toFixed(1)}
              </p>
            </div>
            <Target className="h-8 w-8 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">精英团队</p>
              <p className="text-2xl font-bold">
                {teamsComparison.filter(team => team.level === 'Elite').length}
              </p>
              <p className="text-orange-100 text-xs">/{teamsComparison.length} 团队</p>
            </div>
            <Users className="h-8 w-8 text-orange-200" />
          </div>
        </div>
      </div>

      {/* 图表区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* 团队对比 */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">团队DORA指标对比</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={teamsComparison}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="deploymentFrequency" fill="#3B82F6" name="部署频率" />
              <Bar dataKey="leadTime" fill="#10B981" name="前置时间(小时)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* SPACE雷达图 */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">SPACE框架对比</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={spaceRadarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="dimension" />
              <PolarRadiusAxis angle={90} domain={[0, 10]} />
              <Radar name="前端团队" dataKey="前端团队" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.1} />
              <Radar name="后端团队" dataKey="后端团队" stroke="#10B981" fill="#10B981" fillOpacity={0.1} />
              <Radar name="移动端团队" dataKey="移动端团队" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.1} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 趋势分析 */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">效能趋势分析</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="deployments" stroke="#3B82F6" name="部署次数" />
            <Line type="monotone" dataKey="leadTime" stroke="#10B981" name="前置时间(小时)" />
            <Line type="monotone" dataKey="failureRate" stroke="#EF4444" name="失败率%" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 团队详情表格 */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">团队详细信息</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-gray-300 px-4 py-2 text-left">团队</th>
                <th className="border border-gray-300 px-4 py-2 text-left">绩效等级</th>
                <th className="border border-gray-300 px-4 py-2 text-left">部署频率</th>
                <th className="border border-gray-300 px-4 py-2 text-left">前置时间</th>
                <th className="border border-gray-300 px-4 py-2 text-left">失败率</th>
                <th className="border border-gray-300 px-4 py-2 text-left">综合评分</th>
              </tr>
            </thead>
            <tbody>
              {teamsComparison.map((team, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="border border-gray-300 px-4 py-2 font-medium">{team.name}</td>
                  <td className="border border-gray-300 px-4 py-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      team.level === 'Elite' ? 'bg-green-100 text-green-800' :
                      team.level === 'High' ? 'bg-blue-100 text-blue-800' :
                      team.level === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {team.level}
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">{team.deploymentFrequency.toFixed(1)} 次/天</td>
                  <td className="border border-gray-300 px-4 py-2">{team.leadTime} 小时</td>
                  <td className="border border-gray-300 px-4 py-2">{team.failureRate}%</td>
                  <td className="border border-gray-300 px-4 py-2 font-bold">{team.overallScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
