export const CAREGIVERS = [
  { id:1, name:'Uwimana Claudette', role:'caregiver', specialty:['physical','emotional'], disability_focus:['mobility','visual'], location:'Kigali', rating:4.9, reviews:34, bio:'Certified physiotherapist with 6 years supporting youth with mobility challenges. Speaks Kinyarwanda and French.', available:true, avatar:'CU' },
  { id:2, name:'Nshimiyimana Eric', role:'caregiver', specialty:['emotional','peer'], disability_focus:['hearing','visual'], location:'Huye', rating:4.7, reviews:21, bio:'Community health worker trained in disability-inclusive mental health support. Available for home visits in Southern Province.', available:true, avatar:'NE' },
  { id:3, name:'Mukamana Diane', role:'caregiver', specialty:['srh','emotional'], disability_focus:['mobility','intellectual'], location:'Musanze', rating:4.8, reviews:18, bio:'Nurse specialising in SRH services for youth with disabilities. Runs accessible health clinics in Northern Province.', available:true, avatar:'MD' },
  { id:4, name:'Habimana Jean Paul', role:'caregiver', specialty:['physical','peer'], disability_focus:['mobility'], location:'Rubavu', rating:4.6, reviews:12, bio:'Physiotherapist and peer support volunteer. Personal experience with mobility disability — brings lived understanding to every session.', available:false, avatar:'HJ' },
  { id:5, name:'Ingabire Solange', role:'caregiver', specialty:['emotional','peer'], disability_focus:['visual','hearing'], location:'Kigali', rating:4.9, reviews:45, bio:'Psychologist with focus on youth mental health and disability inclusion. Offers sessions in sign language and braille-assisted formats.', available:true, avatar:'IS' },
]

export const SPEAKERS = [
  { id:1, name:'Nkusi Emmanuel', disability:'Visual Impairment', achievement:'Software Engineer at a Kigali tech firm', story:'I lost my sight at 14. Everyone told me my future was limited. Today I build software used by thousands of Rwandans. I speak to show young people that blindness is a condition — not a destination.', location:'Kigali', sessions:47, avatar:'NE', topics:['career','education','mental health'] },
  { id:2, name:'Uwase Anitha', disability:'Mobility Disability', achievement:'University lecturer and disability rights advocate', story:'I have used a wheelchair since I was 19. University felt impossible — no ramps, no support. I graduated top of my class anyway and now I teach the next generation. Your disability does not define your ceiling.', location:'Huye', sessions:32, avatar:'UA', topics:['education','advocacy','relationships'] },
  { id:3, name:'Habimana Patrick', disability:'Hearing Impairment', achievement:'Entrepreneur, founder of a successful agribusiness', story:'Growing up deaf in rural Rwanda, I was told I could not run a business. My agribusiness now employs 23 people. Communication is not about hearing — it is about connection.', location:'Musanze', sessions:28, avatar:'HP', topics:['entrepreneurship','career','community'] },
  { id:4, name:'Mukandori Grace', disability:'Intellectual Disability', achievement:'Artist and mental health advocate', story:'I was called "slow" my whole childhood. Art gave me a language the world could finally hear. My paintings have been exhibited in three countries. Difference is not deficiency.', location:'Kigali', sessions:19, avatar:'MG', topics:['mental health','creativity','self-worth'] },
]

export const EVENTS = [
  { id:1, title:'Youth with Disabilities Career Fair', date:'2026-05-10', time:'9:00 AM', location:'Kigali Convention Centre', type:'In-Person', spots:80, registered:54, description:'Meet employers committed to disability-inclusive hiring. CV review sessions and networking with professionals who have disabilities.', organiser:'RBC & NCPD', tag:'Career' },
  { id:2, title:'Mental Health Circle — Kigali', date:'2026-05-14', time:'3:00 PM', location:'Online (Zoom)', type:'Online', spots:20, registered:11, description:'A safe, facilitated conversation for youth living with any disability. Share experiences, learn coping strategies, and build connections.', organiser:'Care Link', tag:'Mental Health' },
  { id:3, title:'Adaptive Sports Day', date:'2026-05-17', time:'8:00 AM', location:'Amahoro Stadium, Kigali', type:'In-Person', spots:100, registered:67, description:'Football, athletics, and swimming adapted for all disability types. Come to compete or just to have fun — all levels welcome.', organiser:'Rwanda Paralympic Committee', tag:'Sports' },
  { id:4, title:'SRH Workshop for Youth with Disabilities', date:'2026-05-21', time:'10:00 AM', location:'Huye District Hospital', type:'In-Person', spots:30, registered:18, description:'Accessible sexual and reproductive health education session designed for youth with visual, hearing, and mobility disabilities.', organiser:'UNFPA Rwanda', tag:'Health' },
  { id:5, title:'Entrepreneurship Bootcamp', date:'2026-05-28', time:'8:30 AM', location:'Online (Teams)', type:'Online', spots:40, registered:22, description:'Two-day intensive for young entrepreneurs with disabilities. Business model validation, pitching skills, and investor introductions.', organiser:'iAccelerator Alumni', tag:'Business' },
]

export const PEER_CIRCLES = [
  { id:1, name:'Visual Impairment Circle', members:8, max:10, facilitator:'Nkusi Emmanuel', nextMeeting:'Every Tuesday, 6 PM', description:'A weekly circle for youth with visual impairments. Share daily challenges, celebrate wins, and support each other.', online:true },
  { id:2, name:'Mobility & Independence', members:7, max:10, facilitator:'Uwase Anitha', nextMeeting:'Every Thursday, 5 PM', description:'For young people navigating life with mobility disabilities. Topics range from accessible transport to relationships and career.', online:false },
  { id:3, name:'Mental Health & Disability', members:6, max:10, facilitator:'Ingabire Solange', nextMeeting:'Every Saturday, 4 PM', description:'Focused on the mental health dimension of living with a disability in Rwanda. Safe, confidential, and judgement-free.', online:true },
  { id:4, name:'Deaf & Hard of Hearing', members:5, max:10, facilitator:'Habimana Patrick', nextMeeting:'Every Wednesday, 5 PM', description:'Community for deaf and hard-of-hearing youth. Sessions incorporate sign language and written communication equally.', online:true },
]

export const DISABILITY_TYPES = [
  'Visual Impairment', 'Hearing Impairment', 'Mobility/Physical Disability',
  'Intellectual Disability', 'Autism Spectrum', 'Speech/Language Disability',
  'Chronic Illness', 'Mental Health Condition', 'Multiple Disabilities', 'Prefer not to say'
]

export const DISTRICTS = [
  'Kigali City', 'Bugesera', 'Gatsibo', 'Kayonza', 'Kirehe', 'Ngoma', 'Nyagatare', 'Rwamagana',
  'Burera', 'Gakenke', 'Gicumbi', 'Musanze', 'Rulindo', 'Gisagara', 'Huye', 'Kamonyi',
  'Muhanga', 'Nyamagabe', 'Nyanza', 'Nyaruguru', 'Ruhango', 'Karongi', 'Ngororero',
  'Nyabihu', 'Nyamasheke', 'Rubavu', 'Rutsiro', 'Rusizi'
]
