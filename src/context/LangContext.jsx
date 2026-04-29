import React, { createContext, useContext, useState } from 'react'

const translations = {
  en: {
    // Nav
    home: 'Home', login: 'Log In', register: 'Sign Up', dashboard: 'Dashboard',
    chat: 'AI Companion', match: 'Find Support', community: 'Community',
    checkin: 'Check In', speakers: 'Speakers', profile: 'Profile', logout: 'Log Out',
    // Landing
    hero_title: 'Care that finds you',
    hero_sub: 'AI-powered mental health support, caregiver matching, and a community built for Rwandan youth with disabilities.',
    get_started: 'Get Started', learn_more: 'Learn More',
    pillar1_title: 'AI Companion', pillar1_desc: 'Talk to our AI any hour. No forms, no waiting — just a conversation that listens.',
    pillar2_title: 'Smart Matching', pillar2_desc: 'Answer three questions. Get one perfect match — caregiver or peer supporter.',
    pillar3_title: 'Wellbeing Monitor', pillar3_desc: 'Daily check-ins that learn your patterns and notice when you need support.',
    pillar4_title: 'Community Hub', pillar4_desc: 'Events, peer circles, and role models who have lived your experience.',
    // Auth
    name: 'Full Name', email: 'Email Address', password: 'Password',
    role: 'I am a', youth: 'Youth (15–30)', caregiver: 'Caregiver', speaker: 'Lived Experience Speaker',
    disability_type: 'Disability Type', location: 'District',
    already_account: 'Already have an account?', no_account: "Don't have an account?",
    sign_in: 'Sign In', create_account: 'Create Account',
    // Chat
    chat_title: 'AI Companion', chat_placeholder: 'Tell me what is going on today...',
    send: 'Send', voice_input: 'Voice Input', chat_greeting: "Hello! I'm here with you. Tell me what's going on today — there's no wrong answer.",
    // Match
    match_title: 'Find Your Support', match_desc: 'Answer three questions and we will find your best match.',
    support_type: 'What kind of support do you need?', emotional: 'Emotional & Mental Health',
    physical: 'Physical Care & Mobility', srh: 'Health Information', peer: 'Peer Companionship',
    find_match: 'Find My Match', confidence: 'match confidence',
    // Community
    community_title: 'Community Hub', upcoming_events: 'Upcoming Events',
    peer_circles: 'Peer Circles', join: 'Join', register_event: 'Register',
    // Checkin
    checkin_title: 'Daily Check-In', how_feeling: 'How are you feeling today?',
    save_checkin: 'Save Check-In', your_journey: 'Your Wellbeing Journey',
    // Speakers
    speakers_title: 'Lived Experience Speakers', connect: 'Connect',
    // Profile
    profile_title: 'My Profile', edit: 'Edit Profile', save: 'Save Changes',
    member_since: 'Member since',
    // Moods
    mood_great: 'Great', mood_good: 'Good', mood_okay: 'Okay', mood_low: 'Low', mood_struggling: 'Struggling',
    // Misc
    loading: 'Loading...', back: 'Back', welcome_back: 'Welcome back',
  },
  rw: {
    // Nav
    home: 'Ahabanza', login: 'Injira', register: 'Iyandikishe', dashboard: 'Ikibaho',
    chat: 'Mugenzi wa AI', match: 'Shakisha Ubufasha', community: 'Umuryango',
    checkin: 'Kugenzura', speakers: 'Inzobere', profile: 'Umwirondoro', logout: 'Sohoka',
    // Landing
    hero_title: 'Ubufasha bugushakisha',
    hero_sub: 'Ubufasha bwo mu mutwe bushingiye kuri AI, gushakisha abarezi, n\'umuryango wubatswe ku basore b\'u Rwanda bafite ubumuga.',
    get_started: 'Tangira', learn_more: 'Menya Byinshi',
    pillar1_title: 'Mugenzi wa AI', pillar1_desc: 'Ganira na AI igihe icyo aricyo cyose. Nta fomu, nta gutatiza — ikiganiro gusa gikumva.',
    pillar2_title: 'Guhura neza', pillar2_desc: 'Subiza ibibazo bitatu. Ubona umwe mukwiye — umurera cyangwa inshuti.',
    pillar3_title: 'Gukurikirana Ubuzima', pillar3_desc: 'Kugenzura buri munsi bimenya imiterere yawe no kubona iyo ukeneye ubufasha.',
    pillar4_title: 'Aho Gukoranira', pillar4_desc: 'Ibikorwa, itsinda rya bagenzi, n\'inzobere zibayeho nk\'iwe.',
    // Auth
    name: 'Amazina Yuzuye', email: 'Imeyili', password: 'Ijambo banga',
    role: 'Ndi', youth: 'Umusore (15–30)', caregiver: 'Umurera', speaker: 'Inzobere y\'Ubuzima',
    disability_type: 'Ubwoko bw\'Ubumuga', location: 'Akarere',
    already_account: 'Usangira konti?', no_account: 'Nta konti ufite?',
    sign_in: 'Injira', create_account: 'Fungura Konti',
    // Chat
    chat_title: 'Mugenzi wa AI', chat_placeholder: 'Mbarira ikikunanira uyu munsi...',
    send: 'Ohereza', voice_input: 'Ijwi', chat_greeting: 'Muraho! Ndi hano nawe. Mbarira ikikunanira uyu munsi — nta gisubizo kitoroshye.',
    // Match
    match_title: 'Shakisha Ubufasha Bwawe', match_desc: 'Subiza ibibazo bitatu tukaguha umufasha mukwiye.',
    support_type: 'Ni ubufasha bw\'ubwoko bwiki ukeneye?', emotional: 'Ubuzima bwo mu mutwe',
    physical: 'Ubujyanama n\'Ubufasha bwo gutemba', srh: 'Amakuru y\'Ubuzima', peer: 'Inshuti yo kuganira',
    find_match: 'Shaka Umufasha Wanjye', confidence: 'ijyishyize',
    // Community
    community_title: 'Aho Gukoranira', upcoming_events: 'Ibikorwa Bizaza',
    peer_circles: 'Matsinda ya Bagenzi', join: 'Injira', register_event: 'Iyandikishe',
    // Checkin
    checkin_title: 'Kugenzura Buri Munsi', how_feeling: 'Wumva ute uyu munsi?',
    save_checkin: 'Bika Igenzura', your_journey: 'Urugendo Rwawe rw\'Ubuzima',
    // Speakers
    speakers_title: 'Inzobere z\'Ubuzima', connect: 'Huza',
    // Profile
    profile_title: 'Umwirondoro Wanjye', edit: 'Hindura', save: 'Bika Impinduka',
    member_since: 'Umunyamuryango kuva',
    // Moods
    mood_great: 'Neza cyane', mood_good: 'Neza', mood_okay: 'Bisanzwe', mood_low: 'Nabi', mood_struggling: 'Bigoranye',
    // Misc
    loading: 'Gutegereza...', back: 'Subira', welcome_back: 'Murakaza neza',
  }
}

const LangContext = createContext()

export function LangProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem('cl_lang') || 'en')
  const toggle = () => {
    const next = lang === 'en' ? 'rw' : 'en'
    setLang(next)
    localStorage.setItem('cl_lang', next)
  }
  const t = (key) => translations[lang][key] || translations['en'][key] || key
  return <LangContext.Provider value={{ lang, toggle, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
