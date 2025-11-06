'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Brain, Clock, CheckCircle, X, Award } from 'lucide-react'

export default function TrainingPage() {
  const router = useRouter()
  const [stage, setStage] = useState<'ready' | 'exercise' | 'result'>('ready')
  const [currentExercise, setCurrentExercise] = useState(0)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [timeLeft, setTimeLeft] = useState(600) // 10 minutes
  const [sessionScore, setSessionScore] = useState(0)

  const exercises = [
    {
      type: 'word-recall',
      title: 'Word Recall Challenge',
      instruction: 'Remember these words in order',
      memorize: ['Apple', 'River', 'Guitar', 'Mountain', 'Clock'],
      question: 'Select the words in the correct order',
      options: [
        ['Apple', 'River', 'Guitar', 'Mountain', 'Clock'],
        ['Apple', 'Mountain', 'Guitar', 'River', 'Clock'],
        ['River', 'Apple', 'Guitar', 'Mountain', 'Clock'],
      ],
      correctIndex: 0,
    },
    {
      type: 'pattern-recognition',
      title: 'Pattern Recognition',
      instruction: 'Find the pattern in this sequence',
      memorize: ['🔵', '🔴', '🟢', '🔵', '🔴', '?'],
      question: 'What comes next?',
      options: [['🟢'], ['🔵'], ['🔴']],
      correctIndex: 0,
    },
    {
      type: 'sequence-memory',
      title: 'Sequence Memory',
      instruction: 'Remember this sequence',
      memorize: ['3', '7', '2', '9', '4', '6'],
      question: 'What was the 4th number?',
      options: [['9'], ['2'], ['7']],
      correctIndex: 0,
    },
    {
      type: 'number-recall',
      title: 'Number Recall',
      instruction: 'Memorize this phone number',
      memorize: ['9', '8', '7', '6', '5', '4', '3', '2', '1', '0'],
      question: 'Enter the number',
      options: [
        ['9876543210'],
        ['9876543201'],
        ['9876543120'],
      ],
      correctIndex: 0,
    },
  ]

  useEffect(() => {
    const user = localStorage.getItem('user')
    if (!user) {
      router.push('/auth')
    }
  }, [router])

  useEffect(() => {
    if (stage === 'exercise' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [stage, timeLeft])

  const startTraining = () => {
    setStage('exercise')
  }

  const handleAnswer = (selectedIndex: number) => {
    const correct = selectedIndex === exercises[currentExercise].correctIndex
    const newAnswers = [...answers, correct]
    setAnswers(newAnswers)

    setTimeout(() => {
      if (currentExercise < exercises.length - 1) {
        setCurrentExercise(currentExercise + 1)
      } else {
        const correctCount = newAnswers.filter(Boolean).length
        const score = Math.round((correctCount / exercises.length) * 100)
        setSessionScore(score)
        setStage('result')
      }
    }, 500)
  }

  const finishSession = () => {
    const xpEarned = sessionScore + 20
    router.push('/dashboard')
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const exercise = exercises[currentExercise]

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header with Timer */}
      {stage === 'exercise' && (
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="w-6 h-6 text-indigo-600" />
              <span className="font-bold text-gray-800">Training Session</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gray-700">
                <Clock className="w-5 h-5" />
                <span className="font-mono font-semibold">{formatTime(timeLeft)}</span>
              </div>
              <div className="text-sm text-gray-600">
                Exercise {currentExercise + 1} of {exercises.length}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4">
        <div className="w-full max-w-2xl">
          {/* Ready Stage */}
          {stage === 'ready' && (
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
              <Brain className="w-20 h-20 mx-auto mb-6 text-indigo-600" />
              <h1 className="text-3xl font-bold text-gray-800 mb-4">
                Daily Training Session
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                Get ready for your personalized 10-minute memory workout!
              </p>

              <div className="bg-indigo-50 rounded-xl p-6 mb-8 text-left">
                <h3 className="font-semibold text-indigo-900 mb-3">Today's Exercises:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Word Recall Challenge</li>
                  <li>✓ Pattern Recognition</li>
                  <li>✓ Sequence Memory</li>
                  <li>✓ Number Recall</li>
                </ul>
              </div>

              <button
                onClick={startTraining}
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              >
                Start Training
              </button>
            </div>
          )}

          {/* Exercise Stage */}
          {stage === 'exercise' && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-500"
                    style={{
                      width: `${((currentExercise + 1) / exercises.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Exercise Content */}
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {exercise.title}
                </h2>
                <p className="text-gray-600 mb-8">{exercise.instruction}</p>

                {/* Memorize Phase */}
                <div className="bg-indigo-50 rounded-xl p-8 mb-8">
                  <div className="flex flex-wrap justify-center gap-4">
                    {exercise.memorize.map((item, idx) => (
                      <div
                        key={idx}
                        className="text-3xl font-bold text-indigo-700 bg-white px-6 py-4 rounded-lg shadow-sm"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Question */}
                <p className="text-lg font-semibold text-gray-800 mb-6">
                  {exercise.question}
                </p>

                {/* Answer Options */}
                <div className="space-y-3">
                  {exercise.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      className="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-indigo-600 hover:bg-indigo-50 transition-all font-medium text-lg"
                    >
                      <div className="flex flex-wrap justify-center gap-2">
                        {option.map((item, i) => (
                          <span key={i}>{item}</span>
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
              <Award className="w-20 h-20 mx-auto mb-6 text-yellow-500" />
              <h1 className="text-3xl font-bold text-gray-800 mb-4">
                Session Complete! 🎉
              </h1>

              {/* Score Display */}
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 mb-8">
                <p className="text-white text-lg mb-2">Today's Score</p>
                <div className="text-6xl font-bold text-white mb-2">
                  {sessionScore}
                </div>
                <p className="text-indigo-100">
                  {answers.filter(Boolean).length} out of {exercises.length} correct
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-green-50 rounded-xl p-4">
                  <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <div className="text-2xl font-bold text-gray-800">
                    {answers.filter(Boolean).length}
                  </div>
                  <div className="text-sm text-gray-600">Correct</div>
                </div>
                <div className="bg-red-50 rounded-xl p-4">
                  <X className="w-8 h-8 mx-auto mb-2 text-red-600" />
                  <div className="text-2xl font-bold text-gray-800">
                    {answers.filter((a) => !a).length}
                  </div>
                  <div className="text-sm text-gray-600">Incorrect</div>
                </div>
                <div className="bg-purple-50 rounded-xl p-4">
                  <Award className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                  <div className="text-2xl font-bold text-gray-800">
                    +{sessionScore + 20}
                  </div>
                  <div className="text-sm text-gray-600">XP Earned</div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-xl p-6 mb-8">
                <p className="text-gray-700">
                  Great work! Come back tomorrow to continue improving your memory
                  skills. Consistency is key! 🧠
                </p>
              </div>

              <button
                onClick={finishSession}
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              >
                Back to Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
