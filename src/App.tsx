import React, { useState } from 'react';
import { BarChart3, Calculator, Users, Target, BookOpen, Github, Mail } from 'lucide-react';
import Dashboard from './components/Dashboard';
import DoraCalculator from './components/DoraCalculator';
import SpaceAssessment from './components/SpaceAssessment';
import BenchmarkComparison from './components/BenchmarkComparison';
import ImplementationGuide from './components/ImplementationGuide';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', name: '效能仪表板', icon: BarChart3 },
    { id: 'dora', name: 'DORA计算器', icon: Calculator },
    { id: 'space', name: 'SPACE评估', icon: Users },
    { id: 'benchmark', name: '行业对标', icon: Target },
    { id: 'guide', name: '实施指南', icon: BookOpen }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'dora':
        return <DoraCalculator />;
      case 'space':
        return <SpaceAssessment />;
      case 'benchmark':
        return <BenchmarkComparison />;
      case 'guide':
        return <ImplementationGuide />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部导航 */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-xl font-bold text-gray-900">
                互联网研发人效分析工具
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-700"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="mailto:support@example.com"
                className="text-gray-500 hover:text-gray-700"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* 主体内容 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero区域 */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            数据驱动的研发效能提升
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            基于DORA和SPACE框架，提供全面的研发效能分析工具，
            帮助团队发现瓶颈、优化流程，实现持续高效的价值交付
          </p>
        </div>

        {/* 标签页导航 */}
        <div className="mb-8">
          <nav className="flex space-x-8 border-b border-gray-200">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-2" />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* 内容区域 */}
        <main>
          {renderContent()}
        </main>
      </div>

      {/* 页脚 */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">关于工具</h3>
              <p className="text-gray-600 text-sm">
                基于Google DORA报告和SPACE框架设计，
                为中国互联网公司提供专业的研发效能分析解决方案。
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">核心功能</h3>
              <ul className="text-gray-600 text-sm space-y-2">
                <li>• DORA四大指标计算</li>
                <li>• SPACE框架评估</li>
                <li>• 行业基准对比</li>
                <li>• 实施指南与建议</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">数据来源</h3>
              <ul className="text-gray-600 text-sm space-y-2">
                <li>• 2024 DORA Report</li>
                <li>• Google SPACE Framework</li>
                <li>• 行业最佳实践</li>
                <li>• 专业研究报告</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              © 2025 研发人效分析工具. 基于开源技术构建，致力于提升研发团队效能.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
