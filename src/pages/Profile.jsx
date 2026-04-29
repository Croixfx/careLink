import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { DISABILITY_TYPES, DISTRICTS } from '../data/mockData'
import { Edit2, Save, User } from 'lucide-react'

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const { t } = useLang()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: user?.name || '', location: user?.location || '', disability: user?.disability || '', bio: user?.bio || '' })
  const [saved, setSaved] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const save = () => {
    updateProfile(form)
    setEditing(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const roleColors = { youth: 'bg-brand-100 text-brand-700', caregiver: 'bg-sage-100 text-sage-700', speaker: 'bg-amber-100 text-amber-700' }
  const roleLabel = { youth: 'Youth Member', caregiver: 'Caregiver', speaker: 'Lived Experience Speaker' }
  const checkins = JSON.parse(localStorage.getItem(`cl_checkins_${user?.id}`) || '[]')

  return (
    <div className="page-enter min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        <h1 className="font-display text-4xl text-slate-900 mb-8">{t('profile_title')}</h1>

        {saved && (
          <div className="bg-sage-50 border border-sage-200 text-sage-700 px-4 py-3 rounded-xl text-sm mb-6">
            ✓ Profile updated successfully
          </div>
        )}

        <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden mb-6">
          {/* Cover */}
          <div className="bg-gradient-to-br from-brand-700 to-brand-900 h-24" />
          <div className="px-8 pb-8">
            <div className="flex items-end justify-between -mt-10 mb-6">
              <div className="w-20 h-20 bg-white rounded-2xl border-4 border-white shadow-md flex items-center justify-center text-brand-700 font-bold text-2xl">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <button onClick={() => editing ? save() : setEditing(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all">
                {editing ? <><Save size={15} /> {t('save')}</> : <><Edit2 size={15} /> {t('edit')}</>}
              </button>
            </div>

            {editing ? (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-slate-500 block mb-1">{t('name')}</label>
                  <input value={form.name} onChange={e => set('name', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 outline-none text-sm transition-all" />
                </div>
                {user?.role === 'youth' && (
                  <div>
                    <label className="text-xs font-medium text-slate-500 block mb-1">{t('disability_type')}</label>
                    <select value={form.disability} onChange={e => set('disability', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 outline-none text-sm bg-white transition-all">
                      <option value="">Select type</option>
                      {DISABILITY_TYPES.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                )}
                <div>
                  <label className="text-xs font-medium text-slate-500 block mb-1">{t('location')}</label>
                  <select value={form.location} onChange={e => set('location', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 outline-none text-sm bg-white transition-all">
                    <option value="">Select district</option>
                    {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 block mb-1">Bio (optional)</label>
                  <textarea value={form.bio} onChange={e => set('bio', e.target.value)} rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 outline-none text-sm resize-none transition-all"
                    placeholder="Tell us a little about yourself..." />
                </div>
              </div>
            ) : (
              <div>
                <h2 className="font-semibold text-slate-900 text-xl mb-1">{user?.name}</h2>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${roleColors[user?.role]}`}>{roleLabel[user?.role]}</span>
                  {user?.location && <span className="text-xs text-slate-500">📍 {user.location}</span>}
                </div>
                {user?.disability && <p className="text-sm text-slate-600 mb-2">Living with: <span className="font-medium">{user.disability}</span></p>}
                {user?.bio && <p className="text-sm text-slate-500 leading-relaxed">{user.bio}</p>}
                <p className="text-xs text-slate-400 mt-3">{t('member_since')} {new Date(user?.createdAt).toLocaleDateString('en-RW', { month: 'long', year: 'numeric' })}</p>
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-slate-100 p-5 text-center">
            <div className="font-display text-3xl text-brand-600 mb-1">{checkins.length}</div>
            <div className="text-xs text-slate-500">Check-ins logged</div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-5 text-center">
            <div className="font-display text-3xl text-brand-600 mb-1">
              {checkins.length ? checkins[checkins.length - 1].moodLabel : '–'}
            </div>
            <div className="text-xs text-slate-500">Last mood</div>
          </div>
        </div>
      </div>
    </div>
  )
}
