(() => {
  // 5 Non-Redundant Programs for the Left-Half Circular Rotating Deck
  // (AI Chief of Staff owns the Right Half exclusively — zero duplication!)
  const STORIES = [
    {
      id: 'worldline',
      num: '01',
      org: 'WORLDLINE · PARIS · JUL–OCT 2026',
      role: 'Project Manager MBA Intern (Product & GTM Strategy)',
      title: 'Worldline GTM Hub',
      image: 'assets/story-01.jpg',
      hook: 'Automated status tracking across 124 initiatives & 18 teams, and built a vendor-scoring tool across 19 POS partners that cut a renewal 20% below ask.',
      kpis: [
        { val: '124 / 18', lbl: 'Initiatives & teams' },
        { val: '20%', lbl: 'Below initial ask' },
        { val: '19 → 4', lbl: 'Partners (70% value)' }
      ],
      valueAdded: 'Unified 18 regional teams under one automated tracker and gave commercial leaders objective vendor data that cut a partner renewal 20% below the initial ask.',
      notGeneric: 'Instead of chasing 18 teams manually over email every week, built an AI-powered status workflow and a unified scoring model across 5 European markets.'
    },
    {
      id: 'kbc',
      num: '02',
      org: 'KBC GROUP · BULGARIA / BELGIUM · 2022–2025',
      role: 'Snr Software Engineer & Project Manager',
      title: 'KBC Risk & AI Delivery',
      image: 'assets/story-02.jpg',
      hook: 'Cut €450K+ in GDPR exposure, lowered high-risk claim losses 12%, sped KATE AI 25% (+8% CSAT), and cut engineer onboarding from 45 to 28 days.',
      kpis: [
        { val: '€450K+', lbl: 'GDPR exposure cut' },
        { val: '-25%', lbl: 'KATE AI latency' },
        { val: '45→28d', lbl: '38% faster ramp' }
      ],
      valueAdded: 'Protected a 12M+ customer bank-insurer from €450K+ in GDPR fines, cut high-risk insurance claim losses 12%, and sped new-engineer ramp-up by 38%.',
      notGeneric: 'Refused to treat slow AI replies as just a model issue — fixed underlying database bottlenecks between live branch and automated flows to unlock the 25% speed-up.'
    },
    {
      id: 'global',
      num: '03',
      org: 'DXC · AMEX (MINDTREE) · WIPRO · 2014–2022',
      role: 'Technical Lead · Module Lead · Sr Project Engineer',
      title: 'Global Platform Rollouts',
      image: 'assets/story-04.jpg',
      hook: 'Delivered multi-region warehouse tracking (-31% spoilage, €275K+ saved), automated LATAM card deregistration (-30% time), and +27% banking throughput.',
      kpis: [
        { val: '-31%', lbl: 'Spoilage cut (DXC)' },
        { val: '€275K+', lbl: 'In-house saved' },
        { val: '-30%', lbl: 'LATAM & disputes' }
      ],
      valueAdded: 'Cut perishable waste 31% & saved €275K+ (DXC), accelerated LATAM lost/stolen-card resolution 30% (AMEX), and lifted banking throughput 27% (Wipro).',
      notGeneric: 'Replaced expensive external reporting vendors with an in-house build (20% faster) and safeguarded rewards across 20M+ AMEX accounts through the Feb 29 leap-year edge case.'
    },
    {
      id: 'stakeholders',
      num: '04',
      org: 'HEC PARIS MBAT & MINDTREE · 2019–2026',
      role: 'School Relationship Coordinator · Initiative Lead',
      title: 'Stakeholder Ops at Scale',
      image: 'assets/story-05.jpg',
      hook: 'Coordinated 20 top business schools for Europe’s largest MBA tournament (€800K+ budget, 1,500+ people) and delivered a $430K corporate childcare launch.',
      kpis: [
        { val: '€800K+', lbl: 'HEC MBAT budget' },
        { val: '20 Schools', lbl: '1,500+ participants' },
        { val: '$430K', lbl: 'Childcare saved' }
      ],
      valueAdded: 'Delivered Europe’s largest student-led MBA tournament across 40+ events and saved $430K while improving return-to-work retention for working mothers.',
      notGeneric: 'Demonstrates executive program leadership outside pure software — aligning 20 competing international business schools and corporate HR, facilities & leadership.'
    },
    {
      id: 'builds',
      num: '05',
      org: 'HEC PARIS · GOOGLE AI STUDIO · 2026',
      role: 'Hands-On AI Builder & Hackathon Winner',
      title: 'Shipped AI Products',
      image: 'assets/story-06.jpg',
      hook: 'Shipped mosAIc (adopted by 62% of the HEC MBA cohort) and Azaadi (live voice-first financial advisor), plus 1st Place at Worldline x HEC Hackathon.',
      kpis: [
        { val: '62%', lbl: 'HEC cohort (mosAIc)' },
        { val: 'Live', lbl: 'Azaadi voice AI' },
        { val: '1st Place', lbl: 'Worldline Hack' }
      ],
      valueAdded: '62% of the HEC MBA cohort adopted mosAIc, Azaadi is live on Google AI Studio, and the European recurring-payments strategy took 1st Place at Worldline x HEC Hackathon.',
      notGeneric: 'Builds real AI products hands-on in Python, SQL, and AI Studio — keeping technical scoping realistic when partnering with engineering teams.'
    }
  ];

  // Self-Contained 6-Role Career Timeline (2014–2026) — Zero Redundant Modals!
  const PIPELINE = [
    {
      id: 'wipro',
      year: '2014–19',
      company: 'Wipro',
      left: 0,
      width: 40,
      tracks: ['migrations', 'ops'],
      region: 'India · Offshore Banking',
      role: 'Senior Project Engineer',
      scope: 'Offshore application owner & vendor liaison for banking operations.',
      bullets: [
        'Cut dispute resolution time 30% by driving offshore vendor collaboration',
        'Managed monthly customer-accounts upgrades, lifting throughput 27%'
      ],
      challenge: 'Owned cross-vendor triage directly instead of escalating delays.',
      headline: '+27% throughput · -30% disputes',
      rings: [
        { val: '-30%', pct: 30, lbl: 'Dispute Time Cut' },
        { val: '+27%', pct: 27, lbl: 'Throughput Lift' }
      ]
    },
    {
      id: 'amex',
      year: '2019–21',
      company: 'AMEX (Mindtree)',
      left: 38,
      width: 19,
      tracks: ['migrations', 'risk', 'ops'],
      region: 'India · LATAM Scope',
      role: 'Module Lead',
      scope: 'Credit card platform modernization + corporate HR/facilities childcare launch.',
      bullets: [
        'Automated LATAM lost/stolen-card deregistration (-30% resolution, lower fraud)',
        'Saved $430K launching on-site childcare across HR, facilities & leadership'
      ],
      challenge: 'Aligned competing corporate functions under tight operational constraints.',
      headline: '$430K saved · -30% LATAM cards',
      rings: [
        { val: '$430K', pct: 82, lbl: 'Childcare Ops Saved' },
        { val: '-30%', pct: 30, lbl: 'LATAM Card Time' }
      ]
    },
    {
      id: 'dxc',
      year: '2021–22',
      company: 'DXC Tech',
      left: 55,
      width: 13,
      tracks: ['migrations'],
      region: 'Multi-Region Retail',
      role: 'Technical Lead',
      scope: 'Regional retail supply chain & warehouse system integration.',
      bullets: [
        'Delivered regional expiry-mapping cutting tracked perishable spoilage 31%',
        'Built in-house reporting: 20% faster delivery and €275K+ in cost savings'
      ],
      challenge: 'Replaced costly third-party reporting with an in-house build.',
      headline: '-31% spoilage · €275K+ saved',
      rings: [
        { val: '-31%', pct: 31, lbl: 'Spoilage Reduced' },
        { val: '+20%', pct: 20, lbl: 'Faster Reporting' }
      ]
    },
    {
      id: 'kbc',
      year: '2022–25',
      company: 'KBC Group',
      left: 66,
      width: 23,
      tracks: ['risk', 'ai'],
      region: 'Bulgaria · Belgium',
      role: 'Snr Software Engineer & Project Manager',
      scope: 'Cross-functional delivery across business, risk, compliance & tech (12M+ customers).',
      bullets: [
        'Defined GDPR data-removal roadmap reducing regulatory exposure by €450K+',
        'Led predictive underwriting risk-scoring (-12% high-risk claim losses)',
        'Cut KATE AI response time 25% (+8% CSAT) & onboarding 45→28 days (-38%)'
      ],
      challenge: 'Fixed underlying database bottlenecks instead of blaming the AI model.',
      headline: '€450K+ GDPR · -12% risk · 45→28d',
      rings: [
        { val: '-38%', pct: 38, lbl: 'Onboarding (45→28d)' },
        { val: '-25%', pct: 25, lbl: 'KATE AI Latency' }
      ]
    },
    {
      id: 'hec',
      year: '2025–26',
      company: 'HEC Paris MBA',
      left: 84,
      width: 16,
      tracks: ['ai', 'ops'],
      region: 'Paris · 20 Schools',
      role: 'MBA Candidate · MBAT Coordinator',
      scope: 'HEC MBA Tournament (€800K+, 1,500+ participants, 40+ events) + live AI products.',
      bullets: [
        'Coordinated 20 top international business schools for Europe’s largest MBA event',
        'Shipped mosAIc (62% HEC cohort adoption) & Azaadi live voice AI advisor',
        'Won 1st Place at Worldline x HEC Hackathon 2026'
      ],
      challenge: 'Aligned 20 competing international schools on an immovable timeline.',
      headline: '€800K+ MBAT · 62% mosAIc · 1st Hack',
      rings: [
        { val: '20', pct: 85, lbl: 'Schools Coordinated' },
        { val: '62%', pct: 62, lbl: 'HEC mosAIc Adoption' }
      ]
    },
    {
      id: 'worldline',
      year: '2026',
      company: 'Worldline',
      left: 90,
      width: 10,
      tracks: ['ai', 'ops'],
      region: 'Paris · 5 EU Markets',
      role: 'Project Manager MBA Intern',
      scope: 'SMB eCommerce go-to-market across 18 teams & 19 POS vendors in 5 European regions.',
      bullets: [
        'Built AI-powered GTM workflow tracking 124 initiatives across 18 teams',
        'Built LLM scoring tool for 19 POS partners supporting 20% below-ask renewal',
        'Ran European merchant segmentation to prioritize target eCommerce markets'
      ],
      challenge: 'Replaced manual spreadsheet chasing with automated executive visibility.',
      headline: '124 / 18 teams · 20% below ask',
      rings: [
        { val: '70%', pct: 70, lbl: 'Top-4 Partner Value' },
        { val: '-20%', pct: 20, lbl: 'Below Initial Ask' }
      ]
    }
  ];

  let carIdx = 0;
  let activePipeTrack = 'all';
  let activePipeId = 'worldline';
  let modalIdx = 0;
  let cosTimers = [];

  const ringViewport = document.getElementById('ring-viewport');
  const ringRotor = document.getElementById('ring-rotor');
  const carCounter = document.getElementById('car-counter');
  const carHook = document.getElementById('car-hook');

  const pipeFilters = document.getElementById('pipe-filters');
  const bentoGantt = document.getElementById('bento-gantt');
  const bentoRings = document.getElementById('bento-rings');
  const bentoTelemetry = document.getElementById('bento-telemetry');

  const progModal = document.getElementById('modal-program');
  const progEyebrow = document.getElementById('prog-eyebrow');
  const progTitle = document.getElementById('prog-title');
  const progBody = document.getElementById('prog-body');

  // ==================== 1. LEFT HALF: TRUE 3D TILTED CIRCULAR RING ====================
  const STEP_DEG = 360 / STORIES.length;
  const RING_RADIUS = 195;
  let ringAngle = 0;

  const buildRing = () => {
    if (!ringRotor) return;
    ringRotor.innerHTML = STORIES.map(
      (s, idx) => `
      <div class="ring-card" data-car-idx="${idx}" style="transform: rotateY(${idx * STEP_DEG}deg) translateZ(${RING_RADIUS}px);" role="button" tabindex="0" aria-label="${s.title}">
        <img src="${s.image}" alt="${s.title}" />
        <div class="orbit-scrim"></div>
        <div class="absolute inset-x-0 top-0 p-3 flex items-center justify-between">
          <span class="text-[9px] uppercase tracking-[0.16em] font-semibold" style="color: var(--gold-bright);">${s.num} · ${s.org.split(' · ')[0]}</span>
          <span class="text-[8.5px] uppercase tracking-[0.1em] px-1.5 py-0.5 rounded-full bg-black/60 border border-white/15 text-white/85">&#8599;</span>
        </div>
        <div class="absolute inset-x-0 bottom-0 p-3.5">
          <h3 class="font-luxury text-xl font-medium m-0 mb-1.5 leading-tight text-white">${s.title}</h3>
          <div class="flex gap-3">
            ${s.kpis
              .slice(0, 2)
              .map(
                (k) => `
              <div>
                <p class="font-luxury text-base font-medium m-0 leading-none" style="color: var(--gold-bright);">${k.val}</p>
                <p class="text-[8px] uppercase tracking-[0.1em] m-0 mt-0.5 text-white/75">${k.lbl}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>`
    ).join('');

    ringRotor.querySelectorAll('.ring-card').forEach((card) => {
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const idx = Number(card.getAttribute('data-car-idx'));
          if (idx === carIdx) {
            openProgram(STORIES[idx].id);
          } else {
            rotateTo(idx);
          }
        }
      });
    });

    // Silky-smooth real-time 1:1 pointer drag + reliable click-to-inspect + trackpad scroll
    let isDragging = false;
    let wasDragging = false;
    let startX = 0;
    let startAngle = 0;
    let activePointerId = null;
    let pressedCard = null;

    ringViewport?.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      isDragging = true;
      wasDragging = false;
      startX = e.clientX;
      startAngle = ringAngle;
      activePointerId = e.pointerId;
      pressedCard = e.target.closest('.ring-card');
    });

    ringViewport?.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      if (!wasDragging && Math.abs(dx) > 6) {
        wasDragging = true;
        ringRotor.classList.add('is-dragging');
        if (activePointerId !== null) {
          ringViewport.setPointerCapture?.(activePointerId);
        }
      }
      if (!wasDragging) return;
      ringAngle = startAngle + dx * 0.34;
      ringRotor.style.transform = `translateZ(-90px) rotateX(-10deg) rotateY(${ringAngle}deg)`;
    });

    const finishDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      ringRotor.classList.remove('is-dragging');
      if (activePointerId !== null && ringViewport.hasPointerCapture?.(activePointerId)) {
        ringViewport.releasePointerCapture?.(activePointerId);
      }

      if (wasDragging) {
        const snappedSteps = Math.round(-ringAngle / STEP_DEG);
        ringAngle = -snappedSteps * STEP_DEG;
        carIdx = ((snappedSteps % STORIES.length) + STORIES.length) % STORIES.length;
        updateRing();
      } else if (pressedCard && e?.type === 'pointerup') {
        const idx = Number(pressedCard.getAttribute('data-car-idx'));
        if (idx === carIdx) {
          openProgram(STORIES[idx].id);
        } else {
          rotateTo(idx);
        }
      }

      pressedCard = null;
      activePointerId = null;
      wasDragging = false;
    };

    ringViewport?.addEventListener('pointerup', finishDrag);
    ringViewport?.addEventListener('pointercancel', finishDrag);

    let wheelLock = false;
    ringViewport?.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 10) {
          e.preventDefault();
          if (wheelLock) return;
          wheelLock = true;
          stepRing(e.deltaX > 0 ? 1 : -1);
          setTimeout(() => (wheelLock = false), 280);
        }
      },
      { passive: false }
    );

    updateRing();
  };

  const stepRing = (dir) => {
    carIdx = (carIdx + dir + STORIES.length) % STORIES.length;
    ringAngle -= dir * STEP_DEG;
    updateRing();
  };

  const rotateTo = (targetIdx) => {
    const n = STORIES.length;
    let diff = targetIdx - carIdx;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    carIdx = targetIdx;
    ringAngle -= diff * STEP_DEG;
    updateRing();
  };

  const updateRing = () => {
    if (ringRotor) {
      ringRotor.style.transform = `translateZ(-90px) rotateX(-10deg) rotateY(${ringAngle}deg)`;
      ringRotor.querySelectorAll('.ring-card').forEach((c, idx) => {
        c.classList.toggle('is-front', idx === carIdx);
      });
    }
    const cur = STORIES[carIdx];
    if (carCounter) carCounter.textContent = `${cur.num} / 05`;
    if (carHook) carHook.textContent = cur.hook;
  };

  document.getElementById('car-prev')?.addEventListener('click', () => stepRing(-1));
  document.getElementById('car-next')?.addEventListener('click', () => stepRing(1));
  document.getElementById('car-open')?.addEventListener('click', () => openProgram(STORIES[carIdx].id));

  // ==================== 2. RIGHT HALF: AI CHIEF OF STAFF NODE POPUP ====================
  const cosModal = document.getElementById('modal-cos-node');
  const cosModalEyebrow = document.getElementById('cos-modal-eyebrow');
  const cosModalTitle = document.getElementById('cos-modal-title');
  const cosModalBody = document.getElementById('cos-modal-body');

  const NODE_DETAILS = {
    inputs: {
      eyebrow: '01 · INPUT LAYER',
      title: 'Live Calendar & Inbox',
      does: 'Before planning or drafting anything, the system reads my real-time Outlook/Google Calendar, sent mail, and live tracker — never guessing from stale memory.',
      example: 'If an interview time changes or I already replied to a recruiter, the morning plan reflects that fact automatically.',
      pgm: 'Single source of truth — the exact foundation any reliable enterprise program tracker needs.'
    },
    viv: {
      eyebrow: '02 · PRIMARY PLANNER',
      title: 'Viv · Daily Planner',
      does: 'Runs my morning prep end-to-end: clears pending follow-ups and saved items first, prioritizes active loops, and compiles one concise approval queue.',
      example: 'Turns 2+ hours of scattered morning inbox and spreadsheet triage into two calm 15-minute review blocks.',
      pgm: 'Structured intake, strict prioritization, and executive-ready summaries instead of noisy status dumps.'
    },
    tara: {
      eyebrow: '03 · PARALLEL EXECUTION',
      title: 'Tara · Parallel PA',
      does: 'Runs alongside Viv while I am in HEC MBA classes or on the move — handling coursework synthesis and urgent replies using the same shared memory.',
      example: 'Drafts an urgent recruiter reply without closing or colliding with Viv’s active workspace tabs.',
      pgm: 'Parallel workstream isolation with shared state — zero collisions across concurrent tracks.'
    },
    gates: {
      eyebrow: '04 · AUTOMATED GOVERNANCE',
      title: '6 Automated Quality Checks',
      does: 'Instead of relying on long AI prompts that silently drift, every hard rule lives in 6 executable code checks — consolidating 85 ad-hoc scripts down to 8 governed tools.',
      example: 'Automatically blocks any draft containing an unverified claim or formatting violation before it ever reaches my review table. Nothing sends without my final click.',
      pgm: 'Deterministic quality gates + human-in-the-loop sign-off for zero silent delivery errors.'
    },
    thea: {
      eyebrow: '05 · INDEPENDENT AUDIT',
      title: 'Thea · Read-Only QA Auditor',
      does: 'Independently audits live logs, pipeline conversion, and first-pass quality on demand in strictly read-only mode — never modifying files automatically.',
      example: 'Flags where drafts required manual rework and proposes targeted, regression-checked improvements.',
      pgm: 'Separation of duties — no builder or assistant is ever allowed to grade its own work.'
    }
  };

  document.querySelectorAll('[data-cos-node]').forEach((node) => {
    node.addEventListener('click', () => {
      const d = NODE_DETAILS[node.getAttribute('data-cos-node')];
      if (!d || !cosModal) return;
      cosModalEyebrow.textContent = d.eyebrow;
      cosModalTitle.textContent = d.title;
      cosModalBody.innerHTML = `
        <div class="p-4 rounded-lg" style="background: var(--obsidian-card); border: 1px solid var(--rule-light);">
          <p class="text-[10px] uppercase tracking-[0.16em] font-semibold m-0 mb-1.5" style="color: var(--gold);">What It Does</p>
          <p class="m-0 text-white/90">${d.does}</p>
        </div>
        <div class="p-4 rounded-lg" style="background: var(--obsidian-card); border: 1px solid var(--rule-light);">
          <p class="text-[10px] uppercase tracking-[0.16em] font-semibold m-0 mb-1.5" style="color: var(--gold);">In Practice</p>
          <p class="m-0" style="color: var(--light-muted);">${d.example}</p>
        </div>
        <div class="p-4 rounded-lg" style="background: rgba(201,172,114,0.09); border: 1px solid rgba(201,172,114,0.34);">
          <p class="text-[10px] uppercase tracking-[0.16em] font-semibold m-0 mb-1.5" style="color: var(--gold-bright);">Program Management Principle</p>
          <p class="m-0 text-white/95">${d.pgm}</p>
        </div>
      `;
      cosModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  const runCosDemo = (flawed) => {
    cosTimers.forEach(clearTimeout);
    cosTimers = [];
    const log = document.getElementById('cos-log');
    document.querySelectorAll('[data-cg]').forEach((el) => {
      el.classList.remove('pass', 'stop', 'skip');
      el.querySelector('.cst').textContent = 'CHECKING';
    });

    for (let i = 1; i <= 3; i += 1) {
      cosTimers.push(
        setTimeout(() => {
          const el = document.querySelector(`[data-cg="${i}"]`);
          if (!el) return;
          const st = el.querySelector('.cst');
          if (flawed && i === 2) {
            el.classList.add('stop');
            st.textContent = 'BLOCKED';
            const third = document.querySelector('[data-cg="3"]');
            if (third) {
              third.classList.add('skip');
              third.querySelector('.cst').textContent = 'SKIPPED';
            }
            if (log) log.textContent = 'Blocked automatically: caught an unverified claim before it ever reached my inbox.';
            return;
          }
          if (flawed && i > 2) return;
          el.classList.add('pass');
          st.textContent = 'PASS';
          if (!flawed && i === 3 && log) {
            log.textContent = 'All 3 checks passed: draft queued cleanly for my 15-minute final review.';
          }
        }, i * 280)
      );
    }
  };

  document.getElementById('cos-bad')?.addEventListener('click', () => runCosDemo(true));
  document.getElementById('cos-good')?.addEventListener('click', () => runCosDemo(false));

  // ==================== 3. SELF-CONTAINED CAREER TIMELINE (NO REDUNDANT MODAL!) ====================
  const renderRingSvg = (ring) => {
    const r = 34;
    const c = 2 * Math.PI * r;
    const dash = Math.round((ring.pct / 100) * c);
    return `
      <div class="flex flex-col items-center text-center">
        <svg viewBox="0 0 88 88" class="w-22 h-22 mb-2">
          <circle cx="44" cy="44" r="${r}" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="5.5"/>
          <circle cx="44" cy="44" r="${r}" fill="none" stroke="#c9ac72" stroke-width="5.5" stroke-dasharray="${dash} ${c}" stroke-linecap="round" transform="rotate(-90 44 44)"/>
          <text x="44" y="48" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="600" font-family="Inter">${ring.val}</text>
        </svg>
        <span class="text-[11px] leading-tight" style="color: var(--light-muted);">${ring.lbl}</span>
      </div>`;
  };

  const renderPipeline = () => {
    if (bentoGantt) {
      bentoGantt.innerHTML = PIPELINE.map((st) => {
        const active = st.id === activePipeId;
        const dimmed = activePipeTrack !== 'all' && !st.tracks.includes(activePipeTrack);
        return `
          <div class="gantt-pill-row ${active ? 'is-active' : ''} ${dimmed ? 'is-dimmed' : ''}" data-pipe-id="${st.id}" role="button" tabindex="0">
            <span class="text-xs font-medium truncate ${active ? 'text-white' : 'text-white/75'}">${st.company}</span>
            <div class="gantt-rail">
              <div class="gantt-segment" style="left: ${st.left}%; width: ${st.width}%;"></div>
            </div>
          </div>`;
      }).join('');

      bentoGantt.querySelectorAll('[data-pipe-id]').forEach((row) => {
        row.addEventListener('click', () => {
          activePipeId = row.getAttribute('data-pipe-id');
          renderPipeline();
        });
      });
    }

    const st = PIPELINE.find((x) => x.id === activePipeId) || PIPELINE[5];
    if (bentoRings && st) {
      bentoRings.innerHTML = `
        <div>
          <span class="text-[10.5px] uppercase tracking-[0.18em] font-semibold block mb-5" style="color: var(--gold);">Key Impact</span>
          <div class="grid grid-cols-2 gap-3 pt-1">
            ${st.rings.map(renderRingSvg).join('')}
          </div>
        </div>
        <div class="pt-4 mt-4 text-center" style="border-top: 1px solid var(--rule-light);">
          <p class="text-xs font-semibold text-white m-0">${st.headline}</p>
        </div>`;
    }

    if (bentoTelemetry && st) {
      bentoTelemetry.innerHTML = `
        <div>
          <div class="flex items-center justify-between mb-1.5">
            <span class="text-[10.5px] uppercase tracking-[0.18em] font-semibold" style="color: var(--gold);">${st.company} · ${st.year}</span>
            <span class="text-[10.5px]" style="color: var(--light-muted);">${st.region}</span>
          </div>
          <h3 class="font-luxury text-2xl font-medium text-white m-0 mb-3">${st.role}</h3>
          <ul class="space-y-1.5 pl-4 m-0 mb-4 text-[12px] leading-relaxed" style="color: rgba(243,241,236,0.84);">
            ${st.bullets.map((b) => `<li>${b}</li>`).join('')}
          </ul>
          <div class="p-3 rounded-lg text-[11.5px] leading-relaxed" style="background: rgba(201,172,114,0.08); border: 1px solid rgba(201,172,114,0.28); color: rgba(243,241,236,0.9);">
            <strong style="color: var(--gold-bright);">Key Challenge Solved:</strong> ${st.challenge}
          </div>
        </div>`;
    }
  };

  if (pipeFilters) {
    pipeFilters.querySelectorAll('.pipe-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePipeTrack = btn.getAttribute('data-track');
        pipeFilters.querySelectorAll('.pipe-filter').forEach((b) => b.classList.toggle('is-active', b === btn));
        if (activePipeTrack !== 'all') {
          const cur = PIPELINE.find((x) => x.id === activePipeId);
          if (!cur || !cur.tracks.includes(activePipeTrack)) {
            const match = [...PIPELINE].reverse().find((x) => x.tracks.includes(activePipeTrack));
            if (match) activePipeId = match.id;
          }
        }
        renderPipeline();
      });
    });
  }

  // ==================== 4. PROGRAM BRIEF MODAL (ONLY FROM CAROUSEL) ====================
  const renderModalChart = (p) => {
    if (p.id === 'worldline') {
      return `
        <div class="p-5 rounded-lg" style="background: var(--obsidian-card); border: 1px solid var(--rule-light);">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span class="text-[10.5px] uppercase tracking-[0.16em] font-semibold" style="color: var(--gold);">19 POS Partners · Commercial Value Concentration</span>
            <div class="flex gap-1.5">
              <button type="button" class="wl-m px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer border-0" data-wm="after" style="background: var(--gold); color: var(--obsidian);">Automated GTM</button>
              <button type="button" class="wl-m px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer bg-transparent text-white/75 border border-white/20" data-wm="before">Before</button>
            </div>
          </div>
          <div class="space-y-3 text-xs">
            <div>
              <div class="flex justify-between mb-1"><span class="text-white">Top 4 Strategic Partners</span><span style="color: var(--gold-bright);" class="font-semibold">70% of value</span></div>
              <div class="w-full h-2.5 rounded-full bg-white/10"><div class="h-full rounded-full" style="width: 70%; background: var(--gold);"></div></div>
            </div>
            <div>
              <div class="flex justify-between mb-1"><span style="color: var(--light-muted);">Other 15 Regional Providers</span><span style="color: var(--light-muted);">30% of value</span></div>
              <div class="w-full h-2.5 rounded-full bg-white/10"><div class="h-full rounded-full bg-white/35" style="width: 30%;"></div></div>
            </div>
          </div>
          <p id="wl-cap" class="text-[12px] mt-3.5 mb-0" style="color: var(--light-muted);">Automated updates across <strong class="text-white">18 teams &amp; 124 initiatives</strong> · Negotiated <strong class="text-white">20% below initial ask</strong>.</p>
        </div>`;
    }

    if (p.id === 'kbc') {
      return `
        <div class="p-5 rounded-lg" style="background: var(--obsidian-card); border: 1px solid var(--rule-light);">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span class="text-[10.5px] uppercase tracking-[0.16em] font-semibold" style="color: var(--gold);">Impact Graph · Before vs. After</span>
            <div class="flex gap-1.5">
              <button type="button" class="kb-m px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer bg-transparent text-white/75 border border-white/20" data-km="before">Before</button>
              <button type="button" class="kb-m px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer border-0" data-km="after" style="background: var(--gold); color: var(--obsidian);">After Delivery</button>
            </div>
          </div>
          <div class="space-y-3 text-xs">
            <div>
              <div class="flex justify-between mb-1"><span class="text-white">KATE AI Peak Response Time</span><span id="kb-s1" style="color: var(--gold-bright);" class="font-semibold">75% (-25%)</span></div>
              <div class="w-full h-2.5 rounded-full bg-white/10"><div id="kb-b1" class="h-full rounded-full transition-all duration-500" style="width: 75%; background: var(--gold);"></div></div>
            </div>
            <div>
              <div class="flex justify-between mb-1"><span class="text-white">Engineer Onboarding Ramp</span><span id="kb-s2" style="color: var(--gold-bright);" class="font-semibold">28 days (-38%)</span></div>
              <div class="w-full h-2.5 rounded-full bg-white/10"><div id="kb-b2" class="h-full rounded-full transition-all duration-500" style="width: 62%; background: var(--gold-bright);"></div></div>
            </div>
            <div>
              <div class="flex justify-between mb-1"><span class="text-white">Legacy GDPR Exposure</span><span id="kb-s3" style="color: var(--gold-bright);" class="font-semibold">€450K+ mitigated</span></div>
              <div class="w-full h-2.5 rounded-full bg-white/10"><div id="kb-b3" class="h-full rounded-full bg-white/50 transition-all duration-500" style="width: 15%;"></div></div>
            </div>
          </div>
        </div>`;
    }

    if (p.id === 'global') {
      return `
        <div class="p-5 rounded-lg" style="background: var(--obsidian-card); border: 1px solid var(--rule-light);">
          <p class="text-[10.5px] uppercase tracking-[0.16em] font-semibold mt-0 mb-3.5" style="color: var(--gold);">Verified Enterprise Gains Across 3 Companies</p>
          <div class="space-y-3 text-xs">
            <div>
              <div class="flex justify-between mb-1"><span class="text-white">DXC · Perishable Spoilage Cut</span><span style="color: var(--gold-bright);" class="font-semibold">-31% · €275K+ saved</span></div>
              <div class="w-full h-2.5 rounded-full bg-white/10"><div class="h-full rounded-full" style="width: 82%; background: var(--gold);"></div></div>
            </div>
            <div>
              <div class="flex justify-between mb-1"><span class="text-white">AMEX · LATAM Card Resolution</span><span style="color: var(--gold-bright);" class="font-semibold">-30% · 20M+ accounts safe</span></div>
              <div class="w-full h-2.5 rounded-full bg-white/10"><div class="h-full rounded-full" style="width: 78%; background: var(--gold-bright);"></div></div>
            </div>
            <div>
              <div class="flex justify-between mb-1"><span class="text-white">Wipro · Banking Throughput &amp; Disputes</span><span style="color: var(--gold-bright);" class="font-semibold">+27% flow · -30% disputes</span></div>
              <div class="w-full h-2.5 rounded-full bg-white/10"><div class="h-full rounded-full bg-white/70" style="width: 72%;"></div></div>
            </div>
          </div>
        </div>`;
    }

    if (p.id === 'stakeholders') {
      return `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div class="p-4 rounded-lg" style="background: var(--obsidian-card); border: 1px solid var(--rule-light);">
            <p class="text-[10px] uppercase tracking-[0.16em] m-0" style="color: var(--gold);">HEC Paris · MBA Tournament (MBAT)</p>
            <p class="font-luxury text-4xl font-medium text-white mt-1 mb-2">€800K+</p>
            <div class="flex flex-wrap gap-1.5 text-[11px] text-white/80">
              <span class="px-2 py-0.5 rounded bg-white/10">20 Schools</span>
              <span class="px-2 py-0.5 rounded bg-white/10">1,500+ People</span>
              <span class="px-2 py-0.5 rounded bg-white/10">40+ Events</span>
            </div>
          </div>
          <div class="p-4 rounded-lg" style="background: var(--obsidian-card); border: 1px solid var(--rule-light);">
            <p class="text-[10px] uppercase tracking-[0.16em] m-0" style="color: var(--gold);">Mindtree · Childcare Ops</p>
            <p class="font-luxury text-4xl font-medium text-white mt-1 mb-2">$430K</p>
            <div class="flex flex-wrap gap-1.5 text-[11px] text-white/80">
              <span class="px-2 py-0.5 rounded bg-white/10">HR</span>
              <span class="px-2 py-0.5 rounded bg-white/10">Facilities</span>
              <span class="px-2 py-0.5 rounded bg-white/10">Exec Leadership</span>
            </div>
          </div>
        </div>`;
    }

    return `
      <div class="p-5 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-5" style="background: var(--obsidian-card); border: 1px solid var(--rule-light);">
        <div class="flex items-center gap-4">
          <svg viewBox="0 0 80 80" class="w-16 h-16 shrink-0">
            <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="6"/>
            <circle cx="40" cy="40" r="32" fill="none" stroke="#c9ac72" stroke-width="6" stroke-dasharray="125 201" stroke-linecap="round" transform="rotate(-90 40 40)"/>
            <text x="40" y="45" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="600" font-family="Inter">62%</text>
          </svg>
          <div>
            <p class="text-sm font-semibold text-white m-0">mosAIc (62% HEC Cohort) &amp; Azaadi Voice AI</p>
            <p class="text-[12px] m-0 mt-1" style="color: var(--light-muted);">1st Place Worldline x HEC Hackathon · Built with Python, SQL &amp; AI Studio</p>
          </div>
        </div>
        <a href="https://ai.studio/apps/8779f064-6bbb-4c2a-902a-7927cfefa7a1" target="_blank" rel="noopener" class="btn-gold-solid !py-2 !px-4 shrink-0">Launch Azaadi &#8599;</a>
      </div>`;
  };

  const openProgram = (id) => {
    const idx = STORIES.findIndex((p) => p.id === id);
    modalIdx = idx >= 0 ? idx : 0;
    const p = STORIES[modalIdx];

    progEyebrow.textContent = `${p.num} · ${p.org}`;
    progTitle.textContent = p.title;
    progBody.innerHTML = `
      <div class="rounded-lg overflow-hidden relative" style="height: 170px; border: 1px solid var(--rule-light);">
        <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover" />
        <div class="absolute inset-0" style="background: linear-gradient(180deg, transparent 20%, rgba(20,21,24,0.9) 100%);"></div>
        <div class="absolute bottom-3 left-4 right-4 flex gap-6">
          ${p.kpis
            .map(
              (k) => `
            <div>
              <p class="font-luxury text-2xl font-medium text-white m-0 leading-none">${k.val}</p>
              <p class="text-[9.5px] uppercase tracking-wider m-0 mt-1 text-white/75">${k.lbl}</p>
            </div>`
            )
            .join('')}
        </div>
      </div>

      ${renderModalChart(p)}

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-[12.5px]">
        <div class="p-4 rounded-lg" style="background: var(--obsidian-card); border: 1px solid var(--rule-light);">
          <p class="text-[10px] uppercase tracking-[0.16em] font-semibold m-0 mb-1.5" style="color: var(--gold);">Business Impact</p>
          <p class="leading-relaxed m-0" style="color: var(--light-muted);">${p.valueAdded}</p>
        </div>
        <div class="p-4 rounded-lg" style="background: rgba(201,172,114,0.08); border: 1px solid rgba(201,172,114,0.32);">
          <p class="text-[10px] uppercase tracking-[0.16em] font-semibold m-0 mb-1.5" style="color: var(--gold-bright);">Execution &amp; Governance</p>
          <p class="leading-relaxed m-0 text-white/90">${p.notGeneric}</p>
        </div>
      </div>
    `;

    if (p.id === 'worldline') {
      const cap = document.getElementById('wl-cap');
      const btns = progBody.querySelectorAll('.wl-m');
      btns.forEach((b) => {
        b.addEventListener('click', () => {
          const isBefore = b.getAttribute('data-wm') === 'before';
          btns.forEach((x) => {
            const on = x === b;
            x.style.background = on ? 'var(--gold)' : 'transparent';
            x.style.color = on ? 'var(--obsidian)' : 'rgba(255,255,255,0.75)';
            x.style.border = on ? '0' : '1px solid rgba(255,255,255,0.2)';
          });
          cap.innerHTML = isBefore
            ? 'Before: <strong class="text-white">18 teams chasing spreadsheets</strong> · Hidden cross-team blockers · Case-by-case regional renewals.'
            : 'Automated updates across <strong class="text-white">18 teams &amp; 124 initiatives</strong> · Negotiated <strong class="text-white">20% below initial ask</strong>.';
        });
      });
    }

    if (p.id === 'kbc') {
      const btns = progBody.querySelectorAll('.kb-m');
      btns.forEach((b) => {
        b.addEventListener('click', () => {
          const isBefore = b.getAttribute('data-km') === 'before';
          btns.forEach((x) => {
            const on = x === b;
            x.style.background = on ? 'var(--gold)' : 'transparent';
            x.style.color = on ? 'var(--obsidian)' : 'rgba(255,255,255,0.75)';
            x.style.border = on ? '0' : '1px solid rgba(255,255,255,0.2)';
          });
          document.getElementById('kb-b1').style.width = isBefore ? '100%' : '75%';
          document.getElementById('kb-s1').textContent = isBefore ? '100% (database bottleneck)' : '75% (-25%)';
          document.getElementById('kb-b2').style.width = isBefore ? '100%' : '62%';
          document.getElementById('kb-s2').textContent = isBefore ? '45 days' : '28 days (-38%)';
          document.getElementById('kb-b3').style.width = isBefore ? '90%' : '15%';
          document.getElementById('kb-s3').textContent = isBefore ? '€450K+ exposure' : '€450K+ mitigated';
        });
      });
    }

    progModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  document.querySelectorAll('[data-open-program]').forEach((btn) => {
    btn.addEventListener('click', () => openProgram(btn.getAttribute('data-open-program')));
  });

  document.getElementById('prog-prev')?.addEventListener('click', () => {
    openProgram(STORIES[(modalIdx - 1 + STORIES.length) % STORIES.length].id);
  });
  document.getElementById('prog-next')?.addEventListener('click', () => {
    openProgram(STORIES[(modalIdx + 1) % STORIES.length].id);
  });

  const closeAll = () => {
    document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = document.getElementById(`modal-${btn.getAttribute('data-open-modal')}`);
      if (m) {
        m.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => btn.addEventListener('click', closeAll));
  document.querySelectorAll('.modal-backdrop').forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) closeAll();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
    if (!progModal.classList.contains('hidden')) {
      if (e.key === 'ArrowLeft') openProgram(STORIES[(modalIdx - 1 + STORIES.length) % STORIES.length].id);
      if (e.key === 'ArrowRight') openProgram(STORIES[(modalIdx + 1) % STORIES.length].id);
    }
  });

  buildRing();
  renderPipeline();
})();
