import React, { useState, useRef } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { CAREGIVERS } from '../data/mockData'
import { MapPin, Star, Users, Send, Mic, MicOff, Bot, Sparkles, RefreshCw } from 'lucide-react'

const API_KEY = import.meta.env.VITE_CLAUDE_API_KEY || ''

const CAREGIVER_JSON = JSON.stringify(
  CAREGIVERS.map(c => ({
    id: c.id,
    name: c.name,
    specialty: c.specialty,
    disability_focus: c.disability_focus,
    location: c.location,
    rating: c.rating,
    reviews: c.reviews,
    bio: c.bio,
    available: c.available,
  }))
)

function buildSystemPrompt(user) {
  const name = user?.name?.split(' ')[0] || 'this person'
  const disability = user?.disability || null
  const location = user?.location || null

  return `You are Care Link's AI matching assistant. Your job is to read a user's description of their situation and match them with the single best caregiver from the list below.

User profile:
- Name: ${name}
${disability ? `- Disability: ${disability}` : ''}
${location ? `- Location: ${location}` : ''}

Available caregivers (JSON):
${CAREGIVER_JSON}

Instructions:
- Read the user's message carefully. Consider their disability, emotional needs, location preferences, and any other context.
- Pick the ONE best caregiver from the list. Consider specialty match, disability focus, location proximity, availability, and rating.
- Write a warm, personal explanation (3-4 sentences) of WHY this caregiver is the best fit. Address the user by name. Reference specific details from both the user's message and the caregiver's profile.
- Extract the key needs you identified from the user's message.

You MUST respond with ONLY a valid JSON object in this exact format, no markdown, no code fences:
{"matchedCaregiverId": <number>, "explanation": "<string>", "extractedNeeds": ["<string>", "<string>"]}`
}

async function findMatchAI(userMessage, systemPrompt) {
  if (!API_KEY) {
    await new Promise(r => setTimeout(r, 1500))
    const msg = userMessage.toLowerCase()
    let matched = CAREGIVERS[0]
    if (msg.includes('visual') || msg.includes('blind') || msg.includes('sight'))
      matched = CAREGIVERS.find(c => c.disability_focus.includes('visual') && c.available) || CAREGIVERS[4]
    else if (msg.includes('hearing') || msg.includes('deaf'))
      matched = CAREGIVERS.find(c => c.disability_focus.includes('hearing') && c.available) || CAREGIVERS[1]
    else if (msg.includes('mobility') || msg.includes('wheelchair') || msg.includes('physical'))
      matched = CAREGIVERS.find(c => c.disability_focus.includes('mobility') && c.available) || CAREGIVERS[0]
    else if (msg.includes('musanze') || msg.includes('northern'))
      matched = CAREGIVERS[2]
    else if (msg.includes('mental') || msg.includes('emotional') || msg.includes('isolated') || msg.includes('lonely'))
      matched = CAREGIVERS[4]

    return {
      matchedCaregiverId: matched.id,
      explanation: `Based on what you've shared, I believe ${matched.name} is your strongest match. ${matched.bio} Their experience aligns closely with the support you're looking for, and ${matched.available ? "they're currently available to start working with you" : "although they're currently busy, they're worth waiting for"}.`,
      extractedNeeds: ['emotional support', 'disability-specific care', 'accessible services'],
    }
  }

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 400,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMessage }],
    }),
  })
  const data = await res.json()
  const text = data.content?.[0]?.text || ''

  try {
    return JSON.parse(text)
  } catch {
    const idMatch = text.match(/"matchedCaregiverId"\s*:\s*(\d+)/)
    if (idMatch) {
      return {
        matchedCaregiverId: parseInt(idMatch[1]),
        explanation: text.match(/"explanation"\s*:\s*"([^"]+)"/)?.[1] || 'This caregiver is the best match for your needs.',
        extractedNeeds: ['personalised support'],
      }
    }
    return {
      matchedCaregiverId: CAREGIVERS[0].id,
      explanation: 'I found a great caregiver for you based on your needs. They have strong experience supporting youth with disabilities in Rwanda.',
      extractedNeeds: ['general support'],
    }
  }
}

export default function Match() {
  const { user } = useAuth()
  const { t } = useLang()
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [matchData, setMatchData] = useState(null)
  const [listening, setListening] = useState(false)
  const [refining, setRefining] = useState(false)
  const [previousContext, setPreviousContext] = useState('')
  const recognitionRef = useRef(null)
  const inputRef = useRef(null)
  const systemPrompt = buildSystemPrompt(user)

  const handleMatch = async () => {
    const text = input.trim()
    if (!text || loading) return
    setLoading(true)
    setResult(null)
    setMatchData(null)

    try {
      const fullMessage = previousContext
        ? `Previous context: ${previousContext}\n\nAdditional details: ${text}`
        : text
      const data = await findMatchAI(fullMessage, systemPrompt)
      const caregiver = CAREGIVERS.find(c => c.id === data.matchedCaregiverId) || CAREGIVERS[0]
      setMatchData(data)
      setResult(caregiver)
      setPreviousContext(fullMessage)
      setRefining(false)
    } catch {
      setMatchData({
        explanation: 'There was a connection issue. Please try again.',
        extractedNeeds: [],
        matchedCaregiverId: 0,
      })
    }
    setLoading(false)
  }

  const handleRefine = () => {
    setRefining(true)
    setInput(previousContext + '. ')
    setTimeout(() => inputRef.current?.focus(), 100)
  }

  const handleStartOver = () => {
    setResult(null)
    setMatchData(null)
    setInput('')
    setPreviousContext('')
    setRefining(false)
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

  const showInput = !result || refining

  return (
    <div className="page-enter min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Sparkles size={24} className="text-white" />
          </div>
          <h1 className="font-display text-4xl text-slate-900 mb-3">{t('match_title')}</h1>
          <p className="text-slate-500">Describe your situation and I'll find your best caregiver match</p>
        </div>

        {!API_KEY && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-2.5 text-center text-xs text-amber-700 mb-6">
            Demo mode — add VITE_CLAUDE_API_KEY to .env for AI-powered matching
          </div>
        )}

        {/* Input area */}
        {showInput && (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 mb-6">
            {refining && (
              <div className="bg-brand-50 border border-brand-100 rounded-2xl px-4 py-3 mb-4">
                <p className="text-xs text-brand-600 font-medium mb-1">Refining your match</p>
                <p className="text-sm text-slate-600">Add more details about what you're looking for — location, schedule, communication style, anything that matters to you.</p>
              </div>
            )}

            <div className="flex items-center gap-2 mb-3">
              <Bot size={18} className="text-brand-600" />
              <p className="text-sm text-slate-700 font-medium">
                {refining
                  ? 'Tell me more to refine your match'
                  : "Tell me about yourself and what support you need"}
              </p>
            </div>

            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleMatch() } }}
              placeholder={refining
                ? "e.g. I would prefer someone who speaks sign language and is available on weekends"
                : "e.g. I have a visual impairment and feel isolated. I need someone patient in Musanze who can help with emotional support"}
              rows={4}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none resize-none text-sm text-slate-900 transition-all mb-4"
            />

            <div className="flex items-center gap-3">
              <button onClick={toggleVoice}
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                  listening ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}>
                {listening ? (
                  <div className="relative flex items-center justify-center">
                    <span className="absolute w-8 h-8 bg-red-400 rounded-full voice-ring" />
                    <MicOff size={16} />
                  </div>
                ) : <Mic size={16} />}
              </button>

              <button onClick={handleMatch} disabled={!input.trim() || loading}
                className="flex-1 bg-brand-600 text-white font-semibold py-3 rounded-xl hover:bg-brand-700 transition-all disabled:opacity-40 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Finding your match...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    {refining ? 'Refine Match' : 'Find My Match'}
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 text-center">
            <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Sparkles size={28} className="text-brand-600 animate-pulse" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Analysing your needs...</h3>
            <p className="text-sm text-slate-500">Matching you with the best caregiver from our network</p>
          </div>
        )}

        {/* Result */}
        {result && matchData && !loading && (
          <div className="space-y-4">
            {/* AI explanation */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center shrink-0">
                  <Bot size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 mb-1">AI Match Recommendation</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{matchData.explanation}</p>
                </div>
              </div>

              {matchData.extractedNeeds?.length > 0 && (
                <div className="flex flex-wrap gap-2 ml-12">
                  {matchData.extractedNeeds.map((need, i) => (
                    <span key={i} className="bg-brand-50 text-brand-700 text-xs font-medium px-3 py-1 rounded-full">{need}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Caregiver card */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="bg-sage-600 px-6 py-4 flex items-center justify-between">
                <span className="text-white font-semibold text-sm">Your Best Match</span>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${result.available ? 'bg-white/20 text-white' : 'bg-white/10 text-white/70'}`}>
                  {result.available ? '● Available Now' : '○ Currently Busy'}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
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
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-4">{result.bio}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {result.specialty.map(s => (
                    <span key={s} className="bg-brand-50 text-brand-700 text-xs font-medium px-3 py-1 rounded-full capitalize">{s}</span>
                  ))}
                  {result.disability_focus.map(d => (
                    <span key={d} className="bg-sage-50 text-sage-700 text-xs font-medium px-3 py-1 rounded-full capitalize">{d}</span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button onClick={handleRefine}
                    className="flex-1 border border-slate-200 text-slate-600 font-medium py-3 rounded-xl hover:bg-slate-50 transition-all text-sm flex items-center justify-center gap-2">
                    <RefreshCw size={15} /> Refine my match
                  </button>
                  <button className="flex-1 bg-brand-600 text-white font-semibold py-3 rounded-xl hover:bg-brand-700 transition-all text-sm flex items-center justify-center gap-2">
                    <Users size={16} /> Connect with {result.name.split(' ')[0]}
                  </button>
                </div>
              </div>
            </div>

            {/* Start over */}
            <button onClick={handleStartOver}
              className="w-full text-center text-sm text-slate-400 hover:text-slate-600 transition-colors py-2">
              Start a completely new search
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
