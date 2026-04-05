import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, RotateCcw, CheckCircle, Filter, ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from '../components/ui/button'

const FlashcardRevision = () => {
  const [currentCard, setCurrentCard] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState('all')

  const flashcards = [
    {
      id: 1,
      topic: 'Dynamic Programming',
      front: 'What is the key idea behind Dynamic Programming?',
      back: 'Breaking down complex problems into simpler subproblems and storing the results of subproblems to avoid redundant calculations.',
      difficulty: 'Basic',
      revised: false
    },
    {
      id: 2,
      topic: 'Graph Algorithms',
      front: 'What is the difference between BFS and DFS?',
      back: 'BFS explores level by level (queue-based), while DFS explores as deep as possible before backtracking (stack-based). BFS guarantees shortest path in unweighted graphs.',
      difficulty: 'Basic',
      revised: false
    },
    {
      id: 3,
      topic: 'Arrays',
      front: 'When should you use two pointers technique?',
      back: 'When you need to find pairs/subarrays with specific properties in a sorted array, or when you can eliminate elements from both ends.',
      difficulty: 'Intermediate',
      revised: false
    },
    {
      id: 4,
      topic: 'Dynamic Programming',
      front: 'What is memoization vs tabulation?',
      back: 'Memoization: Top-down approach with recursion + cache. Tabulation: Bottom-up approach with iterative table filling.',
      difficulty: 'Intermediate',
      revised: false
    },
    {
      id: 5,
      topic: 'Trees',
      front: 'What is the time complexity of BST operations?',
      back: 'Average case: O(log n) for insert, delete, search. Worst case: O(n) when tree becomes skewed.',
      difficulty: 'Basic',
      revised: false
    }
  ]

  const topics = ['all', 'Dynamic Programming', 'Graph Algorithms', 'Arrays', 'Trees', 'Sorting', 'Binary Search']

  const filteredCards = selectedTopic === 'all' 
    ? flashcards 
    : flashcards.filter(card => card.topic === selectedTopic)

  const handleFlip = () => {
    setIsFlipped(!isFlipped)
  }

  const handleNext = () => {
    setCurrentCard((prev) => (prev + 1) % filteredCards.length)
    setIsFlipped(false)
  }

  const handlePrevious = () => {
    setCurrentCard((prev) => (prev - 1 + filteredCards.length) % filteredCards.length)
    setIsFlipped(false)
  }

  const handleMarkRevised = () => {
    // Mark current card as revised
    setIsFlipped(false)
    if (currentCard < filteredCards.length - 1) {
      setCurrentCard(currentCard + 1)
    }
  }

  const currentCardData = filteredCards[currentCard]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-cyan-900/20 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Flashcard Revision</h1>
          <p className="text-gray-600 dark:text-gray-300">AI-generated flashcards for quick concept reinforcement</p>
        </div>

        {/* Topic Filter */}
        <div className="glassmorphism rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold dark:text-white flex items-center">
              <Filter className="w-5 h-5 mr-2 text-blue-500" />
              Filter by Topic
            </h2>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              {filteredCards.length} cards
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedTopic === topic
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Flashcard */}
        <div className="flex justify-center mb-8">
          <div className="relative w-full max-w-2xl">
            <div 
              className="glassmorphism rounded-2xl p-8 min-h-[300px] cursor-pointer transition-all duration-500 transform-gpu"
              onClick={handleFlip}
              style={{
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
              }}
            >
              {/* Front of card */}
              <div 
                className="absolute inset-0 p-8 flex flex-col justify-center items-center text-center"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="mb-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 rounded-full text-sm">
                    {currentCardData?.topic}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold dark:text-white mb-4">
                  {currentCardData?.front}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Click to flip
                </p>
              </div>

              {/* Back of card */}
              <div 
                className="absolute inset-0 p-8 flex flex-col justify-center items-center text-center"
                style={{ 
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)'
                }}
              >
                <div className="mb-4">
                  <span className="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 rounded-full text-sm">
                    Answer
                  </span>
                </div>
                <p className="text-lg dark:text-gray-300 leading-relaxed">
                  {currentCardData?.back}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="glassmorphism rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="text-gray-600 dark:text-gray-300">
              Card {currentCard + 1} of {filteredCards.length}
            </div>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 rounded-full text-sm">
                {currentCardData?.difficulty}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-4">
            <Button 
              variant="outline" 
              onClick={handlePrevious}
              disabled={currentCard === 0}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            
            <Button 
              onClick={handleFlip}
              className="bg-gradient-to-r from-blue-500 to-purple-500"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Flip Card
            </Button>
            
            <Button 
              variant="outline"
              onClick={handleMarkRevised}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark as Revised
            </Button>
            
            <Button 
              variant="outline" 
              onClick={handleNext}
              disabled={currentCard === filteredCards.length - 1}
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Study Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glassmorphism rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">12</div>
            <div className="text-gray-600 dark:text-gray-300">Cards Revised Today</div>
          </div>
          
          <div className="glassmorphism rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
            <div className="text-gray-600 dark:text-gray-300">Retention Rate</div>
          </div>
          
          <div className="glassmorphism rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">3</div>
            <div className="text-gray-600 dark:text-gray-300">Study Streak Days</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glassmorphism rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4 dark:text-white">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/recommendation">
              <Button variant="outline" className="w-full">
                <BookOpen className="w-4 h-4 mr-2" />
                Generate New Cards
              </Button>
            </Link>
            
            <Button variant="outline" className="w-full">
              <RotateCcw className="w-4 h-4 mr-2" />
              Shuffle Cards
            </Button>
            
            <Button variant="outline" className="w-full">
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark All Revised
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FlashcardRevision
