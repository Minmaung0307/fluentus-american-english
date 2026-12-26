/* =========================================================
   FluentUS — Interactive Learning Application
   Clean Progressive Disclosure • Audio Speed • Dark Mode
   ========================================================= */

(() => {
  'use strict';

  const D = window.FLUENTUS_DATA;
  const STORAGE_KEY = 'fluentus_state_v2';

  const ICONS = {
    play: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>`,
    bolt: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    flame: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>`,
    film: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line></svg>`,
    briefcase: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`,
    mic: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>`,
    check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`
  };

  /* -------------------- STATE -------------------- */
  const defaultState = {
    theme: 'light',
    lang: 'mm', // 'mm' (bilingual Burmese+EN) | 'en'
    level: 'A1',
    xp: 0,
    streak: 1,
    lastVisit: new Date().toDateString(),
    mastered: {},
    doneScenes: {},
    doneSims: {},
    flashIdx: 0,
    star: { s: '', t: '', a: '', r: '' }
  };

  let state = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!saved) return { ...defaultState };
      const merged = { ...defaultState, ...saved };
      const today = new Date().toDateString();
      if (merged.lastVisit !== today) {
        const yest = new Date(Date.now() - 86400000).toDateString();
        merged.streak = merged.lastVisit === yest ? (merged.streak || 1) + 1 : 1;
        merged.lastVisit = today;
      }
      return merged;
    } catch {
      return { ...defaultState };
    }
  })();

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    syncChrome();
  }

  // Session UI State
  let tab = 'home';
  let expandedCards = {}; // progressive disclosure map
  let scFilter = { cat: 'all', level: 'all', q: '' };
  let slFilter = { kind: 'all', level: 'all', q: '' };
  let activeSceneId = D.SCENES[0].id;
  let subMode = 'native'; // 'hidden' | 'native' | 'full'
  let chipOpen = null;
  let workSub = 'sim'; // 'sim' | 'star' | 'upgrade'
  let activeSimId = D.INTERVIEW_SCENARIOS[0].id;
  let simPick = {};
  let practiceMode = 'quiz'; // 'quiz' | 'flash' | 'mic'
  let quizCat = 'All';
  let quiz = { items: [], idx: 0, score: 0, answered: null };
  let flashFlipped = false;
  let shadowIdx = 0;
  let isRecording = false;
  let recognition = null;
  let diagOpen = false;
  let diag = { idx: 0, score: 0, answered: null, done: false };
  let spotlightIdx = Math.floor(Date.now() / 86400000) % D.SHORTCUTS.length;

  /* -------------------- HELPERS -------------------- */
  const esc = s => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const isMM = () => state.lang === 'mm';

  let toastT = null;
  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function addXP(pts, note) {
    state.xp += pts;
    saveState();
    if (note) toast(`+${pts} XP · ${note}`);
  }

  function getUSVoice(pitch = 1) {
    if (!('speechSynthesis' in window)) return null;
    const vs = window.speechSynthesis.getVoices() || [];
    const us = vs.filter(v => v.lang && v.lang.toLowerCase().startsWith('en-us'));
    const pool = us.length ? us : vs.filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (!pool.length) return null;
    return pitch > 1.05 && pool.length > 1 ? pool[1] : pool[0];
  }

  function speak(text, rate = 0.96, pitch = 1.0) {
    if (!('speechSynthesis' in window)) {
      toast('Audio requires a modern browser with Web Speech API.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const clean = String(text).replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1');
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = 'en-US';
      u.rate = rate;
      u.pitch = pitch;
      const v = getUSVoice(pitch);
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    } catch {
      toast('Could not play audio here.');
    }
  }

  function speakScene(scene) {
    if (!('speechSynthesis' in window)) return toast('Audio unavailable.');
    window.speechSynthesis.cancel();
    scene.lines.forEach(line => {
      const clean = line.native.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1');
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = 'en-US';
      u.rate = 0.95;
      u.pitch = line.pitch || 1;
      const v = getUSVoice(line.pitch);
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    });
    toast(`Playing "${scene.title}"`);
  }

  function syncChrome() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.body.className = isMM() ? 'lang-mm' : 'lang-en';
    const xpEl = document.getElementById('hud-xp');
    const stEl = document.getElementById('hud-streak');
    if (xpEl) xpEl.textContent = state.xp;
    if (stEl) stEl.textContent = state.streak;
    const langBtn = document.getElementById('toggle-lang');
    if (langBtn) langBtn.textContent = isMM() ? 'MM+EN' : 'EN';
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) themeIcon.outerHTML = state.theme === 'dark'
      ? ICONS.sun.replace('<svg ', '<svg id="theme-icon" ')
      : ICONS.moon.replace('<svg ', '<svg id="theme-icon" ');
    const sub = document.getElementById('brand-sub');
    if (sub) sub.textContent = isMM() ? 'အမေရိကန် စကားပြော' : 'American English';
    const tip = document.getElementById('footer-tip');
    if (tip) tip.textContent = isMM()
      ? 'နေ့စဉ် ၁၀ မိနစ် နားထောင်ပြီး အသံထွက်လိုက်ရွတ်ပါ — စာအုပ်အင်္ဂလိပ်ကနေ တကယ့်အမေရိကန် အသံကို ပြောင်းလဲပေးပါလိမ့်မယ်။'
      : 'Practice 10 minutes a day out loud — turn textbook English into effortless American speech.';

    document.querySelectorAll('[data-tab]').forEach(el => {
      el.classList.toggle('active', el.dataset.tab === tab);
    });
  }

  /* -------------------- VIEW: HOME -------------------- */
  function viewHome() {
    const mastered = Object.keys(state.mastered).length;
    const total = D.SHORTCUTS.length + D.SLANG_PROVERBS.length;
    const spot = D.SHORTCUTS[spotlightIdx % D.SHORTCUTS.length];

    return `
      <div class="section-gap">
        <!-- HERO -->
        <section class="hero">
          <div class="hero-copy">
            <div>
              <span class="badge badge-teal">${isMM() ? 'Beginner မှ Pro အဆင့်ထိ' : 'Beginner A1 → Executive C2'}</span>
            </div>
            <h1 class="hero-title">
              ${isMM()
                ? 'တကယ့် <span class="accent">အမေရိကန်တွေ</span> ပြောသလို သဘာဝကျကျ ပြောတတ်အောင် သင်ယူပါ'
                : 'Speak <span class="accent">real American English</span> with confidence'}
            </h1>
            <p class="hero-desc mm-text">
              ${isMM()
                ? 'စာအုပ်ဆန်ဆန် စကားလုံးတွေအစား နေ့စဉ်သုံး အတိုကောက်များ၊ ဗန်းစကား၊ စကားပုံ၊ ရုပ်ရှင်နားလည်နည်းနဲ့ အလုပ်ခွင် အင်တာဗျူးတွေကို အသံထွက်လေ့ကျင့်ခန်းနဲ့ လွယ်ကူစွာ သင်ယူနိုင်ပါတယ်။'
                : 'Go beyond stiff textbooks with bite-sized lessons on spoken reductions, slang, proverbs, movie dialogue, and job interviews — all with instant audio.'}
            </p>
            <div class="hero-cta-row">
              <button type="button" class="btn btn-primary" data-goto="shortcuts">
                ${isMM() ? 'စတင်လေ့လာမယ် →' : 'Start Learning →'}
              </button>
              <button type="button" class="btn btn-secondary" data-action="open-diag">
                ${isMM() ? 'ကိုယ့်အဆင့် စစ်ဆေးမယ်' : '5-Min Level Check'}
              </button>
            </div>
            <div class="hero-stats">
              <span><strong>${total}</strong> ${isMM() ? 'အသုံးအနှုန်း' : 'phrases'}</span>
              <span><strong>${D.SCENES.length}</strong> ${isMM() ? 'ရုပ်ရှင်ဇာတ်ဝင်ခန်း' : 'movie scenes'}</span>
              <span><strong>${D.INTERVIEW_SCENARIOS.length}</strong> ${isMM() ? 'အင်တာဗျူး' : 'interviews'}</span>
              <span><strong>${mastered}</strong> ${isMM() ? 'ပြီးမြောက်' : 'mastered'}</span>
            </div>
          </div>

          <div class="hero-art-wrap">
            <img src="assets/hero.jpg" alt="Smiling learner practicing spoken American English with headphones" />
          </div>
        </section>

        ${diagOpen ? renderDiagBox() : ''}

        <!-- TODAY'S 1-MINUTE BITE + TOPIC TILES -->
        <section class="spotlight-grid">
          <div class="spotlight-card">
            <div class="spotlight-top">
              <span class="spotlight-tag">${isMM() ? 'ယနေ့ လေ့လာရန် ၁ ခု' : "Today's 1-Minute Bite"}</span>
              <button type="button" class="btn-ghost-light" data-action="next-spot" style="padding:6px 12px;font-size:0.75rem;">${isMM() ? 'နောက်တစ်ခု ↻' : 'Next ↻'}</button>
            </div>
            <div class="stack-sm">
              <div class="spotlight-phrase">"${esc(spot.short)}"</div>
              <div style="font-size:0.86rem;opacity:0.88;">${esc(spot.full)} · ${esc(spot.ipa)}${isMM() ? ` · (${esc(spot.mmPron)})` : ''}</div>
              <div class="spotlight-ex">"${esc(spot.example)}"</div>
              <div class="spotlight-mm mm-text">${esc(isMM() ? spot.meaningMm + ' — ' + spot.exMm : spot.meaningEn)}</div>
            </div>
            <div class="spotlight-actions">
              <button type="button" class="btn-white" data-speak="${esc(spot.example)}" data-rate="0.95">${ICONS.play} ${isMM() ? 'နားထောင်မယ်' : 'Listen'}</button>
              <button type="button" class="btn-ghost-light" data-speak="${esc(spot.example)}" data-rate="0.68">${isMM() ? 'နှေးနှေး (0.7x)' : 'Slow (0.7x)'}</button>
            </div>
          </div>

          <div class="topics-grid">
            <button type="button" class="topic-tile" data-goto="shortcuts">
              <span class="topic-icon teal">${ICONS.bolt}</span>
              <div>
                <h3>${isMM() ? 'အတိုကောက် / အသံပြောင်း' : 'Shortcuts'}</h3>
                <p>gonna, wanna, lemme, FYI · ${D.SHORTCUTS.length}</p>
              </div>
            </button>
            <button type="button" class="topic-tile" data-goto="slang">
              <span class="topic-icon amber">${ICONS.flame}</span>
              <div>
                <h3>${isMM() ? 'ဗန်းစကား & စကားပုံ' : 'Slang & Proverbs'}</h3>
                <p>no cap, wing it, idioms · ${D.SLANG_PROVERBS.length}</p>
              </div>
            </button>
            <button type="button" class="topic-tile" data-goto="movies">
              <span class="topic-icon coral">${ICONS.film}</span>
              <div>
                <h3>${isMM() ? 'ရုပ်ရှင် & TV' : 'Movies & TV'}</h3>
                <p>${isMM() ? 'စာတန်း ၃ ဆင့် နားလည်နည်း' : '3-stage subtitle decoder'}</p>
              </div>
            </button>
            <button type="button" class="topic-tile" data-goto="workplace">
              <span class="topic-icon green">${ICONS.briefcase}</span>
              <div>
                <h3>${isMM() ? 'အလုပ် & အင်တာဗျူး' : 'Work & Interviews'}</h3>
                <p>${isMM() ? 'Role-play & STAR နည်းလမ်း' : 'Role-plays & STAR builder'}</p>
              </div>
            </button>
          </div>
        </section>

        <!-- 4-STAGE JOURNEY PATH -->
        <section class="stack-md">
          <div class="sec-head">
            <div>
              <h2>${isMM() ? 'Beginner မှ Pro အဆင့် လမ်းပြမြေပုံ' : 'Your Fluency Roadmap'}</h2>
              <p class="mm-text">${isMM() ? 'ကိုယ်ရောက်နေတဲ့ အဆင့်ကို ရွေးပြီး တစ်ဆင့်ချင်း လေ့ကျင့်နိုင်ပါတယ်။' : 'Pick your current stage and progress smoothly to executive fluency.'}</p>
            </div>
          </div>
          <div class="journey-grid">
            ${D.LEVELS.map((lv, i) => {
              const active = state.level === lv.id;
              return `
                <button type="button" class="journey-card ${active ? 'active' : ''}" data-set-level="${lv.id}">
                  <div class="journey-step">
                    <span class="step-num">${i + 1}</span>
                    <span class="badge ${active ? 'badge-teal' : 'badge-neutral'}">${esc(lv.badge)}</span>
                  </div>
                  <h3>${esc(lv.titleEn)}</h3>
                  ${isMM() ? `<div class="journey-mm">${esc(lv.titleMm)}</div>` : ''}
                  <p class="mm-text">${esc(isMM() ? lv.goalMm : lv.goalEn)}</p>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <!-- BURMESE SPEAKER SOUND FIXES -->
        <section class="stack-md">
          <div class="sec-head">
            <div>
              <h2>${isMM() ? 'မြန်မာလူမျိုးတွေ အမြန်ပြင်သင့်တဲ့ အသံထွက် ၅ ခု' : '5 Fast Pronunciation Wins for Myanmar Learners'}</h2>
              <p class="mm-text">${isMM() ? 'ဒီ ၅ ချက်ကို နားလည်ထားရင် အမေရိကန်တွေ နားထောင်ရတာ ချက်ချင်း ရှင်းလင်းသွားပါလိမ့်မယ်။' : 'Fixing these subtle habits immediately boosts clarity.'}</p>
            </div>
          </div>
          <div class="pitfall-list">
            ${D.BURMESE_PITFALLS.map(p => `
              <article class="pitfall-card">
                <h4>${esc(p.title)}</h4>
                <div class="compare-pair">
                  <div class="cmp-wrong">✕ ${esc(p.wrong)}</div>
                  <div class="cmp-right">✓ ${esc(p.right)}</div>
                </div>
                <p class="muted mm-text" style="font-size:0.82rem;margin:0;">${esc(isMM() ? p.mm : p.en)}</p>
                <div style="margin-top:auto;padding-top:8px;display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid var(--border);">
                  <span style="font-size:0.78rem;font-style:italic;color:var(--ink-2);">"${esc(p.sample)}"</span>
                  <button type="button" class="audio-btn subtle-audio" style="padding:5px 10px;font-size:0.74rem;" data-speak="${esc(p.sample)}">${ICONS.play}</button>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderDiagBox() {
    if (diag.done) {
      const rec = diag.score >= 5 ? 'C1' : diag.score >= 4 ? 'B2' : diag.score >= 2 ? 'B1' : 'A1';
      const msg = isMM()
        ? `သင့်ရမှတ် ${diag.score}/${D.DIAGNOSTIC_QS.length} ဖြစ်ပါတယ်။ <strong>${rec}</strong> အဆင့်ကနေ စတင်ဖို့ အကြံပြုပါတယ်။`
        : `You scored ${diag.score}/${D.DIAGNOSTIC_QS.length}. We recommend starting at level <strong>${rec}</strong>.`;
      return `
        <div class="diag-box">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
            <div class="mm-text" style="font-size:0.95rem;">🎉 ${msg}</div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-primary btn-sm" data-apply-diag="${rec}">Set Level ${rec}</button>
              <button type="button" class="btn btn-secondary btn-sm" data-action="close-diag">Close</button>
            </div>
          </div>
        </div>
      `;
    }
    const q = D.DIAGNOSTIC_QS[diag.idx];
    return `
      <div class="diag-box">
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.8rem;">
          <span class="badge badge-teal">Level Check · ${diag.idx + 1} / ${D.DIAGNOSTIC_QS.length}</span>
          <button type="button" class="link-btn" data-action="close-diag">Close</button>
        </div>
        <div style="font-size:1.05rem;font-weight:700;">${esc(q.q)}</div>
        <div class="quiz-opts">
          ${q.options.map((opt, i) => {
            let cls = '';
            if (diag.answered !== null) {
              if (i === q.ans) cls = 'correct';
              else if (i === diag.answered) cls = 'incorrect';
            }
            return `<button type="button" class="quiz-opt ${cls}" data-diag-opt="${i}" ${diag.answered !== null ? 'disabled' : ''}>
              <span class="letter">${String.fromCharCode(65 + i)}</span><span>${esc(opt)}</span>
            </button>`;
          }).join('')}
        </div>
        ${diag.answered !== null ? `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);">
            <span class="muted mm-text" style="font-size:0.84rem;">${esc(q.expMm)}</span>
            <button type="button" class="btn btn-primary btn-sm" data-action="diag-next">${diag.idx + 1 < D.DIAGNOSTIC_QS.length ? 'Next →' : 'See Result'}</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  /* -------------------- VIEW: SHORTCUTS -------------------- */
  function viewShortcuts() {
    const list = D.SHORTCUTS.filter(x => {
      if (scFilter.cat !== 'all' && x.cat !== scFilter.cat) return false;
      if (scFilter.level !== 'all' && x.level !== scFilter.level) return false;
      if (scFilter.q) {
        const hay = `${x.short} ${x.full} ${x.meaningMm} ${x.meaningEn} ${x.example}`.toLowerCase();
        if (!hay.includes(scFilter.q.toLowerCase())) return false;
      }
      return true;
    });

    const cats = [
      ['all', isMM() ? 'အားလုံး' : 'All'],
      ['spoken', isMM() ? 'စကားပြော အတိုကောက်' : 'Spoken'],
      ['connected', isMM() ? 'ရုပ်ရှင် စကားဆက်' : 'Connected Speech'],
      ['text', isMM() ? 'Text & ရုံးသုံး' : 'Text & Slack']
    ];

    return `
      <div class="section-gap" style="gap:24px;">
        <div class="page-banner no-art">
          <div class="page-banner-body">
            <div><span class="badge badge-teal">${list.length} expressions</span></div>
            <h1>${isMM() ? 'အတိုကောက်နှင့် အသံပြောင်းများ' : 'Spoken Shortcuts & Reductions'}</h1>
            <p class="mm-text">${isMM() ? 'ကတ်တစ်ခုချင်းစီကို နားထောင်ပြီး အသေးစိတ်သိချင်မှ “Details” ကို နှိပ်ဖွင့်ပါ — မျက်စိရှင်းရှင်းနဲ့ လွယ်ကူစွာ မှတ်နိုင်ပါတယ်။' : 'Tap Listen right away, and expand Details only when you want IPA, textbook comparison, and extra tips.'}</p>
          </div>
        </div>

        <div class="filter-bar">
          <div class="filter-pills">
            ${cats.map(([k, lbl]) => `<button type="button" class="filter-pill ${scFilter.cat === k ? 'active' : ''}" data-sc-cat="${k}">${lbl}</button>`).join('')}
          </div>
          <div class="filter-controls">
            <select id="sc-lvl" class="select-field" aria-label="Filter by level">
              <option value="all" ${scFilter.level === 'all' ? 'selected' : ''}>All Levels</option>
              <option value="A1" ${scFilter.level === 'A1' ? 'selected' : ''}>A1–A2</option>
              <option value="B1" ${scFilter.level === 'B1' ? 'selected' : ''}>B1</option>
              <option value="B2" ${scFilter.level === 'B2' ? 'selected' : ''}>B2</option>
              <option value="C1" ${scFilter.level === 'C1' ? 'selected' : ''}>C1–C2</option>
            </select>
            <input id="sc-q" type="search" class="input-field" value="${esc(scFilter.q)}" placeholder="Search gonna, FYI..." />
          </div>
        </div>

        <div class="lesson-grid">
          ${list.length ? list.map(item => {
            const open = !!expandedCards[item.id];
            const done = !!state.mastered[item.id];
            const tagCls = item.cat === 'connected' ? 'badge-coral' : item.cat === 'text' ? 'badge-green' : 'badge-teal';
            const tagLbl = item.cat === 'connected' ? 'Connected' : item.cat === 'text' ? 'Text' : 'Spoken';
            return `
              <article class="lesson-card ${done ? 'done' : ''} ${open ? 'expanded' : ''}">
                <div class="lesson-head">
                  <div>
                    <h3 class="lesson-term">${esc(item.short)}</h3>
                    <div class="lesson-sub">${esc(item.full)}${isMM() ? ` · ${esc(item.mmPron)}` : ''}</div>
                  </div>
                  <button type="button" class="audio-btn" data-speak="${esc(item.example)}" data-rate="0.96">${ICONS.play} ${isMM() ? 'နားထောင်' : 'Listen'}</button>
                </div>

                <div class="lesson-meaning mm-text">${esc(isMM() ? item.meaningMm : item.meaningEn)}</div>

                ${open ? `
                  <div class="lesson-drawer">
                    <div class="drawer-example">"${esc(item.example)}"</div>
                    <div class="muted" style="font-size:0.8rem;">Textbook: "${esc(item.exFull)}"</div>
                    ${isMM() ? `<div class="mm-text" style="color:var(--ink);">🇲🇲 ${esc(item.exMm)}</div>` : ''}
                    <div class="muted mm-text" style="font-size:0.8rem;">💡 ${esc(isMM() ? item.noteMm : item.meaningEn)} · <span>${esc(item.ipa)}</span></div>
                    <div class="speed-row">
                      <button type="button" class="audio-btn subtle-audio" data-speak="${esc(item.example)}" data-rate="0.68">0.7x Slow</button>
                      <button type="button" class="audio-btn subtle-audio" data-speak="${esc(item.example)}" data-rate="1.0">1.0x Normal</button>
                      <button type="button" class="audio-btn subtle-audio" data-speak="${esc(item.example)}" data-rate="1.25">1.25x Fast</button>
                    </div>
                  </div>
                ` : ''}

                <div class="lesson-foot">
                  <div style="display:flex;align-items:center;gap:6px;">
                    <span class="badge ${tagCls}">${tagLbl}</span>
                    <span class="badge badge-neutral">${esc(item.level)}</span>
                    ${done ? `<span class="badge badge-green">${ICONS.check} Mastered</span>` : ''}
                  </div>
                  <div style="display:flex;align-items:center;gap:10px;">
                    <button type="button" class="text-link" data-master="${item.id}" data-label="${esc(item.short)}">${done ? 'Undo' : '+ Master'}</button>
                    <button type="button" class="text-link" data-expand="${item.id}">${open ? 'Hide ↑' : 'Details ↓'}</button>
                  </div>
                </div>
              </article>
            `;
          }).join('') : `<p class="muted" style="grid-column:1/-1;text-align:center;padding:40px 0;">No matches found. Try clearing search.</p>`}
        </div>
      </div>
    `;
  }

  /* -------------------- VIEW: SLANG & PROVERBS -------------------- */
  function viewSlang() {
    const list = D.SLANG_PROVERBS.filter(x => {
      if (slFilter.kind !== 'all' && x.kind !== slFilter.kind) return false;
      if (slFilter.level !== 'all' && x.level !== slFilter.level) return false;
      if (slFilter.q) {
        const hay = `${x.term} ${x.meaningMm} ${x.meaningEn} ${x.example} ${x.tipMm}`.toLowerCase();
        if (!hay.includes(slFilter.q.toLowerCase())) return false;
      }
      return true;
    });

    return `
      <div class="section-gap" style="gap:24px;">
        <div class="page-banner no-art">
          <div class="page-banner-body">
            <div><span class="badge badge-amber">${list.length} expressions</span></div>
            <h1>${isMM() ? 'ဗန်းစကားများနှင့် စကားပုံများ' : 'American Slang & Proverbs'}</h1>
            <p class="mm-text">${isMM() ? 'အလုပ်ခွင်မှာ သုံးသင့်/မသုံးသင့် အမှတ်အသားပါဝင်ပြီး စကားပုံတိုင်းအတွက် မြန်မာစကားပုံ နှိုင်းယှဉ်ချက် ထည့်ပေးထားပါတယ်။' : 'Learn casual expressions safely with workplace register tags and natural example dialogues.'}</p>
          </div>
        </div>

        <div class="filter-bar">
          <div class="filter-pills">
            <button type="button" class="filter-pill ${slFilter.kind === 'all' ? 'active' : ''}" data-sl-kind="all">${isMM() ? 'အားလုံး' : 'All'}</button>
            <button type="button" class="filter-pill ${slFilter.kind === 'slang' ? 'active' : ''}" data-sl-kind="slang">${isMM() ? 'ဗန်းစကား (Slang)' : 'Slang'}</button>
            <button type="button" class="filter-pill ${slFilter.kind === 'proverb' ? 'active' : ''}" data-sl-kind="proverb">${isMM() ? 'စကားပုံ / Idioms' : 'Proverbs & Idioms'}</button>
          </div>
          <div class="filter-controls">
            <select id="sl-lvl" class="select-field" aria-label="Filter by level">
              <option value="all" ${slFilter.level === 'all' ? 'selected' : ''}>All Levels</option>
              <option value="B1" ${slFilter.level === 'B1' ? 'selected' : ''}>B1</option>
              <option value="B2" ${slFilter.level === 'B2' ? 'selected' : ''}>B2</option>
              <option value="C1" ${slFilter.level === 'C1' ? 'selected' : ''}>C1–C2</option>
            </select>
            <input id="sl-q" type="search" class="input-field" value="${esc(slFilter.q)}" placeholder="Search slang, idioms..." />
          </div>
        </div>

        <div class="lesson-grid">
          ${list.length ? list.map(item => {
            const open = !!expandedCards[item.id];
            const done = !!state.mastered[item.id];
            const isSlang = item.kind === 'slang';
            return `
              <article class="lesson-card ${done ? 'done' : ''} ${open ? 'expanded' : ''}">
                <div class="lesson-head">
                  <div>
                    <h3 class="lesson-term">${esc(item.term)}</h3>
                    <div class="lesson-sub">
                      ${isSlang
                        ? (item.safe ? '✅ Workplace-safe' : '⚠️ Friends only') + ' · ' + esc(item.reg)
                        : (isMM() ? `တိုက်ရိုက်: "${esc(item.literal)}"` : 'Timeless idiom')}
                    </div>
                  </div>
                  <button type="button" class="audio-btn" data-speak="${esc(item.example)}" data-rate="0.96">${ICONS.play} ${isMM() ? 'နားထောင်' : 'Listen'}</button>
                </div>

                <div class="lesson-meaning mm-text">${esc(isMM() ? item.meaningMm : item.meaningEn)}</div>

                ${open ? `
                  <div class="lesson-drawer">
                    <div class="drawer-example">"${esc(item.example)}"</div>
                    ${isMM() ? `<div class="mm-text" style="color:var(--ink);">🇲🇲 ${esc(item.exMm)}</div>` : ''}
                    <div class="muted mm-text" style="font-size:0.82rem;">${esc(item.meaningEn)}</div>
                    ${isMM() ? `<div class="muted mm-text" style="font-size:0.8rem;">💡 ${esc(item.tipMm)}</div>` : ''}
                  </div>
                ` : ''}

                <div class="lesson-foot">
                  <div style="display:flex;align-items:center;gap:6px;">
                    <span class="badge ${isSlang ? 'badge-amber' : 'badge-teal'}">${isSlang ? 'Slang' : 'Proverb'}</span>
                    <span class="badge badge-neutral">${esc(item.level)}</span>
                    ${done ? `<span class="badge badge-green">${ICONS.check}</span>` : ''}
                  </div>
                  <div style="display:flex;align-items:center;gap:10px;">
                    <button type="button" class="text-link" data-master="${item.id}" data-label="${esc(item.term)}">${done ? 'Undo' : '+ Master'}</button>
                    <button type="button" class="text-link" data-expand="${item.id}">${open ? 'Hide ↑' : 'Details ↓'}</button>
                  </div>
                </div>
              </article>
            `;
          }).join('') : `<p class="muted" style="grid-column:1/-1;text-align:center;padding:40px 0;">No matches found.</p>`}
        </div>
      </div>
    `;
  }

  /* -------------------- VIEW: MOVIES & TV -------------------- */
  function formatChips(str) {
    return str.replace(/\[\[([^|\]]+)\|([^|\]]+)\|([^\]]+)\]\]/g, (_, p, f, n) =>
      `<button type="button" class="chip-phrase" data-chip-p="${esc(p)}" data-chip-f="${esc(f)}" data-chip-n="${esc(n)}">${esc(p)}</button>`
    );
  }

  function viewMovies() {
    const sc = D.SCENES.find(s => s.id === activeSceneId) || D.SCENES[0];
    const done = !!state.doneScenes[sc.id];

    return `
      <div class="section-gap" style="gap:24px;">
        <div class="page-banner">
          <div class="page-banner-body">
            <div><span class="badge badge-coral">Movie & TV Theater</span></div>
            <h1>${isMM() ? 'ရုပ်ရှင်နှင့် TV စကားပြော နားလည်နည်း' : 'Understand Fast Movies & TV Shows'}</h1>
            <p class="mm-text">${isMM() ? 'အရင်ဆုံး စာတန်းဖုံးပြီး နားထောင်ပါ → ပြီးမှ အမေရိကန်အသံပြောင်း စာတန်းဖွင့်ပြီး အနီရောင်စကားလုံးလေးတွေကို နှိပ်ကြည့်ပါ။' : 'Listen blindly first, reveal real connected speech, and tap any highlighted expression to decode it instantly.'}</p>
          </div>
          <div class="page-banner-art">
            <img src="assets/movies.jpg" alt="Friends enjoying a movie together while learning American English" />
          </div>
        </div>

        <div class="scene-tabs">
          ${D.SCENES.map(s => `
            <button type="button" class="scene-tab ${s.id === sc.id ? 'active' : ''}" data-scene="${s.id}">
              <div class="genre">${esc(s.level)} · ${esc(s.genre)}${state.doneScenes[s.id] ? ' ✓' : ''}</div>
              <div class="stitle">${esc(s.title)}</div>
            </button>
          `).join('')}
        </div>

        <div class="theater-card">
          <div class="theater-bar">
            <div class="seg-control" role="tablist" aria-label="Subtitle mode">
              <button type="button" class="seg-btn ${subMode === 'hidden' ? 'active' : ''}" data-sub="hidden">1. ${isMM() ? 'နားထောင်ရုံ' : 'Listen Only'}</button>
              <button type="button" class="seg-btn ${subMode === 'native' ? 'active' : ''}" data-sub="native">2. ${isMM() ? 'အသံပြောင်းစာတန်း' : 'Native Speech'}</button>
              <button type="button" class="seg-btn ${subMode === 'full' ? 'active' : ''}" data-sub="full">3. ${isMM() ? 'အပြည့်အစုံ + မြန်မာ' : 'Full Study'}</button>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" data-action="play-scene">${ICONS.play} ${isMM() ? 'တစ်ခန်းလုံးဖွင့်' : 'Play Scene'}</button>
              <button type="button" class="btn btn-secondary btn-sm" data-action="done-scene">${done ? '✓ Completed' : '+15 XP Done'}</button>
            </div>
          </div>

          ${chipOpen ? `
            <div class="decoder-pop">
              <div>
                <div style="font-size:1rem;font-weight:800;color:var(--coral);">"${esc(chipOpen.p)}" <span style="font-weight:500;color:var(--ink-2);font-size:0.86rem;">→ ${esc(chipOpen.f)}</span></div>
                <div class="mm-text" style="font-size:0.88rem;color:var(--ink);margin-top:4px;">${esc(chipOpen.n)}</div>
              </div>
              <div style="display:flex;gap:8px;flex-shrink:0;">
                <button type="button" class="audio-btn" data-speak="${esc(chipOpen.p)}">${ICONS.play}</button>
                <button type="button" class="btn btn-secondary btn-xs" data-action="close-chip">✕</button>
              </div>
            </div>
          ` : ''}

          <div class="script-body">
            ${sc.lines.map((ln, idx) => `
              <div class="bubble-row ${idx % 2 === 1 ? 'right' : ''}">
                <div class="avatar">${esc(ln.speaker[0])}</div>
                <div class="bubble">
                  <div class="bubble-meta">
                    <div><strong>${esc(ln.speaker)}</strong> <span class="subtle">· ${esc(ln.role)}</span></div>
                    <div style="display:flex;gap:6px;">
                      <button type="button" class="audio-btn subtle-audio" style="padding:4px 9px;font-size:0.72rem;" data-speak="${esc(ln.native)}" data-rate="0.7" data-pitch="${ln.pitch}">0.7x</button>
                      <button type="button" class="audio-btn" style="padding:4px 10px;font-size:0.72rem;" data-speak="${esc(ln.native)}" data-rate="0.96" data-pitch="${ln.pitch}">${ICONS.play}</button>
                    </div>
                  </div>
                  ${subMode === 'hidden' ? `
                    <div class="subtle" style="font-style:italic;font-size:0.9rem;">
                      ${isMM() ? 'စာတန်းဖုံးထားပါတယ် — Play ကိုနှိပ်ပြီး အရင်နားထောင်ကြည့်ပါ။' : 'Subtitles hidden — press Play and catch the rhythm first!'}
                    </div>
                  ` : `
                    <div class="bubble-line">${formatChips(ln.native)}</div>
                    ${subMode === 'full' ? `
                      <div class="bubble-extra">
                        <div><strong>Textbook:</strong> ${esc(ln.textbook)}</div>
                        ${isMM() ? `<div class="mm-text" style="color:var(--ink);">🇲🇲 ${esc(ln.mm)}</div>` : ''}
                      </div>
                    ` : ''}
                  `}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="steps-4">
          <div class="step-card"><div class="snum">Step 1</div><h4>Blind Watch</h4><p class="mm-text">${isMM() ? 'စာတန်းပိတ်ပြီး ၂ မိနစ် နားထောင်ပါ။' : 'Watch 2 mins with no subs.'}</p></div>
          <div class="step-card"><div class="snum">Step 2</div><h4>English Subs</h4><p class="mm-text">${isMM() ? 'အင်္ဂလိပ်စာတန်းဖွင့်ပြီး စကားဆက် ၃ ခု မှတ်ပါ။' : 'Spot 3 fast reductions you missed.'}</p></div>
          <div class="step-card"><div class="snum">Step 3</div><h4>Shadow Aloud</h4><p class="mm-text">${isMM() ? 'ဇာတ်ဆောင်အသံအတိုင်း ၃ ကြိမ် လိုက်ရွတ်ပါ။' : 'Copy melody & linking aloud 3×.'}</p></div>
          <div class="step-card"><div class="snum">Step 4</div><h4>Use 1 Phrase</h4><p class="mm-text">${isMM() ? 'ကြိုက်တဲ့ ၁ ခုကို ကိုယ်ပိုင်ဝါကျ ၂ ကြောင်း ပြောပါ။' : 'Say 2 sentences from your own life.'}</p></div>
        </div>
      </div>
    `;
  }

  /* -------------------- VIEW: WORKPLACE & INTERVIEWS -------------------- */
  function viewWorkplace() {
    const sim = D.INTERVIEW_SCENARIOS.find(s => s.id === activeSimId) || D.INTERVIEW_SCENARIOS[0];
    const chosenIdx = simPick[sim.id];
    const chosen = chosenIdx !== undefined ? sim.options[chosenIdx] : null;

    return `
      <div class="section-gap" style="gap:24px;">
        <div class="page-banner">
          <div class="page-banner-body">
            <div><span class="badge badge-green">Career & Interview Coach</span></div>
            <h1>${isMM() ? 'အလုပ်ခွင်နှင့် အင်တာဗျူး ကျွမ်းကျင်မှု' : 'Workplace English & Job Interviews'}</h1>
            <p class="mm-text">${isMM() ? 'အင်တာဗျူးမေးခွန်းများ၊ သဘောထားကွဲလွဲမှု ယဉ်ကျေးစွာပြောနည်း၊ STAR storytelling နဲ့ ရုံးခန်းစကားပြောတွေကို လက်တွေ့လေ့ကျင့်ပါ။' : 'Practice natural American interviews, diplomatic pushback, small talk, and persuasive STAR storytelling.'}</p>
          </div>
          <div class="page-banner-art">
            <img src="assets/workplace.jpg" alt="Friendly professional job interview conversation across a desk" />
          </div>
        </div>

        <div class="filter-pills">
          <button type="button" class="filter-pill ${workSub === 'sim' ? 'active' : ''}" data-work-sub="sim">${isMM() ? 'အပြန်အလှန် Role-Play' : 'Role-Play Simulator'}</button>
          <button type="button" class="filter-pill ${workSub === 'star' ? 'active' : ''}" data-work-sub="star">${isMM() ? 'STAR အဖြေရေးနည်း' : 'STAR Answer Builder'}</button>
          <button type="button" class="filter-pill ${workSub === 'upgrade' ? 'active' : ''}" data-work-sub="upgrade">${isMM() ? 'ယဉ်ကျေးစွာ ပြောင်းပြောနည်း' : 'Say This Instead'}</button>
        </div>

        ${workSub === 'sim' ? `
          <div class="filter-pills">
            ${D.INTERVIEW_SCENARIOS.map(s => `
              <button type="button" class="btn btn-sm ${s.id === sim.id ? 'btn-soft' : 'btn-secondary'}" data-sim="${s.id}">
                ${esc(s.title)}${state.doneSims[s.id] ? ' ✓' : ''}
              </button>
            `).join('')}
          </div>

          <div class="sim-card">
            <div class="interviewer-box">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
                <span class="badge badge-teal">${esc(sim.cat)}</span>
                <button type="button" class="audio-btn" data-speak="${esc(sim.interviewerLine)}">${ICONS.play} ${isMM() ? 'မေးခွန်းနားထောင်' : 'Hear Prompt'}</button>
              </div>
              <p class="interviewer-q">"${esc(sim.interviewerLine)}"</p>
              ${isMM() ? `<p class="muted mm-text" style="font-size:0.86rem;margin:0;">${esc(sim.mmPrompt)}</p>` : ''}
            </div>

            <div class="reply-list">
              ${sim.options.map((opt, idx) => {
                let cls = '';
                if (chosen) {
                  if (opt.score === 3) cls = 'best';
                  else if (chosenIdx === idx) cls = 'wrong';
                  else cls = 'dim';
                }
                return `
                  <button type="button" class="reply-opt ${cls}" data-sim-pick="${idx}">
                    <div class="reply-head">
                      <span>${chosen ? esc(opt.badge) : `Option ${String.fromCharCode(65 + idx)}`}</span>
                      ${chosen ? `<span class="muted">${esc(opt.style)}</span>` : ''}
                    </div>
                    <div style="font-size:0.95rem;">"${esc(opt.text)}"</div>
                  </button>
                `;
              }).join('')}
            </div>

            ${chosen ? `
              <div class="coaching-bar">
                <div class="mm-text" style="font-size:0.88rem;max-width:680px;">
                  <strong>${chosen.score === 3 ? 'Great choice!' : 'Coaching tip:'}</strong>
                  ${esc(isMM() ? chosen.feedbackMm : chosen.feedbackEn)}
                </div>
                <button type="button" class="audio-btn" data-speak="${esc(sim.options.find(o => o.score === 3).text)}">${ICONS.play} ${isMM() ? 'အကောင်းဆုံးအဖြေ နားထောင်' : 'Hear Best Reply'}</button>
              </div>
            ` : ''}
          </div>
        ` : workSub === 'star' ? `
          <div class="sim-card">
            <div>
              <h2 style="margin:0;font-size:1.2rem;">STAR Behavioral Interview Builder</h2>
              <p class="muted mm-text" style="margin:4px 0 0;font-size:0.88rem;">${isMM() ? 'အင်တာဗျူးမှာ အတွေ့အကြုံမေးရင် အောက်က အကွက် ၄ ကွက်ဖြည့်ပြီး အသံထွက်လေ့ကျင့်ပါ။' : 'Draft your story in four clear beats and hear how smoothly it sounds.'}</p>
            </div>
            <div class="star-grid">
              <label class="star-field">S · Situation (${isMM() ? 'အခြေအနေ' : 'Context'})
                <textarea data-star="s" placeholder="Last quarter our team missed two client deadlines...">${esc(state.star.s)}</textarea>
              </label>
              <label class="star-field">T · Task (${isMM() ? 'ကိုယ့်တာဝန်' : 'Goal'})
                <textarea data-star="t" placeholder="I needed to simplify the handoff process...">${esc(state.star.t)}</textarea>
              </label>
              <label class="star-field">A · Action (${isMM() ? 'ကိုယ်လုပ်ခဲ့တာ' : 'What YOU did'})
                <textarea data-star="a" placeholder="I built a shared tracker and ran weekly check-ins...">${esc(state.star.a)}</textarea>
              </label>
              <label class="star-field">R · Result (${isMM() ? 'ရလဒ် / ကိန်းဂဏန်း' : 'Measurable outcome'})
                <textarea data-star="r" placeholder="We hit 100% of deadlines on time for 3 months...">${esc(state.star.r)}</textarea>
              </label>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <button type="button" class="btn btn-primary btn-sm" data-action="star-play">${ICONS.play} ${isMM() ? 'ကျွန်တော့်အဖြေ ဖတ်ပြပါ' : 'Read My Answer'}</button>
              <button type="button" class="btn btn-secondary btn-sm" data-action="star-sample">${isMM() ? 'နမူနာ ထည့်ကြည့်' : 'Load Sample'}</button>
              <button type="button" class="btn btn-secondary btn-sm" data-action="star-clear">Clear</button>
            </div>
          </div>
        ` : `
          <div class="sim-card">
            <div>
              <h2 style="margin:0;font-size:1.2rem;">${isMM() ? 'တိုက်ရိုက်အပြော → အမေရိကန် ရုံးသုံး ယဉ်ကျေးသောအပြော' : 'Blunt Textbook → Natural US Office'}</h2>
              <p class="muted mm-text" style="margin:4px 0 0;font-size:0.88rem;">${isMM() ? 'လေသံနူးညံ့ပြီး ပရော်ဖက်ရှင်နယ်ကျအောင် ပြောင်းလဲပြောနည်းများ။' : 'Swap overly blunt phrases for warm, executive-ready phrasing.'}</p>
            </div>
            <div class="upgrade-table">
              ${D.WORKPLACE_UPGRADES.map(r => `
                <div class="upgrade-row">
                  <div class="up-bad">✕ "${esc(r.blunt)}"</div>
                  <div>
                    <div class="up-good">✓ "${esc(r.pro)}"</div>
                    ${isMM() ? `<div class="up-mm mm-text">${esc(r.mm)}</div>` : ''}
                  </div>
                  <button type="button" class="audio-btn" data-speak="${esc(r.pro)}">${ICONS.play}</button>
                </div>
              `).join('')}
            </div>
          </div>
        `}
      </div>
    `;
  }

  /* -------------------- VIEW: PRACTICE STUDIO -------------------- */
  function initQuiz() {
    if (!quiz.items.length) {
      const pool = quizCat === 'All' ? [...D.QUIZ_BANK] : D.QUIZ_BANK.filter(x => x.cat === quizCat);
      quiz.items = pool.sort(() => Math.random() - 0.5).slice(0, Math.min(8, pool.length));
      quiz.idx = 0; quiz.score = 0; quiz.answered = null;
    }
  }

  function deckItems() {
    return [
      ...D.SHORTCUTS.map(x => ({ id: x.id, tag: `Shortcut · ${x.level}`, front: x.short, sub: x.full, mm: x.meaningMm, en: x.meaningEn, ex: x.example })),
      ...D.SLANG_PROVERBS.map(x => ({ id: x.id, tag: `${x.kind === 'slang' ? 'Slang' : 'Proverb'} · ${x.level}`, front: x.term, sub: x.kind === 'slang' ? x.reg : 'Idiom', mm: x.meaningMm, en: x.meaningEn, ex: x.example }))
    ];
  }

  function viewPractice() {
    return `
      <div class="practice-wrap">
        <div style="text-align:center;">
          <h1 style="margin:0;font-size:1.7rem;font-weight:800;letter-spacing:-0.02em;">${isMM() ? 'လေ့ကျင့်ခန်း စတူဒီယို' : 'Practice Studio'}</h1>
          <p class="muted mm-text" style="margin:6px 0 0;font-size:0.9rem;">${isMM() ? 'Quiz ဖြေပါ၊ ကတ်လှန်ကျက်ပါ၊ ကိုယ့်အသံထွက်ကို မိုက်ခရိုဖုန်းဖြင့် စစ်ဆေးပါ။' : 'Test memory, flip flashcards, and train your American accent out loud.'}</p>
        </div>

        <div class="seg-control" style="margin:0 auto;">
          <button type="button" class="seg-btn ${practiceMode === 'quiz' ? 'active' : ''}" style="${practiceMode === 'quiz' ? 'background:var(--teal);color:#fff;' : ''}" data-pmode="quiz">Quiz</button>
          <button type="button" class="seg-btn ${practiceMode === 'flash' ? 'active' : ''}" style="${practiceMode === 'flash' ? 'background:var(--teal);color:#fff;' : ''}" data-pmode="flash">Flashcards</button>
          <button type="button" class="seg-btn ${practiceMode === 'mic' ? 'active' : ''}" style="${practiceMode === 'mic' ? 'background:var(--teal);color:#fff;' : ''}" data-pmode="mic">Mic Shadowing</button>
        </div>

        ${practiceMode === 'quiz' ? renderQuiz() : practiceMode === 'flash' ? renderFlash() : renderMic()}
      </div>
    `;
  }

  function renderQuiz() {
    initQuiz();
    const cats = ['All', 'Shortcuts', 'Slang', 'Proverbs', 'Movies', 'Workplace'];
    const done = quiz.idx >= quiz.items.length;
    const pct = quiz.items.length ? Math.round((quiz.idx / quiz.items.length) * 100) : 0;

    return `
      <div class="quiz-card">
        <div class="filter-pills" style="justify-content:center;">
          ${cats.map(c => `<button type="button" class="filter-pill ${quizCat === c ? 'active' : ''}" style="padding:5px 12px;font-size:0.76rem;" data-qcat="${c}">${c}</button>`).join('')}
        </div>

        <div class="progress-track"><div class="progress-fill" style="width:${done ? 100 : pct}%"></div></div>

        ${done ? `
          <div style="text-align:center;padding:24px 0;display:flex;flex-direction:column;align-items:center;gap:14px;">
            <div style="font-size:2.6rem;">${quiz.score >= quiz.items.length * 0.75 ? '🎉' : '💪'}</div>
            <h2 style="margin:0;">${quiz.score} / ${quiz.items.length} ${isMM() ? 'မှန်ကန်ပါတယ်!' : 'Correct!'}</h2>
            <p class="muted mm-text" style="margin:0;font-size:0.9rem;">${isMM() ? 'အရမ်းကောင်းပါတယ်။ နောက်တစ်ကျော့ ဆက်လေ့ကျင့်ရင် ပိုကျွမ်းကျင်လာပါမယ်။' : 'Awesome work! Try another quick round to lock these into memory.'}</p>
            <button type="button" class="btn btn-primary" data-action="quiz-restart">${isMM() ? 'နောက်တစ်ကြိမ် ကစားမယ်' : 'Play Again'}</button>
          </div>
        ` : (() => {
          const item = quiz.items[quiz.idx];
          return `
            <div style="display:flex;justify-content:space-between;font-size:0.8rem;" class="muted">
              <span class="badge badge-teal">${esc(item.cat)}</span>
              <span>Question ${quiz.idx + 1} of ${quiz.items.length} · Score ${quiz.score}</span>
            </div>
            <h2 class="quiz-q">${esc(item.q)}</h2>
            <div class="quiz-opts">
              ${item.opts.map((opt, i) => {
                let cls = '';
                if (quiz.answered !== null) {
                  if (i === item.ans) cls = 'correct';
                  else if (i === quiz.answered) cls = 'incorrect';
                }
                return `<button type="button" class="quiz-opt ${cls}" data-quiz-opt="${i}" ${quiz.answered !== null ? 'disabled' : ''}>
                  <span class="letter">${String.fromCharCode(65 + i)}</span><span>${esc(opt)}</span>
                </button>`;
              }).join('')}
            </div>
            ${quiz.answered !== null ? `
              <div class="coaching-bar">
                <div class="mm-text" style="font-size:0.86rem;"><strong>${quiz.answered === item.ans ? 'Correct!' : 'Good try:'}</strong> ${esc(item.mm)}</div>
                <button type="button" class="btn btn-primary btn-sm" data-action="quiz-next">${quiz.idx + 1 < quiz.items.length ? 'Next →' : 'Finish'}</button>
              </div>
            ` : ''}
          `;
        })()}
      </div>
    `;
  }

  function renderFlash() {
    const deck = deckItems();
    const idx = ((state.flashIdx % deck.length) + deck.length) % deck.length;
    const c = deck[idx];
    return `
      <div class="stack-md">
        <div style="display:flex;justify-content:space-between;font-size:0.82rem;" class="muted">
          <span>Card ${idx + 1} / ${deck.length}</span>
          <span>${isMM() ? 'ကတ်ကိုနှိပ်ပြီး လှန်ကြည့်ပါ' : 'Tap card or press Space to flip'}</span>
        </div>
        <div class="flip-stage">
          <div class="flip-card ${flashFlipped ? 'flipped' : ''}" id="flip-el" data-action="flip">
            <div class="flip-face">
              <span class="badge badge-teal">${esc(c.tag)}</span>
              <h2 class="flash-term">${esc(c.front)}</h2>
              <div class="subtle" style="font-size:0.9rem;">${esc(c.sub)}</div>
              <button type="button" class="audio-btn" style="margin-top:8px;" data-speak="${esc(c.front)}">${ICONS.play} Pronounce</button>
            </div>
            <div class="flip-face flip-back">
              <span class="badge badge-teal">${esc(c.front)}</span>
              <div class="mm-text" style="font-size:1.25rem;font-weight:800;">${esc(isMM() ? c.mm : c.en)}</div>
              ${isMM() ? `<div class="muted" style="font-size:0.88rem;">${esc(c.en)}</div>` : ''}
              <div style="font-style:italic;font-size:0.94rem;color:var(--ink-2);max-width:460px;">"${esc(c.ex)}"</div>
              <button type="button" class="audio-btn" data-speak="${esc(c.ex)}">${ICONS.play} Hear Example</button>
            </div>
          </div>
        </div>
        <div class="flash-controls">
          <button type="button" class="btn btn-secondary btn-sm" data-flash="prev">← Prev</button>
          <button type="button" class="btn btn-secondary btn-sm" data-flash="again">${isMM() ? 'ပြန်ကျက်မယ်' : 'Review Again'}</button>
          <button type="button" class="btn btn-primary btn-sm" data-flash="good">${isMM() ? 'မှတ်မိပြီ +10 XP' : 'Got It +10'}</button>
        </div>
      </div>
    `;
  }

  function renderMic() {
    const s = D.SHADOW_SENTENCES[shadowIdx % D.SHADOW_SENTENCES.length];
    const hasSR = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    return `
      <div class="quiz-card" style="text-align:center;">
        <div style="display:flex;justify-content:center;gap:8px;">
          <span class="badge badge-teal">Shadowing · ${esc(s.level)}</span>
          <span class="badge badge-neutral">${(shadowIdx % D.SHADOW_SENTENCES.length) + 1} / ${D.SHADOW_SENTENCES.length}</span>
        </div>
        <h2 class="quiz-q" style="font-size:1.45rem;">"${esc(s.text)}"</h2>
        ${isMM() ? `<p class="muted mm-text" style="margin:-10px 0 0;font-size:0.88rem;">${esc(s.tipMm)}</p>` : ''}

        <div class="speed-row" style="justify-content:center;">
          <button type="button" class="audio-btn subtle-audio" data-speak="${esc(s.text)}" data-rate="0.68">0.7x Slow</button>
          <button type="button" class="audio-btn" data-speak="${esc(s.text)}" data-rate="0.98">${ICONS.play} 1.0x Normal</button>
          <button type="button" class="audio-btn subtle-audio" data-speak="${esc(s.text)}" data-rate="1.25">1.25x Fast</button>
        </div>

        <div style="padding:12px 0;display:flex;flex-direction:column;gap:12px;">
          <button type="button" class="mic-circle ${isRecording ? 'recording' : ''}" data-action="mic" aria-label="Record pronunciation">
            ${ICONS.mic}
          </button>
          <div class="muted" style="font-size:0.84rem;font-weight:600;">
            ${isRecording ? 'Listening… Tap to stop' : (hasSR ? (isMM() ? 'မိုက်ခရိုဖုန်းကိုနှိပ်ပြီး ပြောကြည့်ပါ' : 'Tap the mic and speak the sentence') : 'Speech check works best in Chrome/Edge — listen & shadow aloud 3×!')}
          </div>
          <div id="mic-out" style="display:none;background:var(--bg-soft);border-radius:var(--radius-md);padding:14px;font-size:0.9rem;"></div>
        </div>

        <div style="display:flex;justify-content:space-between;padding-top:14px;border-top:1px solid var(--border);">
          <button type="button" class="btn btn-secondary btn-sm" data-shadow="-1">← Previous</button>
          <button type="button" class="btn btn-secondary btn-sm" data-shadow="1">Next Sentence →</button>
        </div>
      </div>
    `;
  }

  /* -------------------- RENDER & EVENTS -------------------- */
  function render() {
    syncChrome();
    const root = document.getElementById('view-root');
    if (!root) return;
    if (tab === 'home') root.innerHTML = viewHome();
    else if (tab === 'shortcuts') root.innerHTML = viewShortcuts();
    else if (tab === 'slang') root.innerHTML = viewSlang();
    else if (tab === 'movies') root.innerHTML = viewMovies();
    else if (tab === 'workplace') root.innerHTML = viewWorkplace();
    else if (tab === 'practice') root.innerHTML = viewPractice();
    bindInputs();
  }

  function bindInputs() {
    const bindSearch = (id, obj) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', e => {
        const pos = e.target.selectionStart;
        obj.q = e.target.value;
        render();
        const next = document.getElementById(id);
        if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch {} }
      });
    };
    bindSearch('sc-q', scFilter);
    bindSearch('sl-q', slFilter);
    const scLvl = document.getElementById('sc-lvl');
    if (scLvl) scLvl.addEventListener('change', e => { scFilter.level = e.target.value; render(); });
    const slLvl = document.getElementById('sl-lvl');
    if (slLvl) slLvl.addEventListener('change', e => { slFilter.level = e.target.value; render(); });
    document.querySelectorAll('[data-star]').forEach(el => {
      el.addEventListener('input', () => { state.star[el.dataset.star] = el.value; saveState(); });
    });
  }

  function toggleMic() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('Speech check needs Chrome or Edge.'); return; }
    if (isRecording && recognition) { recognition.stop(); isRecording = false; render(); return; }
    const target = D.SHADOW_SENTENCES[shadowIdx % D.SHADOW_SENTENCES.length].text;
    const rec = new SR();
    recognition = rec;
    rec.lang = 'en-US';
    isRecording = true;
    render();
    rec.onresult = ev => {
      const heard = (ev.results[0][0].transcript || '').trim();
      isRecording = false;
      render();
      const out = document.getElementById('mic-out');
      if (!out) return;
      const norm = s => s.toLowerCase().replace(/[^a-z0-9\s']/g, '').split(/\s+/).filter(Boolean);
      const tW = norm(target), hW = norm(heard);
      const hits = tW.filter(w => hW.includes(w)).length;
      const score = tW.length ? Math.round((hits / tW.length) * 100) : 0;
      out.style.display = 'block';
      out.innerHTML = `<div><strong>You said:</strong> "${esc(heard)}"</div>
        <div style="margin-top:4px;font-weight:800;color:${score >= 80 ? 'var(--green)' : 'var(--amber)'};">Match: ${score}% (${hits}/${tW.length} words)</div>`;
      if (score >= 80) addXP(15, 'Nice pronunciation!');
    };
    rec.onerror = () => { isRecording = false; render(); toast('Could not hear mic. Check permission.'); };
    rec.onend = () => { if (isRecording) { isRecording = false; render(); } };
    try { rec.start(); } catch { isRecording = false; render(); }
  }

  document.addEventListener('click', e => {
    const sp = e.target.closest('[data-speak]');
    if (sp) {
      e.stopPropagation();
      speak(sp.dataset.speak, sp.dataset.rate ? parseFloat(sp.dataset.rate) : 0.96, sp.dataset.pitch ? parseFloat(sp.dataset.pitch) : 1);
      return;
    }

    const nav = e.target.closest('[data-tab]');
    if (nav) { tab = nav.dataset.tab; chipOpen = null; window.scrollTo({ top: 0, behavior: 'smooth' }); render(); return; }

    const gt = e.target.closest('[data-goto]');
    if (gt) { tab = gt.dataset.goto; chipOpen = null; window.scrollTo({ top: 0, behavior: 'smooth' }); render(); return; }

    const exp = e.target.closest('[data-expand]');
    if (exp) { const id = exp.dataset.expand; expandedCards[id] = !expandedCards[id]; render(); return; }

    const mst = e.target.closest('[data-master]');
    if (mst) {
      const id = mst.dataset.master;
      if (state.mastered[id]) { delete state.mastered[id]; toast('Removed from mastered'); }
      else { state.mastered[id] = true; addXP(10, `Mastered ${mst.dataset.label}`); }
      saveState(); render(); return;
    }

    const lv = e.target.closest('[data-set-level]');
    if (lv) { state.level = lv.dataset.setLevel; saveState(); toast(`Focus level: ${state.level}`); render(); return; }

    const scCat = e.target.closest('[data-sc-cat]');
    if (scCat) { scFilter.cat = scCat.dataset.scCat; render(); return; }

    const slK = e.target.closest('[data-sl-kind]');
    if (slK) { slFilter.kind = slK.dataset.slKind; render(); return; }

    const scn = e.target.closest('[data-scene]');
    if (scn) { activeSceneId = scn.dataset.scene; chipOpen = null; render(); return; }

    const sub = e.target.closest('[data-sub]');
    if (sub) { subMode = sub.dataset.sub; render(); return; }

    const ch = e.target.closest('[data-chip-p]');
    if (ch) {
      chipOpen = { p: ch.dataset.chipP, f: ch.dataset.chipF, n: ch.dataset.chipN };
      speak(ch.dataset.chipP);
      render(); return;
    }

    const ws = e.target.closest('[data-work-sub]');
    if (ws) { workSub = ws.dataset.workSub; render(); return; }

    const sm = e.target.closest('[data-sim]');
    if (sm) { activeSimId = sm.dataset.sim; render(); return; }

    const smp = e.target.closest('[data-sim-pick]');
    if (smp) {
      const idx = parseInt(smp.dataset.simPick, 10);
      simPick[activeSimId] = idx;
      const scObj = D.INTERVIEW_SCENARIOS.find(x => x.id === activeSimId);
      if (scObj && scObj.options[idx].score === 3 && !state.doneSims[activeSimId]) {
        state.doneSims[activeSimId] = true;
        addXP(20, 'Interview nailed!');
      }
      render(); return;
    }

    const pm = e.target.closest('[data-pmode]');
    if (pm) { practiceMode = pm.dataset.pmode; render(); return; }

    const qc = e.target.closest('[data-qcat]');
    if (qc) { quizCat = qc.dataset.qcat; quiz.items = []; render(); return; }

    const qo = e.target.closest('[data-quiz-opt]');
    if (qo && quiz.answered === null) {
      const i = parseInt(qo.dataset.quizOpt, 10);
      quiz.answered = i;
      if (i === quiz.items[quiz.idx].ans) { quiz.score++; addXP(10, 'Correct!'); }
      render(); return;
    }

    const dopt = e.target.closest('[data-diag-opt]');
    if (dopt && diag.answered === null) {
      const i = parseInt(dopt.dataset.diagOpt, 10);
      diag.answered = i;
      if (i === D.DIAGNOSTIC_QS[diag.idx].ans) diag.score++;
      render(); return;
    }

    const appDiag = e.target.closest('[data-apply-diag]');
    if (appDiag) {
      state.level = appDiag.dataset.applyDiag;
      diagOpen = false;
      addXP(25, `Started at ${state.level}!`);
      saveState(); render(); return;
    }

    const fl = e.target.closest('[data-flash]');
    if (fl) {
      const deck = deckItems();
      const act = fl.dataset.flash;
      flashFlipped = false;
      if (act === 'prev') state.flashIdx = (state.flashIdx - 1 + deck.length) % deck.length;
      else if (act === 'again') { state.flashIdx = (state.flashIdx + 1) % deck.length; toast('Queued to review again'); }
      else if (act === 'good') {
        const cur = deck[((state.flashIdx % deck.length) + deck.length) % deck.length];
        if (!state.mastered[cur.id]) { state.mastered[cur.id] = true; addXP(10, 'Card mastered!'); }
        state.flashIdx = (state.flashIdx + 1) % deck.length;
      }
      saveState(); render(); return;
    }

    const sn = e.target.closest('[data-shadow]');
    if (sn) {
      shadowIdx = (shadowIdx + parseInt(sn.dataset.shadow, 10) + D.SHADOW_SENTENCES.length) % D.SHADOW_SENTENCES.length;
      isRecording = false; render(); return;
    }

    const act = e.target.closest('[data-action]');
    if (act) {
      const k = act.dataset.action;
      if (k === 'open-diag') { diagOpen = true; diag = { idx: 0, score: 0, answered: null, done: false }; render(); }
      else if (k === 'close-diag') { diagOpen = false; render(); }
      else if (k === 'diag-next') { if (diag.idx + 1 < D.DIAGNOSTIC_QS.length) { diag.idx++; diag.answered = null; } else diag.done = true; render(); }
      else if (k === 'next-spot') { spotlightIdx = (spotlightIdx + 1) % D.SHORTCUTS.length; render(); }
      else if (k === 'play-scene') { const sc = D.SCENES.find(x => x.id === activeSceneId); if (sc) speakScene(sc); }
      else if (k === 'done-scene') { if (!state.doneScenes[activeSceneId]) { state.doneScenes[activeSceneId] = true; addXP(15, 'Scene complete!'); } render(); }
      else if (k === 'close-chip') { chipOpen = null; render(); }
      else if (k === 'quiz-next') { quiz.idx++; quiz.answered = null; render(); }
      else if (k === 'quiz-restart') { quiz.items = []; render(); }
      else if (k === 'flip') { flashFlipped = !flashFlipped; const el = document.getElementById('flip-el'); if (el) el.classList.toggle('flipped', flashFlipped); }
      else if (k === 'mic') { toggleMic(); }
      else if (k === 'star-play') {
        const text = [state.star.s, state.star.t, state.star.a, state.star.r].filter(Boolean).join(' ');
        if (!text) toast('Write your answer or load the sample first.');
        else speak(text);
      } else if (k === 'star-sample') {
        state.star = {
          s: 'Last quarter our team missed two client deadlines because tasks lived across five spreadsheets.',
          t: 'As coordinator, I needed to unify our workflow before our busiest month.',
          a: 'I built a single shared tracker with weekly check-ins and ran a quick team walkthrough.',
          r: 'We hit 100% of our next twelve deadlines on time and cut status meetings in half.'
        };
        saveState(); render();
      } else if (k === 'star-clear') {
        state.star = { s: '', t: '', a: '', r: '' };
        saveState(); render();
      }
    }
  });

  // Keyboard shortcut for flashcards
  document.addEventListener('keydown', e => {
    if (tab !== 'practice' || practiceMode !== 'flash') return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.code === 'Space') {
      e.preventDefault();
      flashFlipped = !flashFlipped;
      const el = document.getElementById('flip-el');
      if (el) el.classList.toggle('flipped', flashFlipped);
    }
  });

  document.getElementById('toggle-lang').addEventListener('click', () => {
    state.lang = isMM() ? 'en' : 'mm';
    saveState(); render();
  });

  document.getElementById('toggle-theme').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    saveState();
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    if (confirm('Reset all XP, mastered phrases, and saved drafts?')) {
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
      state = { ...defaultState, mastered: {}, doneScenes: {}, doneSims: {}, star: { s: '', t: '', a: '', r: '' } };
      simPick = {};
      saveState(); toast('Progress reset'); render();
    }
  });

  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      const v = getUSVoice();
      const el = document.getElementById('voice-status');
      if (el && v) el.textContent = `Audio: ${v.name}`;
    };
  }

  render();
})();
