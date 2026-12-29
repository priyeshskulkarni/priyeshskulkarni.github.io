/* SevaTirth Polyclinic — 100% Working A-to-Z Standalone Clinical Web Application
 * Features:
 * - Full English / मराठी / हिंदी switching across UI, A–Z Care Finder, Departments, Rates, Estimator, Doctors, Charter & Modals
 * - Unified instant hero search across Conditions A–Z, Doctors, and Official Rates
 * - Mayo-inspired circular A–Z Index (all 26 letters A–Z) linked directly to departments & booking
 * - Clause 11 searchable HTML rate schedule + sticky Itemised Bill Estimator + A4 Print Estimate & A4 Print Rate Board
 * - Live Reception Admin Panel syncing clinic details & fees across all languages & print sheets
 * - Offline ISO-18004 SVG QR codes for Reception Standee & Doctor NMC/MMC Verification Modal
 * - DPDP Act, 2023 Appointment Booking with generated token & copyable consent receipt
 */
'use strict';

(() => {
  /* ── Scroll Progress Bar & Pure Sky-Blue Navigation Balloon ───────────── */
  const scrollBar = document.getElementById('scrollBar');
  window.addEventListener('scroll', () => {
    if (!scrollBar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.width = `${h > 0 ? Math.min(100, (window.scrollY / h) * 100).toFixed(1) : 0}%`;
  }, { passive: true });

  const cursorBall = document.getElementById('cursorMain');
  if (cursorBall && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    let cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY;
      cursorBall.classList.add('visible');
    }, { passive: true });
    document.addEventListener('pointerleave', () => cursorBall.classList.remove('visible'));
    const hoverSel = 'a, button, input, select, textarea, .task-card, .doc-card, .queue-card, .dept-card, .az-card';
    document.addEventListener('pointerover', e => {
      cursorBall.classList.toggle('expanded', Boolean(e.target && e.target.closest && e.target.closest(hoverSel)));
    });
    (function tickBalloon() {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      const half = cursorBall.classList.contains('expanded') ? 27 : 17;
      cursorBall.style.transform = `translate3d(${(cx - half).toFixed(1)}px, ${(cy - half).toFixed(1)}px, 0)`;
      requestAnimationFrame(tickBalloon);
    })();
  }

  /* ── Full Trilingual Dictionary (EN / MR / HI) ────────────────────────── */
  const I18N = {
    en: {
      status_open: 'OPD 8 AM – 9 PM',
      util_desk: 'Demo Desk:',
      btn_admin: 'Reception Admin',
      btn_print: 'Print A4 Rates',
      mode_patient: 'Patient Side',
      mode_staff: 'Staff & Doctor',
      btn_manage_rates: 'Staff: Edit Rates →',
      btn_track_staff: 'Open in Doctor & Staff Desk →',
      st_eyebrow: 'SIDE 2 · CLINIC MANAGEMENT & DOCTOR WORKSPACE',
      st_title: 'Staff, Reception & Doctor Desk',
      st_sub: 'Track every patient simply from booking or walk-in through vitals, notes, prescription, and Clause 11 billing.',
      btn_back_patient: '← Patient Side',
      btn_reset_demo: 'Reset Demo',
      kpi_wait: 'Waiting',
      kpi_consult: 'In Consult',
      kpi_done: 'Completed',
      kpi_bill: 'Billed Today',
      stab_doctor: 'Doctor Window',
      stab_queue: 'Reception Queue',
      stab_billing: 'Clause 11 Billing',
      stab_rates: 'Rates & Settings',
      btn_call_next: 'Call Next Patient →',
      doc_q_head: 'Live Patient Queue',
      dw_vitals: 'Vitals',
      btn_hero_staff: 'Staff & Doctor Desk →',
      btn_walkin_short: '+ Walk-In',
      kpi_wait_sub: 'OPD tokens ready to call',
      kpi_consult_sub: 'Active in Doctor Window',
      kpi_done_sub: 'Consulted & discharged',
      kpi_bill_sub: 'Clause 11 synced receipts',
      btn_start_consult: 'Start Consult',
      btn_complete_bill: 'Complete & Bill →',
      dw_lbl_complaint: 'Chief Complaint / Reason for Visit',
      dw_lbl_diag: 'Clinical Assessment / Diagnosis',
      dw_lbl_rx: 'Prescription & Patient Advice',
      dw_lbl_orders: 'Link Consultation / Lab Orders to Clause 11 Bill:',
      btn_add_bill: '+ Add to Patient Bill',
      dw_autosave: 'All edits save automatically to this patient’s live record.',
      btn_save_notes: 'Save Notes',
      btn_print_rx: 'Print A4 Prescription',
      q_eyebrow: 'FRONT-DESK REGISTRATION',
      q_form_title: 'Register Walk-In / Phone Patient',
      q_lbl_agesex: 'Age & Gender',
      q_dpdp_chk: 'DPDP Act, 2023 reception registration consent confirmed by patient.',
      q_btn_add: '+ Issue Token & Add to Live Queue',
      q_sync_eyebrow: 'REAL-TIME 2-SIDE SYNC GUIDE',
      q_sync_title: 'How Patient Side & Staff Side Work Together',
      q_sync_p: 'Both a compliant public website and a streamlined clinic operations desk synced in real time:',
      q_table_title: 'Today’s Live OPD Queue',
      qf_all: 'All',
      st_waiting: 'Waiting',
      st_consulting: 'In Consultation',
      st_completed: 'Completed',
      b_eyebrow: 'SELECT PATIENT TO BILL',
      b_title: 'Clause 11 Transparent Billing',
      b_lbl_patient: 'Patient Record',
      b_lbl_add: 'Add Service from Official Published Rate Card',
      b_consent: 'Prior written patient consent recorded for any non-emergency optional services (MH Bill 2026 Clause 11).',
      b_paymode: 'Payment Mode',
      b_inv_eyebrow: 'SINGLE-SOURCE ITEMISED INVOICE',
      b_total: 'Itemised Grand Total',
      b_mark_paid: 'Mark Paid & Issue Receipt',
      b_print_inv: 'Print A4 Itemised Bill',
      r_eyebrow: 'SINGLE-SOURCE MH BILL 2026 MANAGER',
      r_title: 'Edit Clinic Details or Fees Once — Syncs Patient Website, Billing & A4 Print Instantly',
      r_lbl_name: 'Polyclinic / Hospital Name',
      r_lbl_city: 'Area & City',
      r_lbl_reg: 'MH Registration ID',
      r_fees_eyebrow: 'LIVE STANDARD FEE SCHEDULE (INR)',
      r_add_eyebrow: 'ADD NEW SERVICE ROW LIVE',
      r_add_title: 'Publish a New Test or Procedure',
      r_add_btn: '+ Publish Service to Patient & Billing Rates',
      az_show_all: 'Show All 26 Conditions (A–Z)',
      az_all_btn: 'All A–Z',
      ft_care: 'Patient Care',
      ft_norms: 'MH Bill 2026 Norms',
      ft_dev: 'Developer Profile',
      ft_guide: 'Full Compliance Guide ↗',
      ft_port: 'Priyesh Kulkarni Portfolio',
      ft_pricing: 'Hospital Website Pricing',
      nav_az: 'Care A–Z',
      nav_depts: 'Departments',
      nav_rates: 'Rates',
      nav_doctors: 'Doctors',
      nav_charter: 'Rights',
      nav_book: 'Book OPD',
      hero_pill: 'Maharashtra Bill 2026 · English · मराठी · हिंदी',
      hero_h1: 'Calm, transparent care for your family.',
      hero_lead: 'Clear consultation and lab rates, verified doctor QR codes, and effortless OPD booking — synced 100% with our reception and doctor desk.',
      hero_q1: 'Verify Our Doctors (QR) →',
      hero_q2: 'View Official Fee Schedule →',
      hero_q3: 'Browse Conditions A–Z →',
      qr_eyebrow: 'Reception QR',
      qr_title: 'Scan for Live Rates',
      qr_desc: 'Same fees at reception & online in Marathi, Hindi & English.',
      t1_k: 'Verified Team', t1_h: 'Find a Doctor', t1_p: 'Degrees, OPD timings & NMC/MMC QR verification.',
      t2_k: 'Clause 11', t2_h: 'Official Rates', t2_p: 'Transparent consultation & lab fees with bill estimator.',
      t3_k: 'Care Guide', t3_h: 'Conditions A–Z', t3_p: 'Look up symptoms A–Z to reach the right specialist.',
      t4_k: 'DPDP Private', t4_h: 'Book OPD Slot', t4_p: 'Reserve a visit with instant token & consent receipt.',
      az_eyebrow: 'Patient Care Finder · A to Z',
      az_title: 'Find Conditions, Symptoms & Tests (A–Z)',
      az_sub: 'Select any letter or type a symptom to see the right SevaTirth department, specialist, and transparent standard fee.',
      az_pill: 'MAYO-INSPIRED A–Z INDEX',
      az_banner_h: 'Browse by first letter',
      az_banner_p: 'Every letter A through Z maps directly to an OPD specialist or diagnostic test with upfront pricing.',
      dept_eyebrow: 'Coordinated Multi-Specialty Care',
      dept_title: 'Clinical Departments Under One Roof',
      dept_sub: 'Click any department to view its specialist doctor, verified registration QR, and standard OPD rates.',
      rates_eyebrow: 'Maharashtra Bill 2026 · Clause 11 Web-Text Schedule',
      rates_title: 'Official Consultation, Lab & Procedure Rates',
      rates_sync: 'SYNCED WITH RECEPTION DESK · DEC 2026',
      cat_all: 'All Categories', cat_opd: 'OPD Consultation', cat_diag: 'Pathology & Imaging', cat_proc: 'Dental & Procedures', cat_daycare: 'Day-Care & Observation',
      th_code: 'Code', th_service: 'Service / Investigation', th_cat: 'Category', th_rate: 'Standard Fee (INR)', th_notes: 'Billing Note', th_est: 'Estimate',
      rates_policy: 'Statutory Policy: No patient is charged above the published rate without prior written consent for non-emergency optional extras. Itemised bills are provided for every visit.',
      est_eyebrow: 'Clause 11 Bill Estimator', est_title: 'Transparent Itemised Estimate', est_sub: 'Add any consultation or test to preview your exact pre-treatment bill in the active language.',
      est_total: 'Estimated Total', est_note: 'Zero hidden fees. Written consent required for non-emergency extras.',
      btn_print_est: 'Print Estimate', btn_clear: 'Clear', btn_add: '+ Add', btn_added: 'Added',
      est_empty: 'No items selected yet. Click “+ Add” on any rate row.',
      doc_eyebrow: 'Maharashtra Health Directive · Doctor Verification', doc_title: 'Our Specialists & Registration QR Codes',
      doc_sub: 'Scan any QR code or click a doctor profile to inspect qualifications, OPD timings, and NMC register verification.',
      doc_cta: 'Inspect Verification QR →',
      ch_eyebrow: 'Mandatory Trilingual Statutory Notice', ch_title: 'Patients’ Rights Charter', ch_sub: 'Switch cleanly between English, मराठी, and हिंदी in the top bar at any time.',
      ap_eyebrow: 'DPDP Act, 2023 & IT Act Compliant', ap_title: 'Request an OPD Appointment & Visit Us', ap_form_h: 'Online Appointment Request (Demo)',
      lbl_name: 'Patient Full Name', lbl_phone: 'Mobile Number (Demo)', lbl_dept: 'Department', lbl_slot: 'Preferred Time Slot',
      dpdp_h: 'DPDP Act, 2023 Privacy Notice:',
      dpdp_b: 'Your name, phone number, and department are processed over HTTPS strictly to schedule your consultation. Zero third-party ad tracking; erasure available on request. (Demo runs locally — no personal data is transmitted.)',
      dpdp_chk: 'I voluntarily give explicit consent under India’s Digital Personal Data Protection (DPDP) Act, 2023 for SevaTirth Polyclinic to contact me regarding this appointment.',
      btn_book_sub: 'Generate Demo Appointment Token →', btn_copy_rcpt: 'Copy Consent Receipt',
      loc_eyebrow: 'Fictional Polyclinic Location & Demo Desk', loc_hours_h: 'OPD & Lab Timings', loc_phone_h: 'Demo Reception Contact', loc_access_h: 'Patient Facilities & Compliance:',
      dm_badge: 'MAHARASHTRA HEALTH DIRECTIVE · DOCTOR VERIFICATION', btn_close: 'Close ×', dm_qual: 'Qualification', dm_reg: 'MMC / NMC Registration', dm_hours: 'OPD Schedule', dm_book: 'Book OPD Slot →', dm_nmc: 'NMC Register ↗', dm_copy: 'Copy Reg. ID',
      book_dept_btn: 'Book OPD →', view_rates_btn: 'View Dept Rates →',
      search_global_ph: 'Search symptoms, doctors, or fees (e.g. Fever, Thyroid, Ortho, CBC)…',
      search_rate_ph: 'Search OPD, blood test, X-ray, ECG, dental, day-care…',
    },
    mr: {
      status_open: 'ओपीडी: स. ८ – रा. ९',
      util_desk: 'डेमो हेल्पलाइन:',
      btn_admin: 'रिसेप्शन अॅडमिन',
      btn_print: 'A4 दरपत्रक प्रिंट',
      mode_patient: 'रुग्ण विभाग',
      mode_staff: 'स्टाफ व डॉक्टर डेस्क',
      btn_manage_rates: 'स्टाफ: दर बदला →',
      btn_track_staff: 'डॉक्टर व स्टाफ डेस्कमध्ये पाहा →',
      st_eyebrow: 'विभाग २ · क्लिनिक व्यवस्थापन व डॉक्टर विंडो (लाइव्ह डेमो)',
      st_title: 'स्टाफ, रिसेप्शन व डॉक्टर डेस्क',
      st_sub: 'ऑनलाइन बुकिंग किंवा वॉक-इन पासून व्हायटल्स, डॉक्टर तपासणी, प्रिस्क्रिप्शन आणि कलम ११ तपशीलवार बिलिंग थेट ट्रॅक करा.',
      btn_back_patient: '← रुग्ण विभाग पाहा',
      btn_reset_demo: 'डेमो डेटा रिसेट करा',
      kpi_wait: 'प्रतीक्षेत रुग्ण',
      kpi_consult: 'तपासणी सुरू',
      kpi_done: 'आज पूर्ण तपासण्या',
      kpi_bill: 'आजचे बिलिंग (₹)',
      stab_doctor: 'डॉक्टर विंडो',
      stab_queue: 'रिसेप्शन रांग',
      stab_billing: 'कलम ११ बिलिंग',
      stab_rates: 'दरपत्रक व सेटिंग्ज',
      btn_call_next: 'पुढील रुग्ण बोलवा →',
      doc_q_head: 'थेट रुग्ण रांग (Queue)',
      dw_vitals: 'नर्स / डॉक्टर व्हायटल्स',
      btn_hero_staff: 'स्टाफ व डॉक्टर डेस्क →',
      btn_walkin_short: '+ वॉक-इन',
      kpi_wait_sub: 'बोलवण्यासाठी सज्ज टोकन',
      kpi_consult_sub: 'डॉक्टर विंडोमध्ये सुरू',
      kpi_done_sub: 'तपासणी पूर्ण झालेले रुग्ण',
      kpi_bill_sub: 'कलम ११ समक्रमित पावत्या',
      btn_start_consult: 'तपासणी सुरू करा',
      btn_complete_bill: 'पूर्ण करा व बिल →',
      dw_lbl_complaint: 'प्रमुख तक्रार / आजाराचे कारण',
      dw_lbl_diag: 'वैद्यकीय निदान (Diagnosis)',
      dw_lbl_rx: 'प्रिस्क्रिप्शन व रुग्णासाठी सल्ला',
      dw_lbl_orders: 'ओपीडी / लॅब चाचण्या कलम ११ बिलात जोडा:',
      btn_add_bill: '+ बिलात जोडा',
      dw_autosave: 'सर्व नोंदी रुग्णाच्या लाइव्ह रेकॉर्डमध्ये आपोआप जतन होतात.',
      btn_save_notes: 'नोंदी जतन करा',
      btn_print_rx: 'A4 प्रिस्क्रिप्शन प्रिंट',
      q_eyebrow: 'रिसेप्शन नोंदणी',
      q_form_title: 'वॉक-इन / फोन रुग्ण नोंदणी',
      q_lbl_agesex: 'वय व लिंग',
      q_dpdp_chk: 'DPDP कायदा २०२३ अंतर्गत रुग्णाची नोंदणी संमती प्राप्त.',
      q_btn_add: '+ टोकन द्या व रांगेत जोडा',
      q_sync_eyebrow: 'थेट दुहेरी सिंक मार्गदर्शक',
      q_sync_title: 'रुग्ण विभाग आणि स्टाफ डेस्क एकत्र कसे काम करतात',
      q_sync_p: 'सुसंगत सार्वजनिक वेबसाइट आणि सोपे क्लिनिक व्यवस्थापन एकाच वेळी:',
      q_table_title: 'आजची थेट ओपीडी रांग',
      qf_all: 'सर्व',
      st_waiting: 'प्रतीक्षेत',
      st_consulting: 'तपासणी सुरू',
      st_completed: 'पूर्ण',
      b_eyebrow: 'बिलिंगसाठी रुग्ण निवडा',
      b_title: 'कलम ११ पारदर्शक बिलिंग',
      b_lbl_patient: 'रुग्णाचे रेकॉर्ड',
      b_lbl_add: 'अधिकृत दरपत्रकातून सेवा जोडा',
      b_consent: 'तातडीच्या नसलेल्या अतिरिक्त सेवेसाठी पूर्व लेखी संमती नोंदवली आहे (कलम ११).',
      b_paymode: 'पेमेंट पद्धत',
      b_inv_eyebrow: 'तपशीलवार अधिकृत बिल',
      b_total: 'एकूण बिल रक्कम',
      b_mark_paid: 'पैसे जमा करा व पावती द्या',
      b_print_inv: 'A4 तपशीलवार बिल प्रिंट',
      r_eyebrow: 'सिंगल-सोर्स बिल २०२६ व्यवस्थापक',
      r_title: 'क्लिनिक तपशील किंवा शुल्क एकदा बदला — वेबसाइट, बिलिंग व A4 प्रिंट लगेच अपडेट',
      r_lbl_name: 'पॉलिक्लिनिक / हॉस्पिटलचे नाव',
      r_lbl_city: 'परिसर व शहर',
      r_lbl_reg: 'महाराष्ट्र नोंदणी क्रमांक',
      r_fees_eyebrow: 'लाइव्ह मानक दरपत्रक (₹)',
      r_add_eyebrow: 'नवीन सेवा थेट जोडा',
      r_add_title: 'नवीन चाचणी किंवा उपचार प्रकाशित करा',
      r_add_btn: '+ रुग्ण व बिलिंग दरपत्रकात जोडा',
      az_show_all: 'सर्व २६ आजार व तपासण्या पाहा (A–Z)',
      az_all_btn: 'सर्व A–Z',
      ft_care: 'रुग्ण सेवा',
      ft_norms: 'महाराष्ट्र बिल २०२६ नियम',
      ft_dev: 'डेव्हलपर प्रोफाइल',
      ft_guide: 'संपूर्ण अनुपालन मार्गदर्शक ↗',
      ft_port: 'प्रियेश कुलकर्णी पोर्टफोलिओ',
      ft_pricing: 'हॉस्पिटल वेबसाइट दर',
      nav_az: 'आजार A–Z',
      nav_depts: 'विभाग',
      nav_rates: 'दरपत्रक',
      nav_doctors: 'डॉक्टर व QR',
      nav_charter: 'हक्क',
      nav_book: 'अपॉइंटमेंट',
      hero_pill: 'महाराष्ट्र बिल २०२६ सुसंगत · मराठी · हिंदी · इंग्रजी',
      hero_h1: 'विश्वासार्ह आरोग्यसेवा, संपूर्ण पारदर्शक दरपत्रकासह.',
      hero_lead: 'ओपीडी तपासणी, पॅथॉलॉजी चाचण्या, डॉक्टर पात्रता QR आणि रुग्णांचे हक्क मराठी, हिंदी आणि इंग्रजीमध्ये रिसेप्शन बोर्डशी १००% समक्रमित.',
      hero_q1: 'डॉक्टर QR पडताळणी पाहा →',
      hero_q2: 'अधिकृत दरपत्रक पाहा →',
      hero_q3: 'आजार व तपासण्या A–Z →',
      qr_eyebrow: 'रिसेप्शन स्टँडी QR',
      qr_title: 'थेट त्रिभाषिक दरपत्रक स्कॅन करा',
      qr_desc: 'रिसेप्शन काउंटर आणि वेबसाइटवर मराठी, हिंदी व इंग्रजीमध्ये समान दर.',
      t1_k: '०१ · प्रमाणित डॉक्टर', t1_h: 'डॉक्टर व QR पडताळणी', t1_p: 'तज्ज्ञ डॉक्टरांची पदवी, ओपीडी वेळा व MMC/NMC QR कोड तपासा.',
      t2_k: '०२ · कलम ११ दरपत्रक', t2_h: 'दरपत्रक आणि बिल अंदाज', t2_p: 'स्वच्छ वेब-टेक्स्ट दर शोधा आणि उपचारापूर्वी तपशीलवार बिल पाहा.',
      t3_k: '०३ · A–Z आरोग्य मार्गदर्शक', t3_h: 'आजार व लक्षणे A–Z', t3_p: 'A ते Z लक्षणांवरून योग्य विभाग व डॉक्टर त्वरित शोधा.',
      t4_k: '०४ · DPDP सुरक्षित', t4_h: 'ऑनलाइन अपॉइंटमेंट', t4_p: 'DPDP कायदा संमतीसह त्वरित ओपीडी टोकन मिळवा.',
      az_eyebrow: 'रुग्ण सेवा शोध · A ते Z',
      az_title: 'आजार, लक्षणे आणि तपासण्या शोधा (A–Z)',
      az_sub: 'कोणतेही अक्षर निवडा किंवा लक्षण टाइप करा आणि योग्य विभाग, डॉक्टर व मानक शुल्क त्वरित पाहा.',
      az_pill: 'मेयो-प्रेरित A–Z निर्देशिका',
      az_banner_h: 'अक्षरानुसार शोधा',
      az_banner_p: 'A ते Z प्रत्येक अक्षरात सामान्य आजार व चाचण्यांचे पारदर्शक शुल्क दिले आहे.',
      dept_eyebrow: 'एकाच छताखाली तज्ज्ञ सेवा',
      dept_title: 'आमचे प्रमुख वैद्यकीय विभाग',
      dept_sub: 'संबंधित डॉक्टर, QR पडताळणी आणि दर पाहण्यासाठी विभाग निवडा.',
      rates_eyebrow: 'महाराष्ट्र बिल २०२६ · कलम ११ वेब-टेक्स्ट दरपत्रक',
      rates_title: 'ओपीडी, निदान आणि उपचारांचे अधिकृत दर',
      rates_sync: 'रिसेप्शन बोर्डशी समक्रमित · डिसेंबर २०२६',
      cat_all: 'सर्व विभाग', cat_opd: 'ओपीडी तपासणी', cat_diag: 'पॅथॉलॉजी व इमेजिंग', cat_proc: 'दंत व प्रक्रिया', cat_daycare: 'डे-केअर व निरीक्षण',
      th_code: 'कोड', th_service: 'सेवा / तपासणी', th_cat: 'विभाग', th_rate: 'मानक शुल्क (₹)', th_notes: 'बिलिंग टीप', th_est: 'अंदाज',
      rates_policy: 'धोरण: तातडीच्या नसलेल्या अतिरिक्त सेवेसाठी पूर्व लेखी संमतीशिवाय प्रदर्शित दरापेक्षा जास्त शुल्क आकारले जात नाही. प्रत्येक रुग्णास तपशीलवार बिल दिले जाते.',
      est_eyebrow: 'कलम ११ · बिल अंदाज', est_title: 'पारदर्शक तपशीलवार बिल', est_sub: 'उपचारापूर्वी अचूक बिल पाहण्यासाठी कोणत्याही सेवेपुढील “+ जोडा” क्लिक करा.',
      est_total: 'अंदाजित एकूण शुल्क', est_note: 'कोणतेही छुपी शुल्क नाही. अतिरिक्त सेवेसाठी लेखी संमती अनिवार्य.',
      btn_print_est: 'बिल प्रिंट करा', btn_clear: 'पुसा', btn_add: '+ जोडा', btn_added: 'जोडले',
      est_empty: 'कोणतीही सेवा निवडलेली नाही. दरपत्रकातून “+ जोडा” क्लिक करा.',
      doc_eyebrow: 'महाराष्ट्र आरोग्य निर्देश · पडताळणी', doc_title: 'आमचे तज्ज्ञ डॉक्टर आणि नोंदणी QR कोड',
      doc_sub: 'पात्रता, ओपीडी वेळा व NMC नोंदणी तपासण्यासाठी QR स्कॅन करा किंवा कार्ड क्लिक करा.',
      doc_cta: 'नोंदणी QR तपासा →',
      ch_eyebrow: 'अनिवार्य त्रिभाषिक माहिती', ch_title: 'रुग्णांचे हक्क सनद (Patients’ Rights Charter)', ch_sub: 'मराठी, हिंदी किंवा इंग्रजीसाठी वर भाषा बदला.',
      ap_eyebrow: 'DPDP कायदा २०२३ सुरक्षित नोंदणी', ap_title: 'ऑनलाइन ओपीडी अपॉइंटमेंट व पत्ता', ap_form_h: 'ऑनलाइन अपॉइंटमेंट नोंदणी (डेमो)',
      lbl_name: 'रुग्णाचे पूर्ण नाव', lbl_phone: 'मोबाईल क्रमांक (डेमो)', lbl_dept: 'विभाग निवडा', lbl_slot: 'सोयीची वेळ',
      dpdp_h: 'DPDP कायदा २०२३ गोपनीयता सूचना:',
      dpdp_b: 'तुमचे नाव, मोबाईल व विभागाची माहिती फक्त अपॉइंटमेंटसाठी सुरक्षित HTTPS वर वापरली जाते. कोणतेही जाहिरात ट्रॅकर्स नाहीत. (हा डेमो स्थानिक चालतो — कोणताही डेटा अपलोड होत नाही.)',
      dpdp_chk: 'मी डिजिटल वैयक्तिक डेटा संरक्षण (DPDP) कायदा २०२३ अंतर्गत या अपॉइंटमेंटसाठी सेवातीर्थ पॉलिक्लिनिकने संपर्क साधण्यास स्पष्ट संमती देत आहे.',
      btn_book_sub: 'डेमो अपॉइंटमेंट टोकन तयार करा →', btn_copy_rcpt: 'संमती पावती कॉपी करा',
      loc_eyebrow: 'काल्पनिक क्लिनिक पत्ता व डेमो हेल्पडेस्क', loc_hours_h: 'ओपीडी व लॅब वेळा', loc_phone_h: 'डेमो रिसेप्शन संपर्क', loc_access_h: 'रुग्ण सुविधा व अनुपालन:',
      dm_badge: 'महाराष्ट्र आरोग्य निर्देश · डॉक्टर पडताळणी', btn_close: 'बंद करा ×', dm_qual: 'शैक्षणिक पात्रता', dm_reg: 'MMC / NMC नोंदणी', dm_hours: 'ओपीडी वेळ', dm_book: 'अपॉइंटमेंट घ्या →', dm_nmc: 'NMC रजिस्टर ↗', dm_copy: 'नोंदणी कॉपी करा',
      book_dept_btn: 'अपॉइंटमेंट घ्या →', view_rates_btn: 'दर पाहा →',
      search_global_ph: 'लक्षणे, डॉक्टर किंवा शुल्क शोधा (उदा. ताप, थायरॉईड, CBC)…',
      search_rate_ph: 'ओपीडी, रक्त तपासणी, एक्स-रे, ईसीजी, दंत शोधा…',
    },
    hi: {
      status_open: 'ओपीडी: सु. 8 – रा. 9',
      util_desk: 'डेमो हेल्पलाइन:',
      btn_admin: 'रिसेप्शन एडमिन',
      btn_print: 'A4 दर सूची प्रिंट',
      mode_patient: 'रोगी पोर्टल',
      mode_staff: 'स्टाफ व डॉक्टर डेस्क',
      btn_manage_rates: 'स्टाफ: दरें बदलें →',
      btn_track_staff: 'डॉक्टर व स्टाफ डेस्क में खोलें →',
      st_eyebrow: 'पक्ष 2 · क्लिनिक प्रबंधन एवं डॉक्टर विंडो (लाइव डेमो)',
      st_title: 'स्टाफ, रिसेप्शन एवं डॉक्टर डेस्क',
      st_sub: 'ऑनलाइन बुकिंग या वॉक-इन से वाइटल्स, डॉक्टर परामर्श, प्रिस्क्रिप्शन और धारा 11 विस्तृत बिलिंग लाइव ट्रैक करें।',
      btn_back_patient: '← रोगी पोर्टल देखें',
      btn_reset_demo: 'डेमो डेटा रीसेट करें',
      kpi_wait: 'कतार में प्रतीक्षारत',
      kpi_consult: 'परामर्श जारी',
      kpi_done: 'आज पूर्ण विजिट',
      kpi_bill: 'आज की बिलिंग (₹)',
      stab_doctor: 'डॉक्टर विंडो',
      stab_queue: 'रिसेप्शन कतार',
      stab_billing: 'धारा 11 बिलिंग',
      stab_rates: 'दरें व सेटिंग्स',
      btn_call_next: 'अगला रोगी बुलाएँ →',
      doc_q_head: 'लाइव रोगी कतार',
      dw_vitals: 'नर्स / डॉक्टर वाइटल्स',
      btn_hero_staff: 'स्टाफ व डॉक्टर डेस्क →',
      btn_walkin_short: '+ वॉक-इन',
      kpi_wait_sub: 'बुलाने हेतु तैयार टोकन',
      kpi_consult_sub: 'डॉक्टर विंडो में सक्रिय',
      kpi_done_sub: 'परामर्श पूर्ण रोगी',
      kpi_bill_sub: 'धारा 11 सिंक रसीदें',
      btn_start_consult: 'परामर्श शुरू करें',
      btn_complete_bill: 'पूर्ण करें व बिल →',
      dw_lbl_complaint: 'मुख्य शिकायत / विजिट का कारण',
      dw_lbl_diag: 'चिकित्सीय निदान (Diagnosis)',
      dw_lbl_rx: 'प्रिस्क्रिप्शन एवं रोगी सलाह',
      dw_lbl_orders: 'परामर्श / लैब जांच धारा 11 बिल में जोड़ें:',
      btn_add_bill: '+ बिल में जोड़ें',
      dw_autosave: 'सभी बदलाव रोगी के लाइव रिकॉर्ड में स्वतः सेव होते हैं।',
      btn_save_notes: 'नोट्स सेव करें',
      btn_print_rx: 'A4 प्रिस्क्रिप्शन प्रिंट',
      q_eyebrow: 'फ्रंट-डेस्क पंजीकरण',
      q_form_title: 'वॉक-इन / फोन रोगी पंजीकरण',
      q_lbl_agesex: 'उम्र व लिंग',
      q_dpdp_chk: 'DPDP अधिनियम 2023 पंजीकरण सहमति रोगी द्वारा पुष्ट।',
      q_btn_add: '+ टोकन जारी करें व कतार में जोड़ें',
      q_sync_eyebrow: 'रियल-टाइम 2-साइड सिंक गाइड',
      q_sync_title: 'रोगी पोर्टल और स्टाफ डेस्क साथ कैसे काम करते हैं',
      q_sync_p: 'अनुपालन वेबसाइट और सरल क्लिनिक प्रबंधन एक साथ सिंक:',
      q_table_title: 'आज की लाइव ओपीडी कतार',
      qf_all: 'सभी',
      st_waiting: 'प्रतीक्षारत',
      st_consulting: 'परामर्श जारी',
      st_completed: 'पूर्ण',
      b_eyebrow: 'बिलिंग हेतु रोगी चुनें',
      b_title: 'धारा 11 पारदर्शी बिलिंग',
      b_lbl_patient: 'रोगी रिकॉर्ड',
      b_lbl_add: 'आधिकारिक दर सूची से सेवा जोड़ें',
      b_consent: 'गैर-आपातकालीन अतिरिक्त सेवा हेतु पूर्व लिखित सहमति दर्ज (धारा 11)।',
      b_paymode: 'भुगतान माध्यम',
      b_inv_eyebrow: 'विस्तृत आधिकारिक बिल',
      b_total: 'कुल बिल राशि',
      b_mark_paid: 'भुगतान दर्ज करें व रसीद दें',
      b_print_inv: 'A4 विस्तृत बिल प्रिंट',
      r_eyebrow: 'सिंगल-सोर्स बिल 2026 मैनेजर',
      r_title: 'क्लिनिक विवरण या शुल्क एक बार बदलें — वेबसाइट, बिलिंग व A4 प्रिंट तुरंत अपडेट',
      r_lbl_name: 'पॉलीक्लिनिक / अस्पताल का नाम',
      r_lbl_city: 'क्षेत्र व शहर',
      r_lbl_reg: 'महाराष्ट्र पंजीकरण आईडी',
      r_fees_eyebrow: 'लाइव मानक शुल्क सूची (₹)',
      r_add_eyebrow: 'नई सेवा लाइव जोड़ें',
      r_add_title: 'नई जांच या प्रक्रिया प्रकाशित करें',
      r_add_btn: '+ रोगी व बिलिंग दर सूची में जोड़ें',
      az_show_all: 'सभी 26 रोग व जांच देखें (A–Z)',
      az_all_btn: 'सभी A–Z',
      ft_care: 'रोगी देखभाल',
      ft_norms: 'महाराष्ट्र बिल 2026 नियम',
      ft_dev: 'डेवलपर प्रोफाइल',
      ft_guide: 'पूर्ण अनुपालन गाइड ↗',
      ft_port: 'प्रियेश कुलकर्णी पोर्टफोलियो',
      ft_pricing: 'अस्पताल वेबसाइट मूल्य',
      nav_az: 'रोग A–Z',
      nav_depts: 'विभाग',
      nav_rates: 'दरें',
      nav_doctors: 'डॉक्टर व QR',
      nav_charter: 'अधिकार',
      nav_book: 'अपॉइंटमेंट',
      hero_pill: 'महाराष्ट्र बिल 2026 अनुरूप · मराठी · हिंदी · अंग्रेज़ी',
      hero_h1: 'विश्वसनीय पड़ोस देखभाल, पूर्ण दर पारदर्शिता के साथ।',
      hero_lead: 'हर परामर्श, पैथोलॉजी जांच, डॉक्टर योग्यता QR और रोगी अधिकार मराठी, हिंदी और अंग्रेज़ी में रिसेप्शन बोर्ड से 100% सिंक किए गए हैं।',
      hero_q1: 'डॉक्टर QR सत्यापित करें →',
      hero_q2: 'आधिकारिक शुल्क सूची देखें →',
      hero_q3: 'लक्षण व सेवाएं A–Z देखें →',
      qr_eyebrow: 'रिसेप्शन स्टैंडी QR',
      qr_title: 'लाइव त्रिभाषी दरें स्कैन करें',
      qr_desc: 'रिसेप्शन और वेबसाइट पर मराठी, हिंदी व अंग्रेज़ी में समान शुल्क।',
      t1_k: '01 · सत्यापित डॉक्टर', t1_h: 'डॉक्टर और QR सत्यापन', t1_p: 'विशेषज्ञों की डिग्री, ओपीडी समय और स्कैन करने योग्य MMC/NMC QR देखें।',
      t2_k: '02 · धारा 11 दर सूची', t2_h: 'आधिकारिक दरें व अनुमानक', t2_p: 'पठनीय HTML शुल्क खोजें और उपचार से पहले विस्तृत बिल देखें।',
      t3_k: '03 · A–Z स्वास्थ्य गाइड', t3_h: 'रोग एवं लक्षण A–Z', t3_p: 'A से Z तक लक्षण देखकर सही विभाग और विशेषज्ञ चुनें।',
      t4_k: '04 · DPDP सुरक्षित', t4_h: 'ऑनलाइन अपॉइंटमेंट', t4_p: 'DPDP गोपनीयता सहमति के साथ तुरंत ओपीडी टोकन प्राप्त करें।',
      az_eyebrow: 'रोगी सेवा खोज · A से Z',
      az_title: 'रोग, लक्षण और जांच खोजें (A–Z)',
      az_sub: 'किसी भी अक्षर पर क्लिक करें या लक्षण लिखें — सही विभाग, विशेषज्ञ और मानक शुल्क तुरंत देखें।',
      az_pill: 'मेयो-प्रेरित A–Z इंडेक्स',
      az_banner_h: 'पहले अक्षर से खोजें',
      az_banner_p: 'A से Z तक हर अक्षर सीधे हमारे विभाग, डॉक्टर और स्पष्ट शुल्क से जुड़ा है।',
      dept_eyebrow: 'एक ही छत के नीचे समन्वित देखभाल',
      dept_title: 'हमारे प्रमुख चिकित्सा विभाग',
      dept_sub: 'संबंधित विशेषज्ञ, QR सत्यापन और शुल्क देखने के लिए विभाग चुनें।',
      rates_eyebrow: 'महाराष्ट्र बिल 2026 · धारा 11 वेब-टेक्स्ट दर सूची',
      rates_title: 'परामर्श, लैब एवं प्रक्रिया मानक शुल्क',
      rates_sync: 'रिसेप्शन बोर्ड से सिंक · दिसंबर 2026',
      cat_all: 'सभी श्रेणियां', cat_opd: 'ओपीडी परामर्श', cat_diag: 'पैथोलॉजी व इमेजिंग', cat_proc: 'दंत व प्रक्रियाएं', cat_daycare: 'डे-केयर व ऑब्ज़र्वेशन',
      th_code: 'कोड', th_service: 'सेवा / जांच', th_cat: 'श्रेणी', th_rate: 'मानक शुल्क (₹)', th_notes: 'बिलिंग नोट', th_est: 'अनुमान',
      rates_policy: 'नीति: गैर-आपातकालीन वैकल्पिक सेवा के लिए पूर्व लिखित सहमति के बिना प्रदर्शित दर से अधिक शुल्क नहीं लिया जाता। हर विजिट पर विस्तृत बिल दिया जाता है।',
      est_eyebrow: 'धारा 11 · बिल अनुमानक', est_title: 'पारदर्शी विस्तृत अनुमान', est_sub: 'उपचार से पहले अनुमानित बिल देखने के लिए किसी भी सेवा पर “+ जोड़ें” क्लिक करें।',
      est_total: 'अनुमानित कुल राशि', est_note: 'कोई छिपा शुल्क नहीं। अतिरिक्त सेवा के लिए लिखित सहमति अनिवार्य।',
      btn_print_est: 'अनुमान प्रिंट करें', btn_clear: 'साफ़ करें', btn_add: '+ जोड़ें', btn_added: 'जोड़ा गया',
      est_empty: 'अभी कोई सेवा नहीं चुनी गई है। दर सूची से “+ जोड़ें” क्लिक करें।',
      doc_eyebrow: 'महाराष्ट्र स्वास्थ्य निर्देश · सत्यापन', doc_title: 'हमारे विशेषज्ञ और पंजीकरण QR कोड',
      doc_sub: 'डिग्री, ओपीडी समय और NMC रजिस्टर सत्यापित करने के लिए QR स्कैन करें या कार्ड क्लिक करें।',
      doc_cta: 'सत्यापन QR देखें →',
      ch_eyebrow: 'अनिवार्य त्रिभाषी सूचना', ch_title: 'रोगी अधिकार चार्टर (Patients’ Rights Charter)', ch_sub: 'अंग्रेज़ी, मराठी या हिंदी के लिए ऊपर भाषा बदलें।',
      ap_eyebrow: 'DPDP अधिनियम 2023 सुरक्षित फॉर्म', ap_title: 'ऑनलाइन ओपीडी अपॉइंटमेंट एवं पता', ap_form_h: 'ऑनलाइन अपॉइंटमेंट अनुरोध (डेमो)',
      lbl_name: 'रोगी का पूरा नाम', lbl_phone: 'मोबाइल नंबर (डेमो)', lbl_dept: 'विभाग', lbl_slot: 'पसंदीदा समय',
      dpdp_h: 'DPDP अधिनियम 2023 गोपनीयता सूचना:',
      dpdp_b: 'आपका नाम, मोबाइल और विभाग की जानकारी केवल अपॉइंटमेंट हेतु सुरक्षित HTTPS पर ली जाती है। कोई थर्ड-पार्टी ट्रैकर नहीं है। (डेमो लोकल चलता है — कोई डेटा अपलोड नहीं होता।)',
      dpdp_chk: 'मैं डिजिटल व्यक्तिगत डेटा संरक्षण (DPDP) अधिनियम 2023 के तहत इस अपॉइंटमेंट हेतु सेवातीर्थ पॉलीक्लिनिक से संपर्क की स्पष्ट सहमति देता/देती हूँ।',
      btn_book_sub: 'डेमो अपॉइंटमेंट टोकन बनाएँ →', btn_copy_rcpt: 'सहमति रसीद कॉपी करें',
      loc_eyebrow: 'काल्पनिक क्लिनिक पता एवं डेमो हेल्पडेस्क', loc_hours_h: 'ओपीडी व लैब समय', loc_phone_h: 'डेमो रिसेप्शन संपर्क', loc_access_h: 'रोगी सुविधाएं व अनुपालन:',
      dm_badge: 'महाराष्ट्र स्वास्थ्य निर्देश · डॉक्टर सत्यापन', btn_close: 'बंद करें ×', dm_qual: 'शैक्षणिक योग्यता', dm_reg: 'MMC / NMC पंजीकरण', dm_hours: 'ओपीडी समय', dm_book: 'अपॉइंटमेंट बुक करें →', dm_nmc: 'NMC रजिस्टर ↗', dm_copy: 'पंजीकरण कॉपी करें',
      book_dept_btn: 'अपॉइंटमेंट बुक करें →', view_rates_btn: 'दरें देखें →',
      search_global_ph: 'लक्षण, डॉक्टर या शुल्क खोजें (जैसे बुखार, थायरॉयड, CBC)…',
      search_rate_ph: 'ओपीडी, ब्लड टेस्ट, एक्स-रे, ईसीजी, डेंटल खोजें…',
    },
  };

  /* ── 6 Clinical Departments ───────────────────────────────────────────── */
  const DEPARTMENTS = [
    { id: 'General Medicine & Fever Clinic', cat: 'opd', en: 'General Medicine & Fever Clinic', mr: 'जनरल मेडिसिन व ताप क्लिनिक', hi: 'जनरल मेडिसिन एवं फीवर क्लिनिक', desc_en: 'Viral fevers, dengue/malaria screening, hypertension, diabetes management & preventive health checkups.', desc_mr: 'ताप, डेंग्यू/मलेरिया तपासणी, रक्तदाब, मधुमेह उपचार आणि प्रतिबंधात्मक आरोग्य तपासणी.', desc_hi: 'बुखार, डेंगू/मलेरिया जांच, ब्लड प्रेशर, डायबिटीज प्रबंधन और स्वास्थ्य जांच।', fee: '₹500 OPD' },
    { id: 'Gynaecology & Maternity Care', cat: 'opd', en: 'Gynaecology & Maternity Care', mr: 'स्त्रीरोग व मातृत्व काळजी', hi: 'स्त्री रोग एवं मातृत्व देखभाल', desc_en: 'Antenatal checkups, PCOD/thyroid care, women’s preventive screening & postnatal counselling.', desc_mr: 'प्रसूतीपूर्व तपासणी, PCOD/थायरॉईड उपचार, स्त्री आरोग्य तपासणी आणि समुपदेशन.', desc_hi: 'प्रसवपूर्व जांच, PCOD/थायरॉयड देखभाल और महिला स्वास्थ्य परामर्श।', fee: '₹700 OPD' },
    { id: 'Orthopaedics & Spine Clinic', cat: 'opd', en: 'Orthopaedics & Spine Clinic', mr: 'अस्थिरोग व मणका विभाग', hi: 'अस्थि रोग एवं स्पाइन क्लिनिक', desc_en: 'Knee & back pain, sports injuries, arthritis care, digital X-ray review & plaster/splinting.', desc_mr: 'गुडघे व कंबरदुखी, सांधेदुखी, डिजिटल एक्स-रे तपासणी व प्लास्टर उपचार.', desc_hi: 'घुटने व कमर दर्द, गठिया, खेल चोटें, डिजिटल एक्स-रे और प्लास्टर उपचार।', fee: '₹750 OPD' },
    { id: 'Paediatrics & Immunization', cat: 'opd', en: 'Paediatrics & Immunization', mr: 'बालरोग व लसीकरण विभाग', hi: 'बाल रोग एवं टीकाकरण विभाग', desc_en: 'Newborn growth tracking, childhood fevers, asthma nebulization & IAP vaccination schedule.', desc_mr: 'बालकांची वाढ तपासणी, लहान मुलांचे आजार, नेब्युलायझेशन आणि संपूर्ण लसीकरण.', desc_hi: 'शिशु विकास जांच, बच्चों के बुखार, नेबुलाइजेशन और संपूर्ण टीकाकरण।', fee: '₹600 OPD' },
    { id: 'Dental & Oral Surgery', cat: 'proc', en: 'Dental & Oral Surgery', mr: 'दंतचिकित्सा व मौखिक शस्त्रक्रिया', hi: 'दंत चिकित्सा एवं ओरल सर्जरी', desc_en: 'Painless scaling, root canal treatment (RCT), digital dental X-ray, crowns & wisdom tooth care.', desc_mr: 'वेदरहित दांत स्वच्छता, रूट कॅनॉल (RCT), डिजिटल दंत एक्स-रे व कॅपिंग.', desc_hi: 'स्केलिंग, रूट कैनाल (RCT), डिजिटल डेंटल एक्स-रे और दांतों की संपूर्ण देखभाल।', fee: '₹400 OPD' },
    { id: 'Pathology & Digital Imaging', cat: 'diag', en: 'Pathology & Digital Imaging', mr: 'पॅथॉलॉजी व डिजिटल इमेजिंग', hi: 'पैथोलॉजी एवं डिजिटल इमेजिंग', desc_en: 'Same-day CBC, Lipid, Thyroid (T3/T4/TSH), HbA1c, 12-Lead Digital ECG & Chest X-Ray.', desc_mr: 'त्याच दिवशी CBC, लिपिड, थायरॉईड, HbA1c, १२-लीड ईसीजी आणि छातीचा एक्स-रे.', desc_hi: 'उसी दिन CBC, लिपिड, थायरॉयड, HbA1c, 12-लीड ईसीजी और चेस्ट एक्स-रे।', fee: 'From ₹350' },
  ];

  /* ── Complete A–Z Conditions & Care Index (All 26 Letters A–Z!) ───────── */
  const AZ_ITEMS = [
    { l: 'A', en: 'Asthma & Wheezing', mr: 'दमा आणि श्वास लागणे', hi: 'अस्थमा और सांस फूलना', dept: 'General Medicine & Fever Clinic', fee: '₹500 OPD / ₹250 Nebulization', info_en: 'Spirometry review, inhaler guidance & immediate nebulization bay.' },
    { l: 'B', en: 'Blood Pressure & Hypertension', mr: 'उच्च रक्तदाब (BP तपासणी)', hi: 'ब्लड प्रेशर और हाइपरटेंशन', dept: 'General Medicine & Fever Clinic', fee: '₹500 OPD + ₹400 ECG', info_en: '24h BP log review, ECG screening & lipid profile optimization.' },
    { l: 'C', en: 'Complete Blood Count (CBC)', mr: 'संपूर्ण रक्त तपासणी (CBC)', hi: 'कम्प्लीट ब्लड काउंट (CBC)', dept: 'Pathology & Digital Imaging', fee: '₹350 · 4h Report', info_en: 'Automated hematology report for infection, hemoglobin & platelets.' },
    { l: 'D', en: 'Dengue, Viral Fever & Diabetes', mr: 'डेंग्यू, व्हायरल ताप व मधुमेह', hi: 'डेंगू, वायरल बुखार व मधुमेह', dept: 'General Medicine & Fever Clinic', fee: '₹500 OPD · ₹450 HbA1c', info_en: 'Rapid NS1/platelet monitoring and quarterly HbA1c diabetes clinic.' },
    { l: 'E', en: 'ECG (12-Lead Cardiac Check)', mr: '१२-लीड डिजिटल ईसीजी (ECG)', hi: '12-लीड डिजिटल ईसीजी (ECG)', dept: 'Pathology & Digital Imaging', fee: '₹400 · Immediate Print', info_en: 'Resting 12-lead ECG reviewed by physician on the same visit.' },
    { l: 'F', en: 'Fracture, Sprain & Joint Care', mr: 'हाड मोडणे, मुरगळणे व सांधे', hi: 'फ्रैक्चर, मोच और जोड़ दर्द', dept: 'Orthopaedics & Spine Clinic', fee: '₹750 OPD · ₹450 X-Ray', info_en: 'Digital X-ray evaluation, splinting, and physiotherapy guidance.' },
    { l: 'G', en: 'Gastritis & Acid Reflux', mr: 'पित्ताचा त्रास व अॅसिडिटी', hi: 'गैस्ट्राइटिस और एसिडिटी', dept: 'General Medicine & Fever Clinic', fee: '₹500 OPD', info_en: 'Evidence-based GI assessment, diet chart & H. pylori screening.' },
    { l: 'H', en: 'Headache, Migraine & Health Check', mr: 'डोकेदुखी, मायग्रेन व आरोग्य तपासणी', hi: 'सिरदर्द, माइग्रेन व हेल्थ चेकअप', dept: 'General Medicine & Fever Clinic', fee: '₹500 OPD', info_en: 'Structured trigger evaluation, vision/BP check & blood panel.' },
    { l: 'I', en: 'Immunization & Child Vaccines', mr: 'बाल लसीकरण (IAP वेळापत्रक)', hi: 'बच्चों का टीकाकरण (IAP)', dept: 'Paediatrics & Immunization', fee: '₹600 OPD', info_en: 'Cold-chain maintained pediatric vaccines with digital vaccine record.' },
    { l: 'J', en: 'Joint Pain & Arthritis Clinic', mr: 'सांधेदुखी आणि संधिवात', hi: 'जोड़ों का दर्द और गठिया', dept: 'Orthopaedics & Spine Clinic', fee: '₹750 OPD', info_en: 'Knee osteoarthritis staging, Uric acid / RA factor & conservative care.' },
    { l: 'K', en: 'Kidney Function & Urine Culture', mr: 'किडनी तपासणी (KFT) व लघवी तपासणी', hi: 'किडनी जांच (KFT) व यूरिन टेस्ट', dept: 'Pathology & Digital Imaging', fee: '₹550 KFT Panel', info_en: 'Creatinine, BUN, electrolytes & microscopy within 4–6 hours.' },
    { l: 'L', en: 'Lipid Profile & Liver Function', mr: 'लिपिड प्रोफाइल व लिव्हर तपासणी', hi: 'लिपिड प्रोफाइल व लिवर जांच', dept: 'Pathology & Digital Imaging', fee: '₹650 Lipid + FBS', info_en: 'Morning fasting collection from 7:30 AM with clear dietary notes.' },
    { l: 'M', en: 'Maternity & Antenatal Checkups', mr: 'गरोदरपण तपासणी व मातृत्व काळजी', hi: 'मातृत्व एवं प्रसवपूर्व जांच', dept: 'Gynaecology & Maternity Care', fee: '₹700 OPD', info_en: 'Trimester-wise obstetric review, iron/folate guidance & nutrition plan.' },
    { l: 'N', en: 'Neck, Back & Spine Pain', mr: 'मान, पाठ आणि मणक्याचा त्रास', hi: 'गर्दन, कमर और स्पाइन दर्द', dept: 'Orthopaedics & Spine Clinic', fee: '₹750 OPD', info_en: 'Cervical spondylosis, sciatica & ergonomic desk posture plans.' },
    { l: 'O', en: 'Oral Hygiene & Root Canal (RCT)', mr: 'दंत स्वच्छता व रूट कॅनॉल (RCT)', hi: 'दांत सफाई और रूट कैनाल (RCT)', dept: 'Dental & Oral Surgery', fee: '₹400 Consult · ₹3,500 RCT', info_en: 'Single/multi-sitting painless rotary endodontics with upfront fee.' },
    { l: 'P', en: 'PCOD / PCOS & Women’s Health', mr: 'PCOD / PCOS व स्त्री आरोग्य', hi: 'PCOD / PCOS एवं महिला स्वास्थ्य', dept: 'Gynaecology & Maternity Care', fee: '₹700 OPD', info_en: 'Hormonal profile review, lifestyle therapy & menstrual care.' },
    { l: 'Q', en: 'Quick Wound Dressing & Suturing', mr: 'जखमेची ड्रेसिंग व प्राथमिक उपचार', hi: 'घाव की ड्रेसिंग व प्राथमिक उपचार', dept: 'General Medicine & Fever Clinic', fee: '₹300 Minor Dressing', info_en: 'Sterile dressing room for minor cuts, burns & suture removal.' },
    { l: 'R', en: 'Respiratory Infection & Cough', mr: 'खोकला, सर्दी व श्वसन संसर्ग', hi: 'खांसी, जुकाम और श्वसन संक्रमण', dept: 'General Medicine & Fever Clinic', fee: '₹500 OPD', info_en: 'Pulse oximetry, chest auscultation & digital chest X-ray if needed.' },
    { l: 'S', en: 'Scaling, Polishing & Toothache', mr: 'दांत स्वच्छता (Scaling) व दाढदुखी', hi: 'दांत सफाई (Scaling) व दांत दर्द', dept: 'Dental & Oral Surgery', fee: '₹900 Ultrasonic Scaling', info_en: 'Ultrasonic plaque removal and cavity filling with clear rate card.' },
    { l: 'T', en: 'Thyroid Profile (T3, T4, TSH)', mr: 'थायरॉईड तपासणी (T3, T4, TSH)', hi: 'थायरॉयड जांच (T3, T4, TSH)', dept: 'Pathology & Digital Imaging', fee: '₹550 · Same-Day Report', info_en: 'Precision chemiluminescence assay with endocrinology/MD review.' },
    { l: 'U', en: 'Urinary Tract Infection (UTI)', mr: 'लघवीतील जंतुसंसर्ग (UTI)', hi: 'यूरिन इन्फेक्शन (UTI)', dept: 'General Medicine & Fever Clinic', fee: '₹500 OPD · ₹200 Urine R/M', info_en: 'Rapid urine microscopy and targeted antibiotic stewardship.' },
    { l: 'V', en: 'Vitamin D & B12 Deficiency', mr: 'व्हिटॅमिन D व B12 कमतरता', hi: 'विटामिन D और B12 की कमी', dept: 'Pathology & Digital Imaging', fee: '₹1,100 Combo Panel', info_en: 'Fatigue, bone health & neuropathy screening with supplementation.' },
    { l: 'W', en: 'Well-Child Growth & Nutrition', mr: 'बाल वाढ आणि पोषण सल्ला', hi: 'बाल विकास एवं पोषण परामर्श', dept: 'Paediatrics & Immunization', fee: '₹600 OPD', info_en: 'WHO growth chart tracking, milestone checks & pediatric diet.' },
    { l: 'X', en: 'X-Ray (Digital Chest / Limb)', mr: 'डिजिटल एक्स-रे (छाती / हाडे)', hi: 'डिजिटल एक्स-रे (चेस्ट / हड्डी)', dept: 'Pathology & Digital Imaging', fee: '₹450 · Digital Film', info_en: 'Low-dose high-resolution digital radiography with radiologist report.' },
    { l: 'Y', en: 'Youth & Preventive Health Check', mr: 'युवक व वार्षिक आरोग्य तपासणी', hi: 'युवा एवं वार्षिक स्वास्थ्य जांच', dept: 'General Medicine & Fever Clinic', fee: '₹1,499 Full Basic Panel', info_en: 'CBC, Blood Sugar, Lipid, Thyroid, ECG & Physician consultation.' },
    { l: 'Z', en: 'Zinc & Post-Viral Recovery Care', mr: 'आजारातून पूर्ण बरे होण्याची काळजी', hi: 'वायरल के बाद रिकवरी देखभाल', dept: 'General Medicine & Fever Clinic', fee: '₹500 OPD', info_en: 'Post-dengue / post-viral weakness workup, hydration & diet recovery.' },
  ];

  /* ── Official Clause 11 Rate Schedule ─────────────────────────────────── */
  const DEFAULT_RATES = [
    { code: 'OPD-01', cat: 'opd', fee: 500, en: 'General Physician Consultation', mr: 'जनरल फिजिशियन तपासणी (ओपीडी)', hi: 'जनरल फिजिशियन परामर्श (ओपीडी)', note_en: 'Includes 7-day follow-up', note_mr: '७ दिवस फॉलो-अप समाविष्ट', note_hi: '7 दिन फॉलो-अप शामिल' },
    { code: 'OPD-02', cat: 'opd', fee: 700, en: 'Gynaecology & Antenatal Consultation', mr: 'स्त्रीरोग व प्रसूतीपूर्व सल्लामसलत', hi: 'स्त्री रोग एवं प्रसवपूर्व परामर्श', note_en: 'Written care plan included', note_mr: 'लेखी उपचार योजना समाविष्ट', note_hi: 'लिखित देखभाल योजना शामिल' },
    { code: 'OPD-03', cat: 'opd', fee: 750, en: 'Orthopaedics & Spine Specialist OPD', mr: 'अस्थिरोग व मणका तज्ज्ञ तपासणी', hi: 'अस्थि रोग एवं स्पाइन विशेषज्ञ ओपीडी', note_en: 'X-ray review included', note_mr: 'एक्स-रे तपासणी समाविष्ट', note_hi: 'एक्स-रे समीक्षा शामिल' },
    { code: 'OPD-04', cat: 'opd', fee: 600, en: 'Paediatrics & Child Immunization Consult', mr: 'बालरोग व लसीकरण सल्लामसलत', hi: 'बाल रोग एवं टीकाकरण परामर्श', note_en: 'Growth chart tracking included', note_mr: 'वाढ तक्ता तपासणी समाविष्ट', note_hi: 'ग्रोथ चार्ट ट्रैकिंग शामिल' },
    { code: 'LAB-01', cat: 'diag', fee: 350, en: 'Complete Blood Count (CBC)', mr: 'संपूर्ण रक्त तपासणी (CBC)', hi: 'कम्प्लीट ब्लड काउंट (CBC)', note_en: 'Digital report in 4 hours', note_mr: '४ तासांत डिजिटल रिपोर्ट', note_hi: '4 घंटे में डिजिटल रिपोर्ट' },
    { code: 'LAB-02', cat: 'diag', fee: 550, en: 'Thyroid Profile (T3, T4, TSH)', mr: 'थायरॉईड प्रोफाइल (T3, T4, TSH)', hi: 'थायरॉयड प्रोफाइल (T3, T4, TSH)', note_en: 'Same-day report', note_mr: 'त्याच दिवशी रिपोर्ट', note_hi: 'उसी दिन रिपोर्ट' },
    { code: 'LAB-03', cat: 'diag', fee: 650, en: 'Lipid Profile & Fasting Blood Sugar', mr: 'लिपिड प्रोफाइल व उपाशीपोटी शुगर', hi: 'लिपिड प्रोफाइल व फास्टिंग शुगर', note_en: 'Fasting sample 7:30–10 AM', note_mr: 'उपाशीपोटी नमुना ७:३०–१०', note_hi: 'फास्टिंग सैंपल 7:30–10 बजे' },
    { code: 'RAD-01', cat: 'diag', fee: 450, en: 'Digital X-Ray (Chest / Limb, Single View)', mr: 'डिजिटल एक्स-रे (छाती / हाड, सिंगल व्ह्यू)', hi: 'डिजिटल एक्स-रे (चेस्ट / हड्डी)', note_en: 'Includes radiologist report', note_mr: 'रेडिओलॉजिस्ट रिपोर्टसह', note_hi: 'रेडियोलॉजिस्ट रिपोर्ट सहित' },
    { code: 'RAD-02', cat: 'diag', fee: 400, en: '12-Lead Digital ECG', mr: '१२-लीड डिजिटल ईसीजी (ECG)', hi: '12-लीड डिजिटल ईसीजी (ECG)', note_en: 'Immediate printed strip', note_mr: 'त्वरित प्रिंट रिपोर्ट', note_hi: 'तुरंत प्रिंट रिपोर्ट' },
    { code: 'DEN-01', cat: 'proc', fee: 400, en: 'Dental Consultation & Oral Checkup', mr: 'दंत तपासणी व सल्लामसलत', hi: 'दंत परामर्श एवं जांच', note_en: 'Includes treatment estimate', note_mr: 'उपचार अंदाजासह', note_hi: 'उपचार अनुमान सहित' },
    { code: 'DEN-02', cat: 'proc', fee: 900, en: 'Ultrasonic Dental Scaling & Polishing', mr: 'अल्ट्रासोनिक दांत स्वच्छता व पॉलिशिंग', hi: 'अल्ट्रासोनिक दांत सफाई व पॉलिशिंग', note_en: 'Complete mouth cleaning', note_mr: 'संपूर्ण मौखिक स्वच्छता', note_hi: 'पूर्ण दांत सफाई' },
    { code: 'DEN-03', cat: 'proc', fee: 3500, en: 'Rotary Root Canal Treatment (Per Tooth)', mr: 'रोटरी रूट कॅनॉल उपचार (प्रति दात)', hi: 'रोटरी रूट कैनाल (प्रति दांत)', note_en: 'Crown priced separately with consent', note_mr: 'कॅप शुल्क पूर्व संमतीने स्वतंत्र', note_hi: 'कैप शुल्क लिखित सहमति से अलग' },
    { code: 'DAY-01', cat: 'daycare', fee: 250, en: 'Nebulization Therapy (Single Sitting)', mr: 'नेब्युलायझेशन थेरपी (प्रति सेशन)', hi: 'नेबुलाइजेशन थेरेपी (प्रति सेशन)', note_en: 'Includes sterile mask', note_mr: 'निर्जंतुक मास्क समाविष्ट', note_hi: 'स्टेरिल मास्क शामिल' },
    { code: 'DAY-02', cat: 'daycare', fee: 1200, en: 'Day-Care Observation Bed (Up to 6 Hours)', mr: 'डे-केअर निरीक्षण बेड (६ तासांपर्यंत)', hi: 'डे-केयर ऑब्ज़र्वेशन बेड (6 घंटे तक)', note_en: 'IV hydration & vitals monitoring', note_mr: 'IV सलाईन व नर्सिंग देखरेख', note_hi: 'IV ड्रिप व वाइटल मॉनिटरिंग' },
  ];

  /* ── 6 Fictional Pune Specialists with MMC/NMC Demo Registration QR ───── */
  const DOCTORS = [
    { name_en: 'Dr. Madhuri Kulkarni', name_mr: 'डॉ. माधुरी कुलकर्णी', name_hi: 'डॉ. माधुरी कुलकर्णी', dept: 'General Medicine & Fever Clinic', dept_mr: 'वरिष्ठ फिजिशियन · जनरल मेडिसिन', dept_hi: 'वरिष्ठ फिजिशियन · जनरल मेडिसिन', qual: 'MBBS, MD (General Medicine) · 14 yrs exp.', reg: 'MMC Reg. No. 2012/06/1428 (Demo)', hours: 'Mon–Sat · 9:00 AM – 1:30 PM & 5:30 PM – 8:30 PM' },
    { name_en: 'Dr. Sujata Deshpande', name_mr: 'डॉ. सुजाता देशपांडे', name_hi: 'डॉ. सुजाता देशपांडे', dept: 'Gynaecology & Maternity Care', dept_mr: 'स्त्रीरोग व प्रसूती तज्ज्ञ', dept_hi: 'स्त्री रोग एवं प्रसूति विशेषज्ञ', qual: 'MBBS, MS (OBGYN) · 11 yrs exp.', reg: 'MMC Reg. No. 2015/03/2091 (Demo)', hours: 'Mon–Sat · 10:00 AM – 2:00 PM & 6:00 PM – 8:00 PM' },
    { name_en: 'Dr. Nikhil Gokhale', name_mr: 'डॉ. निखिल गोखले', name_hi: 'डॉ. निखिल गोखले', dept: 'Orthopaedics & Spine Clinic', dept_mr: 'अस्थिरोग व मणका तज्ज्ञ', dept_hi: 'अस्थि रोग एवं स्पाइन विशेषज्ञ', qual: 'MBBS, MS (Orthopaedics) · 10 yrs exp.', reg: 'MMC Reg. No. 2016/08/3317 (Demo)', hours: 'Mon–Sat · 10:30 AM – 2:30 PM & 5:30 PM – 8:30 PM' },
    { name_en: 'Dr. Pranjal Joshi', name_mr: 'डॉ. प्रांजल जोशी', name_hi: 'डॉ. प्रांजल जोशी', dept: 'Paediatrics & Immunization', dept_mr: 'बालरोग व लसीकरण तज्ज्ञ', dept_hi: 'बाल रोग एवं टीकाकरण विशेषज्ञ', qual: 'MBBS, DCH, DNB (Paediatrics) · 9 yrs exp.', reg: 'MMC Reg. No. 2017/05/1940 (Demo)', hours: 'Mon–Sat · 9:30 AM – 1:00 PM & 5:00 PM – 8:00 PM' },
    { name_en: 'Dr. Siddharth Patwardhan', name_mr: 'डॉ. सिद्धार्थ पटवर्धन', name_hi: 'डॉ. सिद्धार्थ पटवर्धन', dept: 'Dental & Oral Surgery', dept_mr: 'दंतचिकित्सक व रूट कॅनॉल तज्ज्ञ', dept_hi: 'दंत चिकित्सक एवं रूट कैनाल विशेषज्ञ', qual: 'BDS, MDS (Endodontics) · 8 yrs exp.', reg: 'MSDC Reg. No. A-24819 (Demo)', hours: 'Mon–Sat · 10:00 AM – 2:00 PM & 4:30 PM – 8:30 PM' },
    { name_en: 'Dr. Ashwini Chavan', name_mr: 'डॉ. अश्विनी चव्हाण', name_hi: 'डॉ. अश्विनी चव्हाण', dept: 'Pathology & Digital Imaging', dept_mr: 'पॅथॉलॉजी व निदान विभाग प्रमुख', dept_hi: 'पैथोलॉजी एवं जांच विभाग प्रमुख', qual: 'MBBS, MD (Pathology) · 12 yrs exp.', reg: 'MMC Reg. No. 2014/09/0764 (Demo)', hours: 'Mon–Sun · 7:30 AM – 2:00 PM (Same-day Sign-off)' },
  ];

  /* ── 6-Point Trilingual Patients' Rights Charter ──────────────────────── */
  const CHARTER = [
    { n: '01', t_en: 'Transparent Displayed Rates', p_en: 'Right to inspect consultation, diagnostic, and procedure fees online and at reception before treatment begins.', t_mr: '०१ · पारदर्शक दरपत्रकाचा हक्क', p_mr: 'उपचारापूर्वी वेबसाइटवर आणि रिसेप्शनवर अधिकृत दर पाहण्याचा प्रत्येक रुग्णाला हक्क आहे.', t_hi: '01 · पारदर्शी दरों का अधिकार', p_hi: 'उपचार से पहले वेबसाइट और रिसेप्शन पर सभी मानक दरें देखने का पूर्ण अधिकार।' },
    { n: '02', t_en: 'Itemised Bill & No Hidden Fees', p_en: 'Right to receive a complete itemised bill with zero hidden charges above published rates without prior written consent.', t_mr: '०२ · तपशीलवार बिल व पूर्व संमती', p_mr: 'तातडीच्या नसलेल्या अतिरिक्त सेवेसाठी लेखी संमतीशिवाय जादा शुल्क नाही; संपूर्ण तपशीलवार बिल अनिवार्य.', t_hi: '02 · विस्तृत बिल व लिखित सहमति', p_hi: 'गैर-आपातकालीन अतिरिक्त शुल्क हेतु लिखित सहमति अनिवार्य; हर विजिट पर विस्तृत बिल।' },
    { n: '03', t_en: 'Doctor Qualification Verification', p_en: 'Right to verify every treating doctor’s medical degree and MMC/NMC registration via our scannable QR codes.', t_mr: '०३ · डॉक्टर पात्रता पडताळणी', p_mr: 'उपचार करणाऱ्या प्रत्येक डॉक्टरची पदवी व MMC/NMC नोंदणी QR कोडद्वारे तपासण्याचा हक्क.', t_hi: '03 · डॉक्टर योग्यता सत्यापन', p_hi: 'प्रत्येक डॉक्टर की डिग्री और MMC/NMC पंजीकरण QR कोड द्वारा सत्यापित करने का अधिकार।' },
    { n: '04', t_en: 'Medical Records & Second Opinion', p_en: 'Right to obtain copies of lab reports, prescriptions, and discharge notes, and seek an independent second opinion freely.', t_mr: '०४ · वैद्यकीय अहवाल व दुसरे मत', p_mr: 'स्वतःचे तपासणी अहवाल, प्रिस्क्रिप्शन मिळवण्याचा आणि दुसऱ्या डॉक्टरांचा सल्ला घेण्याचा हक्क.', t_hi: '04 · मेडिकल रिकॉर्ड व सेकंड ओपिनियन', p_hi: 'अपनी जांच रिपोर्ट व प्रिस्क्रिप्शन की प्रति पाने और किसी अन्य डॉक्टर की राय लेने का अधिकार।' },
    { n: '05', t_en: 'DPDP Act, 2023 Data Privacy', p_en: 'Right to confidential handling of personal health data over HTTPS with explicit consent and zero marketing resale.', t_mr: '०५ · DPDP कायदा डेटा गोपनीयता', p_mr: 'DPDP कायदा २०२३ अंतर्गत वैयक्तिक आरोग्य माहितीची पूर्ण गोपनीयता व सुरक्षितता.', t_hi: '05 · DPDP डेटा गोपनीयता', p_hi: 'DPDP अधिनियम 2023 के तहत व्यक्तिगत स्वास्थ्य डेटा की गोपनीयता एवं सुरक्षित रखरखाव।' },
    { n: '06', t_en: 'Emergency Care & Respectful Treatment', p_en: 'Right to non-discriminatory care, dignity, clear explanation in Marathi/Hindi/English, and a responsive grievance desk.', t_mr: '०६ · सन्मानजनक सेवा व तक्रार निवारण', p_mr: 'कोणत्याही भेदभावाशिवाय सन्मानजनक उपचार, मराठी/हिंदी/इंग्रजीत स्पष्ट माहिती व तक्रार निवारण कक्ष.', t_hi: '06 · सम्मानजनक देखभाल व निवारण', p_hi: 'बिना भेदभाव सम्मानजनक उपचार, मराठी/हिंदी/अंग्रेज़ी में जानकारी और शिकायत निवारण डेस्क।' },
  ];

  /* ── Safe State + Optional URL Personalization (?name=&city=&reg=&lang=) */
  const cleanParam = (v, max) => String(v || '').replace(/[\u0000-\u001F\u007F<>]/g, '').trim().slice(0, max);
  const params = new URLSearchParams(window.location.search);
  const state = {
    name: cleanParam(params.get('name'), 80) || 'SevaTirth Polyclinic',
    city: cleanParam(params.get('city'), 60) || 'Navjeevan Nagar, Pune',
    reg: cleanParam(params.get('reg'), 40) || 'MH REG. DEMO-2026-042',
  };
  let lang = I18N[params.get('lang')] ? params.get('lang') : 'en';
  let activeAZ = 'ALL';
  let rates = DEFAULT_RATES.map(r => ({ ...r }));
  const cart = new Map([['OPD-01', 1], ['LAB-01', 1]]);
  let activeDoc = null;
  let lastReceipt = '';

  const NMC_URL = 'https://www.nmc.org.in/information-desk/indian-medical-register/';

  /* ── Sync Clinic Identity & Reception QR Everywhere ───────────────────── */
  function syncClinicMeta() {
    document.getElementById('navClinicName').textContent = state.name;
    document.getElementById('navClinicSub').textContent = `${state.city.toUpperCase()} · ${state.reg.toUpperCase()}`;
    const utilAddrEl = document.getElementById('utilAddress');
    if (utilAddrEl) utilAddrEl.textContent = `${state.city} (Fictional Demo)`;
    document.getElementById('printClinicName').textContent = state.name;
    document.getElementById('estPrintClinic').textContent = state.name;
    document.getElementById('locClinicName').textContent = state.name;
    document.getElementById('footClinicName').textContent = state.name;
    document.getElementById('printClinicMeta').textContent = `${state.city} · ${state.reg} · Single-Source Web & Reception Synced Schedule`;
    document.title = `${state.name} — Maharashtra Bill 2026 Compliant Preview`;

    const aN = document.getElementById('adminName');
    const aC = document.getElementById('adminCity');
    const aR = document.getElementById('adminReg');
    if (aN && aN.value !== state.name) aN.value = state.name;
    if (aC && aC.value !== state.city) aC.value = state.city;
    if (aR && aR.value !== state.reg) aR.value = state.reg;
    renderStandeeQRs();
  }

  function renderStandeeQRs() {
    if (!window.MiniQR) return;
    const base = window.location.href.split('?')[0].split('#')[0];
    const qs = new URLSearchParams({ name: state.name, city: state.city, reg: state.reg });
    if (lang !== 'en') qs.set('lang', lang);
    const url = `${base}?${qs.toString()}#rates`;
    const svg = window.MiniQR.toSVG(url, `Live rates for ${state.name}`);
    const heroBox = document.getElementById('heroQrBox');
    if (heroBox) heroBox.innerHTML = `${svg}<small>LIVE RATES QR</small>`;
    const printSlot = document.getElementById('printQrSlot');
    if (printSlot) printSlot.innerHTML = `<div class="qr-frame">${svg}<small>SCAN RATES</small></div>`;
  }

  /* ── Unified Instant Hero Search (Conditions + Doctors + Rates) ───────── */
  const gInput = document.getElementById('globalSearchInput');
  const gResults = document.getElementById('globalSearchResults');
  const gClear = document.getElementById('globalSearchClear');

  function runGlobalSearch() {
    const q = (gInput.value || '').trim().toLowerCase();
    gClear.hidden = !q;
    if (!q) { gResults.hidden = true; gResults.innerHTML = ''; return; }

    const hits = [];
    AZ_ITEMS.forEach(item => {
      if (`${item.en} ${item.mr} ${item.hi} ${item.dept}`.toLowerCase().includes(q)) {
        hits.push({ tag: 'Care A–Z', title: item[lang] || item.en, sub: `${item.dept} · ${item.fee}`, go: () => { jumpToBooking(item.dept); } });
      }
    });
    DOCTORS.forEach(d => {
      if (`${d.name_en} ${d.dept} ${d.qual}`.toLowerCase().includes(q)) {
        hits.push({ tag: 'Doctor', title: d[`name_${lang}`] || d.name_en, sub: `${d.dept} · ${d.qual}`, go: () => openDoctorModal(d) });
      }
    });
    rates.forEach(r => {
      if (`${r.code} ${r.en} ${r.mr} ${r.hi}`.toLowerCase().includes(q)) {
        hits.push({ tag: `₹${r.fee}`, title: r[lang] || r.en, sub: `${r.code} · ${r[`note_${lang}`] || r.note_en}`, go: () => {
          document.getElementById('rateSearch').value = r.code;
          renderRates();
          document.getElementById('rates').scrollIntoView({ behavior: 'smooth' });
        } });
      }
    });

    gResults.innerHTML = '';
    if (!hits.length) {
      const empty = document.createElement('div');
      empty.className = 'muted small';
      empty.style.padding = '12px';
      empty.textContent = 'No matching symptom, doctor, or fee found. Try “Fever”, “CBC”, “Ortho”, or “Dental”.';
      gResults.appendChild(empty);
    } else {
      hits.slice(0, 7).forEach(h => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'search-hit';
        const left = document.createElement('div');
        const st = document.createElement('strong');
        st.style.display = 'block';
        st.textContent = h.title;
        const sm = document.createElement('span');
        sm.className = 'muted mini';
        sm.textContent = h.sub;
        left.append(st, sm);
        const tag = document.createElement('span');
        tag.className = 'search-hit-tag';
        tag.textContent = h.tag;
        b.append(left, tag);
        b.addEventListener('click', () => {
          gResults.hidden = true;
          h.go();
        });
        gResults.appendChild(b);
      });
    }
    gResults.hidden = false;
  }

  gInput?.addEventListener('input', runGlobalSearch);
  gClear?.addEventListener('click', () => { gInput.value = ''; runGlobalSearch(); gInput.focus(); });
  document.addEventListener('click', e => {
    if (!e.target.closest('.global-search-wrap')) gResults.hidden = true;
  });

  function jumpToBooking(deptId) {
    const sel = document.getElementById('bkDept');
    if (sel && deptId) {
      for (const opt of sel.options) {
        if (opt.value === deptId) { sel.value = deptId; break; }
      }
    }
    document.getElementById('appointment').scrollIntoView({ behavior: 'smooth' });
  }

  /* ── Mayo-Style Circular A–Z Index ────────────────────────────────────── */
  function renderAZBar() {
    const bar = document.getElementById('azLetterBar');
    bar.innerHTML = '';
    const letters = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];
    letters.forEach(ch => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `az-btn${ch === 'ALL' ? ' az-all' : ''}${activeAZ === ch ? ' active' : ''}`;
      btn.textContent = ch === 'ALL' ? (I18N[lang].az_all_btn || 'All A–Z') : ch;
      btn.addEventListener('click', () => {
        activeAZ = ch;
        renderAZBar();
        renderAZGrid();
      });
      bar.appendChild(btn);
    });
  }

  function renderAZGrid() {
    const grid = document.getElementById('azResultsGrid');
    const q = (document.getElementById('azFilterInput').value || '').trim().toLowerCase();
    grid.innerHTML = '';

    const filtered = AZ_ITEMS.filter(item => {
      if (activeAZ !== 'ALL' && item.l !== activeAZ) return false;
      if (!q) return true;
      return `${item.en} ${item.mr} ${item.hi} ${item.dept} ${item.info_en}`.toLowerCase().includes(q);
    });

    const shown = (activeAZ === 'ALL' && !q) ? filtered.slice(0, 9) : filtered;
    if (!shown.length) {
      grid.innerHTML = '<div class="card muted">No condition matches your filter. Click “All A–Z” to view all 26 letters.</div>';
      return;
    }

    shown.forEach(item => {
      const card = document.createElement('article');
      card.className = 'az-card';

      const top = document.createElement('div');
      top.className = 'az-card-top';
      const badge = document.createElement('span');
      badge.className = 'az-letter-tag';
      badge.textContent = item.l;
      const h4 = document.createElement('h4');
      h4.textContent = item[lang] || item.en;
      top.append(badge, h4);

      const p = document.createElement('p');
      p.textContent = `${item.dept} — ${item.info_en}`;

      const foot = document.createElement('div');
      foot.className = 'az-card-foot';
      const fee = document.createElement('span');
      fee.className = 'mono';
      fee.style.fontWeight = '700';
      fee.style.color = 'var(--blue)';
      fee.textContent = item.fee;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm btn-rect';
      btn.textContent = I18N[lang].book_dept_btn;
      btn.addEventListener('click', () => jumpToBooking(item.dept));

      foot.append(fee, btn);
      card.append(top, p, foot);
      grid.appendChild(card);
    });

    if (activeAZ === 'ALL' && !q && filtered.length > 9) {
      const more = document.createElement('div');
      more.style.gridColumn = '1 / -1';
      more.style.textAlign = 'center';
      more.style.marginTop = '8px';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-primary';
      btn.textContent = I18N[lang].az_show_all || 'Show All 26 Conditions (A–Z)';
      btn.addEventListener('click', () => {
        document.getElementById('azFilterInput').value = ' ';
        renderAZGrid();
        document.getElementById('azFilterInput').value = '';
      });
      more.appendChild(btn);
      grid.appendChild(more);
    }
  }

  /* ── Featured Departments Grid ────────────────────────────────────────── */
  function renderDepartments() {
    const grid = document.getElementById('departmentsGrid');
    const bkDept = document.getElementById('bkDept');
    const prevSel = bkDept.value;
    grid.innerHTML = '';
    bkDept.innerHTML = '';

    DEPARTMENTS.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.id;
      opt.textContent = d[lang] || d.en;
      bkDept.appendChild(opt);

      const card = document.createElement('article');
      card.className = 'dept-card';
      const tag = document.createElement('span');
      tag.className = 'eyebrow';
      tag.textContent = d.fee;
      const h3 = document.createElement('h3');
      h3.textContent = d[lang] || d.en;
      const p = document.createElement('p');
      p.textContent = d[`desc_${lang}`] || d.desc_en;

      const acts = document.createElement('div');
      acts.style.display = 'flex';
      acts.style.gap = '8px';
      acts.style.marginTop = '8px';

      const bBook = document.createElement('button');
      bBook.type = 'button';
      bBook.className = 'btn btn-primary btn-sm btn-rect';
      bBook.textContent = I18N[lang].book_dept_btn;
      bBook.addEventListener('click', () => jumpToBooking(d.id));

      const bRate = document.createElement('button');
      bRate.type = 'button';
      bRate.className = 'btn btn-sm btn-rect';
      bRate.textContent = I18N[lang].view_rates_btn;
      bRate.addEventListener('click', () => {
        document.getElementById('rateCategory').value = d.cat;
        renderRates();
        document.getElementById('rates').scrollIntoView({ behavior: 'smooth' });
      });

      acts.append(bBook, bRate);
      card.append(tag, h3, p, acts);
      grid.appendChild(card);
    });
    if (prevSel) bkDept.value = prevSel;
  }

  /* ── Clause 11 Rate Table & Sticky Itemised Bill Estimator ─────────────── */
  function renderRates() {
    const q = (document.getElementById('rateSearch').value || '').trim().toLowerCase();
    const cat = document.getElementById('rateCategory').value;
    const catMap = { opd: I18N[lang].cat_opd, diag: I18N[lang].cat_diag, proc: I18N[lang].cat_proc, daycare: I18N[lang].cat_daycare };
    const tbody = document.getElementById('ratesTbody');
    tbody.innerHTML = '';

    const list = rates.filter(r => {
      if (cat !== 'all' && r.cat !== cat) return false;
      if (!q) return true;
      return `${r.code} ${r.en} ${r.mr} ${r.hi}`.toLowerCase().includes(q);
    });

    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="6" class="muted">No matching service found.</td></tr>';
      return;
    }

    list.forEach(r => {
      const tr = document.createElement('tr');
      const tdCode = document.createElement('td');
      tdCode.className = 'mono';
      tdCode.textContent = r.code;

      const tdName = document.createElement('td');
      const st = document.createElement('strong');
      st.textContent = r[lang] || r.en;
      tdName.appendChild(st);
      if (lang !== 'en' && r[lang] !== r.en) {
        const sm = document.createElement('small');
        sm.textContent = r.en;
        tdName.appendChild(sm);
      }

      const tdCat = document.createElement('td');
      tdCat.textContent = catMap[r.cat] || r.cat;

      const tdFee = document.createElement('td');
      tdFee.className = 'mono';
      tdFee.style.fontWeight = '700';
      tdFee.style.color = 'var(--navy)';
      tdFee.textContent = `₹${Number(r.fee).toLocaleString('en-IN')}`;

      const tdNote = document.createElement('td');
      tdNote.className = 'muted small';
      tdNote.textContent = r[`note_${lang}`] || r.note_en;

      const tdAct = document.createElement('td');
      tdAct.className = 'no-print';
      const btn = document.createElement('button');
      btn.type = 'button';
      const inCart = cart.has(r.code);
      btn.className = `btn btn-sm btn-rect${inCart ? ' btn-added' : ''}`;
      btn.textContent = inCart ? I18N[lang].btn_added : I18N[lang].btn_add;
      btn.addEventListener('click', () => {
        if (cart.has(r.code)) cart.delete(r.code);
        else cart.set(r.code, 1);
        renderRates();
        renderEstimator();
      });
      tdAct.appendChild(btn);

      tr.append(tdCode, tdName, tdCat, tdFee, tdNote, tdAct);
      tbody.appendChild(tr);
    });
  }

  function renderEstimator() {
    const listEl = document.getElementById('estItemsList');
    const totalEl = document.getElementById('estTotalVal');
    const badgeEl = document.getElementById('estCountBadge');
    const printBtn = document.getElementById('btnPrintEstimate');
    listEl.innerHTML = '';

    let grand = 0;
    let count = 0;

    cart.forEach((qty, code) => {
      const item = rates.find(r => r.code === code);
      if (!item) { cart.delete(code); return; }
      const sub = Number(item.fee) * qty;
      grand += sub;
      count += qty;

      const row = document.createElement('div');
      row.className = 'est-row';
      const left = document.createElement('div');
      left.style.flex = '1';
      const nm = document.createElement('div');
      nm.style.fontWeight = '600';
      nm.textContent = item[lang] || item.en;
      const meta = document.createElement('div');
      meta.className = 'mono mini muted';
      meta.textContent = `${item.code} · ₹${Number(item.fee).toLocaleString('en-IN')}`;
      left.append(nm, meta);

      const right = document.createElement('div');
      right.className = 'est-qty';
      const bM = document.createElement('button');
      bM.type = 'button';
      bM.textContent = '−';
      bM.addEventListener('click', () => {
        if (qty <= 1) cart.delete(code); else cart.set(code, qty - 1);
        renderRates(); renderEstimator();
      });
      const qS = document.createElement('span');
      qS.className = 'mono mini';
      qS.textContent = String(qty);
      const bP = document.createElement('button');
      bP.type = 'button';
      bP.textContent = '+';
      bP.addEventListener('click', () => {
        cart.set(code, Math.min(20, qty + 1));
        renderEstimator();
      });
      const val = document.createElement('span');
      val.className = 'mono';
      val.style.fontWeight = '700';
      val.style.minWidth = '62px';
      val.style.textAlign = 'right';
      val.textContent = `₹${sub.toLocaleString('en-IN')}`;

      right.append(bM, qS, bP, val);
      row.append(left, right);
      listEl.appendChild(row);
    });

    if (!cart.size) {
      const p = document.createElement('p');
      p.className = 'muted mini';
      p.textContent = I18N[lang].est_empty;
      listEl.appendChild(p);
    }

    totalEl.textContent = `₹${grand.toLocaleString('en-IN')}`;
    totalEl.classList.remove('est-pulse');
    void totalEl.offsetWidth;
    totalEl.classList.add('est-pulse');
    badgeEl.textContent = `${count} item${count === 1 ? '' : 's'}`;
    printBtn.disabled = cart.size === 0;
  }

  function fillEstimatePrintSheet() {
    const tbody = document.getElementById('estPrintTbody');
    tbody.innerHTML = '';
    let grand = 0;
    cart.forEach((qty, code) => {
      const item = rates.find(r => r.code === code);
      if (!item) return;
      const sub = Number(item.fee) * qty;
      grand += sub;
      const tr = document.createElement('tr');
      [item.code, item[lang] || item.en, String(qty), `₹${Number(item.fee).toLocaleString('en-IN')}`, `₹${sub.toLocaleString('en-IN')}`].forEach((t, i) => {
        const td = document.createElement('td');
        if (i === 0 || i >= 3) td.className = 'mono';
        td.textContent = t;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    document.getElementById('estPrintTotal').textContent = `₹${grand.toLocaleString('en-IN')}`;
    document.getElementById('estPrintMeta').textContent = `${state.city} · ${state.reg} · Generated ${new Date().toLocaleString()}`;
  }

  /* ── Simple Pub-Sub Bridge for 2-Side Sync with staff.js ──────────────── */
  const listeners = {};
  function emit(ev, payload) {
    (listeners[ev] || []).forEach(fn => { try { fn(payload); } catch (_) {} });
  }
  function on(ev, fn) {
    (listeners[ev] = listeners[ev] || []).push(fn);
  }
  function announce(msg) {
    const live = document.getElementById('a11yLive');
    if (live) { live.textContent = ''; setTimeout(() => { live.textContent = String(msg || ''); }, 20); }
  }
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toastBar');
    if (!el || !msg) return;
    el.textContent = String(msg);
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
  }

  /* ── Mobile Section Drawer & Lazy Image Skeletons ─────────────────────── */
  const mobBtn = document.getElementById('btnSevaMobMenu');
  const mobDrawer = document.getElementById('sevaMobDrawer');
  if (mobBtn && mobDrawer) {
    const setMob = open => {
      mobDrawer.hidden = !open;
      mobBtn.setAttribute('aria-expanded', String(open));
      mobBtn.textContent = open ? 'Close' : 'Menu';
    };
    mobBtn.addEventListener('click', () => setMob(mobDrawer.hidden));
    mobDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMob(false)));
    window.addEventListener('keydown', e => { if (e.key === 'Escape' && !mobDrawer.hidden) setMob(false); });
  }
  document.querySelectorAll('.img-skeleton img').forEach(img => {
    const box = img.closest('.img-skeleton');
    const done = () => box && box.classList.add('loaded');
    if (img.complete && img.naturalWidth > 0) done();
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
  });

  /* ── Day / Night Theme Toggle (Soft Slate Day ↔ Deep Slate Night) ─────── */
  const btnThemeToggle = document.getElementById('btnThemeToggle');
  function applyTheme(mode) {
    const next = mode === 'night' ? 'night' : 'day';
    document.documentElement.setAttribute('data-theme', next);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', next === 'night' ? '#11181b' : '#3b6e75');
    if (btnThemeToggle) {
      btnThemeToggle.textContent = next === 'night' ? 'Day' : 'Night';
      btnThemeToggle.setAttribute('aria-pressed', String(next === 'night'));
      btnThemeToggle.setAttribute('aria-label', next === 'night' ? 'Switch to Day theme' : 'Switch to Night theme');
    }
    try { localStorage.setItem('sevatirth_theme', next); } catch (_) {}
  }
  try {
    const savedTheme = localStorage.getItem('sevatirth_theme');
    applyTheme(savedTheme === 'night' ? 'night' : 'day');
  } catch (_) {
    applyTheme('day');
  }
  btnThemeToggle?.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'night' ? 'night' : 'day';
    const next = cur === 'night' ? 'day' : 'night';
    applyTheme(next);
    showToast(next === 'night' ? 'Night theme enabled' : 'Day theme enabled');
    announce(next === 'night' ? 'Night theme enabled.' : 'Day theme enabled.');
  });

  /* ── Accessibility Toggles (Large Text A+ & High Contrast) ────────────── */
  const btnA11yText = document.getElementById('btnA11yText');
  const btnA11yContrast = document.getElementById('btnA11yContrast');
  function applyA11y(large, contrast) {
    document.documentElement.classList.toggle('a11y-large', !!large);
    document.documentElement.classList.toggle('a11y-contrast', !!contrast);
    if (btnA11yText) btnA11yText.setAttribute('aria-pressed', String(!!large));
    if (btnA11yContrast) btnA11yContrast.setAttribute('aria-pressed', String(!!contrast));
    try {
      localStorage.setItem('sevatirth_a11y', JSON.stringify({ large: !!large, contrast: !!contrast }));
    } catch (_) {}
  }
  try {
    const savedA11y = JSON.parse(localStorage.getItem('sevatirth_a11y') || '{}');
    applyA11y(savedA11y.large, savedA11y.contrast);
  } catch (_) {}
  btnA11yText?.addEventListener('click', () => {
    const next = !document.documentElement.classList.contains('a11y-large');
    applyA11y(next, document.documentElement.classList.contains('a11y-contrast'));
    announce(next ? 'Larger readable text enabled.' : 'Standard text size restored.');
  });
  btnA11yContrast?.addEventListener('click', () => {
    const next = !document.documentElement.classList.contains('a11y-contrast');
    applyA11y(document.documentElement.classList.contains('a11y-large'), next);
    announce(next ? 'High contrast mode enabled.' : 'Standard contrast mode restored.');
  });

  /* ── Reception Admin Live Rate Editor (Lives in Staff Side Tab 4) ─────── */
  function renderAdminRates() {
    const list = document.getElementById('adminRateList');
    if (!list) return;
    list.innerHTML = '';
    rates.forEach(r => {
      const row = document.createElement('div');
      row.className = 'admin-rate-row';
      const c = document.createElement('span');
      c.className = 'mono muted';
      c.textContent = r.code;
      const n = document.createElement('span');
      n.textContent = r.en;
      n.style.overflow = 'hidden';
      n.style.textOverflow = 'ellipsis';
      n.style.whiteSpace = 'nowrap';
      const inp = document.createElement('input');
      inp.type = 'number';
      inp.min = '0';
      inp.max = '999999';
      inp.value = String(r.fee);
      inp.setAttribute('aria-label', `Fee in INR for ${r.en}`);
      inp.style.padding = '6px 8px';
      inp.style.border = '1px solid var(--line-strong)';
      inp.style.borderRadius = '6px';
      inp.addEventListener('input', () => {
        r.fee = Math.max(0, Number(inp.value) || 0);
        const sb = document.getElementById('syncBadge');
        if (sb) sb.textContent = `LIVE SYNCED · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        renderRates();
        renderEstimator();
        emit('ratesChanged', rates);
      });
      row.append(c, n, inp);
      list.appendChild(row);
    });
  }

  ['adminName', 'adminCity', 'adminReg'].forEach(id => {
    const el = document.getElementById(id);
    el?.addEventListener('input', () => {
      state.name = document.getElementById('adminName').value.trim() || 'SevaTirth Polyclinic';
      state.city = document.getElementById('adminCity').value.trim() || 'Navjeevan Nagar, Pune';
      state.reg = document.getElementById('adminReg').value.trim() || 'MH REG. DEMO-2026-042';
      syncClinicMeta();
      emit('metaChanged', state);
    });
  });

  document.getElementById('adminAddServiceForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const code = document.getElementById('newSvcCode').value.trim().toUpperCase();
    const cat = document.getElementById('newSvcCat').value;
    const name = document.getElementById('newSvcName').value.trim();
    const fee = Math.max(0, Number(document.getElementById('newSvcFee').value) || 0);
    if (!code || !name) return;
    rates.unshift({ code, cat, fee, en: name, mr: name, hi: name, note_en: 'Added live via Staff Desk', note_mr: 'स्टाफ डेस्कद्वारे जोडलेले', note_hi: 'स्टाफ डेस्क द्वारा जोड़ा गया' });
    e.target.reset();
    renderAdminRates();
    renderRates();
    renderEstimator();
    emit('ratesChanged', rates);
    showToast(`Published ${code} (${name}) · ₹${fee}`);
    announce(`Added service ${code} ${name} at ₹${fee}.`);
  });

  function resetRatesAndMeta() {
    rates = DEFAULT_RATES.map(r => ({ ...r }));
    state.name = 'SevaTirth Polyclinic';
    state.city = 'Navjeevan Nagar, Pune';
    state.reg = 'MH REG. DEMO-2026-042';
    cart.clear(); cart.set('OPD-01', 1); cart.set('LAB-01', 1);
    syncClinicMeta(); renderAdminRates(); renderRates(); renderEstimator();
    emit('ratesChanged', rates);
    emit('metaChanged', state);
  }

  /* ── Doctors Grid & Interactive Verification Modal ────────────────────── */
  const docModal = document.getElementById('doctorModal');
  function openDoctorModal(d) {
    activeDoc = d;
    document.getElementById('dmName').textContent = d[`name_${lang}`] || d.name_en;
    document.getElementById('dmDept').textContent = d[`dept_${lang}`] || d.dept;
    document.getElementById('dmQual').textContent = d.qual;
    document.getElementById('dmReg').textContent = d.reg;
    document.getElementById('dmHours').textContent = d.hours;
    const qrBox = document.getElementById('dmQrBox');
    if (window.MiniQR) {
      qrBox.innerHTML = `${window.MiniQR.toSVG(NMC_URL, `Verify ${d.name_en}`)}<small>SCAN NMC REGISTER</small>`;
      const svg = qrBox.querySelector('svg');
      if (svg) { svg.style.width = '144px'; svg.style.height = '144px'; }
    }
    docModal.showModal();
  }

  document.getElementById('dmClose').addEventListener('click', () => docModal.close());
  docModal.addEventListener('click', e => { if (e.target === docModal) docModal.close(); });
  document.getElementById('dmBookBtn').addEventListener('click', () => {
    docModal.close();
    if (activeDoc) jumpToBooking(activeDoc.dept);
  });
  document.getElementById('dmCopyReg').addEventListener('click', async () => {
    if (!activeDoc) return;
    try { await navigator.clipboard.writeText(activeDoc.reg); } catch (_) {}
    const btn = document.getElementById('dmCopyReg');
    btn.textContent = 'Copied!';
    setTimeout(() => { btn.textContent = I18N[lang].dm_copy; }, 1400);
  });

  function renderDoctors() {
    const grid = document.getElementById('doctorsGrid');
    grid.innerHTML = '';
    DOCTORS.forEach(d => {
      const card = document.createElement('article');
      card.className = 'doc-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.addEventListener('click', () => openDoctorModal(d));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDoctorModal(d); } });

      const info = document.createElement('div');
      const badge = document.createElement('span');
      badge.className = 'eyebrow';
      badge.textContent = 'VERIFIED REGISTRATION';
      const h3 = document.createElement('h3');
      h3.textContent = d[`name_${lang}`] || d.name_en;
      const dept = document.createElement('div');
      dept.className = 'muted small';
      dept.textContent = d[`dept_${lang}`] || d.dept;
      const qual = document.createElement('div');
      qual.className = 'faint mini';
      qual.style.marginTop = '4px';
      qual.textContent = d.qual;
      const reg = document.createElement('div');
      reg.className = 'mono mini';
      reg.style.marginTop = '6px';
      reg.style.color = 'var(--blue)';
      reg.style.fontWeight = '700';
      reg.textContent = d.reg;
      const cta = document.createElement('div');
      cta.className = 'mini';
      cta.style.marginTop = '8px';
      cta.style.color = 'var(--green)';
      cta.style.fontWeight = '700';
      cta.textContent = I18N[lang].doc_cta;
      info.append(badge, h3, dept, qual, reg, cta);

      const qr = document.createElement('div');
      qr.className = 'qr-frame';
      if (window.MiniQR) qr.innerHTML = `${window.MiniQR.toSVG(NMC_URL, `Verify ${d.name_en}`)}<small>NMC / MMC</small>`;

      card.append(info, qr);
      grid.appendChild(card);
    });
  }

  /* ── Patients' Rights Charter ─────────────────────────────────────────── */
  function renderCharter() {
    const grid = document.getElementById('charterGrid');
    grid.innerHTML = '';
    CHARTER.forEach(c => {
      const box = document.createElement('article');
      box.className = 'charter-card';
      const idx = document.createElement('span');
      idx.className = 'eyebrow';
      idx.textContent = `RIGHT ${c.n}`;
      const h3 = document.createElement('h3');
      h3.textContent = c[`t_${lang}`] || c.t_en;
      const p = document.createElement('p');
      p.textContent = c[`p_${lang}`] || c.p_en;
      box.append(idx, h3, p);
      grid.appendChild(box);
    });
  }

  /* ── Language Application Across Entire Page ──────────────────────────── */
  function applyLang(next) {
    lang = I18N[next] ? next : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n];
    });
    if (gInput) gInput.placeholder = dict.search_global_ph;
    const rSrch = document.getElementById('rateSearch');
    if (rSrch) rSrch.placeholder = dict.search_rate_ph;

    renderAZBar();
    renderAZGrid();
    renderDepartments();
    renderRates();
    renderEstimator();
    renderDoctors();
    renderCharter();
    renderStandeeQRs();
    renderAdminRates();
    emit('langChanged', lang);
  }

  document.querySelectorAll('[data-lang]').forEach(btn => btn.addEventListener('click', () => applyLang(btn.dataset.lang)));
  document.getElementById('azFilterInput').addEventListener('input', renderAZGrid);
  document.getElementById('rateSearch').addEventListener('input', renderRates);
  document.getElementById('rateCategory').addEventListener('change', renderRates);
  document.getElementById('btnClearEstimate').addEventListener('click', () => { cart.clear(); renderRates(); renderEstimator(); });
  const triggerPrintRates = () => {
    document.body.classList.remove('printing-estimate', 'printing-rx', 'printing-bill');
    window.print();
  };
  document.getElementById('btnPrintRates').addEventListener('click', triggerPrintRates);
  document.getElementById('btnPrintRatesStaff')?.addEventListener('click', triggerPrintRates);
  document.getElementById('btnPrintEstimate').addEventListener('click', () => {
    fillEstimatePrintSheet();
    document.body.classList.remove('printing-rx', 'printing-bill');
    document.body.classList.add('printing-estimate');
    window.print();
    setTimeout(() => document.body.classList.remove('printing-estimate'), 400);
  });
  window.addEventListener('afterprint', () => document.body.classList.remove('printing-estimate', 'printing-rx', 'printing-bill'));

  /* ── DPDP Act, 2023 Appointment Booking (Live Syncs to Staff Queue!) ──── */
  document.getElementById('bookingForm').addEventListener('submit', e => {
    e.preventDefault();
    const pname = document.getElementById('bkName').value.trim();
    const phone = document.getElementById('bkPhone').value.trim() || '+91 9800000000';
    const dept = document.getElementById('bkDept').value;
    const slot = document.getElementById('bkSlot').value;
    const token = `ST-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const rcpt = `DPDP-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
    lastReceipt = `Token: ${token} | Patient: ${pname} | Dept: ${dept} | Slot: ${slot} | Clinic: ${state.name} | DPDP Consent ID: ${rcpt} | Synced live to Reception & Doctor Queue (Demo Preview — No personal data transmitted)`;
    document.getElementById('bookingReceiptText').textContent = lastReceipt;
    document.getElementById('bookingReceipt').hidden = false;
    emit('bookingCreated', { token, name: pname, phone, dept, slot, consentId: rcpt });
    showToast(`Booked ${token} for ${pname} — synced live to Staff & Doctor Desk`);
    announce(`Appointment token ${token} booked for ${pname} and added to live Staff and Doctor queue.`);
  });

  document.getElementById('btnCopyReceipt').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(lastReceipt); } catch (_) {}
    const b = document.getElementById('btnCopyReceipt');
    b.textContent = 'Copied!';
    setTimeout(() => { b.textContent = I18N[lang].btn_copy_rcpt; }, 1500);
  });

  window.SevaTirthApp = {
    getRates: () => rates,
    getDoctors: () => DOCTORS,
    getDepartments: () => DEPARTMENTS,
    getState: () => state,
    getLang: () => lang,
    t: k => (I18N[lang] && I18N[lang][k]) || (I18N.en && I18N.en[k]) || k,
    resetRatesAndMeta,
    renderAdminRates,
    showToast,
    announce,
    on,
    emit,
  };

  syncClinicMeta();
  applyLang(lang);
})();
