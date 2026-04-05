import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Brain,
  TrendingUp,
  Zap,
  Trophy,
  Calendar,
  Briefcase,
  Star,
} from "lucide-react";
import { Button } from "../components/ui/button";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-cyan-900/20">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-gradient"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="gradient-text">Master DSA</span>
              <br />
              <span className="text-gray-900 dark:text-white">
                Smarter, Not Harder
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Transform random practice into a structured, AI-guided learning
              journey. Personalized recommendations, weak topic analysis, and
              smart revision plans.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/dashboard">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg"
                >
                  Start Learning
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-4 text-lg border-2"
                >
                  Explore Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text">
              AI-Powered Features
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Everything you need to excel in coding interviews and placements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="glassmorphism rounded-2xl p-6 hover:scale-105 transition-transform cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 dark:text-white">
                AI Smart Recommendations
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Get personalized problem suggestions based on your learning
                patterns and goals
              </p>
            </div>

            <div className="glassmorphism rounded-2xl p-6 hover:scale-105 transition-transform cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 dark:text-white">
                Weak Topic Analysis
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Identify and improve your weak areas with detailed analytics and
                insights
              </p>
            </div>

            <div className="glassmorphism rounded-2xl p-6 hover:scale-105 transition-transform cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 dark:text-white">
                Auto Flashcards
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                AI-generated revision cards for quick concept reinforcement
              </p>
            </div>

            <div className="glassmorphism rounded-2xl p-6 hover:scale-105 transition-transform cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 dark:text-white">
                Contest Calendar
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Never miss important coding contests from major platforms
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="glassmorphism rounded-2xl p-6 hover:scale-105 transition-transform cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 dark:text-white">
                Internship Suggestions
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Get matched with internship opportunities based on your skills
                and performance
              </p>
            </div>

            <div className="glassmorphism rounded-2xl p-6 hover:scale-105 transition-transform cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center mb-4">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 dark:text-white">
                Gamification
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Earn XP, badges, and compete on leaderboards while learning
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600/10 to-purple-600/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 dark:text-white">
              What Students Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Join thousands of students who transformed their DSA journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="glassmorphism rounded-2xl p-6">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  "CodeOrbit completely transformed how I approach DSA. The AI
                  recommendations helped me focus on my weak areas and I landed
                  my dream internship!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3"></div>
                  <div>
                    <p className="font-semibold dark:text-white">
                      Student {item}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      SDE Intern at Google
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold gradient-text mb-4">
                CodeOrbit
              </h3>
              <p className="text-gray-400">
                AI-powered DSA learning platform for the next generation of
                developers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Features</li>
                <li>Pricing</li>
                <li>Success Stories</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>About</li>
                <li>Contact</li>
                <li>Careers</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Twitter</li>
                <li>LinkedIn</li>
                <li>GitHub</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 CodeOrbit. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
