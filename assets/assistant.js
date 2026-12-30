/* Ask Nova — Clean Multilingual Text-to-Text AI Assistant (English, Hindi, Marathi)
 * Zero-cost, zero-error client-side chatbot across index.html and healthcare.html:
 * - 16-intent precision Q&A engine in English, Hindi (+ Hinglish), and Marathi (+ Romanized Marathi)
 * - Instant personalized Maharashtra Bill 2026 clinic preview link builder & bed-count fine calculator
 * - Homepage live demo launchers (shipcheck, Voice AI Simulator, Drilling ROP) & Site Map helper
 * - XSS-safe textContent DOM rendering + 15s rate-limited direct AJAX email delivery to te.priyesh@gmail.com
 */
'use strict';

(() => {
  if (document.getElementById('pkAiRoot')) return;

  const EMAIL = 'te.priyesh@gmail.com';
  const FORMSUBMIT_AJAX = `https://formsubmit.co/ajax/${EMAIL}`;
  const WHATSAPP_NUM = '917030079638';
  const LIVE_ORIGIN = 'https://priyeshskulkarni.github.io';
  const DEMO_REL_PATH = 'sevatirth/';
  const HC_REL_PATH = 'healthcare.html';
  const HOME_REL_PATH = 'index.html';

  const path = (window.location.pathname || '/').toLowerCase();
  const pageKind = path.includes('healthcare') ? 'healthcare' : 'home';

  let lang = (document.documentElement.lang === 'mr' || document.documentElement.lang === 'hi')
    ? document.documentElement.lang
    : 'en';
  let isOpen = false;
  let lastMailTs = 0;

  const UI = {
    en: {
      fab: 'Ask Nova',
      title: 'Nova · AI Assistant',
      sub: 'English · मराठी · हिंदी · Instant Chat',
      placeholder: 'Ask Nova in English, Hindi or Marathi…',
      welcomeHome: 'Hello! I am Nova, Priyesh Kulkarni’s multilingual AI assistant. Ask me in English, Hindi, or Marathi about Maharashtra Bill 2026 hospital websites, exact penalty caps, Petroleum & Scientific ML, AI systems, software audits, INR/USD pricing, or send a direct enquiry.',
      welcomeHC: 'Hello! I am Nova. Ask me in English, Hindi, or Marathi about Maharashtra Clinical Establishments Bill 2026 fines by bed count, HTML vs. PDF rules, Doctor QR codes, DPDP consent, pricing — or type "Preview for [Clinic Name]" for an instant demo link.',
      welcomeDemo: 'Hello! I am Nova. You are exploring our live Maharashtra Bill 2026 Hospital Demo. Ask me about Clause 11 rate sync, Doctor QR verification, pricing, or launching this for your hospital in 24 to 48 hours.',
      chipsHome: [
        'Website packages & pricing',
        'Fine for 30-bed hospital',
        'Preview for Apex Clinic Pune',
        'Petroleum & AI demos',
        'Send direct enquiry',
      ],
      chipsHC: [
        'Fine for 30-bed hospital',
        'Can we upload a PDF rate card?',
        'Preview for Sahyadri Clinic Pune',
        'Delivery timeline & AMC',
        'Send direct enquiry',
      ],
      formTitle: 'Direct Enquiry -> te.priyesh@gmail.com',
      formNamePh: 'Your Name / Hospital / Company',
      formContactPh: 'Your Email or WhatsApp Number',
      formMsgPh: 'Briefly describe what you need built or audited',
      formSend: 'Send Email Directly ->',
      formWa: 'WhatsApp Instead',
    },
    mr: {
      fab: 'नोव्हाला विचारा',
      title: 'नोव्हा · AI सहाय्यक',
      sub: 'मराठी · हिंदी · English · त्वरित चॅट',
      placeholder: 'नोव्हाला मराठीत प्रश्न विचारा…',
      welcomeHome: 'नमस्कार! मी नोव्हा, प्रियेश कुलकर्णी यांची बहुभाषिक AI सहाय्यक आहे. तुम्ही मराठी, हिंदी किंवा इंग्रजीमध्ये महाराष्ट्र रुग्णालय बिल २०२६ वेबसाइट, दंड मर्यादा, पेट्रोलियम ML, AI प्रकल्प, सॉफ्टवेअर किंवा दरांबद्दल काहीही विचारू शकता.',
      welcomeHC: 'नमस्कार! मी नोव्हा आहे. महाराष्ट्र बिल २०२६ नुसार बेडनुसार दंड, HTML विरुद्ध PDF नियम, डॉक्टर QR कोड, DPDP संमती, दर किंवा तुमच्या क्लिनिकसाठी थेट डेमो लिंकबद्दल विचारा.',
      welcomeDemo: 'नमस्कार! मी नोव्हा आहे. तुम्ही महाराष्ट्र बिल २०२६ त्रिभाषिक रुग्णालय डेमो पाहत आहात. कलम ११ दरपत्रक, डॉक्टर QR पडताळणी किंवा २४ ते ४८ तासांत तुमच्या रुग्णालयासाठी वेबसाइट सुरू करण्याबद्दल विचारा.',
      chipsHome: [
        'दर आणि पॅकेजेस',
        '३० बेड हॉस्पिटल दंड',
        'Preview for Apex Clinic Pune',
        'पेट्रोलियम आणि AI डेमो',
        'थेट ईमेल पाठवा',
      ],
      chipsHC: [
        'क्लिनिकसाठी दंड किती?',
        'PDF दरपत्रक चालेल का?',
        'Preview for Sahyadri Clinic Pune',
        'वेबसाइट किती दिवसांत मिळेल?',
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
      fab: 'नोवा से पूछें',
      title: 'नोवा · AI असिस्टेंट',
      sub: 'हिंदी · मराठी · English · त्वरित चैट',
      placeholder: 'नोवा से हिंदी में प्रश्न पूछें…',
      welcomeHome: 'नमस्ते! मैं नोवा, प्रियेश कुलकर्णी की बहुभाषी AI असिस्टेंट हूँ। आप हिंदी, मराठी या अंग्रेज़ी में महाराष्ट्र अस्पताल बिल 2026 वेबसाइट, जुर्माना सीमा, पेट्रोलियम ML, AI सिस्टम्स, सॉफ्टवेयर ऑडिट या कीमत के बारे में कुछ भी पूछ सकते हैं।',
      welcomeHC: 'नमस्ते! मैं नोवा हूँ। महाराष्ट्र बिल 2026 जुर्माना, HTML बनाम PDF नियम, डॉक्टर QR कोड, DPDP सहमति, पैकेज या अपने क्लिनिक के लिए लाइव डेमो लिंक के बारे में पूछें।',
      welcomeDemo: 'नमस्ते! मैं नोवा हूँ। आप लाइव महाराष्ट्र बिल 2026 त्रिभाषी अस्पताल डेमो देख रहे हैं। धारा 11 दर सूची, डॉक्टर QR सत्यापन या 24 से 48 घंटे में अपनी वेबसाइट लाइव करने के बारे में पूछें।',
      chipsHome: [
        'कीमत और पैकेज',
        '30 बेड अस्पताल जुर्माना',
        'Preview for Apex Clinic Pune',
        'पेट्रोलियम और AI डेमो',
        'सीधा ईमेल भेजें',
      ],
      chipsHC: [
        'क्लिनिक का जुर्माना कितना?',
        'क्या PDF रेट कार्ड चलेगा?',
        'Preview for Sahyadri Clinic Pune',
        'वेबसाइट कितने समय में बनेगी?',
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

  /* ── Inject Minimalist Sky-Blue Text Chatbot Widget DOM ────────────────── */
  const root = document.createElement('div');
  root.id = 'pkAiRoot';
  root.className = 'no-print';
  root.innerHTML = `
    <button type="button" id="pkAiFab" class="pk-ai-fab" aria-expanded="false" aria-controls="pkAiPanel" aria-label="Open Ask Nova Multilingual AI Chat Assistant">
      <span class="pk-ai-pulse" aria-hidden="true"></span>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
      <span id="pkAiFabText">Ask Nova</span>
    </button>

    <section id="pkAiPanel" class="pk-ai-panel" role="dialog" aria-label="Ask Nova AI Chat Assistant" hidden>
      <header class="pk-ai-head">
        <div>
          <div style="display:flex;align-items:center;gap:7px">
            <span class="pk-ai-dot" aria-hidden="true"></span>
            <strong id="pkAiTitle">Nova · AI Assistant</strong>
          </div>
          <small id="pkAiSub">English · मराठी · हिंदी · Instant Chat</small>
        </div>
        <div class="pk-ai-head-acts">
          <div class="pk-ai-lang" role="group" aria-label="Assistant language">
            <button type="button" data-ai-lang="en" class="active">EN</button>
            <button type="button" data-ai-lang="mr">मराठी</button>
            <button type="button" data-ai-lang="hi">हिंदी</button>
          </div>
          <button type="button" id="pkAiClose" class="pk-ai-icon-btn" aria-label="Close Ask Nova">×</button>
        </div>
      </header>

      <div id="pkAiMsgs" class="pk-ai-msgs" aria-live="polite"></div>

      <div id="pkAiChips" class="pk-ai-chips"></div>

      <form id="pkAiForm" class="pk-ai-inputbar">
        <input id="pkAiInput" type="text" maxlength="400" autocomplete="off" placeholder="Ask Nova in English, Hindi or Marathi…" />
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

  /* ── Safe DOM Message Rendering (100% XSS-Safe textContent) ────────────── */
  function appendMsg(role, text, actions) {
    const wrap = document.createElement('div');
    wrap.className = `pk-ai-msg ${role}`;
    const p = document.createElement('div');
    p.style.whiteSpace = 'pre-line';
    p.textContent = String(text || '');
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

  function addBotMsg(text, actions) {
    appendMsg('bot', text, actions);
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
    const name = sanitizeField(payload && payload.name, 100);
    const contact = sanitizeField(payload && payload.contact, 120);
    const category = sanitizeField((payload && payload.category) || 'Website Enquiry', 120);
    const message = sanitizeField(payload && payload.message, 2000);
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

      const res = await sendDirectEmail({ name, contact, category: `Ask Nova (${pageKind})`, message });
      if (res.ok) {
        statusEl.style.color = '#34d399';
        statusEl.textContent = lang === 'mr'
          ? `तुमचा संदेश ${EMAIL} वर थेट पोहोचला आहे! प्रियेश लवकरच संपर्क साधतील.`
          : lang === 'hi'
            ? `आपका संदेश सीधे ${EMAIL} पर पहुँच गया है! प्रियेश जल्द ही जवाब देंगे।`
            : `Delivered directly to ${EMAIL}. Priyesh typically responds within a few hours.`;
        btn.textContent = lang === 'mr' ? 'पाठवले' : lang === 'hi' ? 'भेज दिया' : 'Sent';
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
          ? 'सध्या ईमेल रिले उपलब्ध नाही. त्वरित संवादासाठी वरील WhatsApp बटण दाबा.'
          : lang === 'hi'
            ? 'अभी ईमेल रिले उपलब्ध नहीं है। तुरंत जवाब के लिए ऊपर WhatsApp बटन दबाएँ।'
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
    if (/\b(marathi|मराठी)\b/i.test(raw) && /(reply|madhe|sang|सांग|मध्ये|मराठीत)/i.test(raw)) return 'mr';
    if (/\b(hindi|हिंदी)\b/i.test(raw) && /(reply|mein|me|batao|बताओ|में)/i.test(raw)) return 'hi';
    if (/\b(english|अंग्रेजी|इंग्रजी)\b/i.test(raw) && /(reply|switch|in english)/i.test(raw)) return 'en';

    if (/[\u0900-\u097F]/.test(raw)) {
      if (/(आहे|आहेत|तुमच्या|तुम्ही|दरपत्रक|रुग्णालय|किती|कसे|करा|दंड|सांगा|पाहिजे|माहिती|गोपनीयता|मराठी|पाठवा|हॉस्पिटल|चालेल|दिवसांत|आभारी)/.test(raw)) return 'mr';
      return 'hi';
    }
    if (/\b(aahe|ahe|kiti|kasa|kase|sanga|tumcha|tumhi|dand|darpatrak|pahije|madhe|karaycha|namaskar|dhanyawad|chalel)\b/i.test(low)) return 'mr';
    if (/\b(kitna|kaise|kya|hai|batao|chahiye|kharcha|jurmana|aspatal|bhejo|namaste|mein|aap|karna|banwana|chalega|samay|shukriya)\b/i.test(low)) return 'hi';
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

  const L = (en, mr, hi) => (lang === 'mr' ? mr : lang === 'hi' ? hi : en);

  /* ── 16-Intent Precision Professional Text Q&A Brain (EN / MR / HI) ────── */
  function buildReply(rawInput) {
    const raw = sanitizeField(rawInput, 400);
    const detected = detectInputLang(raw);
    if (detected && detected !== lang) setLang(detected, false);

    // 1. Live Personalized Hospital Preview Generator
    const target = extractPreviewTarget(raw);
    if (target) {
      const qs = new URLSearchParams({ name: target.name, city: target.city, lang: lang === 'en' ? 'mr' : lang });
      const liveUrl = `${LIVE_ORIGIN}/sevatirth/?${qs.toString()}`;
      const localUrl = `${DEMO_REL_PATH}?${qs.toString()}`;
      return {
        text: L(
          `Your personalized Maharashtra Bill 2026 trilingual preview for ${target.name} (${target.city}) is ready:\n${liveUrl}`,
          `${target.name} (${target.city}) साठी तुमची थेट त्रिभाषिक (मराठी, हिंदी व इंग्रजी) डेमो लिंक तयार आहे:\n${liveUrl}`,
          `${target.name} (${target.city}) के लिए आपका लाइव त्रिभाषी (मराठी, हिंदी और अंग्रेज़ी) डेमो लिंक तैयार है:\n${liveUrl}`
        ),
        actions: [
          { label: L('Open Live Preview ->', 'थेट डेमो उघडा ->', 'लाइव डेमो खोलें ->'), href: localUrl, primary: true },
          { label: L('Copy Share URL', 'लिंक कॉपी करा', 'लिंक कॉपी करें'), onClick: () => { try { navigator.clipboard.writeText(liveUrl); } catch (_) {} } },
        ],
      };
    }

    // 2. Polite Gratitude / Closing
    if (/^(thanks|thank you|thx|ok|okay|got it|great|awesome|bye|goodbye|shukriya|dhanyawad|धन्यवाद|आभारी|शुक्रिया|ठीक आहे|ठीक है)\b/i.test(raw)) {
      return {
        text: L(
          'You are very welcome! Reach out anytime here or via WhatsApp (+91 7030079638) whenever you are ready to start.',
          'मनापासून आभार! तुम्हाला कधीही मदत हवी असल्यास येथे विचारा किंवा WhatsApp (+91 7030079638) वर संपर्क साधा.',
          'आपका बहुत धन्यवाद! जब भी आप शुरू करना चाहें, यहीं पूछें या WhatsApp (+91 7030079638) पर संपर्क करें।'
        ),
      };
    }

    // 3. Direct Enquiry / Hire / Contact / Book / Quote
    if (/\b(hire|contact|email|book|call|enquiry|inquiry|quote|whatsapp|phone|connect|schedule)\b/i.test(raw) || /(संपर्क|ईमेल|बुक|अपॉइंटमेंट|पाठवा|भेजें|bhejo)/i.test(raw)) {
      return {
        text: L(
          'I can send your requirement straight to te.priyesh@gmail.com right below (no mail app popup), or connect you directly on WhatsApp (+91 7030079638).',
          'खालील फॉर्म भरून तुम्ही थेट te.priyesh@gmail.com वर संदेश पाठवू शकता (ईमेल अॅप उघडण्याची गरज नाही) किंवा WhatsApp (+91 7030079638) वर लगेच संपर्क साधू शकता.',
          'नीचे दिया गया फॉर्म भरकर आप सीधे te.priyesh@gmail.com पर संदेश भेज सकते हैं (कोई मेल ऐप पॉपअप नहीं) या WhatsApp (+91 7030079638) पर तुरंत जुड़ सकते हैं।'
        ),
        showForm: true,
      };
    }

    // 4. Scanned PDF vs. Readable HTML Rate Card
    if (/\b(pdf|image|scan|scanned|photo|picture)\b/i.test(raw) && (/\b(rate|card|bill|hospital|clinic|upload|allowed)\b/i.test(raw) || /(दरपत्रक|रेट|चालेल|चलेगा|अपलोड)/i.test(raw))) {
      return {
        text: L(
          'Scanned PDFs or rate-card photos are strongly discouraged under Maharashtra Bill 2026 norms. Rates should be published as clean, searchable HTML web text in Marathi, Hindi, and English — mobile-readable, Google-indexable, and 100% synced with your printable A4 reception board.',
          'महाराष्ट्र बिल २०२६ च्या नियमांनुसार दरपत्रकाचे स्कॅन केलेले PDF किंवा फोटो टाळणे आवश्यक आहे. दर स्वच्छ, वाचनीय HTML वेब-टेक्स्टमध्ये मराठी, हिंदी आणि इंग्रजीमध्ये असावेत — जे मोबाईलवर लगेच उघडतात आणि रिसेप्शनच्या A4 प्रिंट बोर्डशी १००% जुळतात.',
          'महाराष्ट्र बिल 2026 के मानकों के अनुसार स्कैन किए गए PDF या फोटो अपलोड करना उचित नहीं है। दरें साफ़, पठनीय HTML वेब-टेक्स्ट में मराठी, हिंदी और अंग्रेज़ी में होनी चाहिए, जो मोबाइल पर तुरंत खुलें और रिसेप्शन के A4 बोर्ड से 100% मेल खाएँ।'
        ),
        actions: [
          { label: L('See HTML Rate Card Demo ->', 'HTML दरपत्रक डेमो पाहा ->', 'HTML रेट कार्ड डेमो देखें ->'), href: `${DEMO_REL_PATH}#rates`, primary: true },
        ],
      };
    }

    // 5. Doctor Verification QR Code
    if (/\b(qr|nmc|mmc|doctor verification|verify doctor|qualifications)\b/i.test(raw) || /(डॉक्टर QR|पडताळणी|सत्यापन)/i.test(raw)) {
      return {
        text: L(
          'Per Maharashtra Health Ministry directives, every doctor profile should show their degree, specialty, MMC/NMC registration ID, and a scannable QR code. Our websites generate crisp offline ISO-18004 SVG QR codes linking patients directly to the official NMC Indian Medical Register.',
          'महाराष्ट्र आरोग्य विभागाच्या निर्देशांनुसार प्रत्येक डॉक्टरच्या नावासमोर त्यांची पदवी, विशेषज्ञता, MMC/NMC नोंदणी क्रमांक आणि स्कॅन करण्याजोगा QR कोड असणे आवश्यक आहे. आमच्या वेबसाइटवर ऑफलाइन ISO-18004 SVG QR कोड तयार होतात जे थेट अधिकृत NMC रजिस्टरशी जोडलेले असतात.',
          'महाराष्ट्र स्वास्थ्य विभाग के निर्देशों के अनुसार हर डॉक्टर के नाम के साथ उनकी डिग्री, विशेषज्ञता, MMC/NMC पंजीकरण संख्या और स्कैन करने योग्य QR कोड होना चाहिए। हमारी वेबसाइट पर क्रिस्प ऑफलाइन SVG QR कोड बनते हैं जो सीधे आधिकारिक NMC रजिस्टर से जुड़ते हैं।'
        ),
        actions: [
          { label: L('Test Doctor QR Modal ->', 'डॉक्टर QR डेमो पाहा ->', 'डॉक्टर QR डेमो देखें ->'), href: `${DEMO_REL_PATH}#doctors`, primary: true },
        ],
      };
    }

    // 6. DPDP Act, Privacy & Website Security
    if (/\b(dpdp|privacy|consent|cert-in|breach|secure|security|hack|csp|ssl|https|safe)\b/i.test(raw) || /(गोपनीयता|संमती|सहमति|प्राइवेसी|सुरक्षा|सुरक्षित)/i.test(raw)) {
      return {
        text: L(
          'Security & DPDP Act, 2023 compliance are built into every deployment:\n• Strict HTTPS encryption & Content-Security-Policy (CSP)\n• Explicit patient consent notice & consent receipt ID on appointment forms\n• Zero third-party ad trackers, zero frontend secrets, XSS-safe DOM rendering\n• CERT-In 6-hour cyber incident reporting SOP reference included.',
          'प्रत्येक वेबसाइटमध्ये कडक सुरक्षा आणि DPDP कायदा २०२३ अनुपालन समाविष्ट असते:\n• संपूर्ण HTTPS एन्क्रिप्शन व कडक Content-Security-Policy (CSP)\n• ऑनलाइन अपॉइंटमेंट फॉर्मवर स्पष्ट गोपनीयता सूचना व संमती पावती (Consent Receipt)\n• झिरो थर्ड-पार्टी ट्रॅकर्स, झिरो API की धोका आणि XSS-सुरक्षित कोडिंग\n• CERT-In ६ तासांचा सायबर सुरक्षा प्रोटोकॉल संदर्भ.',
          'हर वेबसाइट में मजबूत सुरक्षा और DPDP अधिनियम 2023 अनुपालन पहले से शामिल होता है:\n• पूर्ण HTTPS एन्क्रिप्शन और सख्त Content-Security-Policy (CSP)\n• अपॉइंटमेंट फॉर्म पर स्पष्ट प्राइवेसी नोटिस और सहमति रसीद ID\n• ज़ीरो थर्ड-पार्टी ट्रैकर्स, कोई फ्रंटएंड सीक्रेट नहीं और XSS-सुरक्षित कोड\n• CERT-In 6 घंटे का साइबर रिपोर्टिंग प्रोटोकॉल संदर्भ।'
        ),
        actions: [
          { label: L('Try DPDP Form Demo ->', 'DPDP फॉर्म डेमो ->', 'DPDP फॉर्म डेमो ->'), href: `${DEMO_REL_PATH}#appointment`, primary: true },
          { label: L('Security Policy', 'सुरक्षा धोरण', 'सुरक्षा नीति'), href: '.well-known/security.txt' },
        ],
      };
    }

    // 7. Enforcement Date / Gazette Legal Status
    if (/\b(gazette|compulsory|mandatory|enforced|enforcement|when does|effective date|legal|law)\b/i.test(raw) && (/\b(bill|2026|hospital|clinic|maharashtra)\b/i.test(raw) || /(कायदा|अनिवार्य|लागू|बिल)/i.test(raw))) {
      return {
        text: L(
          'The Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026 has passed both Houses of the Maharashtra Legislature. Formal penalty enforcement begins once the State Government notifies the commencement date and rules in the Official Gazette. Launching your compliant site now prevents last-minute delays and boosts local Google search visibility immediately.',
          'महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट्स (नोंदणी व नियमन) बिल २०२६ दोन्ही सभागृहांत मंजूर झाले आहे. राज्य शासनाच्या अधिकृत राजपत्रात (Official Gazette) तारीख व नियम अधिसूचित होताच अंमलबजावणी सुरू होईल. आत्ताच वेबसाइट तयार ठेवल्यास शेवटच्या क्षणाची घाई टळते आणि Google वर रुग्णांचा शोध लगेच वाढतो.',
          'महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट्स (पंजीकरण एवं विनियमन) बिल 2026 दोनों सदनों में पारित हो चुका है। राज्य सरकार द्वारा आधिकारिक राजपत्र (Official Gazette) में तारीख और नियम अधिसूचित होते ही जुर्माना लागू हो जाएगा। अभी से वेबसाइट लाइव रखने पर आख़िरी समय की भागदौड़ बचती है और Google पर मरीज़ों की खोज तुरंत बढ़ती है।'
        ),
        actions: [
          { label: L('Run 30s Readiness Quiz ->', '३० सेकंद स्व-तपासणी ->', '30 सेकंड रेडीनेस क्विज़ ->'), href: `${HC_REL_PATH}#readiness`, primary: true },
        ],
      };
    }

    // 8. Timeline, Delivery Speed, Rate Updates, Hosting & AMC
    if (/\b(how long|timeline|turnaround|days|hours|amc|maintenance|update rates|change rates|hosting|domain|process|how it works)\b/i.test(raw) || /(किती दिवसांत|किती वेळ|कितने समय|कितने दिन|होस्टिंग|डोमेन|दर बदल|मेंटेनन्स)/i.test(raw)) {
      return {
        text: L(
          'Fast, predictable delivery & zero-hassle maintenance:\n• Clinics & Labs: 24–48 hours | Hospitals (<=30 beds): 48–72 hours | AI/Web sprints: 3–7 days\n• Single-source rate updates: edit once to sync Marathi, Hindi, English & A4 print sheets\n• Free static HTTPS hosting option (₹0/mo) or optional managed AMC (₹1,500/mo clinics · ₹3,000/mo hospitals) + custom .in/.com domain setup.',
          'जलद डिलिव्हरी आणि सोपे व्यवस्थापन:\n• क्लिनिक व लॅब: २४ ते ४८ तास | हॉस्पिटल (३० बेडपर्यंत): ४८ ते ७२ तास | AI/वेब प्रकल्प: ३ ते ७ दिवस\n• दर बदलणे अत्यंत सोपे — एकदा दर बदलताच मराठी, हिंदी, इंग्रजी व A4 प्रिंट बोर्ड एकाच वेळी अपडेट होतात\n• मोफत HTTPS होस्टिंग पर्याय किंवा वैकल्पिक AMC (क्लिनिक ₹1,500/महिना · हॉस्पिटल ₹3,000/महिना).',
          'तेज़ डिलीवरी और आसान प्रबंधन:\n• क्लिनिक और लैब: 24 से 48 घंटे | अस्पताल (30 बेड तक): 48 से 72 घंटे | AI/वेब स्प्रिंट: 3 से 7 दिन\n• रेट अपडेट करना बेहद आसान — एक बार बदलने पर मराठी, हिंदी, अंग्रेज़ी और A4 प्रिंट बोर्ड साथ अपडेट होते हैं\n• फ्री HTTPS होस्टिंग विकल्प या वैकल्पिक AMC (क्लिनिक ₹1,500/माह · अस्पताल ₹3,000/माह)।'
        ),
        actions: [
          { label: L('Test Live Rate Editor ->', 'लाइव्ह रेट एडिटर पाहा ->', 'लाइव रेट एडिटर देखें ->'), href: DEMO_REL_PATH, primary: true },
          { label: L('Send Direct Enquiry', 'थेट ईमेल पाठवा', 'सीधा ईमेल भेजें'), onClick: () => appendInlineEnquiryForm('Timeline & Onboarding Enquiry') },
        ],
      };
    }

    // 9. Payment Methods, Terms & Invoicing
    if (/\b(payment|pay|upi|neft|bank|invoice|wise|skydo|firc|advance|deposit|split|gst)\b/i.test(raw) || /(पेमेंट|पैसे|बँक|बिल|इनव्हॉइस|भुगतान)/i.test(raw)) {
      return {
        text: L(
          'Simple 50/50 payment structure with clean invoicing:\n• 50% advance to kick off, 50% balance only after you test your live site or PR.\n• India (INR): UPI, NEFT, IMPS with proper invoice.\n• International (USD/EUR): Wise Business or Skydo with clean invoice & e-FIRC documentation.',
          'सोपी ५०/५० पेमेंट पद्धत:\n• ५०% सुरुवातीला आणि उर्वरित ५०% तुमची लाइव्ह वेबसाइट तपासल्यानंतरच.\n• भारतासाठी (INR): UPI, NEFT, IMPS व अधिकृत इनव्हॉइस.\n• आंतरराष्ट्रीय क्लायंट्स (USD): Wise / Skydo आणि e-FIRC.',
          'आसान 50/50 भुगतान संरचना:\n• 50% शुरुआत में और शेष 50% आपकी लाइव वेबसाइट जांचने के बाद।\n• भारत (INR): UPI, NEFT, IMPS व स्पष्ट इनवॉइस।\n• अंतर्राष्ट्रीय क्लाइंट्स (USD): Wise / Skydo व e-FIRC।'
        ),
        actions: [
          { label: L('Book Your Slot ->', 'स्लॉट बुक करा ->', 'स्लॉट बुक करें ->'), primary: true, onClick: () => appendInlineEnquiryForm('Project Booking & Payment') },
        ],
      };
    }

    // 10. Dynamic Bed-Count / Clinic / Lab Fine + Cost Calculator
    const bedsMatch = raw.match(/(\d{1,4})\s*[-]?\s*(?:bed|beds|बेड)/i);
    const hasFineIntent = /\b(fine|fines|penalty|penalties|bill 2026|clause 11|dand|jurmana)\b/i.test(raw) || /(दंड|जुर्माना|कलम ११|धारा 11)/i.test(raw);
    const hasPricingIntent = /\b(prices?|pricing|costs?|fees?|rates?|packages?|budget|how much|inr|usd|dollars?|rupees?|kharcha|kimmat)\b/i.test(raw) || /(दर|किंमत|कीमत|पैकेज|पॅकेजेस|खर्च)/i.test(raw);
    const isLab = /\b(lab|pathology|diagnostic)\b/i.test(raw) || /(लॅब|लैब|पॅथॉलॉजी)/i.test(raw);
    const isClinic = /\b(clinic|opd|dental|day care)\b/i.test(raw) || /(क्लिनिक|क्लीनिक)/i.test(raw);

    if (bedsMatch || hasFineIntent || ((isClinic || isLab) && !hasPricingIntent)) {
      const rural = /\b(rural|gram|panchayat|village|scheduled)\b/i.test(raw) || /(ग्राम|ग्रामीण)/i.test(raw);
      const mult = rural ? 0.5 : 1;
      const beds = bedsMatch ? Number(bedsMatch[1]) : null;
      let text = '';

      if (beds !== null) {
        const [miss, over, pkg, eta] = beds <= 30
          ? [10000, 20000, '₹29,999', L('48–72 hours', '४८ ते ७२ तास', '48 से 72 घंटे')]
          : beds <= 100
            ? [17500, 35000, '₹55,000+', L('3–5 days', '३ ते ५ दिवस', '3 से 5 दिन')]
            : [25000, 50000, '₹85,000+', L('5–7 days', '५ ते ७ दिवस', '5 से 7 दिन')];
        const mF = (miss * mult).toLocaleString('en-IN');
        const oF = (over * mult).toLocaleString('en-IN');
        text = L(
          `For a ${beds}-bed hospital${rural ? ' (Gram Panchayat / 50% cap)' : ''}:\n• Missing website / rate display fine: up to ₹${mF}\n• Overcharging / no itemised bill fine: up to ₹${oF}\n• Recommended turnkey package: ${pkg} (delivered in ${eta} with Marathi, Hindi & English rates, Doctor QR codes & DPDP consent).`,
          `${beds} बेडच्या हॉस्पिटलसाठी${rural ? ' (ग्रामपंचायत ५०% मर्यादा)' : ''}:\n• वेबसाइट/दरपत्रक नसल्यास कमाल दंड: ₹${mF}\n• जादा शुल्क/तपशीलवार बिल नसल्यास कमाल दंड: ₹${oF}\n• संपूर्ण त्रिभाषिक वेबसाइट पॅकेज: ${pkg} (${eta} मध्ये तयार — मराठी/हिंदी/इंग्रजी दरपत्रक, डॉक्टर QR व DPDP संमतीसह).`,
          `${beds} बेड वाले अस्पताल के लिए${rural ? ' (ग्राम पंचायत 50% सीमा)' : ''}:\n• वेबसाइट/रेट कार्ड न होने पर अधिकतम जुर्माना: ₹${mF}\n• अधिक शुल्क/विस्तृत बिल न देने पर अधिकतम जुर्माना: ₹${oF}\n• पूरा त्रिभाषी वेबसाइट पैकेज: ${pkg} (${eta} में तैयार — मराठी/हिंदी/अंग्रेज़ी दर सूची, डॉक्टर QR और DPDP सहमति सहित)।`
        );
      } else if (isLab) {
        const mF = (5000 * mult).toLocaleString('en-IN');
        const oF = (10000 * mult).toLocaleString('en-IN');
        text = L(
          `Pathology Lab / Diagnostic Centre${rural ? ' (Rural 50% cap)' : ''}:\n• Statutory fine caps: up to ₹${mF} (missing rate website) / ₹${oF} (billing violation)\n• Complete trilingual searchable lab website: ₹14,999 (24–48 hours).`,
          `पॅथॉलॉजी लॅब / डायग्नोस्टिक सेंटर:\n• कमाल दंड मर्यादा: ₹${mF} (वेबसाइट नसल्यास) ते ₹${oF} (बिलिंग त्रुटी)\n• संपूर्ण त्रिभाषिक लॅब वेबसाइट पॅकेज: ₹14,999 (२४ ते ४८ तास).`,
          `पैथोलॉजी लैब / डायग्नोस्टिक सेंटर:\n• अधिकतम जुर्माना सीमा: ₹${mF} (वेबसाइट न होने पर) से ₹${oF} (बिलिंग उल्लंघन)\n• पूरी त्रिभाषी लैब वेबसाइट: ₹14,999 (24 से 48 घंटे)।`
        );
      } else if (isClinic) {
        const mF = (2500 * mult).toLocaleString('en-IN');
        const oF = (5000 * mult).toLocaleString('en-IN');
        text = L(
          `Clinic / OPD / Day Care${rural ? ' (Rural 50% cap)' : ''}:\n• Statutory fine caps: up to ₹${mF} (missing rate website) / ₹${oF} (billing violation)\n• Complete Marathi, Hindi & English Clinic Starter website: ₹12,999 (24 hours).`,
          `क्लिनिक / ओपीडी / डे-केअर:\n• कमाल दंड मर्यादा: ₹${mF} (वेबसाइट नसल्यास) ते ₹${oF} (जादा शुल्क / बिल नसल्यास)\n• संपूर्ण मराठी-हिंदी-इंग्रजी क्लिनिक वेबसाइट: ₹12,999 (२४ तासांत तयार).`,
          `क्लिनिक / OPD / डे-केयर:\n• अधिकतम जुर्माना सीमा: ₹${mF} (वेबसाइट न होने पर) से ₹${oF} (अधिक शुल्क / बिल न देने पर)\n• पूरी मराठी-हिंदी-अंग्रेज़ी क्लिनिक वेबसाइट: ₹12,999 (24 घंटे में लाइव)।`
        );
      } else {
        text = L(
          'Maharashtra Clinical Establishments Bill, 2026 fine caps & packages:\n• Clinic: up to ₹2,500 / ₹5,000 -> Starter ₹12,999 (24h)\n• Lab: up to ₹5,000 / ₹10,000 -> Lab Setup ₹14,999 (24–48h)\n• Hospital (<=30 beds): up to ₹10,000 / ₹20,000 -> Standard ₹29,999 (48–72h)\n• 31–100 beds: ₹17,500 / ₹35,000 -> ₹55,000+ | 100+ beds: ₹25,000 / ₹50,000 -> ₹85,000+\n(All statutory caps halve in Gram Panchayat / Scheduled Areas.)',
          'महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट्स बिल २०२६ दंड मर्यादा आणि पॅकेजेस:\n• क्लिनिक: ₹2,500 / ₹5,000 दंड -> वेबसाइट ₹12,999 (२४ तास)\n• लॅब: ₹5,000 / ₹10,000 -> वेबसाइट ₹14,999\n• ३० बेडपर्यंत हॉस्पिटल: ₹10,000 / ₹20,000 -> वेबसाइट ₹29,999\n• ३१–१०० बेड: ₹17,500 / ₹35,000 | १००+ बेड: ₹25,000 / ₹50,000\n(ग्रामपंचायत व अनुसूचित क्षेत्रात कमाल मर्यादा निम्मी.)',
          'महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट्स बिल 2026 जुर्माना सीमा और पैकेज:\n• क्लिनिक: ₹2,500 / ₹5,000 -> वेबसाइट ₹12,999 (24 घंटे)\n• लैब: ₹5,000 / ₹10,000 -> वेबसाइट ₹14,999\n• 30 बेड तक अस्पताल: ₹10,000 / ₹20,000 -> वेबसाइट ₹29,999\n• 31–100 बेड: ₹17,500 / ₹35,000 | 100+ बेड: ₹25,000 / ₹50,000\n(ग्राम पंचायत/अनुसूचित क्षेत्र में सीमा आधी।)'
        );
      }

      return {
        text,
        actions: [
          { label: L('Live Hospital Demo ->', 'थेट हॉस्पिटल डेमो ->', 'लाइव अस्पताल डेमो ->'), href: DEMO_REL_PATH, primary: true },
          { label: L('Readiness Quiz', 'स्व-तपासणी क्विझ', 'रेडीनेस क्विज़'), href: `${HC_REL_PATH}#readiness` },
          { label: L('Send Direct Enquiry', 'थेट ईमेल पाठवा', 'सीधा ईमेल भेजें'), onClick: () => appendInlineEnquiryForm('Maharashtra Bill 2026 Website Compliance') },
        ],
      };
    }

    // 11. Transparent INR & USD Packages / Pricing
    if (hasPricingIntent) {
      return {
        text: L(
          'Fixed-price transparent packages (50% advance, 50% after testing live delivery):\n• India Healthcare & Web (INR): Clinic Starter ₹12,999 (24–48h) · Pathology Lab ₹14,999 · Hospital (<=30 beds) / Full-Stack Sprint ₹29,999 · Enterprise + 24/7 AI Voice Receptionist ₹65,000+\n• Global Engineering (USD): Express Bug Rescue & Audit $750 (24–48h) · Production Rescue / Voice AI Build $1,500–$2,500 (3–7d) · Full SaaS / Scientific ML MVP $4,000 (10–14d).',
          'स्पष्ट निश्चित पॅकेजेस (५०% सुरुवातीला, ५०% लाइव्ह वेबसाइट तपासल्यानंतर):\n• भारत (INR): क्लिनिक ₹12,999 (२४–४८ तास) · लॅब ₹14,999 · हॉस्पिटल (३० बेडपर्यंत) / कस्टम वेब अॅप ₹29,999 · एंटरप्राइझ + २४×७ AI फोन रिसेप्शनिस्ट ₹65,000+\n• आंतरराष्ट्रीय प्रकल्प (USD): $750 बग फिक्स व ऑडिट · $1,500–$2,500 AI/वेब स्प्रिंट · $4,000 संपूर्ण MVP.',
          'पारदर्शी निश्चित पैकेज (50% शुरू में, 50% लाइव डिलीवरी जांचने के बाद):\n• भारत (INR): क्लिनिक ₹12,999 (24–48 घंटे) · लैब ₹14,999 · अस्पताल (30 बेड तक) / वेब ऐप ₹29,999 · एंटरप्राइज + 24x7 AI फोन रिसेप्शनिस्ट ₹65,000+\n• अंतर्राष्ट्रीय प्रोजेक्ट्स (USD): $750 बग फिक्स व ऑडिट · $1,500–$2,500 AI/वेब स्प्रिंट · $4,000 फुल MVP।'
        ),
        actions: [
          { label: L('Send Direct Enquiry ->', 'थेट ईमेल पाठवा ->', 'सीधा ईमेल भेजें ->'), primary: true, onClick: () => appendInlineEnquiryForm('Pricing & Package Enquiry') },
          { label: L('Healthcare Specs', 'हॉस्पिटल नियम व दर', 'अस्पताल नियम और दरें'), href: `${HC_REL_PATH}#packages` },
          { label: 'WhatsApp +91 7030079638', href: `https://wa.me/${WHATSAPP_NUM}`, external: true },
        ],
      };
    }

    // 12. Petroleum Technology & Scientific ML
    if (/\b(petroleum|oil|gas|drilling|rop|reservoir|well|mud|geothermal|sciml|scientific|energy)\b/i.test(raw) || /(पेट्रोलियम|ड्रिलिंग|ऊर्जा|संशोधन)/i.test(raw)) {
      const actions = [
        { label: L('Energy GitHub Repos ->', 'GitHub प्रकल्प ->', 'GitHub प्रोजेक्ट्स ->'), href: 'https://github.com/priyeshskulkarni?tab=repositories', external: true },
        { label: L('Consult on SciML', 'थेट ईमेल पाठवा', 'सीधा ईमेल भेजें'), onClick: () => appendInlineEnquiryForm('Petroleum / Energy Scientific ML') },
      ];
      if (document.getElementById('demoPetroModal')) {
        actions.unshift({ label: L('Launch Drilling ROP Demo', 'ड्रिलिंग ROP डेमो उघडा', 'ड्रिलिंग ROP डेमो खोलें'), primary: true, onClick: () => { setOpen(false); document.querySelector('[data-open-demo="petroleum"]')?.click(); } });
      }
      return {
        text: L(
          'Priyesh is a Ph.D. Computer Science researcher at MIT-WPU, Pune specializing in Petroleum Technology & Scientific ML: physics-informed drilling ROP and mud-window optimization, well-log analytics, reservoir modeling, and reproducible Python/PyTorch/C++ pipelines (8 public GitHub repositories).',
          'प्रियेश हे MIT-WPU, पुणे येथे संगणक शास्त्र (Ph.D.) संशोधक आहेत. ते पेट्रोलियम तंत्रज्ञान आणि Scientific ML मध्ये तज्ज्ञ आहेत — फिजिक्स-आधारित ड्रिलिंग ROP व मड-विंडो मॉडेलिंग, वेल-लॉग विश्लेषण आणि PyTorch/Python/C++ सिम्युलेशन (८ पब्लिक GitHub प्रकल्प).',
          'प्रियेश MIT-WPU, पुणे में कंप्यूटर साइंस के Ph.D. शोधकर्ता हैं और पेट्रोलियम टेक्नोलॉजी व साइंटिफिक ML के विशेषज्ञ हैं — फिजिक्स-आधारित ड्रिलिंग ROP और मड-विंडो मॉडलिंग, वेल-लॉग एनालिटिक्स और PyTorch/Python/C++ पाइपलाइन (8 पब्लिक GitHub प्रोजेक्ट्स)।'
        ),
        actions,
      };
    }

    // 13. AI Agents, Multi-Agent Platforms, Voice Receptionists & Interactive Demos
    if (/\b(nexus|agentops|langgraph|mcp|foundry|copilot|agent\s*365|agentic|opentelemetry|rbac|hitl|voice|twilio|receptionist|agent|multi-agent|chatbot|llm|ai|automation|barge|revenue[-_]?os|demo|demos)\b/i.test(raw) || /(व्हॉइस|वॉइस|रिसेप्शनिस्ट|एआय|डेमो)/i.test(raw)) {
      const actions = [
        { label: 'NEXUS-AgentOps Repo ->', href: 'https://github.com/priyeshskulkarni/NEXUS-AgentOps', external: true, primary: true },
        { label: 'Revenue-OS Repo ->', href: 'https://github.com/priyeshskulkarni/Revenue-OS', external: true },
        { label: 'Voice AI Repo ->', href: 'https://github.com/priyeshskulkarni/voice-receptionist-ai', external: true },
        { label: L('Scope AI Build', 'AI प्रकल्प विचारा', 'AI प्रोजेक्ट पूछें'), onClick: () => appendInlineEnquiryForm('Enterprise Multi-Agent / Voice AI System') },
      ];
      if (document.getElementById('demoVoiceModal')) {
        actions.push({ label: L('Launch Voice AI Simulator', 'व्हॉइस AI सिम्युलेटर', 'वॉइस AI सिम्युलेटर'), onClick: () => { setOpen(false); document.querySelector('[data-open-demo="voice"]')?.click(); } });
      }
      return {
        text: L(
          'Priyesh engineers governed multi-agent & Voice AI systems:\n• NEXUS-AgentOps: 5-agent LangGraph control plane with MCP JSON-RPC 2.0, RBAC, HITL approvals, OpenTelemetry, Ollama, and Microsoft Foundry / Copilot Studio / Agent 365 adapters (16/16 tests, 100/100 shipcheck).\n• Revenue-OS: 9-agent workflow office with n8n-style DAG canvas, embedded shipcheck firewall & SQLite WAL CRM (10/10 tests).\n• voice-receptionist-ai: 24/7 Twilio ConversationRelay phone agent with barge-in & atomic SQLite booking (96/96 tests, 100/100 shipcheck).',
          'प्रियेश सुरक्षित मल्टी-एजंट आणि व्हॉइस AI सिस्टम्स तयार करतात:\n• NEXUS-AgentOps: LangGraph, MCP, RBAC, HITL, OpenTelemetry आणि Microsoft Foundry / Copilot Studio / Agent 365 इंटिग्रेशन असलेला ५-एजंट एंटरप्राइझ प्लॅटफॉर्म.\n• Revenue-OS: ९-एजंट ऑटोमेशन ऑफिस व n8n वर्कफ्लो कॅनव्हास.\n• voice-receptionist-ai: २४×७ Twilio ConversationRelay फोन रिसेप्शनिस्ट (96/96 टेस्ट्स).',
          'प्रियेश सुरक्षित मल्टी-एजेंट और वॉइस AI सिस्टम बनाते हैं:\n• NEXUS-AgentOps: LangGraph, MCP, RBAC, HITL, OpenTelemetry और Microsoft Foundry / Copilot Studio / Agent 365 एडॉप्टर्स वाला 5-एजेंट एंटरप्राइज़ प्लेटफ़ॉर्म।\n• Revenue-OS: 9-एजेंट वर्कफ़्लो ऑफिस और n8n कैनवास।\n• voice-receptionist-ai: 24x7 Twilio ConversationRelay फोन रिसेप्शनिस्ट (96/96 टेस्ट्स)।'
        ),
        actions,
      };
    }

    // 14. Site Map & Navigation Helper
    if (/\b(sitemap|site map|navigate|pages|where|home|portfolio|links|sevatirth)\b/i.test(raw) || /(साइटमॅप|साइटमैप|पेज|मुख्य पृष्ठ|सेवातीर्थ)/i.test(raw)) {
      return {
        text: L(
          'Complete Site Map:\n• Home Portfolio & 3 Live Engineering Demos (shipcheck, Voice AI, Drilling ROP)\n• Maharashtra Healthcare Compliance (Readiness Quiz, Penalty Checker & Preview Builder)\n• SevaTirth Polyclinic — Independent A–Z Clinic Preview (Mayo A–Z Finder, Marathi/Hindi/English Rates, Doctor QR & DPDP Booking)',
          'आमच्या वेबसाइटची संपूर्ण रचना (Site Map):\n• मुख्य पोर्टफोलिओ आणि ३ लाइव्ह इंजिनिअरिंग डेमो\n• महाराष्ट्र हॉस्पिटल कंप्लायन्स (स्व-तपासणी, दंड कॅल्क्युलेटर आणि प्रिव्ह्यू बिल्डर)\n• सेवातीर्थ पॉलीक्लिनिक — स्वतंत्र A–Z क्लिनिक डेमो (मराठी/हिंदी/इंग्रजी दरपत्रक, कलम ११ बिल अंदाज आणि डॉक्टर QR)',
          'हमारी वेबसाइट का संपूर्ण साइट मैप:\n• मुख्य पोर्टफोलियो और 3 लाइव इंजीनियरिंग डेमो\n• महाराष्ट्र अस्पताल अनुपालन (रेडीनेस क्विज़, जुर्माना कैलकुलेटर और प्रीव्यू बिल्डर)\n• सेवातीर्थ पॉलीक्लिनिक — स्वतंत्र A–Z क्लिनिक प्रीव्यू (मराठी/हिंदी/अंग्रेज़ी दर सूची, धारा 11 अनुमानक और डॉक्टर QR)'
        ),
        actions: [
          { label: L('Home Portfolio', 'मुख्य पोर्टफोलिओ', 'मुख्य पोर्टफोलियो'), href: HOME_REL_PATH },
          { label: L('Healthcare Compliance', 'हॉस्पिटल नियम', 'अस्पताल नियम'), href: HC_REL_PATH },
          { label: L('SevaTirth Polyclinic ->', 'सेवातीर्थ डेमो ->', 'सेवातीर्थ डेमो ->'), href: DEMO_REL_PATH, primary: true },
        ],
      };
    }

    // 15. Qualifications, About Priyesh, Software, shipcheck, Web & Mobile Stack
    if (/\b(shipcheck|audit|bug|rescue|python|fastapi|typescript|react|next|kotlin|android|aws|docker|kubernetes|terraform|devops|nexidex|ugc|net|cgpa|degree|stack|software|web|saas|mobile|app|resume|cv|who is|about|priyesh|phd|mit-wpu|education|experience|certification|orcid|hospital)\b/i.test(raw) || /(सॉफ्टवेअर|सॉफ्टवेयर|ऑडिट|वेबसाइट|प्रियेश|शिक्षण|अनुभव|अॅप|ऐप)/i.test(raw)) {
      const actions = [
        { label: 'shipcheck Repo ->', href: 'https://github.com/priyeshskulkarni/shipcheck', external: true },
        { label: L('Download Resume PDF', 'रिझ्युमे PDF', 'रिज्यूमे PDF'), href: pageKind === 'home' ? (document.querySelector('.resume-button')?.getAttribute('href') || 'assets/resume.pdf') : 'assets/resume.pdf' },
        { label: L('Send Enquiry', 'थेट ईमेल पाठवा', 'सीधा ईमेल भेजें'), onClick: () => appendInlineEnquiryForm('Software / Web / Security Audit') },
      ];
      if (document.getElementById('demoShipcheckModal')) {
        actions.unshift({ label: 'Launch shipcheck Live', primary: true, onClick: () => { setOpen(false); document.querySelector('[data-open-demo="shipcheck"]')?.click(); } });
      }
      return {
        text: L(
          'Priyesh Shailesh Kulkarni (Pune, Maharashtra) is an AI/ML & Agentic Systems Engineer, Full-Stack & Cloud/DevOps Developer, and UGC-NET qualified (76.66 %ile) Ph.D. Scholar & JRF in Computer Science at MIT-WPU (ORCID 0009-0008-4571-3844).\n• Experience (4+ yrs): JRF MIT-WPU, DevOps Engineer at Nexidex Info-Designs (GitHub Actions, Jenkins, Docker, K8s, AWS, Terraform), Asst. Prof. (AI & ML) MIT-WPU, Visiting Faculty Bharati Vidyapeeth, Senior Teacher ICSE, and Cloud Support at FORSTU.CO.\n• Education & Certs: Ph.D. CS (Pursuing), M.Sc. CS (8.43/10), B.Sc. CS (7.85/10), AWS Certified Cloud Practitioner & Google IT Support.',
          'प्रियेश शैलेश कुलकर्णी (पुणे) हे AI/ML व एजेंटिक सिस्टम्स इंजिनिअर, फुल-स्टॅक व Cloud/DevOps डेव्हलपर आणि UGC-NET पात्र (76.66 %ile) Ph.D. संशोधक (MIT-WPU) आहेत.\n• ४+ वर्षांचा अनुभव: JRF MIT-WPU, DevOps इंजिनिअर (Nexidex — AWS, Docker, K8s, Terraform), सहाय्यक प्राध्यापक AI & ML (MIT-WPU), व्हिजिटिंग फॅकल्टी (भारती विद्यापीठ), ICSE शिक्षक आणि क्लाउड सपोर्ट (FORSTU.CO).\n• शिक्षण: Ph.D. CS (सुरू), M.Sc. CS (8.43/10), B.Sc. CS (7.85/10), AWS प्रमाणित.',
          'प्रियेश शैलेश कुलकर्णी (पुणे) एक AI/ML और एजेंटिक सिस्टम्स इंजीनियर, फुल-स्टैक व Cloud/DevOps डेवलपर और UGC-NET क्वालिफाइड (76.66 %ile) Ph.D. शोधकर्ता (MIT-WPU) हैं।\n• 4+ वर्ष का अनुभव: JRF MIT-WPU, DevOps इंजीनियर (Nexidex — AWS, Docker, K8s, Terraform), असिस्टेंट प्रोफेसर AI & ML (MIT-WPU), विजिटिंग फैकल्टी (भारती विद्यापीठ), ICSE शिक्षक और क्लाउड सपोर्ट (FORSTU.CO)।\n• शिक्षा: Ph.D. CS (जारी), M.Sc. CS (8.43/10), B.Sc. CS (7.85/10), AWS सर्टिफाइड।'
        ),
        actions,
      };
    }

    // 16. Greeting / Who is Nova?
    if (/^(hi|hello|hey|namaste|namaskar|नमस्कार|नमस्ते|who are you|your name|nova|नोव्हा|नोवा|kasa|kaise)\b/i.test(raw)) {
      return {
        text: L(
          'Hello! I am Nova, Priyesh Kulkarni’s multilingual AI assistant. I can answer questions in English, Hindi, or Marathi on Maharashtra Bill 2026 hospital websites, exact fine caps, custom clinic previews, Petroleum ML, AI systems, software engineering, and INR/USD pricing. How may I assist you?',
          'नमस्कार! मी नोव्हा, प्रियेश कुलकर्णी यांची AI सहाय्यक आहे. महाराष्ट्र बिल २०२६ रुग्णालय वेबसाइट्स, दंड मर्यादा, क्लिनिक डेमो लिंक, पेट्रोलियम ML, AI प्रकल्प किंवा दरांबद्दल मी तुम्हाला मदत करू शकते. आज तुम्हाला कशाबद्दल माहिती हवी आहे?',
          'नमस्ते! मैं नोवा, प्रियेश कुलकर्णी की AI असिस्टेंट हूँ। मैं महाराष्ट्र बिल 2026 अस्पताल वेबसाइट, जुर्माना जानकारी, आपके क्लिनिक का लाइव डेमो लिंक, पेट्रोलियम ML, AI सिस्टम्स और पैकेज के बारे में आपकी पूरी मदद कर सकती हूँ। आज मैं आपकी क्या सहायता करूँ?'
        ),
        actions: [
          { label: L('Hospital Compliance ->', 'रुग्णालय नियम व दर ->', 'अस्पताल नियम और दरें ->'), href: HC_REL_PATH },
          { label: L('Live Hospital Demo', 'थेट हॉस्पिटल डेमो', 'लाइव अस्पताल डेमो'), href: DEMO_REL_PATH, primary: true },
          { label: L('Send Direct Enquiry', 'थेट ईमेल पाठवा', 'सीधा ईमेल भेजें'), onClick: () => appendInlineEnquiryForm('') },
        ],
      };
    }

    // 17. Clean Executive Fallback
    return {
      text: L(
        'I am Nova — here is what I can assist you with right away:\n• Maharashtra Bill 2026 hospital websites, bed-count fine caps & DPDP consent\n• Instant personalized clinic preview (type: "Preview for Apex Clinic Pune")\n• Petroleum & Scientific ML, 24/7 AI Receptionists, shipcheck audits & Full-Stack Web/Mobile\n• Fixed INR / USD pricing, 24–72h delivery timelines, or direct email to te.priyesh@gmail.com.',
        'मी नोव्हा आहे — मी तुम्हाला या विषयांवर त्वरित मदत करू शकते:\n• महाराष्ट्र हॉस्पिटल बिल २०२६ दंड, नियम आणि त्रिभाषिक वेबसाइट\n• तुमच्या क्लिनिकसाठी थेट डेमो लिंक ("Preview for [Clinic Name]")\n• पेट्रोलियम ML, AI प्रकल्प, सॉफ्टवेअर व वेब डेव्हलपमेंट\n• निश्चित दर (₹ / $), डिलिव्हरी वेळ किंवा थेट ईमेल पाठवणे.',
        'मैं नोवा हूँ — मैं इन विषयों में आपकी तुरंत सहायता कर सकती हूँ:\n• महाराष्ट्र अस्पताल बिल 2026 जुर्माना, नियम और त्रिभाषी वेबसाइट\n• अपने क्लिनिक के लिए लाइव डेमो लिंक ("Preview for [Clinic Name]")\n• पेट्रोलियम ML, AI सिस्टम्स, सॉफ्टवेयर और वेब डेवलपमेंट\n• निश्चित पैकेज (₹ / $), डिलीवरी समय या सीधा ईमेल भेजना।'
      ),
      actions: [
        { label: L('Send Direct Enquiry ->', 'थेट ईमेल पाठवा ->', 'सीधा ईमेल भेजें ->'), primary: true, onClick: () => appendInlineEnquiryForm(raw) },
        { label: L('Hospital Compliance Page', 'हॉस्पिटल नियम पेज', 'अस्पताल नियम पेज'), href: HC_REL_PATH },
      ],
    };
  }

  async function handleUserMessage(text) {
    try {
      const clean = sanitizeField(text, 400);
      if (!clean) return;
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
      const typing = document.createElement('div');
      typing.className = 'pk-ai-msg bot pk-ai-typing';
      typing.setAttribute('aria-label', 'Nova is typing');
      typing.innerHTML = '<span></span><span></span><span></span>';
      msgsEl.appendChild(typing);
      msgsEl.scrollTop = msgsEl.scrollHeight;
      setTimeout(() => {
        try {
          typing.remove();
          addBotMsg(res.text, res.actions);
          if (res.showForm) appendInlineEnquiryForm();
        } catch (_) {}
      }, 180);
    } catch (_) {
      addBotMsg('Please try rephrasing your question, or contact Priyesh directly at te.priyesh@gmail.com / +91 7030079638.');
    }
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
      b.addEventListener('click', () => handleUserMessage(label));
      chipsEl.appendChild(b);
    });
  }

  function setLang(next, announce) {
    lang = UI[next] ? next : 'en';
    document.querySelectorAll('[data-ai-lang]').forEach(b => {
      b.classList.toggle('active', b.dataset.aiLang === lang);
    });
    const d = UI[lang];
    const fabTxt = document.getElementById('pkAiFabText');
    const titleEl = document.getElementById('pkAiTitle');
    const subEl = document.getElementById('pkAiSub');
    if (fabTxt) fabTxt.textContent = d.fab;
    if (titleEl) titleEl.textContent = d.title;
    if (subEl) subEl.textContent = d.sub;
    if (inputEl) inputEl.placeholder = d.placeholder;
    renderChips();
    if (announce && msgsEl.children.length) {
      addBotMsg(L(
        'Switched to English. How may I assist you?',
        'भाषा मराठी निवडली आहे. तुम्हाला कशाबद्दल माहिती हवी आहे?',
        'भाषा हिंदी चुन ली गई है। मैं आपकी क्या सहायता कर सकती हूँ?'
      ));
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
        addBotMsg(greet);
      }
      setTimeout(() => inputEl?.focus(), 60);
    }
  }

  fab.addEventListener('click', () => setOpen(!isOpen));
  document.getElementById('pkAiClose')?.addEventListener('click', () => setOpen(false));

  document.querySelectorAll('[data-ai-lang]').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.aiLang, true));
  });

  formEl?.addEventListener('submit', e => {
    e.preventDefault();
    const val = (inputEl && inputEl.value || '').trim();
    if (!val) return;
    inputEl.value = '';
    handleUserMessage(val);
  });

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen) setOpen(false);
  });

  window.PKDirectMail = {
    send: async payload => (await sendDirectEmail(payload)).ok,
    sendDetailed: sendDirectEmail,
    email: EMAIL,
  };
  window.NovaAssistant = { ask: q => buildReply(q), setLang: l => setLang(l, false) };

  setLang(lang, false);
})();
