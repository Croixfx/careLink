import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { EVENTS, PEER_CIRCLES } from '../data/mockData'
import { Calendar, MapPin, Users, Wifi, WifiOff, CheckCircle, UserCircle } from 'lucide-react'

const tagColors = {
  Career: 'bg-blue-50 text-blue-700',
  'Mental Health': 'bg-purple-50 text-purple-700',
  Sports: 'bg-green-50 text-green-700',
  Health: 'bg-rose-50 text-rose-700',
  Business: 'bg-amber-50 text-amber-700',
}

const ALL_TAGS = ['All', 'Career', 'Mental Health', 'Sports', 'Health', 'Business']

const circleAvatars = [
  ['bg-brand-100 text-brand-700', 'bg-sage-100 text-sage-700', 'bg-amber-100 text-amber-700'],
  ['bg-pink-100 text-pink-700', 'bg-blue-100 text-blue-700', 'bg-purple-100 text-purple-700'],
  ['bg-green-100 text-green-700', 'bg-rose-100 text-rose-700', 'bg-cyan-100 text-cyan-700'],
  ['bg-amber-100 text-amber-700', 'bg-brand-100 text-brand-700', 'bg-sage-100 text-sage-700'],
]
const circleInitials = [['AM', 'JK', 'UW'], ['DN', 'PE', 'SM'], ['MG', 'RN', 'CK'], ['HB', 'IN', 'FA']]

function storageKey(prefix, userId) {
  return `${prefix}_${userId || 'guest'}`
}

function loadList(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (Array.isArray(saved)) return saved
  } catch {}
  return []
}

export default function Community() {
  const { user } = useAuth()
  const { t } = useLang()
  const uid = user?.id
  const [tab, setTab] = useState('events')
  const [tagFilter, setTagFilter] = useState('All')
  const [registered, setRegistered] = useState(() => loadList(storageKey('cl_events', uid)))
  const [joined, setJoined] = useState(() => loadList(storageKey('cl_circles', uid)))

  useEffect(() => {
    localStorage.setItem(storageKey('cl_events', uid), JSON.stringify(registered))
  }, [registered, uid])

  useEffect(() => {
    localStorage.setItem(storageKey('cl_circles', uid), JSON.stringify(joined))
  }, [joined, uid])

  const registerEvent = (id) => setRegistered(r => [...r, id])
  const joinCircle = (id) => setJoined(j => [...j, id])

  const filteredEvents = tagFilter === 'All' ? EVENTS : EVENTS.filter(e => e.tag === tagFilter)

  const myEvents = EVENTS.filter(e => registered.includes(e.id))
  const myCircles = PEER_CIRCLES.filter(c => joined.includes(c.id))

  return (
    <div className="page-enter min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-10">
          <h1 className="font-display text-4xl text-slate-900 mb-3">{t('community_title')}</h1>
          <p className="text-slate-500">Events, peer circles, and community — designed for full participation.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-white rounded-2xl border border-slate-100 p-1 w-fit mx-auto">
          {['events', 'circles', 'activity'].map(tab_ => (
            <button key={tab_} onClick={() => setTab(tab_)}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                tab === tab_ ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}>
              {tab_ === 'events' ? t('upcoming_events') : tab_ === 'circles' ? t('peer_circles') : 'My Activity'}
            </button>
          ))}
        </div>

        {/* Events */}
        {tab === 'events' && (
          <div>
            {/* Filter bar */}
            <div className="flex flex-wrap gap-2 mb-6">
              {ALL_TAGS.map(tag => (
                <button key={tag} onClick={() => setTagFilter(tag)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    tagFilter === tag ? 'bg-brand-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}>
                  {tag}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredEvents.map(ev => {
                const isRegistered = registered.includes(ev.id)
                const regCount = ev.registered + (isRegistered ? 1 : 0)
                const spotsLeft = ev.spots - regCount

                return (
                  <div key={ev.id} className="bg-white rounded-3xl border border-slate-100 p-6 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${tagColors[ev.tag] || 'bg-slate-100 text-slate-600'}`}>{ev.tag}</span>
                          <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1 ${ev.type === 'Online' ? 'bg-brand-50 text-brand-600' : 'bg-sage-50 text-sage-700'}`}>
                            {ev.type === 'Online' ? <Wifi size={10} /> : <WifiOff size={10} />}
                            {ev.type}
                          </span>
                          {spotsLeft > 0 && spotsLeft < 10 && (
                            <span className="text-xs font-semibold text-red-600 bg-red-50 px-2.5 py-1 rounded-full">{spotsLeft} spots left</span>
                          )}
                        </div>
                        <h3 className="font-semibold text-slate-900 text-lg mb-1">{ev.title}</h3>
                        <p className="text-slate-500 text-sm leading-relaxed mb-3">{ev.description}</p>
                        <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                          <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(ev.date).toLocaleDateString('en-RW', { weekday:'short', month:'short', day:'numeric' })} · {ev.time}</span>
                          <span className="flex items-center gap-1"><MapPin size={12} /> {ev.location}</span>
                          <span className="flex items-center gap-1"><Users size={12} /> {regCount}/{ev.spots} registered</span>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-400 rounded-full transition-all" style={{ width: `${(regCount/ev.spots)*100}%` }} />
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">By {ev.organiser}</span>
                      {isRegistered ? (
                        <span className="text-xs font-semibold text-sage-600 bg-sage-50 px-4 py-2 rounded-xl flex items-center gap-1.5">
                          <CheckCircle size={13} /> Registered
                        </span>
                      ) : (
                        <button onClick={() => registerEvent(ev.id)} disabled={spotsLeft <= 0}
                          className="text-sm font-semibold bg-brand-600 text-white px-5 py-2 rounded-xl hover:bg-brand-700 transition-all disabled:opacity-40">
                          {t('register_event')}
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Peer Circles */}
        {tab === 'circles' && (
          <div className="grid sm:grid-cols-2 gap-4">
            {PEER_CIRCLES.map((c, idx) => {
              const isJoined = joined.includes(c.id)
              const memberCount = c.members + (isJoined ? 1 : 0)
              const avatars = circleAvatars[idx % circleAvatars.length]
              const initials = circleInitials[idx % circleInitials.length]

              return (
                <div key={c.id} className="bg-white rounded-3xl border border-slate-100 p-6 hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-slate-900">{c.name}</h3>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${c.online ? 'bg-brand-50 text-brand-600' : 'bg-sage-50 text-sage-700'}`}>
                      {c.online ? 'Online' : 'In-person'}
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{c.description}</p>

                  {/* Avatar stack */}
                  <div className="flex items-center mb-4">
                    <div className="flex -space-x-2">
                      {avatars.map((color, i) => (
                        <div key={i} className={`w-7 h-7 rounded-full ${color} flex items-center justify-center text-xs font-bold border-2 border-white`}>
                          {initials[i]}
                        </div>
                      ))}
                    </div>
                    <span className="text-xs text-slate-500 ml-2">+{memberCount - 3} more</span>
                  </div>

                  <div className="space-y-1 mb-4 text-xs text-slate-500">
                    <div className="flex items-center gap-2"><Users size={12} /> {memberCount}/{c.max} members</div>
                    <div className="flex items-center gap-2"><Calendar size={12} /> {c.nextMeeting}</div>
                  </div>
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 text-xs font-bold">
                      {c.facilitator.charAt(0)}
                    </div>
                    <span className="text-xs text-slate-600">Facilitated by <span className="font-medium">{c.facilitator}</span></span>
                  </div>

                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4">
                    <div className="h-full bg-amber-400 rounded-full transition-all" style={{ width: `${(memberCount/c.max)*100}%` }} />
                  </div>

                  {isJoined ? (
                    <span className="block text-center text-xs font-semibold text-sage-600 bg-sage-50 px-4 py-2 rounded-xl flex items-center justify-center gap-1.5">
                      <CheckCircle size={13} /> Joined
                    </span>
                  ) : (
                    <button onClick={() => joinCircle(c.id)} disabled={memberCount >= c.max}
                      className="w-full text-sm font-semibold bg-brand-600 text-white py-2.5 rounded-xl hover:bg-brand-700 transition-all disabled:opacity-40">
                      {t('join')} Circle
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* My Activity */}
        {tab === 'activity' && (
          <div className="space-y-8">
            {/* My Events */}
            <div>
              <h2 className="font-semibold text-slate-900 text-lg mb-4 flex items-center gap-2">
                <Calendar size={18} className="text-brand-600" /> My Events
              </h2>
              {myEvents.length === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-100 p-8 text-center">
                  <UserCircle size={36} className="text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm">You haven't registered for any events yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {myEvents.map(ev => (
                    <div key={ev.id} className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 text-sm">{ev.title}</h4>
                        <div className="flex flex-wrap gap-3 mt-1 text-xs text-slate-500">
                          <span className="flex items-center gap-1"><Calendar size={11} /> {new Date(ev.date).toLocaleDateString('en-RW', { weekday:'short', month:'short', day:'numeric' })} · {ev.time}</span>
                          <span className="flex items-center gap-1"><MapPin size={11} /> {ev.location}</span>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-sage-600 bg-sage-50 px-3 py-1.5 rounded-lg flex items-center gap-1 shrink-0">
                        <CheckCircle size={12} /> Registered
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* My Circles */}
            <div>
              <h2 className="font-semibold text-slate-900 text-lg mb-4 flex items-center gap-2">
                <Users size={18} className="text-purple-600" /> My Circles
              </h2>
              {myCircles.length === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-100 p-8 text-center">
                  <UserCircle size={36} className="text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm">You haven't joined any circles yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {myCircles.map(c => (
                    <div key={c.id} className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 text-sm">{c.name}</h4>
                        <div className="flex flex-wrap gap-3 mt-1 text-xs text-slate-500">
                          <span className="flex items-center gap-1"><Calendar size={11} /> {c.nextMeeting}</span>
                          <span>Facilitated by {c.facilitator}</span>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-3 py-1.5 rounded-lg flex items-center gap-1 shrink-0">
                        <CheckCircle size={12} /> Member
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
