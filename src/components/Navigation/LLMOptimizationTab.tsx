import React from 'react';
import { motion } from 'framer-motion';
import { Brain, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

interface LLMOptimizationTabProps {
  analysis?: any; // Will be properly typed later
  loading?: boolean;
}

export function LLMOptimizationTab({ analysis, loading }: LLMOptimizationTabProps) {
  // Mock data for demonstration
  const mockLLMData = {
    overallScore: 43,
    scores: {
      structuredData: 20,
      semanticKeywords: 60,
      contentClarity: 100,
      contentDepth: 20,
      queryAlignment: 10
    },
    recommendations: [
      {
        id: '1',
        title: 'Add Structured Data Markup',
        description: 'Implement schema.org markup to help AI systems understand your content.',
        priority: 'HIGH' as const,
        category: 'structured-data' as const,
        status: 'pending' as const
      },
      {
        id: '2',
        title: 'Fill Content Gaps',
        description: 'Address missing content elements that AI systems look for.',
        priority: 'HIGH' as const,
        category: 'content' as const,
        status: 'pending' as const
      }
    ]
  };

  const data = analysis || mockLLMData;

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="animate-pulse">
              <div className="h-6 bg-gray-200 rounded mb-4"></div>
              <div className="h-32 bg-gray-200 rounded mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="animate-pulse">
              <div className="h-6 bg-gray-200 rounded mb-4"></div>
              <div className="space-y-3">
                <div className="h-16 bg-gray-200 rounded"></div>
                <div className="h-16 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Brain className="h-6 w-6 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-900">LLM Optimization Analysis</h2>
        </div>
        <p className="text-gray-600">
          Analyze your website's AI-friendliness and get recommendations for better LLM visibility.
        </p>
      </div>

      {/* Main Content - 2 Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Panel - LLM Optimization Score */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">LLM Optimization Score</h3>
          </div>

          {/* Overall Score Circle */}
          <div className="flex justify-center mb-6">
            <div className="relative w-32 h-32">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#E5E7EB"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke={data.overallScore < 50 ? "#EF4444" : data.overallScore < 80 ? "#F59E0B" : "#10B981"}
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${(data.overallScore / 100) * 251.2} 251.2`}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{data.overallScore}</div>
                  <div className="text-sm text-gray-500">Overall Score</div>
                </div>
              </div>
            </div>
          </div>

          {/* Score Breakdown */}
          <div className="space-y-4">
            {Object.entries(data.scores).map(([key, score]) => (
              <div key={key} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <span className="text-sm font-semibold text-gray-900">{score}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-1000 ${
                      score < 50 ? 'bg-red-500' : score < 80 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Alert Message */}
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-yellow-800">
                  Your content needs optimization for better AI visibility. Implement the recommendations to improve AI discoverability.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - LLM Recommendations */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Brain className="h-5 w-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">LLM Recommendations</h3>
            </div>
            <span className="text-sm text-gray-500">{data.recommendations.length} items</span>
          </div>

          {/* Filter Controls */}
          <div className="flex space-x-4 mb-6">
            <select className="text-sm border border-gray-300 rounded-md px-3 py-2">
              <option>All Priorities</option>
              <option>High Priority</option>
              <option>Medium Priority</option>
              <option>Low Priority</option>
            </select>
            <select className="text-sm border border-gray-300 rounded-md px-3 py-2">
              <option>All Categories</option>
              <option>Structured Data</option>
              <option>Content</option>
              <option>Metadata</option>
            </select>
          </div>

          {/* Recommendations List */}
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {data.recommendations.map((rec: any, index: number) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium text-gray-900">{rec.title}</h4>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        rec.priority === 'HIGH' 
                          ? 'bg-red-100 text-red-800' 
                          : rec.priority === 'MEDIUM'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {rec.priority}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {rec.category}
                      </span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {rec.status}
                      </span>
                    </div>
                  </div>
                  <div className="ml-4">
                    {rec.status === 'pending' ? (
                      <AlertCircle className="h-5 w-5 text-yellow-500" />
                    ) : (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
