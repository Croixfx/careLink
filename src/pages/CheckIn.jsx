import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { CheckCircle } from 'lucide-react'

const MOODS = [
  { value: 5, emoji: '😄', key: 'mood_great', color: '#22c55e' },
  { value: 4, emoji: '😊', key: 'mood_good', color: '#84cc16' },
  { value: 3, emoji: '😐', key: 'mood_okay', color: '#f59e0b' },
  { value: 2, emoji: '😔', key: 'mood_low', color: '#f97316' },
  { value: 1, emoji: '😢', key: 'mood_struggling', color: '#ef4444' },
]

export default function CheckIn() {
  const { user } = useAuth()
  const { t } = useLang()
  const key = `cl_checkins_${user?.id}`

  const [checkins, setCheckins] = useState(() => JSON.parse(localStorage.getItem(key) || '[]'))
  const [selected, setSelected] = useState(null)
  const [note, setNote] = useState('')
  const [saved, setSaved] = useState(false)

  const todayKey = new Date().toDateString()
  const alreadyToday = checkins.some(c => new Date(c.date).toDateString() === todayKey)

  const save = () => {
    if (!selected) return
    const entry = { date: new Date().toISOString(), mood: selected, note, moodLabel: t(MOODS.find(m => m.value === selected).key) }
    const updated = [...checkins, entry]
    setCheckins(updated)
    localStorage.setItem(key, JSON.stringify(updated))
    setSaved(true)
  }

  const chartData = checkins.slice(-14).map(c => ({
    date: new Date(c.date).toLocaleDateString('en-RW', { month: 'short', day: 'numeric' }),
    mood: c.mood,
  }))

  const avg = checkins.length ? (checkins.slice(-7).reduce((s, c) => s + c.mood, 0) / Math.min(7, checkins.slice(-7).length)).toFixed(1) : null
  const trend = checkins.length >= 2
    ? checkins[checkins.length - 1].mood > checkins[checkins.length - 2].mood ? 'improving'
    : checkins[checkins.length - 1].mood < checkins[checkins.length - 2].mood ? 'declining' : 'stable'
    : null

  return (
    <div className="page-enter min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-10">
          <h1 className="font-display text-4xl text-slate-900 mb-3">{t('checkin_title')}</h1>
          <p className="text-slate-500">{t('how_feeling')}</p>
        </div>

        {/* Check-in card */}
        {!saved && !alreadyToday ? (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 mb-8">
            <div className="grid grid-cols-5 gap-3 mb-8">
              {MOODS.map(m => (
                <button key={m.value} onClick={() => setSelected(m.value)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all ${
                    selected === m.value ? 'border-brand-500 bg-brand-50 scale-105' : 'border-slate-200 hover:border-slate-300'
                  }`}>
                  <span className="text-3xl">{m.emoji}</span>
                  <span className={`text-xs font-medium text-center leading-tight ${selected === m.value ? 'text-brand-700' : 'text-slate-600'}`}>
                    {t(m.key)}
                  </span>
                </button>
              ))}
            </div>

            <div className="mb-6">
              <textarea value={note} onChange={e => setNote(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none text-sm text-slate-900 resize-none"
                rows={3} placeholder="Anything else you want to note? (optional)" />
            </div>

            <button onClick={save} disabled={!selected}
              className="w-full bg-brand-600 text-white font-semibold py-3.5 rounded-xl hover:bg-brand-700 transition-all disabled:opacity-40">
              {t('save_checkin')}
            </button>
          </div>
        ) : (
          <div className="bg-sage-50 border border-sage-200 rounded-3xl p-8 mb-8 text-center">
            <CheckCircle size={40} className="text-sage-500 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-900 mb-1">
              {alreadyToday && !saved ? "You've already checked in today" : "Check-in saved!"}
            </h3>
            <p className="text-slate-500 text-sm">Come back tomorrow. We'll be here.</p>
          </div>
        )}

        {/* Stats */}
        {checkins.length > 0 && (
          <>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-2xl p-4 text-center border border-slate-100">
                <div className="font-display text-3xl text-brand-600 mb-1">{checkins.length}</div>
                <div className="text-xs text-slate-500">Total check-ins</div>
              </div>
              <div className="bg-white rounded-2xl p-4 text-center border border-slate-100">
                <div className="font-display text-3xl text-brand-600 mb-1">{avg || '–'}</div>
                <div className="text-xs text-slate-500">7-day average</div>
              </div>
              <div className="bg-white rounded-2xl p-4 text-center border border-slate-100">
                <div className={`font-display text-2xl mb-1 ${trend === 'improving' ? 'text-sage-500' : trend === 'declining' ? 'text-red-400' : 'text-slate-400'}`}>
                  {trend === 'improving' ? '↑' : trend === 'declining' ? '↓' : '→'}
                </div>
                <div className="text-xs text-slate-500 capitalize">{trend || '–'}</div>
              </div>
            </div>

            {/* Chart */}
            {chartData.length >= 2 && (
              <div className="bg-white rounded-3xl border border-slate-100 p-6">
                <h3 className="font-semibold text-slate-900 mb-5">{t('your_journey')}</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <YAxis domain={[1, 5]} ticks={[1,2,3,4,5]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={20} />
                    <Tooltip
                      formatter={(v) => [MOODS.find(m => m.value === v)?.emoji + ' ' + ['','Struggling','Low','Okay','Good','Great'][v], 'Mood']}
                      contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                    />
                    <Line type="monotone" dataKey="mood" stroke="#2952f5" strokeWidth={2.5} dot={{ fill: '#2952f5', r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
