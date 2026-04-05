import React from 'react'
import { Link } from 'react-router-dom'
import { Flame, Target, TrendingUp, Calendar, Trophy, Brain, Zap, BookOpen, Code, BarChart3, Users } from 'lucide-react'
import { Button } from '../components/ui/button'

const Dashboard = () => {
  const stats = [
    { label: 'Daily Streak', value: '15', icon: Flame, color: 'from-orange-500 to-red-500' },
    { label: 'Problems Solved', value: '342', icon: Target, color: 'from-blue-500 to-purple-500' },
    { label: 'Accuracy', value: '78%', icon: TrendingUp, color: 'from-green-500 to-cyan-500' },
    { label: 'XP Points', value: '2,450', icon: Trophy, color: 'from-yellow-500 to-orange-500' },
  ]

  const weakTopics = [
    { name: 'Dynamic Programming', accuracy: 45, problems: 12 },
    { name: 'Graph Algorithms', accuracy: 52, problems: 8 },
    { name: 'Segment Trees', accuracy: 38, problems: 5 },
  ]

  const strongTopics = [
    { name: 'Arrays', accuracy: 92, problems: 45 },
    { name: 'Sorting', accuracy: 88, problems: 32 },
    { name: 'Binary Search', accuracy: 85, problems: 28 },
  ]

  const upcomingContests = [
    { name: 'Codeforces Round #892', platform: 'Codeforces', time: '2 hours', difficulty: 'Medium' },
    { name: 'LeetCode Weekly Contest', platform: 'LeetCode', time: '1 day', difficulty: 'Hard' },
    { name: 'CodeChef Starters', platform: 'CodeChef', time: '3 days', difficulty: 'Easy' },
  ]

  const internships = [
    { company: 'Google', role: 'SDE Intern', match: '92%' },
    { company: 'Microsoft', role: 'Software Engineer', match: '88%' },
    { company: 'Amazon', role: 'Frontend Developer', match: '85%' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-cyan-900/20 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Welcome back, Alex! 👋</h1>
          <p className="text-gray-600 dark:text-gray-300">Ready to continue your DSA journey?</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="glassmorphism rounded-2xl p-6 hover:scale-105 transition-transform">
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold dark:text-white mb-1">{stat.value}</h3>
              <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Weak Topics */}
          <div className="glassmorphism rounded-2xl p-6">
            <div className="flex items-center mb-4">
              <Brain className="w-5 h-5 text-red-500 mr-2" />
              <h3 className="text-xl font-semibold dark:text-white">Weak Topics</h3>
            </div>
            <div className="space-y-3">
              {weakTopics.map((topic, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium dark:text-white">{topic.name}</p>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                      <div 
                        className="bg-red-500 h-2 rounded-full" 
                        style={{ width: `${topic.accuracy}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-300 ml-3">{topic.accuracy}%</span>
                </div>
              ))}
            </div>
            <Link to="/analytics">
              <Button variant="outline" className="w-full mt-4">
                View Analytics
              </Button>
            </Link>
          </div>

          {/* Strong Topics */}
          <div className="glassmorphism rounded-2xl p-6">
            <div className="flex items-center mb-4">
              <Trophy className="w-5 h-5 text-green-500 mr-2" />
              <h3 className="text-xl font-semibold dark:text-white">Strong Topics</h3>
            </div>
            <div className="space-y-3">
              {strongTopics.map((topic, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium dark:text-white">{topic.name}</p>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                      <div 
                        className="bg-green-500 h-2 rounded-full" 
                        style={{ width: `${topic.accuracy}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-300 ml-3">{topic.accuracy}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Problem of the Day */}
          <div className="glassmorphism rounded-2xl p-6">
            <div className="flex items-center mb-4">
              <Zap className="w-5 h-5 text-yellow-500 mr-2" />
              <h3 className="text-xl font-semibold dark:text-white">Problem of the Day</h3>
            </div>
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg p-4 text-white">
              <h4 className="font-semibold mb-2">Longest Subarray with Sum K</h4>
              <p className="text-sm opacity-90 mb-3">Arrays • Hashing • Medium</p>
              <div className="flex items-center justify-between">
                <span className="text-xs bg-white/20 px-2 py-1 rounded">45 min</span>
                <Link to="/workspace">
                  <Button size="sm" className="bg-white text-blue-600 hover:bg-gray-100">
                    Solve Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {/* Upcoming Contests */}
          <div className="glassmorphism rounded-2xl p-6">
            <div className="flex items-center mb-4">
              <Calendar className="w-5 h-5 text-blue-500 mr-2" />
              <h3 className="text-xl font-semibold dark:text-white">Upcoming Contests</h3>
            </div>
            <div className="space-y-3">
              {upcomingContests.map((contest, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="font-medium dark:text-white">{contest.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{contest.platform}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium dark:text-white">{contest.time}</p>
                    <span className={`text-xs px-2 py-1 rounded ${
                      contest.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                      contest.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {contest.difficulty}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/contests">
              <Button variant="outline" className="w-full mt-4">
                View All Contests
              </Button>
            </Link>
          </div>

          {/* Internship Recommendations */}
          <div className="glassmorphism rounded-2xl p-6">
            <div className="flex items-center mb-4">
              <Users className="w-5 h-5 text-purple-500 mr-2" />
              <h3 className="text-xl font-semibold dark:text-white">Internship Matches</h3>
            </div>
            <div className="space-y-3">
              {internships.map((internship, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="font-medium dark:text-white">{internship.company}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{internship.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-green-600">{internship.match}</p>
                    <Button size="sm" variant="outline">Apply</Button>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/contests">
              <Button variant="outline" className="w-full mt-4">
                View More Opportunities
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <Link to="/recommendation">
            <Button className="w-full h-16 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
              <Brain className="w-5 h-5 mr-2" />
              AI Recommendation
            </Button>
          </Link>
          <Link to="/flashcards">
            <Button variant="outline" className="w-full h-16">
              <BookOpen className="w-5 h-5 mr-2" />
              Flashcards
            </Button>
          </Link>
          <Link to="/workspace">
            <Button variant="outline" className="w-full h-16">
              <Code className="w-5 h-5 mr-2" />
              Practice
            </Button>
          </Link>
          <Link to="/gamification">
            <Button variant="outline" className="w-full h-16">
              <BarChart3 className="w-5 h-5 mr-2" />
              Progress
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
