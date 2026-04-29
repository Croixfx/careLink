import React, { useState } from 'react'
import { useLang } from '../context/LangContext'
import { EVENTS, PEER_CIRCLES } from '../data/mockData'
import { Calendar, MapPin, Users, Wifi, WifiOff } from 'lucide-react'

const tagColors = {
  Career: 'bg-blue-50 text-blue-700',
  'Mental Health': 'bg-purple-50 text-purple-700',
  Sports: 'bg-green-50 text-green-700',
  Health: 'bg-rose-50 text-rose-700',
  Business: 'bg-amber-50 text-amber-700',
}

export default function Community() {
  const { t } = useLang()
  const [tab, setTab] = useState('events')
  const [registered, setRegistered] = useState([])
  const [joined, setJoined] = useState([])

  return (
    <div className="page-enter min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-10">
          <h1 className="font-display text-4xl text-slate-900 mb-3">{t('community_title')}</h1>
          <p className="text-slate-500">Events, peer circles, and community — designed for full participation.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-white rounded-2xl border border-slate-100 p-1 w-fit mx-auto">
          {['events', 'circles'].map(tab_ => (
            <button key={tab_} onClick={() => setTab(tab_)}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                tab === tab_ ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}>
              {tab_ === 'events' ? t('upcoming_events') : t('peer_circles')}
            </button>
          ))}
        </div>

        {/* Events */}
        {tab === 'events' && (
          <div className="space-y-4">
            {EVENTS.map(ev => (
              <div key={ev.id} className="bg-white rounded-3xl border border-slate-100 p-6 hover:shadow-md transition-all">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${tagColors[ev.tag] || 'bg-slate-100 text-slate-600'}`}>{ev.tag}</span>
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1 ${ev.type === 'Online' ? 'bg-brand-50 text-brand-600' : 'bg-sage-50 text-sage-700'}`}>
                        {ev.type === 'Online' ? <Wifi size={10} /> : <WifiOff size={10} />}
                        {ev.type}
                      </span>
                    </div>
                    <h3 className="font-semibold text-slate-900 text-lg mb-1">{ev.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-3">{ev.description}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(ev.date).toLocaleDateString('en-RW', { weekday:'short', month:'short', day:'numeric' })} · {ev.time}</span>
                      <span className="flex items-center gap-1"><MapPin size={12} /> {ev.location}</span>
                      <span className="flex items-center gap-1"><Users size={12} /> {ev.registered}/{ev.spots} registered</span>
                    </div>
                  </div>
                </div>

                {/* Spots bar */}
                <div className="mb-4">
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-400 rounded-full transition-all" style={{ width: `${(ev.registered/ev.spots)*100}%` }} />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">By {ev.organiser}</span>
                  {registered.includes(ev.id) ? (
                    <span className="text-xs font-semibold text-sage-600 bg-sage-50 px-4 py-2 rounded-xl">✓ Registered</span>
                  ) : (
                    <button onClick={() => setRegistered(r => [...r, ev.id])} disabled={ev.registered >= ev.spots}
                      className="text-sm font-semibold bg-brand-600 text-white px-5 py-2 rounded-xl hover:bg-brand-700 transition-all disabled:opacity-40">
                      {t('register_event')}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Peer Circles */}
        {tab === 'circles' && (
          <div className="grid sm:grid-cols-2 gap-4">
            {PEER_CIRCLES.map(c => (
              <div key={c.id} className="bg-white rounded-3xl border border-slate-100 p-6 hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-slate-900">{c.name}</h3>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${c.online ? 'bg-brand-50 text-brand-600' : 'bg-sage-50 text-sage-700'}`}>
                    {c.online ? 'Online' : 'In-person'}
                  </span>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{c.description}</p>
                <div className="space-y-1 mb-4 text-xs text-slate-500">
                  <div className="flex items-center gap-2"><Users size={12} /> {c.members}/{c.max} members</div>
                  <div className="flex items-center gap-2"><Calendar size={12} /> {c.nextMeeting}</div>
                </div>
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 text-xs font-bold">
                    {c.facilitator.charAt(0)}
                  </div>
                  <span className="text-xs text-slate-600">Facilitated by <span className="font-medium">{c.facilitator}</span></span>
                </div>

                {/* Members bar */}
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${(c.members/c.max)*100}%` }} />
                </div>

                {joined.includes(c.id) ? (
                  <span className="block text-center text-xs font-semibold text-sage-600 bg-sage-50 px-4 py-2 rounded-xl">✓ Joined</span>
                ) : (
                  <button onClick={() => setJoined(j => [...j, c.id])} disabled={c.members >= c.max}
                    className="w-full text-sm font-semibold bg-brand-600 text-white py-2.5 rounded-xl hover:bg-brand-700 transition-all disabled:opacity-40">
                    {t('join')} Circle
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
