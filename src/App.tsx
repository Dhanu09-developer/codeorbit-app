import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Moon, Sun } from "lucide-react";

import Navigation from "./components/Navigation";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import SmartRecommendation from "./pages/SmartRecommendation";
import WeakTopicAnalytics from "./pages/WeakTopicAnalytics";
import FlashcardRevision from "./pages/FlashcardRevision";
import ContestInternshipHub from "./pages/ContestInternshipHub";
import ProblemWorkspace from "./pages/ProblemWorkspace";
import Gamification from "./pages/Gamification";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <Router>
      <div className={`min-h-screen ${darkMode ? "dark" : ""}`}>
        <div className="flex bg-background text-foreground min-h-screen">
          {/* Navigation Sidebar */}
          <Navigation />

          {/* Main Content Area */}
          <div className="flex-1 lg:ml-64">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="fixed top-4 right-4 z-50 p-3 rounded-full glassmorphism hover:scale-110 transition-transform"
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* Page Routes */}
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/recommendation" element={<SmartRecommendation />} />
              <Route path="/analytics" element={<WeakTopicAnalytics />} />
              <Route path="/flashcards" element={<FlashcardRevision />} />
              <Route path="/contests" element={<ContestInternshipHub />} />
              <Route path="/workspace" element={<ProblemWorkspace />} />
              <Route path="/gamification" element={<Gamification />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
