'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Brain, Target, Calendar, Globe } from 'lucide-react'

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    age: '',
    goal: '',
    language: 'en',
  })

  useEffect(() => {
    const user = localStorage.getItem('user')
    if (!user) {
      router.push('/auth')
    }
  }, [router])

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    } else {
      localStorage.setItem('onboarding', JSON.stringify(formData))
      router.push('/assessment')
    }
  }

  const goals = [
    { id: 'exam', label: 'Exam Preparation', icon: '📚' },
    { id: 'work', label: 'Better Focus at Work', icon: '💼' },
    { id: 'memory', label: 'Memory Improvement', icon: '🧠' },
    { id: 'wellness', label: 'Brain Wellness', icon: '🌟' },
  ]

  const languages = [
    { id: 'en', label: 'English', flag: '🇬🇧' },
    { id: 'hi', label: 'हिंदी', flag: '🇮🇳' },
  ]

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

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Step {step} of 3</span>
            <span className="text-sm font-medium text-gray-700">{Math.round((step / 3) * 100)}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-500"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Step 1: Age */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Calendar className="w-16 h-16 mx-auto mb-4 text-indigo-600" />
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  What's your age group?
                </h2>
                <p className="text-gray-600">
                  This helps us personalize your training experience
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {['15-25', '26-40', '41-60', '60+'].map((age) => (
                  <button
                    key={age}
                    onClick={() => setFormData({ ...formData, age })}
                    className={`p-6 rounded-xl border-2 font-semibold transition-all ${
                      formData.age === age
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {age} years
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Goal */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Target className="w-16 h-16 mx-auto mb-4 text-indigo-600" />
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  What's your primary goal?
                </h2>
                <p className="text-gray-600">
                  We'll tailor exercises to help you achieve this
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {goals.map((goal) => (
                  <button
                    key={goal.id}
                    onClick={() => setFormData({ ...formData, goal: goal.id })}
                    className={`p-6 rounded-xl border-2 font-semibold transition-all flex items-center gap-4 ${
                      formData.goal === goal.id
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-3xl">{goal.icon}</span>
                    <span>{goal.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Language */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Globe className="w-16 h-16 mx-auto mb-4 text-indigo-600" />
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Choose your language
                </h2>
                <p className="text-gray-600">
                  You can change this anytime in settings
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {languages.map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => setFormData({ ...formData, language: lang.id })}
                    className={`p-8 rounded-xl border-2 font-semibold transition-all ${
                      formData.language === lang.id
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-4xl mb-2">{lang.flag}</div>
                    <div>{lang.label}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="flex-1 py-3 px-6 border-2 border-gray-200 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-all"
              >
                Back
              </button>
            )}
            <button
              onClick={handleNext}
              disabled={
                (step === 1 && !formData.age) ||
                (step === 2 && !formData.goal) ||
                (step === 3 && !formData.language)
              }
              className="flex-1 py-3 px-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {step === 3 ? 'Get Started' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
