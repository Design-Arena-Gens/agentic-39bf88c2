'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  Brain,
  Trophy,
  TrendingUp,
  Calendar,
  Zap,
  Award,
  Target,
  Settings,
  LogOut,
  Play,
  BarChart3,
} from 'lucide-react'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState({
    score: 0,
    streak: 5,
    totalSessions: 12,
    xp: 850,
    level: 3,
    accuracy: 78,
  })

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/auth')
      return
    }
    setUser(JSON.parse(userData))

    const score = localStorage.getItem('assessmentScore')
    if (score) {
      setStats((prev) => ({ ...prev, score: parseInt(score) }))
    }
  }, [router])

  const handleLogout = () => {
    localStorage.clear()
    router.push('/')
  }

  const badges = [
    { icon: '🔥', name: '5 Day Streak', unlocked: true },
    { icon: '⭐', name: 'Level 3', unlocked: true },
    { icon: '🎯', name: '10 Sessions', unlocked: true },
    { icon: '🏆', name: 'Top 10%', unlocked: false },
  ]

  const recentActivity = [
    { date: 'Today', score: 85, time: '8m 32s', xp: 120 },
    { date: 'Yesterday', score: 82, time: '9m 15s', xp: 110 },
    { date: '2 days ago', score: 78, time: '10m 5s', xp: 100 },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="w-8 h-8 text-indigo-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">
                MemoryCoach AI
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Welcome back,</p>
                <p className="font-semibold text-gray-800">{user?.name || 'User'}</p>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-gray-100 rounded-lg transition-all"
                title="Logout"
              >
                <LogOut className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Card - Start Training */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold mb-2">Ready to train?</h2>
                  <p className="text-indigo-100 mb-6">
                    Your personalized 10-minute workout is ready
                  </p>
                  <Link
                    href="/training"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all"
                  >
                    <Play className="w-5 h-5" />
                    Start Training
                  </Link>
                </div>
                <div className="hidden md:block">
                  <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <Brain className="w-20 h-20" />
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-indigo-600" />
                  </div>
                  <span className="text-gray-600 text-sm">Memory Score</span>
                </div>
                <div className="text-3xl font-bold text-gray-800">{stats.score}</div>
                <div className="text-sm text-green-600 mt-1">+12 this week</div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-gray-600 text-sm">Current Streak</span>
                </div>
                <div className="text-3xl font-bold text-gray-800">{stats.streak}</div>
                <div className="text-sm text-gray-600 mt-1">days in a row 🔥</div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-purple-600" />
                  </div>
                  <span className="text-gray-600 text-sm">Accuracy</span>
                </div>
                <div className="text-3xl font-bold text-gray-800">{stats.accuracy}%</div>
                <div className="text-sm text-green-600 mt-1">+5% improved</div>
              </div>
            </div>

            {/* Progress Chart */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">Your Progress</h3>
                <BarChart3 className="w-5 h-5 text-gray-400" />
              </div>
              <div className="h-48 flex items-end gap-2">
                {[65, 68, 72, 75, 78, 82, 85].map((height, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-gradient-to-t from-indigo-600 to-purple-600 rounded-t-lg"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-xs text-gray-500">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][idx]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {recentActivity.map((activity, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="font-semibold text-gray-800">{activity.date}</p>
                        <p className="text-sm text-gray-600">{activity.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-800">Score: {activity.score}</p>
                      <p className="text-sm text-indigo-600">+{activity.xp} XP</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Level & XP Card */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800">Level {stats.level}</h3>
                <Award className="w-6 h-6 text-yellow-500" />
              </div>
              <div className="mb-2">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>{stats.xp} XP</span>
                  <span>1000 XP</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-yellow-400 to-orange-500"
                    style={{ width: `${(stats.xp / 1000) * 100}%` }}
                  />
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-3">
                {1000 - stats.xp} XP to Level {stats.level + 1}
              </p>
            </div>

            {/* Badges */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Achievements</h3>
              <div className="grid grid-cols-2 gap-3">
                {badges.map((badge, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl text-center ${
                      badge.unlocked
                        ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200'
                        : 'bg-gray-100 opacity-50'
                    }`}
                  >
                    <div className="text-3xl mb-2">{badge.icon}</div>
                    <p className="text-xs font-medium text-gray-700">{badge.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Link
                  href="/training"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-50 transition-all"
                >
                  <Play className="w-5 h-5 text-indigo-600" />
                  <span className="font-medium text-gray-700">Daily Training</span>
                </Link>
                <Link
                  href="/assessment"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-50 transition-all"
                >
                  <Target className="w-5 h-5 text-indigo-600" />
                  <span className="font-medium text-gray-700">Retake Assessment</span>
                </Link>
                <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-50 transition-all w-full text-left">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                  <span className="font-medium text-gray-700">View Analytics</span>
                </button>
                <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-50 transition-all w-full text-left">
                  <Settings className="w-5 h-5 text-indigo-600" />
                  <span className="font-medium text-gray-700">Settings</span>
                </button>
              </div>
            </div>

            {/* Upgrade Card */}
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
              <h3 className="text-lg font-bold mb-2">Upgrade to Premium</h3>
              <p className="text-sm text-orange-100 mb-4">
                Unlock unlimited training, advanced analytics, and more!
              </p>
              <button className="w-full py-2 bg-white text-orange-600 font-semibold rounded-lg hover:shadow-lg transition-all">
                Upgrade Now - ₹199/mo
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
