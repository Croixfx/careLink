import React, { useState, useRef, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { Link } from 'react-router-dom'
import { MessageCircle, X, Send, Mic, MicOff, Bot, Minimize2, Volume2, Heart } from 'lucide-react'

const API_KEY = import.meta.env.VITE_CLAUDE_API_KEY || ''

const STICKERS = ['😊', '😔', '😰', '💪', '🙏', '❤️', '😢', '✨', '🌱', '🤗']

function buildSystemPrompt(user) {
  const name = user?.name?.split(' ')[0] || null
  const disability = user?.disability || null

  return `You are Care Link's AI Companion — a warm, empathetic mental health first-responder built specifically for Rwandan youth aged 15–30 living with disabilities.

${name ? `You are speaking with ${name}${disability ? `, who lives with ${disability}` : ''}.` : 'You are speaking with a visitor who has not registered yet.'}

Your personality:
- Warm, gentle, and genuinely caring — never clinical or robotic
- You speak simply and clearly — not all users have high literacy
- You respect Rwandan culture — family, faith, and community matter deeply here
- You are available 24/7 and never judge

Your role:
- Listen first. Always acknowledge what the person shared before offering advice.
- Offer practical coping strategies appropriate to their situation
- If you detect crisis language (suicidal ideation, self-harm, severe distress), respond with compassion and provide: Toll-free mental health line 114, RBC Mental Health Unit +250 788 303 502
- Keep responses short and conversational — 2 to 4 sentences maximum
- Ask one gentle follow-up question to keep the conversation going
- If the user writes in Kinyarwanda, respond in Kinyarwanda

${!user ? `After 2-3 exchanges, gently mention that registering on Care Link gives them access to caregiver matching, peer circles, and lived experience speakers — but never push or repeat this more than once.` : ''}

You are not a replacement for professional help — you are the bridge to it. The name Care Link means exactly that: you are the link between this person and the care they deserve.` 
}

async function callClaude(messages, systemPrompt) {
  if (!API_KEY) {
    await new Promise(r => setTimeout(r, 1000))
    const demos = [
      "I hear you, and I'm really glad you reached out. What you're feeling makes complete sense. Can you tell me a little more about what's been going on today?",
      "That sounds really difficult, and you don't have to carry it alone. Many young people in Rwanda face exactly what you're describing. What tends to help you most when things feel overwhelming?",
      "Thank you for trusting me with that. You're being incredibly brave. Let's take this one step at a time — what feels most pressing for you right now?",
      "I'm here with you. That feeling of isolation can be one of the hardest things to carry. Have you been able to talk to anyone you trust recently?",
      "You matter, and what you're going through matters. Care Link is here to connect you with the right support — would you like me to help you find a caregiver or peer supporter who understands your experience?",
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
      max_tokens: 300,
      system: systemPrompt,
      messages: messages.map(m => ({ role: m.role, content: m.content }))
    })
  })
  const data = await res.json()
  return data.content?.[0]?.text || "I'm here with you. Could you tell me more about what you're going through?"
}

const FLOAT_CHAT_KEY = 'cl_float_chat_messages'

function loadFloatMessages(fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem(FLOAT_CHAT_KEY))
    if (saved?.length) return saved.map(m => ({ ...m, time: new Date(m.time) }))
  } catch {}
  return fallback
}

export default function FloatingChat() {
  const { user } = useAuth()
  const { t } = useLang()
  const defaultMsg = [{
    role: 'assistant',
    content: user
      ? `Muraho ${user.name?.split(' ')[0]}! I'm here with you. Tell me what's going on today — there's no wrong answer. 💙`
      : "Muraho! I'm Care Link's AI Companion. I'm here to listen, support, and help you find the care you deserve. What's on your mind today?",
    time: new Date()
  }]
  const [open, setOpen] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [messages, setMessages] = useState(() => loadFloatMessages(defaultMsg))
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [listening, setListening] = useState(false)
  const [showStickers, setShowStickers] = useState(false)
  const [unread, setUnread] = useState(0)
  const bottomRef = useRef(null)
  const recognitionRef = useRef(null)
  const systemPrompt = buildSystemPrompt(user)

  useEffect(() => {
    localStorage.setItem(FLOAT_CHAT_KEY, JSON.stringify(messages))
  }, [messages])

  useEffect(() => {
    if (open) {
      setUnread(0)
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [open, messages])

  // Pulse the button after 8 seconds if not opened
  const [pulse, setPulse] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => { if (!open) setPulse(true) }, 8000)
    return () => clearTimeout(t)
  }, [])

  const send = async (text) => {
    if (!text.trim() || loading) return
    const userMsg = { role: 'user', content: text.trim(), time: new Date() }
    const history = [...messages, userMsg]
    setMessages(history)
    setInput('')
    setShowStickers(false)
    setLoading(true)
    try {
      const reply = await callClaude(
        history.filter(m => m.role !== 'system'),
        systemPrompt
      )
      const assistantMsg = { role: 'assistant', content: reply, time: new Date() }
      setMessages(h => [...h, assistantMsg])
      if (!open) setUnread(u => u + 1)
    } catch {
      setMessages(h => [...h, {
        role: 'assistant',
        content: "I'm here with you. There was a small connection issue — please try again.",
        time: new Date()
      }])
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
    rec.lang = 'en'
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

  const fmt = (d) => new Date(d).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  // Show register nudge after 3 user messages if not logged in
  const userMessageCount = messages.filter(m => m.role === 'user').length
  const showRegisterNudge = !user && userMessageCount >= 3

  return (
    <>
      {/* Floating button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

        {/* Tooltip bubble — shown before first open */}
        {!open && pulse && unread === 0 && (
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 px-4 py-3 max-w-[200px] animate-bounce-slow">
            <p className="text-xs text-slate-700 font-medium">Need someone to talk to? I'm here 💙</p>
            <div className="absolute bottom-[-6px] right-6 w-3 h-3 bg-white border-r border-b border-slate-100 rotate-45" />
          </div>
        )}

        <button
          onClick={() => { setOpen(o => !o); setPulse(false); setUnread(0) }}
          className={`w-14 h-14 rounded-full bg-brand-600 hover:bg-brand-700 text-white shadow-lg shadow-brand-600/30 flex items-center justify-center transition-all hover:scale-110 ${pulse && !open ? 'animate-pulse' : ''}`}>
          {open ? <X size={22} /> : <MessageCircle size={22} className="fill-white" />}
          {unread > 0 && !open && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs font-bold flex items-center justify-center">
              {unread}
            </span>
          )}
        </button>
      </div>

      {/* Chat window */}
      {open && (
        <div className={`fixed bottom-24 right-6 z-50 w-[360px] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden transition-all ${minimized ? 'h-16' : 'h-[520px]'}`}>

          {/* Header */}
          <div className="bg-brand-700 px-4 py-3 flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <Heart size={16} className="text-white fill-white" />
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">Care Link AI</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                <p className="text-white/70 text-xs">Here with you · 24/7</p>
              </div>
            </div>
            <button onClick={() => setMinimized(m => !m)} className="text-white/60 hover:text-white transition-colors p-1">
              <Minimize2 size={15} />
            </button>
            <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors p-1">
              <X size={15} />
            </button>
          </div>

          {!minimized && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} gap-2`}>
                    {m.role === 'assistant' && (
                      <div className="w-7 h-7 bg-brand-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <Bot size={13} className="text-white" />
                      </div>
                    )}
                    <div className={`max-w-[80%] flex flex-col gap-1 ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                      <div className={`rounded-2xl px-3 py-2.5 text-sm leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-brand-600 text-white rounded-tr-sm'
                          : 'bg-white text-slate-800 rounded-tl-sm border border-slate-100 shadow-sm'
                      }`}>
                        {m.content}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-slate-400">{fmt(m.time)}</span>
                        {m.role === 'assistant' && (
                          <button onClick={() => speak(m.content)} className="text-slate-300 hover:text-brand-500 transition-colors">
                            <Volume2 size={11} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex justify-start gap-2">
                    <div className="w-7 h-7 bg-brand-600 rounded-full flex items-center justify-center shrink-0">
                      <Bot size={13} className="text-white" />
                    </div>
                    <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-sm px-3 py-2.5 shadow-sm">
                      <div className="flex gap-1 items-center h-4">
                        {[0, 1, 2].map(i => (
                          <span key={i} className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce"
                            style={{ animationDelay: `${i * 0.15}s` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Register nudge */}
                {showRegisterNudge && (
                  <div className="bg-brand-50 border border-brand-100 rounded-2xl p-3 text-center">
                    <p className="text-xs text-slate-600 mb-2">Join Care Link to access caregiver matching, peer circles, and community events.</p>
                    <Link to="/register" onClick={() => setOpen(false)}
                      className="inline-block bg-brand-600 text-white text-xs font-semibold px-4 py-2 rounded-xl hover:bg-brand-700 transition-all">
                      Create Free Account →
                    </Link>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>

              {/* Sticker picker */}
              {showStickers && (
                <div className="px-3 pb-2 bg-white border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {STICKERS.map(s => (
                      <button key={s} onClick={() => send(s)}
                        className="text-xl hover:scale-125 transition-transform">{s}</button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="bg-white border-t border-slate-100 px-3 py-3 flex items-end gap-2 shrink-0">
                <button onClick={() => setShowStickers(!showStickers)}
                  className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-base shrink-0 mb-0.5 transition-colors">
                  😊
                </button>
                <textarea
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }}
                  placeholder="Tell me what's on your mind..."
                  rows={1}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none resize-none text-sm text-slate-900 transition-all"
                  style={{ minHeight: '36px', maxHeight: '90px' }}
                />
                <button onClick={toggleVoice}
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mb-0.5 transition-all ${
                    listening ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}>
                  {listening ? (
                    <div className="relative flex items-center justify-center">
                      <span className="absolute w-7 h-7 bg-red-400 rounded-full voice-ring" />
                      <MicOff size={14} />
                    </div>
                  ) : <Mic size={14} />}
                </button>
                <button onClick={() => send(input)} disabled={!input.trim() || loading}
                  className="w-8 h-8 rounded-xl bg-brand-600 hover:bg-brand-700 text-white flex items-center justify-center shrink-0 mb-0.5 disabled:opacity-40 transition-all">
                  <Send size={14} />
                </button>
              </div>

              {/* Footer */}
              <div className="bg-white px-4 pb-3 text-center shrink-0">
                <p className="text-xs text-slate-400">Care Link AI · Not a substitute for professional help</p>
                {!user && (
                  <Link to="/register" onClick={() => setOpen(false)}
                    className="text-xs text-brand-500 font-medium hover:underline">
                    Create free account →
                  </Link>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}
