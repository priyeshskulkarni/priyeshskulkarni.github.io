/* Interactive In-Browser Engineering Demos (Zero backend required, runs 100% client-side):
 * 1. shipcheck Live Static Security & AI-Code Auditor
 * 2. AI Inbound Voice Receptionist (Twilio ConversationRelay + Barge-In Simulator)
 * 3. Physics-Informed Drilling ROP & Mud-Window Interactive Curve Explorer
 */
'use strict';

(() => {
  const modals = {
    shipcheck: document.getElementById('demoShipcheckModal'),
    voice: document.getElementById('demoVoiceModal'),
    petroleum: document.getElementById('demoPetroModal'),
  };

  document.querySelectorAll('[data-open-demo]').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = modals[btn.dataset.openDemo];
      if (!m) return;
      m.showModal();
      if (btn.dataset.openDemo === 'shipcheck') runShipcheckScan();
      if (btn.dataset.openDemo === 'voice' && !document.getElementById('voiceTranscript').children.length) resetVoiceDemo();
      if (btn.dataset.openDemo === 'petroleum') drawROPChart();
    });
  });

  // =========================================================================
  // DEMO 1: shipcheck Live Static Security & AI-Code Auditor
  // =========================================================================
  const SC_PRESETS = {
    vulnerable: `import openai, json\n\nAPI_KEY = "sk_test_example_not_real_0123456789abcdef"\n\ndef answer_patient(user_text: str):\n    prompt = f"You are a hospital bot. Answer: {user_text}"\n    resp = client.chat.completions.create(\n        model="gpt-4o-mini",\n        messages=[{"role": "system", "content": prompt}]\n    )\n    return json.loads(resp.choices[0].message.content)\n`,
    shell: `import subprocess\n\ndef export_report(clinic_name: str):\n    cmd = f"wkhtmltopdf /tmp/{clinic_name}.html out.pdf"\n    subprocess.run(cmd, shell=True)\n    return eval(clinic_name)\n`,
    clean: `import os, json\nfrom pydantic import BaseModel\n\nclass Reply(BaseModel):\n    summary: str\n\nSYSTEM_PROMPT = "Provide grounded FAQ answers only."\n\ndef answer_patient(client, user_text: str) -> Reply:\n    resp = client.chat.completions.create(\n        model="gpt-4o-mini",\n        timeout=8.0,\n        max_tokens=220,\n        messages=[\n            {"role": "system", "content": SYSTEM_PROMPT},\n            {"role": "user", "content": user_text},\n        ],\n    )\n    try:\n        return Reply.model_validate_json(resp.choices[0].message.content)\n    except Exception:\n        return Reply(summary="Please contact reception directly.")\n`,
  };

  const SC_RULES = [
    {
      id: 'SEC-KEY', sev: 'crit', pts: 35,
      re: /(sk[_-][a-zA-Z0-9_-]{12,}|AIza[0-9A-Za-z_-]{20,}|ghp_[A-Za-z0-9]{16,})/,
      title: 'Hardcoded API key or secret committed in source',
      fix: 'Load from environment variables / secret manager and rotate immediately.',
    },
    {
      id: 'CODE-SHELL-TRUE', sev: 'crit', pts: 30,
      re: /subprocess\.[a-zA-Z_]+\([^)]*shell\s*=\s*True/,
      title: 'Command injection risk via subprocess(..., shell=True)',
      fix: 'Pass an explicit argument list with shell=False and validate inputs.',
    },
    {
      id: 'CODE-EVAL', sev: 'crit', pts: 30,
      re: /\b(eval|exec)\s*\(/,
      title: 'Arbitrary code execution via eval() / exec()',
      fix: 'Replace with explicit parsing (JSON, ast.literal_eval, or dispatch map).',
    },
    {
      id: 'AI-PROMPT-INJECTION', sev: 'high', pts: 20,
      re: /(prompt|system|instruction)\s*=\s*f["'][^"']*\{/,
      title: 'Untrusted input interpolated directly into system prompt',
      fix: 'Keep system instructions static; pass caller input strictly in a user role message.',
    },
    {
      id: 'AI-NO-TIMEOUT', sev: 'high', pts: 15,
      re: /(completions|responses)\.create\((?![^)]*timeout\s*=)/s,
      title: 'LLM API call missing explicit timeout / max_tokens cap',
      fix: 'Pass timeout=8.0 and max_tokens=220 on every provider call with fallback.',
    },
    {
      id: 'AI-UNVALIDATED-JSON', sev: 'high', pts: 12,
      re: /json\.loads\((?!.*try:)/s,
      title: 'Unguarded json.loads() on LLM output without try/except + schema',
      fix: 'Wrap parsing in try/except and validate with Pydantic or Zod.',
    },
  ];

  const scInput = document.getElementById('scCodeInput');
  const scScoreOut = document.getElementById('scScoreOut');
  const scScoreBar = document.getElementById('scScoreBar');
  const scList = document.getElementById('scFindingsList');

  if (scInput) scInput.value = SC_PRESETS.vulnerable;

  function runShipcheckScan() {
    if (!scInput || !scList) return;
    const code = scInput.value || '';
    const findings = [];
    let penalty = 0;

    SC_RULES.forEach(rule => {
      if (rule.id === 'AI-UNVALIDATED-JSON') {
        if (/json\.loads\s*\(/.test(code) && !/try\s*:/.test(code)) {
          findings.push({ ...rule, line: findLine(code, /json\.loads\s*\(/) });
          penalty += rule.pts;
        }
        return;
      }
      const m = rule.re.exec(code);
      if (m) {
        const line = code.slice(0, m.index).split('\n').length;
        findings.push({ ...rule, line });
        penalty += rule.pts;
      }
    });

    const score = Math.max(0, 100 - penalty);
    scScoreOut.textContent = `${score} / 100`;
    scScoreOut.style.color = score >= 85 ? '#34d399' : score >= 50 ? '#f59e0b' : '#f43f5e';
    scScoreBar.style.width = `${score}%`;

    scList.innerHTML = '';
    if (!findings.length) {
      scList.innerHTML = `<div class="finding-row sev-ok"><strong>PASS · 0 Security or AI-Reliability Findings</strong><span class="muted">Explicit timeout, static system prompt, and validated output detected.</span></div>`;
      return;
    }
    findings.forEach(f => {
      const div = document.createElement('div');
      div.className = `finding-row ${f.sev === 'crit' ? 'sev-crit' : 'sev-high'}`;
      div.innerHTML = `<strong>[${f.sev === 'crit' ? 'CRITICAL' : 'HIGH'}] ${f.id} · Line ${f.line}</strong><div>${f.title}</div><div class="muted mini" style="margin-top:3px">Fix: ${f.fix}</div>`;
      scList.appendChild(div);
    });
  }

  function findLine(txt, re) {
    const m = re.exec(txt);
    return m ? txt.slice(0, m.index).split('\n').length : 1;
  }

  document.querySelectorAll('[data-sc-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (scInput) scInput.value = SC_PRESETS[btn.dataset.scPreset] || '';
      runShipcheckScan();
    });
  });
  document.getElementById('btnRunShipcheckDemo')?.addEventListener('click', runShipcheckScan);

  // =========================================================================
  // DEMO 2: AI Inbound Voice Receptionist (Twilio ConversationRelay Simulator)
  // =========================================================================
  const transcriptEl = document.getElementById('voiceTranscript');
  const waveEl = document.getElementById('voiceWaveBars');
  const latencyEl = document.getElementById('voiceLatencyMeta');
  const leadsBox = document.getElementById('voiceLeadsBox');
  let voiceBusy = false;

  function speakBrowser(text) {
    const audioOn = document.getElementById('voiceAudioToggle')?.checked;
    if (!audioOn || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.05;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function addCallMsg(role, text) {
    if (!transcriptEl) return null;
    const div = document.createElement('div');
    div.className = `call-msg ${role}`;
    div.textContent = text;
    transcriptEl.appendChild(div);
    transcriptEl.scrollTop = transcriptEl.scrollHeight;
    return div;
  }

  function resetVoiceDemo() {
    if (!transcriptEl) return;
    try { window.speechSynthesis?.cancel(); } catch (_) {}
    transcriptEl.innerHTML = '';
    leadsBox.textContent = 'No bookings yet — click Step 3 above.';
    const greet = 'Namaskar! Thank you for calling Sahyadri Care Clinic, Pune. I can share our official consultation rates or book an OPD appointment. How can I help you?';
    addCallMsg('agent', greet);
    speakBrowser(greet);
  }

  function runVoiceStep(step) {
    if (voiceBusy) return;
    voiceBusy = true;
    waveEl?.classList.add('speaking');

    if (step === 'pricing') {
      addCallMsg('caller', 'Hi, how much does a General Physician OPD consultation cost?');
      setTimeout(() => {
        addCallMsg('tool', 'tool_call: lookup_faq(query="OPD consultation fee") -> grounded: true · 14 ms');
      }, 240);
      setTimeout(() => {
        const reply = 'Our standard General Physician OPD consultation is ₹500 (valid 7 days for follow-up), and Specialist consultation is ₹800 — matching our reception rate card. Would you like to check open slots?';
        addCallMsg('agent', reply);
        latencyEl.textContent = 'First token: 285 ms · Tool: 14 ms · Grounded FAQ';
        speakBrowser(reply);
        waveEl?.classList.remove('speaking');
        voiceBusy = false;
      }, 650);
    } else if (step === 'barge') {
      const partial = addCallMsg('agent', 'Sure! Let me also explain our pathology lab hours, diagnostic X-ray timing, and— [INTERRUPTED]');
      setTimeout(() => {
        partial?.classList.add('interrupted');
        addCallMsg('caller', 'Wait — do you have anything open tomorrow morning?');
        addCallMsg('tool', 'twilio_event: interrupt -> stream cancelled · check_availability(date="tomorrow") -> 3 slots · 19 ms');
      }, 320);
      setTimeout(() => {
        const reply = 'Got it — skipping ahead! Tomorrow morning we have 10:00 AM, 11:30 AM, and 1:00 PM open with Dr. Deshmukh. Which slot works best?';
        addCallMsg('agent', reply);
        latencyEl.textContent = 'Barge-in cancel: 42 ms · First token: 298 ms';
        speakBrowser(reply);
        waveEl?.classList.remove('speaking');
        voiceBusy = false;
      }, 780);
    } else if (step === 'book') {
      addCallMsg('caller', 'Please book tomorrow 10:00 AM for Rajesh Patil.');
      setTimeout(() => {
        addCallMsg('tool', 'tool_call: book_appointment(name="Rajesh Patil", slot="Tomorrow 10:00 AM") -> BEGIN IMMEDIATE · OK · 21 ms');
      }, 260);
      setTimeout(() => {
        const ref = `APT-${Math.floor(1000 + Math.random() * 8999)}`;
        const reply = `Confirmed! Your appointment ID is ${ref} for Rajesh Patil tomorrow at 10:00 AM. You will receive an itemised fee confirmation on WhatsApp.`;
        addCallMsg('agent', reply);
        leadsBox.textContent = `CONFIRMED · ${ref} · Rajesh Patil · Tomorrow 10:00 AM · SQLite Locked`;
        leadsBox.style.color = '#34d399';
        latencyEl.textContent = 'First token: 274 ms · Atomic SQLite Commit: 21 ms';
        speakBrowser(reply);
        waveEl?.classList.remove('speaking');
        voiceBusy = false;
      }, 720);
    } else {
      waveEl?.classList.remove('speaking');
      voiceBusy = false;
    }
  }

  document.querySelectorAll('[data-voice-step]').forEach(btn => {
    btn.addEventListener('click', () => runVoiceStep(btn.dataset.voiceStep));
  });
  document.getElementById('btnResetVoice')?.addEventListener('click', resetVoiceDemo);

  // =========================================================================
  // DEMO 3: Physics-Informed Drilling ROP & Mud-Window Simulator
  // =========================================================================
  const slWob = document.getElementById('slWob');
  const slRpm = document.getElementById('slRpm');
  const slMud = document.getElementById('slMud');
  const ropCanvas = document.getElementById('ropCanvas');

  function calcROP(wob, rpm, mud) {
    // Simplified Bourgoyne-Young inspired response surface (illustrative only)
    const fWob = Math.pow(Math.max(0.1, (wob - 4) / 24), 0.85);
    const fRpm = Math.pow(rpm / 100, 0.72);
    const fMud = Math.exp(-0.22 * (mud - 10.2));
    return Math.max(4, 34 * fWob * fRpm * fMud);
  }

  function drawROPChart() {
    if (!ropCanvas || !slWob || !slRpm || !slMud) return;
    const wob = Number(slWob.value);
    const rpm = Number(slRpm.value);
    const mud = Number(slMud.value);

    document.getElementById('wobVal').textContent = `${wob} klbf`;
    document.getElementById('rpmVal').textContent = `${rpm} rpm`;
    document.getElementById('mudVal').textContent = `${mud.toFixed(1)} ppg`;

    const curRop = calcROP(wob, rpm, mud);
    const poreGrad = 10.6;
    const fracGrad = 13.6;
    const depthFt = 9500;
    const marginPsi = Math.round((mud - poreGrad) * 0.052 * depthFt);
    const status = mud < poreGrad ? 'Underbalanced (Kick Risk)' : mud > fracGrad ? 'Fracture Risk' : 'Safe Window';

    document.getElementById('ropOutVal').textContent = `${curRop.toFixed(1)} ft/hr`;
    const mEl = document.getElementById('marginOutVal');
    mEl.textContent = `${marginPsi >= 0 ? '+' : ''}${marginPsi} psi · ${status}`;
    mEl.style.color = status === 'Safe Window' ? '#34d399' : '#f43f5e';

    const ctx = ropCanvas.getContext('2d');
    const w = ropCanvas.width, h = ropCanvas.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.lineWidth = 1;
    for (let y = 30; y < h - 24; y += 40) {
      ctx.beginPath(); ctx.moveTo(42, y); ctx.lineTo(w - 18, y); ctx.stroke();
    }
    ctx.fillStyle = '#8aa0b8';
    ctx.font = '11px monospace';
    ctx.fillText('ROP (ft/hr) vs. WOB (10–55 klbf)', 44, 18);

    // Plot curve across WOB 10..55 at current RPM & Mud Weight
    ctx.beginPath();
    for (let xWob = 10; xWob <= 55; xWob += 1) {
      const rVal = calcROP(xWob, rpm, mud);
      const px = 42 + ((xWob - 10) / 45) * (w - 64);
      const py = (h - 28) - Math.min(1, rVal / 110) * (h - 58);
      if (xWob === 10) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.8;
    ctx.stroke();

    // Active operating point marker
    const curX = 42 + ((wob - 10) / 45) * (w - 64);
    const curY = (h - 28) - Math.min(1, curRop / 110) * (h - 58);
    ctx.beginPath();
    ctx.arc(curX, curY, 6, 0, Math.PI * 2);
    ctx.fillStyle = status === 'Safe Window' ? '#34d399' : '#f43f5e';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#e6f0f8';
    ctx.fillText(`${curRop.toFixed(1)} ft/hr`, Math.min(w - 92, curX + 10), Math.max(36, curY - 8));
  }

  [slWob, slRpm, slMud].forEach(el => el?.addEventListener('input', drawROPChart));
})();
