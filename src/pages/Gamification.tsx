import React from 'react'
import { Link } from 'react-router-dom'
import { Trophy, Flame, Target, TrendingUp, Award, Users, Zap, Medal, Star } from 'lucide-react'
import { Button } from '../components/ui/button'

const Gamification = () => {
  const userStats = {
    xp: 2450,
    level: 12,
    streak: 15,
    rank: 142,
    totalProblems: 342,
    accuracy: 78
  }

  const leaderboard = [
    { rank: 1, name: "Alex Chen", xp: 5420, level: 24, streak: 45, avatar: "🏆" },
    { rank: 2, name: "Sarah Johnson", xp: 4890, level: 22, streak: 32, avatar: "🥈" },
    { rank: 3, name: "Mike Williams", xp: 4560, level: 21, streak: 28, avatar: "🥉" },
    { rank: 4, name: "Emma Davis", xp: 4230, level: 19, streak: 25, avatar: "🏅" },
    { rank: 5, name: "You", xp: 2450, level: 12, streak: 15, avatar: "👤", isCurrentUser: true },
    { rank: 6, name: "James Brown", xp: 2380, level: 11, streak: 12, avatar: "👤" },
    { rank: 7, name: "Lisa Miller", xp: 2210, level: 10, streak: 18, avatar: "👤" },
    { rank: 8, name: "David Wilson", xp: 2090, level: 9, streak: 8, avatar: "👤" }
  ]

  const achievements = [
    { id: 1, name: "First Steps", description: "Solve your first problem", icon: "🎯", unlocked: true, xp: 50 },
    { id: 2, name: "Streak Starter", description: "Maintain a 7-day streak", icon: "🔥", unlocked: true, xp: 100 },
    { id: 3, name: "Problem Solver", description: "Solve 100 problems", icon: "💡", unlocked: true, xp: 200 },
    { id: 4, name: "Accuracy Master", description: "Achieve 90% accuracy", icon: "🎯", unlocked: false, xp: 300 },
    { id: 5, name: "Speed Demon", description: "Solve 10 problems in one day", icon: "⚡", unlocked: false, xp: 250 },
    { id: 6, name: "Marathon Runner", description: "30-day streak", icon: "🏃", unlocked: false, xp: 500 }
  ]

  const weeklyChallenges = [
    { id: 1, title: "Array Master", description: "Solve 20 array problems", progress: 14, total: 20, xp: 150, deadline: "2 days" },
    { id: 2, title: "Dynamic Programming Week", description: "Complete 5 DP problems", progress: 2, total: 5, xp: 300, deadline: "5 days" },
    { id: 3, title: "Speed Challenge", description: "Solve problems under 30 minutes", progress: 8, total: 10, xp: 200, deadline: "1 day" }
  ]

  const getNextLevelXP = () => {
    const nextLevel = userStats.level + 1
    return nextLevel * nextLevel * 50 - userStats.xp
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-cyan-900/20 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Gamification Hub</h1>
          <p className="text-gray-600 dark:text-gray-300">Track your progress, compete with others, and earn rewards</p>
        </div>

        {/* User Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="glassmorphism rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-yellow-600 mb-2">{userStats.xp.toLocaleString()}</div>
            <div className="text-gray-600 dark:text-gray-300">Total XP</div>
          </div>

          <div className="glassmorphism rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-purple-600 mb-2">Level {userStats.level}</div>
            <div className="text-gray-600 dark:text-gray-300">Current Level</div>
          </div>

          <div className="glassmorphism rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-red-600 mb-2">{userStats.streak}</div>
            <div className="text-gray-600 dark:text-gray-300">Day Streak</div>
          </div>

          <div className="glassmorphism rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-cyan-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-green-600 mb-2">#{userStats.rank}</div>
            <div className="text-gray-600 dark:text-gray-300">Global Rank</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Weekly Challenges */}
          <div className="lg:col-span-1">
            <div className="glassmorphism rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-4 dark:text-white flex items-center">
                <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                Weekly Challenges
              </h2>
              
              <div className="space-y-4">
                {weeklyChallenges.map((challenge) => (
                  <div key={challenge.id} className="border-l-4 border-blue-500 bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium dark:text-white">{challenge.title}</h3>
                      <span className="text-sm text-blue-600 font-medium">+{challenge.xp} XP</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{challenge.description}</p>
                    
                    <div className="mb-2">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600 dark:text-gray-300">Progress</span>
                        <span className="text-gray-600 dark:text-gray-300">{challenge.progress}/{challenge.total}</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
                          style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="text-xs text-orange-600 font-medium">
                      {challenge.deadline} remaining
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          <div className="lg:col-span-2">
            <div className="glassmorphism rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-4 dark:text-white flex items-center">
                <Users className="w-5 h-5 mr-2 text-blue-500" />
                Global Leaderboard
              </h2>
              
              <div className="space-y-2">
                {leaderboard.map((user) => (
                  <div 
                    key={user.rank} 
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      user.isCurrentUser 
                        ? 'bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-500' 
                        : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className="text-2xl mr-3">{user.avatar}</div>
                      <div>
                        <div className="font-medium dark:text-white">
                          {user.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-300">
                          Level {user.level} • {user.streak} day streak
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-bold text-lg text-blue-600">{user.xp.toLocaleString()}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">XP</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="glassmorphism rounded-2xl p-6 mt-8">
          <h2 className="text-xl font-semibold mb-4 dark:text-white flex items-center">
            <Award className="w-5 h-5 mr-2 text-purple-500" />
            Achievements
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement) => (
              <div 
                key={achievement.id}
                className={`p-4 rounded-lg border-2 transition-all ${
                  achievement.unlocked 
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' 
                    : 'border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 opacity-60'
                }`}
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">{achievement.icon}</div>
                  <h3 className="font-semibold dark:text-white mb-1">{achievement.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{achievement.description}</p>
                  <div className="flex items-center justify-center">
                    <Medal className="w-4 h-4 text-yellow-500 mr-1" />
                    <span className="text-sm font-medium text-yellow-600">+{achievement.xp} XP</span>
                  </div>
                  {achievement.unlocked && (
                    <div className="mt-2 text-xs text-green-600 font-medium">✓ Unlocked</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress to Next Level */}
        <div className="glassmorphism rounded-2xl p-6 mt-8">
          <h2 className="text-xl font-semibold mb-4 dark:text-white">Progress to Next Level</h2>
          
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 dark:text-gray-300">Level {userStats.level} → Level {userStats.level + 1}</span>
              <span className="text-gray-600 dark:text-gray-300">{getNextLevelXP()} XP needed</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full transition-all duration-500" 
                style={{ width: `${Math.min((userStats.xp / (userStats.xp + getNextLevelXP())) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">{userStats.totalProblems}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Problems Solved</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{userStats.accuracy}%</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">{achievements.filter(a => a.unlocked).length}/{achievements.length}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Achievements</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glassmorphism rounded-2xl p-6 mt-8">
          <h2 className="text-xl font-semibold mb-4 dark:text-white">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/recommendation">
              <Button variant="outline" className="w-full">
                <Target className="w-4 h-4 mr-2" />
                Find New Challenge
              </Button>
            </Link>
            
            <Link to="/analytics">
              <Button variant="outline" className="w-full">
                <TrendingUp className="w-4 h-4 mr-2" />
                View Detailed Stats
              </Button>
            </Link>
            
            <Button variant="outline" className="w-full">
              <Star className="w-4 h-4 mr-2" />
              Share Progress
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Gamification
