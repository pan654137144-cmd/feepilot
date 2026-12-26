(() => {
  // ==========================================
  // PRIVACY-FIRST ANONYMOUS TELEMETRY (ZERO COOKIE)
  // ==========================================
  const TELEMETRY_URL = 'https://m.sellerfeepilot.com/collect';
  const SENT_EVENTS = new Set();
  const TRACK_TIMERS = {};

  function getSessionUtm() {
    const empty = { utm_source: '', utm_medium: '', utm_campaign: '' };
    try {
      const qs = new URLSearchParams(window.location.search || '');
      const s = (qs.get('utm_source') || '').trim().slice(0, 48);
      const m = (qs.get('utm_medium') || '').trim().slice(0, 48);
      const c = (qs.get('utm_campaign') || '').trim().slice(0, 64);
      if (s || m || c) {
        const obj = { utm_source: s, utm_medium: m, utm_campaign: c };
        sessionStorage.setItem('_pf_utm', JSON.stringify(obj));
        return obj;
      }
      const cached = sessionStorage.getItem('_pf_utm');
      if (cached) {
        const p = JSON.parse(cached);
        if (p && typeof p === 'object') {
          return {
            utm_source: p.utm_source || '',
            utm_medium: p.utm_medium || '',
            utm_campaign: p.utm_campaign || '',
          };
        }
      }
    } catch {}
    return empty;
  }

  function trackPilot(eventName, once = true) {
    if (once && SENT_EVENTS.has(eventName)) return;
    const host = (window.location && window.location.hostname) || '';
    const isProd = host === 'sellerfeepilot.com' || host.endsWith('.sellerfeepilot.com');
    const isDebug = (window.location && window.location.search || '').includes('debug_telemetry=1');
    if (!isProd && !isDebug) return;
    if (once) SENT_EVENTS.add(eventName);
    const utm = getSessionUtm();
    const payload = {
      site: 'feepilot',
      path: (window.location && window.location.pathname) || '/',
      event: eventName,
      utm_source: utm.utm_source,
      utm_medium: utm.utm_medium,
      utm_campaign: utm.utm_campaign,
      ref: document.referrer || '',
    };
    if (isDebug && !isProd) {
      window.__pilotTelemetryLog = window.__pilotTelemetryLog || [];
      window.__pilotTelemetryLog.push(payload);
      return;
    }
    try {
      const body = JSON.stringify(payload);
      if (navigator.sendBeacon) {
        navigator.sendBeacon(TELEMETRY_URL, new Blob([body], { type: 'text/plain' }));
      } else {
        fetch(TELEMETRY_URL, { method: 'POST', body, keepalive: true, mode: 'cors' }).catch(() => {});
      }
    } catch {}
  }

  function schedulePilotTrack(eventName, delayMs = 1400) {
    if (SENT_EVENTS.has(eventName)) return;
    clearTimeout(TRACK_TIMERS[eventName]);
    TRACK_TIMERS[eventName] = setTimeout(() => trackPilot(eventName, true), delayMs);
  }

  trackPilot('page_view', true);

  // Center active mobile nav pill cleanly if clipped inside horizontal scroll bar
  const activeNavPill = document.querySelector('.nav-pills a.active');
  if (activeNavPill && typeof activeNavPill.scrollIntoView === 'function') {
    activeNavPill.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'auto' });
  }

  // ==========================================
  // SILKY SCROLL-TRIGGERED REVEAL ENGINE
  // (Homepage + 16 Calculator Pages + 5 Comparison Pages)
  // ==========================================
  function initScrollReveal() {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') return;

    const groups = [
      // First-screen header & toolbar (staggered entrance right on load)
      { selector: '.dash-top', variant: 'reveal-soft', base: 0, step: 0, maxMod: 1, immediate: true },
      { selector: '.toolbar-row', variant: 'reveal-soft', base: 110, step: 0, maxMod: 1, immediate: true },
      { selector: '.section-head', variant: 'reveal-soft', base: 0, step: 90, maxMod: 3 },
      // Homepage first-screen 5 bento cards (unmistakable choreographed wave)
      { selector: '.bento-hero > .bento-card', variant: '', base: 180, step: 120, maxMod: 5, immediate: true },
      // Secondary calculator first-screen left & right cards
      { selector: '.calc-layout > .bento-card', variant: '', base: 180, step: 160, maxMod: 2, immediate: true },
      // Comparison page first-screen inputs & side-by-side cards
      { selector: '.compare-inputs-bar', variant: 'reveal-soft', base: 130, step: 0, maxMod: 1, immediate: true },
      { selector: '.compare-cards-grid > .compare-card', variant: '', base: 240, step: 140, maxMod: 3, immediate: true },
      { selector: '.verdict-box', variant: 'reveal-zoom', base: 0, step: 80, maxMod: 1 },
      // 16 Platform cards (clear left-then-right wave per row)
      { selector: '.platform-grid > .platform-card', variant: '', base: 0, step: 150, maxMod: 2 },
      // Dark promo banner, Horizontal Ranking & Savings carousel
      { selector: '.rank-section', variant: 'reveal-soft', base: 0, step: 0, maxMod: 1 },
      { selector: '.promo-banner', variant: 'reveal-zoom', base: 0, step: 0, maxMod: 1 },
      { selector: '.marquee-section', variant: 'reveal-zoom', base: 0, step: 0, maxMod: 1 },
      // Bottom tables, guides & comparison links
      { selector: '.content-section', variant: '', base: 0, step: 80, maxMod: 2 },
      { selector: '.compare-links-grid > .compare-link-card', variant: '', base: 0, step: 110, maxMod: 3 },
      { selector: '.faq-item', variant: 'reveal-soft', base: 0, step: 95, maxMod: 4 },
      { selector: '.partner-grid > .partner-card', variant: '', base: 0, step: 110, maxMod: 3 },
    ];

    const targets = [];
    const seen = new Set();

    groups.forEach(({ selector, variant, base = 0, step, maxMod, immediate = false }) => {
      const els = Array.from(document.querySelectorAll(selector));
      els.forEach((el, idx) => {
        if (seen.has(el)) return;
        // Skip hidden mobile extra cards until expanded
        if (window.getComputedStyle(el).display === 'none') return;
        seen.add(el);
        const delay = base + (idx % maxMod) * step;
        el.classList.add('reveal-ready');
        if (variant) el.classList.add(variant);
        el.style.setProperty('--reveal-delay', `${delay}ms`);
        el.dataset.revealDelay = String(delay);
        if (immediate) el.dataset.revealImmediate = '1';
        if (el.classList.contains('promo-banner')) {
          el.classList.add('promo-anim-wait');
        }
        targets.push(el);
      });
    });

    if (!targets.length) return;

    // Universal count-up roller for any static/revealed big number text (e.g. "$1,482.50", "+$7.90", "100%", "16", "0.1s")
    function rollTextNumberFromZero(el, duration = 950, startDelay = 120) {
      if (!el || el.dataset.rolledOnce === '1') return;
      const raw = (el.textContent || '').trim();
      const m = raw.match(/^([^0-9-]*)(-?[0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
      if (!m) return;
      const prefix = m[1];
      const numStr = m[2];
      const suffix = m[3];
      const target = parseFloat(numStr.replace(/,/g, ''));
      if (!Number.isFinite(target) || target === 0) return;
      const useComma = numStr.includes(',');
      const decMatch = numStr.match(/\.([0-9]+)$/);
      const decimals = decMatch ? decMatch[1].length : 0;
      el.dataset.rolledOnce = '1';

      const formatVal = (val) => {
        const fixed = val.toFixed(decimals);
        if (!useComma) return `${prefix}${fixed}${suffix}`;
        const parts = fixed.split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return `${prefix}${parts.join('.')}${suffix}`;
      };

      el.textContent = formatVal(0);
      setTimeout(() => {
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4); // Smooth quartic ease-out
          el.textContent = formatVal(target * eased);
          if (t < 1) requestAnimationFrame(tick);
          else el.textContent = raw;
        };
        requestAnimationFrame(tick);
      }, startDelay);
    }

    function revealEl(el) {
      if (el.dataset.revealed === '1') return;
      el.dataset.revealed = '1';
      el.classList.add('is-revealed');
      const delay = parseInt(el.dataset.revealDelay || '0', 10);

      if (el.classList.contains('promo-banner')) {
        el.classList.remove('promo-anim-wait');
        el.classList.add('promo-revealed');
        el.querySelectorAll('.promo-big-num, .promo-stat strong').forEach((n, idx) => {
          rollTextNumberFromZero(n, 1050, delay + 140 + idx * 90);
        });
      }
      if (el.classList.contains('platform-card')) {
        const liveNum = el.querySelector('.live-card-profit strong');
        if (liveNum) rollTextNumberFromZero(liveNum, 860, delay + 120);
      }
      if (el.classList.contains('marquee-section')) {
        const activeBig = el.querySelector('.marquee-card.is-active .marquee-big-num');
        if (activeBig) rollTextNumberFromZero(activeBig, 980, delay + 180);
      }
      if (el.classList.contains('spark-card')) {
        el.querySelectorAll('.spark-svg path.spark-draw-wait').forEach((p) => {
          p.classList.remove('spark-draw-wait');
          p.classList.add('spark-draw-run');
        });
      }
      setTimeout(() => {
        el.classList.remove('reveal-ready', 'reveal-soft', 'reveal-zoom', 'is-revealed');
        el.style.removeProperty('--reveal-delay');
      }, delay + 980);
    }

    // Prepare sparkline stroke self-drawing
    document.querySelectorAll('.spark-card .spark-svg path[fill="none"]').forEach((p) => {
      p.classList.add('spark-draw-wait');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealEl(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.02,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    // Double-rAF so initial hidden state paints first, then first-screen modules immediately play their choreographed wave
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        targets.forEach((el) => {
          if (el.dataset.revealImmediate === '1') {
            revealEl(el);
          } else {
            observer.observe(el);
          }
        });
      });
    });

    // Safety fallback: reveal anything already scrolled past on fast fling
    let scrollTick = null;
    window.addEventListener(
      'scroll',
      () => {
        if (scrollTick) return;
        scrollTick = setTimeout(() => {
          scrollTick = null;
          const vh = window.innerHeight || 800;
          targets.forEach((el) => {
            if (el.dataset.revealed === '1') return;
            const rect = el.getBoundingClientRect();
            if (rect.top < vh - 24) {
              revealEl(el);
              observer.unobserve(el);
            }
          });
        }, 120);
      },
      { passive: true }
    );
  }

  initScrollReveal();

  // ==========================================
  // TOP SCROLL PROGRESS BAR + 3D CARD TILT
  // ==========================================
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    // Subtle 3D tilt on virtual card stack (desktop hover)
    const vWrap = document.querySelector('.virtual-card-wrap');
    if (vWrap && window.innerWidth > 720) {
      const vPurple = vWrap.querySelector('.vcard-purple');
      const vGlass = vWrap.querySelector('.vcard-glass');
      vWrap.addEventListener('mousemove', (e) => {
        const r = vWrap.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        if (vPurple) vPurple.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 7}deg) translate3d(${x * 4}px, ${y * 3}px, 0)`;
        if (vGlass) vGlass.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 9}deg) translate3d(${x * 7}px, ${y * 5}px, 14px)`;
      });
      vWrap.addEventListener('mouseleave', () => {
        if (vPurple) vPurple.style.transform = '';
        if (vGlass) vGlass.style.transform = '';
      });
    }
  }

  // Smooth rolling number helper (syncs with card entrance delay on first paint, rolls smoothly on updates)
  const animTimers = new WeakMap();
  const animDelays = new WeakMap();
  function animateNumber(el, target, formatter, duration = 420) {
    if (!el) return;
    const prevRaf = animTimers.get(el);
    if (prevRaf) cancelAnimationFrame(prevRaf);
    const prevDelay = animDelays.get(el);
    if (prevDelay) clearTimeout(prevDelay);

    if (prefersReducedMotion || duration <= 0 || !Number.isFinite(target)) {
      el.textContent = formatter(target);
      el.dataset.animVal = String(target);
      return;
    }
    const hasPrev = el.dataset.animVal !== undefined;
    const prev = hasPrev ? parseFloat(el.dataset.animVal) : 0;
    const runDuration = hasPrev ? duration : 1050; // Dramatic 0 -> value count-up synced with first-screen entrance
    if (hasPrev && Math.abs(prev - target) < 0.005) {
      el.textContent = formatter(target);
      el.dataset.animVal = String(target);
      return;
    }

    const cardHost = !hasPrev ? el.closest('[data-reveal-delay]') : null;
    const startDelay = cardHost ? parseInt(cardHost.dataset.revealDelay || '0', 10) + 120 : 0;

    const beginRoll = () => {
      el.textContent = formatter(prev);
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / runDuration);
        const eased = 1 - Math.pow(1 - t, 4);
        const cur = prev + (target - prev) * eased;
        el.textContent = formatter(cur);
        if (t < 1) {
          animTimers.set(el, requestAnimationFrame(step));
        } else {
          el.textContent = formatter(target);
          el.dataset.animVal = String(target);
        }
      };
      animTimers.set(el, requestAnimationFrame(step));
    };

    el.dataset.animVal = String(target);
    if (startDelay > 0) {
      el.textContent = formatter(0);
      animDelays.set(el, setTimeout(beginRoll, startDelay));
    } else {
      beginRoll();
    }
  }

  // Smooth sticky shrinking header on scroll (wide hysteresis + cooldown prevents layout-shift flicker)
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    let isCompact = false;
    let lockedUntil = 0;
    const syncHeader = () => {
      const now = performance.now();
      if (now < lockedUntil) return;
      const y = window.scrollY || 0;
      if (!isCompact && y > 140) {
        isCompact = true;
        lockedUntil = now + 340;
        siteHeader.classList.add('is-scrolled');
      } else if (isCompact && y <= 10) {
        isCompact = false;
        lockedUntil = now + 340;
        siteHeader.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', syncHeader, { passive: true });
    syncHeader();
  }

  // ==========================================
  // PROXIMITY SCROLL-SNAP + FLOATING SECTION RAIL
  // ==========================================
  function initSectionRail() {
    if (window.innerWidth <= 1120) return;
    const candidates = [
      { el: document.querySelector('.dash-top'), label: 'Top Overview' },
      { el: document.getElementById('calculators'), label: '16 Platforms' },
      { el: document.querySelector('.promo-banner'), label: '2026 Engine' },
      { el: document.getElementById('savings-carousel'), label: 'Real Savings' },
      { el: document.querySelector('.verdict-box'), label: '2026 Verdict' },
      ...Array.from(document.querySelectorAll('.content-section')).map((sec, idx) => {
        const heading = sec.querySelector('h2, summary');
        const raw = heading ? heading.textContent.trim() : `Section ${idx + 1}`;
        const short =
          /Head-to-Head|Comparisons/i.test(raw) ? 'Comparisons' :
          /Fee Comparison|Fee Schedule|Breakdown/i.test(raw) ? 'Fee Table' :
          /Frequently Asked|FAQ/i.test(raw) ? 'FAQ' :
          /More Free|Related/i.test(raw) ? 'More Tools' :
          raw.slice(0, 16);
        return { el: sec, label: short };
      }),
    ].filter((item) => item.el);

    if (candidates.length < 2) return;

    candidates.forEach((c, idx) => {
      if (idx > 0) c.el.classList.add('snap-anchor');
    });

    const rail = document.createElement('nav');
    rail.className = 'section-rail';
    rail.setAttribute('aria-label', 'Page Sections');

    const btns = candidates.map((c, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `section-rail-btn${idx === 0 ? ' active' : ''}`;
      btn.setAttribute('aria-label', `Jump to ${c.label}`);
      btn.innerHTML = `<span class="section-rail-dot"></span><span class="section-rail-tip">${c.label}</span>`;
      btn.addEventListener('click', () => {
        const top = idx === 0 ? 0 : Math.max(0, c.el.getBoundingClientRect().top + window.scrollY - 96);
        window.scrollTo({ top, behavior: 'smooth' });
      });
      rail.appendChild(btn);
      return btn;
    });

    document.body.appendChild(rail);

    const updateActiveDot = () => {
      const marker = window.scrollY + window.innerHeight * 0.34;
      let activeIdx = 0;
      candidates.forEach((c, idx) => {
        const top = c.el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) activeIdx = idx;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        activeIdx = candidates.length - 1;
      }
      btns.forEach((b, i) => b.classList.toggle('active', i === activeIdx));
    };

    window.addEventListener('scroll', updateActiveDot, { passive: true });
    updateActiveDot();
  }
  initSectionRail();

  // Theme toggle (persisted)
  const themeBtn = document.getElementById('theme-toggle');

  // Mobile keyboard avoidance: smoothly lift focused inputs into upper viewport
  document.addEventListener('focusin', (e) => {
    if (window.innerWidth > 720) return;
    const el = e.target;
    if (!el || (el.tagName !== 'INPUT' && el.tagName !== 'SELECT')) return;
    setTimeout(() => {
      const rect = el.getBoundingClientRect();
      const targetTop = 148; // Right below 113px mobile sticky header, well above keyboard
      if (rect.top > 240 || rect.top < 120) {
        window.scrollTo({
          top: Math.max(0, window.scrollY + rect.top - targetTop),
          behavior: 'smooth',
        });
      }
    }, 260);
  });
  const savedTheme = localStorage.getItem('feepilot_theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  function syncThemeIcon() {
    if (!themeBtn) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
    themeBtn.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  }
  syncThemeIcon();
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('feepilot_theme', next);
      syncThemeIcon();
    });
  }

  function fmtNum(val) {
    return Math.abs(val).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function fmt(val) {
    const sign = val < 0 ? '-' : '';
    return `${sign}$${fmtNum(val)}`;
  }

  // Helper to update the signature 240° Dribbble open arc gauge (r=112, 240 deg arc len = 469.14)
  const ARC_LEN = (240 / 360) * 2 * Math.PI * 112; // ~469.14
  function updateArcGauge(seg1El, seg2El, seg3El, v1, v2, v3) {
    const a = Math.max(0, v1);
    const b = Math.max(0, v2);
    const c = Math.max(0, v3);
    const total = Math.max(a + b + c, 0.01);
    const gap = 16;
    const usable = Math.max(ARC_LEN - gap * 2, 10);

    const l1 = Math.max(8, (a / total) * usable);
    const l2 = Math.max(8, (b / total) * usable);
    const l3 = Math.max(8, (c / total) * usable);

    const applyStrokes = () => {
      if (seg1El) {
        seg1El.setAttribute('stroke-dasharray', `${l1} 800`);
        seg1El.setAttribute('stroke-dashoffset', '0');
      }
      if (seg2El) {
        seg2El.setAttribute('stroke-dasharray', `${l2} 800`);
        seg2El.setAttribute('stroke-dashoffset', `${-(l1 + gap)}`);
      }
      if (seg3El) {
        seg3El.setAttribute('stroke-dasharray', `${l3} 800`);
        seg3El.setAttribute('stroke-dashoffset', `${-(l1 + l2 + gap * 2)}`);
      }
    };

    if (seg1El && !seg1El.dataset.arcInit && !prefersReducedMotion) {
      seg1El.dataset.arcInit = '1';
      [seg1El, seg2El, seg3El].filter(Boolean).forEach((el) => {
        el.setAttribute('stroke-dasharray', '0 800');
        el.setAttribute('stroke-dashoffset', '0');
      });
      const host = seg1El.closest('[data-reveal-delay]');
      const arcDelay = host ? parseInt(host.dataset.revealDelay || '0', 10) + 160 : 120;
      setTimeout(() => requestAnimationFrame(applyStrokes), arcDelay);
    } else {
      applyStrokes();
    }
  }

  const SHARED_MODELS = {
    vinted: { name: 'Vinted', fee: () => 0 },
    shopify: { name: 'Shopify', fee: (p) => p * 0.029 + 0.3 },
    stripe: { name: 'Stripe', fee: (p) => p * 0.029 + 0.3 },
    depop: { name: 'Depop', fee: (p) => p * 0.033 + 0.45 },
    paypal: { name: 'PayPal', fee: (p) => p * 0.0299 + 0.49 },
    temu: { name: 'Temu', fee: (p) => p * 0.05 },
    tiktok: { name: 'TikTok', fee: (p) => p * 0.06 },
    etsy: { name: 'Etsy', fee: (p) => 0.2 + p * 0.095 + 0.25 },
    mercari: { name: 'Mercari', fee: (p) => p * 0.1 },
    whatnot: { name: 'Whatnot', fee: (p) => p * 0.109 + 0.3 },
    stockx: { name: 'StockX', fee: (p) => p * 0.12 },
    grailed: { name: 'Grailed', fee: (p) => p * 0.1249 + 0.49 },
    ebay: { name: 'eBay', fee: (p) => p * 0.136 + (p <= 10 ? 0.3 : 0.4) },
    poshmark: { name: 'Poshmark', fee: (p) => (p < 15 ? 2.95 : p * 0.2) },
    amazon: { name: 'Amazon', fee: (p) => p * 0.15 + 3.22 },
    walmart: { name: 'Walmart', fee: (p) => p * 0.15 + 3.45 },
  };

  // ==========================================
  // LIVE SIDE-BY-SIDE COMPARISON PAGE ENGINE
  // ==========================================
  const compareCfgEl = document.getElementById('compare-config');
  if (compareCfgEl) {
    const cmp = JSON.parse(compareCfgEl.textContent);
    const cPrice = document.getElementById('cmp-price');
    const cCost = document.getElementById('cmp-cost');
    const cShip = document.getElementById('cmp-ship');

    function updateCompare() {
      const price = Math.max(0, parseFloat(cPrice.value) || 0);
      const cost = Math.max(0, parseFloat(cCost.value) || 0);
      const ship = Math.max(0, parseFloat(cShip.value) || 0);
      const totalCost = cost + ship;

      const items = cmp.platformIds.map((id) => {
        const m = SHARED_MODELS[id];
        const fee = price > 0 && m ? m.fee(price) : 0;
        const profit = price - fee - totalCost;
        const margin = price > 0 ? (profit / price) * 100 : 0;
        return { id, fee, profit, margin };
      });

      const maxProfit = Math.max(...items.map((x) => x.profit));
      const minProfit = Math.min(...items.map((x) => x.profit));
      const diff = maxProfit - minProfit;

      items.forEach((item) => {
        const card = document.getElementById(`cmp-card-${item.id}`);
        const pEl = document.getElementById(`cmp-profit-${item.id}`);
        const fEl = document.getElementById(`cmp-fee-${item.id}`);
        const mEl = document.getElementById(`cmp-margin-${item.id}`);
        const bEl = document.getElementById(`cmp-badge-${item.id}`);
        const isWin = item.profit === maxProfit && price > 0;
        if (card) card.classList.toggle('is-winner', isWin);
        if (pEl) animateNumber(pEl, item.profit, fmt, 420);
        if (fEl) fEl.textContent = fmt(item.fee);
        if (mEl) mEl.textContent = `${item.margin.toFixed(1)}%`;
        if (bEl) {
          bEl.style.display = isWin ? 'inline-flex' : 'none';
          bEl.textContent = diff > 0.005 ? `★ Winner · +${fmt(diff)} more` : '★ Tied';
        }
      });
    }

    [cPrice, cCost, cShip].filter(Boolean).forEach((el) => {
      el.addEventListener('input', () => {
        updateCompare();
        schedulePilotTrack('calc_compare_used');
      });
      el.addEventListener('focus', () => el.select());
      const row = el.closest('.account-input-row');
      if (row) {
        row.addEventListener('click', (e) => {
          if (e.target !== el) {
            el.focus();
            el.select();
          }
        });
      }
    });
    updateCompare();
  }

  // ==========================================
  // CENTER-FOCUS SYMMETRICAL SAVINGS CAROUSEL
  // ==========================================
  const carouselTrack = document.getElementById('carousel-track');
  if (carouselTrack) {
    const viewport = carouselTrack.parentElement;
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const section = document.getElementById('savings-carousel');
    const cards = Array.from(carouselTrack.querySelectorAll('.marquee-card'));
    const count = Math.floor(cards.length / 3); // 6 unique cards, tripled for symmetrical center-focus infinite loop
    let index = count; // Start at middle copy so left & right neighbors always peek symmetrically
    let isHovered = false;
    let isSnapping = false;
    let timer = null;

    const dotsWrap = document.getElementById('carousel-dots');
    let dots = [];
    if (dotsWrap) {
      dotsWrap.innerHTML = Array.from({ length: count }, (_, i) =>
        `<button type="button" class="carousel-dot${i === 0 ? ' active' : ''}" aria-label="Slide ${i + 1}"></button>`
      ).join('');
      dots = Array.from(dotsWrap.querySelectorAll('.carousel-dot'));
      dots.forEach((d, i) => {
        d.addEventListener('click', () => {
          index = count + i;
          applyPos(true);
          restartTimer();
        });
      });
    }

    const carouselNumTimers = new WeakMap();
    cards.forEach((c) => {
      const n = c.querySelector('.marquee-big-num');
      if (n) n.dataset.origNum = n.textContent.trim();
    });

    function animateCarouselNumber(card) {
      if (!card || prefersReducedMotion) return;
      const el = card.querySelector('.marquee-big-num');
      if (!el || !el.dataset.origNum) return;
      const raw = el.dataset.origNum;
      const m = raw.match(/^([^0-9-]*)(-?[0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
      if (!m) return;
      const prefix = m[1];
      const numStr = m[2];
      const suffix = m[3];
      const target = parseFloat(numStr.replace(/,/g, ''));
      if (!Number.isFinite(target) || target === 0) return;
      const useComma = numStr.includes(',');
      const decMatch = numStr.match(/\.([0-9]+)$/);
      const decimals = decMatch ? decMatch[1].length : 0;

      const prevRaf = carouselNumTimers.get(el);
      if (prevRaf) cancelAnimationFrame(prevRaf);

      const formatVal = (val) => {
        const fixed = val.toFixed(decimals);
        if (!useComma) return `${prefix}${fixed}${suffix}`;
        const parts = fixed.split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return `${prefix}${parts.join('.')}${suffix}`;
      };

      el.classList.remove('num-pop');
      void el.offsetWidth;
      el.classList.add('num-pop');

      const duration = 840;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        el.textContent = formatVal(target * eased);
        if (t < 1) {
          carouselNumTimers.set(el, requestAnimationFrame(tick));
        } else {
          el.textContent = raw;
        }
      };
      carouselNumTimers.set(el, requestAnimationFrame(tick));
    }

    function applyPos(animate = true) {
      const vpW = viewport.clientWidth;
      const cardW = cards[0] ? cards[0].offsetWidth : 540;
      const gap = 28;
      const step = cardW + gap;
      const centerOffset = (vpW - cardW) / 2;
      const x = centerOffset - index * step;

      carouselTrack.classList.toggle('no-transition', !animate);
      cards.forEach((c, i) => {
        const active = i === index;
        c.classList.toggle('is-active', active);
        if (!active) {
          const n = c.querySelector('.marquee-big-num');
          if (n && n.dataset.origNum) n.textContent = n.dataset.origNum;
        }
      });
      const activeDot = ((index % count) + count) % count;
      dots.forEach((d, i) => d.classList.toggle('active', i === activeDot));
      carouselTrack.style.transform = `translate3d(${x}px, 0, 0)`;

      if (animate && cards[index]) {
        animateCarouselNumber(cards[index]);
      } else if (cards[index]) {
        const n = cards[index].querySelector('.marquee-big-num');
        if (n && n.dataset.origNum) n.textContent = n.dataset.origNum;
      }
    }

    function normalizeIfNeeded() {
      if (index >= count * 2) {
        isSnapping = true;
        setTimeout(() => {
          index -= count;
          applyPos(false);
          void carouselTrack.offsetWidth;
          isSnapping = false;
        }, 740);
      } else if (index < count) {
        isSnapping = true;
        setTimeout(() => {
          index += count;
          applyPos(false);
          void carouselTrack.offsetWidth;
          isSnapping = false;
        }, 740);
      }
    }

    function goNext() {
      if (isSnapping) return;
      index += 1;
      applyPos(true);
      normalizeIfNeeded();
    }

    function goPrev() {
      if (isSnapping) return;
      index -= 1;
      applyPos(true);
      normalizeIfNeeded();
    }

    function restartTimer() {
      clearInterval(timer);
      timer = setInterval(() => {
        if (!isHovered) goNext();
      }, 3800);
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goNext();
        restartTimer();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goPrev();
        restartTimer();
      });
    }
    if (section) {
      section.addEventListener('mouseenter', () => { isHovered = true; });
      section.addEventListener('mouseleave', () => { isHovered = false; });
    }

    // Native mobile touch swipe support
    let touchStartX = 0;
    let touchStartY = 0;
    viewport.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    viewport.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goNext();
        else goPrev();
        restartTimer();
      }
    }, { passive: true });

    // Mobile collapsible secondary insights entry
    const insightsBtn = document.getElementById('mobile-insights-toggle');
    const bentoHero = document.querySelector('.bento-hero');
    if (insightsBtn && bentoHero) {
      insightsBtn.addEventListener('click', () => {
        const open = bentoHero.classList.toggle('show-extra');
        insightsBtn.setAttribute('aria-expanded', String(open));
        insightsBtn.querySelector('span:first-child').textContent = open
          ? 'Hide Extra Charts'
          : 'More Profit Charts & Spread';
        insightsBtn.classList.toggle('is-open', open);
      });
    }

    // Collapse heavy fee comparison table by default on small mobile screens
    const mobileFold = document.querySelector('.mobile-fold-table');
    if (mobileFold && window.innerWidth <= 720) {
      mobileFold.removeAttribute('open');
    }

    window.addEventListener('resize', () => applyPos(false));

    applyPos(false);
    restartTimer();
  }

  // ==========================================
  // CROSS-PAGE SHARED ORDER STATE (sessionStorage)
  // ==========================================
  const ORDER_STORE_KEY = 'feepilot_order_v1';
  function readSharedOrder() {
    try {
      const raw = sessionStorage.getItem(ORDER_STORE_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (!obj || typeof obj.price !== 'number') return null;
      return obj;
    } catch {
      return null;
    }
  }
  function writeSharedOrder(data) {
    try {
      sessionStorage.setItem(ORDER_STORE_KEY, JSON.stringify({ ...data, updatedAt: Date.now() }));
    } catch {}
  }
  function clearSharedOrder() {
    try {
      sessionStorage.removeItem(ORDER_STORE_KEY);
    } catch {}
  }

  // ==========================================
  // HOMEPAGE DRIBBBLE BENTO LIVE DASHBOARD
  // ==========================================
  const homePriceEl = document.getElementById('home-price');
  if (homePriceEl) {
    const homeCostEl = document.getElementById('home-cost');
    const homeShipEl = document.getElementById('home-ship');

    const MODELS = [
      { id: 'vinted', name: 'Vinted', slug: 'vinted-fee-calculator', color: '#09b1ba', group: 'resale', typeLabel: 'Resale', zeroSellerFee: true, fee: () => 0 },
      { id: 'shopify', name: 'Shopify', slug: 'shopify-fee-calculator', color: '#5e8e3e', group: 'marketplace', typeLabel: 'Own Store', fee: (p) => p * 0.029 + 0.3 },
      { id: 'stripe', name: 'Stripe', slug: 'stripe-fee-calculator', color: '#635bff', group: 'payment', typeLabel: 'Payments', fee: (p) => p * 0.029 + 0.3 },
      { id: 'depop', name: 'Depop', slug: 'depop-fee-calculator', color: '#ff2300', group: 'resale', typeLabel: 'Resale', fee: (p) => p * 0.033 + 0.45 },
      { id: 'paypal', name: 'PayPal', slug: 'paypal-fee-calculator', color: '#003087', group: 'payment', typeLabel: 'Payments', fee: (p) => p * 0.0299 + 0.49 },
      { id: 'temu', name: 'Temu Seller', slug: 'temu-seller-fee-calculator', color: '#fb7701', group: 'marketplace', typeLabel: 'Marketplace', fee: (p) => p * 0.05 },
      { id: 'tiktok', name: 'TikTok Shop', slug: 'tiktok-shop-fee-calculator', color: '#0b0e14', group: 'marketplace', typeLabel: 'Marketplace', fee: (p) => p * 0.06 },
      { id: 'etsy', name: 'Etsy', slug: 'etsy-fee-calculator', color: '#f1641e', group: 'marketplace', typeLabel: 'Marketplace', fee: (p) => 0.2 + p * 0.095 + 0.25 },
      { id: 'mercari', name: 'Mercari', slug: 'mercari-fee-calculator', color: '#4dc9ff', group: 'resale', typeLabel: 'Resale', fee: (p) => p * 0.1 },
      { id: 'whatnot', name: 'Whatnot', slug: 'whatnot-fee-calculator', color: '#eab308', group: 'resale', typeLabel: 'Resale', fee: (p) => p * 0.109 + 0.3 },
      { id: 'stockx', name: 'StockX', slug: 'stockx-fee-calculator', color: '#006340', group: 'resale', typeLabel: 'Resale', fee: (p) => p * 0.12 },
      { id: 'grailed', name: 'Grailed', slug: 'grailed-fee-calculator', color: '#111827', group: 'resale', typeLabel: 'Resale', fee: (p) => p * 0.1249 + 0.49 },
      { id: 'ebay', name: 'eBay', slug: 'ebay-fee-calculator', color: '#0064d2', group: 'marketplace', typeLabel: 'Marketplace', fee: (p) => p * 0.136 + (p <= 10 ? 0.3 : 0.4) },
      { id: 'poshmark', name: 'Poshmark', slug: 'poshmark-fee-calculator', color: '#7f0353', group: 'resale', typeLabel: 'Resale', fee: (p) => (p < 15 ? 2.95 : p * 0.2) },
      { id: 'amazon', name: 'Amazon FBA', slug: 'amazon-fba-fee-calculator', color: '#ff9900', group: 'marketplace', typeLabel: 'Marketplace', fee: (p) => p * 0.15 + 3.22 },
      { id: 'walmart', name: 'Walmart WFS', slug: 'walmart-seller-fee-calculator', color: '#0071dc', group: 'marketplace', typeLabel: 'Marketplace', fee: (p) => p * 0.15 + 3.45 },
    ];

    let activeScope = 'marketplace';
    const SCOPE_LABELS = {
      marketplace: '7 marketplaces',
      resale: '7 resale apps',
      payment: '2 payment processors',
      all: '16 platforms',
    };
    const RANK_TITLES = {
      marketplace: 'Profit by marketplace',
      resale: 'Profit by resale platform',
      payment: 'Profit by payment processor',
      all: 'Profit across all 16 platforms',
    };
    const RANK_LOSS_TITLES = {
      marketplace: 'Estimated results by marketplace',
      resale: 'Estimated results by resale platform',
      payment: 'Estimated results by payment processor',
      all: 'Estimated results across all 16 platforms',
    };

    // Restore user's shared order parameters if returning from another page
    const restored = readSharedOrder();
    if (restored) {
      homePriceEl.value = restored.price;
      homeCostEl.value = restored.cost;
      homeShipEl.value = restored.ship;
      if (restored.scope && SCOPE_LABELS[restored.scope]) {
        activeScope = restored.scope;
        document.querySelectorAll('.home-scope').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-scope') === activeScope);
        });
      }
      document.querySelectorAll('.home-preset').forEach((b) => {
        const bp = parseFloat(b.getAttribute('data-price'));
        const bc = parseFloat(b.getAttribute('data-cost'));
        b.classList.toggle('active', Math.abs(bp - restored.price) < 0.01 && Math.abs(bc - restored.cost) < 0.01);
      });
    }

    function updateHomeBento(persist = false) {
      const price = Math.max(0, parseFloat(homePriceEl.value) || 0);
      const cost = Math.max(0, parseFloat(homeCostEl.value) || 0);
      const ship = Math.max(0, parseFloat(homeShipEl.value) || 0);
      const totalCost = cost + ship;

      if (persist) {
        writeSharedOrder({ price, cost, ship, scope: activeScope });
        schedulePilotTrack('calc_used');
      }

      const allResults = MODELS.map((m) => {
        const fee = price > 0 ? m.fee(price) : 0;
        const profit = price - fee - totalCost;
        const margin = price > 0 ? (profit / price) * 100 : 0;
        return { ...m, fee, profit, margin };
      }).sort((a, b) => b.profit - a.profit);

      const results =
        activeScope === 'all'
          ? allResults
          : allResults.filter((m) => m.group === activeScope);

      const scopePill = document.getElementById('home-scope-pill');
      if (scopePill) scopePill.textContent = SCOPE_LABELS[activeScope] || '16 platforms';

      const best = results[0];
      const worst = results[results.length - 1];
      const savings = best.profit - worst.profit;

      // Update virtual card & summary (with explicit loss warning state when best.profit < 0)
      const vcardWrap = document.querySelector('.virtual-card-wrap');
      const vcardTopLbl = document.querySelector('.vcard-top span');
      const vcardProfit = document.getElementById('vcard-profit');
      const vcardMargin = document.getElementById('vcard-margin');
      const vcardBreakdown = document.getElementById('vcard-breakdown');
      const vcardBestName = document.getElementById('vcard-best-name');
      const vcardBestRank = document.getElementById('vcard-best-rank');
      const vcardBestIcon = document.getElementById('vcard-best-icon');
      const homeGrossOut = document.getElementById('home-gross-out');
      const homeBestCta = document.getElementById('home-best-cta');
      const homeBestCtaText = document.getElementById('home-best-cta-text');
      const bentoCmpTitle = document.getElementById('bento-cmp-title');
      const bentoBestDesc = document.getElementById('bento-best-desc');
      const homeGaugeCenter = document.querySelector('.gauge-card .gauge-center');
      const homeGaugeSub = document.querySelector('.gauge-card .gauge-sub');
      const shortWinName = best.name.replace(' FBA', '').replace(' WFS', '').replace(' Seller', '').replace(' Shop', '');
      const isLoss = best.profit < 0;

      if (vcardWrap) vcardWrap.classList.toggle('is-loss', isLoss);
      if (vcardTopLbl) vcardTopLbl.textContent = isLoss ? '⚠ ESTIMATED LOSS' : 'HIGHEST EST. NET';
      if (homeBestCta) homeBestCta.setAttribute('href', `/${best.slug}/`);
      if (homeBestCtaText) {
        homeBestCtaText.textContent = isLoss
          ? `Adjust pricing on ${shortWinName}`
          : `Open full ${shortWinName} breakdown`;
      }
      if (bentoCmpTitle) bentoCmpTitle.textContent = isLoss ? 'Loss comparison' : 'Profit comparison';
      if (bentoBestDesc) {
        bentoBestDesc.innerHTML = isLoss
          ? 'Lowest est. loss<br/>under assumptions'
          : 'Highest est. profit<br/>under assumptions';
      }
      if (vcardProfit) animateNumber(vcardProfit, best.profit, fmt, 360);
      if (vcardMargin) animateNumber(vcardMargin, best.margin, (v) => `${v.toFixed(1)}%`, 360);
      if (vcardBreakdown) {
        const feeText = best.fee <= 0.004 ? 'No fee' : `Fees ${fmt(best.fee)}`;
        vcardBreakdown.textContent = `${feeText} · Costs ${fmt(totalCost)}`;
      }
      if (vcardBestName) vcardBestName.textContent = shortWinName;
      if (vcardBestRank) vcardBestRank.textContent = isLoss ? `Lowest loss` : `#1 of ${results.length}`;
      if (homeGaugeCenter) homeGaugeCenter.classList.toggle('is-loss', isLoss);
      if (homeGaugeSub) homeGaugeSub.textContent = isLoss ? 'Est. net loss' : 'Est. net profit';
      if (vcardBestIcon) {
        const iconsEl = document.getElementById('platform-icons-data');
        if (iconsEl) {
          try {
            const iconMap = JSON.parse(iconsEl.textContent);
            const ico = iconMap[best.id];
            if (ico) {
              vcardBestIcon.style.background = ico.bg;
              vcardBestIcon.innerHTML = ico.svg;
            }
          } catch {}
        }
      }
      if (homeGrossOut) animateNumber(homeGrossOut, best.profit, fmt, 320);

      // Update middle-top 3 bar columns (Best, Mid, Highest-fee comparison)
      const bestTopVal = document.getElementById('bento-best-val');
      if (bestTopVal) {
        const bestCurr = bestTopVal.previousElementSibling;
        if (bestCurr && bestCurr.classList.contains('currency')) bestCurr.textContent = best.profit < 0 ? '-$' : '$';
        animateNumber(bestTopVal, Math.abs(best.profit), fmtNum, 360);
      }
      const top3 =
        results.length >= 3
          ? [results[0], results[Math.floor(results.length / 2)], results[results.length - 1]]
          : results.slice(0, 3);
      const maxP = Math.max(...top3.map((x) => Math.max(x.profit, 1)), 1);
      [0, 1, 2].forEach((i) => {
        const valEl = document.getElementById(`col-val-${i}`);
        const barEl = document.getElementById(`col-bar-${i}`);
        const lblEl = document.getElementById(`col-lbl-${i}`);
        const colWrap = barEl ? barEl.closest('.bar-col') : null;
        const item = top3[i];
        if (!item) {
          if (colWrap) colWrap.hidden = true;
          return;
        }
        if (colWrap) colWrap.hidden = false;
        if (valEl) valEl.textContent = fmt(item.profit);
        if (lblEl) lblEl.textContent = item.name.replace(' FBA', '').replace(' WFS', '').replace(' Seller', '').replace(' Shop', '');
        if (barEl) {
          const h = Math.max(24, Math.round((Math.max(0, item.profit) / maxP) * 78));
          if (!barEl.dataset.barInit && !prefersReducedMotion) {
            barEl.dataset.barInit = '1';
            barEl.style.height = '8px';
            const host = barEl.closest('[data-reveal-delay]');
            const barDelay = (host ? parseInt(host.dataset.revealDelay || '0', 10) : 200) + 160 + i * 90;
            setTimeout(() => { barEl.style.height = `${h}px`; }, barDelay);
          } else {
            barEl.style.height = `${h}px`;
          }
        }
      });

      // Update right-top 240° Open Arc Gauge
      const gaugeVal = document.getElementById('home-gauge-val');
      if (gaugeVal) {
        const gCurr = gaugeVal.previousElementSibling;
        if (gCurr && gCurr.classList.contains('currency')) gCurr.textContent = best.profit < 0 ? '-$' : '$';
        animateNumber(gaugeVal, Math.abs(best.profit), fmtNum, 380);
      }
      updateArcGauge(
        document.getElementById('home-arc-1'),
        document.getElementById('home-arc-2'),
        document.getElementById('home-arc-3'),
        best.profit,
        best.fee,
        totalCost
      );

      // Update bottom-middle Average Margin + real Margin Range Meter
      const avgMargin = results.reduce((s, r) => s + r.margin, 0) / results.length;
      const minMargin = worst.margin;
      const maxMargin = best.margin;
      const avgMarginEl = document.getElementById('home-avg-margin');
      const avgBadgeEl = document.getElementById('home-avg-badge');
      if (avgMarginEl) animateNumber(avgMarginEl, avgMargin, (v) => `${v.toFixed(1)}%`, 360);
      if (avgBadgeEl) {
        avgBadgeEl.textContent = isLoss
          ? `Smallest loss ${maxMargin.toFixed(1)}%`
          : `↑ Best ${maxMargin.toFixed(1)}%`;
      }

      const clampPct = (v) => Math.max(0, Math.min(100, v));
      const rangeFill = document.getElementById('margin-range-fill');
      const avgDot = document.getElementById('margin-avg-dot');
      const minLbl = document.getElementById('margin-min-lbl');
      const maxLbl = document.getElementById('margin-max-lbl');
      if (rangeFill && avgDot) {
        const lo = clampPct(minMargin);
        const hi = clampPct(maxMargin);
        rangeFill.style.left = `${lo}%`;
        rangeFill.style.width = `${Math.max(4, hi - lo)}%`;
        avgDot.style.left = `${clampPct(avgMargin)}%`;
      }
      if (minLbl) minLbl.textContent = `Low ${minMargin.toFixed(1)}%`;
      if (maxLbl) maxLbl.textContent = `High ${maxMargin.toFixed(1)}%`;

      // Update bottom-right Fee Spread Saved + real 2-bar fee spread visual
      const violetSaveEl = document.getElementById('home-violet-save');
      const violetDescEl = document.getElementById('home-violet-desc');
      const shortBest = best.name.replace(' FBA', '').replace(' WFS', '').replace(' Seller', '').replace(' Shop', '');
      const shortWorst = worst.name.replace(' FBA', '').replace(' WFS', '').replace(' Seller', '').replace(' Shop', '');
      if (violetSaveEl) animateNumber(violetSaveEl, savings, fmt, 360);
      if (violetDescEl) violetDescEl.textContent = `${shortBest} vs ${shortWorst}`;

      const spreadMaxFee = Math.max(worst.fee, best.fee, 0.01);
      const sLblBest = document.getElementById('spread-lbl-best');
      const sLblWorst = document.getElementById('spread-lbl-worst');
      const sFillBest = document.getElementById('spread-fill-best');
      const sFillWorst = document.getElementById('spread-fill-worst');
      const sFeeBest = document.getElementById('spread-fee-best');
      const sFeeWorst = document.getElementById('spread-fee-worst');
      if (sLblBest) sLblBest.textContent = shortBest;
      if (sLblWorst) sLblWorst.textContent = shortWorst;
      if (sFeeBest) sFeeBest.textContent = fmt(best.fee);
      if (sFeeWorst) sFeeWorst.textContent = fmt(worst.fee);
      if (sFillBest) sFillBest.style.width = `${Math.max(6, Math.round((best.fee / spreadMaxFee) * 100))}%`;
      if (sFillWorst) sFillWorst.style.width = `${Math.max(10, Math.round((worst.fee / spreadMaxFee) * 100))}%`;

      // Update decision-ready Horizontal Profit Ranking Bar Chart
      const rankTitleEl = document.getElementById('rank-title');
      const rankAssumpEl = document.getElementById('rank-assumptions');
      const rankListEl = document.getElementById('profit-rank-list');
      if (rankTitleEl) {
        rankTitleEl.textContent = isLoss
          ? (RANK_LOSS_TITLES[activeScope] || 'Estimated results by marketplace')
          : (RANK_TITLES[activeScope] || 'Profit by marketplace');
      }
      if (rankAssumpEl) {
        const scopeNote =
          activeScope === 'all'
            ? ' · Platforms offer different services. Compare fee impact, not traffic or sales potential.'
            : ' · excl. optional ads & monthly plans';
        rankAssumpEl.textContent = `Based on ${fmt(price)} sale · ${fmt(cost)} COGS · ${fmt(ship)} ship${scopeNote}`;
      }
      if (rankListEl) {
        const maxAbsProfit = Math.max(...results.map((r) => Math.max(Math.abs(r.profit), 0)), 1);
        rankListEl.innerHTML = results
          .map((r, idx) => {
            const pct = Math.max(6, Math.round((Math.abs(r.profit) / maxAbsProfit) * 100));
            const isNeg = r.profit < 0;
            const isTop = idx === 0 && !isNeg;
            const typeSlug = (r.typeLabel || 'Marketplace').toLowerCase().replace(/\s+/g, '-');
            const feeTag = r.fee <= 0.004 ? 'No fee' : `−${fmt(r.fee)} fee`;
            return `<a class="rank-row${isTop ? ' is-top' : ''}${isNeg ? ' is-neg' : ''}" href="/${r.slug}/">
              <span class="rank-pos">${String(idx + 1).padStart(2, '0')}</span>
              <span class="rank-identity">
                <span class="rank-name"><span class="rank-dot" style="background:${r.color}"></span>${r.name}</span>
                <span class="rank-type type-${typeSlug}">${r.typeLabel}</span>
              </span>
              <div class="rank-bar-track"><div class="rank-bar-fill" style="width:${pct}%"></div></div>
              <div class="rank-metrics">
                <strong class="rank-profit">${fmt(r.profit)}</strong>
                <span class="rank-meta">${r.margin.toFixed(1)}% · ${feeTag}</span>
              </div>
            </a>`;
          })
          .join('');
      }

      // Update live profit preview inside all 16 platform cards below
      allResults.forEach((r) => {
        const el = document.getElementById(`card-live-${r.id}`);
        if (el) el.textContent = fmt(r.profit);
      });
    }

    document.querySelectorAll('.home-scope').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.home-scope').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeScope = btn.getAttribute('data-scope') || 'marketplace';
        updateHomeBento(true);
      });
    });

    document.querySelectorAll('.home-preset').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.home-preset').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        homePriceEl.value = btn.getAttribute('data-price');
        homeCostEl.value = btn.getAttribute('data-cost');
        updateHomeBento(true);
      });
    });

    [homePriceEl, homeCostEl, homeShipEl].forEach((el) => {
      el.addEventListener('input', () => updateHomeBento(true));
      el.addEventListener('focus', () => el.select());
      const row = el.closest('.account-input-row');
      if (row) {
        row.addEventListener('click', (e) => {
          if (e.target !== el) {
            el.focus();
            el.select();
          }
        });
      }
    });
    updateHomeBento(false);
  }

  // ==========================================
  // DEDICATED PLATFORM CALCULATOR PAGE
  // ==========================================
  const cfgEl = document.getElementById('platform-config');
  if (!cfgEl) return;

  const platform = JSON.parse(cfgEl.textContent);

  const salePriceEl = document.getElementById('sale-price');
  const shippingChargedEl = document.getElementById('shipping-charged');
  const itemCostEl = document.getElementById('item-cost');
  const shippingCostEl = document.getElementById('shipping-cost');
  const extraPercentEl = document.getElementById('extra-percent');
  const categoryEl = document.getElementById('category');
  const targetProfitEl = document.getElementById('target-profit');

  const gaugeValEl = document.getElementById('calc-gauge-val');
  const marginEl = document.getElementById('kpi-margin');
  const roiEl = document.getElementById('kpi-roi');
  const totalFeesKpiEl = document.getElementById('kpi-fees');
  const breakdownList = document.getElementById('breakdown-list');
  const reverseResultEl = document.getElementById('reverse-result');

  const copyBtn = document.getElementById('copy-summary-btn');
  const resetBtn = document.getElementById('reset-btn');

  function num(el) {
    const v = parseFloat(el?.value);
    return Number.isFinite(v) && v >= 0 ? v : 0;
  }

  function getSelectedCategory() {
    const id = categoryEl ? categoryEl.value : platform.categories[0].id;
    return platform.categories.find((c) => c.id === id) || platform.categories[0];
  }

  function getCategoryCurrency(cat) {
    return (cat && cat.currency) || '$';
  }

  function getCategoryCurrencyCode(cat) {
    return (cat && cat.currencyCode) || 'USD';
  }

  function formatWithSym(val, sym) {
    const sign = val < 0 ? '-' : '';
    return `${sign}${sym}${fmtNum(val)}`;
  }

  function computeFees(salePrice, shippingCharged, extraPct, cat) {
    const gross = salePrice + shippingCharged;
    const sym = getCategoryCurrency(cat);
    const platformLines = [];
    const optionalLines = [];

    if (platform.id === 'tiktok') {
      const referral = gross * cat.rate;
      const affiliate = gross * (extraPct / 100);
      platformLines.push({ label: `Referral Fee (${(cat.rate * 100).toFixed(1)}%)`, amount: referral });
      if (affiliate > 0) optionalLines.push({ label: `Affiliate Commission (${extraPct}%)`, amount: affiliate });
    } else if (platform.id === 'etsy') {
      const listing = 0.2;
      const transaction = gross * 0.065;
      const processing = gross * cat.rate + (cat.fixed || 0.25);
      const offsite = gross * (extraPct / 100);
      platformLines.push({ label: sym === '$' ? 'Listing Fee' : 'Listing Fee ($0.20 USD eq.)', amount: listing });
      platformLines.push({ label: 'Transaction Fee (6.5%)', amount: transaction });
      platformLines.push({
        label: `Payment Processing (${(cat.rate * 100).toFixed(1)}% + ${sym}${(cat.fixed || 0.25).toFixed(2)})`,
        amount: processing,
      });
      if (offsite > 0) optionalLines.push({ label: `Offsite Ads (${extraPct}%)`, amount: offsite });
    } else if (platform.id === 'ebay') {
      const fixed = gross <= 10 ? 0.3 : (cat.fixed || 0.4);
      const fvf = gross * cat.rate;
      const promoted = gross * (extraPct / 100);
      platformLines.push({ label: `Final Value Fee (${(cat.rate * 100).toFixed(2)}%)`, amount: fvf });
      platformLines.push({ label: 'Per-Order Fixed Fee', amount: fixed });
      if (promoted > 0) optionalLines.push({ label: `Promoted Listing Ad (${extraPct}%)`, amount: promoted });
    } else if (platform.id === 'depop') {
      const selling = cat.id === 'other' ? gross * 0.1 : 0;
      const procRate = cat.id === 'other' ? 0.033 : cat.rate;
      const processing = gross * procRate + (cat.fixed || 0.45);
      const boost = gross * (extraPct / 100);
      const regionTag = cat.id === 'uk' ? 'UK' : cat.id === 'us' ? 'US' : 'Other';
      platformLines.push({ label: selling > 0 ? 'Selling Fee (10%)' : `Selling Fee (0% · ${regionTag})`, amount: selling });
      platformLines.push({
        label: `Depop Payments (${(procRate * 100).toFixed(1)}% + ${sym}${(cat.fixed || 0.45).toFixed(2)})`,
        amount: processing,
      });
      if (boost > 0) optionalLines.push({ label: `Boosted Listing Fee (${extraPct}%)`, amount: boost });
    } else if (platform.id === 'whatnot') {
      const commission = salePrice * cat.rate;
      const processing = gross * (cat.procRate || 0.029) + (cat.fixed || 0.3);
      const promo = gross * (extraPct / 100);
      platformLines.push({ label: `Whatnot Commission (${(cat.rate * 100).toFixed(0)}%)`, amount: commission });
      platformLines.push({
        label: `Payment Processing (2.9% + $${(cat.fixed || 0.3).toFixed(2)})`,
        amount: processing,
      });
      if (promo > 0) optionalLines.push({ label: `Promo / Giveaway (${extraPct}%)`, amount: promo });
    } else if (platform.id === 'paypal') {
      const baseFee = gross * cat.rate + (cat.fixed || 0.49);
      const intl = gross * (extraPct / 100);
      platformLines.push({
        label: `PayPal Fee (${(cat.rate * 100).toFixed(2)}% + $${(cat.fixed || 0.49).toFixed(2)})`,
        amount: baseFee,
      });
      if (intl > 0) optionalLines.push({ label: `International / FX Fee (${extraPct}%)`, amount: intl });
    } else if (platform.id === 'poshmark') {
      const threshold = cat.id === 'ca' ? 20 : 15;
      const comm = salePrice > 0 ? (salePrice < threshold ? (cat.flatUnder15 || 2.95) : salePrice * cat.rate) : 0;
      const extra = gross * (extraPct / 100);
      platformLines.push({
        label: salePrice < threshold ? `Flat Commission (< ${sym}${threshold})` : `Poshmark Commission (20%)`,
        amount: comm,
      });
      if (extra > 0) optionalLines.push({ label: `Promoted / Offer Buffer (${extraPct}%)`, amount: extra });
    } else if (platform.id === 'mercari') {
      const comm = gross * cat.rate;
      const extra = gross * (extraPct / 100);
      platformLines.push({ label: `Mercari Selling Fee (${(cat.rate * 100).toFixed(0)}%)`, amount: comm });
      if (extra > 0) optionalLines.push({ label: `Offer / Promote Cost (${extraPct}%)`, amount: extra });
    } else if (platform.id === 'vinted') {
      const extra = gross * (extraPct / 100);
      platformLines.push({ label: 'Vinted Selling Fee (0%)', amount: 0 });
      if (extra > 0) optionalLines.push({ label: `Bundle / Bump Buffer (${extraPct}%)`, amount: extra });
    } else if (platform.id === 'shopify') {
      const proc = gross > 0 ? gross * cat.rate + (cat.fixed || 0.3) : 0;
      const ads = gross * (extraPct / 100);
      platformLines.push({
        label: `Shopify Payments (${(cat.rate * 100).toFixed(1)}% + $${(cat.fixed || 0.3).toFixed(2)})`,
        amount: proc,
      });
      if (ads > 0) optionalLines.push({ label: `Ad Spend / Marketing (${extraPct}%)`, amount: ads });
    } else if (platform.id === 'amazon') {
      const ref = gross * cat.rate;
      const fba = gross > 0 ? (cat.fixed || 0) : 0;
      const ppc = gross * (extraPct / 100);
      platformLines.push({ label: `Amazon Referral (${(cat.rate * 100).toFixed(0)}%)`, amount: ref });
      if (fba > 0) platformLines.push({ label: 'FBA Fulfillment Fee', amount: fba });
      if (ppc > 0) optionalLines.push({ label: `Amazon PPC Ads (${extraPct}%)`, amount: ppc });
    } else if (platform.id === 'stripe') {
      let baseFee = gross > 0 ? gross * cat.rate + (cat.fixed || 0) : 0;
      if (cat.cap && baseFee > cat.cap) baseFee = cat.cap;
      const intl = gross * (extraPct / 100);
      platformLines.push({
        label: `Stripe Fee (${(cat.rate * 100).toFixed(1)}%${cat.fixed ? ` + ${sym}${cat.fixed.toFixed(2)}` : ''})`,
        amount: baseFee,
      });
      if (intl > 0) optionalLines.push({ label: `International / FX Fee (${extraPct}%)`, amount: intl });
    } else if (platform.id === 'stockx') {
      const tx = salePrice * cat.rate;
      const proc = salePrice * (cat.procRate || 0.03);
      const extra = salePrice * (extraPct / 100);
      platformLines.push({ label: `StockX Transaction (${(cat.rate * 100).toFixed(1)}%)`, amount: tx });
      platformLines.push({ label: 'Payment Processing (3.0%)', amount: proc });
      if (extra > 0) optionalLines.push({ label: `Extra Buffer (${extraPct}%)`, amount: extra });
    } else if (platform.id === 'grailed') {
      const comm = gross * cat.rate;
      const proc = gross > 0 ? gross * (cat.procRate || 0.0349) + (cat.fixed || 0.49) : 0;
      const extra = gross * (extraPct / 100);
      platformLines.push({ label: 'Grailed Commission (9.0%)', amount: comm });
      platformLines.push({
        label: `Payment Processing (${((cat.procRate || 0.0349) * 100).toFixed(2)}% + $${(cat.fixed || 0.49).toFixed(2)})`,
        amount: proc,
      });
      if (extra > 0) optionalLines.push({ label: `Offer / Bump Buffer (${extraPct}%)`, amount: extra });
    } else if (platform.id === 'temu') {
      const comm = gross * cat.rate;
      const extra = gross * (extraPct / 100);
      platformLines.push({ label: `Temu Commission (${(cat.rate * 100).toFixed(0)}%)`, amount: comm });
      if (extra > 0) optionalLines.push({ label: `Promo / Ad Spend (${extraPct}%)`, amount: extra });
    } else if (platform.id === 'walmart') {
      const ref = gross * cat.rate;
      const wfs = gross > 0 ? (cat.fixed || 0) : 0;
      const ads = gross * (extraPct / 100);
      platformLines.push({ label: `Walmart Referral (${(cat.rate * 100).toFixed(0)}%)`, amount: ref });
      if (wfs > 0) platformLines.push({ label: 'WFS Fulfillment Fee', amount: wfs });
      if (ads > 0) optionalLines.push({ label: `Walmart Connect Ads (${extraPct}%)`, amount: ads });
    }

    const platformFees = platformLines.reduce((s, l) => s + l.amount, 0);
    const optionalFees = optionalLines.reduce((s, l) => s + l.amount, 0);
    const totalFees = platformFees + optionalFees;

    return { gross, platformFees, optionalFees, totalFees, platformLines, optionalLines };
  }

  function solveTargetPrice(targetProfit, shippingCharged, itemCost, shippingCost, extraPct, cat) {
    let low = 0;
    let high = 100000;
    for (let i = 0; i < 45; i++) {
      const mid = (low + high) / 2;
      const { gross, totalFees } = computeFees(mid, shippingCharged, extraPct, cat);
      const net = gross - totalFees - itemCost - shippingCost;
      if (net < targetProfit) low = mid;
      else high = mid;
    }
    return high;
  }

  // Inherit shared Dashboard order parameters seamlessly (fixes homepage -> calculator discontinuity)
  const syncBanner = document.getElementById('sync-banner');
  const syncBannerMsg = document.getElementById('sync-banner-msg');
  const syncApplyAds = document.getElementById('sync-apply-ads');
  const syncResetBtn = document.getElementById('sync-reset-btn');
  const initCat = getSelectedCategory();
  const sharedOrder = getCategoryCurrency(initCat) === '$' ? readSharedOrder() : null;

  if (sharedOrder) {
    salePriceEl.value = sharedOrder.price;
    if (shippingChargedEl) shippingChargedEl.value = 0;
    itemCostEl.value = sharedOrder.cost;
    shippingCostEl.value = sharedOrder.ship;
    const defaultAds = Number(platform.defaults.extraPercent) || 0;
    if (extraPercentEl) extraPercentEl.value = 0;

    if (syncBanner && syncBannerMsg) {
      const adsNote = defaultAds > 0 ? ` · Optional ads set to 0% to match homepage` : '';
      syncBannerMsg.textContent = `Synced from Dashboard (${fmt(sharedOrder.price)} sale · ${fmt(sharedOrder.cost)} COGS · ${fmt(sharedOrder.ship)} ship)${adsNote}`;
      syncBanner.hidden = false;
      if (syncApplyAds && defaultAds > 0) {
        syncApplyAds.textContent = `Apply typical ${defaultAds}% ${platform.defaults.extraLabel.replace(/\s*\(%\)\s*/i, '')}`;
        syncApplyAds.hidden = false;
        syncApplyAds.addEventListener('click', () => {
          extraPercentEl.value = defaultAds;
          syncApplyAds.hidden = true;
          syncBannerMsg.textContent = `Synced from Dashboard (${fmt(sharedOrder.price)} sale · ${fmt(sharedOrder.cost)} COGS · ${fmt(sharedOrder.ship)} ship) · Added ${defaultAds}% typical ads`;
          recalculate();
          schedulePilotTrack('calc_used');
        });
      }
    }
  }

  function resetToPlatformDefaults() {
    clearSharedOrder();
    salePriceEl.value = platform.defaults.salePrice;
    shippingChargedEl.value = platform.defaults.shippingCharged;
    itemCostEl.value = platform.defaults.itemCost;
    shippingCostEl.value = platform.defaults.shippingCost;
    extraPercentEl.value = platform.defaults.extraPercent;
    categoryEl.value = platform.defaults.category;
    categoryEl.dispatchEvent(new Event('fp-sync'));
    targetProfitEl.value = 15;
    if (syncBanner) syncBanner.hidden = true;
    recalculate();
  }

  if (syncResetBtn) {
    syncResetBtn.addEventListener('click', resetToPlatformDefaults);
  }

  let lastSummary = '';
  let lastCurrencySym = '';
  const toolbarHintEl = document.getElementById('calc-toolbar-hint');
  const regionCurrencyPillEl = document.getElementById('region-currency-pill');
  const trustCheckTextEl = document.getElementById('trust-check-text');
  const trustRegionValEl = document.getElementById('trust-region-val');
  const defaultToolbarRegion = toolbarHintEl ? toolbarHintEl.dataset.defaultRegion || 'US (USD)' : 'US (USD)';

  function syncCurrencyUi(cat) {
    const sym = getCategoryCurrency(cat);
    const code = getCategoryCurrencyCode(cat);
    const regionLabel = (cat && cat.regionLabel) || defaultToolbarRegion;

    document.querySelectorAll('.calc-inputs-card .input-prefix').forEach((el) => {
      el.textContent = sym;
    });
    document.querySelectorAll('.preset-chip').forEach((btn) => {
      const price = btn.getAttribute('data-price');
      if (price) btn.textContent = `${sym}${price}`;
    });
    if (toolbarHintEl) {
      toolbarHintEl.textContent = `${platform.shortName} · ${regionLabel} · Verified Dec 2026`;
    }
    if (regionCurrencyPillEl) {
      regionCurrencyPillEl.textContent = `${regionLabel} · ${sym}`;
    }
    if (trustCheckTextEl) {
      trustCheckTextEl.textContent = `✓ Based on official ${platform.shortName} ${regionLabel} fee schedule`;
    }
    if (trustRegionValEl) {
      trustRegionValEl.textContent = `${regionLabel} · 2026 published rates`;
    }
    return { sym, code, regionLabel };
  }

  function recalculate(persistShared = false) {
    const salePrice = num(salePriceEl);
    const shippingCharged = num(shippingChargedEl);
    const itemCost = num(itemCostEl);
    const shippingCost = num(shippingCostEl);
    const extraPct = num(extraPercentEl);
    const cat = getSelectedCategory();
    const { sym, code, regionLabel } = syncCurrencyUi(cat);
    const fmtCur = (v) => formatWithSym(v, sym);
    const currencyChanged = Boolean(lastCurrencySym) && lastCurrencySym !== sym;
    lastCurrencySym = sym;

    if (persistShared && sym === '$') {
      const prev = readSharedOrder();
      writeSharedOrder({
        price: salePrice,
        cost: itemCost,
        ship: shippingCost,
        scope: prev && prev.scope ? prev.scope : 'marketplace',
      });
    }

    const { gross, platformFees, optionalFees, totalFees, platformLines, optionalLines } = computeFees(
      salePrice,
      shippingCharged,
      extraPct,
      cat
    );
    const totalCost = itemCost + shippingCost;
    const netProfit = gross - totalFees - totalCost;
    const margin = gross > 0 ? (netProfit / gross) * 100 : 0;
    const roi = totalCost > 0 ? (netProfit / totalCost) * 100 : 0;

    const isCalcLoss = netProfit < 0;
    const calcGaugeCenter = document.querySelector('.calc-result-card .gauge-center');
    const calcGaugeSub = document.querySelector('.calc-result-card .gauge-sub');
    if (calcGaugeCenter) calcGaugeCenter.classList.toggle('is-loss', isCalcLoss);
    if (calcGaugeSub) calcGaugeSub.textContent = isCalcLoss ? '⚠ Net loss' : 'Est. net profit';

    if (gaugeValEl) {
      const cCurr = gaugeValEl.previousElementSibling;
      if (cCurr && cCurr.classList.contains('currency')) cCurr.textContent = netProfit < 0 ? `-${sym}` : sym;
      animateNumber(gaugeValEl, Math.abs(netProfit), fmtNum, currencyChanged ? 0 : 340);
    }
    animateNumber(marginEl, margin, (v) => `${v.toFixed(1)}%`, currencyChanged ? 0 : 320);
    if (totalCost > 0) animateNumber(roiEl, roi, (v) => `${v.toFixed(0)}%`, currencyChanged ? 0 : 320);
    else {
      roiEl.textContent = '—';
      delete roiEl.dataset.animVal;
    }
    // KPI shows pure Platform Fees (strictly separated from ad/marketing spend)
    animateNumber(totalFeesKpiEl, platformFees, fmtCur, currencyChanged ? 0 : 320);

    const mspVal = document.getElementById('msp-val');
    const mspMargin = document.getElementById('msp-margin');
    if (mspVal) mspVal.textContent = fmtCur(netProfit);
    if (mspMargin) mspMargin.textContent = `${margin.toFixed(1)}%`;

    updateArcGauge(
      document.getElementById('calc-arc-1'),
      document.getElementById('calc-arc-2'),
      document.getElementById('calc-arc-3'),
      netProfit,
      totalFees,
      totalCost
    );

    breakdownList.innerHTML = '';
    const rows = [
      { label: 'Gross Revenue (Buyer Pays)', amount: gross, cls: '' },
      ...platformLines.map((l) => ({ label: `− ${l.label}`, amount: -l.amount, cls: '' })),
      { label: '− Platform Fees Subtotal', amount: -platformFees, cls: 'sub-total-row' },
      ...optionalLines.map((l) => ({ label: `− ${l.label}`, amount: -l.amount, cls: 'optional-cost-row' })),
      ...(totalCost > 0 ? [{ label: '− Item & Shipping Cost', amount: -totalCost, cls: '' }] : []),
      { label: 'Est. Net Take-Home Profit', amount: netProfit, cls: 'total-row' },
    ];

    rows.forEach((r) => {
      const li = document.createElement('li');
      if (r.cls) li.className = r.cls;
      li.innerHTML = `<span>${r.label}</span><span>${fmtCur(r.amount)}</span>`;
      breakdownList.appendChild(li);
    });

    const targetVal = parseFloat(targetProfitEl.value);
    if (Number.isFinite(targetVal) && targetVal > 0) {
      const reqPrice = solveTargetPrice(targetVal, shippingCharged, itemCost, shippingCost, extraPct, cat);
      reverseResultEl.textContent = `List at ${fmtCur(reqPrice)} to net ${fmtCur(targetVal)}`;
    } else {
      reverseResultEl.textContent = 'Enter a desired profit';
    }

    lastSummary =
      `${platform.shortName} Fee Summary (${regionLabel} ${code} 2026):\n` +
      `Sale Price: ${fmtCur(salePrice)} | Gross: ${fmtCur(gross)}\n` +
      `Platform Fees: ${fmtCur(platformFees)}` +
      (optionalFees > 0 ? ` | Optional Ads/Promo: ${fmtCur(optionalFees)}` : '') +
      ` | Item & Ship: ${fmtCur(totalCost)}\n` +
      `Est. Net Profit: ${fmtCur(netProfit)} (${margin.toFixed(1)}% margin)`;
  }

  document.querySelectorAll('.preset-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preset-chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      salePriceEl.value = btn.getAttribute('data-price');
      recalculate(true);
      schedulePilotTrack('calc_used');
    });
  });

  [salePriceEl, shippingChargedEl, itemCostEl, shippingCostEl, extraPercentEl, categoryEl, targetProfitEl]
    .filter(Boolean)
    .forEach((el) => {
      const shouldSync = el === salePriceEl || el === itemCostEl || el === shippingCostEl;
      el.addEventListener('input', () => {
        recalculate(shouldSync);
        schedulePilotTrack('calc_used');
      });
      el.addEventListener('change', () => {
        recalculate(shouldSync);
        schedulePilotTrack('calc_used');
      });
      if (el.tagName === 'INPUT') {
        el.addEventListener('focus', () => el.select());
      }
    });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(lastSummary);
        copyBtn.textContent = 'Copied ✓';
        setTimeout(() => (copyBtn.textContent = 'Copy Breakdown'), 1600);
      } catch {
        copyBtn.textContent = 'Copy failed';
      }
    });
  }

  const mspCopy = document.getElementById('msp-copy');
  if (mspCopy) {
    mspCopy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(lastSummary);
        mspCopy.textContent = 'Copied ✓';
        setTimeout(() => (mspCopy.textContent = 'Copy'), 1500);
      } catch {
        mspCopy.textContent = 'Failed';
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetToPlatformDefaults);
  }

  // ==========================================
  // CUSTOM FINTECH SELECT DROPDOWN (.fp-select)
  // ==========================================
  function initCustomSelect(selectEl) {
    if (!selectEl || selectEl.dataset.fpEnhanced === '1') return;
    selectEl.dataset.fpEnhanced = '1';

    const splitLabel = (txt) => {
      const m = String(txt || '').match(/^(.*?)\s*\(([^()]+)\)\s*$/);
      if (m) return { main: m[1].trim(), meta: m[2].trim() };
      return { main: String(txt || '').trim(), meta: '' };
    };

    const wrap = document.createElement('div');
    wrap.className = 'fp-select';
    selectEl.parentNode.insertBefore(wrap, selectEl);
    wrap.appendChild(selectEl);
    selectEl.classList.add('fp-select-native');
    selectEl.tabIndex = -1;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'fp-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML =
      '<span class="fp-select-val"><span class="fp-select-main"></span><span class="fp-select-meta" hidden></span></span>' +
      '<span class="fp-select-chevron" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>';

    const menu = document.createElement('div');
    menu.className = 'fp-select-menu';
    menu.setAttribute('role', 'listbox');

    wrap.appendChild(trigger);
    wrap.appendChild(menu);

    const mainEl = trigger.querySelector('.fp-select-main');
    const metaEl = trigger.querySelector('.fp-select-meta');
    const hostCard = wrap.closest('.calc-inputs-card');
    const optButtons = [];

    Array.from(selectEl.options).forEach((opt) => {
      const parsed = splitLabel(opt.textContent);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fp-select-opt';
      btn.setAttribute('role', 'option');
      btn.dataset.val = opt.value;
      btn.innerHTML =
        `<span class="fp-select-opt-left"><span class="fp-select-opt-name"></span>${
          parsed.meta ? '<span class="fp-select-opt-meta"></span>' : ''
        }</span>` +
        `<span class="fp-select-check" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>`;
      btn.querySelector('.fp-select-opt-name').textContent = parsed.main;
      if (parsed.meta) btn.querySelector('.fp-select-opt-meta').textContent = parsed.meta;
      btn.addEventListener('click', () => {
        if (selectEl.value !== opt.value) {
          selectEl.value = opt.value;
          selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        }
        syncUI();
        closeMenu();
        trigger.focus();
      });
      menu.appendChild(btn);
      optButtons.push(btn);
    });

    function syncUI() {
      const activeOpt = selectEl.options[selectEl.selectedIndex] || selectEl.options[0];
      const parsed = splitLabel(activeOpt ? activeOpt.textContent : '');
      mainEl.textContent = parsed.main;
      if (parsed.meta) {
        metaEl.textContent = parsed.meta;
        metaEl.hidden = false;
      } else {
        metaEl.hidden = true;
      }
      optButtons.forEach((b) => {
        const sel = b.dataset.val === selectEl.value;
        b.classList.toggle('is-selected', sel);
        b.setAttribute('aria-selected', sel ? 'true' : 'false');
      });
    }

    function openMenu() {
      wrap.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      if (hostCard) hostCard.classList.add('has-open-select');
      const cur = menu.querySelector('.fp-select-opt.is-selected');
      if (cur) cur.scrollIntoView({ block: 'nearest' });
    }

    function closeMenu() {
      wrap.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
      if (hostCard) hostCard.classList.remove('has-open-select');
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (wrap.classList.contains('is-open')) closeMenu();
      else openMenu();
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!wrap.classList.contains('is-open')) {
          openMenu();
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          const idx = optButtons.findIndex((b) => b.dataset.val === selectEl.value);
          const next = (idx + (e.key === 'ArrowDown' ? 1 : -1) + optButtons.length) % optButtons.length;
          selectEl.value = optButtons[next].dataset.val;
          selectEl.dispatchEvent(new Event('change', { bubbles: true }));
          syncUI();
        }
      } else if (e.key === 'Escape') {
        closeMenu();
      }
    });

    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && wrap.classList.contains('is-open')) {
        closeMenu();
        trigger.focus();
      }
    });
    selectEl.addEventListener('change', syncUI);
    selectEl.addEventListener('fp-sync', syncUI);
    syncUI();
  }

  initCustomSelect(categoryEl);
  recalculate();
})();
