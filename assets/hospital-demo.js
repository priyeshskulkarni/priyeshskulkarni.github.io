'use strict';

(() => {
  const I18N = {
    en: {
      btn_print: 'Print Rate Card',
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
      rates_footer: 'Policy: No patient is charged above the displayed rate without prior written consent for non-emergency optional services. Itemised bills are provided for every visit.',
      doc_eyebrow: 'Maharashtra Health Directive · Verification',
      doc_title: 'Medical Team & Registration QR Codes',
      doc_sub: 'Scan any QR code to verify qualifications and MMC/NMC registration details.',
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
      rates_footer: 'धोरण: तातडीच्या नसलेल्या अतिरिक्त सेवेसाठी लेखी संमतीशिवाय प्रदर्शित दरापेक्षा जास्त शुल्क आकारले जात नाही. प्रत्येक रुग्णास तपशीलवार (Itemised) बिल दिले जाते.',
      doc_eyebrow: 'महाराष्ट्र आरोग्य निर्देश · पडताळणी',
      doc_title: 'वैद्यकीय तज्ज्ञ आणि नोंदणी QR कोड',
      doc_sub: 'डॉक्टरांचा MMC/NMC नोंदणी क्रमांक आणि पात्रता तपासण्यासाठी QR कोड स्कॅन करा.',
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
      rates_footer: 'नीति: गैर-आपातकालीन अतिरिक्त सेवाओं के लिए लिखित सहमति के बिना प्रदर्शित दर से अधिक शुल्क नहीं लिया जाता। हर विजिट पर विस्तृत (Itemised) बिल दिया जाता है।',
      doc_eyebrow: 'महाराष्ट्र स्वास्थ्य निर्देश · सत्यापन',
      doc_title: 'चिकित्सा टीम और पंजीकरण QR कोड',
      doc_sub: 'डॉक्टर का MMC/NMC पंजीकरण नंबर और डिग्री सत्यापित करने के लिए QR कोड स्कैन करें।',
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

  const RATES = [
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

  // Safe URL personalization (?name=...&city=...) — uses textContent ONLY
  const params = new URLSearchParams(window.location.search);
  const customName = (params.get('name') || '').trim().slice(0, 80);
  const customCity = (params.get('city') || '').trim().slice(0, 60);
  if (customName) {
    document.getElementById('navHospName').textContent = customName;
    document.getElementById('heroHospName').textContent = customName;
    document.getElementById('printHospName').textContent = customName;
    document.title = `${customName} — Trilingual Hospital Compliance Demo`;
  }
  if (customCity) {
    document.getElementById('navHospCity').textContent = `${customCity.toUpperCase()} · MH COMPLIANT PREVIEW`;
  }

  let lang = 'en';

  function renderQRStandees() {
    const liveUrl = window.location.href.split('#')[0] + '#rates';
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
    const filtered = RATES.filter(r => {
      if (cat !== 'all' && r.cat !== cat) return false;
      if (!q) return true;
      return `${r.code} ${r.en} ${r.mr} ${r.hi}`.toLowerCase().includes(q);
    });
    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="muted">No matching service found.</td></tr>';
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
      if (lang !== 'en') {
        const sm = document.createElement('small');
        sm.textContent = r.en;
        tdName.appendChild(sm);
      }
      const tdCat = document.createElement('td');
      tdCat.textContent = catNames[r.cat] || r.cat;
      const tdFee = document.createElement('td');
      tdFee.className = 'mono';
      tdFee.style.fontWeight = '700';
      tdFee.textContent = `₹${r.fee.toLocaleString('en-IN')}`;
      const tdNote = document.createElement('td');
      tdNote.className = 'muted small';
      tdNote.textContent = r[`note_${lang}`] || r.note_en;
      tr.append(tdCode, tdName, tdCat, tdFee, tdNote);
      tbody.appendChild(tr);
    });
  }

  function renderDoctors() {
    const grid = document.getElementById('doctorsGrid');
    grid.innerHTML = '';
    DOCTORS.forEach(d => {
      const card = document.createElement('article');
      card.className = 'cell doctor-card';
      const info = document.createElement('div');
      info.innerHTML = `
        <span class="cell-idx">VERIFIED REGISTRATION</span>
        <h3 style="margin:6px 0 4px"></h3>
        <div class="muted small"></div>
        <div class="faint mini" style="margin-top:6px"></div>
        <div class="mono mini" style="margin-top:6px;color:var(--accent)"></div>
      `;
      info.querySelector('h3').textContent = d[`name_${lang}`] || d.name_en;
      info.querySelectorAll('div')[0].textContent = d[`dept_${lang}`] || d.dept_en;
      info.querySelectorAll('div')[1].textContent = d.qual;
      info.querySelectorAll('div')[2].textContent = d.reg;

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
    renderDoctors();
    renderCharter();
  }

  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });
  document.getElementById('rateSearch').addEventListener('input', renderRates);
  document.getElementById('rateCategory').addEventListener('change', renderRates);
  document.getElementById('btnPrintRates').addEventListener('click', () => window.print());

  document.getElementById('demoBookingForm').addEventListener('submit', e => {
    e.preventDefault();
    const pname = document.getElementById('pName').value.trim();
    const dept = document.getElementById('pDept').value;
    const out = document.getElementById('bookingConfirmation');
    out.textContent = `Demo appointment recorded for ${pname} (${dept}) with DPDP Act, 2023 consent timestamp: ${new Date().toLocaleString()}. (Preview mode — no personal data was uploaded.)`;
    out.hidden = false;
  });

  renderQRStandees();
  applyLang('en');
})();
