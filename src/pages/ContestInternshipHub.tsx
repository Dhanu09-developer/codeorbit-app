import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Clock, ExternalLink, Briefcase, Trophy, Users, Star } from 'lucide-react'
import { Button } from '../components/ui/button'

const ContestInternshipHub = () => {
  const upcomingContests = [
    {
      id: 1,
      name: 'Codeforces Round #892 (Div. 2)',
      platform: 'Codeforces',
      date: '2024-01-15',
      time: '20:00 UTC',
      duration: '2 hours',
      difficulty: 'Medium',
      participants: 15000,
      prizePool: '$0',
      registered: false
    },
    {
      id: 2,
      name: 'LeetCode Weekly Contest 352',
      platform: 'LeetCode',
      date: '2024-01-16',
      time: '14:30 UTC',
      duration: '1.5 hours',
      difficulty: 'Hard',
      participants: 8000,
      prizePool: '$0',
      registered: true
    },
    {
      id: 3,
      name: 'CodeChef Starters 120',
      platform: 'CodeChef',
      date: '2024-01-17',
      time: '19:00 UTC',
      duration: '3 hours',
      difficulty: 'Easy-Medium',
      participants: 12000,
      prizePool: '$500',
      registered: false
    },
    {
      id: 4,
      name: 'AtCoder Beginner Contest 321',
      platform: 'AtCoder',
      date: '2024-01-18',
      time: '12:00 UTC',
      duration: '1 hour',
      difficulty: 'Easy',
      participants: 6000,
      prizePool: '$0',
      registered: false
    }
  ]

  const internships = [
    {
      id: 1,
      company: 'Google',
      role: 'SDE Intern',
      location: 'Mountain View, CA / Remote',
      duration: '12 weeks',
      stipend: '$8,000/month',
      requirements: ['Data Structures', 'Algorithms', 'System Design'],
      matchScore: 92,
      deadline: '2024-02-01',
      type: 'Full-time'
    },
    {
      id: 2,
      company: 'Microsoft',
      role: 'Software Engineer Intern',
      location: 'Redmond, WA / Remote',
      duration: '12 weeks',
      stipend: '$7,500/month',
      requirements: ['C++', 'Problem Solving', 'Cloud Computing'],
      matchScore: 88,
      deadline: '2024-02-15',
      type: 'Full-time'
    },
    {
      id: 3,
      company: 'Amazon',
      role: 'Frontend Developer Intern',
      location: 'Seattle, WA / Remote',
      duration: '16 weeks',
      stipend: '$7,200/month',
      requirements: ['React', 'JavaScript', 'CSS', 'Web Development'],
      matchScore: 85,
      deadline: '2024-01-30',
      type: 'Full-time'
    },
    {
      id: 4,
      company: 'Meta',
      role: 'Problem Setter Intern',
      location: 'Menlo Park, CA',
      duration: '8 weeks',
      stipend: '$9,000/month',
      requirements: ['Advanced Algorithms', 'Mathematics', 'Competitive Programming'],
      matchScore: 78,
      deadline: '2024-02-10',
      type: 'Part-time'
    }
  ]

  const getTimeUntilContest = (date: string, time: string) => {
    const contestTime = new Date(`${date}T${time}`)
    const now = new Date()
    const diff = contestTime.getTime() - now.getTime()
    
    if (diff < 0) return 'Started'
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    
    if (days > 0) return `${days}d ${hours}h`
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-cyan-900/20 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Contest & Internship Hub</h1>
          <p className="text-gray-600 dark:text-gray-300">Stay updated with contests and discover internship opportunities</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Contests */}
          <div className="glassmorphism rounded-2xl p-6">
            <h2 className="text-2xl font-semibold mb-6 dark:text-white flex items-center">
              <Trophy className="w-6 h-6 mr-2 text-yellow-500" />
              Upcoming Contests
            </h2>
            
            <div className="space-y-4">
              {upcomingContests.map((contest) => (
                <div key={contest.id} className="border-l-4 border-blue-500 bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold dark:text-white mb-1">{contest.name}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {contest.date}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {contest.time}
                        </span>
                        <span>{contest.duration}</span>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className={`text-sm font-medium mb-1 ${
                        getTimeUntilContest(contest.date, contest.time) === 'Started' 
                          ? 'text-red-600' 
                          : 'text-green-600'
                      }`}>
                        {getTimeUntilContest(contest.date, contest.time)}
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        contest.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                        contest.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        contest.difficulty === 'Hard' ? 'bg-red-100 text-red-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {contest.difficulty}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                      <span className="flex items-center">
                        <Users className="w-3 h-3 mr-1" />
                        {contest.participants.toLocaleString()}
                      </span>
                      {contest.prizePool !== '$0' && (
                        <span className="text-green-600 font-medium">{contest.prizePool}</span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {contest.registered ? (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          Registered
                        </span>
                      ) : (
                        <Button size="sm" className="bg-gradient-to-r from-blue-500 to-purple-500">
                          Register
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 text-center">
              <Button variant="outline" className="w-full">
                View All Contests
              </Button>
            </div>
          </div>

          {/* Internship Opportunities */}
          <div className="glassmorphism rounded-2xl p-6">
            <h2 className="text-2xl font-semibold mb-6 dark:text-white flex items-center">
              <Briefcase className="w-6 h-6 mr-2 text-blue-500" />
              Internship Matches
            </h2>
            
            <div className="space-y-4">
              {internships.map((internship) => (
                <div key={internship.id} className="border-l-4 border-green-500 bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center mb-1">
                        <h3 className="font-semibold dark:text-white mr-2">{internship.company}</h3>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-500 mr-1" />
                          <span className="text-sm font-medium text-green-600">{internship.matchScore}%</span>
                        </div>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 font-medium mb-1">{internship.role}</p>
                      <div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-300">
                        <span>{internship.location}</span>
                        <span>•</span>
                        <span>{internship.duration}</span>
                        <span>•</span>
                        <span className="text-green-600 font-medium">{internship.stipend}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-1">
                      {internship.requirements.map((req, index) => (
                        <span key={index} className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 px-2 py-1 rounded">
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      Deadline: <span className="font-medium text-red-600">{internship.deadline}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs px-2 py-1 rounded ${
                        internship.type === 'Full-time' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {internship.type}
                      </span>
                      <Button size="sm" className="bg-gradient-to-r from-green-500 to-blue-500">
                        Apply Now
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 text-center">
              <Button variant="outline" className="w-full">
                View More Opportunities
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="glassmorphism rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">24</div>
            <div className="text-gray-600 dark:text-gray-300">Contests This Month</div>
          </div>
          
          <div className="glassmorphism rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">156</div>
            <div className="text-gray-600 dark:text-gray-300">Internship Matches</div>
          </div>
          
          <div className="glassmorphism rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">89%</div>
            <div className="text-gray-600 dark:text-gray-300">Profile Completion</div>
          </div>
          
          <div className="glassmorphism rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">12</div>
            <div className="text-gray-600 dark:text-gray-300">Applications Sent</div>
          </div>
        </div>

        {/* Preparation Tips */}
        <div className="glassmorphism rounded-2xl p-6 mt-8">
          <h2 className="text-2xl font-semibold mb-4 dark:text-white">Contest Preparation Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h3 className="font-medium mb-2 dark:text-white">Before Contest</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• Review common patterns</li>
                <li>• Practice with timer</li>
                <li>• Prepare template code</li>
                <li>• Get good sleep</li>
              </ul>
            </div>
            
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <h3 className="font-medium mb-2 dark:text-white">During Contest</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• Read all problems first</li>
                <li>• Start with easiest</li>
                <li>• Manage time wisely</li>
                <li>• Don't get stuck</li>
              </ul>
            </div>
            
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h3 className="font-medium mb-2 dark:text-white">After Contest</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• Upsolve problems</li>
                <li>• Analyze solutions</li>
                <li>• Learn new techniques</li>
                <li>• Update weak areas</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContestInternshipHub
