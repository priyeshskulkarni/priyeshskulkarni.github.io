'use strict';

(() => {
  const WHATSAPP_NUM = '917030079638';
  const EMAIL = 'te.priyesh@gmail.com';

  const PACKAGES = {
    INR: [
      {
        idx: 'TIER 01 · CLINICS & LABS',
        name: 'Clinic Compliance Starter',
        price: '₹12,999',
        unit: '24–48h delivery',
        desc: 'Complete Maharashtra Bill 2026 & DPDP compliant site for OPD clinics, dental practices, and diagnostic labs.',
        items: [
          'Trilingual web-text rate schedule (Marathi, Hindi, English)',
          'Official Patients’ Rights Charter in all 3 languages',
          'Doctor MMC/NMC registration QR verification cards',
          'Printable A4 Reception Rate Card + QR standee',
          'HTTPS SSL + DPDP explicit consent form (AMC ₹1,500/mo opt.)',
        ],
        prefill: 'Maharashtra Hospital / Clinic Compliant Website',
        cta: 'Request Clinic Scope',
      },
      {
        idx: 'TIER 02 · HOSPITALS & BUSINESSES',
        name: 'Hospital / Full-Stack Sprint',
        price: '₹29,999',
        unit: '3–5 days · 50/50 terms',
        desc: 'Turnkey portal for hospitals up to 30 beds, or a fixed-scope custom web application / security rescue.',
        items: [
          'Multi-department hospital portal or custom SaaS/web app',
          'Single-source rate sync (web + reception print match)',
          'Up to 15 doctor QR profiles + local SEO architecture',
          'Automated tests, security hardening & cloud deployment',
          '14-day post-launch warranty (AMC ₹3,000/mo opt.)',
        ],
        prefill: 'Full-Stack Web App / SaaS / Mobile',
        cta: 'Book Sprint Slot',
        primary: true,
      },
      {
        idx: 'TIER 03 · 31–100+ BEDS & AI',
        name: 'Enterprise Portal + AI Desk',
        price: '₹65,000+',
        unit: '7–14 days · turnkey',
        desc: 'Multi-specialty hospital compliance architecture or full SaaS/ML system with optional 24/7 AI Phone Receptionist.',
        items: [
          'Full trilingual hospital portal with staff rate admin',
          '24/7 AI Voice Phone Receptionist for after-hours booking',
          'Calendar, CRM & webhook integration + live call dashboard',
          'DPDP privacy controls & CERT-In 6h breach SOP template',
          'Dedicated AWS/Docker hosting & monthly maintenance SLA',
        ],
        prefill: 'AI Agent / Voice AI Phone Receptionist',
        cta: 'Schedule Architecture Call',
      },
    ],
    USD: [
      {
        idx: 'SPRINT 01 · 24–48 HOURS',
        name: 'Express Bug-Fix & Audit',
        price: '$750',
        unit: 'flat fee · 50/50',
        desc: 'Targeted resolution for an urgent production bug, failing CI pipeline, or security/API defect.',
        items: [
          'Root-cause fix with clean, minimal review-ready PR',
          'Unit and regression tests verifying edge cases',
          'Full shipcheck static security & AI-code readiness audit',
          'Python, TypeScript, FastAPI, Kotlin, Docker, AWS',
          'Wise / Skydo USD rail with clean invoice',
        ],
        prefill: 'Codebase Rescue, Security Audit or Bug Fix',
        cta: 'Book 48h Rescue',
      },
      {
        idx: 'SPRINT 02 · 3–7 DAYS',
        name: 'Production Rescue or AI Build',
        price: '$1,500 – $2,500',
        unit: 'flat fee · 50/50',
        desc: 'Harden an existing AI/SaaS repo, clear agency backlog, or ship a full-stack feature or Voice AI agent.',
        items: [
          'Complete backend/frontend module or Twilio Voice AI agent',
          'LLM timeout, retry, prompt-injection & error hardening',
          'Containerised Docker deployment & clean runbook',
          'Daily written progress updates with US/EU overlap',
          'Fixed price — zero surprise hourly overages',
        ],
        prefill: 'AI Agent / Voice AI Phone Receptionist',
        cta: 'Reserve Sprint Slot',
        primary: true,
      },
      {
        idx: 'SPRINT 03 · 10–14 DAYS',
        name: 'End-to-End MVP / SciML System',
        price: '$4,000',
        unit: 'complete build',
        desc: 'Ship an investor-ready SaaS MVP, multi-agent workflow, or petroleum/energy scientific ML system.',
        items: [
          'Full architecture, API, web UI, database & auth',
          'AWS / Docker / GitHub Actions CI-CD deployment',
          'Reproducible Python/C++ scientific ML evaluation suite',
          '100% source code ownership & technical documentation',
          'International invoice + instant e-FIRC',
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
        if (opt.textContent.toLowerCase().includes(prefillArea.toLowerCase().slice(0, 14))) {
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
        <div style="margin-top:10px">
          <button type="button" class="${p.primary ? 'primary' : 'button'}" style="width:100%" data-pkg-prefill="${p.prefill}">${p.cta} →</button>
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

  ['enquire', 'enquireHero', 'enquire2'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => openContact());
  });

  document.querySelectorAll('[data-prefill]').forEach(btn => {
    btn.addEventListener('click', () => openContact(btn.dataset.prefill));
  });

  function readBrief() {
    const f = new FormData(form);
    return {
      name: String(f.get('name') || '').trim(),
      area: String(f.get('area') || '').trim(),
      brief: String(f.get('brief') || '').trim(),
    };
  }

  const waBtn = document.getElementById('sendWhatsappBtn');
  if (waBtn && form) {
    waBtn.addEventListener('click', () => {
      if (!form.reportValidity()) return;
      const { name, area, brief } = readBrief();
      const text = `Hi Priyesh,\n\nName/Org: ${name}\nScope: ${area}\nBrief: ${brief}`;
      window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
      dialog.close();
    });
  }

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const { name, area, brief } = readBrief();
      const subject = `Project Enquiry — ${area} (${name})`;
      const body = `Hello Priyesh,\n\nScope: ${area}\n\n${brief}\n\nRegards,\n${name}`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      dialog.close();
    });
  }
})();
