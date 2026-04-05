import React from 'react'
import { Link } from 'react-router-dom'
import { Brain, TrendingDown, Clock, Target, BarChart3, AlertTriangle, CheckCircle } from 'lucide-react'
import { Button } from '../components/ui/button'

const WeakTopicAnalytics = () => {
  const topicData = [
    { topic: 'Dynamic Programming', accuracy: 45, timeAvg: 42, problems: 12, mistakes: 8, trend: 'down' },
    { topic: 'Graph Algorithms', accuracy: 52, timeAvg: 38, problems: 8, mistakes: 4, trend: 'stable' },
    { topic: 'Segment Trees', accuracy: 38, timeAvg: 55, problems: 5, mistakes: 3, trend: 'down' },
    { topic: 'Tries', accuracy: 58, timeAvg: 35, problems: 6, mistakes: 2, trend: 'up' },
    { topic: 'Advanced DP', accuracy: 41, timeAvg: 48, problems: 4, mistakes: 3, trend: 'down' },
    { topic: 'Number Theory', accuracy: 63, timeAvg: 32, problems: 7, mistakes: 2, trend: 'up' },
  ]

  const mistakePatterns = [
    { pattern: 'Edge Cases', frequency: 35, examples: ['Empty array', 'Single element', 'Boundary conditions'] },
    { pattern: 'Time Complexity', frequency: 28, examples: ['Nested loops', 'Inefficient sorting', 'Repeated calculations'] },
    { pattern: 'Logic Errors', frequency: 22, examples: ['Wrong conditions', 'Off-by-one errors', 'Missing cases'] },
    { pattern: 'Memory Issues', frequency: 15, examples: ['Stack overflow', 'Large arrays', 'Memory leaks'] },
  ]

  const revisionPlan = [
    { topic: 'Dynamic Programming Basics', priority: 'High', estimatedTime: '2 hours', resources: 5 },
    { topic: 'Graph Traversal', priority: 'High', estimatedTime: '1.5 hours', resources: 3 },
    { topic: 'Segment Tree Fundamentals', priority: 'Medium', estimatedTime: '3 hours', resources: 4 },
    { topic: 'Trie Implementation', priority: 'Medium', estimatedTime: '2 hours', resources: 3 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-cyan-900/20 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Weak Topic Analytics</h1>
          <p className="text-gray-600 dark:text-gray-300">Detailed analysis of your weak areas and improvement suggestions</p>
        </div>

        {/* Topic Performance Grid */}
        <div className="glassmorphism rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-6 dark:text-white flex items-center">
            <Brain className="w-6 h-6 mr-2 text-red-500" />
            Topic Performance Analysis
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b dark:border-gray-700">
                  <th className="text-left py-3 px-4 dark:text-gray-300">Topic</th>
                  <th className="text-center py-3 px-4 dark:text-gray-300">Accuracy</th>
                  <th className="text-center py-3 px-4 dark:text-gray-300">Avg Time</th>
                  <th className="text-center py-3 px-4 dark:text-gray-300">Problems</th>
                  <th className="text-center py-3 px-4 dark:text-gray-300">Mistakes</th>
                  <th className="text-center py-3 px-4 dark:text-gray-300">Trend</th>
                </tr>
              </thead>
              <tbody>
                {topicData.map((topic, index) => (
                  <tr key={index} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <span className="font-medium dark:text-white">{topic.topic}</span>
                    </td>
                    <td className="text-center py-3 px-4">
                      <div className="flex items-center justify-center">
                        <span className={`font-medium ${
                          topic.accuracy < 50 ? 'text-red-600' : 
                          topic.accuracy < 70 ? 'text-yellow-600' : 'text-green-600'
                        }`}>
                          {topic.accuracy}%
                        </span>
                      </div>
                    </td>
                    <td className="text-center py-3 px-4 dark:text-gray-300">{topic.timeAvg} min</td>
                    <td className="text-center py-3 px-4 dark:text-gray-300">{topic.problems}</td>
                    <td className="text-center py-3 px-4">
                      <span className="text-red-600 font-medium">{topic.mistakes}</span>
                    </td>
                    <td className="text-center py-3 px-4">
                      {topic.trend === 'up' ? (
                        <TrendingDown className="w-4 h-4 text-green-500 rotate-180 mx-auto" />
                      ) : topic.trend === 'down' ? (
                        <TrendingDown className="w-4 h-4 text-red-500 mx-auto" />
                      ) : (
                        <div className="w-4 h-4 bg-gray-400 rounded-full mx-auto"></div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Mistake Patterns */}
          <div className="glassmorphism rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4 dark:text-white flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-orange-500" />
              Common Mistake Patterns
            </h2>
            <div className="space-y-4">
              {mistakePatterns.map((pattern, index) => (
                <div key={index} className="border-l-4 border-orange-500 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium dark:text-white">{pattern.pattern}</h3>
                    <span className="text-sm text-gray-600 dark:text-gray-300">{pattern.frequency}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                    <div 
                      className="bg-orange-500 h-2 rounded-full" 
                      style={{ width: `${pattern.frequency}%` }}
                    ></div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {pattern.examples.map((example, idx) => (
                      <span key={idx} className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Revision Suggestions */}
          <div className="glassmorphism rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4 dark:text-white flex items-center">
              <Target className="w-5 h-5 mr-2 text-blue-500" />
              AI Revision Plan
            </h2>
            <div className="space-y-3">
              {revisionPlan.map((plan, index) => (
                <div key={index} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium dark:text-white">{plan.topic}</h3>
                    <span className={`text-xs px-2 py-1 rounded ${
                      plan.priority === 'High' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' :
                      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                    }`}>
                      {plan.priority}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {plan.estimatedTime}
                    </span>
                    <span>{plan.resources} resources</span>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-500">
              Start Revision Plan
            </Button>
          </div>
        </div>

        {/* Performance Heatmap */}
        <div className="glassmorphism rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-6 dark:text-white flex items-center">
            <BarChart3 className="w-6 h-6 mr-2 text-purple-500" />
            Weekly Performance Heatmap
          </h2>
          
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
              <div key={index} className="text-center text-sm font-medium text-gray-600 dark:text-gray-300">
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 28 }, (_, i) => {
              const intensity = Math.random()
              return (
                <div
                  key={i}
                  className={`aspect-square rounded ${
                    intensity > 0.8 ? 'bg-green-500' :
                    intensity > 0.6 ? 'bg-green-400' :
                    intensity > 0.4 ? 'bg-green-300' :
                    intensity > 0.2 ? 'bg-green-200' :
                    'bg-gray-200 dark:bg-gray-700'
                  }`}
                  title={`${Math.floor(intensity * 100)}% performance`}
                ></div>
              )
            })}
          </div>
          
          <div className="flex items-center justify-center mt-4 space-x-4 text-sm text-gray-600 dark:text-gray-300">
            <span>Less</span>
            <div className="flex space-x-1">
              <div className="w-4 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
              <div className="w-4 h-4 bg-green-200 rounded"></div>
              <div className="w-4 h-4 bg-green-300 rounded"></div>
              <div className="w-4 h-4 bg-green-400 rounded"></div>
              <div className="w-4 h-4 bg-green-500 rounded"></div>
            </div>
            <span>More</span>
          </div>
        </div>

        {/* Action Items */}
        <div className="glassmorphism rounded-2xl p-6">
          <h2 className="text-2xl font-semibold mb-6 dark:text-white flex items-center">
            <CheckCircle className="w-6 h-6 mr-2 text-green-500" />
            Recommended Actions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20 rounded">
              <h3 className="font-medium mb-2 dark:text-white">Focus on DP Basics</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                Start with fundamental DP patterns before moving to complex problems
              </p>
              <Link to="/recommendation">
                <Button size="sm" variant="outline">Get DP Problems</Button>
              </Link>
            </div>
            
            <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded">
              <h3 className="font-medium mb-2 dark:text-white">Practice Graph Traversal</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                Master BFS and DFS algorithms with visualization
              </p>
              <Link to="/workspace">
                <Button size="sm" variant="outline">Start Practice</Button>
              </Link>
            </div>
            
            <div className="p-4 border-l-4 border-purple-500 bg-purple-50 dark:bg-purple-900/20 rounded">
              <h3 className="font-medium mb-2 dark:text-white">Review Mistakes</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                Go through your recent mistakes and understand the patterns
              </p>
              <Link to="/flashcards">
                <Button size="sm" variant="outline">View Flashcards</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeakTopicAnalytics
