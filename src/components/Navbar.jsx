import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { Menu, X, Heart } from 'lucide-react'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { lang, toggle, t } = useLang()
  const location = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/'); setOpen(false) }

  const links = user ? [
    { to: '/dashboard', label: t('dashboard') },
    { to: '/chat', label: t('chat') },
    { to: '/match', label: t('match') },
    { to: '/community', label: t('community') },
    { to: '/checkin', label: t('checkin') },
    { to: '/speakers', label: t('speakers') },
  ] : []

  const isActive = (path) => location.pathname === path

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center">
              <Heart size={16} className="text-white fill-white" />
            </div>
            <span className="font-display text-xl text-brand-700 group-hover:text-brand-600 transition-colors">Care Link</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <Link key={l.to} to={l.to}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive(l.to)
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:text-brand-600 hover:bg-slate-50'
                }`}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {/* Lang toggle */}
            <button onClick={toggle}
              className="px-3 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-600 hover:border-brand-300 hover:text-brand-600 transition-all">
              {lang === 'en' ? '🇷🇼 RW' : '🇬🇧 EN'}
            </button>

            {user ? (
              <div className="flex items-center gap-3">
                <Link to="/profile" className="flex items-center gap-2 group">
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 text-xs font-bold group-hover:bg-brand-200 transition-colors">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-slate-700">{user.name?.split(' ')[0]}</span>
                </Link>
                <button onClick={handleLogout}
                  className="text-sm text-slate-500 hover:text-red-500 transition-colors px-2 py-1">
                  {t('logout')}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-brand-600 px-3 py-2 transition-colors">{t('login')}</Link>
                <Link to="/register" className="text-sm font-semibold bg-brand-600 text-white px-4 py-2 rounded-xl hover:bg-brand-700 transition-colors">{t('register')}</Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-3 space-y-1">
          {links.map(l => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium ${isActive(l.to) ? 'bg-brand-50 text-brand-700' : 'text-slate-600'}`}>
              {l.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <button onClick={toggle} className="text-xs text-slate-500 border border-slate-200 px-3 py-1 rounded-full">
              {lang === 'en' ? '🇷🇼 Kinyarwanda' : '🇬🇧 English'}
            </button>
            {user
              ? <button onClick={handleLogout} className="text-sm text-red-500">{t('logout')}</button>
              : <Link to="/login" onClick={() => setOpen(false)} className="text-sm text-brand-600 font-semibold">{t('login')}</Link>
            }
          </div>
        </div>
      )}
    </nav>
  )
}
