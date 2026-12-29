'use strict';

(() => {
  const WHATSAPP_NUM = '917030079638';
  const DEMO_REL_PATH = 'sevatirth/';
  const LIVE_DEMO_ORIGIN = 'https://priyeshskulkarni.github.io/sevatirth/';

  /* ── 1. Mobile Drawer + Scroll Progress + Glowing Cursor ───────────────── */
  const hcMobBtn = document.getElementById('btnHcMobMenu');
  const hcMobDrawer = document.getElementById('hcMobDrawer');
  if (hcMobBtn && hcMobDrawer) {
    const setMenu = open => {
      hcMobDrawer.hidden = !open;
      hcMobBtn.setAttribute('aria-expanded', String(open));
      hcMobBtn.textContent = open ? 'Close' : 'Menu';
    };
    hcMobBtn.addEventListener('click', () => setMenu(hcMobDrawer.hidden));
    hcMobDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    window.addEventListener('keydown', e => { if (e.key === 'Escape' && !hcMobDrawer.hidden) setMenu(false); });
  }

  const progressBar = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!progressBar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(2)}%`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Smooth scroll reveal across compliance sections and cards
  const revealEls = document.querySelectorAll('section.block, .card, .matrix-2 .cell, .matrix-3 .cell');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in-view');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }

  const cursor = document.getElementById('cursorMain');
  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    let cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('mousemove', e => {
      tx = e.clientX;
      ty = e.clientY;
      cursor.classList.add('visible');
    }, { passive: true });
    window.addEventListener('mouseleave', () => cursor.classList.remove('visible'));
    const hoverables = 'a, button, input, select, summary, label.consent-label';
    document.addEventListener('mouseover', e => {
      if (e.target && e.target.closest && e.target.closest(hoverables)) cursor.classList.add('expanded');
    });
    document.addEventListener('mouseout', e => {
      if (e.target && e.target.closest && e.target.closest(hoverables)) cursor.classList.remove('expanded');
    });
    (function loopCursor() {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      const half = cursor.classList.contains('expanded') ? 29 : 17;
      cursor.style.transform = `translate3d(${(cx - half).toFixed(1)}px, ${(cy - half).toFixed(1)}px, 0)`;
      requestAnimationFrame(loopCursor);
    })();
  }

  /* ── 2. 5-Point Compliance Readiness Self-Audit Quiz ───────────────────── */
  const quizChecks = Array.from(document.querySelectorAll('.quiz-check'));
  const quizScoreNum = document.getElementById('quizScoreNum');
  const quizMeterFill = document.getElementById('quizMeterFill');
  const quizMeterBar = document.getElementById('quizMeterBar');
  const quizBadge = document.getElementById('quizBadge');
  const quizSummary = document.getElementById('quizSummary');
  const quizGapList = document.getElementById('quizGapList');
  const quizWaBtn = document.getElementById('quizWhatsappBtn');

  function renderQuiz() {
    if (!quizChecks.length) return;
    let score = 0;
    const missing = [];
    quizChecks.forEach(cb => {
      if (cb.checked) score += Number(cb.dataset.weight || 0);
      else missing.push(cb.dataset.gap || '');
    });

    if (quizScoreNum) quizScoreNum.textContent = `${score}%`;
    if (quizMeterFill) quizMeterFill.style.width = `${score}%`;
    if (quizMeterBar) quizMeterBar.setAttribute('aria-valuenow', String(score));

    if (score === 100) {
      quizBadge.textContent = 'BILL 2026 READY';
      quizSummary.textContent = 'All 5 core website disclosures and DPDP safeguards are covered. Optional upgrade: add a 24/7 AI Phone Receptionist to capture missed calls.';
    } else if (score >= 60) {
      quizBadge.textContent = 'PARTIAL COMPLIANCE';
      quizSummary.textContent = `You have ${score}% coverage, with ${missing.length} remaining statutory requirement${missing.length > 1 ? 's' : ''} to close before Gazette enforcement.`;
    } else {
      quizBadge.textContent = 'HIGH COMPLIANCE GAP';
      quizSummary.textContent = `Current readiness is ${score}%. Closing the ${missing.length} items below takes 24 to 48 hours and prevents rate-display or DPDP exposure.`;
    }

    if (quizGapList) {
      quizGapList.innerHTML = '';
      if (!missing.length) {
        const li = document.createElement('li');
        li.textContent = 'Zero critical website gaps detected. Keep reception rates synced whenever fees change.';
        quizGapList.appendChild(li);
      } else {
        missing.forEach(item => {
          const li = document.createElement('li');
          li.textContent = item;
          quizGapList.appendChild(li);
        });
      }
    }

    if (quizWaBtn) {
      const gapText = missing.length ? ` Missing: ${missing.slice(0, 3).join('; ')}.` : '';
      const msg = `Hi Priyesh, our facility scored ${score}% on the Maharashtra Bill 2026 readiness quiz.${gapText} Please share a trilingual preview and timeline.`;
      quizWaBtn.href = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(msg)}`;
    }
  }

  quizChecks.forEach(cb => cb.addEventListener('change', renderQuiz));
  const quizResetBtn = document.getElementById('quizResetBtn');
  if (quizResetBtn) {
    quizResetBtn.addEventListener('click', () => {
      quizChecks.forEach(cb => { cb.checked = false; });
      renderQuiz();
    });
  }
  const quizSampleBtn = document.getElementById('quizSampleBtn');
  if (quizSampleBtn) {
    quizSampleBtn.addEventListener('click', () => {
      quizChecks.forEach((cb, idx) => { cb.checked = idx === 0; });
      renderQuiz();
    });
  }
  renderQuiz();

  /* ── 3. Interactive Tier & Penalty Calculator ──────────────────────────── */
  const TIERS = {
    clinic: {
      title: 'Clinic / OPD / Day Care / Collection Centre',
      badge: 'STARTER TIER',
      price: '₹12,999',
      missing: 2500,
      overcharge: 5000,
      note: '24-hour delivery with zero ongoing technical management needed from the doctor.',
      checklist: [
        'Searchable HTML consultation & procedure rate card (no scanned PDFs)',
        'Marathi, Hindi & English Patients’ Rights Charter & clinic disclosures',
        'Scannable Doctor Qualification & MMC/NMC Registration QR code',
        'Printable A4 Reception Rate Card + QR standee synced with web rates',
        'HTTPS SSL + DPDP Act, 2023 explicit patient consent on booking form',
      ],
    },
    lab: {
      title: 'Pathology Lab / Diagnostic Centre',
      badge: 'DIAGNOSTICS TIER',
      price: '₹14,999',
      missing: 5000,
      overcharge: 10000,
      note: 'Searchable test catalogue so patients locate CBC, Lipid, Thyroid & imaging fees instantly.',
      checklist: [
        'Filterable web-text rate table for pathology & imaging investigations',
        'Trilingual (Marathi, Hindi, English) test categories & Patients’ Rights Charter',
        'Pathologist / Radiologist registration QR verification profiles',
        'Synced reception printable rate binder + home-collection booking form',
        'HTTPS encryption + DPDP Act explicit consent notice',
      ],
    },
    hosp30: {
      title: 'Hospital / Nursing Home (up to 30 beds)',
      badge: 'STANDARD HOSPITAL TIER',
      price: '₹29,999',
      missing: 10000,
      overcharge: 20000,
      note: 'Built for nursing homes, maternity centres, eye/ortho & multi-specialty hospitals.',
      checklist: [
        'Department-wise HTML rate schedule (OPD, Wards, ICU, OT, Diagnostics)',
        'Instant Marathi, Hindi & English switching across rates & Rights Charter',
        'Doctor directory with individual NMC/MMC verification QR codes (up to 15)',
        'Single-source printable Reception Rate Board (zero web vs. reception drift)',
        'HTTPS + DPDP Act, 2023 explicit consent & prior-consent billing disclosure',
      ],
    },
    hosp100: {
      title: 'Hospital (31 to 100 beds)',
      badge: 'MULTI-SPECIALTY TIER',
      price: '₹55,000+',
      missing: 17500,
      overcharge: 35000,
      note: 'Includes staff rate-update panel so admins update a fee once across web and print.',
      checklist: [
        'Multi-specialty trilingual portal with staff-editable rate schedule',
        'Complete Doctor Verification QR directory across all departments',
        'Explicit non-emergency extra-charge consent & itemised billing policy',
        'DPDP Act consent logging + CERT-In 6-hour cyber incident SOP template',
        'Optional 24/7 AI Phone Receptionist add-on for after-hours OPD calls',
      ],
    },
    hosp100plus: {
      title: 'Multi-Specialty Hospital (Over 100 beds)',
      badge: 'ENTERPRISE + AI TIER',
      price: '₹85,000+',
      missing: 25000,
      overcharge: 50000,
      note: 'Enterprise compliance architecture paired with a 24/7 AI Voice & WhatsApp Patient Desk.',
      checklist: [
        'Enterprise trilingual rate & package transparency portal (Marathi/Hindi/English)',
        'Complete specialist QR verification + department-wise reception QR standees',
        'DPDP Act, 2023 controls, HTTPS hardening & CERT-In breach response playbook',
        '24/7 AI Voice Phone Receptionist for missed calls, FAQs & real slot booking',
        'Dedicated cloud infrastructure, automated backups & monthly SLA',
      ],
    },
  };

  const tierSelect = document.getElementById('tierSelect');
  const ruralCheck = document.getElementById('ruralCheck');

  function fmtINR(n) {
    return 'Up to ₹' + Number(n).toLocaleString('en-IN');
  }

  function renderTier() {
    const key = tierSelect ? tierSelect.value : 'hosp30';
    const t = TIERS[key] || TIERS.hosp30;
    const factor = ruralCheck && ruralCheck.checked ? 0.5 : 1;

    document.getElementById('tierBadge').textContent = t.badge;
    document.getElementById('tierPrice').textContent = t.price;
    document.getElementById('tierTitle').textContent = t.title;
    document.getElementById('tierNote').textContent = t.note + (factor === 0.5 ? ' (50% Gram Panchayat / Scheduled Area cap applied.)' : '');
    document.getElementById('penMissing').textContent = fmtINR(Math.round(t.missing * factor));
    document.getElementById('penOvercharge').textContent = fmtINR(Math.round(t.overcharge * factor));

    const ul = document.getElementById('tierChecklist');
    ul.innerHTML = '';
    t.checklist.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });

    const msg = `Hi Priyesh, I reviewed the Maharashtra Bill 2026 specification for "${t.title}" (${t.price}). Please share a trilingual website preview for our facility.`;
    document.getElementById('tierWhatsappBtn').href = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(msg)}`;
  }

  if (tierSelect) tierSelect.addEventListener('change', renderTier);
  if (ruralCheck) ruralCheck.addEventListener('change', renderTier);
  renderTier();

  /* ── 4. Live Personalized Preview Link Generator ───────────────────────── */
  const prevForm = document.getElementById('previewGenForm');
  const prevName = document.getElementById('prevHospitalName');
  const prevCity = document.getElementById('prevHospitalCity');
  const prevReg = document.getElementById('prevHospitalReg');
  const prevLang = document.getElementById('prevHospitalLang');
  const shareUrlEl = document.getElementById('generatedShareUrl');
  const copyUrlBtn = document.getElementById('copyPreviewUrlBtn');
  const shareWaBtn = document.getElementById('sharePreviewWaBtn');

  function buildPreviewQuery() {
    const qs = new URLSearchParams();
    const n = (prevName && prevName.value || '').trim();
    const c = (prevCity && prevCity.value || '').trim();
    const r = (prevReg && prevReg.value || '').trim();
    const l = (prevLang && prevLang.value || 'en').trim();
    if (n) qs.set('name', n);
    if (c) qs.set('city', c);
    if (r) qs.set('reg', r);
    if (l && l !== 'en') qs.set('lang', l);
    return qs.toString();
  }

  function updatePreviewLink() {
    const q = buildPreviewQuery();
    const fullUrl = q ? `${LIVE_DEMO_ORIGIN}?${q}` : LIVE_DEMO_ORIGIN;
    if (shareUrlEl) shareUrlEl.textContent = fullUrl;
    if (shareWaBtn) {
      const facility = (prevName && prevName.value.trim()) || 'your hospital';
      const txt = `Here is a live Marathi, Hindi & English Maharashtra Bill 2026 compliance preview prepared for ${facility}: ${fullUrl}`;
      shareWaBtn.href = `https://wa.me/?text=${encodeURIComponent(txt)}`;
    }
  }

  [prevName, prevCity, prevReg, prevLang].forEach(el => {
    if (el) el.addEventListener('input', updatePreviewLink);
    if (el) el.addEventListener('change', updatePreviewLink);
  });
  updatePreviewLink();

  async function copyTextWithFeedback(text, btn) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      const orig = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = orig; }, 1600);
    } catch {
      btn.textContent = 'Copy manually';
    }
  }

  if (copyUrlBtn) {
    copyUrlBtn.addEventListener('click', () => {
      copyTextWithFeedback(shareUrlEl ? shareUrlEl.textContent : LIVE_DEMO_ORIGIN, copyUrlBtn);
    });
  }

  if (prevForm) {
    prevForm.addEventListener('submit', e => {
      e.preventDefault();
      const q = buildPreviewQuery();
      window.location.href = q ? `${DEMO_REL_PATH}?${q}` : DEMO_REL_PATH;
    });
  }

  /* ── 5. Interactive Trilingual Statutory Wording Previewer ─────────────── */
  const CLAUSES = {
    en: {
      charterTitle: 'Clause 11 — Rate & Itemised Billing Notice (English)',
      charterBody: 'Standard consultation, diagnostic, and treatment charges are displayed transparently online and at the reception desk. No patient is charged above the published schedule for non-emergency optional services without prior written consent. A complete itemised bill is provided for every visit.',
      dpdpTitle: 'DPDP Act, 2023 — Appointment Consent Clause (English)',
      dpdpBody: 'I voluntarily give explicit consent under the Digital Personal Data Protection (DPDP) Act, 2023 for this clinical establishment to collect my name, phone number, and department selection over HTTPS strictly for appointment scheduling and care coordination. I may request erasure of my contact data at any time.',
    },
    mr: {
      charterTitle: 'कलम ११ — दर पारदर्शकता व तपशीलवार बिल सूचना (मराठी)',
      charterBody: 'ओपीडी तपासणी, पॅथॉलॉजी व उपचारांचे मानक दर आमच्या वेबसाइटवर आणि रिसेप्शन काउंटरवर एकसारखे प्रदर्शित केले आहेत. तातडीच्या नसलेल्या अतिरिक्त सेवेसाठी पूर्व लेखी संमतीशिवाय प्रदर्शित दरापेक्षा जास्त शुल्क आकारले जात नाही. प्रत्येक रुग्णास तपशीलवार (Itemised) बिल दिले जाते.',
      dpdpTitle: 'DPDP कायदा २०२३ — ऑनलाइन अपॉइंटमेंट संमती (मराठी)',
      dpdpBody: 'मी डिजिटल वैयक्तिक डेटा संरक्षण (DPDP) कायदा २०२३ अंतर्गत माझी स्पष्ट संमती देत आहे की माझे नाव, मोबाईल क्रमांक आणि विभागाची माहिती सुरक्षित HTTPS द्वारे केवळ अपॉइंटमेंट नोंदणी व रुग्णसेवेसाठी वापरली जावी. मी कधीही माझ्या डेटाच्या निवारणाची विनंती करू शकतो/शकते.',
    },
    hi: {
      charterTitle: 'धारा 11 — दर पारदर्शिता एवं विस्तृत बिल सूचना (हिंदी)',
      charterBody: 'परामर्श, जांच और उपचार की मानक दरें हमारी वेबसाइट और रिसेप्शन डेस्क पर एक समान प्रदर्शित की गई हैं। गैर-आपातकालीन वैकल्पिक सेवाओं के लिए पूर्व लिखित सहमति के बिना प्रदर्शित दर से अधिक शुल्क नहीं लिया जाता है। प्रत्येक विजिट पर संपूर्ण विस्तृत (Itemised) बिल प्रदान किया जाता है।',
      dpdpTitle: 'DPDP अधिनियम 2023 — अपॉइंटमेंट सहमति खंड (हिंदी)',
      dpdpBody: 'मैं डिजिटल व्यक्तिगत डेटा संरक्षण (DPDP) अधिनियम 2023 के तहत अपनी स्पष्ट सहमति देता/देती हूँ कि मेरा नाम, मोबाइल नंबर और विभाग की जानकारी सुरक्षित HTTPS पर केवल अपॉइंटमेंट शेड्यूल करने के लिए उपयोग की जाए। मैं किसी भी समय अपना डेटा हटाने का अनुरोध कर सकता/सकती हूँ।',
    },
  };

  let clauseLang = 'en';
  const charterTitleEl = document.getElementById('clauseCharterTitle');
  const charterBodyEl = document.getElementById('clauseCharterBody');
  const dpdpTitleEl = document.getElementById('clauseDpdpTitle');
  const dpdpBodyEl = document.getElementById('clauseDpdpBody');

  function renderClausePreview(lang) {
    clauseLang = CLAUSES[lang] ? lang : 'en';
    const d = CLAUSES[clauseLang];
    if (charterTitleEl) charterTitleEl.textContent = d.charterTitle;
    if (charterBodyEl) charterBodyEl.textContent = d.charterBody;
    if (dpdpTitleEl) dpdpTitleEl.textContent = d.dpdpTitle;
    if (dpdpBodyEl) dpdpBodyEl.textContent = d.dpdpBody;
    document.querySelectorAll('[data-clause-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.clauseLang === clauseLang);
    });
  }

  document.querySelectorAll('[data-clause-lang]').forEach(btn => {
    btn.addEventListener('click', () => renderClausePreview(btn.dataset.clauseLang));
  });
  const copyCharterBtn = document.getElementById('copyCharterBtn');
  if (copyCharterBtn) {
    copyCharterBtn.addEventListener('click', () => copyTextWithFeedback(CLAUSES[clauseLang].charterBody, copyCharterBtn));
  }
  const copyDpdpBtn = document.getElementById('copyDpdpBtn');
  if (copyDpdpBtn) {
    copyDpdpBtn.addEventListener('click', () => copyTextWithFeedback(CLAUSES[clauseLang].dpdpBody, copyDpdpBtn));
  }
  renderClausePreview('en');

  /* ── 6. Direct AJAX Website Email Form (Zero mailto popup!) ────────────── */
  const hcForm = document.getElementById('hcDirectForm');
  if (hcForm) {
    hcForm.addEventListener('submit', async e => {
      e.preventDefault();
      const fd = new FormData(hcForm);
      if (fd.get('_honey')) return;
      const name = String(fd.get('name') || '').trim();
      const contact = String(fd.get('contact') || '').trim();
      const message = String(fd.get('message') || '').trim();
      const btn = document.getElementById('hcDirectSubmit');
      const status = document.getElementById('hcDirectStatus');

      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
      if (status) {
        status.hidden = false;
        status.style.borderColor = 'var(--line-hi)';
        status.style.color = 'var(--muted)';
        status.textContent = 'Delivering directly to te.priyesh@gmail.com…';
      }

      const ok = window.PKDirectMail
        ? await window.PKDirectMail.send({ name, contact, category: 'Maharashtra Hospital Compliance Enquiry', message })
        : false;

      if (ok) {
        if (status) {
          status.style.borderColor = '#10b981';
          status.style.color = '#34d399';
          status.textContent = `Sent directly to te.priyesh@gmail.com! Preview for ${name} will be prepared within 24 hours.`;
        }
        if (btn) btn.textContent = 'Sent';
        hcForm.reset();
      } else {
        if (status) {
          status.style.borderColor = '#f59e0b';
          status.style.color = '#f59e0b';
          status.textContent = 'Direct email relay could not be reached right now. Tap WhatsApp +91 7030079638 for immediate delivery.';
        }
        if (btn) { btn.disabled = false; btn.textContent = 'Send Directly to Email →'; }
      }
    });
  }
})();
