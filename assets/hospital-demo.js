'use strict';

(() => {
  /* ── Top Scroll Progress ───────────────────────────────────────────────── */
  const progressBar = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!progressBar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(2)}%`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Smooth scroll reveal across demo sections
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in-view');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.06 });
    document.querySelectorAll('section.block').forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }

  const I18N = {
    en: {
      btn_print: 'Print Rate Card',
      btn_admin: 'Edit Rates',
      btn_close: 'Close ×',
      btn_nmc: 'Open NMC Register ↗',
      btn_copy_reg: 'Copy Reg. ID',
      btn_copy_receipt: 'Copy Consent Receipt',
      doc_modal_qual: 'Qualification',
      doc_modal_reg: 'Registration Record',
      doc_modal_path: 'Verification Path',
      doc_modal_desc: 'Patients scan this QR code at reception or online to cross-check credentials on the official National Medical Commission (NMC) Indian Medical Register.',
      hero_badge: 'TRILINGUAL RATE TRANSPARENCY · DOCTOR QR · DPDP',
      hero_desc: 'Standard consultation, diagnostic, and treatment charges published identically online and at reception in Marathi, Hindi, and English.',
      cta_rates: 'Official Rate Card ↓',
      cta_doctors: 'Doctor Verification',
      cta_book: 'Appointment Form',
      qr_eyebrow: 'Reception QR',
      qr_title: 'Live Trilingual Rates',
      qr_desc: 'Patients scan at reception to view identical Marathi, Hindi, or English rates on mobile.',
      rates_eyebrow: 'Clause 11 · Web-Text Rate Schedule',
      rates_title: 'Consultation, Diagnostic & Treatment Charges',
      rates_sync_badge: 'SYNCED WITH RECEPTION · DEC 2026',
      cat_all: 'All Categories',
      cat_opd: 'OPD Consultation',
      cat_diag: 'Diagnostics & Pathology',
      cat_ward: 'Wards & Procedures',
      th_code: 'Code',
      th_service: 'Service / Investigation',
      th_cat: 'Category',
      th_rate: 'Standard Fee (INR)',
      th_notes: 'Billing Note',
      th_est: 'Estimate',
      rates_footer: 'Policy: No patient is charged above the displayed rate without prior written consent for non-emergency optional services. Itemised bills are provided for every visit.',
      est_eyebrow: 'Clause 11 Estimator',
      est_title: 'Transparent Itemised Bill',
      est_sub: 'Click “+ Add” on any service to preview an exact pre-treatment bill in the selected language.',
      est_total_lbl: 'Estimated Total',
      est_policy: 'Zero hidden charges. Non-emergency extras require prior written consent.',
      btn_print_est: 'Print Estimate',
      btn_clear_est: 'Clear',
      est_empty: 'No services selected yet. Click “+ Add” on any row in the rate table.',
      btn_add: '+ Add',
      btn_added: 'Added',
      doc_eyebrow: 'Maharashtra Health Directive · Verification',
      doc_title: 'Medical Team & Registration QR Codes',
      doc_sub: 'Scan any QR code or click a doctor card to inspect NMC/MMC verification details.',
      doc_verify_cta: 'Inspect Verification QR ↗',
      charter_eyebrow: 'Trilingual Statutory Disclosure',
      charter_title: 'Patients’ Rights Charter',
      charter_sub: 'Use the language switch in the top bar for English, मराठी, or हिंदी.',
      dpdp_eyebrow: 'DPDP Act, 2023 & IT Act Compliant',
      dpdp_title: 'Online Appointment Request',
      lbl_pname: 'Patient Full Name',
      lbl_phone: 'Mobile Number',
      lbl_dept: 'Department',
      dpdp_notice_title: 'DPDP Act, 2023 Privacy Notice:',
      dpdp_notice_body: 'Your name, phone number, and department are collected over HTTPS solely to schedule this appointment. Data is never shared with third-party marketers and may be erased on request.',
      dpdp_check: 'I voluntarily give explicit consent under the Digital Personal Data Protection (DPDP) Act, 2023 for the hospital to contact me regarding this appointment.',
      btn_submit_appt: 'Submit Demo Appointment',
      search_ph: 'Search consultation, blood test, X-ray, ward…',
    },
    mr: {
      btn_print: 'दरपत्रक प्रिंट करा',
      btn_admin: 'दर बदला',
      btn_close: 'बंद करा ×',
      btn_nmc: 'NMC नोंदणी तपासा ↗',
      btn_copy_reg: 'नोंदणी क्रमांक कॉपी करा',
      btn_copy_receipt: 'संमती पावती कॉपी करा',
      doc_modal_qual: 'शैक्षणिक पात्रता',
      doc_modal_reg: 'नोंदणी क्रमांक',
      doc_modal_path: 'पडताळणी प्रक्रिया',
      doc_modal_desc: 'रुग्ण रिसेप्शनवर किंवा ऑनलाइन हा QR कोड स्कॅन करून अधिकृत NMC इंडियन मेडिकल रजिस्टरवर डॉक्टरांची पात्रता तपासू शकतात.',
      hero_badge: 'त्रिभाषिक दरपत्रक · डॉक्टर QR पडताळणी · DPDP सुरक्षित',
      hero_desc: 'तपासणी, पॅथॉलॉजी आणि उपचारांचे पारदर्शक दर आमच्या वेबसाइटवर आणि रिसेप्शन काउंटरवर मराठी, हिंदी आणि इंग्रजीमध्ये एकसारखे प्रदर्शित केले आहेत.',
      cta_rates: 'अधिकृत दरपत्रक ↓',
      cta_doctors: 'डॉक्टर QR पडताळणी',
      cta_book: 'अपॉइंटमेंट नोंदणी',
      qr_eyebrow: 'रिसेप्शन QR',
      qr_title: 'थेट त्रिभाषिक दरपत्रक',
      qr_desc: 'रुग्ण रिसेप्शनवरील QR कोड स्कॅन करून मराठी, हिंदी किंवा इंग्रजीमध्ये अधिकृत दर लगेच पाहू शकतात.',
      rates_eyebrow: 'कलम ११ · पारदर्शक वेब-टेक्स्ट दरपत्रक',
      rates_title: 'ओपीडी, निदान आणि उपचारांचे मानक दरपत्रक',
      rates_sync_badge: 'रिसेप्शन बोर्डशी समक्रमित · डिसेंबर २०२६',
      cat_all: 'सर्व विभाग',
      cat_opd: 'ओपीडी सल्लामसलत',
      cat_diag: 'निदान व पॅथॉलॉजी',
      cat_ward: 'वॉर्ड व शस्त्रक्रिया',
      th_code: 'कोड',
      th_service: 'सेवा / तपासणी',
      th_cat: 'विभाग',
      th_rate: 'मानक शुल्क (₹)',
      th_notes: 'बिलिंग टीप',
      th_est: 'अंदाज',
      rates_footer: 'धोरण: तातडीच्या नसलेल्या अतिरिक्त सेवेसाठी लेखी संमतीशिवाय प्रदर्शित दरापेक्षा जास्त शुल्क आकारले जात नाही. प्रत्येक रुग्णास तपशीलवार (Itemised) बिल दिले जाते.',
      est_eyebrow: 'कलम ११ · बिल अंदाज',
      est_title: 'पारदर्शक तपशीलवार बिल',
      est_sub: 'उपचारापूर्वी अचूक बिल पाहण्यासाठी कोणत्याही सेवेपुढील “+ जोडा” क्लिक करा.',
      est_total_lbl: 'अंदाजित एकूण शुल्क',
      est_policy: 'कोणतेही छुपी शुल्क नाही. अतिरिक्त सेवेसाठी पूर्व लेखी संमती आवश्यक.',
      btn_print_est: 'बिल प्रिंट करा',
      btn_clear_est: 'पुसा',
      est_empty: 'कोणतीही सेवा निवडलेली नाही. वरील दरपत्रकातून “+ जोडा” क्लिक करा.',
      btn_add: '+ जोडा',
      btn_added: 'जोडले',
      doc_eyebrow: 'महाराष्ट्र आरोग्य निर्देश · पडताळणी',
      doc_title: 'वैद्यकीय तज्ज्ञ आणि नोंदणी QR कोड',
      doc_sub: 'डॉक्टरांचा MMC/NMC नोंदणी क्रमांक तपासण्यासाठी QR कोड स्कॅन करा किंवा कार्ड क्लिक करा.',
      doc_verify_cta: 'नोंदणी QR तपासा ↗',
      charter_eyebrow: 'अनिवार्य त्रिभाषिक माहिती',
      charter_title: 'रुग्णांचे हक्क सनद (Patients’ Rights Charter)',
      charter_sub: 'मराठी, हिंदी किंवा इंग्रजीमध्ये वाचण्यासाठी वर भाषा निवडा.',
      dpdp_eyebrow: 'DPDP कायदा २०२३ सुरक्षित ऑनलाइन फॉर्म',
      dpdp_title: 'ऑनलाइन अपॉइंटमेंट नोंदणी',
      lbl_pname: 'रुग्णाचे पूर्ण नाव',
      lbl_phone: 'मोबाईल क्रमांक',
      lbl_dept: 'विभाग निवडा',
      dpdp_notice_title: 'DPDP कायदा २०२३ गोपनीयता सूचना:',
      dpdp_notice_body: 'तुमचे नाव, मोबाईल क्रमांक आणि विभागाची माहिती फक्त अपॉइंटमेंटसाठी सुरक्षित HTTPS द्वारे वापरली जाते. तुमचा डेटा कोणत्याही तृतीय पक्षाशी शेअर केला जात नाही.',
      dpdp_check: 'मी डिजिटल वैयक्तिक डेटा संरक्षण (DPDP) कायदा २०२३ अंतर्गत या अपॉइंटमेंटसाठी रुग्णालयाने संपर्क साधण्यास माझी स्पष्ट संमती देत आहे.',
      btn_submit_appt: 'डेमो अपॉइंटमेंट नोंदवा',
      search_ph: 'ओपीडी, रक्त तपासणी, एक्स-रे, वॉर्ड शोधा…',
    },
    hi: {
      btn_print: 'दर सूची प्रिंट करें',
      btn_admin: 'दरें बदलें',
      btn_close: 'बंद करें ×',
      btn_nmc: 'NMC रजिस्टर देखें ↗',
      btn_copy_reg: 'रजिस्ट्रेशन कॉपी करें',
      btn_copy_receipt: 'सहमति रसीद कॉपी करें',
      doc_modal_qual: 'शैक्षणिक योग्यता',
      doc_modal_reg: 'पंजीकरण विवरण',
      doc_modal_path: 'सत्यापन प्रक्रिया',
      doc_modal_desc: 'मरीज रिसेप्शन पर या ऑनलाइन इस QR कोड को स्कैन करके आधिकारिक NMC इंडियन मेडिकल रजिस्टर पर डॉक्टर की योग्यता सत्यापित कर सकते हैं।',
      hero_badge: 'त्रिभाषी दर पारदर्शिता · डॉक्टर QR सत्यापन · DPDP सुरक्षित',
      hero_desc: 'परामर्श, जांच और उपचार की स्पष्ट दरें हमारी वेबसाइट और रिसेप्शन डेस्क पर मराठी, हिंदी और अंग्रेजी में एक समान प्रदर्शित की जाती हैं।',
      cta_rates: 'आधिकारिक दर सूची ↓',
      cta_doctors: 'डॉक्टर QR सत्यापन',
      cta_book: 'अपॉइंटमेंट फॉर्म',
      qr_eyebrow: 'रिसेप्शन QR',
      qr_title: 'लाइव त्रिभाषी दर सूची',
      qr_desc: 'मरीज रिसेप्शन पर QR कोड स्कैन करके अपने फोन पर मराठी, हिंदी या अंग्रेजी में समान दरें देख सकते हैं।',
      rates_eyebrow: 'धारा 11 · पारदर्शी वेब-टेक्स्ट दर सूची',
      rates_title: 'परामर्श, जांच और उपचार शुल्क तालिका',
      rates_sync_badge: 'रिसेप्शन बोर्ड से सिंक · दिसंबर 2026',
      cat_all: 'सभी श्रेणियां',
      cat_opd: 'ओपीडी परामर्श',
      cat_diag: 'जांच व पैथोलॉजी',
      cat_ward: 'वार्ड व प्रक्रियाएं',
      th_code: 'कोड',
      th_service: 'सेवा / जांच',
      th_cat: 'श्रेणी',
      th_rate: 'मानक शुल्क (₹)',
      th_notes: 'बिलिंग नोट',
      th_est: 'अनुमान',
      rates_footer: 'नीति: गैर-आपातकालीन अतिरिक्त सेवाओं के लिए लिखित सहमति के बिना प्रदर्शित दर से अधिक शुल्क नहीं लिया जाता। हर विजिट पर विस्तृत (Itemised) बिल दिया जाता है।',
      est_eyebrow: 'धारा 11 · बिल अनुमानक',
      est_title: 'पारदर्शी विस्तृत बिल',
      est_sub: 'उपचार से पहले अनुमानित बिल देखने के लिए किसी भी सेवा पर “+ जोड़ें” क्लिक करें।',
      est_total_lbl: 'अनुमानित कुल राशि',
      est_policy: 'कोई छिपा शुल्क नहीं। अतिरिक्त सेवा के लिए पूर्व लिखित सहमति आवश्यक है।',
      btn_print_est: 'अनुमान प्रिंट करें',
      btn_clear_est: 'साफ़ करें',
      est_empty: 'अभी कोई सेवा चुनी नहीं गई है। दर तालिका से “+ जोड़ें” क्लिक करें।',
      btn_add: '+ जोड़ें',
      btn_added: 'जोड़ा गया',
      doc_eyebrow: 'महाराष्ट्र स्वास्थ्य निर्देश · सत्यापन',
      doc_title: 'चिकित्सा टीम और पंजीकरण QR कोड',
      doc_sub: 'डॉक्टर का MMC/NMC पंजीकरण सत्यापित करने के लिए QR कोड स्कैन करें या कार्ड पर क्लिक करें।',
      doc_verify_cta: 'सत्यापन QR देखें ↗',
      charter_eyebrow: 'अनिवार्य त्रिभाषी प्रकटीकरण',
      charter_title: 'रोगी अधिकार चार्टर (Patients’ Rights Charter)',
      charter_sub: 'अंग्रेजी, मराठी या हिंदी में पढ़ने के लिए ऊपर भाषा बदलें।',
      dpdp_eyebrow: 'DPDP अधिनियम 2023 सुरक्षित फॉर्म',
      dpdp_title: 'ऑनलाइन अपॉइंटमेंट अनुरोध',
      lbl_pname: 'रोगी का पूरा नाम',
      lbl_phone: 'मोबाइल नंबर',
      lbl_dept: 'विभाग',
      dpdp_notice_title: 'DPDP अधिनियम 2023 डेटा गोपनीयता सूचना:',
      dpdp_notice_body: 'आपका नाम, मोबाइल नंबर और विभाग की जानकारी केवल अपॉइंटमेंट शेड्यूल करने के लिए सुरक्षित HTTPS पर ली जाती है। इसे किसी तीसरे पक्ष के साथ साझा नहीं किया जाता।',
      dpdp_check: 'मैं डिजिटल व्यक्तिगत डेटा संरक्षण (DPDP) अधिनियम 2023 के तहत इस अपॉइंटमेंट के लिए अस्पताल द्वारा संपर्क किए जाने की स्पष्ट सहमति देता/देती हूँ।',
      btn_submit_appt: 'डेमो अपॉइंटमेंट सबमिट करें',
      search_ph: 'ओपीडी, ब्लड टेस्ट, एक्स-रे, वार्ड खोजें…',
    },
  };

  const DEFAULT_RATES = [
    { code: 'OPD-01', cat: 'opd', fee: 500, en: 'General Physician Consultation', mr: 'जनरल फिजिशियन तपासणी (ओपीडी)', hi: 'जनरल फिजिशियन परामर्श (ओपीडी)', note_en: 'Valid 7 days follow-up', note_mr: '७ दिवस फॉलो-अप वैध', note_hi: '7 दिन फॉलो-अप वैध' },
    { code: 'OPD-02', cat: 'opd', fee: 800, en: 'Specialist Consultation (Ortho / Gynaec / Cardio)', mr: 'तज्ज्ञ डॉक्टर सल्लामसलत (ऑर्थो / स्त्रीरोग / हृदय)', hi: 'विशेषज्ञ परामर्श (ऑर्थो / स्त्रीरोग / कार्डियो)', note_en: 'Includes written prescription', note_mr: 'लेखी प्रिस्क्रिप्शन समाविष्ट', note_hi: 'लिखित प्रिस्क्रिप्शन शामिल' },
    { code: 'OPD-03', cat: 'opd', fee: 1200, en: 'Emergency / After-Hours Consultation', mr: 'तातडीची / रात्रीची तपासणी', hi: 'आपातकालीन / रात्रि परामर्श', note_en: '24x7 Casualty Duty Doctor', note_mr: '२४×७ आपत्कालीन डॉक्टर', note_hi: '24x7 इमरजेंसी डॉक्टर' },
    { code: 'LAB-01', cat: 'diag', fee: 350, en: 'Complete Blood Count (CBC)', mr: 'संपूर्ण रक्त तपासणी (CBC)', hi: 'कम्प्लीट ब्लड काउंट (CBC)', note_en: 'Report in 4 hours', note_mr: '४ तासांत रिपोर्ट', note_hi: '4 घंटे में रिपोर्ट' },
    { code: 'LAB-02', cat: 'diag', fee: 650, en: 'Lipid Profile & Fasting Blood Sugar', mr: 'लिपिड प्रोफाइल व उपाशीपोटी शुगर तपासणी', hi: 'लिपिड प्रोफाइल व फास्टिंग शुगर जांच', note_en: 'NABL-aligned workflow', note_mr: 'मानक लॅब तपासणी', note_hi: 'मानक लैब प्रक्रिया' },
    { code: 'RAD-01', cat: 'diag', fee: 450, en: 'Digital Chest X-Ray (PA View)', mr: 'डिजिटल छातीचा एक्स-रे (PA View)', hi: 'डिजिटल चेस्ट एक्स-रे (PA View)', note_en: 'Includes radiologist film', note_mr: 'रेडिओलॉजिस्ट रिपोर्टसह', note_hi: 'रेडियोलॉजिस्ट रिपोर्ट सहित' },
    { code: 'RAD-02', cat: 'diag', fee: 400, en: '12-Lead Digital ECG', mr: '१२-लीड डिजिटल ईसीजी (ECG)', hi: '12-लीड डिजिटल ईसीजी (ECG)', note_en: 'Immediate print report', note_mr: 'त्वरित प्रिंट रिपोर्ट', note_hi: 'तुरंत प्रिंट रिपोर्ट' },
    { code: 'WRD-01', cat: 'ward', fee: 1800, en: 'General Ward Bed (Per 24 Hours)', mr: 'जनरल वॉर्ड बेड (प्रति २४ तास)', hi: 'जनरल वार्ड बेड (प्रति 24 घंटे)', note_en: 'Includes basic nursing care', note_mr: 'प्राथमिक नर्सिंग सेवेसह', note_hi: 'बेसिक नर्सिंग देखभाल शामिल' },
    { code: 'WRD-02', cat: 'ward', fee: 3500, en: 'Semi-Private AC Room (Per 24 Hours)', mr: 'सेमी-प्रायव्हेट एसी रूम (प्रति २४ तास)', hi: 'सेमी-प्राइवेट एसी कमरा (प्रति 24 घंटे)', note_en: '2 beds with attendant seating', note_mr: 'नातेवाईक बसण्याच्या सोयीसह', note_hi: 'अटेंडेंट बैठने की सुविधा सहित' },
    { code: 'WRD-03', cat: 'ward', fee: 6500, en: 'ICU Bed with Multipara Monitor (Per 24 Hours)', mr: 'आयसीयू (ICU) बेड व मॉनिटर (प्रति २४ तास)', hi: 'आईसीयू (ICU) बेड व मॉनिटर (प्रति 24 घंटे)', note_en: 'Consumables billed itemised', note_mr: 'औषधे स्वतंत्र तपशीलवार बिलात', note_hi: 'दवाएं अलग विस्तृत बिल में' },
  ];

  let rates = DEFAULT_RATES.map(r => ({ ...r }));
  // Pre-seed estimator with realistic OPD + CBC visit so visitors immediately see it working
  const cart = new Map([['OPD-01', 1], ['LAB-01', 1]]);

  const DOCTORS = [
    {
      name_en: 'Dr. Ananya Deshmukh', name_mr: 'डॉ. अनन्या देशमुख', name_hi: 'डॉ. अनन्या देशमुख',
      qual: 'MBBS, MD (General Medicine)', reg: 'MMC Reg. No. 2016/04/1842 (Demo)',
      dept_en: 'Senior Physician & Medical Director', dept_mr: 'वरिष्ठ फिजिशियन व वैद्यकीय संचालक', dept_hi: 'वरिष्ठ फिजिशियन एवं चिकित्सा निदेशक',
      verifyUrl: 'https://www.nmc.org.in/information-desk/indian-medical-register/',
    },
    {
      name_en: 'Dr. Rohan Kulkarni', name_mr: 'डॉ. रोहन कुलकर्णी', name_hi: 'डॉ. रोहन कुलकर्णी',
      qual: 'MBBS, MS (Orthopaedics)', reg: 'MMC Reg. No. 2018/07/2915 (Demo)',
      dept_en: 'Joint Replacement & Trauma Specialist', dept_mr: 'अस्थिरोग व शस्त्रक्रिया तज्ज्ञ', dept_hi: 'अस्थि रोग एवं ट्रॉमा विशेषज्ञ',
      verifyUrl: 'https://www.nmc.org.in/information-desk/indian-medical-register/',
    },
    {
      name_en: 'Dr. Snehal Joshi', name_mr: 'डॉ. स्नेहल जोशी', name_hi: 'डॉ. स्नेहल जोशी',
      qual: 'MBBS, DGO (Obstetrics & Gynaecology)', reg: 'MMC Reg. No. 2017/02/1104 (Demo)',
      dept_en: 'Women’s Health & Maternity Care', dept_mr: 'स्त्रीरोग व प्रसूती तज्ज्ञ', dept_hi: 'स्त्री रोग एवं प्रसूति विशेषज्ञ',
      verifyUrl: 'https://www.nmc.org.in/information-desk/indian-medical-register/',
    },
    {
      name_en: 'Dr. Vivek Patwardhan', name_mr: 'डॉ. विवेक पटवर्धन', name_hi: 'डॉ. विवेक पटवर्धन',
      qual: 'MBBS, MD (Pathology)', reg: 'MMC Reg. No. 2015/09/0881 (Demo)',
      dept_en: 'Head of Diagnostics & Lab Quality', dept_mr: 'पॅथॉलॉजी व निदान विभाग प्रमुख', dept_hi: 'पैथोलॉजी एवं जांच विभाग प्रमुख',
      verifyUrl: 'https://www.nmc.org.in/information-desk/indian-medical-register/',
    },
  ];

  const CHARTER = [
    {
      t_en: '01 · Transparent Rates & Itemised Billing',
      p_en: 'Every patient has the right to inspect displayed consultation, test, and treatment rates before care and receive a complete itemised bill.',
      t_mr: '०१ · पारदर्शक दरपत्रक आणि तपशीलवार बिलाचा हक्क',
      p_mr: 'प्रत्येक रुग्णाला उपचारापूर्वी अधिकृत दर पाहण्याचा आणि पूर्ण तपशीलवार (Itemised) बिल मिळवण्याचा हक्क आहे.',
      t_hi: '01 · पारदर्शी दरों और विस्तृत बिल का अधिकार',
      p_hi: 'प्रत्येक रोगी को उपचार से पहले प्रदर्शित दरें देखने और संपूर्ण विस्तृत (Itemised) बिल प्राप्त करने का अधिकार है।',
    },
    {
      t_en: '02 · Informed Written Consent',
      p_en: 'No non-emergency procedure or extra charge outside displayed rates is performed without clear explanation and prior written consent.',
      t_mr: '०२ · माहितीपूर्ण लेखी संमतीचा हक्क',
      p_mr: 'तातडीच्या नसलेल्या कोणत्याही शस्त्रक्रियेपूर्वी किंवा अतिरिक्त शुल्कापूर्वी स्पष्ट माहिती व लेखी संमती घेणे अनिवार्य आहे.',
      t_hi: '02 · सूचित लिखित सहमति का अधिकार',
      p_hi: 'किसी भी गैर-आपातकालीन प्रक्रिया या अतिरिक्त शुल्क से पहले स्पष्ट जानकारी और लिखित सहमति अनिवार्य है।',
    },
    {
      t_en: '03 · Medical Records & Second Opinion',
      p_en: 'Patients are entitled to copies of investigation reports, discharge summaries, and may seek a second medical opinion freely.',
      t_mr: '०३ · वैद्यकीय कागदपत्रे व दुसऱ्या मताचा हक्क',
      p_mr: 'रुग्णांना स्वतःचे तपासणी रिपोर्ट्स, डिस्चार्ज समरी मिळवण्याचा आणि दुसऱ्या डॉक्टरांचा सल्ला घेण्याचा पूर्ण हक्क आहे.',
      t_hi: '03 · मेडिकल रिकॉर्ड और सेकंड ओपिनियन का अधिकार',
      p_hi: 'रोगियों को जांच रिपोर्ट व डिस्चार्ज सारांश की प्रति प्राप्त करने और किसी अन्य डॉक्टर से राय लेने का अधिकार है।',
    },
    {
      t_en: '04 · Emergency Care, Privacy & Dignity',
      p_en: 'Stabilising emergency medical care is provided without discrimination, and personal health data is safeguarded under the DPDP Act, 2023.',
      t_mr: '०४ · आपत्कालीन उपचार, गोपनीयता व सन्मानाचा हक्क',
      p_mr: 'कोणत्याही भेदभावाशिवाय आपत्कालीन उपचार दिले जातात आणि DPDP कायदा २०२३ अंतर्गत रुग्णाची माहिती सुरक्षित ठेवली जाते.',
      t_hi: '04 · आपातकालीन देखभाल, गोपनीयता और सम्मान का अधिकार',
      p_hi: 'बिना किसी भेदभाव के आपातकालीन उपचार प्रदान किया जाता है और DPDP अधिनियम 2023 के तहत गोपनीयता सुरक्षित रखी जाती है।',
    },
  ];

  // Safe URL personalization (?name=...&city=...&reg=...&lang=mr|hi|en) — stripped & textContent ONLY
  const cleanParam = (v, max) => String(v || '').replace(/[\u0000-\u001F\u007F<>]/g, '').trim().slice(0, max);
  const params = new URLSearchParams(window.location.search);
  const state = {
    name: cleanParam(params.get('name'), 80) || 'Sahyadri Care Multi-Specialty Hospital',
    city: cleanParam(params.get('city'), 60) || 'Kothrud, Pune',
    reg: cleanParam(params.get('reg'), 40) || 'MH REG. DEMO-2026-PNQ',
  };
  let lang = I18N[params.get('lang')] ? params.get('lang') : 'en';

  function applyFacilityMeta() {
    document.getElementById('navHospName').textContent = state.name;
    document.getElementById('heroHospName').textContent = state.name;
    document.getElementById('printHospName').textContent = state.name;
    document.getElementById('estPrintHosp').textContent = state.name;
    document.getElementById('navHospCity').textContent = `${state.city.toUpperCase()} · ${state.reg.toUpperCase()}`;
    document.getElementById('printHospMeta').textContent = `${state.city} · ${state.reg} · Web-Synced Schedule · Itemised Bill Provided on Request`;
    document.title = `${state.name} — Trilingual Hospital Compliance Demo`;

    const inpName = document.getElementById('adminHospName');
    const inpCity = document.getElementById('adminHospCity');
    const inpReg = document.getElementById('adminHospReg');
    if (inpName && inpName.value !== state.name) inpName.value = state.name;
    if (inpCity && inpCity.value !== state.city) inpCity.value = state.city;
    if (inpReg && inpReg.value !== state.reg) inpReg.value = state.reg;
  }

  function renderQRStandees() {
    const base = window.location.href.split('?')[0].split('#')[0];
    const qs = new URLSearchParams();
    qs.set('name', state.name);
    qs.set('city', state.city);
    qs.set('reg', state.reg);
    if (lang !== 'en') qs.set('lang', lang);
    const liveUrl = `${base}?${qs.toString()}#rates`;
    const svg = window.MiniQR.toSVG(liveUrl, 'Scan for live hospital rates');
    const recBox = document.getElementById('receptionQrBox');
    if (recBox) recBox.innerHTML = `${svg}<small>SCAN RATES</small>`;
    const printSlot = document.getElementById('printQrSlot');
    if (printSlot) printSlot.innerHTML = `<div class="qr-box">${svg}<small>LIVE RATES</small></div>`;
  }

  function renderRates() {
    const q = (document.getElementById('rateSearch').value || '').trim().toLowerCase();
    const cat = document.getElementById('rateCategory').value;
    const catNames = { opd: I18N[lang].cat_opd, diag: I18N[lang].cat_diag, ward: I18N[lang].cat_ward };
    const tbody = document.getElementById('ratesTbody');
    tbody.innerHTML = '';

    const filtered = rates.filter(r => {
      if (cat !== 'all' && r.cat !== cat) return false;
      if (!q) return true;
      return `${r.code} ${r.en} ${r.mr} ${r.hi}`.toLowerCase().includes(q);
    });

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="6" class="muted">No matching service found.</td></tr>';
      return;
    }

    filtered.forEach(r => {
      const tr = document.createElement('tr');
      const tdCode = document.createElement('td');
      tdCode.className = 'mono';
      tdCode.textContent = r.code;

      const tdName = document.createElement('td');
      const strong = document.createElement('strong');
      strong.textContent = r[lang] || r.en;
      tdName.appendChild(strong);
      if (lang !== 'en' && r[lang] !== r.en) {
        const sm = document.createElement('small');
        sm.textContent = r.en;
        tdName.appendChild(sm);
      }

      const tdCat = document.createElement('td');
      tdCat.textContent = catNames[r.cat] || r.cat;

      const tdFee = document.createElement('td');
      tdFee.className = 'mono';
      tdFee.style.fontWeight = '700';
      tdFee.textContent = `₹${Number(r.fee).toLocaleString('en-IN')}`;

      const tdNote = document.createElement('td');
      tdNote.className = 'muted small';
      tdNote.textContent = r[`note_${lang}`] || r.note_en;

      const tdAct = document.createElement('td');
      tdAct.className = 'no-print';
      const btn = document.createElement('button');
      btn.type = 'button';
      const inCart = cart.has(r.code);
      btn.className = `btn-mini${inCart ? ' added' : ''}`;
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

  /* ── Sticky Clause 11 Transparent Itemised Bill Estimator ──────────────── */
  function renderEstimator() {
    const list = document.getElementById('estItemsList');
    const totalEl = document.getElementById('estTotalVal');
    const countEl = document.getElementById('estCountBadge');
    const printBtn = document.getElementById('btnPrintEstimate');
    if (!list) return;

    list.innerHTML = '';
    let grandTotal = 0;
    let totalCount = 0;

    cart.forEach((qty, code) => {
      const item = rates.find(r => r.code === code);
      if (!item) { cart.delete(code); return; }
      const lineTotal = Number(item.fee) * qty;
      grandTotal += lineTotal;
      totalCount += qty;

      const row = document.createElement('div');
      row.className = 'est-row';

      const left = document.createElement('div');
      left.style.flex = '1';
      const nm = document.createElement('div');
      nm.style.fontWeight = '500';
      nm.textContent = item[lang] || item.en;
      const meta = document.createElement('div');
      meta.className = 'mono mini muted';
      meta.textContent = `${item.code} · ₹${Number(item.fee).toLocaleString('en-IN')}`;
      left.append(nm, meta);

      const right = document.createElement('div');
      right.className = 'est-qty';
      const btnMinus = document.createElement('button');
      btnMinus.type = 'button';
      btnMinus.textContent = '−';
      btnMinus.setAttribute('aria-label', 'Decrease quantity');
      btnMinus.addEventListener('click', () => {
        if (qty <= 1) cart.delete(code);
        else cart.set(code, qty - 1);
        renderRates();
        renderEstimator();
      });

      const qSpan = document.createElement('span');
      qSpan.className = 'mono mini';
      qSpan.textContent = String(qty);

      const btnPlus = document.createElement('button');
      btnPlus.type = 'button';
      btnPlus.textContent = '+';
      btnPlus.setAttribute('aria-label', 'Increase quantity');
      btnPlus.addEventListener('click', () => {
        cart.set(code, Math.min(30, qty + 1));
        renderEstimator();
      });

      const price = document.createElement('span');
      price.className = 'mono';
      price.style.fontWeight = '600';
      price.style.minWidth = '64px';
      price.style.textAlign = 'right';
      price.textContent = `₹${lineTotal.toLocaleString('en-IN')}`;

      right.append(btnMinus, qSpan, btnPlus, price);
      row.append(left, right);
      list.appendChild(row);
    });

    if (!cart.size) {
      const p = document.createElement('p');
      p.className = 'muted mini';
      p.style.margin = '8px 0';
      p.textContent = I18N[lang].est_empty;
      list.appendChild(p);
    }

    if (totalEl) {
      totalEl.textContent = `₹${grandTotal.toLocaleString('en-IN')}`;
      totalEl.classList.remove('est-pulse');
      void totalEl.offsetWidth;
      totalEl.classList.add('est-pulse');
    }
    if (countEl) countEl.textContent = `${totalCount} item${totalCount === 1 ? '' : 's'}`;
    if (printBtn) printBtn.disabled = cart.size === 0;
  }

  function populateEstimatePrintSheet() {
    const tbody = document.getElementById('estPrintTbody');
    const totEl = document.getElementById('estPrintTotal');
    const dateEl = document.getElementById('estPrintDate');
    if (!tbody) return;
    tbody.innerHTML = '';
    let grand = 0;
    cart.forEach((qty, code) => {
      const item = rates.find(r => r.code === code);
      if (!item) return;
      const sub = Number(item.fee) * qty;
      grand += sub;
      const tr = document.createElement('tr');
      [
        item.code,
        item[lang] || item.en,
        String(qty),
        `₹${Number(item.fee).toLocaleString('en-IN')}`,
        `₹${sub.toLocaleString('en-IN')}`,
      ].forEach((val, idx) => {
        const td = document.createElement('td');
        if (idx === 0 || idx >= 3) td.className = 'mono';
        td.textContent = val;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    if (totEl) totEl.textContent = `₹${grand.toLocaleString('en-IN')}`;
    if (dateEl) dateEl.textContent = `${state.city} · ${state.reg} · Generated ${new Date().toLocaleString()}`;
  }

  /* ── Live Reception Admin Editor Drawer ────────────────────────────────── */
  function renderAdminRates() {
    const list = document.getElementById('adminRateList');
    if (!list) return;
    list.innerHTML = '';
    rates.forEach(r => {
      const row = document.createElement('div');
      row.className = 'admin-rate-row';

      const code = document.createElement('span');
      code.className = 'mono muted';
      code.textContent = r.code;

      const label = document.createElement('span');
      label.textContent = r.en;
      label.style.whiteSpace = 'nowrap';
      label.style.overflow = 'hidden';
      label.style.textOverflow = 'ellipsis';

      const inp = document.createElement('input');
      inp.type = 'number';
      inp.min = '0';
      inp.max = '999999';
      inp.value = String(r.fee);
      inp.setAttribute('aria-label', `Fee for ${r.en}`);
      inp.addEventListener('input', () => {
        const val = Math.max(0, Number(inp.value) || 0);
        r.fee = val;
        const badge = document.getElementById('ratesSyncBadge');
        if (badge) badge.textContent = `LIVE SYNCED · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        renderRates();
        renderEstimator();
      });

      row.append(code, label, inp);
      list.appendChild(row);
    });
  }

  const adminDrawer = document.getElementById('adminDrawer');
  const btnToggleAdmin = document.getElementById('btnToggleAdmin');
  const btnCloseAdmin = document.getElementById('btnCloseAdmin');

  function setAdminOpen(open) {
    if (!adminDrawer) return;
    adminDrawer.hidden = !open;
    if (btnToggleAdmin) btnToggleAdmin.setAttribute('aria-expanded', String(open));
    if (open) renderAdminRates();
  }

  if (btnToggleAdmin) btnToggleAdmin.addEventListener('click', () => setAdminOpen(adminDrawer.hidden));
  if (btnCloseAdmin) btnCloseAdmin.addEventListener('click', () => setAdminOpen(false));

  const adminHospName = document.getElementById('adminHospName');
  const adminHospCity = document.getElementById('adminHospCity');
  const adminHospReg = document.getElementById('adminHospReg');
  [adminHospName, adminHospCity, adminHospReg].forEach(el => {
    if (!el) return;
    el.addEventListener('input', () => {
      state.name = (adminHospName.value || '').trim() || 'Hospital Demo';
      state.city = (adminHospCity.value || '').trim() || 'Pune';
      state.reg = (adminHospReg.value || '').trim() || 'MH REG. DEMO';
      applyFacilityMeta();
      renderQRStandees();
    });
  });

  const adminAddForm = document.getElementById('adminAddServiceForm');
  if (adminAddForm) {
    adminAddForm.addEventListener('submit', e => {
      e.preventDefault();
      const code = (document.getElementById('newSvcCode').value || '').trim().toUpperCase();
      const cat = document.getElementById('newSvcCat').value;
      const name = (document.getElementById('newSvcName').value || '').trim();
      const fee = Math.max(0, Number(document.getElementById('newSvcFee').value) || 0);
      if (!code || !name) return;
      rates.unshift({
        code, cat, fee,
        en: name, mr: name, hi: name,
        note_en: 'Added live via Admin Panel',
        note_mr: 'अॅडमिन पॅनेलद्वारे थेट जोडलेले',
        note_hi: 'एडमिन पैनल से लाइव जोड़ा गया',
      });
      adminAddForm.reset();
      renderAdminRates();
      renderRates();
      renderEstimator();
    });
  }

  const btnResetDemo = document.getElementById('btnResetDemo');
  if (btnResetDemo) {
    btnResetDemo.addEventListener('click', () => {
      rates = DEFAULT_RATES.map(r => ({ ...r }));
      state.name = 'Sahyadri Care Multi-Specialty Hospital';
      state.city = 'Kothrud, Pune';
      state.reg = 'MH REG. DEMO-2026-PNQ';
      cart.clear();
      cart.set('OPD-01', 1);
      cart.set('LAB-01', 1);
      applyFacilityMeta();
      renderQRStandees();
      renderAdminRates();
      renderRates();
      renderEstimator();
    });
  }

  /* ── Doctor Verification Grid + Interactive QR Modal ───────────────────── */
  const docModal = document.getElementById('doctorVerifyModal');
  let activeDoctorReg = '';

  function openDoctorModal(d) {
    if (!docModal) return;
    activeDoctorReg = d.reg;
    document.getElementById('docModalName').textContent = d[`name_${lang}`] || d.name_en;
    document.getElementById('docModalDept').textContent = d[`dept_${lang}`] || d.dept_en;
    document.getElementById('docModalQual').textContent = d.qual;
    document.getElementById('docModalReg').textContent = d.reg;
    document.getElementById('docModalNmcLink').href = d.verifyUrl;
    const qrSlot = document.getElementById('docModalQr');
    qrSlot.innerHTML = `${window.MiniQR.toSVG(d.verifyUrl, `Verify ${d.name_en}`)}<small>SCAN TO VERIFY ON NMC</small>`;
    const svg = qrSlot.querySelector('svg');
    if (svg) { svg.style.width = '148px'; svg.style.height = '148px'; }
    if (typeof docModal.showModal === 'function') docModal.showModal();
  }

  const docModalClose = document.getElementById('docModalClose');
  if (docModalClose && docModal) docModalClose.addEventListener('click', () => docModal.close());
  if (docModal) {
    docModal.addEventListener('click', e => {
      if (e.target === docModal) docModal.close();
    });
  }
  const docCopyBtn = document.getElementById('docModalCopyReg');
  if (docCopyBtn) {
    docCopyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(activeDoctorReg); } catch {}
      docCopyBtn.textContent = 'Copied!';
      setTimeout(() => { docCopyBtn.textContent = 'Copy Reg. ID'; }, 1500);
    });
  }

  function renderDoctors() {
    const grid = document.getElementById('doctorsGrid');
    grid.innerHTML = '';
    DOCTORS.forEach(d => {
      const card = document.createElement('article');
      card.className = 'cell doctor-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Inspect verification QR for ${d.name_en}`);
      card.addEventListener('click', () => openDoctorModal(d));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDoctorModal(d); }
      });

      const info = document.createElement('div');
      info.innerHTML = `
        <span class="cell-idx">VERIFIED REGISTRATION</span>
        <h3 style="margin:6px 0 4px"></h3>
        <div class="muted small"></div>
        <div class="faint mini" style="margin-top:6px"></div>
        <div class="mono mini" style="margin-top:6px;color:var(--accentColor)"></div>
        <div class="mini" style="margin-top:8px;color:var(--accentColor);font-weight:600"></div>
      `;
      info.querySelector('h3').textContent = d[`name_${lang}`] || d.name_en;
      const divs = info.querySelectorAll('div');
      divs[0].textContent = d[`dept_${lang}`] || d.dept_en;
      divs[1].textContent = d.qual;
      divs[2].textContent = d.reg;
      divs[3].textContent = I18N[lang].doc_verify_cta;

      const qr = document.createElement('div');
      qr.className = 'qr-box';
      qr.innerHTML = `${window.MiniQR.toSVG(d.verifyUrl, `Verify ${d.name_en}`)}<small>NMC / MMC</small>`;

      card.append(info, qr);
      grid.appendChild(card);
    });
  }

  function renderCharter() {
    const grid = document.getElementById('charterGrid');
    grid.innerHTML = '';
    CHARTER.forEach(item => {
      const box = document.createElement('article');
      box.className = 'cell';
      const h = document.createElement('h3');
      h.style.fontSize = '15px';
      h.textContent = item[`t_${lang}`] || item.t_en;
      const p = document.createElement('p');
      p.textContent = item[`p_${lang}`] || item.p_en;
      box.append(h, p);
      grid.appendChild(box);
    });
  }

  function applyLang(next) {
    lang = I18N[next] ? next : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
    const srch = document.getElementById('rateSearch');
    if (srch) srch.placeholder = dict.search_ph;
    renderRates();
    renderEstimator();
    renderDoctors();
    renderCharter();
    renderQRStandees();
  }

  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });
  document.getElementById('rateSearch').addEventListener('input', renderRates);
  document.getElementById('rateCategory').addEventListener('change', renderRates);
  document.getElementById('btnPrintRates').addEventListener('click', () => {
    document.body.classList.remove('printing-estimate');
    window.print();
  });

  const btnClearEst = document.getElementById('btnClearEstimate');
  if (btnClearEst) {
    btnClearEst.addEventListener('click', () => {
      cart.clear();
      renderRates();
      renderEstimator();
    });
  }
  const btnPrintEst = document.getElementById('btnPrintEstimate');
  if (btnPrintEst) {
    btnPrintEst.addEventListener('click', () => {
      populateEstimatePrintSheet();
      document.body.classList.add('printing-estimate');
      window.print();
      setTimeout(() => document.body.classList.remove('printing-estimate'), 400);
    });
  }
  window.addEventListener('afterprint', () => document.body.classList.remove('printing-estimate'));

  /* ── DPDP Act 2023 Appointment Confirmation + Copyable Consent Receipt ─── */
  let lastReceipt = '';
  document.getElementById('demoBookingForm').addEventListener('submit', e => {
    e.preventDefault();
    const pname = document.getElementById('pName').value.trim();
    const dept = document.getElementById('pDept').value;
    const token = `APT-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const receiptId = `DPDP-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
    const ts = new Date().toLocaleString();
    lastReceipt = `Token: ${token} | Patient: ${pname} | Dept: ${dept} | Hospital: ${state.name} | DPDP Consent ID: ${receiptId} | Timestamp: ${ts} (Demo mode — no personal data uploaded)`;
    document.getElementById('bookingReceiptText').textContent = lastReceipt;
    document.getElementById('bookingConfirmation').hidden = false;
  });

  const btnCopyReceipt = document.getElementById('btnCopyReceipt');
  if (btnCopyReceipt) {
    btnCopyReceipt.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(lastReceipt); } catch {}
      btnCopyReceipt.textContent = 'Receipt Copied!';
      setTimeout(() => { btnCopyReceipt.textContent = 'Copy Consent Receipt'; }, 1600);
    });
  }

  applyFacilityMeta();
  applyLang(lang);
})();
