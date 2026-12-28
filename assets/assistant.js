/* Ask Kelly — ₹0 Cost Two-Way Voice + Text ("Talk-Back") Website Assistant
 * Runs 100% client-side across index.html, healthcare.html, and hospital-demo.html.
 * Features:
 * - Warm, friendly professional voice selection (Web Speech Synthesis: en-IN / mr-IN / hi-IN)
 * - Free Speech-to-Text microphone input (Web Speech Recognition) with barge-in stop
 * - Full coverage: Maharashtra Bill 2026 & DPDP Act, dynamic fine calculator, live clinic
 *   preview link builder, Petroleum/SciML, AI/Voice Agents, shipcheck/Software, Web/Mobile,
 *   INR/USD pricing, homepage demo triggers, site navigation, and rate-limited AJAX email
 *   delivery straight to te.priyesh@gmail.com (zero mailto popup, zero exposed secrets).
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
  let lastMailTs = 0;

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
      sub: 'Friendly Voice & Chat · EN / मराठी / हिंदी',
      placeholder: 'Ask Kelly anything or tap the mic to talk…',
      voiceOn: 'Voice ON',
      voiceOff: 'Muted',
      listening: 'Kelly is listening… speak now',
      speaking: 'Kelly is speaking… tap Mute or send to interrupt',
      welcomeHome: 'Hi there! I am Kelly, Priyesh Kulkarni’s AI assistant. Feel free to type or tap the mic to talk with me — I can help with Maharashtra Bill 2026 hospital websites, Petroleum ML, AI & Voice receptionists, software audits, INR/USD pricing, or send a direct enquiry to Priyesh.',
      welcomeHC: 'Hi, I am Kelly! Ask me about Maharashtra Clinical Establishments Bill 2026 fines by bed count, Marathi/Hindi/English rate cards, DPDP Act consent, pricing — or say "Preview for [Clinic Name]" and I will build a live demo link for you.',
      welcomeDemo: 'Hi, I am Kelly! You are exploring our live Maharashtra Bill 2026 Hospital Demo. Ask me about Clause 11 rate cards, Doctor QR verification, or how Priyesh can launch this for your hospital in 24–48 hours.',
      chipsHome: [
        'Pricing (₹ / $)',
        'Hospital Bill 2026 fines',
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
    },
    mr: {
      fab: 'केलीला विचारा',
      title: 'केली · AI सहाय्यक',
      sub: 'मोफत व्हॉइस आणि चॅट · EN / मराठी / हिंदी',
      placeholder: 'केलीला मराठीत विचारा किंवा माईक दाबून बोला…',
      voiceOn: 'आवाज सुरू',
      voiceOff: 'म्यूट',
      listening: 'केली ऐकत आहे… आता बोला',
      speaking: 'केली बोलत आहे… थांबवण्यासाठी म्यूट दाबा',
      welcomeHome: 'नमस्कार! मी केली, प्रियेश कुलकर्णी यांची AI सहाय्यक आहे. महाराष्ट्र रुग्णालय वेबसाइट बिल २०२६, पेट्रोलियम ML, AI व्हॉइस रिसेप्शनिस्ट, सॉफ्टवेअर किंवा दरांबद्दल विचारा, किंवा थेट माईक दाबून बोला.',
      welcomeHC: 'नमस्कार! मी केली आहे. महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट्स बिल २०२६ दंड, मराठी/हिंदी/इंग्रजी दरपत्रक, डॉक्टर QR कोड, DPDP संमती किंवा मोफत डेमो लिंकबद्दल विचारा.',
      welcomeDemo: 'नमस्कार! मी केली आहे. हा महाराष्ट्र बिल २०२६ त्रिभाषिक रुग्णालय डेमो आहे. २४–४८ तासांत तुमच्या रुग्णालयासाठी अशी वेबसाइट कशी सुरू करायची ते विचारा.',
      chipsHome: [
        'दर व पॅकेजेस (₹ / $)',
        '३० बेड हॉस्पिटल दंड',
        'Preview for Apex Clinic Pune',
        'थेट ईमेल पाठवा',
      ],
      chipsHC: [
        'क्लिनिकसाठी दंड किती?',
        'Preview for Sahyadri Clinic Pune',
        'दर (₹12,999 पासून)',
        'थेट ईमेल पाठवा',
      ],
    },
    hi: {
      fab: 'केली से पूछें',
      title: 'केली · AI असिस्टेंट',
      sub: 'फ्री वॉइस और चैट · EN / मराठी / हिंदी',
      placeholder: 'केली से हिंदी में पूछें या माइक दबाकर बोलें…',
      voiceOn: 'आवाज़ चालू',
      voiceOff: 'म्यूट',
      listening: 'केली सुन रही है… अब बोलें',
      speaking: 'केली बोल रही है… रोकने के लिए म्यूट दबाएँ',
      welcomeHome: 'नमस्ते! मैं केली, प्रियेश कुलकर्णी की AI असिस्टेंट हूँ। महाराष्ट्र अस्पताल वेबसाइट बिल 2026, पेट्रोलियम ML, AI वॉइस रिसेप्शनिस्ट, सॉफ्टवेयर या कीमत के बारे में पूछें, या माइक दबाकर सीधे बात करें।',
      welcomeHC: 'नमस्ते! मैं केली हूँ। महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट्स बिल 2026 जुर्माना, मराठी/हिंदी/अंग्रेज़ी रेट कार्ड, डॉक्टर QR कोड, DPDP सहमति या फ्री डेमो लिंक के बारे में पूछें।',
      welcomeDemo: 'नमस्ते! मैं केली हूँ। आप महाराष्ट्र बिल 2026 त्रिभाषी अस्पताल डेमो देख रहे हैं। अपने क्लिनिक या अस्पताल के लिए इसे 24–48 घंटे में लाइव करने के बारे में पूछें।',
      chipsHome: [
        'कीमत और पैकेज (₹ / $)',
        '30 बेड अस्पताल जुर्माना',
        'Preview for Apex Clinic Pune',
        'सीधा ईमेल भेजें',
      ],
      chipsHC: [
        'क्लिनिक जुर्माना कितना?',
        'Preview for Sahyadri Clinic Pune',
        'क्लीनिक पैकेज (₹12,999)',
        'सीधा ईमेल भेजें',
      ],
    },
  };

  /* ── Inject Minimalist Sky-Blue Floating Widget DOM ────────────────────── */
  const root = document.createElement('div');
  root.id = 'pkAiRoot';
  root.className = 'no-print';
  root.innerHTML = `
    <button type="button" id="pkAiFab" class="pk-ai-fab" aria-expanded="false" aria-controls="pkAiPanel" aria-label="Open Ask Kelly Voice and Chat AI Assistant">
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
          <small id="pkAiSub">Friendly Voice &amp; Chat · EN / मराठी / हिंदी</small>
        </div>
        <div class="pk-ai-head-acts">
          <div class="pk-ai-lang" role="group" aria-label="Assistant language">
            <button type="button" data-ai-lang="en" class="active">EN</button>
            <button type="button" data-ai-lang="mr">म</button>
            <button type="button" data-ai-lang="hi">हि</button>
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
        <input id="pkAiInput" type="text" maxlength="400" autocomplete="off" placeholder="Ask Kelly anything or tap the mic to talk…" />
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

  /* ── Friendly Professional Female Voice Selector ("Kelly") ─────────────── */
  function stopSpeaking() {
    if (hasTTS) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    if (!isListening && voiceBar) voiceBar.hidden = true;
  }

  function cleanForSpeech(text) {
    return String(text || '')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/[•·→↗↓←|]/g, ', ')
      .replace(/₹\s?([\d,]+)/g, '$1 rupees')
      .replace(/\$\s?([\d,]+)/g, '$1 dollars')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 440);
  }

  function pickFriendlyVoice(targetLang) {
    if (!hasTTS) return null;
    const voices = (window.speechSynthesis.getVoices() || []).length
      ? window.speechSynthesis.getVoices()
      : cachedVoices;
    if (!voices.length) return null;

    // Ranked friendly professional voices (prioritizes warm natural female neural voices)
    const preferredByName = targetLang === 'mr'
      ? ['aarohi', 'marathi', 'swara', 'kalpana', 'hindi', 'neerja']
      : targetLang === 'hi'
        ? ['swara', 'kalpana', 'google हिन्दी', 'hindi', 'heera', 'neerja']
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

  function speak(text, forceLang) {
    if (!voiceOut || !hasTTS) return;
    const cleaned = cleanForSpeech(text);
    if (!cleaned) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(cleaned);
      const useLang = forceLang || lang;
      u.lang = useLang === 'mr' ? 'mr-IN' : useLang === 'hi' ? 'hi-IN' : 'en-IN';
      const v = pickFriendlyVoice(useLang);
      if (v) u.voice = v;
      u.rate = 0.97;   // Calm, clear, approachable pace
      u.pitch = 1.05;  // Warm, friendly professional tone
      u.onstart = () => {
        if (voiceBar && !isListening) {
          voiceBarTxt.textContent = UI[lang].speaking;
          voiceBar.hidden = false;
        }
      };
      u.onend = () => {
        if (voiceBar && !isListening) voiceBar.hidden = true;
      };
      u.onerror = () => {
        if (voiceBar && !isListening) voiceBar.hidden = true;
      };
      window.speechSynthesis.speak(u);
    } catch (_) {}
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
      addBotMsg('Voice input requires Chrome or Edge. You can type your question below and I will still speak my replies whenever Voice ON is enabled.');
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
          addBotMsg('Microphone access was blocked by the browser. Allow mic permission in the address bar, or type your message below — happy to help either way!');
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
    if (now - lastMailTs < 15000) {
      return { ok: false, reason: 'cooldown' };
    }
    const name = sanitizeField(payload.name, 100);
    const contact = sanitizeField(payload.contact, 120);
    const category = sanitizeField(payload.category || 'Website Enquiry', 120);
    const message = sanitizeField(payload.message, 2000);
    if (name.length < 2 || contact.length < 5 || message.length < 4) {
      return { ok: false, reason: 'invalid' };
    }

    try {
      const body = {
        _subject: `[Website Lead] ${category} — ${name}`,
        _template: 'table',
        _captcha: 'false',
        Name: name,
        Contact: contact,
        Category: category,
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

  /* ── Direct In-Chat Enquiry Form (Zero mailto popup!) ──────────────────── */
  function appendInlineEnquiryForm(prefillTopic) {
    const card = document.createElement('form');
    card.className = 'pk-ai-msg bot pk-ai-inline-form';
    card.innerHTML = `
      <strong style="display:block;margin-bottom:4px;color:var(--text-strong)">Direct Enquiry -> te.priyesh@gmail.com</strong>
      <input type="text" name="name" required maxlength="80" placeholder="Your Name / Hospital / Company" />
      <input type="text" name="contact" required maxlength="100" placeholder="Your Email or WhatsApp Number" />
      <textarea name="message" rows="2" required maxlength="800" placeholder="What do you want built or audited?"></textarea>
      <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off" />
      <div class="pk-ai-act-row" style="margin-top:6px">
        <button type="submit" class="primary btn-mini">Send Email Directly -></button>
        <button type="button" class="btn-mini pk-wa-btn">WhatsApp Instead</button>
      </div>
      <div class="mini muted pk-form-status" style="margin-top:6px" hidden></div>
    `;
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
      btn.textContent = 'Sending…';
      statusEl.hidden = false;
      statusEl.textContent = 'Delivering directly to te.priyesh@gmail.com…';

      const res = await sendDirectEmail({
        name,
        contact,
        category: `Ask Kelly (${pageKind})`,
        message,
      });

      if (res.ok) {
        statusEl.style.color = '#34d399';
        statusEl.textContent = `Delivered directly to ${EMAIL}. Priyesh usually responds within a few hours.`;
        btn.textContent = 'Sent';
        speak('Your enquiry has been sent directly to Priyesh Kulkarni. Feel free to ask me anything else!');
      } else if (res.reason === 'cooldown') {
        statusEl.style.color = '#f59e0b';
        statusEl.textContent = 'Please wait 15 seconds before sending another enquiry.';
        btn.disabled = false;
        btn.textContent = 'Send Email Directly ->';
      } else {
        statusEl.style.color = '#f59e0b';
        statusEl.textContent = 'Direct email relay could not be reached right now. Tap "WhatsApp Instead" above for instant delivery.';
        btn.disabled = false;
        btn.textContent = 'Retry Send';
      }
    });

    msgsEl.appendChild(card);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  /* ── Comprehensive Multi-Domain Knowledge & Action Brain (₹0 Forever) ─── */
  function detectInputLang(raw) {
    if (/[\u0900-\u097F]/.test(raw)) {
      if (/(आहे|तुमच्या|दरपत्रक|रुग्णालय|किती|कसे|करा|दंड)/.test(raw)) return 'mr';
      return 'hi';
    }
    const low = raw.toLowerCase();
    if (/\b(marathi|मराठी)\b/.test(low) && /\b(speak|talk|reply|in marathi)\b/.test(low)) return 'mr';
    if (/\b(hindi|हिंदी)\b/.test(low) && /\b(speak|talk|reply|in hindi)\b/.test(low)) return 'hi';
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

  function buildReply(raw) {
    const detected = detectInputLang(raw);
    if (detected && detected !== lang) setLang(detected, false);

    // 0. Friendly Greeting / Who is Kelly?
    if (/^(hi|hello|hey|namaste|namaskar|who are you|your name|kelly)\b/i.test(raw.trim())) {
      return {
        text: 'Hi! I am Kelly, Priyesh Kulkarni’s friendly AI assistant. I can walk you through Maharashtra Bill 2026 hospital websites, calculate fine caps, build a custom preview link for your clinic, launch live engineering demos, share INR/USD pricing, or send a direct message straight to Priyesh. How can I help you today?',
        actions: [
          { label: 'Hospital Compliance ->', href: HC_REL_PATH },
          { label: 'Live Hospital Demo', href: DEMO_REL_PATH, primary: true },
          { label: 'Send Direct Enquiry', onClick: () => appendInlineEnquiryForm('') },
        ],
      };
    }

    // 1. Personalized Hospital Preview Builder right inside chat
    const target = extractPreviewTarget(raw);
    if (target) {
      const qs = new URLSearchParams({ name: target.name, city: target.city, lang: lang === 'en' ? 'mr' : lang });
      const liveUrl = `${LIVE_ORIGIN}/hospital-demo.html?${qs.toString()}`;
      const localUrl = `${DEMO_REL_PATH}?${qs.toString()}`;
      const txt = lang === 'mr'
        ? `${target.name} (${target.city}) साठी थेट त्रिभाषिक (मराठी/हिंदी/इंग्रजी) डेमो लिंक तयार आहे! खाली क्लिक करून पाहा किंवा शेअर करा:\n${liveUrl}`
        : lang === 'hi'
          ? `${target.name} (${target.city}) के लिए लाइव त्रिभाषी डेमो लिंक तैयार है! नीचे क्लिक करके देखें:\n${liveUrl}`
          : `I built a live Maharashtra Bill 2026 trilingual preview for ${target.name} (${target.city}):\n${liveUrl}`;
      return {
        text: txt,
        speak: `I just generated a live trilingual hospital preview for ${target.name}. Tap Open Live Preview to explore it!`,
        actions: [
          { label: 'Open Live Preview ->', href: localUrl, primary: true },
          { label: 'Copy Share URL', onClick: () => { try { navigator.clipboard.writeText(liveUrl); } catch (_) {} } },
        ],
      };
    }

    // 2. Direct Enquiry / Hire / Contact / Book / Email
    if (/\b(hire|contact|email|book|call|enquiry|inquiry|quote|whatsapp|phone|connect|संपर्क|ईमेल|बुक|अपॉइंटमेंट)\b/i.test(raw)) {
      const txt = lang === 'mr'
        ? 'तुम्ही खालील फॉर्ममधून थेट te.priyesh@gmail.com वर संदेश पाठवू शकता (ईमेल अॅप उघडण्याची गरज नाही) किंवा WhatsApp (+91 7030079638) वर लगेच संपर्क साधू शकता.'
        : lang === 'hi'
          ? 'आप नीचे दिए गए फॉर्म से सीधे te.priyesh@gmail.com पर संदेश भेज सकते हैं (कोई मेल ऐप पॉपअप नहीं) या WhatsApp (+91 7030079638) पर तुरंत बात कर सकते हैं।'
          : 'Happy to connect you with Priyesh! Fill out this quick card to send an email directly to te.priyesh@gmail.com (no mail app popup), or tap WhatsApp for a fast reply.';
      return { text: txt, showForm: true };
    }

    // 3. Site Navigation / Sitemap Helper
    if (/\b(sitemap|site map|navigate|pages|where|home|portfolio|links)\b/i.test(raw)) {
      return {
        text: 'Here is our complete site map:\n• Home Portfolio & 3 Live Engineering Demos\n• Maharashtra Healthcare Compliance (Readiness Quiz, Penalty Checker & Preview Builder)\n• Live Trilingual Hospital Demo (Admin Rate Editor, Clause 11 Estimator & Doctor QR)\n• XML Sitemap & Security Policy',
        actions: [
          { label: 'Home Portfolio', href: HOME_REL_PATH },
          { label: 'Healthcare Compliance', href: HC_REL_PATH, primary: true },
          { label: 'Live Hospital Demo', href: DEMO_REL_PATH },
        ],
      };
    }

    // 4. Maharashtra Bill 2026 Penalties & Bed-Count Calculator
    if (/\b(fine|penalty|penalties|bill 2026|clause 11|bed|beds|hospital|clinic|lab|diagnostic|marathi|dpdp|cert-in|qr|दंड|जुर्माना|हॉस्पिटल|क्लिनिक|रुग्णालय|दरपत्रक)\b/i.test(raw)) {
      const rural = /\b(rural|gram|panchayat|village|scheduled|ग्राम)\b/i.test(raw);
      const mult = rural ? 0.5 : 1;
      const bedsMatch = raw.match(/\b(\d{1,4})\s*[-]?\s*bed/i);
      const beds = bedsMatch ? Number(bedsMatch[1]) : null;

      let specific = '';
      if (beds !== null) {
        if (beds <= 30) specific = `For a ${beds}-bed hospital: missing website/rate display cap is up to ₹${(10000 * mult).toLocaleString('en-IN')}; overcharging or no itemised bill cap is up to ₹${(20000 * mult).toLocaleString('en-IN')}. Recommended turnkey package: ₹29,999 (48–72 hours).`;
        else if (beds <= 100) specific = `For a ${beds}-bed hospital: missing website/rate display cap is up to ₹${(17500 * mult).toLocaleString('en-IN')}; overcharging or no itemised bill cap is up to ₹${(35000 * mult).toLocaleString('en-IN')}. Recommended package: ₹55,000+ with staff admin panel.`;
        else specific = `For a ${beds}-bed hospital: missing website/rate display cap is up to ₹${(25000 * mult).toLocaleString('en-IN')}; overcharging or no itemised bill cap is up to ₹${(50000 * mult).toLocaleString('en-IN')}. Recommended package: ₹85,000+ with 24/7 AI Phone Receptionist.`;
      } else if (/\b(lab|pathology|diagnostic)\b/i.test(raw)) {
        specific = `For a Pathology Lab / Diagnostic Centre: missing rate website cap is up to ₹${(5000 * mult).toLocaleString('en-IN')}; overcharging or no itemised bill cap is up to ₹${(10000 * mult).toLocaleString('en-IN')}. Starter setup: ₹14,999 (24–48 hours).`;
      } else if (/\b(clinic|opd|dental|day care)\b/i.test(raw)) {
        specific = `For a Clinic / OPD / Day Care: missing rate website cap is up to ₹${(2500 * mult).toLocaleString('en-IN')}; overcharging or no itemised bill cap is up to ₹${(5000 * mult).toLocaleString('en-IN')}. Starter setup: ₹12,999 (24 hours).`;
      }

      if (/\b(dpdp|privacy|consent|cert-in|breach)\b/i.test(raw)) {
        return {
          text: 'Under India’s DPDP Act, 2023 and IT Act, 2000, hospital websites collecting patient details must enforce HTTPS encryption, show a clear privacy purpose notice, capture explicit consent before submission, and maintain a CERT-In 6-hour cyber incident reporting protocol. Every site Priyesh delivers includes this ready out of the box.',
          actions: [
            { label: 'Inspect Healthcare Spec ->', href: HC_REL_PATH },
            { label: 'Try DPDP Form Demo ->', href: `${DEMO_REL_PATH}#appointment`, primary: true },
          ],
        };
      }

      const summary = specific || (lang === 'mr'
        ? 'महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट्स बिल २०२६ (दोन्ही सभागृहांत मंजूर; गॅझेट अधिसूचनेनंतर अंमलबजावणी) नुसार:\n• क्लिनिक: ₹2,500–₹5,000 दंड | वेबसाइट ₹12,999 (२४ तास)\n• लॅब: ₹5,000–₹10,000 दंड | वेबसाइट ₹14,999\n• ३० बेडपर्यंत हॉस्पिटल: ₹10,000–₹20,000 दंड | वेबसाइट ₹29,999\n• ३१–१०० बेड: ₹17,500–₹35,000 | १००+ बेड: ₹25,000–₹50,000\n(ग्रामपंचायत / अनुसूचित क्षेत्रात कमाल मर्यादा निम्मी.)'
        : lang === 'hi'
          ? 'महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट्स बिल 2026 (दोनों सदनों में पारित; राजपत्र अधिसूचना पर लागू) के तहत:\n• क्लिनिक: ₹2,500–₹5,000 जुर्माना | वेबसाइट ₹12,999 (24 घंटे)\n• पैथोलॉजी लैब: ₹5,000–₹10,000 | वेबसाइट ₹14,999\n• 30 बेड तक अस्पताल: ₹10,000–₹20,000 | वेबसाइट ₹29,999\n• 31–100 बेड: ₹17,500–₹35,000 | 100+ बेड: ₹25,000–₹50,000\n(ग्राम पंचायत/अनुसूचित क्षेत्र में सीमा आधी।)'
          : 'Maharashtra Clinical Establishments Bill, 2026 (passed both Houses; enforced upon Official Gazette notification) requires readable HTML rates in Marathi, Hindi & English + Doctor QR codes + DPDP HTTPS consent:\n• Clinic: up to ₹2,500 / ₹5,000 fine -> Website ₹12,999 (24h)\n• Lab: up to ₹5,000 / ₹10,000 fine -> Website ₹14,999\n• Hospital (<=30 beds): up to ₹10,000 / ₹20,000 -> Website ₹29,999\n• 31–100 beds: ₹17,500 / ₹35,000 | 100+ beds: ₹25,000 / ₹50,000\n(Half limits in Gram Panchayat / Scheduled Areas.)');

      return {
        text: summary,
        actions: [
          { label: 'Live Hospital Demo ->', href: DEMO_REL_PATH, primary: true },
          { label: 'Readiness Quiz', href: `${HC_REL_PATH}#readiness` },
          { label: 'Send Direct Enquiry', onClick: () => appendInlineEnquiryForm('Maharashtra Bill 2026 Website Compliance') },
        ],
      };
    }

    // 5. Pricing / Packages (INR & USD)
    if (/\b(price|pricing|cost|fee|rates|package|budget|how much|inr|usd|dollar|rupee|दर|किंमत|कीमत|पैकेज)\b/i.test(raw)) {
      const txt = lang === 'mr'
        ? 'स्पष्ट निश्चित दर (५०% सुरुवातीला, ५०% काम तपासल्यानंतर):\n• क्लिनिक कंप्लायन्स वेबसाइट: ₹12,999 (२४–४८ तास)\n• पॅथॉलॉजी लॅब वेबसाइट: ₹14,999\n• हॉस्पिटल (३० बेडपर्यंत) / कस्टम वेब अॅप: ₹29,999\n• एंटरप्राइझ + २४×७ AI फोन रिसेप्शनिस्ट: ₹65,000+\n• आंतरराष्ट्रीय क्लायंट्स (USD): $750 बग फिक्स | $1,500–$2,500 AI/वेब स्प्रिंट | $4,000 संपूर्ण MVP.'
        : lang === 'hi'
          ? 'पारदर्शी निश्चित पैकेज (50% शुरू में, 50% लाइव साइट जांचने के बाद):\n• क्लिनिक वेबसाइट: ₹12,999 (24–48 घंटे)\n• लैब वेबसाइट: ₹14,999\n• अस्पताल (30 बेड तक) / वेब ऐप: ₹29,999\n• एंटरप्राइज + 24x7 AI फोन रिसेप्शनिस्ट: ₹65,000+\n• अंतर्राष्ट्रीय प्रोजेक्ट्स (USD): $750 बग फिक्स | $1,500–$2,500 AI/वेब स्प्रिंट | $4,000 फुल MVP।'
          : 'Transparent fixed-price packages (50% advance, 50% after testing live delivery):\n• India Healthcare & Web (INR): Clinic Starter ₹12,999 (24–48h) · Lab ₹14,999 · Hospital (<=30 beds) or Full-Stack Sprint ₹29,999 · Enterprise + 24/7 AI Voice Desk ₹65,000+\n• Global Engineering (USD): Express Bug Rescue & Audit $750 (24–48h) · Production Rescue / Voice AI Build $1,500–$2,500 (3–7d) · Full SaaS / Scientific ML MVP $4,000 (10–14d).';
      return {
        text: txt,
        actions: [
          { label: 'Send Direct Enquiry ->', primary: true, onClick: () => appendInlineEnquiryForm('Pricing & Scope Enquiry') },
          { label: 'WhatsApp +91 7030079638', href: `https://wa.me/${WHATSAPP_NUM}`, external: true },
        ],
      };
    }

    // 6. Petroleum & Scientific ML
    if (/\b(petroleum|oil|gas|drilling|rop|reservoir|well|mud|geothermal|sciml|scientific|phd|mit-wpu|energy)\b/i.test(raw)) {
      const actions = [
        { label: 'Energy GitHub Repos ->', href: 'https://github.com/priyeshskulkarni?tab=repositories', external: true },
        { label: 'Consult on SciML', onClick: () => appendInlineEnquiryForm('Petroleum / Energy Scientific ML') },
      ];
      if (document.getElementById('demoPetroModal')) {
        actions.unshift({ label: 'Launch Drilling ROP Demo', primary: true, onClick: () => { setOpen(false); document.querySelector('[data-open-demo="petroleum"]')?.click(); } });
      }
      return {
        text: 'Priyesh is a Ph.D. Computer Science researcher at MIT-WPU, Pune specializing in Petroleum Technology & Scientific Machine Learning: physics-informed drilling ROP and mud-window modeling, well-log analytics, reservoir optimization, and reproducible Python/PyTorch/C++ pipelines (8 public GitHub repositories).',
        actions,
      };
    }

    // 7. Voice AI / Multi-Agent / Twilio / Revenue_OS
    if (/\b(voice|twilio|phone|receptionist|agent|multi-agent|chatbot|llm|ai|automation|barge|revenue_os|demo|demos)\b/i.test(raw)) {
      const actions = [
        { label: 'Scope AI Build', onClick: () => appendInlineEnquiryForm('AI Agent / Voice AI System') },
      ];
      if (document.getElementById('demoVoiceModal')) {
        actions.unshift({ label: 'Launch Voice AI Simulator', primary: true, onClick: () => { setOpen(false); document.querySelector('[data-open-demo="voice"]')?.click(); } });
      }
      if (document.getElementById('demoShipcheckModal')) {
        actions.push({ label: 'Launch shipcheck Demo', onClick: () => { setOpen(false); document.querySelector('[data-open-demo="shipcheck"]')?.click(); } });
      }
      if (document.getElementById('demoPetroModal')) {
        actions.push({ label: 'Launch Drilling ROP Demo', onClick: () => { setOpen(false); document.querySelector('[data-open-demo="petroleum"]')?.click(); } });
      }
      return {
        text: 'Priyesh engineers production AI systems including 24/7 Twilio ConversationRelay Voice Receptionists (sub-second streaming replies, natural barge-in interrupts, grounded FAQs, atomic SQLite appointment locking, 96/96 tests) and multi-agent desktop automation systems (Revenue_OS).',
        actions,
      };
    }

    // 8. shipcheck / Security Audit / Bug Rescue / Software / Web / Stack
    if (/\b(shipcheck|audit|security|hack|safe|csp|bug|rescue|python|fastapi|typescript|react|next|kotlin|android|aws|docker|kubernetes|stack|software|web|saas|resume|cv|who is|about|priyesh)\b/i.test(raw)) {
      const actions = [
        { label: 'shipcheck Repo ->', href: 'https://github.com/priyeshskulkarni/shipcheck', external: true },
        { label: 'Download Resume', href: pageKind === 'home' ? (document.querySelector('.resume-button')?.getAttribute('href') || 'assets/resume.pdf') : 'assets/resume.pdf' },
        { label: 'Send Enquiry', onClick: () => appendInlineEnquiryForm('Software / Web / Security Audit') },
      ];
      if (document.getElementById('demoShipcheckModal')) {
        actions.unshift({ label: 'Launch shipcheck Live', primary: true, onClick: () => { setOpen(false); document.querySelector('[data-open-demo="shipcheck"]')?.click(); } });
      }
      return {
        text: 'Priyesh Shailesh Kulkarni (Pune, India) is an AWS-Certified Full-Stack & AI Engineer and Ph.D. CS researcher. Core stack: Python, FastAPI, TypeScript, React, Next.js, Kotlin Android, PyTorch, Docker, Kubernetes, Terraform, PostgreSQL, and AWS. This site is statically hardened with strict CSP, HTTPS, zero trackers, XSS-safe DOM rendering, and zero exposed API keys.',
        actions,
      };
    }

    // 9. Friendly fallback guiding every stream + direct enquiry
    return {
      text: lang === 'mr'
        ? 'मी केली आहे — मी तुम्हाला या विषयांवर मदत करू शकते:\n• महाराष्ट्र हॉस्पिटल बिल २०२६ दंड आणि त्रिभाषिक वेबसाइट\n• तुमच्या क्लिनिकसाठी थेट डेमो लिंक ("Preview for [Clinic Name]")\n• पेट्रोलियम ML, AI व्हॉइस रिसेप्शनिस्ट, सॉफ्टवेअर व वेब डेव्हलपमेंट\n• दर (₹ / $) किंवा थेट ईमेल पाठवणे.'
        : lang === 'hi'
          ? 'मैं केली हूँ — मैं इन सभी विषयों में आपकी मदद कर सकती हूँ:\n• महाराष्ट्र अस्पताल बिल 2026 जुर्माना और त्रिभाषी वेबसाइट\n• अपने क्लिनिक के लिए लाइव डेमो लिंक ("Preview for [Clinic Name]")\n• पेट्रोलियम ML, AI वॉइस रिसेप्शनिस्ट, सॉफ्टवेयर और वेब डेवलपमेंट\n• कीमत (₹ / $) या सीधा ईमेल भेजना।'
          : 'I am Kelly, and I can help with anything across Priyesh’s work:\n• Maharashtra Bill 2026 hospital websites, exact fine caps & DPDP consent\n• Instant personalized clinic preview (try: "Preview for Apex Clinic Pune")\n• Petroleum & Scientific ML, AI/Voice receptionists, shipcheck audits & Full-Stack Web\n• Transparent INR / USD pricing or sending a direct email to te.priyesh@gmail.com.',
      actions: [
        { label: 'Send Direct Enquiry ->', primary: true, onClick: () => appendInlineEnquiryForm(raw) },
        { label: 'Hospital Compliance Page', href: HC_REL_PATH },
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
    }, fromVoice ? 110 : 170);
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
        ? 'भाषा मराठी केली आहे. आता तुम्ही केलीला मराठीत टाइप किंवा बोलून प्रश्न विचारू शकता.'
        : lang === 'hi'
          ? 'भाषा हिंदी सेट कर दी गई है। अब आप केली से हिंदी में टाइप या बोलकर बात कर सकते हैं।'
          : 'Switched to English! Type or tap the microphone to talk with me.';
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
        addBotMsg(greet, null, true); // Warm friendly spoken welcome when user opens Ask Kelly!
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

  setLang(lang, false);
})();
