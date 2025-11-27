import React, { useState } from 'react';
import { Users, Star, Activity, MessageCircle, Zap } from 'lucide-react';
import { calculateSpaceScore } from '../utils/calculations';
import { spaceQuestions } from '../data/benchmarks';
import { SpaceMetrics } from '../types';

const SpaceAssessment: React.FC = () => {
  const [responses, setResponses] = useState<{ [key: string]: number }>({});
  const [results, setResults] = useState<SpaceMetrics | null>(null);
  const [currentCategory, setCurrentCategory] = useState<string>('satisfaction');

  const categories = [
    { id: 'satisfaction', name: '满意度', icon: Star, color: 'text-yellow-600' },
    { id: 'performance', name: '绩效', icon: Activity, color: 'text-green-600' },
    { id: 'activity', name: '活动', icon: Zap, color: 'text-blue-600' },
    { id: 'communication', name: '沟通协作', icon: MessageCircle, color: 'text-purple-600' },
    { id: 'efficiency', name: '效率流动', icon: Users, color: 'text-orange-600' }
  ];

  const handleResponseChange = (questionKey: string, value: number) => {
    setResponses(prev => ({
      ...prev,
      [questionKey]: value
    }));
  };

  const handleSubmit = () => {
    const metrics = calculateSpaceScore(responses);
    setResults(metrics);
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600';
    if (score >= 6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 8) return '优秀';
    if (score >= 6) return '良好';
    if (score >= 4) return '一般';
    return '需改进';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center mb-6">
        <Users className="h-6 w-6 text-blue-600 mr-2" />
        <h2 className="text-2xl font-bold text-gray-900">SPACE 框架评估</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 分类导航 */}
        <div className="lg:col-span-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">评估维度</h3>
          <div className="space-y-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setCurrentCategory(category.id)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    currentCategory === category.id
                      ? 'bg-blue-100 border-blue-300 border-2'
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                >
                  <div className="flex items-center">
                    <Icon className={`h-5 w-5 ${category.color} mr-3`} />
                    <span className="font-medium">{category.name}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 问题评分 */}
        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            {categories.find(c => c.id === currentCategory)?.name} 评估
          </h3>
          
          <div className="space-y-6">
            {spaceQuestions[currentCategory as keyof typeof spaceQuestions]?.map((question, index) => {
              const questionKey = `${currentCategory}_${index}`;
              return (
                <div key={questionKey} className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-800 mb-4">{question}</p>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((score) => (
                      <button
                        key={score}
                        onClick={() => handleResponseChange(questionKey, score)}
                        className={`w-10 h-10 rounded-full border-2 transition-colors ${
                          responses[questionKey] === score
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'border-gray-300 hover:border-blue-400 text-gray-600 hover:text-blue-600'
                        }`}
                      >
                        {score}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>非常不满意</span>
                    <span>非常满意</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex justify-between">
            <button
              onClick={() => {
                const currentIndex = categories.findIndex(c => c.id === currentCategory);
                if (currentIndex > 0) {
                  setCurrentCategory(categories[currentIndex - 1].id);
                }
              }}
              disabled={categories.findIndex(c => c.id === currentCategory) === 0}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              上一页
            </button>

            <div className="flex space-x-4">
              {categories.findIndex(c => c.id === currentCategory) < categories.length - 1 ? (
                <button
                  onClick={() => {
                    const currentIndex = categories.findIndex(c => c.id === currentCategory);
                    setCurrentCategory(categories[currentIndex + 1].id);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  下一页
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  完成评估
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 结果显示 */}
      {results && (
        <div className="mt-8 pt-8 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">评估结果</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {categories.map((category) => {
              const score = results[category.id as keyof SpaceMetrics];
              const Icon = category.icon;
              return (
                <div key={category.id} className="bg-gray-50 p-4 rounded-lg text-center">
                  <Icon className={`h-8 w-8 ${category.color} mx-auto mb-2`} />
                  <h4 className="font-medium text-gray-900 mb-1">{category.name}</h4>
                  <p className={`text-2xl font-bold ${getScoreColor(score)}`}>
                    {score.toFixed(1)}
                  </p>
                  <p className={`text-sm ${getScoreColor(score)}`}>
                    {getScoreLabel(score)}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">评估总结</h4>
            <p className="text-blue-800">
              您的团队SPACE综合评分为{' '}
              <span className="font-bold">
                {(Object.values(results).reduce((sum, score) => sum + score, 0) / 5).toFixed(1)}
              </span>
              ，整体表现{' '}
              <span className="font-bold">
                {getScoreLabel(Object.values(results).reduce((sum, score) => sum + score, 0) / 5)}
              </span>
              。建议重点关注评分较低的维度，制定针对性的改进计划。
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SpaceAssessment;
