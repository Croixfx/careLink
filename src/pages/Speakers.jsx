import React, { useState } from 'react'
import { useLang } from '../context/LangContext'
import { SPEAKERS } from '../data/mockData'
import { MapPin, MessageCircle, Star } from 'lucide-react'

export default function Speakers() {
  const { t } = useLang()
  const [connected, setConnected] = useState([])
  const [expanded, setExpanded] = useState(null)

  return (
    <div className="page-enter min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-10">
          <h1 className="font-display text-4xl text-slate-900 mb-3">{t('speakers_title')}</h1>
          <p className="text-slate-500">People who have lived your experience — and built full, remarkable lives.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {SPEAKERS.map(s => (
            <div key={s.id} className="bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-lg transition-all">
              {/* Header */}
              <div className="bg-gradient-to-br from-brand-700 to-brand-900 px-6 pt-6 pb-10">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-white font-bold text-lg shrink-0">
                    {s.avatar}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-lg">{s.name}</h3>
                    <p className="text-white/70 text-sm">{s.disability}</p>
                    <div className="flex items-center gap-1 mt-1 text-white/60 text-xs">
                      <MapPin size={11} /> {s.location}
                    </div>
                  </div>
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

                {/* Sessions + connect */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Star size={14} className="text-amber-400 fill-amber-400" />
                    <span className="text-sm text-slate-600">{s.sessions} sessions held</span>
                  </div>
                  {connected.includes(s.id) ? (
                    <span className="text-xs font-semibold text-sage-600 bg-sage-50 px-4 py-2 rounded-xl">✓ Request sent</span>
                  ) : (
                    <button onClick={() => setConnected(c => [...c, s.id])}
                      className="flex items-center gap-2 text-sm font-semibold bg-brand-600 text-white px-4 py-2 rounded-xl hover:bg-brand-700 transition-all">
                      <MessageCircle size={14} /> {t('connect')}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
