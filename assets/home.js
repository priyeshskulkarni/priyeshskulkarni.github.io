'use strict';

(() => {
  const WHATSAPP_NUM = '917030079638';
  const EMAIL = 'te.priyesh@gmail.com';
  const ASSET_PREFIX = 'assets';

  // 1. Custom Glowing Lavender Orb Cursor
  const cursor = document.getElementById('cursorMain');
  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    let cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY;
      cursor.classList.add('visible');
    }, { passive: true });
    document.addEventListener('pointerover', e => {
      if (e.target.closest('a, button, .what-content, .tech-tile, .stream-tab')) cursor.classList.add('expanded');
      else cursor.classList.remove('expanded');
    });
    const tickCursor = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      const half = cursor.classList.contains('expanded') ? 29 : 17;
      cursor.style.transform = `translate(${cx - half}px, ${cy - half}px)`;
      requestAnimationFrame(tickCursor);
    };
    tickCursor();
  }

  // 2. Magnetic Left Social Icons
  document.querySelectorAll('.social-icons a').forEach(link => {
    link.addEventListener('pointermove', e => {
      const r = link.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.35;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.35;
      link.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    link.addEventListener('pointerleave', () => {
      link.style.transform = 'translate(0, 0)';
    });
  });

  // 3. Animated 5-Stream Real Visual Showcase (Petroleum · AI · Software · Web Dev · Healthcare)
  const STREAMS = [
    {
      num: '01',
      tab: 'Petroleum',
      role: 'PETROLEUM & SCIENTIFIC ML',
      title: 'Petroleum Technology & Energy Analytics',
      desc: 'Physics-informed drilling, reservoir analytics, well-log ML & geothermal optimization · 8 public repositories.',
      img: `${ASSET_PREFIX}/streams/petroleum.webp`,
      href: 'https://github.com/priyeshskulkarni?tab=repositories',
      external: true,
    },
    {
      num: '02',
      tab: 'AI & Agents',
      role: 'AI AGENTS & VOICE SYSTEMS',
      title: 'Multi-Agent AI Offices & Voice Receptionists',
      desc: 'Autonomous 9-agent desktop software (Revenue_OS) & Twilio ConversationRelay streaming phone agents (96/96 tests).',
      img: `${ASSET_PREFIX}/streams/ai.webp`,
      href: '#work',
      external: false,
    },
    {
      num: '03',
      tab: 'Software',
      role: 'SOFTWARE & SECURITY ENGINEER',
      title: 'Production Backends & Static Code Audits',
      desc: 'shipcheck zero-dependency Python security auditor (27/27 tests, green CI), FastAPI services & 48h bug rescues.',
      img: `${ASSET_PREFIX}/streams/software.webp`,
      href: 'https://github.com/priyeshskulkarni/shipcheck',
      external: true,
    },
    {
      num: '04',
      tab: 'Web & Apps',
      role: 'FULL-STACK WEB & MOBILE',
      title: 'SaaS Dashboards, Cloud & Android Apps',
      desc: 'TypeScript, Next.js, Python, Kotlin Android, PostgreSQL, Docker & AWS infrastructure deployed cleanly.',
      img: `${ASSET_PREFIX}/streams/webdev.webp`,
      href: '#packages',
      external: false,
    },
    {
      num: '05',
      tab: 'Healthcare',
      role: 'MAHARASHTRA HEALTHCARE WEB',
      title: 'Bill 2026 Trilingual Hospital Portals',
      desc: 'Marathi, Hindi & English web-text rate cards, Doctor NMC/MMC QR verification, DPDP consent & synced reception print.',
      img: `${ASSET_PREFIX}/streams/healthcare.webp`,
      href: 'hospital-demo.html',
      external: false,
    },
  ];

  const stageEl = document.getElementById('streamStage');
  const tabsEl = document.getElementById('streamTabs');
  const progFill = document.getElementById('streamProgressFill');
  const rotBox = document.getElementById('roleRotator');
  const roleMain = document.getElementById('roleMain');

  let activeStream = 0;
  let slideStart = performance.now();
  const SLIDE_MS = 4800;

  if (stageEl && tabsEl) {
    STREAMS.forEach((s, idx) => {
      const slide = document.createElement('div');
      slide.className = `stream-slide${idx === 0 ? ' active' : ''}`;
      const extAttr = s.external ? 'target="_blank" rel="noopener noreferrer"' : '';
      slide.innerHTML = `
        <img src="${s.img}" alt="${s.title}" />
        <div class="stream-scrim"></div>
        <div class="stream-caption">
          <div>
            <span class="s-tag">${s.num} · ${s.role}</span>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
          </div>
          <a class="stream-open-btn" href="${s.href}" ${extAttr} aria-label="Explore ${s.title}">↗</a>
        </div>
      `;
      stageEl.insertBefore(slide, stageEl.querySelector('.stream-progress'));

      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = `stream-tab${idx === 0 ? ' active' : ''}`;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', String(idx === 0));
      tab.innerHTML = `<span>${s.num}</span><strong>${s.tab}</strong>`;
      tab.addEventListener('click', () => setStream(idx));
      tabsEl.appendChild(tab);
    });

    const slides = Array.from(stageEl.querySelectorAll('.stream-slide'));
    const tabs = Array.from(tabsEl.querySelectorAll('.stream-tab'));

    function setStream(idx) {
      activeStream = idx % STREAMS.length;
      slideStart = performance.now();
      slides.forEach((el, i) => el.classList.toggle('active', i === activeStream));
      tabs.forEach((el, i) => {
        el.classList.toggle('active', i === activeStream);
        el.setAttribute('aria-selected', String(i === activeStream));
      });
      if (rotBox && roleMain) {
        rotBox.classList.add('swapping');
        setTimeout(() => {
          roleMain.textContent = STREAMS[activeStream].role;
          rotBox.classList.remove('swapping');
        }, 180);
      }
    }

    let pausedHover = false;
    stageEl.addEventListener('mouseenter', () => { pausedHover = true; });
    stageEl.addEventListener('mouseleave', () => { pausedHover = false; slideStart = performance.now(); });

    function tickStreams(now) {
      if (!pausedHover) {
        const elapsed = now - slideStart;
        const pct = Math.min(100, (elapsed / SLIDE_MS) * 100);
        if (progFill) progFill.style.width = `${pct}%`;
        if (elapsed >= SLIDE_MS) setStream(activeStream + 1);
      }
      requestAnimationFrame(tickStreams);
    }
    requestAnimationFrame(tickStreams);
  }

  // 4. WHAT I DO Accordion Cards
  const accCards = Array.from(document.querySelectorAll('[data-acc]'));
  accCards.forEach(card => {
    card.addEventListener('click', () => {
      const isActive = card.classList.contains('active');
      accCards.forEach(c => c.classList.remove('active'));
      if (!isActive) card.classList.add('active');
    });
  });

  // 5. Scroll-Driven Glowing Neon-Violet Career Beam
  const careerBox = document.getElementById('careerTimelineBox');
  const careerBeam = document.getElementById('careerBeam');
  if (careerBox && careerBeam) {
    const updateBeam = () => {
      const r = careerBox.getBoundingClientRect();
      const vh = window.innerHeight;
      const prog = Math.min(1, Math.max(0.08, (vh * 0.62 - r.top) / Math.max(1, r.height)));
      careerBeam.style.height = `${Math.round(prog * 100)}%`;
    };
    window.addEventListener('scroll', updateBeam, { passive: true });
    updateBeam();
  }

  // 6. MY WORK — Alternating Horizontal Showcase Using Real High-Res Stream Photography & Screenshots
  const PROJECTS = [
    {
      num: '01',
      title: 'Maharashtra Hospital Compliance Suite',
      cat: 'Healthcare Web · Bill 2026 · DPDP',
      tools: 'Marathi / Hindi / English Rate Cards · ISO QR Doctor Verification · Synced Reception Print',
      chips: ['Bill 2026', 'ISO QR', 'Trilingual'],
      img: `${ASSET_PREFIX}/streams/healthcare.webp`,
      href: 'hospital-demo.html',
      external: false,
    },
    {
      num: '02',
      title: 'shipcheck — Static Security Auditor',
      cat: 'Open Source · Software & AI Readiness',
      tools: 'Python 3.12 Stdlib · AST Scanning · Secret Detection · 27/27 Tests · Green GitHub CI',
      chips: ['Python', '27 Tests', '100/100'],
      img: `${ASSET_PREFIX}/streams/software.webp`,
      href: 'https://github.com/priyeshskulkarni/shipcheck',
      external: true,
    },
    {
      num: '03',
      title: 'Petroleum & Scientific ML Suite',
      cat: 'Applied AI · Energy Engineering',
      tools: 'Physics-Informed Drilling · Reservoir Analytics · Well-Log ML · Equipment Failure Prediction',
      chips: ['8 Public Repos', 'SciML', 'Petroleum'],
      img: `${ASSET_PREFIX}/streams/petroleum.webp`,
      href: 'https://github.com/priyeshskulkarni?tab=repositories',
      external: true,
    },
    {
      num: '04',
      title: 'Revenue_OS — Multi-Agent AI Office',
      cat: 'Autonomous Software · Desktop .EXE',
      tools: '9 Real-Time AI Agents · PyWebView Browser · SQLite WAL · Standalone Windows Executable',
      chips: ['9 Agents', 'Desktop .EXE', 'Auto-Pilot'],
      img: `${ASSET_PREFIX}/streams/ai.webp`,
      href: '#contact',
      external: false,
      prefill: 'AI Agent / Voice AI Phone Receptionist',
    },
    {
      num: '05',
      title: 'AI Voice Receptionist & Web Dashboards',
      cat: 'Full-Stack Web · Twilio Voice AI',
      tools: 'Twilio ConversationRelay · FastAPI · Streaming LLMs · Barge-In · Live WebSockets · 96 Tests',
      chips: ['Voice AI', 'FastAPI', '96 Tests'],
      img: `${ASSET_PREFIX}/streams/webdev.webp`,
      href: '#contact',
      external: false,
      prefill: 'Full-Stack Web App / SaaS / Mobile',
    },
  ];

  const workFlex = document.getElementById('workFlex');
  if (workFlex) {
    PROJECTS.forEach(p => {
      const box = document.createElement('article');
      box.className = 'work-box';
      const targetAttr = p.external ? 'target="_blank" rel="noopener noreferrer"' : '';
      box.innerHTML = `
        <div class="work-info">
          <div class="work-title-row">
            <h3>${p.num}</h3>
            <div>
              <h4>${p.title}</h4>
              <p>${p.cat}</p>
            </div>
          </div>
          <div class="work-tools"><strong>Architecture &amp; Proof</strong>${p.tools}</div>
        </div>
        <a class="work-image" href="${p.href}" ${targetAttr} ${p.prefill ? `data-prefill="${p.prefill}"` : ''} aria-label="Open ${p.title}">
          <img class="work-photo" src="${p.img}" alt="${p.title}" loading="lazy" />
          <div class="work-img-chips">${p.chips.map(c => `<span class="work-img-chip">${c}</span>`).join('')}</div>
          <span class="work-link-badge" aria-hidden="true">↗</span>
        </a>
      `;
      workFlex.appendChild(box);
    });

    const ctaBox = document.createElement('div');
    ctaBox.className = 'work-cta-box';
    ctaBox.innerHTML = `
      <span class="eyebrow">Maharashtra &amp; Worldwide</span>
      <h3>Hospital or Clinic in Maharashtra?</h3>
      <p class="muted small" style="margin:0">Check your exact Bill 2026 tier &amp; penalty caps, and open a custom Marathi/Hindi/English preview with your clinic name.</p>
      <a class="cta-btn cta-btn-hire" href="healthcare.html">Hospital Compliance Guide →</a>
    `;
    workFlex.appendChild(ctaBox);
  }

  const track = document.getElementById('workTrack');
  document.getElementById('workPrev')?.addEventListener('click', () => track?.scrollBy({ left: -520, behavior: 'smooth' }));
  document.getElementById('workNext')?.addEventListener('click', () => track?.scrollBy({ left: 520, behavior: 'smooth' }));

  // 7. TECH STACK — Inverted Pyramid of 30 REAL Official Brand SVG Logos (10 - 8 - 6 - 4 - 2)
  const DARK_ICONS = new Set(['nextjs', 'threejs', 'github', 'pandas']);
  const PYRAMID_ROWS = [
    [
      ['python', 'Python'], ['fastapi', 'FastAPI'], ['typescript', 'TypeScript'], ['javascript', 'JavaScript'], ['react', 'React'],
      ['nextjs', 'Next.js'], ['nodejs', 'Node.js'], ['kotlin', 'Kotlin'], ['cplusplus', 'C++'], ['android', 'Android'],
    ],
    [
      ['pytorch', 'PyTorch'], ['tensorflow', 'TensorFlow'], ['numpy', 'NumPy'], ['pandas', 'Pandas'],
      ['threejs', 'Three.js'], ['html5', 'HTML5'], ['css3', 'CSS3'], ['tailwindcss', 'Tailwind'],
    ],
    [
      ['aws', 'AWS'], ['docker', 'Docker'], ['kubernetes', 'Kubernetes'],
      ['terraform', 'Terraform'], ['githubactions', 'GH Actions'], ['linux', 'Linux'],
    ],
    [
      ['postgresql', 'PostgreSQL'], ['sqlite', 'SQLite'], ['redis', 'Redis'], ['git', 'Git'],
    ],
    [
      ['github', 'GitHub'], ['vscode', 'VS Code'],
    ],
  ];

  const pyrEl = document.getElementById('pyramidStack');
  if (pyrEl) {
    PYRAMID_ROWS.forEach(row => {
      const rDiv = document.createElement('div');
      rDiv.className = 'pyramid-row';
      row.forEach(([slug, label]) => {
        const tile = document.createElement('div');
        tile.className = 'tech-tile';
        const inv = DARK_ICONS.has(slug) ? ' class="icon-invert"' : '';
        tile.innerHTML = `<img src="${ASSET_PREFIX}/icons/${slug}.svg" alt="${label}"${inv} loading="lazy" /><span>${label}</span>`;
        rDiv.appendChild(tile);
      });
      pyrEl.appendChild(rDiv);
    });
  }

  // Subtle Animated Dark-Violet Wireframe Mesh behind Tech Stack
  const wireCanvas = document.getElementById('techWireCanvas');
  if (wireCanvas) {
    const ctx = wireCanvas.getContext('2d');
    const resizeWire = () => {
      wireCanvas.width = wireCanvas.clientWidth || 1200;
      wireCanvas.height = wireCanvas.clientHeight || 600;
    };
    window.addEventListener('resize', resizeWire);
    resizeWire();
    let wt = 0;
    const drawWire = () => {
      wt += 0.012;
      const w = wireCanvas.width, h = wireCanvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(127, 64, 255, 0.22)';
      ctx.lineWidth = 1;
      const cols = 16, rows = 9;
      for (let r = 0; r <= rows; r++) {
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const x = (c / cols) * w;
          const y = (r / rows) * h + Math.sin(c * 0.45 + wt + r * 0.5) * 18;
          if (c === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      for (let c = 0; c <= cols; c++) {
        ctx.beginPath();
        for (let r = 0; r <= rows; r++) {
          const x = (c / cols) * w;
          const y = (r / rows) * h + Math.sin(c * 0.45 + wt + r * 0.5) * 18;
          if (r === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      requestAnimationFrame(drawWire);
    };
    drawWire();
  }

  // 8. Packages (INR / USD Switcher) + Enquiry Dialog
  const PACKAGES = {
    INR: [
      {
        idx: 'CLINICS & DIAGNOSTIC LABS',
        name: 'Clinic Compliance Starter',
        price: '₹12,999',
        unit: '24–48h delivery',
        desc: 'Complete Maharashtra Bill 2026 & DPDP compliant site for OPD clinics, dental practices, and labs.',
        items: [
          'Trilingual web-text rate card (Marathi, Hindi, English)',
          'Patients’ Rights Charter in all 3 languages',
          'Doctor MMC/NMC registration QR verification',
          'Printable A4 Reception Rate + QR Standee',
          'HTTPS SSL + DPDP consent (AMC ₹1,500/mo opt.)',
        ],
        prefill: 'Maharashtra Hospital / Clinic Compliant Website (Bill 2026)',
        cta: 'Book Clinic Setup',
      },
      {
        idx: 'HOSPITALS & BUSINESSES',
        name: 'Hospital / Full-Stack Sprint',
        price: '₹29,999',
        unit: '3–5 days · 50/50',
        desc: 'Turnkey portal for hospitals up to 30 beds, or a fixed-scope custom web app / security rescue.',
        items: [
          'Multi-department hospital portal or custom SaaS app',
          'Single-source sync between web & print rate board',
          'Up to 15 doctor verification QR profiles + SEO',
          'Automated tests, security hardening & cloud deploy',
          '14-day warranty (AMC ₹3,000/mo opt.)',
        ],
        prefill: 'Full-Stack Web App / SaaS / Mobile',
        cta: 'Book Sprint Slot',
        primary: true,
      },
      {
        idx: '31–100+ BEDS & AI SYSTEMS',
        name: 'Enterprise + 24/7 AI Desk',
        price: '₹65,000+',
        unit: '7–14 days · turnkey',
        desc: 'Multi-specialty compliance portal or full AI/SaaS build paired with an automated AI Phone Receptionist.',
        items: [
          'Full trilingual hospital portal with staff rate panel',
          '24/7 AI Voice Phone Receptionist for missed calls',
          'Calendar, CRM & webhook sync + live call dashboard',
          'DPDP governance & CERT-In 6h breach SOP template',
          'Dedicated AWS/Docker hosting & monthly SLA',
        ],
        prefill: 'AI Agent / Voice AI Phone Receptionist',
        cta: 'Schedule Call',
      },
    ],
    USD: [
      {
        idx: '24–48 HOURS · FLAT FEE',
        name: 'Express Bug-Fix & Audit',
        price: '$750',
        unit: '50/50 split',
        desc: 'Targeted resolution for an urgent production bug, failing CI, or security/API defect.',
        items: [
          'Root-cause fix with clean, minimal review-ready PR',
          'Automated unit & regression tests added',
          'Full shipcheck static security readiness audit',
          'Python, TypeScript, FastAPI, Kotlin, Docker, AWS',
          'Wise / Skydo USD invoice + instant e-FIRC',
        ],
        prefill: 'Codebase Security Audit & Bug Rescue',
        cta: 'Book 48h Rescue',
      },
      {
        idx: '3–7 DAYS · MOST POPULAR',
        name: 'Production Rescue / AI Build',
        price: '$1,500 – $2,500',
        unit: 'flat fee',
        desc: 'Harden an existing AI/SaaS repo, clear agency backlog, or ship a full-stack feature or Voice AI agent.',
        items: [
          'Complete web module or Twilio Voice AI phone agent',
          'LLM timeout, retry & prompt-injection hardening',
          'Containerised Docker deployment & runbook',
          'Daily progress updates with US/EU overlap',
          'Fixed price — zero surprise hourly billing',
        ],
        prefill: 'AI Agent / Voice AI Phone Receptionist',
        cta: 'Reserve Sprint Slot',
        primary: true,
      },
      {
        idx: '10–14 DAYS · COMPLETE',
        name: 'Full SaaS MVP / SciML Build',
        price: '$4,000',
        unit: 'end-to-end',
        desc: 'Ship an investor-ready SaaS MVP, multi-agent workflow, or petroleum/energy scientific ML pipeline.',
        items: [
          'Full architecture, API, UI, database & auth',
          'AWS / Docker / GitHub Actions CI-CD deployment',
          'Reproducible Python/C++ scientific ML evaluation',
          '100% source code ownership & handover docs',
          'Clean international invoice',
        ],
        prefill: 'Petroleum / Energy / Scientific ML',
        cta: 'Scope MVP Build',
      },
    ],
  };

  const pricingGrid = document.getElementById('pricingGrid');
  const dialog = document.getElementById('contact-dialog');
  const form = document.getElementById('contact-form');
  const areaSelect = document.getElementById('contactArea');

  function openContact(prefillArea) {
    if (prefillArea && areaSelect) {
      for (const opt of areaSelect.options) {
        if (opt.textContent.toLowerCase().includes(prefillArea.toLowerCase().slice(0, 12))) {
          areaSelect.value = opt.value;
          break;
        }
      }
    }
    if (dialog) dialog.showModal();
  }

  function renderPackages(currency) {
    if (!pricingGrid) return;
    const list = PACKAGES[currency] || PACKAGES.INR;
    pricingGrid.innerHTML = '';
    list.forEach(p => {
      const art = document.createElement('article');
      art.className = 'cell';
      art.innerHTML = `
        <span class="cell-idx">${p.idx}</span>
        <h3>${p.name}</h3>
        <div class="price-num">${p.price} <small>${p.unit}</small></div>
        <p>${p.desc}</p>
        <ul class="spec-list">${p.items.map(i => `<li>${i}</li>`).join('')}</ul>
        <div style="margin-top:12px">
          <button type="button" class="${p.primary ? 'cta-btn cta-btn-hire' : 'cta-btn cta-btn-play'}" style="width:100%;padding:11px 18px;font-size:13.5px" data-pkg-prefill="${p.prefill}">${p.cta} →</button>
        </div>
      `;
      art.querySelector('[data-pkg-prefill]').addEventListener('click', () => openContact(p.prefill));
      pricingGrid.appendChild(art);
    });
  }

  document.querySelectorAll('[data-currency]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cur = btn.dataset.currency;
      document.querySelectorAll('[data-currency]').forEach(b => {
        const active = b.dataset.currency === cur;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderPackages(cur);
    });
  });
  renderPackages('INR');

  ['enquireHero', 'enquireCta'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => openContact());
  });
  document.querySelectorAll('[data-prefill]').forEach(el => {
    el.addEventListener('click', e => {
      if (el.getAttribute('href') === '#contact') {
        e.preventDefault();
        openContact(el.dataset.prefill);
      }
    });
  });
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => btn.closest('dialog')?.close());
  });

  function readBrief() {
    const f = new FormData(form);
    return {
      name: String(f.get('name') || '').trim(),
      area: String(f.get('area') || '').trim(),
      brief: String(f.get('brief') || '').trim(),
    };
  }

  document.getElementById('sendWhatsappBtn')?.addEventListener('click', () => {
    if (!form.reportValidity()) return;
    const { name, area, brief } = readBrief();
    const text = `Hi Priyesh,\n\nName/Org: ${name}\nCategory: ${area}\nDetails: ${brief}`;
    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    dialog.close();
  });

  form?.addEventListener('submit', e => {
    e.preventDefault();
    const { name, area, brief } = readBrief();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project Enquiry — ${area} (${name})`)}&body=${encodeURIComponent(`Hello Priyesh,\n\nCategory: ${area}\n\n${brief}\n\nRegards,\n${name}`)}`;
    dialog.close();
  });
})();
