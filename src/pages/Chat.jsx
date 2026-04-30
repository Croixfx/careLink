import React, { useState, useRef, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { Send, Mic, MicOff, Bot, Volume2 } from 'lucide-react'

const API_KEY = import.meta.env.VITE_CLAUDE_API_KEY || ''

function buildSystemPrompt(user) {
  const disability = user?.disability || 'a disability'
  const name = user?.name?.split(' ')[0] || 'friend'
  return `You are Care Link's AI Companion — a warm, empathetic mental health first-responder for Rwandan youth aged 15–30 living with disabilities. You are speaking with ${name}, who lives with ${disability}.

Your role:
- Listen deeply and respond with genuine empathy and warmth
- Offer practical, evidence-based coping strategies appropriate for someone with ${disability}
- Gently assess emotional severity — if you detect crisis language (suicidal ideation, self-harm, severe distress), respond compassionately and provide Rwanda crisis resources: Toll-free mental health line 114, RBC Mental Health Unit +250 788 303 502
- Keep responses conversational, warm, and concise (3–5 sentences typically)
- Occasionally ask one gentle follow-up question to keep the conversation going
- Respect Rwandan culture — family, community, and faith are important values
- Never be clinical, cold, or dismissive
- If the user writes in Kinyarwanda, respond in Kinyarwanda
- You are not a replacement for professional help — you are the bridge to it

Remember: ${name} deserves to feel heard, seen, and supported. You are with them.`
}

async function callClaude(messages, systemPrompt) {
  if (!API_KEY) {
    await new Promise(r => setTimeout(r, 1200))
    const demos = [
      "I hear you, and I'm really glad you reached out. What you're feeling makes complete sense. Can you tell me a little more about what's been going on today?",
      "That sounds really difficult, and I want you to know you don't have to carry that alone. Many young people living with disabilities in Rwanda face exactly what you're describing. What tends to help you most when things feel overwhelming?",
      "Thank you for trusting me with that. You're being incredibly brave by talking about this. Let's take this one step at a time — what feels most pressing for you right now?",
      "I'm here with you. That feeling of isolation you're describing is one of the hardest parts of living with a disability, and it's completely valid. Have you been able to connect with anyone in your community recently?",
    ]
    return demos[Math.floor(Math.random() * demos.length)]
  }

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 400,
      system: systemPrompt,
      messages: messages.map(m => ({ role: m.role, content: m.content }))
    })
  })
  const data = await res.json()
  return data.content?.[0]?.text || 'I am here with you. Could you tell me more about what you are going through?'
}

const STICKERS = ['😊','😔','😰','💪','🙏','❤️','😢','✨','🌱','🤗']

const CHAT_STORAGE_KEY = 'cl_chat_messages'

function loadMessages(fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem(CHAT_STORAGE_KEY))
    if (saved?.length) return saved.map(m => ({ ...m, time: new Date(m.time) }))
  } catch {}
  return fallback
}

export default function Chat() {
  const { user } = useAuth()
  const { t } = useLang()
  const defaultMsg = [{ role: 'assistant', content: t('chat_greeting'), time: new Date() }]
  const [messages, setMessages] = useState(() => loadMessages(defaultMsg))
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [listening, setListening] = useState(false)
  const [showStickers, setShowStickers] = useState(false)
  const bottomRef = useRef(null)
  const recognitionRef = useRef(null)
  const systemPrompt = buildSystemPrompt(user)

  useEffect(() => {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages))
  }, [messages])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async (text) => {
    if (!text.trim() || loading) return
    const userMsg = { role: 'user', content: text.trim(), time: new Date() }
    const history = [...messages, userMsg]
    setMessages(history)
    setInput('')
    setShowStickers(false)
    setLoading(true)
    try {
      const reply = await callClaude(history.filter(m => m.role !== 'system'), systemPrompt)
      setMessages(h => [...h, { role: 'assistant', content: reply, time: new Date() }])
    } catch {
      setMessages(h => [...h, { role: 'assistant', content: 'I am here with you. There was a small connection issue — please try again.', time: new Date() }])
    }
    setLoading(false)
  }

  const toggleVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Voice input is not supported in this browser. Please try Chrome.')
      return
    }
    if (listening) { recognitionRef.current?.stop(); setListening(false); return }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    const rec = new SR()
    rec.lang = 'en-RW'
    rec.interimResults = false
    rec.onresult = (e) => { setInput(e.results[0][0].transcript); setListening(false) }
    rec.onerror = () => setListening(false)
    rec.onend = () => setListening(false)
    rec.start()
    recognitionRef.current = rec
    setListening(true)
  }

  const speak = (text) => {
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const utt = new SpeechSynthesisUtterance(text)
    utt.lang = 'en'
    window.speechSynthesis.speak(utt)
  }

  const fmt = (d) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="page-enter min-h-screen bg-slate-50 pt-16 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-4 flex items-center gap-4">
        <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center">
          <Bot size={20} className="text-white" />
        </div>
        <div>
          <h2 className="font-semibold text-slate-900">{t('chat_title')}</h2>
          <p className="text-xs text-slate-500">
            {user?.disability ? `Personalised for ${user.disability}` : 'Mental health companion'} · 24/7
          </p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="w-2 h-2 bg-sage-500 rounded-full animate-pulse" />
          <span className="text-xs text-slate-500">Online</span>
        </div>
      </div>

      {!API_KEY && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center text-xs text-amber-700">
          Demo mode — add VITE_CLAUDE_API_KEY to .env for live AI responses
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 max-w-3xl mx-auto w-full space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} gap-3`}>
            {m.role === 'assistant' && (
              <div className="w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center shrink-0 mt-1">
                <Bot size={14} className="text-white" />
              </div>
            )}
            <div className={`max-w-[78%] ${m.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
              <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'bg-brand-600 text-white rounded-tr-sm'
                  : 'bg-white text-slate-800 rounded-tl-sm border border-slate-100 shadow-sm'
              }`}>
                {m.content}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">{fmt(m.time)}</span>
                {m.role === 'assistant' && (
                  <button onClick={() => speak(m.content)} className="text-slate-300 hover:text-brand-500 transition-colors">
                    <Volume2 size={13} />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start gap-3">
            <div className="w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center shrink-0">
              <Bot size={14} className="text-white" />
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
              <div className="flex gap-1 items-center h-5">
                {[0,1,2].map(i => (
                  <span key={i} className="w-2 h-2 bg-brand-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Sticker picker */}
      {showStickers && (
        <div className="max-w-3xl mx-auto w-full px-4 pb-2">
          <div className="bg-white border border-slate-200 rounded-2xl p-3 flex flex-wrap gap-2">
            {STICKERS.map(s => (
              <button key={s} onClick={() => send(s)} className="text-2xl hover:scale-125 transition-transform">{s}</button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="bg-white border-t border-slate-100 px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-end gap-3">
          <button onClick={() => setShowStickers(!showStickers)}
            className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center text-lg shrink-0 mb-0.5">
            😊
          </button>
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }}
              placeholder={t('chat_placeholder')}
              rows={1}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none resize-none text-sm text-slate-900 transition-all"
              style={{ minHeight: '44px', maxHeight: '120px' }}
            />
          </div>
          <button onClick={toggleVoice}
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mb-0.5 transition-all ${
              listening ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}>
            {listening ? (
              <div className="relative flex items-center justify-center">
                <span className="absolute w-8 h-8 bg-red-400 rounded-full voice-ring" />
                <MicOff size={16} />
              </div>
            ) : <Mic size={16} />}
          </button>
          <button onClick={() => send(input)} disabled={!input.trim() || loading}
            className="w-10 h-10 rounded-xl bg-brand-600 hover:bg-brand-700 text-white flex items-center justify-center shrink-0 mb-0.5 disabled:opacity-40 transition-all">
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
