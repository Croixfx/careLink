import React from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { Bot, Users, Activity, Heart, ArrowRight, Star, CheckCircle } from 'lucide-react'

const pillars = [
  { icon: Bot, color: 'bg-brand-600', light: 'bg-brand-50', text: 'text-brand-700', key: 'pillar1' },
  { icon: Users, color: 'bg-sage-600', light: 'bg-sage-50', text: 'text-sage-700', key: 'pillar2' },
  { icon: Activity, color: 'bg-amber-500', light: 'bg-amber-50', text: 'text-amber-700', key: 'pillar3' },
  { icon: Heart, color: 'bg-pink-500', light: 'bg-pink-50', text: 'text-pink-700', key: 'pillar4' },
]

const stats = [
  { value: '450K+', label: 'Rwandans with disabilities' },
  { value: '15–30', label: 'Age group we serve' },
  { value: '24/7', label: 'AI support available' },
  { value: '4', label: 'Pillars of support' },
]

export default function Landing() {
  const { t } = useLang()
  const { user } = useAuth()

  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-20 w-80 h-80 bg-sage-500/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/3 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-sage-400 rounded-full animate-pulse" />
              <span className="text-white/80 text-sm font-medium">Imbuto Foundation iAccelerator — Phase 7</span>
            </div>
            <h1 className="font-display text-5xl lg:text-7xl text-white leading-tight mb-6">
              {t('hero_title')}
            </h1>
            <p className="text-white/70 text-lg lg:text-xl leading-relaxed mb-10 max-w-lg">
              {t('hero_sub')}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to={user ? '/dashboard' : '/register'}
                className="inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-7 py-3.5 rounded-2xl hover:bg-brand-50 transition-all shadow-lg shadow-black/20 group">
                {t('get_started')}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#pillars"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-medium px-7 py-3.5 rounded-2xl hover:bg-white/20 transition-all">
                {t('learn_more')}
              </a>
            </div>
          </div>

          {/* Stats card */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-6 text-center hover:bg-white/15 transition-all">
                <div className="font-display text-4xl text-white mb-1">{s.value}</div>
                <div className="text-white/60 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section id="pillars" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl text-slate-900 mb-4">Four pillars of support</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">Everything a young person with a disability needs — in one place, designed for them.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, i) => {
              const Icon = p.icon
              return (
                <div key={i} className={`${p.light} rounded-3xl p-8 border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all group`}>
                  <div className={`${p.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className={`font-display text-xl ${p.text} mb-3`}>{t(`${p.key}_title`)}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{t(`${p.key}_desc`)}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Care Link */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display text-4xl lg:text-5xl text-slate-900 mb-6">Built for those who are too often left behind</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Young Rwandans with disabilities face three walls every day — isolation, inaccessible services, and no community that sees them as full participants in life. Care Link breaks through all three.
            </p>
            <div className="space-y-4">
              {[
                'AI companion available 24 hours — no waiting, no judgment',
                'Voice input and expressive stickers for every ability level',
                'Events and community designed for full participation',
                'Completely free to use for all youth with disabilities',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-sage-500 mt-0.5 shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-brand-900 rounded-3xl p-10 text-center">
            <div className="font-display text-6xl text-white mb-4">"</div>
            <p className="text-white/80 text-xl leading-relaxed font-display italic mb-6">
              Care Link is not a coping tool. It is a belonging platform.
            </p>
            <div className="flex items-center justify-center gap-1">
              {[1,2,3,4,5].map(s => <Star key={s} size={16} className="text-amber-400 fill-amber-400" />)}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-600">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl lg:text-5xl text-white mb-6">Ready to join Care Link?</h2>
          <p className="text-white/70 text-lg mb-10">Whether you are a young person, a caregiver, or a lived experience speaker — there is a place for you here.</p>
          <Link to="/register"
            className="inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-8 py-4 rounded-2xl hover:bg-brand-50 transition-all shadow-lg text-lg group">
            {t('get_started')} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
              <Heart size={14} className="text-white fill-white" />
            </div>
            <span className="font-display text-white text-lg">Care Link</span>
          </div>
          <p className="text-sm text-center">Built for Imbuto Foundation iAccelerator Phase 7 — Rwanda, 2026</p>
          <p className="text-sm">© 2026 Care Link</p>
        </div>
      </footer>
    </div>
  )
}
