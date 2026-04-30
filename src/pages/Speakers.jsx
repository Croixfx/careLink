import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { SPEAKERS } from '../data/mockData'
import { MapPin, MessageCircle, Star, Users, Mic, CheckCircle } from 'lucide-react'

const SEED_CONNECTIONS = { 1: 18, 2: 12, 3: 24, 4: 8 }
const SPEAKER_STATUS = { 1: true, 2: false, 3: true, 4: false }

function storageKey(userId) {
  return `cl_speakers_${userId || 'guest'}`
}

function loadList(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (Array.isArray(saved)) return saved
  } catch {}
  return []
}

export default function Speakers() {
  const { user } = useAuth()
  const { t } = useLang()
  const uid = user?.id
  const [connected, setConnected] = useState(() => loadList(storageKey(uid)))
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    localStorage.setItem(storageKey(uid), JSON.stringify(connected))
  }, [connected, uid])

  const connectSpeaker = (id) => setConnected(c => [...c, id])

  const totalSessions = SPEAKERS.reduce((sum, s) => sum + s.sessions, 0)
  const totalConnections = SPEAKERS.reduce((sum, s) => {
    return sum + SEED_CONNECTIONS[s.id] + (connected.includes(s.id) ? 1 : 0)
  }, 0)

  return (
    <div className="page-enter min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-10">
          <h1 className="font-display text-4xl text-slate-900 mb-3">{t('speakers_title')}</h1>
          <p className="text-slate-500">People who have lived your experience — and built full, remarkable lives.</p>
        </div>

        {/* Stat bar */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl border border-slate-100 p-4 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Mic size={15} className="text-brand-600" />
              <span className="font-display text-2xl text-slate-900">{SPEAKERS.length}</span>
            </div>
            <p className="text-xs text-slate-500">Total Speakers</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-4 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Star size={15} className="text-amber-500" />
              <span className="font-display text-2xl text-slate-900">{totalSessions}</span>
            </div>
            <p className="text-xs text-slate-500">Sessions Held</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-4 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Users size={15} className="text-sage-600" />
              <span className="font-display text-2xl text-slate-900">{totalConnections}</span>
            </div>
            <p className="text-xs text-slate-500">Connections Made</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {SPEAKERS.map(s => {
            const isConnected = connected.includes(s.id)
            const connectionCount = SEED_CONNECTIONS[s.id] + (isConnected ? 1 : 0)
            const isAvailable = SPEAKER_STATUS[s.id]

            return (
              <div key={s.id} className="bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-lg transition-all">
                {/* Header */}
                <div className="bg-gradient-to-br from-brand-700 to-brand-900 px-6 pt-6 pb-10">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-white font-bold text-lg shrink-0">
                      {s.avatar}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white text-lg">{s.name}</h3>
                      <p className="text-white/70 text-sm">{s.disability}</p>
                      <div className="flex items-center gap-1 mt-1 text-white/60 text-xs">
                        <MapPin size={11} /> {s.location}
                      </div>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                      isAvailable ? 'bg-green-400/20 text-green-200' : 'bg-amber-400/20 text-amber-200'
                    }`}>
                      {isAvailable ? 'Available' : 'Busy this week'}
                    </span>
                  </div>
                </div>

                {/* Achievement banner */}
                <div className="mx-4 -mt-5 bg-white rounded-2xl border border-slate-100 shadow-sm px-4 py-3 mb-4">
                  <p className="text-xs text-slate-500 mb-0.5">Achievement</p>
                  <p className="text-sm font-semibold text-slate-900">{s.achievement}</p>
                </div>

                <div className="px-6 pb-6">
                  {/* Story */}
                  <div className="mb-4">
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {expanded === s.id ? s.story : s.story.slice(0, 100) + '...'}
                    </p>
                    <button onClick={() => setExpanded(expanded === s.id ? null : s.id)}
                      className="text-brand-600 text-xs font-semibold mt-1 hover:underline">
                      {expanded === s.id ? 'Show less' : 'Read full story'}
                    </button>
                  </div>

                  {/* Topics */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {s.topics.map(topic => (
                      <span key={topic} className="bg-slate-100 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-full capitalize">{topic}</span>
                    ))}
                  </div>

                  {/* Sessions + connections */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Star size={14} className="text-amber-400 fill-amber-400" />
                      <span>{s.sessions} sessions</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users size={14} className="text-slate-400" />
                      <span>{connectionCount} connected</span>
                    </div>
                  </div>

                  {/* Connect button */}
                  {isConnected ? (
                    <span className="w-full text-center block text-xs font-semibold text-sage-600 bg-sage-50 px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5">
                      <CheckCircle size={14} /> Request sent
                    </span>
                  ) : (
                    <button onClick={() => connectSpeaker(s.id)}
                      className="w-full flex items-center justify-center gap-2 text-sm font-semibold bg-brand-600 text-white px-4 py-2.5 rounded-xl hover:bg-brand-700 transition-all">
                      <MessageCircle size={14} /> {t('connect')}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
