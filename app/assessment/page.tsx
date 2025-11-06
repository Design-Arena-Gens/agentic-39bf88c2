'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Brain, Eye, Hash, Type, CheckCircle } from 'lucide-react'

export default function AssessmentPage() {
  const router = useRouter()
  const [stage, setStage] = useState<'intro' | 'test' | 'result'>('intro')
  const [currentTest, setCurrentTest] = useState(0)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [score, setScore] = useState(0)
  const [startTime, setStartTime] = useState(0)

  const tests = [
    {
      type: 'visual',
      icon: Eye,
      title: 'Visual Memory',
      instruction: 'Remember these shapes',
      content: ['🔵', '🔺', '🟢', '⭐', '🔶'],
      question: 'Which shapes did you see?',
      options: [
        { items: ['🔵', '🔺', '🟢', '⭐', '🔶'], correct: true },
        { items: ['🔵', '🔺', '❤️', '⭐', '🔶'], correct: false },
        { items: ['🔵', '🟪', '🟢', '⭐', '🔶'], correct: false },
        { items: ['🔵', '🔺', '🟢', '🌙', '🔶'], correct: false },
      ],
    },
    {
      type: 'numeric',
      icon: Hash,
      title: 'Number Recall',
      instruction: 'Remember this number sequence',
      content: ['7', '4', '9', '2', '6', '3', '8'],
      question: 'What was the sequence?',
      options: [
        { items: ['7', '4', '9', '2', '6', '3', '8'], correct: true },
        { items: ['7', '4', '9', '2', '6', '8', '3'], correct: false },
        { items: ['7', '4', '2', '9', '6', '3', '8'], correct: false },
        { items: ['4', '7', '9', '2', '6', '3', '8'], correct: false },
      ],
    },
    {
      type: 'word',
      icon: Type,
      title: 'Word Memory',
      instruction: 'Remember these words',
      content: ['Ocean', 'Mountain', 'Forest', 'River', 'Desert'],
      question: 'Which words did you see?',
      options: [
        { items: ['Ocean', 'Mountain', 'Forest', 'River', 'Desert'], correct: true },
        { items: ['Ocean', 'Mountain', 'Forest', 'Lake', 'Desert'], correct: false },
        { items: ['Ocean', 'Hill', 'Forest', 'River', 'Desert'], correct: false },
        { items: ['Sea', 'Mountain', 'Forest', 'River', 'Desert'], correct: false },
      ],
    },
  ]

  useEffect(() => {
    const user = localStorage.getItem('user')
    if (!user) {
      router.push('/auth')
    }
  }, [router])

  const startTest = () => {
    setStage('test')
    setStartTime(Date.now())
  }

  const handleAnswer = (correct: boolean) => {
    const newAnswers = [...answers, correct]
    setAnswers(newAnswers)

    if (currentTest < tests.length - 1) {
      setTimeout(() => {
        setCurrentTest(currentTest + 1)
      }, 500)
    } else {
      const timeTaken = (Date.now() - startTime) / 1000
      const correctAnswers = newAnswers.filter(Boolean).length
      const calculatedScore = Math.round((correctAnswers / tests.length) * 100)
      setScore(calculatedScore)

      localStorage.setItem('assessmentScore', calculatedScore.toString())
      localStorage.setItem('assessmentDate', new Date().toISOString())

      setTimeout(() => {
        setStage('result')
      }, 500)
    }
  }

  const goToDashboard = () => {
    router.push('/dashboard')
  }

  const test = tests[currentTest]
  const Icon = test?.icon

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Brain className="w-10 h-10 text-indigo-600" />
          <span className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">
            MemoryCoach AI
          </span>
        </div>

        {/* Intro Stage */}
        {stage === 'intro' && (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <Brain className="w-20 h-20 mx-auto mb-6 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Memory Assessment
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              This 5-minute test will measure your baseline memory performance across visual, numeric, and word recall.
            </p>
            <div className="bg-indigo-50 rounded-xl p-6 mb-8">
              <h3 className="font-semibold text-indigo-900 mb-3">What to expect:</h3>
              <ul className="text-left space-y-2 text-gray-700">
                <li>• 3 quick memory tests</li>
                <li>• Each test shows items briefly, then asks you to recall</li>
                <li>• Your Memory Index Score will be calculated (0-100)</li>
                <li>• No pressure - this is just your starting point!</li>
              </ul>
            </div>
            <button
              onClick={startTest}
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              Start Assessment
            </button>
          </div>
        )}

        {/* Test Stage */}
        {stage === 'test' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {/* Progress */}
            <div className="mb-8">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Test {currentTest + 1} of {tests.length}
                </span>
                <span className="text-sm font-medium text-gray-700">
                  {Math.round(((currentTest + 1) / tests.length) * 100)}%
                </span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-500"
                  style={{ width: `${((currentTest + 1) / tests.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Test Content */}
            <div className="text-center mb-8">
              {Icon && <Icon className="w-16 h-16 mx-auto mb-4 text-indigo-600" />}
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{test.title}</h2>
              <p className="text-gray-600 mb-6">{test.instruction}</p>

              {/* Display Items */}
              <div className="bg-indigo-50 rounded-xl p-8 mb-8">
                <div className="flex justify-center gap-4 text-4xl">
                  {test.content.map((item, idx) => (
                    <span key={idx} className="animate-pulse">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Question */}
              <p className="text-lg font-semibold text-gray-800 mb-6">{test.question}</p>

              {/* Options */}
              <div className="space-y-3">
                {test.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option.correct)}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-indigo-600 hover:bg-indigo-50 transition-all text-left font-medium"
                  >
                    <div className="flex gap-2 justify-center">
                      {option.items.map((item, i) => (
                        <span key={i} className="text-2xl">{item}</span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Result Stage */}
        {stage === 'result' && (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <CheckCircle className="w-20 h-20 mx-auto mb-6 text-green-500" />
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Assessment Complete!
            </h1>

            {/* Score Display */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 mb-8">
              <p className="text-white text-lg mb-2">Your Memory Index Score</p>
              <div className="text-6xl font-bold text-white mb-2">{score}</div>
              <p className="text-indigo-100">out of 100</p>
            </div>

            <div className="bg-indigo-50 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-semibold text-indigo-900 mb-3">What this means:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>
                  • {score >= 80 ? 'Excellent!' : score >= 60 ? 'Good!' : 'Great start!'} This is your baseline
                </li>
                <li>• We'll track your progress from here</li>
                <li>• Daily training will help improve your score</li>
                <li>• Most users see 20-30% improvement in 30 days</li>
              </ul>
            </div>

            <button
              onClick={goToDashboard}
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              Go to Dashboard
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
