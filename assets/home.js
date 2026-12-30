'use strict';

(() => {
  const WHATSAPP_NUM = '917030079638';
  const EMAIL = 'te.priyesh@gmail.com';
  const ASSET_PREFIX = 'assets';

  // -1. 20-Language Welcome Preloader (10 Foreign + 10 Indian Regional + Curved Curtain Lift)
  (function initWelcomePreloader() {
    const container = document.getElementById('loadingContainer');
    const screen = document.getElementById('loadingScreen');
    const wordsWrap = document.getElementById('loadingWords');
    const wordEl = document.getElementById('loadingWord');
    const metaEl = document.getElementById('loadingLangMeta');
    const progEl = document.getElementById('loadingProgressBar');
    const skipBtn = document.getElementById('loadingSkipBtn');
    const heroContainer = document.querySelector('.landing-container');
    if (!container || !screen || !wordEl) {
      document.body.classList.remove('is-loading');
      return;
    }

    const GREETINGS = [
      // 10 Foreign Languages
      { text: 'Welcome', lang: 'English · International' },
      { text: 'Bienvenue', lang: 'French · International' },
      { text: 'Bienvenido', lang: 'Spanish · International' },
      { text: 'Willkommen', lang: 'German · International' },
      { text: 'Benvenuto', lang: 'Italian · International' },
      { text: 'Bem-vindo', lang: 'Portuguese · International' },
      { text: 'ようこそ', lang: 'Japanese · International' },
      { text: '환영합니다', lang: 'Korean · International' },
      { text: 'أهلاً وسهلاً', lang: 'Arabic · International', rtl: true },
      { text: 'Добро пожаловать', lang: 'Russian · International' },
      // 10 Indian Regional Languages
      { text: 'स्वागत है', lang: 'Hindi · Regional' },
      { text: 'સ્વાગત છે', lang: 'Gujarati · Regional' },
      { text: 'ਜੀ ਆਇਆਂ ਨੂੰ', lang: 'Punjabi · Regional' },
      { text: 'স্বাগতম', lang: 'Bengali · Regional' },
      { text: 'வரவேற்கிறோம்', lang: 'Tamil · Regional' },
      { text: 'స్వాగతం', lang: 'Telugu · Regional' },
      { text: 'ಸ್ವಾಗತ', lang: 'Kannada · Regional' },
      { text: 'സ്വാഗതം', lang: 'Malayalam · Regional' },
      { text: 'ସ୍ୱାଗତ', lang: 'Odia · Regional' },
      { text: 'सुस्वागतम्', lang: 'Marathi · Maharashtra' },
    ];

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const skipParam = new URLSearchParams(window.location.search).get('no-intro') === '1';
    let alreadySeen = false;
    try { alreadySeen = sessionStorage.getItem('pk_intro_seen') === '1'; } catch (_) {}

    let finished = false;
    let exiting = false;
    let stepTimer = null;
    let swapTimer = null;

    function finishLoader() {
      if (finished) return;
      finished = true;
      clearTimeout(stepTimer);
      clearTimeout(swapTimer);
      try { sessionStorage.setItem('pk_intro_seen', '1'); } catch (_) {}
      container.classList.add('is-done');
      document.body.classList.remove('is-loading');
      if (heroContainer) {
        heroContainer.style.transform = '';
        heroContainer.style.opacity = '';
        heroContainer.style.willChange = '';
      }
    }

    if (reducedMotion || skipParam || alreadySeen) {
      finishLoader();
      return;
    }

    // Prepare subtle synced hero lift
    if (heroContainer) {
      heroContainer.style.willChange = 'transform, opacity';
      heroContainer.style.transform = 'translate3d(0, 68px, 0) scale(0.96)';
      heroContainer.style.opacity = '0.25';
    }

    function runCurvedCurtainExit() {
      if (exiting || finished) return;
      exiting = true;
      clearTimeout(stepTimer);
      clearTimeout(swapTimer);

      const duration = 1050;
      const start = performance.now();
      const STEPS = 32;

      function frame(now) {
        if (finished) return;
        const E = Math.min(1, (now - start) / duration);
        const R = 1 - Math.pow(1 - E, 3); // cubic ease-out

        const vw = window.innerWidth || 1280;
        const vh = window.innerHeight || 720;
        const maxCurve = Math.min(vw * 0.35, vh * 0.45);
        const bow = maxCurve * (0.35 + 0.65 * Math.sin(E * Math.PI));
        const baseBottom = vh * (1 - R) - bow * R;

        const pts = ['0% 0%', '100% 0%'];
        for (let i = STEPS; i >= 0; i--) {
          const A = i / STEPS;
          const xPct = (A * 100).toFixed(3);
          const yPx = baseBottom + bow * 4 * A * (1 - A);
          const yPct = ((yPx / vh) * 100).toFixed(3);
          pts.push(`${xPct}% ${yPct}%`);
        }
        screen.style.clipPath = `polygon(${pts.join(', ')})`;

        if (wordsWrap) {
          const wordOp = E > 0.08 ? Math.max(0, 1 - (E - 0.08) * 3.5) : 1;
          wordsWrap.style.opacity = wordOp.toFixed(3);
          wordsWrap.style.transform = `translate(-50%, calc(-50% - ${(R * 54).toFixed(1)}px))`;
        }
        if (heroContainer) {
          const yHero = (1 - R) * 68;
          const scHero = 0.96 + 0.04 * R;
          heroContainer.style.transform = `translate3d(0, ${yHero.toFixed(1)}px, 0) scale(${scHero.toFixed(4)})`;
          heroContainer.style.opacity = (0.25 + 0.75 * R).toFixed(3);
        }

        if (E < 1) requestAnimationFrame(frame);
        else finishLoader();
      }
      requestAnimationFrame(frame);
    }

    function showWord(idx) {
      if (finished || exiting) return;
      const item = GREETINGS[idx];
      wordEl.textContent = item.text;
      wordEl.dir = item.rtl ? 'rtl' : 'ltr';
      if (metaEl) {
        const num = String(idx + 1).padStart(2, '0');
        metaEl.textContent = `${num} / ${GREETINGS.length} · ${item.lang}`;
      }
      if (progEl) {
        progEl.style.width = `${(((idx + 1) / GREETINGS.length) * 100).toFixed(1)}%`;
      }
      wordEl.classList.remove('is-fading');

      const isFirst = idx === 0;
      const isLast = idx === GREETINGS.length - 1;

      if (isLast) {
        // Hold Marathi finale for 1.15s before 1.05s curved curtain lift (~18s total showcase)
        stepTimer = setTimeout(runCurvedCurtainExit, 1150);
        return;
      }

      // 18-second unhurried showcase across all 20 greetings (10 international + 10 regional)
      const holdMs = isFirst ? 1050 : 660;
      stepTimer = setTimeout(() => {
        if (finished || exiting) return;
        wordEl.classList.add('is-fading');
        swapTimer = setTimeout(() => showWord(idx + 1), 160);
      }, holdMs);
    }

    // Allow instant skip via button, click anywhere, or Escape key
    skipBtn?.addEventListener('click', e => { e.stopPropagation(); runCurvedCurtainExit(); });
    container.addEventListener('click', runCurvedCurtainExit, { once: true });
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !finished) runCurvedCurtainExit();
    });

    // Hard failsafe (24s > ~18s showcase) so body can never remain locked
    setTimeout(finishLoader, 24000);
    showWord(0);
  })();

  // Mobile Menu Drawer Toggle (Home)
  (function initHomeMobileMenu() {
    const btn = document.getElementById('btnHomeMobMenu');
    const drawer = document.getElementById('homeMobDrawer');
    if (!btn || !drawer) return;
    const setOpen = open => {
      drawer.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Close' : 'Menu';
    };
    btn.addEventListener('click', () => setOpen(drawer.hidden));
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    window.addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) setOpen(false); });
  })();

  // Skeleton Shimmer Fade-In for Lazy-Loaded Images
  function wireImageSkeletons(root) {
    (root || document).querySelectorAll('.img-skeleton img').forEach(img => {
      const box = img.closest('.img-skeleton');
      const mark = () => box && box.classList.add('loaded');
      if (img.complete && img.naturalWidth > 0) mark();
      else { img.addEventListener('load', mark, { once: true }); img.addEventListener('error', mark, { once: true }); }
    });
  }
  wireImageSkeletons(document);

  // Subtle interactive 3D tilt on Hero 5-stream stage (desktop pointer)
  const stageCard = document.querySelector('.stream-stage');
  if (stageCard && window.matchMedia('(pointer: fine)').matches) {
    stageCard.addEventListener('pointermove', e => {
      const r = stageCard.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -5;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
      stageCard.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });
    stageCard.addEventListener('pointerleave', () => {
      stageCard.style.transform = '';
    });
  }

  // 0. Scroll Progress Bar + Smooth Reveal Observer + Subtle Stage Tilt
  const scrollBar = document.getElementById('scrollProgress');
  if (scrollBar) {
    const updateScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollBar.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
  }

  // Smooth scroll reveal across major sections
  const revealTargets = document.querySelectorAll('.about-section, .whatIDO, .career-info-box, .work-top, .techstack-inner, .pricing-wrap, .cta-section');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in-view');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }

  // 1. Custom Glowing Sky-Blue Orb Cursor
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

  // 3. Animated 5-Stream Real Visual Showcase (Flagship Healthcare First · Petroleum · AI · Software · Web Dev)
  const STREAMS = [
    {
      num: '01',
      tab: 'SevaTirth',
      role: 'MAHARASHTRA HEALTHCARE WEB & AI',
      title: 'SevaTirth Polyclinic — 2-Side Bill 2026 Suite',
      desc: 'Flagship 2-side clinic platform: Patient Portal (A–Z Care, MR/HI/EN rates, Doctor QR) + Staff & Doctor Window (live queue, vitals, Rx, Clause 11 billing).',
      img: `${ASSET_PREFIX}/streams/healthcare.webp`,
      href: 'sevatirth/',
      external: false,
    },
    {
      num: '02',
      tab: 'Petroleum',
      role: 'PETROLEUM & SCIENTIFIC ML',
      title: 'Petroleum Technology & Energy Analytics',
      desc: 'Physics-informed drilling, reservoir analytics, well-log ML & geothermal optimization · 8 public repositories.',
      img: `${ASSET_PREFIX}/streams/petroleum.webp`,
      href: 'https://github.com/priyeshskulkarni?tab=repositories',
      external: true,
    },
    {
      num: '03',
      tab: 'AI & Agents',
      role: 'AI AGENTS & VOICE SYSTEMS',
      title: 'Multi-Agent Control Planes & Voice AI',
      desc: 'NEXUS-AgentOps (LangGraph, MCP, Foundry/Copilot Studio/Agent 365), 9-agent Revenue-OS & Twilio Voice Receptionists (96/96 tests).',
      img: `${ASSET_PREFIX}/streams/ai.webp`,
      href: '#work',
      external: false,
    },
    {
      num: '04',
      tab: 'Software',
      role: 'SOFTWARE & SECURITY ENGINEER',
      title: 'Production Backends & Static Code Audits',
      desc: 'shipcheck zero-dependency Python security auditor (27/27 tests, green CI), FastAPI services & 48h bug rescues.',
      img: `${ASSET_PREFIX}/streams/software.webp`,
      href: 'https://github.com/priyeshskulkarni/shipcheck',
      external: true,
    },
    {
      num: '05',
      tab: 'Web & Apps',
      role: 'FULL-STACK WEB & MOBILE',
      title: 'SaaS Dashboards, Cloud & Android Apps',
      desc: 'TypeScript, Next.js, Python, Kotlin Android, PostgreSQL, Docker & AWS infrastructure deployed cleanly.',
      img: `${ASSET_PREFIX}/streams/webdev.webp`,
      href: '#packages',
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
      slide.className = `stream-slide img-skeleton${idx === 0 ? ' active' : ''}`;
      const extAttr = s.external ? 'target="_blank" rel="noopener noreferrer"' : '';
      const loadAttr = idx === 0 ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
      slide.innerHTML = `
        <img src="${s.img}" alt="${s.title}" ${loadAttr} />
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
      wireImageSkeletons(slide);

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
      title: 'NEXUS-AgentOps — Enterprise Multi-Agent Platform',
      cat: 'Multi-Agent AI · LangGraph · MCP · Microsoft AI',
      tools: '5 Specialist Agents · MCP JSON-RPC 2.0 · RBAC & HITL · OpenTelemetry · Ollama · Azure Foundry / Copilot Studio / Agent 365 · 16/16 Tests',
      chips: ['LangGraph + MCP', 'Microsoft AI', '100/100 shipcheck'],
      img: `${ASSET_PREFIX}/work/nexus-agentops.webp`,
      href: 'https://github.com/priyeshskulkarni/NEXUS-AgentOps',
      external: true,
    },
    {
      num: '02',
      title: 'SevaTirth Polyclinic (Patient + Doctor Desk)',
      cat: '2-Side Clinic Platform · Bill 2026 · DPDP',
      tools: 'Patient Portal (A–Z Care, MR/HI/EN Rates, QR) · Staff & Doctor Window (Live Queue, Vitals, Rx, Clause 11 Billing)',
      chips: ['2-Side Suite', 'Doctor Desk', 'Bill 2026'],
      img: `${ASSET_PREFIX}/streams/healthcare.webp`,
      href: 'sevatirth/',
      external: false,
    },
    {
      num: '03',
      title: 'Revenue-OS — 9-Agent AI Workflow Office',
      cat: 'Autonomous Multi-Agent · n8n Workflow Canvas',
      tools: '9 Specialist Agents · Embedded shipcheck Security Firewall · SQLite WAL CRM · SSRF-Safe Browser · HITL Outreach · 10/10 Tests',
      chips: ['9 Agents', 'n8n Canvas', '10/10 Tests'],
      img: `${ASSET_PREFIX}/work/revenue-os.webp`,
      href: 'https://github.com/priyeshskulkarni/Revenue-OS',
      external: true,
    },
    {
      num: '04',
      title: 'voice-receptionist-ai — Inbound AI Phone Agent',
      cat: 'Production Voice AI · Twilio ConversationRelay',
      tools: 'Twilio ConversationRelay · FastAPI · Streaming LLMs · Barge-In · Grounded FAQ · Atomic SQLite Booking · 96/96 Tests',
      chips: ['Voice AI', '96/96 Tests', '100/100 shipcheck'],
      img: `${ASSET_PREFIX}/work/voice-receptionist.webp`,
      href: 'https://github.com/priyeshskulkarni/voice-receptionist-ai',
      external: true,
    },
    {
      num: '05',
      title: 'shipcheck — Static Security Auditor',
      cat: 'Open Source · Software & AI Readiness',
      tools: 'Python 3.12 Stdlib · AST Scanning · Secret & Prompt-Injection Detection · 27/27 Tests · Green GitHub CI',
      chips: ['Python', '27 Tests', '100/100'],
      img: `${ASSET_PREFIX}/streams/software.webp`,
      href: 'https://github.com/priyeshskulkarni/shipcheck',
      external: true,
    },
    {
      num: '06',
      title: 'Petroleum & Scientific ML Suite',
      cat: 'Applied AI · Energy Engineering',
      tools: 'Physics-Informed Drilling · Reservoir Analytics · Well-Log ML · Equipment Failure Prediction',
      chips: ['8 Public Repos', 'SciML', 'Petroleum'],
      img: `${ASSET_PREFIX}/streams/petroleum.webp`,
      href: 'https://github.com/priyeshskulkarni?tab=repositories',
      external: true,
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
        <a class="work-image img-skeleton" href="${p.href}" ${targetAttr} ${p.prefill ? `data-prefill="${p.prefill}"` : ''} aria-label="Open ${p.title}">
          <img class="work-photo" src="${p.img}" alt="${p.title}" loading="lazy" decoding="async" />
          <div class="work-img-chips">${p.chips.map(c => `<span class="work-img-chip">${c}</span>`).join('')}</div>
          <span class="work-link-badge" aria-hidden="true">↗</span>
        </a>
      `;
      workFlex.appendChild(box);
      wireImageSkeletons(box);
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

  // Drag-to-scroll on horizontal Work track for tactile desktop exploration
  const track = document.getElementById('workTrack');
  document.getElementById('workPrev')?.addEventListener('click', () => track?.scrollBy({ left: -520, behavior: 'smooth' }));
  document.getElementById('workNext')?.addEventListener('click', () => track?.scrollBy({ left: 520, behavior: 'smooth' }));
  if (track) {
    let down = false, startX = 0, startScroll = 0;
    track.addEventListener('pointerdown', e => {
      if (e.target.closest('a, button')) return;
      down = true; startX = e.clientX; startScroll = track.scrollLeft;
    });
    window.addEventListener('pointermove', e => {
      if (!down) return;
      track.scrollLeft = startScroll - (e.clientX - startX);
    }, { passive: true });
    window.addEventListener('pointerup', () => { down = false; });
  }

  // 7. TECH STACK — Inverted Pyramid of 30 REAL Official Brand SVG Logos (10 - 8 - 6 - 4 - 2)
  const TECH_USAGE = {
    python: 'Primary language · NEXUS-AgentOps, Revenue-OS, shipcheck security auditor, Voice AI & 8 Petroleum ML repos',
    fastapi: 'High-concurrency async APIs, MCP JSON-RPC 2.0 servers, Twilio WebSockets & telemetry dashboards',
    typescript: 'NEXUS-AgentOps React control plane, strict type safety & modern React/Next.js SaaS interfaces',
    javascript: 'Zero-dependency interactive web apps, ISO QR encoders & client-side compliance engines',
    react: 'NEXUS-AgentOps multi-agent dashboard, SaaS UIs & responsive web portals',
    nextjs: 'SEO-first web platforms, SSR landing pages & full-stack TypeScript deployments',
    nodejs: 'API gateways, webhooks, automation scripts & real-time event pipelines',
    kotlin: 'Native Android mobile application development & clean offline-first clients',
    cplusplus: 'High-performance numerical simulation & computational modelling routines',
    android: 'Production mobile builds, clinic companion tools & native device integrations',
    pytorch: 'Deep learning & physics-informed neural networks for energy & industrial systems',
    tensorflow: 'Predictive modelling, model calibration & industrial failure forecasting',
    numpy: 'Vectorised scientific computing & subsurface engineering calculations',
    pandas: 'Well-log data pipelines, structured analytics & clean dataset curation',
    threejs: 'Interactive real-time 3D WebGL visualisations & live desktop command scenes',
    html5: 'Semantic accessible markup, JSON-LD SEO & Clause 11 trilingual medical rate cards',
    css3: 'Minimalist responsive design systems, dark/light themes & A4 @media print sheets',
    tailwindcss: 'Rapid precision interface engineering for SaaS & startup MVPs',
    aws: 'AWS Certified Cloud Practitioner · EC2, S3, IAM, RDS, VPC, CloudWatch & SQS (Nexidex & FORSTU.CO)',
    docker: 'Non-root hardened container builds, NEXUS-AgentOps Compose stack & reproducible deployments',
    kubernetes: 'Container orchestration, rolling updates & resilient service scaling (Nexidex Info-Designs)',
    terraform: 'Infrastructure-as-code & Ansible automation for repeatable, auditable AWS deployments',
    githubactions: 'Automated pytest/CI matrices across NEXUS-AgentOps, Revenue-OS, shipcheck & Jenkins pipelines',
    linux: 'Server hardening, systemd services, reverse proxies & production diagnostics',
    postgresql: 'Transactional relational schemas, indexing & multi-tenant SaaS backends',
    sqlite: 'WAL-mode embedded local databases with atomic double-booking locks',
    redis: 'Low-latency caching, rate-limiting & multi-worker WebSocket pub/sub',
    git: 'Clean branch workflows, review-ready PRs & deterministic release tagging',
    github: 'Open-source tooling (shipcheck, 8 Energy ML repos) & GitHub Pages HTTPS hosting',
    vscode: 'Daily engineering environment with automated static checks & debugging',
  };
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
  const stackBar = document.getElementById('stackDetailBar');
  if (pyrEl) {
    PYRAMID_ROWS.forEach(row => {
      const rDiv = document.createElement('div');
      rDiv.className = 'pyramid-row';
      row.forEach(([slug, label]) => {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'tech-tile';
        const inv = DARK_ICONS.has(slug) ? ' class="icon-invert"' : '';
        tile.innerHTML = `<img src="${ASSET_PREFIX}/icons/${slug}.svg" alt="${label}"${inv} loading="lazy" /><span>${label}</span>`;
        const showDetail = () => {
          if (stackBar) stackBar.innerHTML = `<strong>${label}</strong><span>${TECH_USAGE[slug] || 'Production engineering stack'}</span>`;
        };
        tile.addEventListener('mouseenter', showDetail);
        tile.addEventListener('focus', showDetail);
        tile.addEventListener('click', showDetail);
        rDiv.appendChild(tile);
      });
      pyrEl.appendChild(rDiv);
    });
  }

  // Subtle Animated Sky-Blue Wireframe Mesh behind Tech Stack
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
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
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
  document.querySelectorAll('[data-demo-hire]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('dialog')?.close();
      openContact(btn.dataset.demoHire);
    });
  });

  function readBrief() {
    const f = new FormData(form);
    return {
      name: String(f.get('name') || '').trim(),
      contact: String(f.get('contact') || '').trim(),
      area: String(f.get('area') || '').trim(),
      brief: String(f.get('brief') || '').trim(),
      honey: String(f.get('_honey') || '').trim(),
    };
  }

  document.getElementById('sendWhatsappBtn')?.addEventListener('click', () => {
    if (!form.reportValidity()) return;
    const { name, contact, area, brief } = readBrief();
    const text = `Hi Priyesh,\n\nName/Org: ${name}\nContact: ${contact}\nCategory: ${area}\nDetails: ${brief}`;
    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    dialog.close();
  });

  form?.addEventListener('submit', async e => {
    e.preventDefault();
    const { name, contact, area, brief, honey } = readBrief();
    if (honey) return;
    const btn = document.getElementById('sendEmailDirectBtn');
    const status = document.getElementById('contactStatus');
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
    if (status) {
      status.hidden = false;
      status.style.borderColor = 'var(--line-hi)';
      status.style.color = 'var(--muted)';
      status.textContent = `Sending directly to ${EMAIL}…`;
    }

    let ok = false;
    try {
      if (window.PKDirectMail && typeof window.PKDirectMail.send === 'function') {
        ok = await window.PKDirectMail.send({ name, contact, category: area, message: brief });
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            _subject: `[Website Lead] ${area} — ${name}`,
            _template: 'table',
            _captcha: 'false',
            Name: name,
            Contact: contact,
            Category: area,
            Message: brief,
          }),
        });
        ok = res.ok;
      }
    } catch (_) {
      ok = false;
    }

    if (ok) {
      if (status) {
        status.style.borderColor = '#10b981';
        status.style.color = '#34d399';
        status.textContent = `Message delivered directly to ${EMAIL}. Thank you, ${name} — I will reply shortly.`;
      }
      if (btn) { btn.textContent = 'Sent'; }
      form.reset();
    } else {
      if (status) {
        status.style.borderColor = '#f59e0b';
        status.style.color = '#f59e0b';
        status.textContent = 'Could not reach the direct mail relay from this network. Click "Send via WhatsApp" for instant delivery.';
      }
      if (btn) { btn.disabled = false; btn.textContent = 'Send Directly to Email →'; }
    }
  });
})();
