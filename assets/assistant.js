/* Ask Kelly — Fluent Trilingual (English, Hindi, Marathi) Voice + Text AI Assistant
 * Supports:
 * 1. 100% fluent conversations across ALL streams in English, Hindi (+ Hinglish), and Marathi (+ Romanized Marathi)
 * 2. Optional ai4bharat/indic-parler-tts Gradio Space streaming with AI4Bharat's best voices:
 *    - Marathi: Sunita (warm, clear, natural female Marathi)
 *    - Hindi:   Divya  (friendly, clear, polite female Hindi)
 *    - English: Mary   (warm, professional female English)
 * 3. Instant ₹0 zero-latency fallback to prioritized Neural browser voices (Aarohi / Swara / Neerja / Aria / Google)
 *    with sentence-chunked synthesis and native currency/time pronunciation (रुपये / तास / घंटे / rupees).
 * 4. Two-way Voice Input (Web Speech Recognition: en-IN / mr-IN / hi-IN) + Barge-In interrupt.
 * 5. Rate-limited, XSS-safe direct AJAX email delivery to te.priyesh@gmail.com (zero mailto popup).
 */
'use strict';

(() => {
  if (document.getElementById('pkAiRoot')) return;

  const EMAIL = 'te.priyesh@gmail.com';
  const FORMSUBMIT_AJAX = `https://formsubmit.co/ajax/${EMAIL}`;
  const WHATSAPP_NUM = '917030079638';
  const LIVE_ORIGIN = 'https://priyeshskulkarni.github.io';
  const DEMO_REL_PATH = 'hospital-demo.html';
  const HC_REL_PATH = 'healthcare.html';
  const HOME_REL_PATH = 'index.html';

  /* Official AI4Bharat Indic Parler-TTS Best Female Voice Profiles for Kelly
   * Plug in your cloned free HF Space URL via window.KELLY_TTS_SPACE = "https://<user>-kelly-indic-tts.hf.space"
   */
  const INDIC_PARLER_PROFILES = {
    mr: {
      speaker: 'Sunita',
      description: 'Sunita speaks in a warm, clear, friendly female voice at a moderate pace with natural Marathi intonation. The recording is very high quality with no background noise.',
    },
    hi: {
      speaker: 'Divya',
      description: 'Divya speaks clearly in a warm, friendly, polite female voice at a natural conversational pace. The recording is very high quality with no background noise.',
    },
    en: {
      speaker: 'Mary',
      description: 'Mary speaks in a warm, friendly, professional female voice at a clear moderate pace with natural intonation. The recording is very high quality with no background noise.',
    },
  };

  const path = (window.location.pathname || '/').toLowerCase();
  const pageKind = path.includes('hospital-demo')
    ? 'demo'
    : path.includes('healthcare')
      ? 'healthcare'
      : 'home';

  let lang = (document.documentElement.lang === 'mr' || document.documentElement.lang === 'hi')
    ? document.documentElement.lang
    : 'en';
  let voiceOut = true;
  let isOpen = false;
  let isListening = false;
  let recognition = null;
  let cachedVoices = [];
  let activeAudio = null;
  let speechJobId = 0;
  let lastMailTs = 0;
  const ttsAudioCache = new Map();

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const hasTTS = 'speechSynthesis' in window;

  if (hasTTS) {
    const loadVoices = () => {
      try { cachedVoices = window.speechSynthesis.getVoices() || []; } catch (_) {}
    };
    loadVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    }
  }

  const UI = {
    en: {
      fab: 'Ask Kelly',
      title: 'Kelly · AI Assistant',
      sub: 'Voice: Mary / Neerja · EN · मराठी · हिंदी',
      placeholder: 'Ask Kelly in English, Hindi or Marathi…',
      voiceOn: 'Voice ON',
      voiceOff: 'Muted',
      listening: 'Kelly is listening… speak now',
      speaking: 'Kelly is speaking… tap Stop or Mute to interrupt',
      welcomeHome: 'Hi there! I am Kelly, Priyesh Kulkarni’s multilingual AI assistant. You can type or speak to me in English, Hindi, or Marathi. Ask me about Maharashtra Bill 2026 hospital websites, Petroleum ML, AI Voice receptionists, software audits, INR/USD pricing, or send a direct enquiry.',
      welcomeHC: 'Hi, I am Kelly! Ask me in English, Hindi, or Marathi about Maharashtra Clinical Establishments Bill 2026 fines by bed count, trilingual rate cards, DPDP Act consent, pricing — or say "Preview for [Clinic Name]" to generate a live demo link.',
      welcomeDemo: 'Hi, I am Kelly! You are exploring our live Maharashtra Bill 2026 Hospital Demo. Ask me about Clause 11 rate cards, Doctor QR verification, or how Priyesh can launch this for your clinic in 24 to 48 hours.',
      chipsHome: [
        'Pricing (₹ / $)',
        'Fine for 30-bed hospital',
        'Preview for Apex Clinic Pune',
        'Petroleum & AI demos',
        'Send direct enquiry',
      ],
      chipsHC: [
        'Fine for 30-bed hospital',
        'Preview for Sahyadri Clinic Pune',
        'Clinic pricing (₹12,999)',
        'DPDP Act consent rules',
        'Send direct enquiry',
      ],
      formTitle: 'Direct Enquiry -> te.priyesh@gmail.com',
      formNamePh: 'Your Name / Hospital / Company',
      formContactPh: 'Your Email or WhatsApp Number',
      formMsgPh: 'What would you like built or audited?',
      formSend: 'Send Email Directly ->',
      formWa: 'WhatsApp Instead',
    },
    mr: {
      fab: 'केलीला विचारा',
      title: 'केली · AI सहाय्यक',
      sub: 'आवाज: सुनीता / आरोही · मराठी · हिंदी · EN',
      placeholder: 'केलीला मराठीत विचारा किंवा माईक दाबून बोला…',
      voiceOn: 'आवाज सुरू',
      voiceOff: 'म्यूट',
      listening: 'केली ऐकत आहे… आता मराठीत बोला',
      speaking: 'केली बोलत आहे… थांबवण्यासाठी Stop दाबा',
      welcomeHome: 'नमस्कार! मी केली, प्रियेश कुलकर्णी यांची बहुभाषिक AI सहाय्यक आहे. तुम्ही माझ्याशी मराठी, हिंदी किंवा इंग्रजीमध्ये टाइप करून किंवा बोलून संवाद साधू शकता. महाराष्ट्र रुग्णालय बिल २०२६ वेबसाइट, पेट्रोलियम ML, AI व्हॉइस रिसेप्शनिस्ट, सॉफ्टवेअर किंवा दरांबद्दल काहीही विचारा.',
      welcomeHC: 'नमस्कार! मी केली आहे. महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट्स बिल २०२६ नुसार दंड, मराठी-हिंदी-इंग्रजी दरपत्रक, डॉक्टर QR कोड, DPDP संमती किंवा तुमच्या क्लिनिकसाठी थेट डेमो लिंकबद्दल विचारा.',
      welcomeDemo: 'नमस्कार! मी केली आहे. तुम्ही महाराष्ट्र बिल २०२६ त्रिभाषिक रुग्णालय डेमो पाहत आहात. कलम ११ दरपत्रक, डॉक्टर QR पडताळणी किंवा २४ ते ४८ तासांत तुमच्या रुग्णालयासाठी वेबसाइट सुरू करण्याबद्दल विचारा.',
      chipsHome: [
        'दर आणि पॅकेजेस',
        '३० बेड हॉस्पिटल दंड',
        'Preview for Apex Clinic Pune',
        'पेट्रोलियम आणि AI डेमो',
        'थेट ईमेल पाठवा',
      ],
      chipsHC: [
        'क्लिनिकसाठी दंड किती?',
        'Preview for Sahyadri Clinic Pune',
        'क्लिनिक पॅकेज (₹12,999)',
        'DPDP गोपनीयता नियम',
        'थेट ईमेल पाठवा',
      ],
      formTitle: 'थेट ईमेल पाठवा -> te.priyesh@gmail.com',
      formNamePh: 'तुमचे नाव / हॉस्पिटल / कंपनी',
      formContactPh: 'तुमचा ईमेल किंवा WhatsApp क्रमांक',
      formMsgPh: 'तुम्हाला कोणती वेबसाइट किंवा प्रकल्प हवा आहे?',
      formSend: 'थेट ईमेल पाठवा ->',
      formWa: 'WhatsApp वर पाठवा',
    },
    hi: {
      fab: 'केली से पूछें',
      title: 'केली · AI असिस्टेंट',
      sub: 'आवाज़: दिव्या / स्वरा · हिंदी · मराठी · EN',
      placeholder: 'केली से हिंदी में पूछें या माइक दबाकर बोलें…',
      voiceOn: 'आवाज़ चालू',
      voiceOff: 'म्यूट',
      listening: 'केली सुन रही है… अब हिंदी में बोलें',
      speaking: 'केली बोल रही है… रोकने के लिए Stop दबाएँ',
      welcomeHome: 'नमस्ते! मैं केली, प्रियेश कुलकर्णी की बहुभाषी AI असिस्टेंट हूँ। आप मुझसे हिंदी, मराठी या अंग्रेज़ी में लिखकर या बोलकर बात कर सकते हैं। महाराष्ट्र अस्पताल बिल 2026 वेबसाइट, पेट्रोलियम ML, AI वॉइस रिसेप्शनिस्ट, सॉफ्टवेयर ऑडिट या कीमत के बारे में कुछ भी पूछें।',
      welcomeHC: 'नमस्ते! मैं केली हूँ। महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट्स बिल 2026 जुर्माना, त्रिभाषी रेट कार्ड, डॉक्टर QR कोड, DPDP सहमति या अपने क्लिनिक के लिए लाइव डेमो लिंक के बारे में पूछें।',
      welcomeDemo: 'नमस्ते! मैं केली हूँ। आप लाइव महाराष्ट्र बिल 2026 त्रिभाषी अस्पताल डेमो देख रहे हैं। धारा 11 दर सूची, डॉक्टर QR सत्यापन या 24 से 48 घंटे में अपनी वेबसाइट लाइव करने के बारे में पूछें।',
      chipsHome: [
        'कीमत और पैकेज',
        '30 बेड अस्पताल जुर्माना',
        'Preview for Apex Clinic Pune',
        'पेट्रोलियम और AI डेमो',
        'सीधा ईमेल भेजें',
      ],
      chipsHC: [
        'क्लिनिक का जुर्माना कितना?',
        'Preview for Sahyadri Clinic Pune',
        'क्लिनिक पैकेज (₹12,999)',
        'DPDP प्राइवेसी नियम',
        'सीधा ईमेल भेजें',
      ],
      formTitle: 'सीधा ईमेल भेजें -> te.priyesh@gmail.com',
      formNamePh: 'आपका नाम / अस्पताल / कंपनी',
      formContactPh: 'आपका ईमेल या WhatsApp नंबर',
      formMsgPh: 'आप क्या बनवाना या ऑडिट करवाना चाहते हैं?',
      formSend: 'सीधा ईमेल भेजें ->',
      formWa: 'WhatsApp पर भेजें',
    },
  };

  /* ── Inject Minimalist Sky-Blue Floating Widget DOM ────────────────────── */
  const root = document.createElement('div');
  root.id = 'pkAiRoot';
  root.className = 'no-print';
  root.innerHTML = `
    <button type="button" id="pkAiFab" class="pk-ai-fab" aria-expanded="false" aria-controls="pkAiPanel" aria-label="Open Ask Kelly Multilingual Voice and Chat AI Assistant">
      <span class="pk-ai-pulse" aria-hidden="true"></span>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
        <line x1="12" y1="19" x2="12" y2="22"/>
      </svg>
      <span id="pkAiFabText">Ask Kelly</span>
    </button>

    <section id="pkAiPanel" class="pk-ai-panel" role="dialog" aria-label="Ask Kelly Voice and Chat AI Assistant" hidden>
      <header class="pk-ai-head">
        <div>
          <div style="display:flex;align-items:center;gap:7px">
            <span class="pk-ai-dot" aria-hidden="true"></span>
            <strong id="pkAiTitle">Kelly · AI Assistant</strong>
          </div>
          <small id="pkAiSub">Voice: Mary / Neerja · EN · मराठी · हिंदी</small>
        </div>
        <div class="pk-ai-head-acts">
          <div class="pk-ai-lang" role="group" aria-label="Assistant language">
            <button type="button" data-ai-lang="en" class="active">EN</button>
            <button type="button" data-ai-lang="mr">मराठी</button>
            <button type="button" data-ai-lang="hi">हिंदी</button>
          </div>
          <button type="button" id="pkAiVoiceBtn" class="pk-ai-icon-btn active" title="Toggle Kelly spoken voice replies" aria-pressed="true">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
            <span id="pkAiVoiceLbl">Voice ON</span>
          </button>
          <button type="button" id="pkAiClose" class="pk-ai-icon-btn" aria-label="Close Ask Kelly">×</button>
        </div>
      </header>

      <div id="pkAiVoiceStatus" class="pk-ai-voice-bar" hidden>
        <div class="wave-bars speaking" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <span id="pkAiVoiceStatusText">Kelly is listening…</span>
        <button type="button" id="pkAiStopVoice" class="btn-mini">Stop</button>
      </div>

      <div id="pkAiMsgs" class="pk-ai-msgs" aria-live="polite"></div>

      <div id="pkAiChips" class="pk-ai-chips"></div>

      <form id="pkAiForm" class="pk-ai-inputbar">
        <button type="button" id="pkAiMicBtn" class="pk-ai-mic" title="Speak to Kelly (English, Marathi, Hindi)" aria-label="Voice input">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
        </button>
        <input id="pkAiInput" type="text" maxlength="400" autocomplete="off" placeholder="Ask Kelly in English, Hindi or Marathi…" />
        <button type="submit" class="primary pk-ai-send" aria-label="Send message">Send</button>
      </form>
    </section>
  `;
  document.body.appendChild(root);

  const fab = document.getElementById('pkAiFab');
  const panel = document.getElementById('pkAiPanel');
  const msgsEl = document.getElementById('pkAiMsgs');
  const chipsEl = document.getElementById('pkAiChips');
  const formEl = document.getElementById('pkAiForm');
  const inputEl = document.getElementById('pkAiInput');
  const micBtn = document.getElementById('pkAiMicBtn');
  const voiceBtn = document.getElementById('pkAiVoiceBtn');
  const voiceLbl = document.getElementById('pkAiVoiceLbl');
  const voiceBar = document.getElementById('pkAiVoiceStatus');
  const voiceBarTxt = document.getElementById('pkAiVoiceStatusText');
  const stopVoiceBtn = document.getElementById('pkAiStopVoice');

  if (!SpeechRec && micBtn) {
    micBtn.title = 'Voice input requires Chrome or Edge desktop/mobile';
    micBtn.style.opacity = '0.5';
  }

  /* ── Fluent Trilingual Speech Engine (Indic Parler-TTS + Neural Browser Fallback) */
  function stopSpeaking() {
    speechJobId += 1;
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.src = ''; } catch (_) {}
      activeAudio = null;
    }
    if (hasTTS) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    if (!isListening && voiceBar) voiceBar.hidden = true;
  }

  function normalizeForSpeech(text, targetLang) {
    let s = String(text || '')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/[•·→↗↓←|]/g, ', ')
      .replace(/<=30/g, targetLang === 'mr' ? '३० पर्यंत' : targetLang === 'hi' ? '30 तक' : 'up to 30')
      .replace(/24[–-]48h/gi, targetLang === 'mr' ? '२४ ते ४८ तास' : targetLang === 'hi' ? '24 से 48 घंटे' : '24 to 48 hours')
      .replace(/48[–-]72h/gi, targetLang === 'mr' ? '४८ ते ७२ तास' : targetLang === 'hi' ? '48 से 72 घंटे' : '48 to 72 hours');

    if (targetLang === 'mr') {
      s = s.replace(/₹\s?([\d,]+)\+?/g, '$1 रुपये ').replace(/\$\s?([\d,]+)\+?/g, '$1 डॉलर ');
    } else if (targetLang === 'hi') {
      s = s.replace(/₹\s?([\d,]+)\+?/g, '$1 रुपये ').replace(/\$\s?([\d,]+)\+?/g, '$1 डॉलर ');
    } else {
      s = s.replace(/₹\s?([\d,]+)\+?/g, '$1 rupees ').replace(/\$\s?([\d,]+)\+?/g, '$1 dollars ');
    }
    return s.replace(/\s+/g, ' ').trim().slice(0, 520);
  }

  function splitSpeechChunks(text) {
    const raw = text.split(/(?<=[.!?।])\s+/).filter(Boolean);
    const out = [];
    let buf = '';
    for (const seg of raw) {
      if ((buf + ' ' + seg).trim().length > 175 && buf) {
        out.push(buf.trim());
        buf = seg;
      } else {
        buf = (buf ? buf + ' ' : '') + seg;
      }
    }
    if (buf.trim()) out.push(buf.trim());
    return out.length ? out : [text];
  }

  function pickFriendlyVoice(targetLang) {
    if (!hasTTS) return null;
    const voices = (window.speechSynthesis.getVoices() || []).length
      ? window.speechSynthesis.getVoices()
      : cachedVoices;
    if (!voices.length) return null;

    const preferredByName = targetLang === 'mr'
      ? ['aarohi', 'sunita', 'marathi', 'swara', 'google मराठी', 'kalpana', 'hindi', 'neerja']
      : targetLang === 'hi'
        ? ['swara', 'divya', 'google हिन्दी', 'kalpana', 'hindi', 'heera', 'neerja']
        : ['neerja', 'aria', 'jenny', 'sonia', 'samantha', 'google uk english female', 'heera', 'zira', 'ava', 'emma', 'google us english', 'natural', 'neural'];

    const langPrefixes = targetLang === 'mr'
      ? ['mr-in', 'mr', 'hi-in', 'hi']
      : targetLang === 'hi'
        ? ['hi-in', 'hi', 'en-in']
        : ['en-in', 'en-gb', 'en-us', 'en'];

    for (const kw of preferredByName) {
      const match = voices.find(v => {
        const nm = (v.name || '').toLowerCase();
        const lg = (v.lang || '').toLowerCase();
        return nm.includes(kw) && langPrefixes.some(p => lg.startsWith(p));
      });
      if (match) return match;
    }
    for (const prefix of langPrefixes) {
      const match = voices.find(v => (v.lang || '').toLowerCase().startsWith(prefix));
      if (match) return match;
    }
    return voices[0] || null;
  }

  /* Optional Live ai4bharat/indic-parler-tts Gradio 5 Client (Sunita / Divya / Mary) */
  async function tryIndicParlerTTS(cleanedText, targetLang, jobId) {
    const spaceBase = typeof window.KELLY_TTS_SPACE === 'string'
      ? window.KELLY_TTS_SPACE.trim().replace(/\/+$/, '')
      : '';
    if (!spaceBase || !spaceBase.startsWith('https://')) return false;

    const profile = INDIC_PARLER_PROFILES[targetLang] || INDIC_PARLER_PROFILES.en;
    const cacheKey = `${targetLang}|${cleanedText}`;
    if (ttsAudioCache.has(cacheKey)) {
      return playAudioUrl(ttsAudioCache.get(cacheKey), jobId);
    }

    try {
      const ctrl = new AbortController();
      const timeout = setTimeout(() => ctrl.abort(), 9000);
      const initRes = await fetch(`${spaceBase}/gradio_api/call/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: [cleanedText, profile.description] }),
        signal: ctrl.signal,
      });
      clearTimeout(timeout);
      if (!initRes.ok) return false;
      const { event_id: eventId } = await initRes.json();
      if (!eventId || jobId !== speechJobId) return false;

      const streamRes = await fetch(`${spaceBase}/gradio_api/call/predict/${encodeURIComponent(eventId)}`);
      if (!streamRes.ok) return false;
      const sseText = await streamRes.text();
      const dataLine = sseText.split('\n').reverse().find(l => l.startsWith('data: '));
      if (!dataLine) return false;
      const payload = JSON.parse(dataLine.slice(6));
      const first = Array.isArray(payload) ? payload[0] : payload;
      const audioUrl = (typeof first === 'string' ? first : (first && (first.url || (first.path ? `${spaceBase}/gradio_api/file=${first.path}` : '')))) || '';
      if (!audioUrl || jobId !== speechJobId) return false;

      ttsAudioCache.set(cacheKey, audioUrl);
      return playAudioUrl(audioUrl, jobId);
    } catch (_) {
      return false;
    }
  }

  function playAudioUrl(url, jobId) {
    return new Promise(resolve => {
      if (jobId !== speechJobId) { resolve(false); return; }
      const audio = new Audio(url);
      activeAudio = audio;
      audio.onplay = () => {
        if (voiceBar && !isListening) {
          voiceBarTxt.textContent = UI[lang].speaking;
          voiceBar.hidden = false;
        }
      };
      audio.onended = () => {
        if (activeAudio === audio) activeAudio = null;
        if (voiceBar && !isListening) voiceBar.hidden = true;
        resolve(true);
      };
      audio.onerror = () => {
        if (activeAudio === audio) activeAudio = null;
        resolve(false);
      };
      audio.play().catch(() => resolve(false));
    });
  }

  function speakNativeChunks(chunks, targetLang, jobId) {
    if (!hasTTS || jobId !== speechJobId) return;
    const voice = pickFriendlyVoice(targetLang);
    const bcp = targetLang === 'mr' ? 'mr-IN' : targetLang === 'hi' ? 'hi-IN' : 'en-IN';

    const playNext = idx => {
      if (jobId !== speechJobId || idx >= chunks.length) {
        if (voiceBar && !isListening) voiceBar.hidden = true;
        return;
      }
      try {
        const u = new SpeechSynthesisUtterance(chunks[idx]);
        u.lang = bcp;
        if (voice) u.voice = voice;
        u.rate = targetLang === 'en' ? 0.97 : 0.95;
        u.pitch = 1.04;
        u.onstart = () => {
          if (voiceBar && !isListening) {
            voiceBarTxt.textContent = UI[lang].speaking;
            voiceBar.hidden = false;
          }
        };
        u.onend = () => playNext(idx + 1);
        u.onerror = () => {
          if (voiceBar && !isListening) voiceBar.hidden = true;
        };
        window.speechSynthesis.speak(u);
      } catch (_) {
        if (voiceBar && !isListening) voiceBar.hidden = true;
      }
    };
    try { window.speechSynthesis.cancel(); } catch (_) {}
    playNext(0);
  }

  async function speak(text, forceLang) {
    if (!voiceOut) return;
    const targetLang = forceLang || lang;
    const cleaned = normalizeForSpeech(text, targetLang);
    if (!cleaned) return;

    stopSpeaking();
    const myJob = ++speechJobId;

    // 1. Try Indic Parler-TTS (Sunita / Divya / Mary) if custom Space is configured
    const usedIndic = await tryIndicParlerTTS(cleaned, targetLang, myJob);
    if (usedIndic || myJob !== speechJobId) return;

    // 2. Instant zero-cost fallback to sentence-chunked Neural browser TTS
    speakNativeChunks(splitSpeechChunks(cleaned), targetLang, myJob);
  }

  /* ── Free Speech-to-Text Microphone Engine ─────────────────────────────── */
  function stopListening() {
    isListening = false;
    micBtn?.classList.remove('listening');
    if (recognition) {
      try { recognition.stop(); } catch (_) {}
      recognition = null;
    }
    if (voiceBar) voiceBar.hidden = true;
  }

  function toggleListening() {
    if (isListening) {
      stopListening();
      return;
    }
    if (!SpeechRec) {
      const msg = lang === 'mr'
        ? 'माईक इनपुटसाठी Chrome किंवा Edge ब्राउझर वापरा. तुम्ही खाली टाइप करू शकता — आवाज सुरू असल्यास केली बोलून उत्तर देईल.'
        : lang === 'hi'
          ? 'माइक इनपुट के लिए Chrome या Edge ब्राउज़र इस्तेमाल करें। आप नीचे टाइप कर सकते हैं — आवाज़ चालू होने पर केली बोलकर जवाब देगी।'
          : 'Voice input requires Chrome or Edge. You can type below and I will still speak my replies whenever Voice ON is enabled.';
      addBotMsg(msg);
      return;
    }
    stopSpeaking();
    try {
      recognition = new SpeechRec();
      recognition.lang = lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      isListening = true;
      micBtn?.classList.add('listening');
      if (voiceBar) {
        voiceBarTxt.textContent = UI[lang].listening;
        voiceBar.hidden = false;
      }

      let finalTranscript = '';
      recognition.onresult = ev => {
        let interim = '';
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const t = ev.results[i][0].transcript;
          if (ev.results[i].isFinal) finalTranscript += t;
          else interim += t;
        }
        if (inputEl) inputEl.value = (finalTranscript || interim).trim();
      };
      recognition.onerror = ev => {
        stopListening();
        if (ev.error === 'not-allowed') {
          const msg = lang === 'mr'
            ? 'ब्राउझरने माईक परवानगी रोखली आहे. अॅड्रेस बारमधून माईक सुरू करा किंवा खाली टाइप करा.'
            : lang === 'hi'
              ? 'ब्राउज़र ने माइक अनुमति रोक दी है। एड्रेस बार से माइक चालू करें या नीचे टाइप करें।'
              : 'Microphone access was blocked by the browser. Allow mic permission in the address bar, or type your message below.';
          addBotMsg(msg);
        }
      };
      recognition.onend = () => {
        const spoken = (finalTranscript || inputEl.value || '').trim();
        stopListening();
        if (spoken) {
          inputEl.value = '';
          handleUserMessage(spoken, true);
        }
      };
      recognition.start();
    } catch (_) {
      stopListening();
    }
  }

  /* ── Safe DOM Message Rendering (Zero Untrusted innerHTML) ─────────────── */
  function appendMsg(role, text, actions) {
    const wrap = document.createElement('div');
    wrap.className = `pk-ai-msg ${role}`;
    const p = document.createElement('div');
    p.style.whiteSpace = 'pre-line';
    p.textContent = text;
    wrap.appendChild(p);

    if (actions && actions.length) {
      const row = document.createElement('div');
      row.className = 'pk-ai-act-row';
      actions.forEach(a => {
        if (a.href) {
          const link = document.createElement('a');
          link.className = `button btn-mini${a.primary ? ' primary' : ''}`;
          link.href = a.href;
          if (a.external) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
          link.textContent = a.label;
          row.appendChild(link);
        } else if (a.onClick) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `btn-mini${a.primary ? ' primary' : ''}`;
          btn.textContent = a.label;
          btn.addEventListener('click', a.onClick);
          row.appendChild(btn);
        }
      });
      wrap.appendChild(row);
    }

    msgsEl.appendChild(wrap);
    msgsEl.scrollTop = msgsEl.scrollHeight;
    return wrap;
  }

  function addBotMsg(text, actions, speakText) {
    appendMsg('bot', text, actions);
    if (speakText !== false) speak(speakText || text);
  }

  /* ── Sanitized, Rate-Limited Direct AJAX Email Relay -> te.priyesh@gmail.com */
  function sanitizeField(val, maxLen) {
    return String(val || '')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .trim()
      .slice(0, maxLen);
  }

  async function sendDirectEmail(payload) {
    const now = Date.now();
    if (now - lastMailTs < 15000) return { ok: false, reason: 'cooldown' };
    const name = sanitizeField(payload.name, 100);
    const contact = sanitizeField(payload.contact, 120);
    const category = sanitizeField(payload.category || 'Website Enquiry', 120);
    const message = sanitizeField(payload.message, 2000);
    if (name.length < 2 || contact.length < 5 || message.length < 4) return { ok: false, reason: 'invalid' };

    try {
      const body = {
        _subject: `[Website Lead] ${category} — ${name}`,
        _template: 'table',
        _captcha: 'false',
        Name: name,
        Contact: contact,
        Category: category,
        Language: lang.toUpperCase(),
        Page: window.location.href.slice(0, 300),
        Message: message,
      };
      if (contact.includes('@')) body.email = contact;
      const res = await fetch(FORMSUBMIT_AJAX, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) return { ok: false, reason: 'network' };
      const data = await res.json().catch(() => ({}));
      const ok = data.success === 'true' || data.success === true || res.status === 200;
      if (ok) lastMailTs = Date.now();
      return { ok, reason: ok ? 'ok' : 'relay' };
    } catch (_) {
      return { ok: false, reason: 'network' };
    }
  }

  /* ── Multilingual In-Chat Enquiry Form ─────────────────────────────────── */
  function appendInlineEnquiryForm(prefillTopic) {
    const d = UI[lang];
    const card = document.createElement('form');
    card.className = 'pk-ai-msg bot pk-ai-inline-form';
    card.innerHTML = `
      <strong style="display:block;margin-bottom:4px;color:var(--text-strong)"></strong>
      <input type="text" name="name" required maxlength="80" />
      <input type="text" name="contact" required maxlength="100" />
      <textarea name="message" rows="2" required maxlength="800"></textarea>
      <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off" />
      <div class="pk-ai-act-row" style="margin-top:6px">
        <button type="submit" class="primary btn-mini"></button>
        <button type="button" class="btn-mini pk-wa-btn"></button>
      </div>
      <div class="mini muted pk-form-status" style="margin-top:6px" hidden></div>
    `;
    card.querySelector('strong').textContent = d.formTitle;
    card.querySelector('input[name="name"]').placeholder = d.formNamePh;
    card.querySelector('input[name="contact"]').placeholder = d.formContactPh;
    card.querySelector('textarea').placeholder = d.formMsgPh;
    card.querySelector('button[type="submit"]').textContent = d.formSend;
    card.querySelector('.pk-wa-btn').textContent = d.formWa;
    if (prefillTopic) card.querySelector('textarea').value = sanitizeField(prefillTopic, 400);

    const statusEl = card.querySelector('.pk-form-status');
    card.querySelector('.pk-wa-btn').addEventListener('click', () => {
      const fd = new FormData(card);
      const txt = `Hi Priyesh, Name: ${fd.get('name') || ''} | Contact: ${fd.get('contact') || ''} | Need: ${fd.get('message') || ''}`;
      window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(txt)}`, '_blank', 'noopener,noreferrer');
    });

    card.addEventListener('submit', async e => {
      e.preventDefault();
      const fd = new FormData(card);
      if (fd.get('_honey')) return;
      const btn = card.querySelector('button[type="submit"]');
      const name = String(fd.get('name') || '').trim();
      const contact = String(fd.get('contact') || '').trim();
      const message = String(fd.get('message') || '').trim();

      btn.disabled = true;
      btn.textContent = lang === 'mr' ? 'पाठवत आहे…' : lang === 'hi' ? 'भेज रहा है…' : 'Sending…';
      statusEl.hidden = false;
      statusEl.textContent = lang === 'mr'
        ? 'te.priyesh@gmail.com वर थेट पाठवत आहे…'
        : lang === 'hi'
          ? 'te.priyesh@gmail.com पर सीधे भेजा जा रहा है…'
          : 'Delivering directly to te.priyesh@gmail.com…';

      const res = await sendDirectEmail({ name, contact, category: `Ask Kelly (${pageKind})`, message });
      if (res.ok) {
        statusEl.style.color = '#34d399';
        statusEl.textContent = lang === 'mr'
          ? `तुमचा संदेश ${EMAIL} वर थेट पोहोचला आहे! प्रियेश लवकरच संपर्क साधतील.`
          : lang === 'hi'
            ? `आपका संदेश सीधे ${EMAIL} पर पहुँच गया है! प्रियेश जल्द ही जवाब देंगे।`
            : `Delivered directly to ${EMAIL}. Priyesh usually responds within a few hours.`;
        btn.textContent = lang === 'mr' ? 'पाठवले' : lang === 'hi' ? 'भेज दिया' : 'Sent';
        speak(statusEl.textContent);
      } else if (res.reason === 'cooldown') {
        statusEl.style.color = '#f59e0b';
        statusEl.textContent = lang === 'mr'
          ? 'कृपया दुसरा संदेश पाठवण्यापूर्वी १५ सेकंद थांबा.'
          : lang === 'hi'
            ? 'कृपया अगला संदेश भेजने से पहले 15 सेकंड प्रतीक्षा करें।'
            : 'Please wait 15 seconds before sending another enquiry.';
        btn.disabled = false;
        btn.textContent = d.formSend;
      } else {
        statusEl.style.color = '#f59e0b';
        statusEl.textContent = lang === 'mr'
          ? 'सध्या ईमेल सर्व्हरशी संपर्क होऊ शकला नाही. त्वरित संवादासाठी वरील WhatsApp बटण दाबा.'
          : lang === 'hi'
            ? 'अभी ईमेल रिले से संपर्क नहीं हो सका। तुरंत जवाब के लिए ऊपर WhatsApp बटन दबाएँ।'
            : 'Direct email relay could not be reached right now. Tap "WhatsApp Instead" above for instant delivery.';
        btn.disabled = false;
        btn.textContent = d.formSend;
      }
    });

    msgsEl.appendChild(card);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  /* ── Smart Trilingual Auto-Detector (Devanagari + Hinglish + Romanized Marathi) */
  function detectInputLang(raw) {
    const low = raw.toLowerCase();
    // Explicit language switch requests
    if (/\b(marathi|मराठी)\b/i.test(raw) && /(speak|talk|reply|madhe|bol|sang|बोल|सांग|मध्ये|मराठीत)/i.test(raw)) return 'mr';
    if (/\b(hindi|हिंदी)\b/i.test(raw) && /(speak|talk|reply|mein|me|bol|batao|बोल|बताओ|में)/i.test(raw)) return 'hi';
    if (/\b(english|अंग्रेजी|इंग्रजी)\b/i.test(raw) && /(speak|talk|reply|switch|in english)/i.test(raw)) return 'en';

    // Devanagari Marathi vs Hindi markers
    if (/[\u0900-\u097F]/.test(raw)) {
      if (/(आहे|आहेत|तुमच्या|तुम्ही|दरपत्रक|रुग्णालय|किती|कसे|करा|दंड|सांगा|पाहिजे|माहिती|गोपनीयता|मराठी|पाठवा|हॉस्पिटल)/.test(raw)) return 'mr';
      return 'hi';
    }
    // Romanized Marathi markers
    if (/\b(aahe|ahe|kiti|kasa|kase|sanga|tumcha|tumhi|dand|darpatrak|pahije|madhe|karaycha|namaskar)\b/i.test(low)) return 'mr';
    // Hinglish markers
    if (/\b(kitna|kaise|kya|hai|batao|chahiye|kharcha|jurmana|aspatal|bhejo|namaste|mein|aap|karna|banwana)\b/i.test(low)) return 'hi';
    return null;
  }

  function extractPreviewTarget(raw) {
    const m = raw.match(/(?:preview|demo|link|website)\s+(?:for|of)\s+([A-Za-z0-9\u0900-\u097F &'.-]{3,70})/i);
    if (!m) return null;
    const phrase = m[1].trim().replace(/[?.!]+$/, '');
    const parts = phrase.split(/\s+(?:in|at|,)\s+/i);
    return {
      name: (parts[0] || phrase).trim().slice(0, 70),
      city: (parts[1] || 'Pune, Maharashtra').trim().slice(0, 50),
    };
  }

  /* ── 100% Fluent Trilingual Conversational Brain (EN / MR / HI) ────────── */
  function buildReply(raw) {
    const detected = detectInputLang(raw);
    if (detected && detected !== lang) setLang(detected, false);

    // 0. Fluent Greetings & Introductions
    if (/^(hi|hello|hey|namaste|namaskar|नमस्कार|नमस्ते|who are you|your name|kelly|केली|kasa|kaise)\b/i.test(raw.trim())) {
      if (lang === 'mr') {
        return {
          text: 'नमस्कार! मी केली, प्रियेश कुलकर्णी यांची AI सहाय्यक आहे. मी तुम्हाला महाराष्ट्र बिल २०२६ रुग्णालय वेबसाइट्स, दंड मर्यादा, क्लिनिक डेमो लिंक, पेट्रोलियम ML, AI व्हॉइस रिसेप्शनिस्ट, दरपत्रक किंवा थेट ईमेल पाठवण्यासाठी मदत करू शकते. आज तुम्हाला कशाबद्दल माहिती हवी आहे?',
          actions: [
            { label: 'रुग्णालय नियम व दर ->', href: HC_REL_PATH },
            { label: 'थेट हॉस्पिटल डेमो', href: DEMO_REL_PATH, primary: true },
            { label: 'थेट ईमेल पाठवा', onClick: () => appendInlineEnquiryForm('') },
          ],
        };
      }
      if (lang === 'hi') {
        return {
          text: 'नमस्ते! मैं केली, प्रियेश कुलकर्णी की AI असिस्टेंट हूँ। मैं महाराष्ट्र बिल 2026 अस्पताल वेबसाइट, जुर्माना जानकारी, आपके क्लिनिक का लाइव डेमो लिंक, पेट्रोलियम ML, AI वॉइस रिसेप्शनिस्ट, पैकेज और सीधा ईमेल भेजने में आपकी पूरी मदद कर सकती हूँ। आज मैं आपकी क्या सहायता करूँ?',
          actions: [
            { label: 'अस्पताल नियम और दरें ->', href: HC_REL_PATH },
            { label: 'लाइव अस्पताल डेमो', href: DEMO_REL_PATH, primary: true },
            { label: 'सीधा ईमेल भेजें', onClick: () => appendInlineEnquiryForm('') },
          ],
        };
      }
      return {
        text: 'Hi! I am Kelly, Priyesh Kulkarni’s friendly multilingual AI assistant. I can help you in English, Hindi, or Marathi with Maharashtra Bill 2026 hospital websites, exact fine caps, custom clinic previews, Petroleum ML, AI Voice receptionists, INR/USD pricing, or sending a direct message to Priyesh. How can I help you today?',
        actions: [
          { label: 'Hospital Compliance ->', href: HC_REL_PATH },
          { label: 'Live Hospital Demo', href: DEMO_REL_PATH, primary: true },
          { label: 'Send Direct Enquiry', onClick: () => appendInlineEnquiryForm('') },
        ],
      };
    }

    // 1. Personalized Trilingual Hospital Preview Builder right inside chat
    const target = extractPreviewTarget(raw);
    if (target) {
      const qs = new URLSearchParams({ name: target.name, city: target.city, lang: lang === 'en' ? 'mr' : lang });
      const liveUrl = `${LIVE_ORIGIN}/hospital-demo.html?${qs.toString()}`;
      const localUrl = `${DEMO_REL_PATH}?${qs.toString()}`;
      if (lang === 'mr') {
        return {
          text: `${target.name} (${target.city}) साठी तुमची थेट त्रिभाषिक (मराठी, हिंदी व इंग्रजी) डेमो लिंक तयार आहे!\n${liveUrl}`,
          speak: `${target.name} साठी तुमची थेट त्रिभाषिक रुग्णालय डेमो लिंक तयार आहे. पाहण्यासाठी खालील बटण दाबा.`,
          actions: [
            { label: 'थेट डेमो उघडा ->', href: localUrl, primary: true },
            { label: 'लिंक कॉपी करा', onClick: () => { try { navigator.clipboard.writeText(liveUrl); } catch (_) {} } },
          ],
        };
      }
      if (lang === 'hi') {
        return {
          text: `${target.name} (${target.city}) के लिए आपका लाइव त्रिभाषी (मराठी, हिंदी और अंग्रेज़ी) डेमो लिंक तैयार है!\n${liveUrl}`,
          speak: `${target.name} के लिए लाइव त्रिभाषी अस्पताल डेमो लिंक तैयार है। देखने के लिए नीचे बटन दबाएँ।`,
          actions: [
            { label: 'लाइव डेमो खोलें ->', href: localUrl, primary: true },
            { label: 'लिंक कॉपी करें', onClick: () => { try { navigator.clipboard.writeText(liveUrl); } catch (_) {} } },
          ],
        };
      }
      return {
        text: `I built a live Maharashtra Bill 2026 trilingual preview for ${target.name} (${target.city}):\n${liveUrl}`,
        speak: `I just generated a live trilingual hospital preview for ${target.name}. Tap Open Live Preview to explore it.`,
        actions: [
          { label: 'Open Live Preview ->', href: localUrl, primary: true },
          { label: 'Copy Share URL', onClick: () => { try { navigator.clipboard.writeText(liveUrl); } catch (_) {} } },
        ],
      };
    }

    // 2. Direct Enquiry / Hire / Contact / Book / Email
    if (/\b(hire|contact|email|book|call|enquiry|inquiry|quote|whatsapp|phone|connect)\b/i.test(raw) || /(संपर्क|ईमेल|बुक|अपॉइंटमेंट|पाठवा|भेजें|bhejo)/i.test(raw)) {
      const txt = lang === 'mr'
        ? 'आनंदाने! खालील छोटा फॉर्म भरून तुम्ही थेट te.priyesh@gmail.com वर संदेश पाठवू शकता (ईमेल अॅप उघडण्याची गरज नाही) किंवा WhatsApp (+91 7030079638) वर लगेच संवाद साधू शकता.'
        : lang === 'hi'
          ? 'बिल्कुल! नीचे दिया गया छोटा फॉर्म भरकर आप सीधे te.priyesh@gmail.com पर संदेश भेज सकते हैं (कोई मेल ऐप पॉपअप नहीं) या WhatsApp (+91 7030079638) पर तुरंत बात कर सकते हैं।'
          : 'Happy to connect you with Priyesh! Fill out this quick card to send an email directly to te.priyesh@gmail.com (no mail app popup), or tap WhatsApp for a fast reply.';
      return { text: txt, showForm: true };
    }

    // 3. Site Navigation / Sitemap Helper
    if (/\b(sitemap|site map|navigate|pages|where|home|portfolio|links)\b/i.test(raw) || /(साइटमॅप|साइटमैप|पेज|मुख्य पृष्ठ)/i.test(raw)) {
      const txt = lang === 'mr'
        ? 'आमच्या वेबसाइटची संपूर्ण रचना (Site Map):\n• मुख्य पोर्टफोलिओ आणि ३ लाइव्ह इंजिनिअरिंग डेमो\n• महाराष्ट्र हॉस्पिटल कंप्लायन्स (स्व-तपासणी, दंड कॅल्क्युलेटर आणि प्रिव्ह्यू बिल्डर)\n• थेट त्रिभाषिक हॉस्पिटल डेमो (अॅडमिन दर संपादक, कलम ११ बिल अंदाज आणि डॉक्टर QR)'
        : lang === 'hi'
          ? 'हमारी वेबसाइट का संपूर्ण साइट मैप:\n• मुख्य पोर्टफोलियो और 3 लाइव इंजीनियरिंग डेमो\n• महाराष्ट्र अस्पताल अनुपालन (रेडीनेस क्विज़, जुर्माना कैलकुलेटर और प्रीव्यू बिल्डर)\n• लाइव त्रिभाषी अस्पताल डेमो (एडमिन रेट एडिटर, धारा 11 बिल अनुमानक और डॉक्टर QR)'
          : 'Here is our complete site map:\n• Home Portfolio & 3 Live Engineering Demos\n• Maharashtra Healthcare Compliance (Readiness Quiz, Penalty Checker & Preview Builder)\n• Live Trilingual Hospital Demo (Admin Rate Editor, Clause 11 Estimator & Doctor QR)';
      return {
        text: txt,
        actions: [
          { label: lang === 'mr' ? 'मुख्य पोर्टफोलिओ' : lang === 'hi' ? 'मुख्य पोर्टफोलियो' : 'Home Portfolio', href: HOME_REL_PATH },
          { label: lang === 'mr' ? 'हॉस्पिटल नियम' : lang === 'hi' ? 'अस्पताल नियम' : 'Healthcare Compliance', href: HC_REL_PATH, primary: true },
          { label: lang === 'mr' ? 'हॉस्पिटल डेमो' : lang === 'hi' ? 'अस्पताल डेमो' : 'Live Hospital Demo', href: DEMO_REL_PATH },
        ],
      };
    }

    // 4. Maharashtra Bill 2026 Penalties, Bed Count & DPDP Rules (100% Trilingual!)
    if (/\b(fine|penalty|penalties|bill 2026|clause 11|bed|beds|hospital|clinic|lab|diagnostic|dpdp|cert-in|qr|dand|jurmana|aspatal|privacy|consent)\b/i.test(raw) || /(दंड|जुर्माना|हॉस्पिटल|क्लिनिक|रुग्णालय|अस्पताल|दरपत्रक|गोपनीयता|संमती|सहमति|प्राइवेसी|बेड)/i.test(raw)) {
      if (/\b(dpdp|privacy|consent|cert-in|breach)\b/i.test(raw) || /(गोपनीयता|संमती|सहमति|प्राइवेसी)/i.test(raw)) {
        const txt = lang === 'mr'
          ? 'भारताच्या DPDP कायदा २०२३ आणि IT कायदा २००० नुसार, ऑनलाइन अपॉइंटमेंट फॉर्म असलेल्या प्रत्येक रुग्णालय वेबसाइटवर HTTPS एन्क्रिप्शन, स्पष्ट गोपनीयता सूचना, रुग्णाची लेखी/स्पष्ट संमती (Consent) आणि CERT-In ६ तासांचा सायबर सुरक्षा प्रोटोकॉल असणे आवश्यक आहे. प्रियेश यांनी बनवलेल्या प्रत्येक वेबसाइटमध्ये हे सर्व तयार असते.'
          : lang === 'hi'
            ? 'भारत के DPDP अधिनियम 2023 और IT अधिनियम 2000 के अनुसार, ऑनलाइन अपॉइंटमेंट फॉर्म वाली हर अस्पताल वेबसाइट पर HTTPS एन्क्रिप्शन, स्पष्ट प्राइवेसी नोटिस, मरीज़ की स्पष्ट सहमति और CERT-In 6 घंटे का साइबर रिपोर्टिंग प्रोटोकॉल आवश्यक है। प्रियेश की हर वेबसाइट में यह पूरी तरह शामिल रहता है।'
            : 'Under India’s DPDP Act, 2023 and IT Act, 2000, hospital websites collecting patient details must enforce HTTPS encryption, show a clear purpose notice, capture explicit consent before submission, and maintain a CERT-In 6-hour cyber incident reporting protocol. Every site Priyesh delivers includes this out of the box.';
        return {
          text: txt,
          actions: [
            { label: lang === 'mr' ? 'नियम पाहा ->' : lang === 'hi' ? 'नियम देखें ->' : 'Inspect Healthcare Spec ->', href: HC_REL_PATH },
            { label: lang === 'mr' ? 'DPDP फॉर्म डेमो' : lang === 'hi' ? 'DPDP फॉर्म डेमो' : 'Try DPDP Form Demo ->', href: `${DEMO_REL_PATH}#appointment`, primary: true },
          ],
        };
      }

      const rural = /\b(rural|gram|panchayat|village|scheduled)\b/i.test(raw) || /(ग्राम|ग्रामीण)/i.test(raw);
      const mult = rural ? 0.5 : 1;
      const bedsMatch = raw.match(/(\d{1,4})\s*[-]?\s*(?:bed|बेड)/i);
      const beds = bedsMatch ? Number(bedsMatch[1]) : null;
      const isLab = /\b(lab|pathology|diagnostic)\b/i.test(raw) || /(लॅब|लैब|पॅथॉलॉजी)/i.test(raw);
      const isClinic = /\b(clinic|opd|dental|day care)\b/i.test(raw) || /(क्लिनिक|क्लीनिक)/i.test(raw);

      let specific = '';
      if (beds !== null) {
        const [miss, over, pkg] = beds <= 30 ? [10000, 20000, '₹29,999'] : beds <= 100 ? [17500, 35000, '₹55,000+'] : [25000, 50000, '₹85,000+'];
        const mF = (miss * mult).toLocaleString('en-IN');
        const oF = (over * mult).toLocaleString('en-IN');
        specific = lang === 'mr'
          ? `${beds} बेडच्या हॉस्पिटलसाठी: वेबसाइट/दरपत्रक नसल्यास कमाल ₹${mF} दंड आणि जादा शुल्क/तपशीलवार बिल नसल्यास कमाल ₹${oF} दंड लागू शकतो. यासाठी संपूर्ण त्रिभाषिक वेबसाइट पॅकेज ${pkg} मध्ये ४८ ते ७२ तासांत तयार होते.`
          : lang === 'hi'
            ? `${beds} बेड वाले अस्पताल के लिए: वेबसाइट या रेट कार्ड न होने पर अधिकतम ₹${mF} और अधिक शुल्क या विस्तृत बिल न देने पर अधिकतम ₹${oF} तक जुर्माना हो सकता है। इसके लिए पूरा त्रिभाषी वेबसाइट पैकेज ${pkg} में 48 से 72 घंटे में तैयार हो जाता है।`
            : `For a ${beds}-bed hospital: missing website/rate display cap is up to ₹${mF}; overcharging or no itemised bill cap is up to ₹${oF}. Recommended turnkey package: ${pkg} (delivered in 48–72 hours).`;
      } else if (isLab) {
        const mF = (5000 * mult).toLocaleString('en-IN');
        const oF = (10000 * mult).toLocaleString('en-IN');
        specific = lang === 'mr'
          ? `पॅथॉलॉजी लॅब / डायग्नोस्टिक सेंटरसाठी कमाल ₹${mF} (वेबसाइट नसल्यास) ते ₹${oF} (बिलिंग त्रुटी) दंड मर्यादा आहे. पूर्ण त्रिभाषिक लॅब वेबसाइट ₹14,999 मध्ये २४ ते ४८ तासांत तयार होते.`
          : lang === 'hi'
            ? `पैथोलॉजी लैब या डायग्नोस्टिक सेंटर के लिए ₹${mF} (वेबसाइट न होने पर) से ₹${oF} (बिलिंग उल्लंघन) तक जुर्माना सीमा है। पूरी त्रिभाषी लैब वेबसाइट ₹14,999 में 24 से 48 घंटे में लाइव हो जाती है।`
            : `For a Pathology Lab / Diagnostic Centre: missing rate website cap is up to ₹${mF}; overcharging/no itemised bill cap is up to ₹${oF}. Complete trilingual lab setup: ₹14,999 (24–48 hours).`;
      } else if (isClinic) {
        const mF = (2500 * mult).toLocaleString('en-IN');
        const oF = (5000 * mult).toLocaleString('en-IN');
        specific = lang === 'mr'
          ? `क्लिनिक / ओपीडी / डे-केअरसाठी कमाल ₹${mF} (वेबसाइट नसल्यास) ते ₹${oF} (जादा शुल्क / बिल नसल्यास) दंड मर्यादा आहे. तुमची मराठी-हिंदी-इंग्रजी क्लिनिक वेबसाइट फक्त ₹12,999 मध्ये २४ तासांत सुरू होते.`
          : lang === 'hi'
            ? `क्लिनिक या OPD के लिए ₹${mF} (वेबसाइट न होने पर) से ₹${oF} (अधिक शुल्क या बिल न देने पर) तक जुर्माना सीमा है। आपकी मराठी-हिंदी-अंग्रेज़ी क्लिनिक वेबसाइट मात्र ₹12,999 में 24 घंटे में तैयार हो जाती है।`
            : `For a Clinic / OPD / Day Care: missing rate website cap is up to ₹${mF}; overcharging/no itemised bill cap is up to ₹${oF}. Complete starter website: ₹12,999 (24 hours).`;
      }

      const summary = specific || (lang === 'mr'
        ? 'महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट्स बिल २०२६ (दोन्ही सभागृहांत मंजूर; गॅझेट अधिसूचनेनंतर अंमलबजावणी) नुसार:\n• क्लिनिक: ₹2,500 ते ₹5,000 दंड | वेबसाइट ₹12,999 (२४ तास)\n• लॅब: ₹5,000 ते ₹10,000 दंड | वेबसाइट ₹14,999\n• ३० बेडपर्यंत हॉस्पिटल: ₹10,000 ते ₹20,000 दंड | वेबसाइट ₹29,999\n• ३१–१०० बेड: ₹17,500–₹35,000 | १००+ बेड: ₹25,000–₹50,000\n(ग्रामपंचायत व अनुसूचित क्षेत्रात कमाल मर्यादा निम्मी.)'
        : lang === 'hi'
          ? 'महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट्स बिल 2026 (दोनों सदनों में पारित; राजपत्र अधिसूचना पर लागू) के तहत:\n• क्लिनिक: ₹2,500 से ₹5,000 जुर्माना | वेबसाइट ₹12,999 (24 घंटे)\n• पैथोलॉजी लैब: ₹5,000 से ₹10,000 | वेबसाइट ₹14,999\n• 30 बेड तक अस्पताल: ₹10,000 से ₹20,000 | वेबसाइट ₹29,999\n• 31–100 बेड: ₹17,500–₹35,000 | 100+ बेड: ₹25,000–₹50,000\n(ग्राम पंचायत/अनुसूचित क्षेत्र में सीमा आधी।)'
          : 'Maharashtra Clinical Establishments Bill, 2026 (passed both Houses; enforced upon Official Gazette notification) requires readable HTML rates in Marathi, Hindi & English + Doctor QR codes + DPDP HTTPS consent:\n• Clinic: up to ₹2,500 / ₹5,000 fine -> Website ₹12,999 (24h)\n• Lab: up to ₹5,000 / ₹10,000 fine -> Website ₹14,999\n• Hospital (<=30 beds): up to ₹10,000 / ₹20,000 -> Website ₹29,999\n• 31–100 beds: ₹17,500 / ₹35,000 | 100+ beds: ₹25,000 / ₹50,000\n(Half limits in Gram Panchayat / Scheduled Areas.)');

      return {
        text: summary,
        actions: [
          { label: lang === 'mr' ? 'थेट हॉस्पिटल डेमो ->' : lang === 'hi' ? 'लाइव अस्पताल डेमो ->' : 'Live Hospital Demo ->', href: DEMO_REL_PATH, primary: true },
          { label: lang === 'mr' ? 'स्व-तपासणी क्विझ' : lang === 'hi' ? 'रेडीनेस क्विज़' : 'Readiness Quiz', href: `${HC_REL_PATH}#readiness` },
          { label: lang === 'mr' ? 'थेट ईमेल पाठवा' : lang === 'hi' ? 'सीधा ईमेल भेजें' : 'Send Direct Enquiry', onClick: () => appendInlineEnquiryForm('Maharashtra Bill 2026 Website Compliance') },
        ],
      };
    }

    // 5. Pricing / Packages (INR & USD — 100% Trilingual)
    if (/\b(prices?|pricing|costs?|fees?|rates?|packages?|budget|how much|inr|usd|dollars?|rupees?|kharcha|kimmat)\b/i.test(raw) || /(दर|किंमत|कीमत|पैकेज|पॅकेजेस|खर्च)/i.test(raw)) {
      const txt = lang === 'mr'
        ? 'स्पष्ट निश्चित दर (५०% सुरुवातीला, ५०% लाइव्ह वेबसाइट तपासल्यानंतर):\n• क्लिनिक कंप्लायन्स वेबसाइट: ₹12,999 (२४ ते ४८ तास)\n• पॅथॉलॉजी लॅब वेबसाइट: ₹14,999\n• हॉस्पिटल (३० बेडपर्यंत) / कस्टम वेब अॅप: ₹29,999\n• एंटरप्राइझ + २४×७ AI फोन रिसेप्शनिस्ट: ₹65,000+\n• आंतरराष्ट्रीय क्लायंट्स (USD): $750 बग फिक्स | $1,500–$2,500 AI/वेब स्प्रिंट | $4,000 संपूर्ण MVP.'
        : lang === 'hi'
          ? 'पारदर्शी निश्चित पैकेज (50% शुरू में, 50% लाइव साइट जांचने के बाद):\n• क्लिनिक वेबसाइट: ₹12,999 (24 से 48 घंटे)\n• पैथोलॉजी लैब वेबसाइट: ₹14,999\n• अस्पताल (30 बेड तक) / वेब ऐप: ₹29,999\n• एंटरप्राइज + 24x7 AI फोन रिसेप्शनिस्ट: ₹65,000+\n• अंतर्राष्ट्रीय प्रोजेक्ट्स (USD): $750 बग फिक्स | $1,500–$2,500 AI/वेब स्प्रिंट | $4,000 फुल MVP।'
          : 'Transparent fixed-price packages (50% advance, 50% after testing live delivery):\n• India Healthcare & Web (INR): Clinic Starter ₹12,999 (24–48h) · Lab ₹14,999 · Hospital (<=30 beds) or Full-Stack Sprint ₹29,999 · Enterprise + 24/7 AI Voice Desk ₹65,000+\n• Global Engineering (USD): Express Bug Rescue & Audit $750 (24–48h) · Production Rescue / Voice AI Build $1,500–$2,500 (3–7d) · Full SaaS / Scientific ML MVP $4,000 (10–14d).';
      return {
        text: txt,
        actions: [
          { label: lang === 'mr' ? 'थेट ईमेल पाठवा ->' : lang === 'hi' ? 'सीधा ईमेल भेजें ->' : 'Send Direct Enquiry ->', primary: true, onClick: () => appendInlineEnquiryForm('Pricing & Scope Enquiry') },
          { label: 'WhatsApp +91 7030079638', href: `https://wa.me/${WHATSAPP_NUM}`, external: true },
        ],
      };
    }

    // 6. Petroleum & Scientific ML (100% Trilingual)
    if (/\b(petroleum|oil|gas|drilling|rop|reservoir|well|mud|geothermal|sciml|scientific|phd|mit-wpu|energy)\b/i.test(raw) || /(पेट्रोलियम|ड्रिलिंग|ऊर्जा|संशोधन)/i.test(raw)) {
      const actions = [
        { label: lang === 'mr' ? 'GitHub प्रकल्प ->' : lang === 'hi' ? 'GitHub प्रोजेक्ट्स ->' : 'Energy GitHub Repos ->', href: 'https://github.com/priyeshskulkarni?tab=repositories', external: true },
        { label: lang === 'mr' ? 'थेट ईमेल पाठवा' : lang === 'hi' ? 'सीधा ईमेल भेजें' : 'Consult on SciML', onClick: () => appendInlineEnquiryForm('Petroleum / Energy Scientific ML') },
      ];
      if (document.getElementById('demoPetroModal')) {
        actions.unshift({ label: lang === 'mr' ? 'ड्रिलिंग ROP डेमो उघडा' : lang === 'hi' ? 'ड्रिलिंग ROP डेमो खोलें' : 'Launch Drilling ROP Demo', primary: true, onClick: () => { setOpen(false); document.querySelector('[data-open-demo="petroleum"]')?.click(); } });
      }
      const txt = lang === 'mr'
        ? 'प्रियेश हे MIT-WPU, पुणे येथे संगणक शास्त्र (Ph.D.) संशोधक आहेत. ते पेट्रोलियम तंत्रज्ञान आणि Scientific Machine Learning मध्ये तज्ज्ञ आहेत — फिजिक्स-आधारित ड्रिलिंग ROP व मड-विंडो मॉडेलिंग, वेल-लॉग विश्लेषण आणि PyTorch/Python/C++ सिम्युलेशन (८ पब्लिक GitHub प्रकल्प).'
        : lang === 'hi'
          ? 'प्रियेश MIT-WPU, पुणे में कंप्यूटर साइंस के Ph.D. शोधकर्ता हैं और पेट्रोलियम टेक्नोलॉजी व साइंटिफिक मशीन लर्निंग के विशेषज्ञ हैं — फिजिक्स-आधारित ड्रिलिंग ROP और मड-विंडो मॉडलिंग, वेल-लॉग एनालिटिक्स और PyTorch/Python/C++ पाइपलाइन (8 पब्लिक GitHub प्रोजेक्ट्स)।'
          : 'Priyesh is a Ph.D. Computer Science researcher at MIT-WPU, Pune specializing in Petroleum Technology & Scientific Machine Learning: physics-informed drilling ROP and mud-window modeling, well-log analytics, reservoir optimization, and reproducible Python/PyTorch/C++ pipelines (8 public GitHub repositories).';
      return { text: txt, actions };
    }

    // 7. Voice AI / Multi-Agent / Twilio / Demos (100% Trilingual)
    if (/\b(voice|twilio|phone|receptionist|agent|multi-agent|chatbot|llm|ai|automation|barge|revenue_os|demo|demos)\b/i.test(raw) || /(व्हॉइस|वॉइस|रिसेप्शनिस्ट|एआय|डेमो)/i.test(raw)) {
      const actions = [
        { label: lang === 'mr' ? 'AI प्रकल्प विचारा' : lang === 'hi' ? 'AI प्रोजेक्ट पूछें' : 'Scope AI Build', onClick: () => appendInlineEnquiryForm('AI Agent / Voice AI System') },
      ];
      if (document.getElementById('demoVoiceModal')) {
        actions.unshift({ label: lang === 'mr' ? 'व्हॉइस AI सिम्युलेटर' : lang === 'hi' ? 'वॉइस AI सिम्युलेटर' : 'Launch Voice AI Simulator', primary: true, onClick: () => { setOpen(false); document.querySelector('[data-open-demo="voice"]')?.click(); } });
      }
      if (document.getElementById('demoShipcheckModal')) {
        actions.push({ label: 'shipcheck Demo', onClick: () => { setOpen(false); document.querySelector('[data-open-demo="shipcheck"]')?.click(); } });
      }
      if (document.getElementById('demoPetroModal')) {
        actions.push({ label: 'Drilling ROP Demo', onClick: () => { setOpen(false); document.querySelector('[data-open-demo="petroleum"]')?.click(); } });
      }
      const txt = lang === 'mr'
        ? 'प्रियेश २४×७ AI फोन रिसेप्शनिस्ट (Twilio ConversationRelay — त्वरित उत्तर, संभाषणादरम्यान मध्येच थांबवण्याची सोय आणि सुरक्षित अपॉइंटमेंट बुकिंग) आणि मल्टी-एजंट ऑटोमेशन सॉफ्टवेअर (Revenue_OS) तयार करतात.'
        : lang === 'hi'
          ? 'प्रियेश 24x7 AI फोन रिसेप्शनिस्ट (Twilio ConversationRelay — तुरंत जवाब, बीच में बात काटने की सुविधा और सुरक्षित SQLite अपॉइंटमेंट बुकिंग) तथा मल्टी-एजेंट ऑटोमेशन सॉफ्टवेयर (Revenue_OS) बनाते हैं।'
          : 'Priyesh engineers production AI systems including 24/7 Twilio ConversationRelay Voice Receptionists (sub-second streaming replies, natural barge-in interrupts, grounded FAQs, atomic SQLite appointment locking, 96/96 tests) and multi-agent desktop automation systems (Revenue_OS).';
      return { text: txt, actions };
    }

    // 8. shipcheck / Security / Software / Web / Stack / About (100% Trilingual)
    if (/\b(shipcheck|audit|security|hack|safe|csp|bug|rescue|python|fastapi|typescript|react|next|kotlin|android|aws|docker|kubernetes|stack|software|web|saas|resume|cv|who is|about|priyesh)\b/i.test(raw) || /(सॉफ्टवेअर|सॉफ्टवेयर|सुरक्षा|ऑडिट|वेबसाइट|प्रियेश)/i.test(raw)) {
      const actions = [
        { label: 'shipcheck Repo ->', href: 'https://github.com/priyeshskulkarni/shipcheck', external: true },
        { label: lang === 'mr' ? 'रिझ्युमे PDF' : lang === 'hi' ? 'रिज्यूमे PDF' : 'Download Resume', href: pageKind === 'home' ? (document.querySelector('.resume-button')?.getAttribute('href') || 'assets/resume.pdf') : 'assets/resume.pdf' },
        { label: lang === 'mr' ? 'थेट ईमेल पाठवा' : lang === 'hi' ? 'सीधा ईमेल भेजें' : 'Send Enquiry', onClick: () => appendInlineEnquiryForm('Software / Web / Security Audit') },
      ];
      if (document.getElementById('demoShipcheckModal')) {
        actions.unshift({ label: 'Launch shipcheck Live', primary: true, onClick: () => { setOpen(false); document.querySelector('[data-open-demo="shipcheck"]')?.click(); } });
      }
      const txt = lang === 'mr'
        ? 'प्रियेश शैलेश कुलकर्णी (पुणे) हे AWS-प्रमाणित फुल-स्टॅक व AI इंजिनिअर आणि संगणक शास्त्र Ph.D. संशोधक आहेत. मुख्य तंत्रज्ञान: Python, FastAPI, TypeScript, React, Next.js, Kotlin Android, PyTorch, Docker, AWS आणि ओपन-सोर्स shipcheck सिक्युरिटी ऑडिटर. ही वेबसाइट HTTPS, कडक CSP सुरक्षा आणि झिरो ट्रॅकर्ससह पूर्णतः सुरक्षित आहे.'
        : lang === 'hi'
          ? 'प्रियेश शैलेश कुलकर्णी (पुणे) एक AWS-सर्टिफाइड फुल-स्टैक व AI इंजीनियर और कंप्यूटर साइंस Ph.D. शोधकर्ता हैं। मुख्य तकनीक: Python, FastAPI, TypeScript, React, Next.js, Kotlin Android, PyTorch, Docker, AWS और ओपन-सोर्स shipcheck सिक्योरिटी ऑडिटर। यह वेबसाइट HTTPS, सख्त CSP सुरक्षा और ज़ीरो ट्रैकर्स के साथ सुरक्षित है।'
          : 'Priyesh Shailesh Kulkarni (Pune, India) is an AWS-Certified Full-Stack & AI Engineer and Ph.D. CS researcher. Core stack: Python, FastAPI, TypeScript, React, Next.js, Kotlin Android, PyTorch, Docker, Kubernetes, Terraform, PostgreSQL, and AWS. Open-source author of shipcheck (27/27 tests, green CI), with strict CSP and HTTPS security.';
      return { text: txt, actions };
    }

    // 9. Friendly Trilingual Fallback
    return {
      text: lang === 'mr'
        ? 'मी केली आहे — मी तुम्हाला या सर्व विषयांत मदत करू शकते:\n• महाराष्ट्र हॉस्पिटल बिल २०२६ दंड आणि त्रिभाषिक वेबसाइट\n• तुमच्या क्लिनिकसाठी थेट डेमो लिंक ("Preview for [Clinic Name]")\n• पेट्रोलियम ML, AI व्हॉइस रिसेप्शनिस्ट, सॉफ्टवेअर व वेब डेव्हलपमेंट\n• दर (₹ / $) किंवा थेट ईमेल पाठवणे.'
        : lang === 'hi'
          ? 'मैं केली हूँ — मैं इन सभी विषयों में आपकी मदद कर सकती हूँ:\n• महाराष्ट्र अस्पताल बिल 2026 जुर्माना और त्रिभाषी वेबसाइट\n• अपने क्लिनिक के लिए लाइव डेमो लिंक ("Preview for [Clinic Name]")\n• पेट्रोलियम ML, AI वॉइस रिसेप्शनिस्ट, सॉफ्टवेयर और वेब डेवलपमेंट\n• कीमत (₹ / $) या सीधा ईमेल भेजना।'
          : 'I am Kelly, and I can help in English, Hindi, or Marathi with anything across Priyesh’s work:\n• Maharashtra Bill 2026 hospital websites, exact fine caps & DPDP consent\n• Instant personalized clinic preview (try: "Preview for Apex Clinic Pune")\n• Petroleum & Scientific ML, AI/Voice receptionists, shipcheck audits & Full-Stack Web\n• Transparent INR / USD pricing or sending a direct email to te.priyesh@gmail.com.',
      actions: [
        { label: lang === 'mr' ? 'थेट ईमेल पाठवा ->' : lang === 'hi' ? 'सीधा ईमेल भेजें ->' : 'Send Direct Enquiry ->', primary: true, onClick: () => appendInlineEnquiryForm(raw) },
        { label: lang === 'mr' ? 'हॉस्पिटल नियम पेज' : lang === 'hi' ? 'अस्पताल नियम पेज' : 'Hospital Compliance Page', href: HC_REL_PATH },
      ],
    };
  }

  async function handleUserMessage(text, fromVoice) {
    const clean = String(text || '').trim();
    if (!clean) return;
    stopSpeaking();
    appendMsg('user', clean);

    if (typeof window.PK_ASSISTANT_API === 'string' && window.PK_ASSISTANT_API.startsWith('https://')) {
      try {
        const r = await fetch(window.PK_ASSISTANT_API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: clean, lang, page: pageKind }),
        });
        if (r.ok) {
          const j = await r.json();
          if (j && j.reply) {
            addBotMsg(String(j.reply));
            return;
          }
        }
      } catch (_) {}
    }

    const res = buildReply(clean);
    setTimeout(() => {
      addBotMsg(res.text, res.actions, res.speak || res.text);
      if (res.showForm) appendInlineEnquiryForm();
    }, fromVoice ? 110 : 160);
  }

  /* ── Language & UI State Sync ──────────────────────────────────────────── */
  function renderChips() {
    if (!chipsEl) return;
    chipsEl.innerHTML = '';
    const list = pageKind === 'home' ? UI[lang].chipsHome : UI[lang].chipsHC;
    list.forEach(label => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pk-ai-chip';
      b.textContent = label;
      b.addEventListener('click', () => handleUserMessage(label, false));
      chipsEl.appendChild(b);
    });
  }

  function setLang(next, announce) {
    lang = UI[next] ? next : 'en';
    document.querySelectorAll('[data-ai-lang]').forEach(b => {
      b.classList.toggle('active', b.dataset.aiLang === lang);
    });
    const d = UI[lang];
    document.getElementById('pkAiFabText').textContent = d.fab;
    document.getElementById('pkAiTitle').textContent = d.title;
    document.getElementById('pkAiSub').textContent = d.sub;
    inputEl.placeholder = d.placeholder;
    voiceLbl.textContent = voiceOut ? d.voiceOn : d.voiceOff;
    renderChips();
    if (announce && msgsEl.children.length) {
      const msg = lang === 'mr'
        ? 'भाषा मराठी केली आहे. आता तुम्ही केलीशी मराठीत सहज बोलू किंवा टाइप करू शकता.'
        : lang === 'hi'
          ? 'भाषा हिंदी सेट कर दी गई है। अब आप केली से हिंदी में आराम से बात या टाइप कर सकते हैं।'
          : 'Switched to English! Feel free to type or tap the microphone to talk with me.';
      addBotMsg(msg);
    }
  }

  function setOpen(next) {
    isOpen = Boolean(next);
    panel.hidden = !isOpen;
    fab.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      if (!msgsEl.children.length) {
        const greet = pageKind === 'demo'
          ? UI[lang].welcomeDemo
          : pageKind === 'healthcare'
            ? UI[lang].welcomeHC
            : UI[lang].welcomeHome;
        addBotMsg(greet, null, true);
      }
      setTimeout(() => inputEl?.focus(), 60);
    } else {
      stopListening();
      stopSpeaking();
    }
  }

  fab.addEventListener('click', () => setOpen(!isOpen));
  document.getElementById('pkAiClose').addEventListener('click', () => setOpen(false));
  micBtn.addEventListener('click', toggleListening);
  stopVoiceBtn.addEventListener('click', () => { stopListening(); stopSpeaking(); });

  voiceBtn.addEventListener('click', () => {
    voiceOut = !voiceOut;
    voiceBtn.classList.toggle('active', voiceOut);
    voiceBtn.setAttribute('aria-pressed', String(voiceOut));
    voiceLbl.textContent = voiceOut ? UI[lang].voiceOn : UI[lang].voiceOff;
    if (!voiceOut) stopSpeaking();
  });

  document.querySelectorAll('[data-ai-lang]').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.aiLang, true));
  });

  formEl.addEventListener('submit', e => {
    e.preventDefault();
    const val = (inputEl.value || '').trim();
    if (!val) return;
    inputEl.value = '';
    handleUserMessage(val, false);
  });

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen) setOpen(false);
  });

  window.PKDirectMail = {
    send: async payload => (await sendDirectEmail(payload)).ok,
    sendDetailed: sendDirectEmail,
    email: EMAIL,
  };
  window.KELLY_TTS_PROFILES = INDIC_PARLER_PROFILES;

  setLang(lang, false);
})();
