import React, { useState } from 'react';
import { CheckCircle, Clock, AlertCircle, ArrowRight, BookOpen } from 'lucide-react';
import { implementationSteps } from '../data/benchmarks';

const ImplementationGuide: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState(implementationSteps[0].id);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  const toggleStepCompletion = (stepId: string) => {
    setCompletedSteps(prev => 
      prev.includes(stepId)
        ? prev.filter(id => id !== stepId)
        : [...prev, stepId]
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      'Easy': 'text-green-600 bg-green-100',
      'Medium': 'text-yellow-600 bg-yellow-100',
      'Hard': 'text-red-600 bg-red-100'
    };
    return colors[difficulty as keyof typeof colors] || '';
  };

  const selectedStepData = implementationSteps.find(step => step.id === selectedStep);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center mb-6">
        <BookOpen className="h-6 w-6 text-blue-600 mr-2" />
        <h2 className="text-2xl font-bold text-gray-900">实施指南</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 步骤列表 */}
        <div className="lg:col-span-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">实施步骤</h3>
          <div className="space-y-3">
            {implementationSteps.map((step, index) => (
              <div key={step.id} className="relative">
                <button
                  onClick={() => setSelectedStep(step.id)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-colors ${
                    selectedStep === step.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{step.title}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${getDifficultyColor(step.difficulty)}`}>
                        {step.difficulty}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStepCompletion(step.id);
                        }}
                        className={`text-sm ${
                          completedSteps.includes(step.id)
                            ? 'text-green-600'
                            : 'text-gray-400 hover:text-green-600'
                        }`}
                      >
                        <CheckCircle className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                  <div className="flex items-center text-xs text-gray-500">
                    <Clock className="h-3 w-3 mr-1" />
                    {step.duration}
                  </div>
                </button>
                
                {/* 连接线 */}
                {index < implementationSteps.length - 1 && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 top-full">
                    <ArrowRight className="h-4 w-4 text-gray-400 rotate-90 mt-2" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* 进度统计 */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">完成进度</h4>
            <div className="flex items-center">
              <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(completedSteps.length / implementationSteps.length) * 100}%` }}
                ></div>
              </div>
              <span className="text-sm text-gray-600">
                {completedSteps.length}/{implementationSteps.length}
              </span>
            </div>
          </div>
        </div>

        {/* 步骤详情 */}
        <div className="lg:col-span-2">
          {selectedStepData && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {selectedStepData.title}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-sm ${getDifficultyColor(selectedStepData.difficulty)}`}>
                    {selectedStepData.difficulty === 'Easy' ? '简单' : 
                     selectedStepData.difficulty === 'Medium' ? '中等' : '困难'}
                  </span>
                </div>
                <p className="text-gray-700 mb-4">{selectedStepData.description}</p>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  预估时长: {selectedStepData.duration}
                </div>
              </div>

              {/* 前置条件 */}
              {selectedStepData.prerequisites.length > 0 && (
                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="flex items-center mb-3">
                    <AlertCircle className="h-5 w-5 text-orange-600 mr-2" />
                    <h4 className="font-medium text-orange-900">前置条件</h4>
                  </div>
                  <ul className="space-y-1">
                    {selectedStepData.prerequisites.map((prerequisite, index) => (
                      <li key={index} className="text-orange-800 text-sm">
                        • {prerequisite}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 预期成果 */}
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center mb-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  <h4 className="font-medium text-green-900">预期成果</h4>
                </div>
                <ul className="space-y-1">
                  {selectedStepData.outcomes.map((outcome, index) => (
                    <li key={index} className="text-green-800 text-sm">
                      • {outcome}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 工具推荐 */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-3">推荐工具和资源</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedStepData.id === 'step1' && (
                    <>
                      <div className="bg-white p-3 rounded border">
                        <h5 className="font-medium text-gray-900">基线评估</h5>
                        <p className="text-sm text-gray-600">使用本工具的DORA计算器进行现状评估</p>
                      </div>
                      <div className="bg-white p-3 rounded border">
                        <h5 className="font-medium text-gray-900">团队调研</h5>
                        <p className="text-sm text-gray-600">使用SPACE框架评估工具了解团队状况</p>
                      </div>
                    </>
                  )}
                  
                  {selectedStepData.id === 'step2' && (
                    <>
                      <div className="bg-white p-3 rounded border">
                        <h5 className="font-medium text-gray-900">一体化平台</h5>
                        <p className="text-sm text-gray-600">阿里云效、ONES、PingCode</p>
                      </div>
                      <div className="bg-white p-3 rounded border">
                        <h5 className="font-medium text-gray-900">专业平台</h5>
                        <p className="text-sm text-gray-600">思码逸、LinearB、Jellyfish</p>
                      </div>
                    </>
                  )}
                  
                  {selectedStepData.id === 'step3' && (
                    <>
                      <div className="bg-white p-3 rounded border">
                        <h5 className="font-medium text-gray-900">开源方案</h5>
                        <p className="text-sm text-gray-600">Apache DevLake</p>
                      </div>
                      <div className="bg-white p-3 rounded border">
                        <h5 className="font-medium text-gray-900">数据集成</h5>
                        <p className="text-sm text-gray-600">GitLab/GitHub + Jira + Jenkins</p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* 行动按钮 */}
              <div className="flex justify-between pt-4">
                <button
                  onClick={() => toggleStepCompletion(selectedStepData.id)}
                  className={`px-6 py-2 rounded-md transition-colors ${
                    completedSteps.includes(selectedStepData.id)
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-gray-600 text-white hover:bg-gray-700'
                  }`}
                >
                  {completedSteps.includes(selectedStepData.id) ? '标记为未完成' : '标记为已完成'}
                </button>

                <div className="space-x-2">
                  {implementationSteps.findIndex(step => step.id === selectedStep) > 0 && (
                    <button
                      onClick={() => {
                        const currentIndex = implementationSteps.findIndex(step => step.id === selectedStep);
                        setSelectedStep(implementationSteps[currentIndex - 1].id);
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                    >
                      上一步
                    </button>
                  )}
                  
                  {implementationSteps.findIndex(step => step.id === selectedStep) < implementationSteps.length - 1 && (
                    <button
                      onClick={() => {
                        const currentIndex = implementationSteps.findIndex(step => step.id === selectedStep);
                        setSelectedStep(implementationSteps[currentIndex + 1].id);
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      下一步
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImplementationGuide;
