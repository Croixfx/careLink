import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { Heart, User, Stethoscope, Mic, Eye, EyeOff } from 'lucide-react'
import { DISABILITY_TYPES, DISTRICTS } from '../data/mockData'

const roles = [
  { value: 'youth', icon: User, color: 'brand', desc: 'Aged 15–30 living with a disability' },
  { value: 'caregiver', icon: Stethoscope, color: 'sage', desc: 'Nurse, physiotherapist, or care assistant' },
  { value: 'speaker', icon: Mic, color: 'amber', desc: 'Share your lived experience story' },
]

export default function Register() {
  const { register } = useAuth()
  const { t } = useLang()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'youth', disability: '', location: '' })
  const [error, setError] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.password || !form.location) return setError('Please fill all required fields.')
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    setLoading(true)
    setTimeout(() => {
      const res = register(form)
      if (res.error) { setError(res.error); setLoading(false) }
      else navigate('/dashboard')
    }, 600)
  }

  return (
    <div className="page-enter min-h-screen bg-gradient-to-br from-brand-50 to-white flex items-center justify-center px-4 py-24">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Heart size={24} className="text-white fill-white" />
          </div>
          <h1 className="font-display text-3xl text-slate-900 mb-2">{t('create_account')}</h1>
          <p className="text-slate-500">Join Care Link and get the support you deserve</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
          {/* Role selector */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-3">{t('role')}</label>
            <div className="grid grid-cols-3 gap-3">
              {roles.map(r => {
                const Icon = r.icon
                const active = form.role === r.value
                return (
                  <button key={r.value} type="button" onClick={() => set('role', r.value)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all text-center ${
                      active ? `border-${r.color}-500 bg-${r.color}-50` : 'border-slate-200 hover:border-slate-300'
                    }`}>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${active ? `bg-${r.color}-600` : 'bg-slate-100'}`}>
                      <Icon size={16} className={active ? 'text-white' : 'text-slate-500'} />
                    </div>
                    <span className={`text-xs font-semibold ${active ? `text-${r.color}-700` : 'text-slate-600'}`}>
                      {t(r.value)}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <form onSubmit={submit} autoComplete="off" className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t('name')} *</label>
              <input value={form.name} onChange={e => set('name', e.target.value)} autoComplete="off"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all text-slate-900 text-sm"
                placeholder="e.g. Uwimana Marie" />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t('email')} *</label>
              <input type="email" value={form.email} onChange={e => set('email', e.target.value)} autoComplete="off"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all text-slate-900 text-sm"
                placeholder="you@example.com" />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t('password')} *</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={form.password} onChange={e => set('password', e.target.value)} autoComplete="new-password"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all text-slate-900 text-sm pr-11"
                  placeholder="Min. 6 characters" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Disability type — only for youth */}
            {form.role === 'youth' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">{t('disability_type')}</label>
                <select value={form.disability} onChange={e => set('disability', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all text-slate-900 text-sm bg-white">
                  <option value="">Select disability type</option>
                  {DISABILITY_TYPES.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            )}

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t('location')} *</label>
              <select value={form.location} onChange={e => set('location', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all text-slate-900 text-sm bg-white">
                <option value="">Select your district</option>
                {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">{error}</div>}

            <button type="submit" disabled={loading}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3.5 rounded-xl transition-all disabled:opacity-60 flex items-center justify-center gap-2 mt-2">
              {loading ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />{t('loading')}</> : t('create_account')}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-5">
            {t('already_account')}{' '}
            <Link to="/login" className="text-brand-600 font-semibold hover:underline">{t('sign_in')}</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
