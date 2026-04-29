import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { Bot, Users, Activity, Heart, Calendar, User, ArrowRight, Smile } from 'lucide-react'

const youthCards = [
  { to: '/chat', icon: Bot, color: 'bg-brand-600', light: 'bg-brand-50', text: 'text-brand-700', title: 'AI Companion', desc: 'Talk to our AI — available right now.' },
  { to: '/match', icon: Users, color: 'bg-sage-600', light: 'bg-sage-50', text: 'text-sage-700', title: 'Find Support', desc: 'Get matched with the right caregiver.' },
  { to: '/checkin', icon: Activity, color: 'bg-amber-500', light: 'bg-amber-50', text: 'text-amber-700', title: 'Daily Check-In', desc: 'Log how you are feeling today.' },
  { to: '/community', icon: Heart, color: 'bg-pink-500', light: 'bg-pink-50', text: 'text-pink-700', title: 'Community', desc: 'Events, circles, and speakers.' },
  { to: '/speakers', icon: User, color: 'bg-purple-600', light: 'bg-purple-50', text: 'text-purple-700', title: 'Speakers', desc: 'Meet people who have been there.' },
  { to: '/profile', icon: User, color: 'bg-slate-600', light: 'bg-slate-50', text: 'text-slate-700', title: 'My Profile', desc: 'Manage your account.' },
]

const caregiverCards = [
  { to: '/profile', icon: User, color: 'bg-sage-600', light: 'bg-sage-50', text: 'text-sage-700', title: 'My Profile', desc: 'Update your caregiver profile and availability.' },
  { to: '/community', icon: Heart, color: 'bg-pink-500', light: 'bg-pink-50', text: 'text-pink-700', title: 'Community', desc: 'Join events and peer circles.' },
  { to: '/speakers', icon: User, color: 'bg-purple-600', light: 'bg-purple-50', text: 'text-purple-700', title: 'Speakers', desc: 'Connect with lived experience speakers.' },
]

const speakerCards = [
  { to: '/profile', icon: User, color: 'bg-amber-500', light: 'bg-amber-50', text: 'text-amber-700', title: 'My Profile', desc: 'Update your speaker bio and availability.' },
  { to: '/community', icon: Heart, color: 'bg-pink-500', light: 'bg-pink-50', text: 'text-pink-700', title: 'Community', desc: 'Browse events and peer circles you can facilitate.' },
  { to: '/chat', icon: Bot, color: 'bg-brand-600', light: 'bg-brand-50', text: 'text-brand-700', title: 'AI Companion', desc: 'Try the AI companion as a youth user.' },
]

const cardsByRole = { youth: youthCards, caregiver: caregiverCards, speaker: speakerCards }

export default function Dashboard() {
  const { user } = useAuth()
  const { t } = useLang()

  const checkins = JSON.parse(localStorage.getItem(`cl_checkins_${user?.id}`) || '[]')
  const lastCheckin = checkins[checkins.length - 1]
  const cards = cardsByRole[user?.role] || youthCards

  const roleLabel = { youth: 'Youth Member', caregiver: 'Caregiver', speaker: 'Lived Experience Speaker' }

  return (
    <div className="page-enter min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Welcome banner */}
        <div className="bg-brand-900 rounded-3xl p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-700/30 rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 mb-4">
              <span className="text-white/70 text-xs font-medium">{roleLabel[user?.role] || 'Member'}</span>
            </div>
            <h1 className="font-display text-3xl lg:text-4xl text-white mb-2">
              {t('welcome_back')}, {user?.name?.split(' ')[0]}
            </h1>
            <p className="text-white/60 text-sm">{user?.location && `📍 ${user.location}`}{user?.disability && ` · ${user.disability}`}</p>

            {user?.role === 'youth' && (
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/chat" className="inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-brand-50 transition-all text-sm group">
                  <Bot size={16} /> Talk to AI Companion <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link to="/checkin" className="inline-flex items-center gap-2 bg-white/10 text-white font-medium px-5 py-2.5 rounded-xl hover:bg-white/20 transition-all text-sm border border-white/20">
                  <Smile size={16} /> Check in today
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Last checkin nudge */}
        {user?.role === 'youth' && !lastCheckin && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-8 flex items-center gap-4">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
              <Calendar size={18} className="text-amber-600" />
            </div>
            <div className="flex-1">
              <p className="text-amber-800 font-medium text-sm">You haven't checked in yet today</p>
              <p className="text-amber-600 text-xs">Take 30 seconds to log how you're feeling.</p>
            </div>
            <Link to="/checkin" className="text-amber-700 font-semibold text-sm hover:underline shrink-0">Check in →</Link>
          </div>
        )}

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((c, i) => {
            const Icon = c.icon
            return (
              <Link key={i} to={c.to}
                className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-md hover:-translate-y-0.5 transition-all group">
                <div className={`${c.color} w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">{c.title}</h3>
                <p className="text-slate-500 text-sm">{c.desc}</p>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
