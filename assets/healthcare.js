'use strict';

(() => {
  const WHATSAPP_NUM = '917030079638';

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

  const prevForm = document.getElementById('previewGenForm');
  if (prevForm) {
    prevForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = (document.getElementById('prevHospitalName').value || '').trim();
      const city = (document.getElementById('prevHospitalCity').value || '').trim();
      const qs = new URLSearchParams();
      if (name) qs.set('name', name);
      if (city) qs.set('city', city);
      window.location.href = `hospital-demo.html?${qs.toString()}`;
    });
  }
})();
