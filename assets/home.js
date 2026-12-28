'use strict';

(() => {
  const WHATSAPP_NUM = '917030079638';
  const EMAIL = 'te.priyesh@gmail.com';

  // 1. Custom Glowing Lavender Orb Cursor
  const cursor = document.getElementById('cursorMain');
  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    let cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY;
      cursor.classList.add('visible');
    }, { passive: true });
    document.addEventListener('pointerover', e => {
      if (e.target.closest('a, button, .what-content, .tech-tile')) cursor.classList.add('expanded');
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

  // 3. Kinetic Dual-Layer Hero Role Rotator
  const ROLES = [
    ['FULL-STACK & WEB BUILDER', 'AI & SOFTWARE<br />ENGINEER'],
    ['ENERGY & HEALTHCARE TECH', 'FULL-STACK &amp; WEB<br />DEVELOPER'],
    ['AI & SOFTWARE ENGINEER', 'HEALTHCARE &amp; ENERGY<br />SYSTEMS BUILDER'],
  ];
  let roleIdx = 0;
  const rotBox = document.getElementById('roleRotator');
  const roleGhost = document.getElementById('roleGhost');
  const roleMain = document.getElementById('roleMain');
  if (rotBox && roleGhost && roleMain) {
    setInterval(() => {
      rotBox.classList.add('swapping');
      setTimeout(() => {
        roleIdx = (roleIdx + 1) % ROLES.length;
        roleGhost.textContent = ROLES[roleIdx][0];
        roleMain.innerHTML = ROLES[roleIdx][1];
        rotBox.classList.remove('swapping');
      }, 360);
    }, 3600);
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

  // 6. MY WORK — Alternating Horizontal Showcase with Bespoke Dark-Violet Vector Plates
  const PROJECTS = [
    {
      num: '01',
      title: 'Maharashtra Hospital Compliance Suite',
      cat: 'Healthcare Web · Bill 2026 · DPDP',
      tools: 'HTML5 · Marathi / Hindi / English · Offline ISO QR SVG · Print-Synced Reception Standee',
      href: 'hospital-demo.html',
      external: false,
      svg: `
        <svg class="work-preview-svg" viewBox="0 0 460 235" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1d1130"/><stop offset="100%" stop-color="#0b080c"/></linearGradient></defs>
          <rect width="460" height="235" fill="url(#g1)"/>
          <rect x="24" y="24" width="412" height="187" rx="10" fill="#120c19" stroke="#363636"/>
          <rect x="42" y="42" width="110" height="14" rx="4" fill="#c2a4ff" opacity="0.9"/>
          <rect x="312" y="40" width="106" height="20" rx="10" fill="#231932" stroke="#c2a4ff" stroke-opacity="0.5"/>
          <text x="365" y="54" fill="#eae5ec" font-size="9.5" text-anchor="middle" font-family="Geist,sans-serif">EN · मराठी · हिंदी</text>
          <line x1="42" y1="74" x2="418" y2="74" stroke="#2c2436"/>
          <text x="42" y="96" fill="#eae5ec" font-size="11" font-family="Geist,sans-serif">OPD-01  General Consultation</text>
          <text x="320" y="96" fill="#c2a4ff" font-size="11" font-family="monospace">₹500</text>
          <text x="42" y="122" fill="#adacac" font-size="11" font-family="Geist,sans-serif">LAB-01  Complete Blood Count (CBC)</text>
          <text x="320" y="122" fill="#c2a4ff" font-size="11" font-family="monospace">₹350</text>
          <text x="42" y="148" fill="#adacac" font-size="11" font-family="Geist,sans-serif">WRD-03  ICU Bed + Multipara Monitor</text>
          <text x="320" y="148" fill="#c2a4ff" font-size="11" font-family="monospace">₹6,500</text>
          <rect x="358" y="156" width="46" height="46" rx="4" fill="#fff"/>
          <rect x="364" y="162" width="12" height="12" fill="#0b080c"/><rect x="386" y="162" width="12" height="12" fill="#0b080c"/><rect x="364" y="184" width="12" height="12" fill="#0b080c"/><rect x="380" y="178" width="8" height="8" fill="#0b080c"/>
          <text x="42" y="186" fill="#7f40ff" font-size="10" font-family="monospace">CLAUSE 11 · DOCTOR QR VERIFIED · DPDP CONSENT</text>
        </svg>`,
    },
    {
      num: '02',
      title: 'shipcheck — Static Code Auditor',
      cat: 'Open Source · Security & AI Readiness',
      tools: 'Python 3.12 Stdlib · AST Scanning · Secret Detection · 27/27 Tests · Green CI',
      href: 'https://github.com/priyeshskulkarni/shipcheck',
      external: true,
      svg: `
        <svg class="work-preview-svg" viewBox="0 0 460 235" xmlns="http://www.w3.org/2000/svg">
          <rect width="460" height="235" fill="#100b16"/>
          <rect x="24" y="24" width="412" height="187" rx="10" fill="#0b080c" stroke="#363636"/>
          <circle cx="44" cy="42" r="4" fill="#c2a4ff"/><circle cx="58" cy="42" r="4" fill="#7f40ff"/><circle cx="72" cy="42" r="4" fill="#363636"/>
          <text x="42" y="76" fill="#c2a4ff" font-size="11" font-family="monospace">$ python shipcheck.py --repo target</text>
          <text x="42" y="102" fill="#eae5ec" font-size="11" font-family="monospace">SHIP-READINESS SCORE: 100/100 [Ship-ready]</text>
          <rect x="42" y="114" width="370" height="8" rx="4" fill="#1e1726"/>
          <rect x="42" y="114" width="370" height="8" rx="4" fill="#c2a4ff"/>
          <text x="42" y="148" fill="#adacac" font-size="10.5" font-family="monospace">Critical: 0   High: 0   Medium: 0   Secrets: CLEAN</text>
          <text x="42" y="172" fill="#adacac" font-size="10.5" font-family="monospace">Checks: Prompt Injection · LLM Timeouts · Shell=True</text>
          <text x="42" y="196" fill="#7f40ff" font-size="10" font-family="monospace">27/27 UNIT TESTS PASSING · ZERO DEPENDENCIES</text>
        </svg>`,
    },
    {
      num: '03',
      title: 'AI Inbound Voice Receptionist',
      cat: 'Voice AI · Real-Time Telephony',
      tools: 'Twilio ConversationRelay · FastAPI · Streaming LLMs · Barge-In · SQLite · 96/96 Tests',
      href: '#contact',
      external: false,
      prefill: 'AI Agent / Voice AI Phone Receptionist',
      svg: `
        <svg class="work-preview-svg" viewBox="0 0 460 235" xmlns="http://www.w3.org/2000/svg">
          <rect width="460" height="235" fill="#130c1c"/>
          <rect x="24" y="24" width="412" height="187" rx="10" fill="#0b080c" stroke="#363636"/>
          <text x="42" y="52" fill="#c2a4ff" font-size="11" font-family="monospace">WS /ws/relay · LIVE STREAMING CALL</text>
          <g fill="#c2a4ff" opacity="0.88">
            <rect x="60" y="96" width="8" height="36" rx="4"/><rect x="80" y="76" width="8" height="76" rx="4"/>
            <rect x="100" y="64" width="8" height="100" rx="4"/><rect x="120" y="84" width="8" height="60" rx="4"/>
            <rect x="140" y="72" width="8" height="84" rx="4"/><rect x="160" y="92" width="8" height="44" rx="4"/>
          </g>
          <rect x="210" y="74" width="204" height="34" rx="6" fill="#1b1424" stroke="#7f40ff"/>
          <text x="222" y="95" fill="#eae5ec" font-size="10.5" font-family="monospace">check_availability() → OK</text>
          <rect x="210" y="118" width="204" height="34" rx="6" fill="#1b1424" stroke="#c2a4ff"/>
          <text x="222" y="139" fill="#c2a4ff" font-size="10.5" font-family="monospace">book_appointment() → SAVED</text>
          <text x="42" y="194" fill="#adacac" font-size="10" font-family="monospace">96 TESTS OK · 100/100 AUDIT · BARGE-IN ENABLED</text>
        </svg>`,
    },
    {
      num: '04',
      title: 'Petroleum & Scientific ML Suite',
      cat: 'Applied AI · Energy Engineering',
      tools: 'Python · Physics-Informed ML · Drilling · Reservoir · Well-Log · 8 Public Repos',
      href: 'https://github.com/priyeshskulkarni?tab=repositories',
      external: true,
      svg: `
        <svg class="work-preview-svg" viewBox="0 0 460 235" xmlns="http://www.w3.org/2000/svg">
          <rect width="460" height="235" fill="#0f0a17"/>
          <rect x="24" y="24" width="412" height="187" rx="10" fill="#0b080c" stroke="#363636"/>
          <path d="M44 176 L416 176 M44 134 L416 134 M44 92 L416 92" stroke="#231c2e" stroke-width="1"/>
          <path d="M44 172 Q120 162 178 128 T305 84 T416 56" fill="none" stroke="#c2a4ff" stroke-width="3"/>
          <path d="M44 178 Q128 156 190 140 T320 106 T416 82" fill="none" stroke="#7f40ff" stroke-width="2" stroke-dasharray="5 5"/>
          <text x="44" y="52" fill="#eae5ec" font-size="11" font-family="monospace">SCIENTIFIC ML · ENERGY FRONTIER</text>
          <text x="44" y="198" fill="#adacac" font-size="10" font-family="monospace">DRILLING · RESERVOIR · WELL-LOG · GEOTHERMAL</text>
        </svg>`,
    },
    {
      num: '05',
      title: 'Revenue_OS — Multi-Agent AI Office',
      cat: 'Autonomous Software · 3D WebGL Desktop App',
      tools: 'Python · Three.js 3D Studio · PyWebView · SQLite WAL · Standalone Windows .EXE',
      href: '#contact',
      external: false,
      prefill: 'Full-Stack Web App / SaaS / Mobile',
      svg: `
        <svg class="work-preview-svg" viewBox="0 0 460 235" xmlns="http://www.w3.org/2000/svg">
          <rect width="460" height="235" fill="#120c1a"/>
          <rect x="24" y="24" width="412" height="187" rx="10" fill="#0b080c" stroke="#363636"/>
          <circle cx="230" cy="116" r="56" fill="none" stroke="#7f40ff" stroke-width="1.5" stroke-dasharray="4 4"/>
          <circle cx="230" cy="116" r="24" fill="#211632" stroke="#c2a4ff" stroke-width="2"/>
          <circle cx="136" cy="86" r="11" fill="#181124" stroke="#c2a4ff"/><circle cx="324" cy="86" r="11" fill="#181124" stroke="#c2a4ff"/>
          <circle cx="136" cy="148" r="11" fill="#181124" stroke="#7f40ff"/><circle cx="324" cy="148" r="11" fill="#181124" stroke="#7f40ff"/>
          <text x="42" y="50" fill="#c2a4ff" font-size="10.5" font-family="monospace">9 AUTONOMOUS AGENTS · REAL-TIME 3D OFFICE</text>
          <text x="42" y="196" fill="#adacac" font-size="10" font-family="monospace">LOOPBACK SECURED · IN-APP BROWSER · AUTO-PILOT</text>
        </svg>`,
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
          <div class="work-tools"><strong>Tools &amp; Architecture</strong>${p.tools}</div>
        </div>
        <a class="work-image" href="${p.href}" ${targetAttr} ${p.prefill ? `data-prefill="${p.prefill}"` : ''} aria-label="Open ${p.title}">
          ${p.svg}
          <span class="work-link-badge" aria-hidden="true">↗</span>
        </a>
      `;
      workFlex.appendChild(box);
    });

    const ctaBox = document.createElement('div');
    ctaBox.className = 'work-cta-box';
    ctaBox.innerHTML = `
      <span class="eyebrow">Maharashtra &amp; Worldwide</span>
      <h3>Want to see the Hospital Compliance Spec?</h3>
      <p class="muted small" style="margin:0">Interactive Bill 2026 penalty tier checker, Marathi/Hindi/English checklists, and instant personalized demo generator.</p>
      <a class="cta-btn cta-btn-hire" href="healthcare.html">Explore Hospital Compliance →</a>
    `;
    workFlex.appendChild(ctaBox);
  }

  const track = document.getElementById('workTrack');
  document.getElementById('workPrev')?.addEventListener('click', () => track?.scrollBy({ left: -520, behavior: 'smooth' }));
  document.getElementById('workNext')?.addEventListener('click', () => track?.scrollBy({ left: 520, behavior: 'smooth' }));

  // 7. TECH STACK — Symmetrical Inverted Pyramid (10 - 8 - 6 - 4 - 2 = 30 tiles)
  const PYRAMID_ROWS = [
    [
      ['Py', 'Python'], ['FA', 'FastAPI'], ['TS', 'TypeScript'], ['JS', 'JavaScript'], ['Nx', 'Next.js'],
      ['Re', 'React'], ['Nd', 'Node.js'], ['Kt', 'Kotlin'], ['C++', 'C++'], ['SQL', 'SQL'],
    ],
    [
      ['AI', 'LLMs'], ['Tw', 'Twilio AI'], ['3D', 'Three.js'], ['PT', 'PyTorch'],
      ['RG', 'RAG'], ['WS', 'WebSockets'], ['H5', 'HTML5'], ['C3', 'CSS3'],
    ],
    [
      ['AWS', 'AWS Cloud'], ['Dk', 'Docker'], ['K8s', 'Kubernetes'],
      ['TF', 'Terraform'], ['CI', 'GH Actions'], ['Lx', 'Linux'],
    ],
    [
      ['PG', 'PostgreSQL'], ['Sq', 'SQLite'], ['Sc', 'AppSec'], ['ML', 'SciML'],
    ],
    [
      ['QR', 'ISO QR'], ['SEO', 'DPDP / SEO'],
    ],
  ];

  const pyrEl = document.getElementById('pyramidStack');
  if (pyrEl) {
    PYRAMID_ROWS.forEach(row => {
      const rDiv = document.createElement('div');
      rDiv.className = 'pyramid-row';
      row.forEach(([abbr, label]) => {
        const tile = document.createElement('div');
        tile.className = 'tech-tile';
        tile.innerHTML = `<div class="tech-abbr">${abbr}</div><span>${label}</span>`;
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
