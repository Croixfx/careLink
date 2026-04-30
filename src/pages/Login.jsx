import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { Heart, Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const { login } = useAuth()
  const { t } = useLang()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!email || !password) return setError('Please enter your email and password.')
    setLoading(true)
    setTimeout(() => {
      const res = login(email, password)
      if (res.error) { setError(res.error); setLoading(false) }
      else navigate('/dashboard')
    }, 600)
  }

  return (
    <div className="page-enter min-h-screen bg-gradient-to-br from-brand-50 to-white flex items-center justify-center px-4 py-24">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Heart size={24} className="text-white fill-white" />
          </div>
          <h1 className="font-display text-3xl text-slate-900 mb-2">{t('welcome_back')}</h1>
          <p className="text-slate-500">Sign in to your Care Link account</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
          <form onSubmit={submit} autoComplete="off" className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t('email')}</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all text-sm text-slate-900"
                placeholder="you@example.com" autoComplete="off" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t('password')}</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all text-sm text-slate-900 pr-11"
                  placeholder="Your password" autoComplete="new-password" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">{error}</div>}

            <button type="submit" disabled={loading}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3.5 rounded-xl transition-all disabled:opacity-60 flex items-center justify-center gap-2 mt-2">
              {loading ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />{t('loading')}</> : t('sign_in')}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-5">
            {t('no_account')}{' '}
            <Link to="/register" className="text-brand-600 font-semibold hover:underline">{t('create_account')}</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
