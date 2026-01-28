import React, { useState, useRef, useEffect } from 'react'

// Icons as simple components
const Icon = ({ name, className = "w-5 h-5" }) => {
  const icons = {
    mic: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>,
    micOff: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" /></svg>,
    send: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>,
    volume: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>,
    user: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
    bot: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    settings: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
    home: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
    chart: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
    wifi: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.14 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" /></svg>,
    wifiOff: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 2.829a4.978 4.978 0 01-1.414-2.83m-1.414 5.658a9 9 0 01-2.167-9.238m7.824 2.167a1 1 0 111.414 1.414m-1.414-1.414L3 3m8.293 8.293l1.414 1.414" /></svg>,
    globe: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>,
    loader: <svg className={`${className} animate-spin`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
  }
  return icons[name] || null
}

// Translations
const T = {
  en: { welcome: "Welcome! Ask about IFA tablets, syrup, or anemia.", typeOrSpeak: "Type or speak...", listen: "Listen", whoAreYou: "Who are you?", start: "Start", dashboard: "Stats", chat: "Chat", settings: "Settings", sheetUrl: "Google Sheet URL", save: "Save", asha: "ASHA Worker", teacher: "Teacher", parent: "Parent", student: "Student", pink: "Pink: Class 1-5, Weekly, 1 tablet", blue: "Blue: Class 6-12, Weekly, 1 tablet", syrup: "Syrup: 6-59 months, 2x weekly, 1ml" },
  hi: { welcome: "नमस्ते! IFA गोली, सिरप या एनीमिया के बारे में पूछें।", typeOrSpeak: "टाइप करें या बोलें...", listen: "सुनें", whoAreYou: "आप कौन हैं?", start: "शुरू करें", dashboard: "आंकड़े", chat: "चैट", settings: "सेटिंग्स", sheetUrl: "Google Sheet URL", save: "सेव", asha: "आशा कार्यकर्ता", teacher: "शिक्षक", parent: "अभिभावक", student: "छात्र", pink: "गुलाबी: कक्षा 1-5, साप्ताहिक, 1 गोली", blue: "नीली: कक्षा 6-12, साप्ताहिक, 1 गोली", syrup: "सिरप: 6-59 महीने, सप्ताह में 2 बार, 1ml" },
  ho: { welcome: "जोहार! IFA गोली, सिरप बारे में कुली।", typeOrSpeak: "लिखो या बोलो...", listen: "आयुम", whoAreYou: "आम चेद लेका?", start: "चालू", dashboard: "आंकड़े", chat: "गोटो", settings: "सेटिंग", sheetUrl: "Google Sheet URL", save: "सेव", asha: "आशा दीदी", teacher: "गुरूजी", parent: "आपू-आयो", student: "पढ़हनिया", pink: "गुलाबी: कक्षा 1-5, हफ्ता में 1", blue: "नीली: कक्षा 6-12, हफ्ता में 1", syrup: "सिरप: 6-59 महीना, हफ्ता में 2" },
  sat: { welcome: "जोहार! IFA हापड़ाम, सिरप बाबोत कुली।", typeOrSpeak: "ओल मे रोड़ मे...", listen: "आञ्चुम", whoAreYou: "आम चेद् कान?", start: "एहोब", dashboard: "आंकड़े", chat: "रोड़", settings: "सेटिंग", sheetUrl: "Google Sheet URL", save: "सेव", asha: "आशा दीदी", teacher: "गुरूजी", parent: "आपू-आयो", student: "जांगड़ा", pink: "गुलाबी: कक्षा 1-5, हफ्ता में 1", blue: "नीली: कक्षा 6-12, हफ्ता में 1", syrup: "सिरप: 6-59 चांदो, हफ्ता में 2" },
  mun: { welcome: "जोहार! IFA टिकी, सिरप बारे में पूछो।", typeOrSpeak: "लिखो या बोलो...", listen: "सुनो", whoAreYou: "तोय के हेन?", start: "शुरू", dashboard: "आंकड़े", chat: "बात", settings: "सेटिंग", sheetUrl: "Google Sheet URL", save: "सेव", asha: "आशा दीदी", teacher: "गुरूजी", parent: "बाबा-दाई", student: "पढ़इया", pink: "गुलाबी: कक्षा 1-5, हफ्ता में 1", blue: "नीली: कक्षा 6-12, हफ्ता में 1", syrup: "सिरप: 6-59 महीना, हफ्ता में 2" }
}

// Knowledge Base
const KB = {
  pink: { kw: ['pink', 'गुलाबी', 'class 1', 'class 2', 'class 3', 'class 4', 'class 5', 'कक्षा 1', 'कक्षा 2', 'कक्षा 3', 'कक्षा 4', 'कक्षा 5', '5-11', 'primary'], ans: { en: "**IFA Pink (Class 1-5)**\n• Age: 5-11 years\n• Dose: 1 tablet\n• When: Once weekly\n• Hb: ≥11.5 g/dL\n\n⚠️ Avoid: Tea, Milk, Coffee\n✅ Take with: Lemon water, Orange", hi: "**IFA गुलाबी (कक्षा 1-5)**\n• उम्र: 5-11 साल\n• खुराक: 1 गोली\n• कब: सप्ताह में 1 बार\n• Hb: ≥11.5 g/dL\n\n⚠️ न लें: चाय, दूध, कॉफी\n✅ साथ लें: नींबू पानी, संतरा" } },
  blue: { kw: ['blue', 'नीली', 'नीला', 'class 6', 'class 7', 'class 8', 'class 9', 'class 10', 'class 11', 'class 12', '12-19', 'secondary'], ans: { en: "**IFA Blue (Class 6-12)**\n• Age: 12-19 years\n• Dose: 1 tablet\n• When: Once weekly\n• Hb: ≥12 g/dL\n\n⚠️ Avoid: Tea, Milk, Coffee\n✅ Take with: Vitamin C foods", hi: "**IFA नीली (कक्षा 6-12)**\n• उम्र: 12-19 साल\n• खुराक: 1 गोली\n• कब: सप्ताह में 1 बार\n• Hb: ≥12 g/dL\n\n⚠️ न लें: चाय, दूध, कॉफी\n✅ साथ लें: विटामिन C वाले फल" } },
  syrup: { kw: ['syrup', 'सिरप', 'शरबत', 'baby', 'infant', 'शिशु', '6 month', '59 month', 'ml', 'बच्चा'], ans: { en: "**IFA Syrup (6-59 months)**\n• Age: 6 months to 5 years\n• Dose: 1 ml\n• When: Twice weekly\n• Hb: ≥11 g/dL\n\n💡 Give with dropper after food", hi: "**IFA सिरप (6-59 महीने)**\n• उम्र: 6 महीने से 5 साल\n• खुराक: 1 ml\n• कब: सप्ताह में 2 बार\n• Hb: ≥11 g/dL\n\n💡 खाने के बाद ड्रॉपर से दें" } },
  symptoms: { kw: ['symptom', 'लक्षण', 'sign', 'पहचान', 'weakness', 'कमजोरी', 'tired', 'थकान', 'dizzy', 'चक्कर', 'pale'], ans: { en: "**Anemia Symptoms:**\n• Pale eyes, nails, palms\n• Weakness & tiredness\n• Dizziness\n• Can't concentrate\n• Frequent infections\n\n👁️ Check: Pull down eyelid - if pale/white, may have anemia", hi: "**एनीमिया के लक्षण:**\n• आंख, नाखून, हथेली पीली\n• कमजोरी और थकान\n• चक्कर आना\n• पढ़ाई में ध्यान न लगना\n• बार-बार बीमार पड़ना\n\n👁️ जांच: पलक नीचे खींचें - सफेद हो तो एनीमिया" } },
  causes: { kw: ['cause', 'कारण', 'why', 'क्यों', 'reason', 'वजह'], ans: { en: "**Causes of Anemia:**\n• Iron deficiency\n• Poor diet\n• Malaria\n• Worm infestation\n• Heavy menstrual bleeding\n• Frequent pregnancies", hi: "**एनीमिया के कारण:**\n• आयरन की कमी\n• खराब खान-पान\n• मलेरिया\n• पेट में कीड़े\n• मासिक में ज्यादा खून जाना\n• बार-बार गर्भधारण" } },
  food: { kw: ['food', 'खाना', 'eat', 'diet', 'आहार', 'iron', 'आयरन', 'क्या खाएं'], ans: { en: "**Iron-Rich Foods:**\n🥬 Spinach, Fenugreek\n🍯 Jaggery\n🫘 Dal, Soybean\n🍖 Meat, Eggs\n\n⚠️ Avoid with IFA: Tea, Milk\n✅ Take with: Lemon, Orange, Amla", hi: "**आयरन वाला खाना:**\n🥬 पालक, मेथी\n🍯 गुड़\n🫘 दाल, सोयाबीन\n🍖 मांस, अंडा\n\n⚠️ IFA साथ न लें: चाय, दूध\n✅ साथ लें: नींबू, संतरा, आंवला" } }
}

const detectLang = (text) => {
  if (/[\u0900-\u097F]/.test(text)) {
    if (text.includes('हापड़ाम') || text.includes('ञेल')) return 'sat'
    if (text.includes('आयुम') || text.includes('जोमाक')) return 'ho'
    if (text.includes('हेन')) return 'mun'
    return 'hi'
  }
  return 'en'
}

const findAnswer = (query, lang) => {
  const q = query.toLowerCase()
  for (const [, data] of Object.entries(KB)) {
    for (const kw of data.kw) {
      if (q.includes(kw.toLowerCase())) {
        return data.ans[lang] || data.ans.hi || data.ans.en
      }
    }
  }
  return null
}

export default function App() {
  const [msgs, setMsgs] = useState([])
  const [input, setInput] = useState('')
  const [listening, setListening] = useState(false)
  const [loading, setLoading] = useState(false)
  const [userType, setUserType] = useState('')
  const [lang, setLang] = useState('hi')
  const [view, setView] = useState('setup')
  const [online, setOnline] = useState(true)
  const [sheetUrl, setSheetUrl] = useState('')
  const [stats, setStats] = useState({ total: 0, today: 0, byUser: {}, byLang: {} })
  const endRef = useRef(null)
  const recRef = useRef(null)
  const t = T[lang]

  useEffect(() => {
    setOnline(navigator.onLine)
    window.addEventListener('online', () => setOnline(true))
    window.addEventListener('offline', () => setOnline(false))
  }, [])

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs])

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition
      recRef.current = new SR()
      recRef.current.continuous = false
      recRef.current.lang = lang === 'en' ? 'en-IN' : 'hi-IN'
      recRef.current.onresult = (e) => { setInput(e.results[0][0].transcript); setListening(false) }
      recRef.current.onerror = () => setListening(false)
      recRef.current.onend = () => setListening(false)
    }
  }, [lang])

  const toggleListen = () => {
    if (listening) recRef.current?.stop()
    else { recRef.current?.start(); setListening(true) }
  }

  const speak = (text) => {
    const u = new SpeechSynthesisUtterance(text.replace(/[*#•|\n]/g, ' '))
    u.lang = lang === 'en' ? 'en-IN' : 'hi-IN'
    u.rate = 0.85
    speechSynthesis.speak(u)
  }

  const logToSheet = async (query, response, detectedLang) => {
    const ns = { ...stats }
    ns.total++; ns.today++
    ns.byUser[userType] = (ns.byUser[userType] || 0) + 1
    ns.byLang[detectedLang] = (ns.byLang[detectedLang] || 0) + 1
    setStats(ns)
    if (sheetUrl && online) {
      try {
        await fetch(sheetUrl, {
          method: 'POST', mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ timestamp: new Date().toISOString(), userType, query, response: response.substring(0, 500), language: detectedLang, isOnline: online })
        })
      } catch (e) { console.log('Log failed') }
    }
  }

  const handleSend = async () => {
    if (!input.trim()) return
    const userMsg = input.trim()
    const detectedLang = detectLang(userMsg)
    setMsgs(prev => [...prev, { role: 'user', content: userMsg }])
    setInput('')
    setLoading(true)

    let botResponse = findAnswer(userMsg, detectedLang)

    if (!botResponse && online) {
      try {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 800,
            system: `Health assistant for Jharkhand Anemia program. Answer in ${detectedLang === 'hi' ? 'Hindi' : 'English'}. Be concise. Key facts: IFA Pink (Class 1-5): 1 tablet weekly. IFA Blue (Class 6-12): 1 tablet weekly. IFA Syrup (6-59 months): 1ml twice weekly.`,
            messages: [{ role: 'user', content: userMsg }]
          })
        })
        const data = await res.json()
        botResponse = data.content?.[0]?.text
      } catch (e) { console.log('API error') }
    }

    if (!botResponse) botResponse = t.welcome
    setMsgs(prev => [...prev, { role: 'bot', content: botResponse }])
    logToSheet(userMsg, botResponse, detectedLang)
    setLoading(false)
  }

  const startChat = () => {
    if (!userType) return
    setMsgs([{ role: 'bot', content: t.welcome }])
    setView('chat')
  }

  const langOpts = [{ c: 'en', n: 'EN' }, { c: 'hi', n: 'हिंदी' }, { c: 'ho', n: 'हो' }, { c: 'sat', n: 'संताली' }, { c: 'mun', n: 'मुंडारी' }]
  const userOpts = [{ c: 'ASHA', i: '👩‍⚕️', l: t.asha }, { c: 'Teacher', i: '👨‍🏫', l: t.teacher }, { c: 'Parent', i: '👪', l: t.parent }, { c: 'Student', i: '👨‍🎓', l: t.student }]
  const quickQ = lang === 'hi' ? ['IFA गुलाबी?', 'IFA नीली?', 'सिरप?', 'लक्षण?', 'क्या खाएं?'] : ['IFA Pink?', 'IFA Blue?', 'Syrup?', 'Symptoms?', 'Iron food?']

  // SETUP SCREEN
  if (view === 'setup') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg text-4xl">🩺</div>
            <h1 className="text-2xl font-bold text-green-800">Anemia Health Assistant</h1>
            <p className="text-green-600">झारखंड एनीमिया मुक्त भारत</p>
            <div className="flex items-center justify-center gap-2 mt-2">
              {online ? <><Icon name="wifi" className="w-4 h-4 text-green-500" /><span className="text-sm text-green-600">Online</span></> : <><Icon name="wifiOff" className="w-4 h-4 text-orange-500" /><span className="text-sm text-orange-600">Offline</span></>}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">🌐 Language / भाषा</label>
              <div className="flex gap-2 flex-wrap">
                {langOpts.map(l => (
                  <button key={l.c} onClick={() => setLang(l.c)} className={`px-3 py-2 rounded-lg border-2 ${lang === l.c ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>{l.n}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.whoAreYou}</label>
              <div className="grid grid-cols-2 gap-2">
                {userOpts.map(u => (
                  <button key={u.c} onClick={() => setUserType(u.c)} className={`p-3 rounded-lg border-2 flex items-center gap-2 ${userType === u.c ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
                    <span className="text-xl">{u.i}</span><span className="text-sm">{u.l}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.sheetUrl} (Optional)</label>
              <input type="url" value={sheetUrl} onChange={(e) => setSheetUrl(e.target.value)} placeholder="https://script.google.com/..." className="w-full p-2 border rounded-lg text-sm" />
            </div>
            <button onClick={startChat} disabled={!userType} className="w-full py-3 bg-green-600 text-white rounded-lg font-medium disabled:bg-gray-300 hover:bg-green-700">{t.start} →</button>
          </div>
          <div className="mt-4 p-4 bg-orange-50 rounded-lg border border-orange-200">
            <h3 className="font-medium text-orange-800 mb-2">📋 Quick Reference</h3>
            <div className="text-sm text-orange-700 space-y-1">
              <p>• {t.pink}</p>
              <p>• {t.blue}</p>
              <p>• {t.syrup}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // DASHBOARD SCREEN
  if (view === 'dashboard') {
    return (
      <div className="flex flex-col h-screen bg-gray-50">
        <div className="bg-green-600 text-white p-4"><h1 className="font-bold text-center">📊 {t.dashboard}</h1></div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white p-4 rounded-xl shadow text-center"><div className="text-3xl font-bold text-green-600">{stats.total}</div><div className="text-sm text-gray-600">Total</div></div>
            <div className="bg-white p-4 rounded-xl shadow text-center"><div className="text-3xl font-bold text-blue-600">{stats.today}</div><div className="text-sm text-gray-600">Today</div></div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-medium mb-2">By User Type</h3>
            {Object.entries(stats.byUser).map(([k, v]) => <div key={k} className="flex justify-between text-sm py-1"><span>{k}</span><span className="font-medium">{v}</span></div>)}
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-medium mb-2">By Language</h3>
            <div className="flex flex-wrap gap-2">{Object.entries(stats.byLang).map(([k, v]) => <span key={k} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">{k}: {v}</span>)}</div>
          </div>
        </div>
        <div className="bg-white border-t flex justify-around py-3">
          <button onClick={() => setView('chat')} className="flex flex-col items-center text-gray-500"><Icon name="home" /><span className="text-xs">{t.chat}</span></button>
          <button className="flex flex-col items-center text-green-600"><Icon name="chart" /><span className="text-xs">{t.dashboard}</span></button>
          <button onClick={() => setView('setup')} className="flex flex-col items-center text-gray-500"><Icon name="settings" /><span className="text-xs">{t.settings}</span></button>
        </div>
      </div>
    )
  }

  // CHAT SCREEN
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="bg-green-600 text-white p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl">🩺</div>
            <div><h1 className="font-bold text-sm">Anemia Health Assistant</h1><div className="text-xs text-green-100">{userType} {online ? '• Online' : '• Offline'}</div></div>
          </div>
          <select value={lang} onChange={(e) => setLang(e.target.value)} className="bg-white/20 text-white text-sm rounded p-1 border-0">
            {langOpts.map(l => <option key={l.c} value={l.c} className="text-gray-800">{l.n}</option>)}
          </select>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {msgs.map((msg, i) => (
          <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-blue-500' : 'bg-green-500'}`}>
              <Icon name={msg.role === 'user' ? 'user' : 'bot'} className="w-4 h-4 text-white" />
            </div>
            <div className={`max-w-[85%] rounded-2xl p-3 ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-white shadow'}`}>
              <div className="whitespace-pre-wrap text-sm">{msg.content}</div>
              {msg.role === 'bot' && <button onClick={() => speak(msg.content)} className="mt-2 text-green-600 flex items-center gap-1 text-xs"><Icon name="volume" className="w-3 h-3" />{t.listen}</button>}
            </div>
          </div>
        ))}
        {loading && <div className="flex gap-2"><div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center"><Icon name="loader" className="w-4 h-4 text-white" /></div><div className="bg-white rounded-2xl p-3 shadow text-sm">...</div></div>}
        <div ref={endRef} />
      </div>
      <div className="bg-white border-t px-4 pt-2">
        <div className="flex gap-2 overflow-x-auto pb-2">{quickQ.map(q => <button key={q} onClick={() => setInput(q)} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs whitespace-nowrap">{q}</button>)}</div>
      </div>
      <div className="bg-white border-t p-3">
        <div className="flex gap-2">
          <button onClick={toggleListen} className={`p-3 rounded-full ${listening ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600'}`}><Icon name={listening ? 'micOff' : 'mic'} /></button>
          <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} placeholder={t.typeOrSpeak} className="flex-1 p-3 border rounded-full text-sm" />
          <button onClick={handleSend} disabled={!input.trim()} className="p-3 bg-green-600 text-white rounded-full disabled:bg-gray-300"><Icon name="send" /></button>
        </div>
      </div>
      <div className="bg-white border-t flex justify-around py-2">
        <button className="flex flex-col items-center text-green-600"><Icon name="home" className="w-5 h-5" /><span className="text-xs">{t.chat}</span></button>
        <button onClick={() => setView('dashboard')} className="flex flex-col items-center text-gray-500"><Icon name="chart" className="w-5 h-5" /><span className="text-xs">{t.dashboard}</span></button>
        <button onClick={() => setView('setup')} className="flex flex-col items-center text-gray-500"><Icon name="settings" className="w-5 h-5" /><span className="text-xs">{t.settings}</span></button>
      </div>
    </div>
  )
}