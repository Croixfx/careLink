import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { CAREGIVERS } from '../data/mockData'
import { MapPin, Star, CheckCircle, Users } from 'lucide-react'

const supportTypes = [
  { value: 'emotional', label: 'Emotional & Mental Health' },
  { value: 'physical', label: 'Physical Care & Mobility' },
  { value: 'srh', label: 'Health Information' },
  { value: 'peer', label: 'Peer Companionship' },
]

export default function Match() {
  const { user } = useAuth()
  const { t } = useLang()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    disability: user?.disability || '',
    support: '',
    location: user?.location || '',
  })
  const [result, setResult] = useState(null)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const findMatch = () => {
    const scored = CAREGIVERS.map(c => {
      let score = 0
      if (c.specialty.includes(form.support)) score += 40
      if (c.location === form.location) score += 30
      if (form.disability && c.disability_focus.some(d => form.disability.toLowerCase().includes(d))) score += 20
      if (c.available) score += 10
      return { ...c, score: Math.min(score + Math.floor(Math.random() * 10) + 75, 99) }
    })
    scored.sort((a, b) => b.score - a.score)
    setResult(scored[0])
    setStep(3)
  }

  return (
    <div className="page-enter min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl text-slate-900 mb-3">{t('match_title')}</h1>
          <p className="text-slate-500">{t('match_desc')}</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-3 mb-10">
          {[1, 2, 3].map(s => (
            <React.Fragment key={s}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                step >= s ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-500'
              }`}>{step > s ? <CheckCircle size={16} /> : s}</div>
              {s < 3 && <div className={`h-0.5 w-12 transition-all ${step > s ? 'bg-brand-600' : 'bg-slate-200'}`} />}
            </React.Fragment>
          ))}
        </div>

        {/* Step 1 — Support type */}
        {step === 1 && (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
            <h2 className="font-semibold text-slate-900 text-lg mb-6">{t('support_type')}</h2>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {supportTypes.map(s => (
                <button key={s.value} onClick={() => set('support', s.value)}
                  className={`p-4 rounded-2xl border-2 text-left transition-all ${
                    form.support === s.value ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:border-slate-300'
                  }`}>
                  <span className={`text-sm font-medium ${form.support === s.value ? 'text-brand-700' : 'text-slate-700'}`}>{s.label}</span>
                </button>
              ))}
            </div>
            <button onClick={() => form.support && setStep(2)}
              disabled={!form.support}
              className="w-full bg-brand-600 text-white font-semibold py-3.5 rounded-xl hover:bg-brand-700 transition-all disabled:opacity-40">
              Next →
            </button>
          </div>
        )}

        {/* Step 2 — Confirm details */}
        {step === 2 && (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
            <h2 className="font-semibold text-slate-900 text-lg mb-6">Confirm your details</h2>
            <div className="space-y-4 mb-8">
              <div className="bg-slate-50 rounded-2xl p-4">
                <p className="text-xs text-slate-500 mb-1">Disability type</p>
                <p className="text-slate-900 font-medium">{form.disability || 'Not specified'}</p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4">
                <p className="text-xs text-slate-500 mb-1">Support needed</p>
                <p className="text-slate-900 font-medium capitalize">{supportTypes.find(s => s.value === form.support)?.label}</p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4">
                <p className="text-xs text-slate-500 mb-1">Your location</p>
                <p className="text-slate-900 font-medium">{form.location || 'Not specified'}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="flex-1 border border-slate-200 text-slate-600 font-medium py-3 rounded-xl hover:bg-slate-50 transition-all">← Back</button>
              <button onClick={findMatch} className="flex-2 flex-grow bg-brand-600 text-white font-semibold py-3 rounded-xl hover:bg-brand-700 transition-all">
                {t('find_match')}
              </button>
            </div>
          </div>
        )}

        {/* Step 3 — Result */}
        {step === 3 && result && (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            {/* Match score banner */}
            <div className="bg-sage-600 px-8 py-6 text-center">
              <div className="font-display text-5xl text-white mb-1">{result.score}%</div>
              <div className="text-sage-100 text-sm">{t('confidence')}</div>
            </div>

            <div className="p-8">
              {/* Profile */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-brand-100 rounded-2xl flex items-center justify-center text-brand-700 font-bold text-lg shrink-0">
                  {result.avatar}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 text-lg">{result.name}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-amber-400 fill-amber-400" />
                      <span className="text-sm font-medium text-slate-700">{result.rating}</span>
                      <span className="text-sm text-slate-400">({result.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-500 text-sm">
                      <MapPin size={13} />
                      <span>{result.location}</span>
                    </div>
                  </div>
                </div>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${result.available ? 'bg-sage-50 text-sage-700' : 'bg-slate-100 text-slate-500'}`}>
                  {result.available ? '● Available' : '○ Busy'}
                </span>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">{result.bio}</p>

              <div className="flex flex-wrap gap-2 mb-8">
                {result.specialty.map(s => (
                  <span key={s} className="bg-brand-50 text-brand-700 text-xs font-medium px-3 py-1 rounded-full capitalize">{s}</span>
                ))}
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 border border-slate-200 text-slate-600 font-medium py-3 rounded-xl hover:bg-slate-50 transition-all text-sm">
                  Search again
                </button>
                <button className="flex-1 bg-brand-600 text-white font-semibold py-3 rounded-xl hover:bg-brand-700 transition-all text-sm flex items-center justify-center gap-2">
                  <Users size={16} /> Connect with {result.name.split(' ')[0]}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
