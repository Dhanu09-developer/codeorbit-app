import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  User, 
  GraduationCap, 
  Briefcase, 
  Eye, 
  EyeOff,
  Mail,
  Lock,
  UserPlus,
  LogIn,
  ArrowRight
} from 'lucide-react'

type UserRole = 'student' | 'mentor' | 'recruiter'

interface RoleCard {
  role: UserRole
  title: string
  description: string
  icon: React.ReactNode
  gradient: string
  features: string[]
}

const roles: RoleCard[] = [
  {
    role: 'student',
    title: 'Student',
    description: 'Learn DSA with AI-powered guidance and track your progress',
    icon: <GraduationCap className="w-12 h-12" />,
    gradient: 'from-blue-500 to-cyan-500',
    features: [
      'Personalized learning paths',
      'AI recommendations',
      'Performance analytics',
      'Contest participation',
      'Internship matching'
    ]
  },
  {
    role: 'mentor',
    title: 'Mentor',
    description: 'Guide students and track their learning journey',
    icon: <Briefcase className="w-12 h-12" />,
    gradient: 'from-purple-500 to-pink-500',
    features: [
      'Assign custom problems',
      'Track student progress',
      'Provide personalized feedback',
      'Create learning paths',
      'Performance analytics'
    ]
  },
  {
    role: 'recruiter',
    title: 'Recruiter',
    description: 'Find talented developers and manage hiring pipeline',
    icon: <User className="w-12 h-12" />,
    gradient: 'from-green-500 to-emerald-500',
    features: [
      'Browse candidate profiles',
      'Skill-based filtering',
      'Performance insights',
      'Post job opportunities',
      'Talent management'
    ]
  }
]

const Auth = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [isLogin, setIsLogin] = useState(true)
  const navigate = useNavigate()

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role)
  }

  const handleAuth = () => {
    // Mock authentication - in real app, this would connect to backend
    if (selectedRole) {
      localStorage.setItem('userRole', selectedRole)
      localStorage.setItem('isAuthenticated', 'true')
      
      // Redirect to role-based dashboard
      switch (selectedRole) {
        case 'student':
          navigate('/dashboard')
          break
        case 'mentor':
          navigate('/mentor-dashboard')
          break
        case 'recruiter':
          navigate('/recruiter-dashboard')
          break
      }
    }
  }

  if (selectedRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-cyan-900/20 p-8">
        <div className="max-w-md mx-auto">
          {/* Back Button */}
          <button
            onClick={() => setSelectedRole(null)}
            className="mb-8 flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
          >
            <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
            Back to role selection
          </button>

          {/* Login Form */}
          <div className="glassmorphism rounded-2xl p-8">
            <div className="text-center mb-8">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${roles.find(r => r.role === selectedRole)?.gradient} mb-4`}>
                {roles.find(r => r.role === selectedRole)?.icon}
              </div>
              <h2 className="text-2xl font-bold gradient-text mb-2">
                {isLogin ? 'Login as' : 'Sign up as'} {roles.find(r => r.role === selectedRole)?.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {roles.find(r => r.role === selectedRole)?.description}
              </p>
            </div>

            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleAuth(); }}>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      type="password"
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Confirm your password"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
              >
                {isLogin ? (
                  <>
                    <LogIn className="w-5 h-5 mr-2" />
                    Login
                  </>
                ) : (
                  <>
                    <UserPlus className="w-5 h-5 mr-2" />
                    Sign Up
                  </>
                )}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium"
                >
                  {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    )
  }

  // Role Selection Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-cyan-900/20 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mr-4"></div>
            <h1 className="text-4xl font-bold gradient-text">CodeOrbit</h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Choose your role to get started with AI-powered DSA learning and career development
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {roles.map((role) => (
            <div
              key={role.role}
              onClick={() => handleRoleSelect(role.role)}
              className="glassmorphism rounded-2xl p-8 cursor-pointer hover:scale-105 transition-all duration-300 group"
            >
              <div className="text-center">
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r ${role.gradient} mb-6 group-hover:scale-110 transition-transform`}>
                  {role.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {role.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {role.description}
                </p>
                <div className="space-y-3">
                  {role.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center text-gray-500 dark:text-gray-400">
          <p>Already have an account? <Link to="/auth" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">Login</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Auth
