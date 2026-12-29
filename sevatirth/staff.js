/* SevaTirth Polyclinic — Side 2: Staff, Reception & Doctor Desk Engine
 * Minimalistic, WCAG-accessible clinic management synced live with Patient Side:
 * - Real-time shared queue (Patient online DPDP bookings + Reception walk-ins)
 * - Doctor Window: filter by specialist, Call Next Patient, Vitals, Diagnosis, Rx, Lab Orders & A4 Prescription
 * - Reception & Queue: 1-click walk-in registration & status workflow
 * - Clause 11 Billing: locked to published single-source rates + written consent + A4 Itemised Bill
 * - Rates & Clinic Settings: edits propagate live across Patient Side, Billing & A4 Print
 */
'use strict';

(() => {
  const App = window.SevaTirthApp;
  if (!App) return;

  const STORAGE_KEY = 'sevatirth_clinic_v2';
  const DEPT_DEFAULT_OPD = {
    'General Medicine & Fever Clinic': 'OPD-01',
    'Gynaecology & Maternity Care': 'OPD-02',
    'Orthopaedics & Spine Clinic': 'OPD-03',
    'Paediatrics & Immunization': 'OPD-04',
    'Dental & Oral Surgery': 'DEN-01',
    'Pathology & Digital Imaging': 'LAB-01',
  };

  function doctorForDept(dept) {
    const docs = App.getDoctors();
    return docs.find(d => d.dept === dept) || docs[0];
  }

  function makeSeedPatients() {
    return [
      {
        id: 'p1',
        token: 'ST-2026-101',
        name: 'Asha Deshpande',
        ageSex: '54 F',
        phone: '+91 98220-00101',
        dept: 'General Medicine & Fever Clinic',
        doctor: 'Dr. Madhuri Kulkarni',
        slot: 'Morning OPD (9:00 AM – 12:30 PM)',
        source: 'Online (Patient Side)',
        complaint: 'Low-grade fever & fatigue since 2 days',
        status: 'consulting',
        consentId: 'DPDP-8A4M2K9Q',
        vitals: { bp: '126/82', temp: '100.2', pulse: '84', spo2: '98%' },
        diagnosis: 'Acute Viral Fever (Rule out Dengue)',
        rx: 'Tab Paracetamol 500mg SOS after meals.\nAdequate oral hydration + CBC test today.',
        billItems: [{ code: 'OPD-01', qty: 1 }, { code: 'LAB-01', qty: 1 }],
        paid: false,
        payMode: 'UPI',
        consentExtras: true,
        invoiceNo: 'INV-2026-101',
      },
      {
        id: 'p2',
        token: 'ST-2026-102',
        name: 'Suresh Joshi',
        ageSex: '61 M',
        phone: '+91 98220-00102',
        dept: 'Orthopaedics & Spine Clinic',
        doctor: 'Dr. Nikhil Gokhale',
        slot: 'Morning OPD (9:00 AM – 12:30 PM)',
        source: 'Walk-In (Reception)',
        complaint: 'Right knee stiffness while climbing stairs',
        status: 'waiting',
        consentId: 'DPDP-5R7N3P2W',
        vitals: { bp: '134/86', temp: '98.4', pulse: '76', spo2: '99%' },
        diagnosis: '',
        rx: '',
        billItems: [{ code: 'OPD-03', qty: 1 }, { code: 'RAD-01', qty: 1 }],
        paid: false,
        payMode: 'UPI',
        consentExtras: true,
        invoiceNo: 'INV-2026-102',
      },
      {
        id: 'p3',
        token: 'ST-2026-103',
        name: 'Meena Kulkarni',
        ageSex: '31 F',
        phone: '+91 98220-00103',
        dept: 'Gynaecology & Maternity Care',
        doctor: 'Dr. Sujata Deshpande',
        slot: 'Morning OPD (9:00 AM – 12:30 PM)',
        source: 'Online (Patient Side)',
        complaint: 'Thyroid follow-up & routine antenatal check',
        status: 'waiting',
        consentId: 'DPDP-9C2T6V4X',
        vitals: { bp: '116/74', temp: '98.6', pulse: '78', spo2: '99%' },
        diagnosis: '',
        rx: '',
        billItems: [{ code: 'OPD-02', qty: 1 }, { code: 'LAB-02', qty: 1 }],
        paid: false,
        payMode: 'UPI',
        consentExtras: true,
        invoiceNo: 'INV-2026-103',
      },
      {
        id: 'p4',
        token: 'ST-2026-104',
        name: 'Prakash Shinde',
        ageSex: '46 M',
        phone: '+91 98220-00104',
        dept: 'Dental & Oral Surgery',
        doctor: 'Dr. Siddharth Patwardhan',
        slot: 'Afternoon OPD (12:30 PM – 4:00 PM)',
        source: 'Walk-In (Reception)',
        complaint: 'Ultrasonic scaling & molar sensitivity',
        status: 'waiting',
        consentId: 'DPDP-3K9L1B8Z',
        vitals: { bp: '122/80', temp: '98.5', pulse: '74', spo2: '99%' },
        diagnosis: '',
        rx: '',
        billItems: [{ code: 'DEN-01', qty: 1 }, { code: 'DEN-02', qty: 1 }],
        paid: false,
        payMode: 'Card',
        consentExtras: true,
        invoiceNo: 'INV-2026-104',
      },
      {
        id: 'p5',
        token: 'ST-2026-100',
        name: 'Aarav Bhosale',
        ageSex: '6 M',
        phone: '+91 98220-00100',
        dept: 'Paediatrics & Immunization',
        doctor: 'Dr. Pranjal Joshi',
        slot: 'Morning OPD (9:00 AM – 12:30 PM)',
        source: 'Online (Patient Side)',
        complaint: 'Seasonal cough & nebulization follow-up',
        status: 'completed',
        consentId: 'DPDP-1H6J4D7M',
        vitals: { bp: '96/62', temp: '98.7', pulse: '94', spo2: '99%' },
        diagnosis: 'Mild Reactive Airway (Resolved)',
        rx: 'Single-sitting nebulization completed.\nWarm fluids, avoid cold drinks for 5 days.',
        billItems: [{ code: 'OPD-04', qty: 1 }, { code: 'DAY-01', qty: 1 }],
        paid: true,
        payMode: 'UPI',
        consentExtras: true,
        invoiceNo: 'INV-2026-100',
      },
    ];
  }

  function loadPatients() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    return makeSeedPatients();
  }

  let patients = loadPatients();
  let activeMode = 'patient';
  let activeStaffTab = 'doctor';
  let selectedPatientId = patients[0]?.id || null;
  let billingPatientId = patients[0]?.id || null;
  let lastBookedPatientId = null;
  let queueFilter = 'all';

  function savePatients() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(patients)); } catch (_) {}
  }

  function findRate(code) {
    return App.getRates().find(r => r.code === code);
  }

  function calcPatientTotal(p) {
    return (p.billItems || []).reduce((sum, it) => {
      const r = findRate(it.code);
      return sum + (r ? Number(r.fee) * Number(it.qty || 1) : 0);
    }, 0);
  }

  function statusLabel(st) {
    if (st === 'consulting') return App.t ? App.t('st_consulting') : 'In Consultation';
    if (st === 'completed') return App.t ? App.t('st_completed') : 'Completed';
    return App.t ? App.t('st_waiting') : 'Waiting';
  }

  /* ── Portal Mode Switcher (Patient Side vs Staff & Doctor Desk) ───────── */
  const patientPortal = document.getElementById('patientPortal');
  const staffPortal = document.getElementById('staffPortal');
  const tabPatient = document.getElementById('tabModePatient');
  const tabStaff = document.getElementById('tabModeStaff');
  const patientNav = document.getElementById('patientMainNav');
  const patientActs = document.getElementById('patientHeaderActs');
  const staffActs = document.getElementById('staffHeaderActs');

  function setPortalMode(mode, staffTab, focusPatientId) {
    activeMode = mode === 'staff' ? 'staff' : 'patient';
    const isStaff = activeMode === 'staff';
    if (patientPortal) {
      patientPortal.hidden = isStaff;
      if (!isStaff) { patientPortal.classList.remove('panel-enter'); void patientPortal.offsetWidth; patientPortal.classList.add('panel-enter'); }
    }
    if (staffPortal) {
      staffPortal.hidden = !isStaff;
      if (isStaff) { staffPortal.classList.remove('panel-enter'); void staffPortal.offsetWidth; staffPortal.classList.add('panel-enter'); }
    }
    const mobDrawer = document.getElementById('sevaMobDrawer');
    if (mobDrawer) mobDrawer.hidden = true;
    if (patientNav) patientNav.classList.toggle('hidden', isStaff);
    if (patientActs) patientActs.classList.toggle('hidden', isStaff);
    if (staffActs) staffActs.classList.toggle('hidden', !isStaff);

    if (tabPatient) {
      tabPatient.classList.toggle('active', !isStaff);
      tabPatient.setAttribute('aria-selected', String(!isStaff));
    }
    if (tabStaff) {
      tabStaff.classList.toggle('active', isStaff);
      tabStaff.setAttribute('aria-selected', String(isStaff));
    }

    if (focusPatientId) {
      selectedPatientId = focusPatientId;
      billingPatientId = focusPatientId;
    }
    if (isStaff) {
      setStaffTab(staffTab || activeStaffTab);
      renderAllStaff();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    App.announce(isStaff ? 'Switched to Staff and Doctor Desk.' : 'Switched to Patient Side.');
  }

  tabPatient?.addEventListener('click', () => setPortalMode('patient'));
  tabStaff?.addEventListener('click', () => setPortalMode('staff'));
  document.getElementById('btnHeroOpenStaff')?.addEventListener('click', () => setPortalMode('staff', 'doctor'));
  document.getElementById('btnStaffBackPatient')?.addEventListener('click', () => setPortalMode('patient'));
  document.getElementById('btnJumpStaffRates')?.addEventListener('click', () => setPortalMode('staff', 'rates'));
  document.getElementById('btnHeaderWalkIn')?.addEventListener('click', () => {
    setPortalMode('staff', 'queue');
    setTimeout(() => document.getElementById('wiName')?.focus(), 120);
  });
  document.getElementById('btnTrackInStaff')?.addEventListener('click', () => {
    setPortalMode('staff', 'doctor', lastBookedPatientId || selectedPatientId);
  });

  // Keyboard arrow accessibility on top portal tabs
  [tabPatient, tabStaff].forEach((tab, idx, arr) => {
    tab?.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = arr[(idx + 1) % arr.length];
        next.focus();
        next.click();
      }
    });
  });

  /* ── Staff Sub-Tabs (Doctor Window / Reception / Billing / Rates) ─────── */
  const STAFF_PANES = {
    doctor: 'staffPaneDoctor',
    queue: 'staffPaneQueue',
    billing: 'staffPaneBilling',
    rates: 'staffPaneRates',
  };

  function setStaffTab(tabName) {
    activeStaffTab = STAFF_PANES[tabName] ? tabName : 'doctor';
    document.querySelectorAll('[data-staff-tab]').forEach(btn => {
      const active = btn.dataset.staffTab === activeStaffTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    Object.entries(STAFF_PANES).forEach(([key, paneId]) => {
      const el = document.getElementById(paneId);
      if (el) {
        const show = key === activeStaffTab;
        el.hidden = !show;
        if (show) { el.classList.remove('panel-enter'); void el.offsetWidth; el.classList.add('panel-enter'); }
      }
    });
    if (activeStaffTab === 'rates') App.renderAdminRates();
    if (activeStaffTab === 'billing') renderBilling();
    if (activeStaffTab === 'queue') renderReceptionTable();
    if (activeStaffTab === 'doctor') renderDoctorDesk();
  }

  document.querySelectorAll('[data-staff-tab]').forEach(btn => {
    btn.addEventListener('click', () => setStaffTab(btn.dataset.staffTab));
  });

  /* ── Sync KPIs, Header Count & Patient Hero Queue Banner ──────────────── */
  function renderKPIs() {
    const waiting = patients.filter(p => p.status === 'waiting').length;
    const consulting = patients.filter(p => p.status === 'consulting').length;
    const completed = patients.filter(p => p.status === 'completed').length;
    const billed = patients.filter(p => p.paid).reduce((s, p) => s + calcPatientTotal(p), 0);

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val); };
    setTxt('kpiWaiting', waiting);
    setTxt('kpiConsulting', consulting);
    setTxt('kpiCompleted', completed);
    setTxt('kpiBilled', `₹${billed.toLocaleString('en-IN')}`);
    setTxt('navQueueCount', waiting + consulting);
    const l = App.getLang ? App.getLang() : 'en';
    const qSummary = l === 'mr'
      ? `थेट क्लिनिक रांग: ${waiting} प्रतीक्षेत · ${consulting} तपासणी सुरू · ${completed} पूर्ण`
      : l === 'hi'
        ? `लाइव क्लिनिक कतार: ${waiting} प्रतीक्षारत · ${consulting} परामर्श जारी · ${completed} पूर्ण`
        : `Live Clinic Queue: ${waiting} Waiting · ${consulting} In Consultation · ${completed} Completed`;
    setTxt('heroQueueSummary', qSummary);
  }

  /* ── Populate Select Dropdowns (Doctors, Departments, Rate Items) ─────── */
  function populateStaticDropdowns() {
    const docSel = document.getElementById('docDeskDoctorFilter');
    if (docSel) {
      const prev = docSel.value;
      docSel.innerHTML = '';
      const allOpt = document.createElement('option');
      allOpt.value = 'ALL';
      allOpt.textContent = `All Specialists (${App.getDoctors().length})`;
      docSel.appendChild(allOpt);
      App.getDoctors().forEach(d => {
        const o = document.createElement('option');
        o.value = d.name_en;
        o.textContent = `${d.name_en} — ${d.dept.split('&')[0].trim()}`;
        docSel.appendChild(o);
      });
      if (prev) docSel.value = prev;
    }

    const wiDept = document.getElementById('wiDept');
    if (wiDept) {
      wiDept.innerHTML = '';
      App.getDepartments().forEach(d => {
        const doc = doctorForDept(d.id);
        const o = document.createElement('option');
        o.value = d.id;
        o.textContent = `${d.en} (${doc.name_en})`;
        wiDept.appendChild(o);
      });
    }
    populateRateDropdowns();
  }

  function populateRateDropdowns() {
    ['dwOrderSelect', 'billRateAddSelect'].forEach(selId => {
      const sel = document.getElementById(selId);
      if (!sel) return;
      sel.innerHTML = '';
      App.getRates().forEach(r => {
        const o = document.createElement('option');
        o.value = r.code;
        o.textContent = `${r.code} · ${r.en} — ₹${Number(r.fee).toLocaleString('en-IN')}`;
        sel.appendChild(o);
      });
    });
  }

  /* ── TAB 1: Doctor Consultation & Patient Tracking Window ─────────────── */
  function getFilteredDoctorQueue() {
    const docFilter = document.getElementById('docDeskDoctorFilter')?.value || 'ALL';
    const q = (document.getElementById('docDeskSearch')?.value || '').trim().toLowerCase();
    const rank = { consulting: 0, waiting: 1, completed: 2 };
    return patients
      .filter(p => (docFilter === 'ALL' || p.doctor === docFilter))
      .filter(p => !q || `${p.token} ${p.name} ${p.dept} ${p.complaint} ${p.doctor}`.toLowerCase().includes(q))
      .slice()
      .sort((a, b) => (rank[a.status] ?? 9) - (rank[b.status] ?? 9));
  }

  function renderDoctorDesk() {
    const list = getFilteredDoctorQueue();
    const rail = document.getElementById('docQueueList');
    const meta = document.getElementById('docQueueMeta');
    if (!rail) return;

    if (!list.some(p => p.id === selectedPatientId)) {
      selectedPatientId = list[0]?.id || null;
    }
    if (meta) meta.textContent = `${list.length} patient${list.length === 1 ? '' : 's'} shown`;

    rail.innerHTML = '';
    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'card muted small';
      empty.textContent = 'No patients match this doctor or search filter.';
      rail.appendChild(empty);
    } else {
      list.forEach(p => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `queue-card${p.id === selectedPatientId ? ' selected' : ''}`;
        btn.setAttribute('aria-pressed', String(p.id === selectedPatientId));

        const top = document.createElement('div');
        top.className = 'queue-card-top';
        const tok = document.createElement('span');
        tok.className = 'mono mini';
        tok.style.color = 'var(--blue)';
        tok.style.fontWeight = '700';
        tok.textContent = p.token;
        const pill = document.createElement('span');
        pill.className = `status-pill status-${p.status}`;
        pill.textContent = statusLabel(p.status);
        top.append(tok, pill);

        const nm = document.createElement('strong');
        nm.style.fontSize = '15px';
        nm.style.color = 'var(--navy)';
        nm.textContent = `${p.name} (${p.ageSex})`;

        const sub = document.createElement('div');
        sub.className = 'muted mini';
        sub.textContent = `${p.doctor} · ${p.complaint}`;

        const foot = document.createElement('div');
        foot.className = 'faint mini';
        foot.style.display = 'flex';
        foot.style.justifyContent = 'space-between';
        const src = document.createElement('span');
        src.textContent = p.source;
        const amt = document.createElement('span');
        amt.className = 'mono';
        amt.style.fontWeight = '700';
        amt.style.color = p.paid ? 'var(--green)' : 'var(--ink)';
        amt.textContent = `₹${calcPatientTotal(p).toLocaleString('en-IN')}${p.paid ? ' · Paid' : ''}`;
        foot.append(src, amt);

        btn.append(top, nm, sub, foot);
        btn.addEventListener('click', () => {
          selectedPatientId = p.id;
          renderDoctorDesk();
        });
        rail.appendChild(btn);
      });
    }

    renderActiveDoctorPatient();
  }

  function renderActiveDoctorPatient() {
    const p = patients.find(x => x.id === selectedPatientId);
    const panel = document.getElementById('docActiveWindow');
    if (!panel) return;
    if (!p) {
      document.getElementById('dwName').textContent = 'No patient selected';
      document.getElementById('dwMeta').textContent = 'Register a walk-in or clear filters to view patients.';
      return;
    }

    document.getElementById('dwToken').textContent = p.token;
    const pill = document.getElementById('dwStatusPill');
    pill.className = `status-pill status-${p.status}`;
    pill.textContent = statusLabel(p.status);
    document.getElementById('dwDpdpPill').textContent = `Verified · ${p.consentId}`;
    document.getElementById('dwName').textContent = `${p.name} (${p.ageSex})`;
    document.getElementById('dwMeta').textContent = `${p.dept} · ${p.doctor} · ${p.slot} · ${p.phone}`;

    document.getElementById('vBp').value = p.vitals?.bp || '';
    document.getElementById('vTemp').value = p.vitals?.temp || '';
    document.getElementById('vPulse').value = p.vitals?.pulse || '';
    document.getElementById('vSpo2').value = p.vitals?.spo2 || '';
    document.getElementById('dwComplaint').value = p.complaint || '';
    document.getElementById('dwDiagnosis').value = p.diagnosis || '';
    document.getElementById('dwRx').value = p.rx || '';

    renderDoctorOrderChips(p);
  }

  function renderDoctorOrderChips(p) {
    const wrap = document.getElementById('dwOrderChips');
    const prev = document.getElementById('dwBillPreview');
    if (!wrap) return;
    wrap.innerHTML = '';
    (p.billItems || []).forEach((it, idx) => {
      const r = findRate(it.code);
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip-btn';
      chip.title = 'Click to remove item from bill';
      chip.textContent = `${it.code} · ${r ? r.en.slice(0, 26) : it.code} (₹${r ? r.fee : 0}) ×`;
      chip.addEventListener('click', () => {
        p.billItems.splice(idx, 1);
        savePatients();
        renderDoctorOrderChips(p);
        renderDoctorDesk();
        renderKPIs();
      });
      wrap.appendChild(chip);
    });
    if (prev) prev.textContent = `Clause 11 Bill: ₹${calcPatientTotal(p).toLocaleString('en-IN')}`;
  }

  function saveActiveDoctorEdits(silent) {
    const p = patients.find(x => x.id === selectedPatientId);
    if (!p) return;
    p.vitals = {
      bp: document.getElementById('vBp').value.trim(),
      temp: document.getElementById('vTemp').value.trim(),
      pulse: document.getElementById('vPulse').value.trim(),
      spo2: document.getElementById('vSpo2').value.trim(),
    };
    p.complaint = document.getElementById('dwComplaint').value.trim() || p.complaint;
    p.diagnosis = document.getElementById('dwDiagnosis').value.trim();
    p.rx = document.getElementById('dwRx').value.trim();
    savePatients();
    if (!silent) {
      const n = document.getElementById('dwSaveNotice');
      if (n) {
        n.style.color = 'var(--green)';
        n.textContent = `Saved clinical notes & vitals for ${p.name} at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`;
      }
      App.showToast && App.showToast(`Saved clinical notes for ${p.name}`);
      App.announce(`Clinical notes saved for ${p.name}.`);
    }
  }

  ['vBp', 'vTemp', 'vPulse', 'vSpo2', 'dwComplaint', 'dwDiagnosis', 'dwRx'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => saveActiveDoctorEdits(true));
  });
  document.getElementById('btnDwSave')?.addEventListener('click', () => {
    saveActiveDoctorEdits(false);
    renderDoctorDesk();
  });

  document.querySelectorAll('[data-rx-chip]').forEach(btn => {
    btn.addEventListener('click', () => {
      const ta = document.getElementById('dwRx');
      if (!ta) return;
      const line = btn.dataset.rxChip;
      ta.value = ta.value.trim() ? `${ta.value.trim()}\n${line}` : line;
      saveActiveDoctorEdits(false);
    });
  });

  document.getElementById('btnDwAddOrder')?.addEventListener('click', () => {
    const p = patients.find(x => x.id === selectedPatientId);
    const code = document.getElementById('dwOrderSelect')?.value;
    if (!p || !code) return;
    const existing = (p.billItems || []).find(i => i.code === code);
    if (existing) existing.qty += 1;
    else (p.billItems = p.billItems || []).push({ code, qty: 1 });
    savePatients();
    renderDoctorOrderChips(p);
    renderDoctorDesk();
    renderKPIs();
    App.showToast && App.showToast(`Added ${code} to ${p.name}'s Clause 11 bill`);
    App.announce(`Added ${code} to ${p.name}'s bill.`);
  });

  document.getElementById('btnDwStart')?.addEventListener('click', () => {
    const p = patients.find(x => x.id === selectedPatientId);
    if (!p) return;
    p.status = 'consulting';
    savePatients();
    renderAllStaff();
    App.showToast && App.showToast(`${p.name} marked In Consultation`);
    App.announce(`${p.name} marked In Consultation.`);
  });

  document.getElementById('btnDwComplete')?.addEventListener('click', () => {
    const p = patients.find(x => x.id === selectedPatientId);
    if (!p) return;
    saveActiveDoctorEdits(true);
    p.status = 'completed';
    billingPatientId = p.id;
    savePatients();
    renderAllStaff();
    setStaffTab('billing');
    App.showToast && App.showToast(`Completed consult for ${p.name} — Billing ready`);
    App.announce(`${p.name} consultation completed. Opened Clause 11 Billing.`);
  });

  document.getElementById('btnCallNextPatient')?.addEventListener('click', () => {
    const waiting = getFilteredDoctorQueue().find(p => p.status === 'waiting');
    if (!waiting) {
      App.announce('No waiting patients left in this doctor queue.');
      return;
    }
    waiting.status = 'consulting';
    selectedPatientId = waiting.id;
    savePatients();
    renderAllStaff();
    App.showToast && App.showToast(`Called ${waiting.name} (${waiting.token})`);
    App.announce(`Called next patient ${waiting.name}, token ${waiting.token}.`);
  });

  document.getElementById('docDeskDoctorFilter')?.addEventListener('change', renderDoctorDesk);
  document.getElementById('docDeskSearch')?.addEventListener('input', renderDoctorDesk);

  /* ── Print A4 Prescription / Clinical Visit Summary ───────────────────── */
  document.getElementById('btnDwPrintRx')?.addEventListener('click', () => {
    const p = patients.find(x => x.id === selectedPatientId);
    if (!p) return;
    saveActiveDoctorEdits(true);
    const st = App.getState();
    const doc = App.getDoctors().find(d => d.name_en === p.doctor) || App.getDoctors()[0];
    document.getElementById('rxPrintClinic').textContent = st.name;
    document.getElementById('rxPrintClinicMeta').textContent = `${st.city} · ${st.reg} · Date: ${new Date().toLocaleDateString()}`;
    document.getElementById('rxPrintDoctor').textContent = `${doc.name_en} (${doc.qual})`;
    document.getElementById('rxPrintDocReg').textContent = doc.reg;

    const body = document.getElementById('rxPrintBody');
    body.innerHTML = '';
    const addBlock = (label, text) => {
      const div = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = `${label}: `;
      const span = document.createElement('span');
      span.style.whiteSpace = 'pre-line';
      span.textContent = text || '—';
      div.append(strong, span);
      body.appendChild(div);
    };
    addBlock('Patient', `${p.name} (${p.ageSex}) · Token ${p.token} · DPDP ${p.consentId}`);
    addBlock('Vitals', `BP: ${p.vitals?.bp || '—'} mmHg | Temp: ${p.vitals?.temp || '—'} °F | Pulse: ${p.vitals?.pulse || '—'} bpm | SpO2: ${p.vitals?.spo2 || '—'}`);
    addBlock('Chief Complaint', p.complaint);
    addBlock('Diagnosis', p.diagnosis || 'Clinical evaluation in progress');
    addBlock('Prescription & Advice', p.rx || 'Follow standard OPD advice');
    const orders = (p.billItems || []).map(i => { const r = findRate(i.code); return r ? `${r.code} ${r.en}` : i.code; }).join(', ');
    addBlock('Advised Investigations / Services', orders || 'None');

    document.body.classList.remove('printing-estimate', 'printing-bill');
    document.body.classList.add('printing-rx');
    window.print();
    setTimeout(() => document.body.classList.remove('printing-rx'), 400);
  });

  /* ── TAB 2: Reception & Walk-In Queue Management ──────────────────────── */
  document.getElementById('walkInForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('wiName').value.trim();
    const ageSex = document.getElementById('wiAgeSex').value.trim();
    const phone = document.getElementById('wiPhone').value.trim();
    const dept = document.getElementById('wiDept').value;
    const complaint = document.getElementById('wiComplaint').value.trim();
    if (!name || !dept) return;

    const doc = doctorForDept(dept);
    const num = 105 + patients.length;
    const token = `ST-2026-${num}`;
    const consentId = `DPDP-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
    const opdCode = DEPT_DEFAULT_OPD[dept] || 'OPD-01';
    const rec = {
      id: `p_${Date.now()}`,
      token,
      name,
      ageSex,
      phone,
      dept,
      doctor: doc.name_en,
      slot: 'Walk-In Priority',
      source: 'Walk-In (Reception)',
      complaint,
      status: 'waiting',
      consentId,
      vitals: { bp: '', temp: '', pulse: '', spo2: '' },
      diagnosis: '',
      rx: '',
      billItems: [{ code: opdCode, qty: 1 }],
      paid: false,
      payMode: 'UPI',
      consentExtras: true,
      invoiceNo: `INV-2026-${num}`,
    };
    patients.unshift(rec);
    selectedPatientId = rec.id;
    billingPatientId = rec.id;
    savePatients();
    e.target.reset();
    document.getElementById('wiConsent').checked = true;

    const conf = document.getElementById('wiConfirm');
    if (conf) {
      conf.hidden = false;
      conf.textContent = `Issued ${token} for ${name} → Assigned to ${doc.name_en} (${dept}). Ready in Doctor Window.`;
    }
    renderAllStaff();
    App.showToast && App.showToast(`Issued ${token} for ${name} — added to Doctor Window`);
    App.announce(`Walk-in patient ${name} registered with token ${token}.`);
  });

  document.querySelectorAll('[data-q-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      queueFilter = btn.dataset.qFilter;
      document.querySelectorAll('[data-q-filter]').forEach(b => {
        const active = b.dataset.qFilter === queueFilter;
        b.style.background = active ? 'var(--navy)' : '';
        b.style.color = active ? '#ffffff' : '';
      });
      renderReceptionTable();
    });
  });

  function renderReceptionTable() {
    const tbody = document.getElementById('receptionQueueTbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    const rows = patients.filter(p => queueFilter === 'all' || p.status === queueFilter);
    rows.forEach(p => {
      const tr = document.createElement('tr');

      const tdTok = document.createElement('td');
      tdTok.className = 'mono';
      tdTok.style.fontWeight = '700';
      tdTok.style.color = 'var(--blue)';
      tdTok.textContent = p.token;

      const tdPat = document.createElement('td');
      const strong = document.createElement('strong');
      strong.textContent = `${p.name} (${p.ageSex})`;
      const sm = document.createElement('small');
      sm.textContent = `${p.phone} · ${p.consentId}`;
      tdPat.append(strong, sm);

      const tdDoc = document.createElement('td');
      const d1 = document.createElement('div');
      d1.textContent = p.doctor;
      const d2 = document.createElement('small');
      d2.textContent = p.dept;
      tdDoc.append(d1, d2);

      const tdCmp = document.createElement('td');
      const c1 = document.createElement('div');
      c1.textContent = p.complaint;
      const c2 = document.createElement('small');
      c2.textContent = p.source;
      tdCmp.append(c1, c2);

      const tdSt = document.createElement('td');
      const sel = document.createElement('select');
      sel.setAttribute('aria-label', `Status for ${p.name}`);
      sel.style.padding = '5px 8px';
      sel.style.borderRadius = '6px';
      sel.style.border = '1px solid var(--line-strong)';
      [['waiting', statusLabel('waiting')], ['consulting', statusLabel('consulting')], ['completed', statusLabel('completed')]].forEach(([val, lbl]) => {
        const o = document.createElement('option');
        o.value = val;
        o.textContent = lbl;
        if (p.status === val) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener('change', () => {
        p.status = sel.value;
        savePatients();
        renderAllStaff();
      });
      tdSt.appendChild(sel);

      const tdAct = document.createElement('td');
      tdAct.style.display = 'flex';
      tdAct.style.gap = '6px';
      tdAct.style.flexWrap = 'wrap';
      const bDoc = document.createElement('button');
      bDoc.type = 'button';
      bDoc.className = 'btn btn-sm btn-rect btn-primary';
      bDoc.textContent = 'Doctor';
      bDoc.addEventListener('click', () => { selectedPatientId = p.id; setStaffTab('doctor'); });
      const bBill = document.createElement('button');
      bBill.type = 'button';
      bBill.className = 'btn btn-sm btn-rect';
      bBill.textContent = p.paid ? 'Paid' : 'Bill';
      bBill.addEventListener('click', () => { billingPatientId = p.id; setStaffTab('billing'); });
      tdAct.append(bDoc, bBill);

      tr.append(tdTok, tdPat, tdDoc, tdCmp, tdSt, tdAct);
      tbody.appendChild(tr);
    });
  }

  /* ── TAB 3: Clause 11 Transparent Itemised Billing Desk ───────────────── */
  function renderBilling() {
    const sel = document.getElementById('billPatientSelect');
    if (!sel) return;
    sel.innerHTML = '';
    patients.forEach(p => {
      const o = document.createElement('option');
      o.value = p.id;
      o.textContent = `${p.token} · ${p.name} (${p.doctor})${p.paid ? ' [PAID]' : ''}`;
      if (p.id === billingPatientId) o.selected = true;
      sel.appendChild(o);
    });
    const p = patients.find(x => x.id === sel.value) || patients[0];
    if (!p) return;
    billingPatientId = p.id;

    document.getElementById('billPatientSummary').textContent =
      `${p.name} (${p.ageSex}) · ${p.dept} · ${p.doctor} · DPDP Consent: ${p.consentId} · Source: ${p.source}`;
    document.getElementById('billInvTitle').textContent = `${p.invoiceNo} — ${p.name}`;
    const badge = document.getElementById('billPaidBadge');
    badge.className = `status-pill ${p.paid ? 'status-completed' : 'status-waiting'}`;
    badge.textContent = p.paid ? `Paid (${p.payMode})` : 'Pending Payment';
    document.getElementById('billConsentCheck').checked = !!p.consentExtras;
    document.getElementById('billPayMode').value = p.payMode || 'UPI';

    const listEl = document.getElementById('billItemsList');
    listEl.innerHTML = '';
    let grand = 0;
    (p.billItems || []).forEach((it, idx) => {
      const r = findRate(it.code);
      if (!r) return;
      const sub = Number(r.fee) * Number(it.qty || 1);
      grand += sub;

      const row = document.createElement('div');
      row.className = 'est-row';
      const left = document.createElement('div');
      const nm = document.createElement('strong');
      nm.style.display = 'block';
      nm.textContent = `${r.code} · ${r.en}`;
      const subTxt = document.createElement('span');
      subTxt.className = 'faint mini';
      subTxt.textContent = `Official published rate: ₹${Number(r.fee).toLocaleString('en-IN')}`;
      left.append(nm, subTxt);

      const right = document.createElement('div');
      right.className = 'est-qty';
      const bM = document.createElement('button');
      bM.type = 'button';
      bM.textContent = '−';
      bM.addEventListener('click', () => {
        if (it.qty <= 1) p.billItems.splice(idx, 1); else it.qty -= 1;
        savePatients(); renderBilling(); renderKPIs();
      });
      const qS = document.createElement('span');
      qS.className = 'mono mini';
      qS.textContent = String(it.qty);
      const bP = document.createElement('button');
      bP.type = 'button';
      bP.textContent = '+';
      bP.addEventListener('click', () => {
        it.qty = Math.min(20, (it.qty || 1) + 1);
        savePatients(); renderBilling(); renderKPIs();
      });
      const val = document.createElement('span');
      val.className = 'mono';
      val.style.fontWeight = '700';
      val.style.minWidth = '64px';
      val.style.textAlign = 'right';
      val.textContent = `₹${sub.toLocaleString('en-IN')}`;
      right.append(bM, qS, bP, val);
      row.append(left, right);
      listEl.appendChild(row);
    });
    if (!(p.billItems || []).length) {
      const empty = document.createElement('p');
      empty.className = 'muted small';
      empty.textContent = 'No bill items yet. Add a service from the official rate card on the left.';
      listEl.appendChild(empty);
    }

    document.getElementById('billGrandTotal').textContent = `₹${grand.toLocaleString('en-IN')}`;
    const btnPaid = document.getElementById('btnMarkPaid');
    btnPaid.textContent = p.paid ? `Paid via ${p.payMode} (Update)` : 'Mark Paid & Issue Receipt';
  }

  document.getElementById('billPatientSelect')?.addEventListener('change', e => {
    billingPatientId = e.target.value;
    document.getElementById('billNotice').hidden = true;
    renderBilling();
  });

  document.getElementById('btnBillAddItem')?.addEventListener('click', () => {
    const p = patients.find(x => x.id === billingPatientId);
    const code = document.getElementById('billRateAddSelect')?.value;
    if (!p || !code) return;
    const ex = (p.billItems || []).find(i => i.code === code);
    if (ex) ex.qty += 1;
    else (p.billItems = p.billItems || []).push({ code, qty: 1 });
    savePatients();
    renderBilling();
    renderKPIs();
  });

  document.getElementById('btnMarkPaid')?.addEventListener('click', () => {
    const p = patients.find(x => x.id === billingPatientId);
    if (!p) return;
    p.paid = true;
    p.payMode = document.getElementById('billPayMode').value;
    p.consentExtras = document.getElementById('billConsentCheck').checked;
    if (p.status === 'waiting') p.status = 'completed';
    savePatients();
    renderAllStaff();
    const bn = document.getElementById('billNotice');
    if (bn) {
      bn.hidden = false;
      bn.textContent = `Receipt ${p.invoiceNo} settled via ${p.payMode} for ₹${calcPatientTotal(p).toLocaleString('en-IN')} · Matched 100% with Clause 11 published rates.`;
    }
    App.showToast && App.showToast(`Paid ₹${calcPatientTotal(p).toLocaleString('en-IN')} (${p.payMode}) · ${p.invoiceNo}`);
    App.announce(`Invoice ${p.invoiceNo} marked paid for ₹${calcPatientTotal(p)}.`);
  });

  document.getElementById('btnPrintOfficialBill')?.addEventListener('click', () => {
    const p = patients.find(x => x.id === billingPatientId);
    if (!p) return;
    const st = App.getState();
    const doc = App.getDoctors().find(d => d.name_en === p.doctor) || App.getDoctors()[0];
    document.getElementById('billPrintClinic').textContent = st.name;
    document.getElementById('billPrintMeta').textContent = `${st.city} · ${st.reg} · Date: ${new Date().toLocaleString()}`;
    document.getElementById('billPrintInv').textContent = p.invoiceNo;
    document.getElementById('billPrintStatus').textContent = p.paid ? `PAID (${p.payMode})` : 'ESTIMATE / PENDING';
    document.getElementById('billPrintPatient').textContent =
      `Patient: ${p.name} (${p.ageSex}) · Token: ${p.token} · Doctor: ${doc.name_en} (${doc.reg}) · DPDP Consent: ${p.consentId}`;

    const tbody = document.getElementById('billPrintTbody');
    tbody.innerHTML = '';
    let grand = 0;
    (p.billItems || []).forEach(it => {
      const r = findRate(it.code);
      if (!r) return;
      const sub = Number(r.fee) * Number(it.qty || 1);
      grand += sub;
      const tr = document.createElement('tr');
      [r.code, r.en, String(it.qty), `₹${Number(r.fee).toLocaleString('en-IN')}`, `₹${sub.toLocaleString('en-IN')}`].forEach((val, idx) => {
        const td = document.createElement('td');
        if (idx === 0 || idx >= 3) td.className = 'mono';
        td.textContent = val;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    document.getElementById('billPrintTotal').textContent = `₹${grand.toLocaleString('en-IN')}`;
    document.getElementById('billPrintPolicy').textContent =
      `Clause 11 Compliance Declaration: All charges strictly match the public rate board displayed online and at reception. Prior written consent for optional extras: ${p.consentExtras ? 'Recorded' : 'N/A'}.`;

    document.body.classList.remove('printing-estimate', 'printing-rx');
    document.body.classList.add('printing-bill');
    window.print();
    setTimeout(() => document.body.classList.remove('printing-bill'), 400);
  });

  /* ── Live Sync Listeners from Patient Side (app.js) ───────────────────── */
  App.on('bookingCreated', b => {
    const doc = doctorForDept(b.dept);
    const opdCode = DEPT_DEFAULT_OPD[b.dept] || 'OPD-01';
    const rec = {
      id: `p_${Date.now()}`,
      token: b.token,
      name: b.name,
      ageSex: 'Adult',
      phone: b.phone,
      dept: b.dept,
      doctor: doc.name_en,
      slot: b.slot,
      source: 'Online (Patient Side)',
      complaint: `Online OPD Booking (${b.slot.split('(')[0].trim()})`,
      status: 'waiting',
      consentId: b.consentId,
      vitals: { bp: '', temp: '', pulse: '', spo2: '' },
      diagnosis: '',
      rx: '',
      billItems: [{ code: opdCode, qty: 1 }],
      paid: false,
      payMode: 'UPI',
      consentExtras: true,
      invoiceNo: `INV-${b.token.replace('ST-', '')}`,
    };
    patients.unshift(rec);
    lastBookedPatientId = rec.id;
    selectedPatientId = rec.id;
    billingPatientId = rec.id;
    savePatients();
    renderAllStaff();
  });

  App.on('ratesChanged', () => {
    populateRateDropdowns();
    renderAllStaff();
  });

  App.on('langChanged', () => {
    renderAllStaff();
  });

  document.getElementById('btnResetAllStaff')?.addEventListener('click', () => {
    patients = makeSeedPatients();
    selectedPatientId = patients[0].id;
    billingPatientId = patients[0].id;
    savePatients();
    App.resetRatesAndMeta();
    populateRateDropdowns();
    renderAllStaff();
    App.showToast && App.showToast('Demo patients and clinic rates reset');
    App.announce('Demo patients and clinic rates reset to defaults.');
  });

  function renderAllStaff() {
    renderKPIs();
    renderDoctorDesk();
    renderReceptionTable();
    renderBilling();
  }

  populateStaticDropdowns();
  renderAllStaff();

  // Support deep linking straight to Staff / Doctor Desk (?view=staff or ?view=doctor)
  const viewParam = (new URLSearchParams(window.location.search).get('view') || '').toLowerCase();
  if (viewParam === 'staff' || viewParam === 'doctor') {
    setPortalMode('staff', 'doctor');
  } else if (viewParam === 'queue') {
    setPortalMode('staff', 'queue');
  } else if (viewParam === 'billing') {
    setPortalMode('staff', 'billing');
  }
})();
