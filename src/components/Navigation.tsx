import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  LayoutDashboard, 
  BarChart3, 
  Brain, 
  BookOpen, 
  Trophy, 
  Code, 
  Target, 
  Menu,
  X
} from 'lucide-react'

interface NavigationItem {
  name: string
  path: string
  icon: React.ReactNode
  description: string
}

const navigationItems: NavigationItem[] = [
  {
    name: 'Home',
    path: '/',
    icon: <Home className="w-5 h-5" />,
    description: 'Welcome to CodeOrbit'
  },
  {
    name: 'Dashboard',
    path: '/dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    description: 'Your learning analytics'
  },
  {
    name: 'Analytics',
    path: '/analytics',
    icon: <BarChart3 className="w-5 h-5" />,
    description: 'Performance insights'
  },
  {
    name: 'Practice',
    path: '/workspace',
    icon: <Code className="w-5 h-5" />,
    description: 'Problem solving workspace'
  },
  {
    name: 'Recommendations',
    path: '/recommendation',
    icon: <Brain className="w-5 h-5" />,
    description: 'AI-powered suggestions'
  },
  {
    name: 'Flashcards',
    path: '/flashcards',
    icon: <BookOpen className="w-5 h-5" />,
    description: 'Interactive revision'
  },
  {
    name: 'Contests',
    path: '/contests',
    icon: <Trophy className="w-5 h-5" />,
    description: 'Competitions & jobs'
  },
  {
    name: 'Gamification',
    path: '/gamification',
    icon: <Target className="w-5 h-5" />,
    description: 'Achievements & rewards'
  }
]

const Navigation = () => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false)
  const location = useLocation()

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 rounded-lg glassmorphism hover:scale-110 transition-transform"
      >
        {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-64 glassmorphism border-r border-gray-200 dark:border-gray-800 
        transform transition-transform duration-300 z-40
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6">
          {/* Logo */}
          <div className="flex items-center mb-8">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg mr-3"></div>
            <h1 className="text-xl font-bold gradient-text">CodeOrbit</h1>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-2">
            {navigationItems.map((item) => {
              const isActive = location.pathname === item.path
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    flex items-center p-3 rounded-lg transition-all duration-200
                    ${isActive 
                      ? 'bg-blue-500 text-white shadow-lg' 
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                    }
                  `}
                >
                  <div className="mr-3">{item.icon}</div>
                  <div className="flex-1">
                    <div className="font-medium">{item.name}</div>
                    <div className="text-xs opacity-75">{item.description}</div>
                  </div>
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </>
  )
}

export default Navigation
