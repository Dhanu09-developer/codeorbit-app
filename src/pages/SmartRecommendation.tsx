import React from 'react'
import { Link } from 'react-router-dom'
import { Brain, Clock, Target, TrendingUp, ArrowRight, Lightbulb, BarChart3 } from 'lucide-react'
import { Button } from '../components/ui/button'

const SmartRecommendation = () => {
  const recommendation = {
    title: "Minimum Number of Platforms",
    difficulty: "Medium",
    topic: "Greedy Algorithms",
    estimatedTime: "35 minutes",
    priorityScore: 92,
    description: "Given arrival and departure times of trains crossing a railway station, find the minimum number of platforms required.",
    whyRecommended: "Based on your recent performance in greedy algorithms and your weak area analysis, this problem will help strengthen your understanding of interval-based problems.",
    concepts: ["Sorting", "Two Pointers", "Greedy Approach"],
    similarProblems: [
      { name: "Meeting Rooms II", difficulty: "Medium", solved: false },
      { name: "Car Pooling", difficulty: "Medium", solved: true },
      { name: "Minimum Interval to Include Each Query", difficulty: "Hard", solved: false }
    ]
  }

  const learningPath = [
    { step: 1, title: "Understand the Problem", completed: true },
    { step: 2, title: "Learn Sorting Approach", completed: true },
    { step: 3, title: "Practice Two Pointers", completed: false },
    { step: 4, title: "Solve the Problem", completed: false },
    { step: 5, title: "Analyze Time Complexity", completed: false }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-cyan-900/20 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">AI Smart Recommendation</h1>
          <p className="text-gray-600 dark:text-gray-300">Personalized problem suggestion based on your learning patterns</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Recommendation */}
          <div className="lg:col-span-2">
            <div className="glassmorphism rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold dark:text-white">{recommendation.title}</h2>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 rounded-full text-sm">
                        {recommendation.difficulty}
                      </span>
                      <span className="text-gray-600 dark:text-gray-300">•</span>
                      <span className="text-gray-600 dark:text-gray-300">{recommendation.topic}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-green-600">{recommendation.priorityScore}%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Match Score</div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-6">
                <h3 className="font-semibold mb-3 dark:text-white flex items-center">
                  <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
                  Why this problem?
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {recommendation.whyRecommended}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center space-x-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Estimated Time</div>
                    <div className="font-semibold dark:text-white">{recommendation.estimatedTime}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <Target className="w-5 h-5 text-green-600" />
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Learning Focus</div>
                    <div className="font-semibold dark:text-white">Interval Problems</div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-3 dark:text-white">Key Concepts</h3>
                <div className="flex flex-wrap gap-2">
                  {recommendation.concepts.map((concept, index) => (
                    <span key={index} className="px-3 py-1 bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300 rounded-full text-sm">
                      {concept}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4">
                <Link to="/workspace">
                  <Button className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                    Solve Now
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Button variant="outline">
                  Save for Later
                </Button>
              </div>
            </div>

            {/* Learning Path */}
            <div className="glassmorphism rounded-2xl p-6 mt-8">
              <h3 className="text-xl font-semibold mb-4 dark:text-white flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-blue-500" />
                Recommended Learning Path
              </h3>
              <div className="space-y-3">
                {learningPath.map((step, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.completed 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                    }`}>
                      {step.completed ? '✓' : step.step}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${step.completed ? 'text-green-600 dark:text-green-400' : 'dark:text-white'}`}>
                        {step.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Similar Problems */}
            <div className="glassmorphism rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4 dark:text-white">Similar Problems</h3>
              <div className="space-y-3">
                {recommendation.similarProblems.map((problem, index) => (
                  <div key={index} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium dark:text-white">{problem.name}</p>
                        <span className={`text-sm px-2 py-1 rounded ${
                          problem.difficulty === 'Easy' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                          problem.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                          'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                        }`}>
                          {problem.difficulty}
                        </span>
                      </div>
                      {problem.solved && (
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="glassmorphism rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4 dark:text-white">Your Progress</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Greedy Problems</span>
                  <span className="font-medium dark:text-white">12/20</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Accuracy</span>
                  <span className="font-medium text-green-600">68%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Avg Time</span>
                  <span className="font-medium dark:text-white">28 min</span>
                </div>
              </div>
            </div>

            {/* Get Hint */}
            <div className="glassmorphism rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4 dark:text-white">Need Help?</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Get AI-powered hints and step-by-step guidance for this problem.
              </p>
              <Button variant="outline" className="w-full">
                Get Hint
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SmartRecommendation
