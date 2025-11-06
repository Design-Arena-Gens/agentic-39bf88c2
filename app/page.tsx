'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Brain, Target, TrendingUp, Award, Users, Zap } from 'lucide-react'

export default function Home() {
  const [language, setLanguage] = useState<'en' | 'hi'>('en')

  const content = {
    en: {
      hero: {
        title: 'Train Your Brain in 10 Minutes a Day 🧠',
        subtitle: 'Boost memory, focus & recall with AI!',
        description: 'MemoryCoach AI is your daily brain-training companion. Personalized workouts, spaced repetition, and AI tracking — all in one app.',
        tagline: "Don't just remember — master your memory!",
        cta: 'Start Free Trial',
        login: 'Login'
      },
      features: [
        {
          icon: Brain,
          title: 'AI-Powered Training',
          description: 'Personalized daily workouts that adapt to your performance and learning pace'
        },
        {
          icon: Target,
          title: 'Memory Assessment',
          description: 'Get your baseline Memory Index Score and track improvements over time'
        },
        {
          icon: TrendingUp,
          title: 'Spaced Repetition',
          description: 'Smart review scheduling based on neuroscience and the forgetting curve'
        },
        {
          icon: Award,
          title: 'Gamification',
          description: 'Earn XP, unlock badges, compete on leaderboards, and maintain streaks'
        },
        {
          icon: Users,
          title: 'For Everyone',
          description: 'Students, professionals, and seniors - tailored experiences for all ages'
        },
        {
          icon: Zap,
          title: 'Quick Sessions',
          description: 'Just 10 minutes a day to see measurable improvements in memory and focus'
        }
      ],
      pricing: {
        title: 'Simple, Transparent Pricing',
        free: {
          title: 'Free',
          price: '₹0',
          features: ['5 training sessions/week', 'Basic progress tracking', 'Memory assessment', 'English language']
        },
        premium: {
          title: 'Premium',
          price: '₹199',
          period: '/month',
          annual: '₹1999/year (save 17%)',
          features: ['Unlimited training', 'Advanced analytics', 'Spaced repetition system', 'Priority support', 'English + Hindi', 'Downloadable reports', 'Ad-free experience']
        }
      }
    },
    hi: {
      hero: {
        title: 'दिन में 10 मिनट में अपने दिमाग को प्रशिक्षित करें 🧠',
        subtitle: 'AI के साथ याददाश्त, फोकस और रिकॉल बढ़ाएं!',
        description: 'मेमोरीकोच AI आपका दैनिक मस्तिष्क-प्रशिक्षण साथी है। व्यक्तिगत वर्कआउट, स्पेस्ड रिपीटिशन और AI ट्रैकिंग - सब एक ऐप में।',
        tagline: 'सिर्फ याद मत रखें — अपनी याददाश्त में महारत हासिल करें!',
        cta: 'मुफ्त ट्रायल शुरू करें',
        login: 'लॉगिन'
      },
      features: [
        {
          icon: Brain,
          title: 'AI-संचालित प्रशिक्षण',
          description: 'व्यक्तिगत दैनिक वर्कआउट जो आपके प्रदर्शन और सीखने की गति के अनुकूल हो'
        },
        {
          icon: Target,
          title: 'मेमोरी आकलन',
          description: 'अपना बेसलाइन मेमोरी इंडेक्स स्कोर प्राप्त करें और समय के साथ सुधार ट्रैक करें'
        },
        {
          icon: TrendingUp,
          title: 'स्पेस्ड रिपीटिशन',
          description: 'न्यूरोसाइंस और फॉरगेटिंग कर्व पर आधारित स्मार्ट रिव्यू शेड्यूलिंग'
        },
        {
          icon: Award,
          title: 'गेमिफिकेशन',
          description: 'XP अर्जित करें, बैज अनलॉक करें, लीडरबोर्ड पर प्रतिस्पर्धा करें और स्ट्रीक बनाए रखें'
        },
        {
          icon: Users,
          title: 'सभी के लिए',
          description: 'छात्र, पेशेवर और वरिष्ठ नागरिक - सभी उम्र के लिए अनुकूलित अनुभव'
        },
        {
          icon: Zap,
          title: 'त्वरित सत्र',
          description: 'याददाश्त और फोकस में मापने योग्य सुधार के लिए दिन में सिर्फ 10 मिनट'
        }
      ],
      pricing: {
        title: 'सरल, पारदर्शी मूल्य निर्धारण',
        free: {
          title: 'मुफ्त',
          price: '₹0',
          features: ['5 प्रशिक्षण सत्र/सप्ताह', 'बुनियादी प्रगति ट्रैकिंग', 'मेमोरी आकलन', 'अंग्रेजी भाषा']
        },
        premium: {
          title: 'प्रीमियम',
          price: '₹199',
          period: '/महीना',
          annual: '₹1999/वर्ष (17% बचत)',
          features: ['असीमित प्रशिक्षण', 'उन्नत विश्लेषण', 'स्पेस्ड रिपीटिशन सिस्टम', 'प्राथमिकता समर्थन', 'अंग्रेजी + हिंदी', 'डाउनलोड करने योग्य रिपोर्ट', 'विज्ञापन-मुक्त अनुभव']
        }
      }
    }
  }

  const t = content[language]

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Brain className="w-8 h-8 text-indigo-600" />
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">
            MemoryCoach AI
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="px-4 py-2 rounded-lg bg-white shadow-sm hover:shadow-md transition-all"
          >
            {language === 'en' ? '🇮🇳 हिंदी' : '🇬🇧 English'}
          </button>
          <Link
            href="/auth"
            className="px-4 py-2 rounded-lg bg-white shadow-sm hover:shadow-md transition-all"
          >
            {t.hero.login}
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-transparent bg-clip-text">
          {t.hero.title}
        </h1>
        <p className="text-2xl md:text-3xl font-semibold text-gray-700 mb-4">
          {t.hero.subtitle}
        </p>
        <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
          {t.hero.description}
        </p>
        <p className="text-xl font-medium text-indigo-700 mb-12 italic">
          {t.hero.tagline}
        </p>
        <Link
          href="/auth"
          className="inline-block px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
        >
          {t.hero.cta}
        </Link>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          {t.pricing.title}
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {t.pricing.free.title}
            </h3>
            <div className="text-4xl font-bold text-gray-900 mb-6">
              {t.pricing.free.price}
            </div>
            <ul className="space-y-3 mb-8">
              {t.pricing.free.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span className="text-gray-600">{feature}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/auth"
              className="block w-full py-3 text-center bg-gray-100 text-gray-800 font-semibold rounded-lg hover:bg-gray-200 transition-all"
            >
              {t.hero.cta}
            </Link>
          </div>

          {/* Premium Plan */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-8 rounded-2xl shadow-xl transform scale-105">
            <h3 className="text-2xl font-bold text-white mb-2">
              {t.pricing.premium.title}
            </h3>
            <div className="text-4xl font-bold text-white mb-2">
              {t.pricing.premium.price}
              <span className="text-lg font-normal">{t.pricing.premium.period}</span>
            </div>
            <p className="text-indigo-100 text-sm mb-6">{t.pricing.premium.annual}</p>
            <ul className="space-y-3 mb-8">
              {t.pricing.premium.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-yellow-300 mt-1">✓</span>
                  <span className="text-white">{feature}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/auth"
              className="block w-full py-3 text-center bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-50 transition-all"
            >
              {t.hero.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-gray-600 border-t border-gray-200">
        <p>© 2025 MemoryCoach AI. All rights reserved.</p>
      </footer>
    </main>
  )
}
