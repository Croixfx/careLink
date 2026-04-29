# Care Link

AI-powered mental health support platform for Rwandan youth with disabilities.
Built for Imbuto Foundation iAccelerator Phase 7.

---

## Features

- 3 user types: Youth, Caregiver, Lived Experience Speaker
- AI Companion chat (personalised to disability type) — powered by Claude API
- Caregiver & peer matching (3-question → 1 best match)
- Daily mood check-in with trend chart
- Community Hub — events feed + peer circles
- Lived experience speakers directory
- English + Kinyarwanda language toggle
- Full localStorage auth (no backend needed)
- Voice input + stickers in chat
- Protected routes

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp .env.example .env
# Add your Claude API key to .env (optional — demo mode works without it)

# 3. Run locally
npm run dev
# Opens at http://localhost:5173
```

---

## Deploy to Vercel (5 minutes)

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel
# Follow the prompts — framework auto-detected as Vite
```

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import your repo
3. Framework: Vite (auto-detected)
4. Add environment variable: VITE_CLAUDE_API_KEY = your key
5. Deploy → get your link e.g. carelink.vercel.app

---

## Claude API Key

Get your free API key at: https://console.anthropic.com

Without a key, the chat runs in demo mode with realistic sample responses.
Add to .env: VITE_CLAUDE_API_KEY=sk-ant-...

---

## Project Structure

```
src/
  pages/
    Landing.jsx       — Hero, pillars, CTA
    Register.jsx      — Sign up with role selector
    Login.jsx         — Sign in
    Dashboard.jsx     — Role-based home screen
    Chat.jsx          — AI Companion with voice + stickers
    Match.jsx         — 3-step caregiver matching
    CheckIn.jsx       — Daily mood + trend chart
    Community.jsx     — Events + peer circles
    Speakers.jsx      — Lived experience speakers
    Profile.jsx       — Edit profile
  components/
    Navbar.jsx        — Responsive nav with lang toggle
    ProtectedRoute.jsx
  context/
    AuthContext.jsx   — localStorage auth
    LangContext.jsx   — EN/RW translations
  data/
    mockData.js       — Caregivers, events, speakers, circles
```

---

Built with React + Vite + Tailwind CSS + Recharts + Claude API
