const fs = require('fs');
const path = require('path');
const { SITE, AFFILIATES, PLATFORMS, COMPARISONS } = fs.existsSync(path.join(__dirname, 'data', 'platforms.js'))
  ? require('./data/platforms')
  : require('./platforms');

const DIST = path.join(__dirname, 'dist');
const ASSETS = fs.existsSync(path.join(__dirname, 'assets', 'styles.css'))
  ? path.join(__dirname, 'assets')
  : __dirname;
const BUILD_VER = Date.now().toString(36);

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeOut(relPath, content) {
  const full = path.join(DIST, relPath);
  ensureDir(path.dirname(full));
  fs.writeFileSync(full, content, 'utf8');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="fp-bg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#875cff"/>
      <stop offset="100%" stop-color="#6936f5"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="18" fill="url(#fp-bg)"/>
  <path d="M21 16H45.2C46.8 16 47.6 17.9 46.5 19.1L40.8 25.1C40.1 25.8 39.2 26.2 38.2 26.2H21C18.8 26.2 17 24.4 17 22.2V20C17 17.8 18.8 16 21 16Z" fill="#ffffff"/>
  <rect x="17" y="29.8" width="20.5" height="9" rx="4.5" fill="#ffffff"/>
  <circle cx="21.5" cy="45" r="4.5" fill="#ffffff"/>
</svg>`;

const POPULARITY_ORDER = [
  'amazon',
  'tiktok',
  'temu',
  'poshmark',
  'depop',
  'etsy',
  'ebay',
  'shopify',
  'mercari',
  'paypal',
  'walmart',
  'stripe',
  'whatnot',
  'stockx',
  'vinted',
  'grailed',
];

const SORTED_PLATFORMS = [...PLATFORMS].sort((a, b) => {
  const ia = POPULARITY_ORDER.indexOf(a.id);
  const ib = POPULARITY_ORDER.indexOf(b.id);
  return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
});

const QUICK_FEE_SUMMARY = {
  amazon: '15% referral + FBA fee',
  tiktok: '6.0% referral · $0 listing',
  etsy: '6.5% + 3% + $0.45 total',
  ebay: '13.6% + $0.40 per order',
  shopify: '2.9% + $0.30 Basic online',
  walmart: '15% referral · $0 monthly',
  paypal: '2.99% + $0.49 US goods',
  stripe: '2.9% + $0.30 US cards',
  poshmark: '$2.95 (<$15) · 20% ($15+)',
  depop: '0% sell · 3.3% + $0.45',
  mercari: '10% flat · $0 processing',
  whatnot: '8% + 2.9% + $0.30',
  stockx: '7%–9% + 3% processing',
  vinted: '0% seller fee · keep 100%',
  grailed: '9% + 3.49% + $0.49',
  temu: '0%–8% local seller tier',
};

const PLATFORM_LOGOS = {
  tiktok: {
    bg: '#0b0e14',
    svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" fill="#ffffff"/>
    </svg>`,
  },
  etsy: {
    bg: '#f1641e',
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M9.16 5.6c0-.32.04-.5.52-.5h4.34c1.38 0 2.02.42 2.4 2.1l.22.92h.74l.14-3.74s-1.26.18-2.02.18H7.2l-1.94-.08v.78l.92.18c.64.14.8.32.84 1.02 0 0 .06 2.1.06 5.54 0 3.44-.06 5.52-.06 5.52-.04.64-.2.88-.84 1.02l-.92.18v.78l1.94-.08h7.8c1.1 0 2.6.08 2.6.08l.46-3.92h-.74l-.5 1.18c-.54 1.24-1.32 1.68-2.66 1.68H10.5c-.96 0-1.34-.38-1.34-1.28v-4.6h3.22c1.16 0 1.48.46 1.64 1.46l.16.92h.78l-.08-3.08.08-3.08h-.78l-.16.92c-.16 1-.48 1.44-1.64 1.44H9.16V5.6z" fill="#ffffff"/>
    </svg>`,
  },
  ebay: {
    bg: '#ffffff',
    border: '1px solid rgba(11,14,20,0.1)',
    svg: `<svg viewBox="0 0 64 26" width="42" height="18" aria-hidden="true">
      <text x="2" y="20" font-family="Inter,Arial,sans-serif" font-weight="900" font-size="21" letter-spacing="-1">
        <tspan fill="#e53238">e</tspan><tspan fill="#0064d2">b</tspan><tspan fill="#f5af02">a</tspan><tspan fill="#86b817">y</tspan>
      </text>
    </svg>`,
  },
  depop: {
    bg: '#ff2300',
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M14.2 3v6.2c-.8-.9-2-1.4-3.4-1.4-3.2 0-5.6 2.6-5.6 6.2 0 3.7 2.4 6.2 5.6 6.2 1.5 0 2.7-.6 3.5-1.6V20H18V3h-3.8zm-2.6 13.7c-1.5 0-2.6-1.1-2.6-2.7s1.1-2.7 2.6-2.7 2.6 1.1 2.6 2.7-1.1 2.7-2.6 2.7z" fill="#ffffff"/>
    </svg>`,
  },
  whatnot: {
    bg: '#facc15',
    svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" aria-hidden="true">
      <path d="M3.2 6.5h3.1l2.2 8.2 2.4-8.2h2.2l2.4 8.2 2.2-8.2h3.1L17.4 18h-2.9l-2.5-7.7L9.5 18H6.6L3.2 6.5z" fill="#0b0e14"/>
    </svg>`,
  },
  paypal: {
    bg: '#003087',
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M18.6 7.4c-.4 2.4-2.1 4.1-5.1 4.1h-1.6l-.9 5.5H8.3l1.9-11.8h4.9c2.2 0 3.8.7 3.5 2.2z" fill="#ffffff"/>
      <path d="M20.2 10.1c-.4 2.2-2 3.8-4.7 3.8h-1.3l-.8 4.9h-2.5l1.1-6.8h2.2c2.8 0 4.8-1.4 5.4-3.9.4.5.7 1.2.6 2z" fill="#009cde"/>
    </svg>`,
  },
  poshmark: {
    bg: '#7f0353',
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M7.5 4.5h5.2c3.1 0 5.3 1.9 5.3 4.8s-2.2 4.8-5.3 4.8h-2.1v5.4H7.5V4.5zm3.1 6.9h1.9c1.4 0 2.3-.8 2.3-2.1s-.9-2.1-2.3-2.1h-1.9v4.2z" fill="#ffffff"/>
    </svg>`,
  },
  mercari: {
    bg: '#4f46e5',
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M4.5 18.5V5.5h3.2l4.3 6.8 4.3-6.8h3.2v13h-3.1v-7.7l-3.6 5.6h-1.6l-3.6-5.6v7.7H4.5z" fill="#ffffff"/>
    </svg>`,
  },
  vinted: {
    bg: '#09b1ba',
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M5.2 5.5h3.5l3.3 9.7 3.3-9.7h3.5l-5.3 13.5h-3L5.2 5.5z" fill="#ffffff"/>
    </svg>`,
  },
  shopify: {
    bg: '#5e8e3e',
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M17.8 6.4c-.1-.2-.3-.3-.5-.3h-1.9c-.3-1.5-1.3-2.6-2.8-2.6-.1 0-.3 0-.4.1-.4-.5-1-.8-1.6-.8-2 0-3 2.5-3.3 3.7l-1.9.6c-.4.1-.4.2-.5.6L3.5 18.6l11.2 2.1 5.8-1.3L17.8 6.4zM12.7 6.1l-2.6.8c.3-1.1 1-2.2 2.1-2.4.3.4.5 1 .5 1.6z" fill="#ffffff"/>
    </svg>`,
  },
  amazon: {
    bg: '#232f3e',
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M14.4 13.5c-.7.5-1.6.9-2.7.9-1.6 0-2.6-.9-2.6-2.3 0-1.9 1.6-2.8 4.4-2.8h.9v4.2zm2.8 2.1V9.3c0-2.5-1.5-3.8-4.4-3.8-1.9 0-3.5.7-4.5 1.7l1.3 1.7c.7-.7 1.7-1.1 2.8-1.1 1.3 0 2 .6 2 1.8v.4h-1.3c-3.9 0-6.2 1.6-6.2 4.4 0 2.5 1.8 4.1 4.2 4.1 1.6 0 2.8-.6 3.5-1.6l.3 1.3h2.3z" fill="#ffffff"/>
      <path d="M5.2 18.6c3.8 2.4 9.5 2.5 13.7.2" stroke="#ff9900" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M17.7 17.5l2.1.8-.9 2" stroke="#ff9900" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  stripe: {
    bg: '#635bff',
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M13.9 9.5c0-.8.7-1.2 1.8-1.2 1.5 0 3.4.5 4.9 1.3V5.5C19 4.8 17.3 4.5 15.7 4.5c-4 0-6.6 2.1-6.6 5.5 0 5.3 7.3 4.5 7.3 6.8 0 1-.8 1.3-2 1.3-1.8 0-4-.7-5.8-1.7v4.2c2 .9 4 1.3 5.8 1.3 4.1 0 6.9-2 6.9-5.5 0-5.8-7.4-4.7-7.4-6.9z" fill="#ffffff"/>
    </svg>`,
  },
  stockx: {
    bg: '#006340',
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M5.5 5.5l5.3 6.5-5.3 6.5h3.9l3.3-4.1 3.3 4.1h3.9l-5.3-6.5 5.3-6.5H16l-3.3 4.1-3.3-4.1H5.5z" fill="#ffffff"/>
    </svg>`,
  },
  grailed: {
    bg: '#111827',
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M12.3 4.8c-4.1 0-7.2 3-7.2 7.2s3 7.2 7.3 7.2c3.9 0 6.6-2.5 6.6-6.5v-1.4h-6.7v2.6h3.6c-.4 1.6-1.6 2.6-3.4 2.6-2.4 0-4.2-1.8-4.2-4.5s1.8-4.5 4.2-4.5c1.5 0 2.6.6 3.3 1.7l2.5-1.5c-1.2-1.9-3.3-2.9-6-2.9z" fill="#ffffff"/>
    </svg>`,
  },
  temu: {
    bg: '#fb7701',
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M4.8 6.5h14.4v3.1h-5.4V18h-3.6V9.6H4.8V6.5z" fill="#ffffff"/>
    </svg>`,
  },
  walmart: {
    bg: '#0071dc',
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <g stroke="#ffc220" stroke-width="2.4" stroke-linecap="round">
        <line x1="12" y1="3.6" x2="12" y2="7.8"/>
        <line x1="12" y1="16.2" x2="12" y2="20.4"/>
        <line x1="4.7" y1="7.8" x2="8.4" y2="9.9"/>
        <line x1="15.6" y1="14.1" x2="19.3" y2="16.2"/>
        <line x1="19.3" y1="7.8" x2="15.6" y2="9.9"/>
        <line x1="8.4" y1="14.1" x2="4.7" y2="16.2"/>
      </g>
    </svg>`,
  },
};

function renderArcGaugeSvg(prefix) {
  return `
    <svg viewBox="0 0 280 218" aria-hidden="true">
      <g transform="translate(140, 134) rotate(150)">
        <circle r="112" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="15" stroke-dasharray="469.14 800" stroke-linecap="round"/>
        <circle id="${prefix}-arc-1" r="112" fill="none" stroke="#f2542d" stroke-width="15" stroke-linecap="round"/>
        <circle id="${prefix}-arc-2" r="112" fill="none" stroke="#fbbf24" stroke-width="15" stroke-linecap="round"/>
        <circle id="${prefix}-arc-3" r="112" fill="none" stroke="#7b4bff" stroke-width="15" stroke-linecap="round"/>
      </g>
    </svg>`;
}

function renderLayout({ title, description, canonicalPath, activeSlug, jsonLd, bodyHtml }) {
  const canonical = `${SITE.domain}${canonicalPath}`;
  const navItems = [
    `<a href="/" class="${activeSlug === '' ? 'active' : ''}"><span class="nav-pill-icon" style="background:#0b0e14"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2" fill="#fff"/><rect x="14" y="3" width="7" height="7" rx="2" fill="#fff"/><rect x="3" y="14" width="7" height="7" rx="2" fill="#fff"/><rect x="14" y="14" width="7" height="7" rx="2" fill="#7b4bff"/></svg></span><span>Dashboard</span></a>`,
    ...SORTED_PLATFORMS.map((p) => {
      const logo = PLATFORM_LOGOS[p.id] || { bg: p.color, svg: p.shortName.slice(0, 2) };
      const borderStyle = logo.border ? `;border:${logo.border}` : '';
      return `<a href="/${p.slug}/" class="${activeSlug === p.slug ? 'active' : ''}"><span class="nav-pill-icon" style="background:${logo.bg}${borderStyle}">${logo.svg}</span><span>${escapeHtml(p.shortName)}</span></a>`;
    }),
  ].join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${escapeHtml(canonical)}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(canonical)}" />
  <link rel="icon" href="/favicon.svg?v=${BUILD_VER}" type="image/svg+xml" />
  <link rel="stylesheet" href="/assets/styles.css?v=${BUILD_VER}" />
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8390624930424307" crossorigin="anonymous"></script>
  ${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
</head>
<body>
  <header class="site-header">
    <div class="header-inner">
      <div class="header-top-row">
        <a class="brand" href="/">
          <span class="brand-mark"><img src="/favicon.svg?v=${BUILD_VER}" alt="${escapeHtml(SITE.name)}" width="38" height="38" /></span>
          <span class="brand-wordmark">Fee<em>Pilot</em></span>
        </a>
        <div class="header-actions">
          <button type="button" id="theme-toggle" class="theme-btn" aria-label="Toggle dark mode">🌙 Dark</button>
        </div>
      </div>
      <nav class="nav-pills" aria-label="Calculators">
        ${navItems}
      </nav>
    </div>
  </header>

  <main class="container">
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <div>© ${SITE.year} ${escapeHtml(SITE.name)}. Free browser-based seller fee calculator suite.</div>
      <div class="footer-links">
        <a href="/about/">About</a>
        <a href="/privacy/">Privacy Policy</a>
        <a href="/contact/">Contact</a>
      </div>
    </div>
  </footer>
  <script src="/assets/calc.js?v=${BUILD_VER}"></script>
  <!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "561da36f678a469b8df764842ae2a01e"}'></script><!-- End Cloudflare Web Analytics -->
</body>
</html>`;
}

function buildHomePage() {
  const cards = SORTED_PLATFORMS.map(
    (p) => {
      const logo = PLATFORM_LOGOS[p.id] || { bg: p.color, svg: p.shortName.slice(0, 2) };
      const borderStyle = logo.border ? `;border:${logo.border}` : '';
      return `
      <a class="platform-card" href="/${p.slug}/" style="--card-accent:${p.color}">
        <div>
          <div class="platform-card-top">
            <span class="platform-id-wrap">
              <span class="platform-monogram" style="background:${logo.bg}${borderStyle}">${logo.svg}</span>
              <div>
                <div class="platform-title">${escapeHtml(p.shortName)}</div>
                <div class="platform-sub-rate">${escapeHtml(QUICK_FEE_SUMMARY[p.id] || '')}</div>
              </div>
            </span>
            <span class="pill-mini">${escapeHtml(p.badge)}</span>
          </div>
          <p>${escapeHtml(p.subtitle)}</p>
        </div>
        <div class="platform-card-foot">
          <div class="live-card-profit">
            <small>Est. Net Profit (from order above)</small>
            <strong id="card-live-${p.id}">$0.00</strong>
          </div>
          <span class="open-pill">Calculate →</span>
        </div>
      </a>`;
    }
  ).join('');

  const bodyHtml = `
    <div class="dash-top">
      <h1>Seller Profit Dashboard</h1>
      <a href="#calculators" class="cta-black">Choose a platform ↓</a>
    </div>

    <div class="toolbar-row">
      <div class="chip-group">
        <button type="button" class="soft-chip home-preset" data-price="24.99" data-cost="7">$24.99<span class="hide-mobile"> Order</span></button>
        <button type="button" class="soft-chip home-preset active" data-price="49.99" data-cost="15">$49.99<span class="hide-mobile"> Order</span></button>
        <button type="button" class="soft-chip home-preset" data-price="99.00" data-cost="32">$99.00<span class="hide-mobile"> Order</span></button>
        <button type="button" class="soft-chip home-preset" data-price="199.00" data-cost="65">$199.00<span class="hide-mobile"> Order</span></button>
      </div>
      <div class="chip-group" role="group" aria-label="Compare platform group">
        <button type="button" class="soft-chip home-scope active" data-scope="marketplace">Marketplaces</button>
        <button type="button" class="soft-chip home-scope" data-scope="resale">Resale</button>
        <button type="button" class="soft-chip home-scope" data-scope="payment">Payments</button>
        <button type="button" class="soft-chip home-scope" data-scope="all">All 16</button>
      </div>
    </div>

    <!-- Dribbble-style 3-Column Asymmetric Bento Hero -->
    <section class="bento-hero" aria-label="Live Profit Overview">
      <!-- Left Tall Card -->
      <div class="bento-card bento-accounts">
        <div>
          <div class="bento-card-head">
            <h2 class="bento-card-title">Order simulator</h2>
            <span class="pill-mini">Live sync</span>
          </div>

          <div class="virtual-card-wrap">
            <div class="vcard-purple">
              <div class="vcard-circles"><span></span><span></span></div>
              <div style="font-size:11px;font-weight:700;opacity:.9" id="vcard-best-name">PayPal</div>
            </div>
            <div class="vcard-glass">
              <div class="vcard-top">
                <span>BEST NET</span>
                <span>2026</span>
              </div>
              <div class="vcard-big" id="vcard-profit">$28.01</div>
              <div class="vcard-foot">
                <span id="vcard-price">Sale $49.99</span>
                <span>0% server</span>
              </div>
            </div>
          </div>

          <div class="account-rows">
            <div class="account-input-row">
              <label for="home-price">Item sale price</label>
              <div class="account-input-box"><span>$</span><input id="home-price" type="number" inputmode="decimal" step="1" min="0" value="49.99" /></div>
            </div>
            <div class="account-input-row">
              <label for="home-cost">Product cost (COGS)</label>
              <div class="account-input-box"><span>$</span><input id="home-cost" type="number" inputmode="decimal" step="1" min="0" value="15" /></div>
            </div>
            <div class="account-input-row">
              <label for="home-ship">Shipping cost</label>
              <div class="account-input-box"><span>$</span><input id="home-ship" type="number" inputmode="decimal" step="0.5" min="0" value="5" /></div>
            </div>
          </div>
        </div>

        <div class="account-summary-line">
          <span>Best take-home</span>
          <span class="num" id="home-gross-out">$28.01</span>
        </div>
      </div>

      <!-- Middle Top Card -->
      <div class="bento-card">
        <div class="bento-card-head">
          <h2 class="bento-card-title">Profit comparison</h2>
          <span class="pill-mini">Top vs Low</span>
        </div>
        <div class="big-metric-row">
          <div class="big-metric"><span class="currency">$</span><span id="bento-best-val">28.01</span></div>
          <div class="big-metric-desc">Highest net<br/>per order</div>
        </div>
        <div class="bar-columns">
          <div class="bar-col">
            <span class="bar-col-val" id="col-val-0">$28.01</span>
            <div class="bar-col-fill dark" id="col-bar-0" style="height:74px"></div>
            <span class="bar-col-lbl" id="col-lbl-0">PayPal</span>
          </div>
          <div class="bar-col">
            <span class="bar-col-val" id="col-val-1">$26.99</span>
            <div class="bar-col-fill violet" id="col-bar-1" style="height:68px"></div>
            <span class="bar-col-lbl" id="col-lbl-1">TikTok</span>
          </div>
          <div class="bar-col">
            <span class="bar-col-val" id="col-val-2">$22.79</span>
            <div class="bar-col-fill hatch" id="col-bar-2" style="height:54px"></div>
            <span class="bar-col-lbl" id="col-lbl-2">eBay</span>
          </div>
        </div>
      </div>

      <!-- Right Top Card: 240° Open Arc Gauge -->
      <div class="bento-card gauge-card">
        <div class="gauge-wrap">
          ${renderArcGaugeSvg('home')}
          <div class="gauge-center">
            <div class="gauge-val"><span class="currency">$</span><span id="home-gauge-val">28.01</span></div>
            <div class="gauge-sub">Net available</div>
          </div>
        </div>
        <div class="gauge-legend">
          <span class="legend-dot"><span class="dot" style="background:#f2542d"></span>Profit</span>
          <span class="legend-dot"><span class="dot" style="background:#fbbf24"></span>Fees</span>
          <span class="legend-dot"><span class="dot" style="background:#7b4bff"></span>Costs</span>
        </div>
      </div>

      <!-- Middle Bottom Card: Average Margin + Smooth Violet Curve -->
      <div class="bento-card spark-card">
        <div class="bento-card-head">
          <h2 class="bento-card-title">Avg. margin</h2>
          <span class="pill-mini" id="home-scope-pill">7 marketplaces</span>
        </div>
        <div class="spark-body">
          <div>
            <div class="spark-num" id="home-avg-margin">51.2%</div>
            <span class="trend-pill" id="home-avg-badge">↑ Best 56.0%</span>
          </div>
          <svg class="spark-svg" viewBox="0 0 140 76" aria-hidden="true">
            <path d="M4 66 C 36 66, 56 54, 78 36 S 112 14, 136 10" fill="none" stroke="#7b4bff" stroke-width="2.6" stroke-linecap="round"/>
            <circle cx="80" cy="34" r="4.5" fill="#7b4bff" stroke="#fff" stroke-width="2"/>
          </svg>
        </div>
      </div>

      <!-- Right Bottom Card: Signature Electric Violet Card -->
      <div class="bento-card spark-card violet-card">
        <div class="bento-card-head">
          <h2 class="bento-card-title">Fee spread saved</h2>
          <span class="pill-mini" id="home-violet-desc">PayPal vs eBay</span>
        </div>
        <div class="spark-body">
          <div>
            <div class="spark-num" id="home-violet-save">$5.22</div>
            <span class="trend-pill">Per order saved</span>
          </div>
          <svg class="spark-svg" viewBox="0 0 140 76" aria-hidden="true">
            <path d="M4 64 C 38 62, 58 52, 82 38 S 116 18, 136 14" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.92"/>
            <circle cx="82" cy="38" r="4.5" fill="#ffffff"/>
          </svg>
        </div>
      </div>
    </section>

    <button type="button" class="mobile-more-btn" id="mobile-insights-toggle" aria-expanded="false">
      <span>More Profit Charts &amp; Spread</span>
      <span class="mmb-arrow">▾</span>
    </button>

    <div class="section-head" id="calculators">
      <h2>Marketplace Calculators</h2>
      <span>16 full-featured 2026 fee calculators sorted by popularity</span>
    </div>

    <section class="platform-grid" aria-label="Available Calculators">
      ${cards}
    </section>

    <!-- Full-Width Clean Vector Banner (Zero Shadow) -->
    <section class="promo-banner" aria-label="2026 Marketplace Fee Intelligence">
      <div class="promo-banner-content">
        <span class="promo-kicker">✦ 2026 Seller Profit Engine</span>
        <h2>Know your real profit in seconds.</h2>
        <p>Instant fee math &amp; reverse pricing across 16 top marketplaces.</p>
        <div class="promo-stats">
          <div class="promo-stat promo-stat-free"><strong>$0</strong><span>100% Free Forever</span></div>
          <div class="promo-stat"><strong>16</strong><span>Top Platforms</span></div>
          <div class="promo-stat"><strong>0.1s</strong><span>Instant Math</span></div>
        </div>
      </div>
      <div class="promo-visual" aria-hidden="true">
        <div class="promo-glass-stack">
          <div class="promo-card-head">
            <span>Net Margin Snapshot</span>
            <span class="promo-pill-green">+24.8% vs avg</span>
          </div>
          <div class="promo-big-num">$1,482.50</div>
          <div class="promo-mini-bars">
            <span style="height:42%"></span>
            <span style="height:58%"></span>
            <span class="hi-g" style="height:70%"></span>
            <span class="hi-c" style="height:82%"></span>
            <span class="hi-v" style="height:96%"></span>
            <span style="height:64%"></span>
          </div>
          <div class="promo-card-foot">
            <span>16 verified 2026 fee tables</span>
            <span>Reverse solver ready</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Smooth Eased Right-to-Left Oversized Seller Savings Carousel -->
    <section class="marquee-section" id="savings-carousel" aria-label="2026 Real Seller Savings Scenarios">
      <div class="section-head" style="margin-bottom:20px">
        <h2>Real ${SITE.year} Seller Savings</h2>
        <span>Verified cross-platform fee math · Auto-glides or click arrows to browse</span>
      </div>
      <div class="carousel-stage">
        <button type="button" class="carousel-btn carousel-prev" id="carousel-prev" aria-label="Previous card">←</button>
        <div class="marquee-viewport">
          <div class="marquee-track" id="carousel-track">
          ${(() => {
            const slides = [
              {
                tag: 'Reselling · $50 Vintage Jacket',
                bigNum: '+$7.90',
                subHead: 'more net profit per order',
                detail: 'Depop charges 0% selling fee ($2.10 processing) vs Poshmark’s flat 20% ($10.00) on a $50 sale.',
                pill: 'Depop vs Poshmark',
                href: '/ebay-vs-poshmark-vs-depop-fees/',
                accent: '#ff2300',
              },
              {
                tag: 'Creator Merch · $40 Order',
                bigNum: '+$1.85',
                subHead: 'saved on every single sale',
                detail: 'TikTok Shop’s 6% all-in US referral ($2.40) beats Etsy’s 6.5% + 3% + $0.45 (~$4.25) before ads.',
                pill: 'TikTok vs Etsy',
                href: '/tiktok-shop-vs-etsy-fees/',
                accent: '#0b0e14',
              },
              {
                tag: 'Freelance & SaaS · $100 Invoice',
                bigNum: '$280',
                subHead: 'saved per 1,000 invoices',
                detail: 'Stripe US cards (2.9% + $0.30 = $3.20) save $0.28 per $100 vs PayPal Goods & Services ($3.48).',
                pill: 'Stripe vs PayPal',
                href: '/stripe-vs-paypal-fees/',
                accent: '#635bff',
              },
              {
                tag: 'DTC Brand · $50 Product',
                bigNum: '+$8.97',
                subHead: 'extra margin for ad spend',
                detail: 'Shopify Basic (2.9% + $0.30 = $1.75) vs Amazon FBA (15% + $3.22 = $10.72) saves $8.97 per order.',
                pill: 'Shopify vs Amazon',
                href: '/shopify-vs-amazon-fba-fees/',
                accent: '#5e8e3e',
              },
              {
                tag: 'US Marketplace · Private Label',
                bigNum: '$39.99',
                subHead: 'saved every month on store fees',
                detail: 'Walmart Marketplace charges $0/month subscription compared to Amazon’s $39.99/mo Professional plan.',
                pill: 'Amazon vs Walmart',
                href: '/amazon-fba-vs-walmart-wfs-fees/',
                accent: '#0071dc',
              },
              {
                tag: '0% Seller Fee · $49.99 Item',
                bigNum: '100%',
                subHead: 'of your sale price kept',
                detail: 'Vinted charges sellers $0 selling fee—leaving $29.99 net after $15 COGS and $5 shipping.',
                pill: 'Vinted Calculator',
                href: '/vinted-fee-calculator/',
                accent: '#09b1ba',
              },
            ];
            return slides
              .concat(slides, slides)
              .map(
                (s) => `
            <a class="marquee-card" href="${s.href}" style="--m-accent:${s.accent}">
              <div class="marquee-card-top">
                <span class="marquee-tag">${escapeHtml(s.tag)}</span>
                <span class="marquee-verified">✓ 2026 Math</span>
              </div>
              <div class="marquee-hero-stat">
                <div class="marquee-big-num">${escapeHtml(s.bigNum)}</div>
                <div class="marquee-subhead">${escapeHtml(s.subHead)}</div>
              </div>
              <p class="marquee-detail">${escapeHtml(s.detail)}</p>
              <div class="marquee-foot">
                <span class="marquee-pill">${escapeHtml(s.pill)}</span>
                <span class="marquee-arrow">Compare live →</span>
              </div>
            </a>`
              )
              .join('');
          })()}
        </div>
      </div>
        <button type="button" class="carousel-btn carousel-next" id="carousel-next" aria-label="Next card">→</button>
      </div>
      <div class="carousel-dots" id="carousel-dots" aria-label="Slide indicators"></div>
    </section>

    <section class="content-section">
      <details class="mobile-fold-table" open>
        <summary class="mobile-fold-summary">Quick ${SITE.year} Marketplace Fee Comparison</summary>
        <div style="overflow-x:auto;margin-top:14px">
          <table class="fee-table">
          <thead>
            <tr>
              <th>Platform</th>
              <th>Standard Selling / Referral Fee</th>
              <th>Payment Processing</th>
              <th>Listing Fee</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><a href="/tiktok-shop-fee-calculator/"><strong>TikTok Shop (US)</strong></a></td><td>6.0%</td><td>Included</td><td>$0.00</td></tr>
            <tr><td><a href="/etsy-fee-calculator/"><strong>Etsy (US)</strong></a></td><td>6.5%</td><td>3.0% + $0.25</td><td>$0.20</td></tr>
            <tr><td><a href="/ebay-fee-calculator/"><strong>eBay (Most Categories)</strong></a></td><td>13.6%</td><td>Included + $0.40/order</td><td>$0.00 (250/mo)</td></tr>
            <tr><td><a href="/depop-fee-calculator/"><strong>Depop (US / UK)</strong></a></td><td>0%</td><td>3.3% + $0.45</td><td>$0.00</td></tr>
            <tr><td><a href="/whatnot-fee-calculator/"><strong>Whatnot</strong></a></td><td>8.0% (4% Coins)</td><td>2.9% + $0.30</td><td>$0.00</td></tr>
            <tr><td><a href="/paypal-fee-calculator/"><strong>PayPal (US Goods)</strong></a></td><td>—</td><td>2.99% + $0.49</td><td>$0.00</td></tr>
            <tr><td><a href="/poshmark-fee-calculator/"><strong>Poshmark (US)</strong></a></td><td>20% ($2.95 &lt;$15)</td><td>Included</td><td>$0.00</td></tr>
            <tr><td><a href="/mercari-fee-calculator/"><strong>Mercari (US)</strong></a></td><td>10.0%</td><td>Included</td><td>$0.00</td></tr>
            <tr><td><a href="/vinted-fee-calculator/"><strong>Vinted</strong></a></td><td>0%</td><td>$0.00</td><td>$0.00</td></tr>
            <tr><td><a href="/shopify-fee-calculator/"><strong>Shopify (Basic)</strong></a></td><td>0%</td><td>2.9% + $0.30</td><td>Plan</td></tr>
            <tr><td><a href="/amazon-fba-fee-calculator/"><strong>Amazon FBA (US)</strong></a></td><td>15.0% (8% Elec.)</td><td>Included + FBA</td><td>$0.00 / Pro</td></tr>
            <tr><td><a href="/walmart-seller-fee-calculator/"><strong>Walmart Marketplace</strong></a></td><td>15.0% (8% Elec.)</td><td>Included + WFS</td><td>$0.00</td></tr>
            <tr><td><a href="/stripe-fee-calculator/"><strong>Stripe (US Card)</strong></a></td><td>—</td><td>2.9% + $0.30</td><td>$0.00</td></tr>
            <tr><td><a href="/stockx-fee-calculator/"><strong>StockX (Lvl 1–5)</strong></a></td><td>7.0% – 9.0%</td><td>3.0%</td><td>$0.00</td></tr>
            <tr><td><a href="/grailed-fee-calculator/"><strong>Grailed (US)</strong></a></td><td>9.0%</td><td>3.49% + $0.49</td><td>$0.00</td></tr>
            <tr><td><a href="/temu-seller-fee-calculator/"><strong>Temu Local Seller</strong></a></td><td>0% – 8.0%</td><td>Included</td><td>$0.00</td></tr>
          </tbody>
        </table>
      </div>
      </details>
    </section>

    <section class="content-section">
      <h2>Popular ${SITE.year} Head-to-Head Fee Comparisons</h2>
      <div class="compare-links-grid">
        ${COMPARISONS.map(
          (c) => `
          <a class="compare-link-card" href="/${c.slug}/">
            <strong>${escapeHtml(c.h1)}</strong>
            <span>Live side-by-side profit calculator &amp; breakdown →</span>
          </a>`
        ).join('')}
      </div>
    </section>`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.domain,
    description: SITE.description,
  };

  writeOut(
    'index.html',
    renderLayout({
      title: `${SITE.name} — Free ${SITE.year} Seller Fee & Profit Calculators`,
      description: SITE.description,
      canonicalPath: '/',
      activeSlug: '',
      jsonLd,
      bodyHtml,
    })
  );
}

const SHOW_PARTNER_CARDS = false; // Flip to true once affiliate links are approved

function renderPartnerCards(platformId) {
  if (!SHOW_PARTNER_CARDS) return '';
  const picks =
    platformId === 'etsy' || platformId === 'tiktok'
      ? [AFFILIATES.printify, AFFILIATES.shopify]
      : platformId === 'shopify'
        ? [AFFILIATES.shippo, AFFILIATES.printify]
        : [AFFILIATES.shippo, AFFILIATES.shopify];

  return `
    <section class="partner-grid" aria-label="Recommended Seller Tools">
      ${picks
        .map(
          (item) => `
        <a class="partner-card" href="${escapeHtml(item.url)}" target="_blank" rel="noopener sponsored">
          <div>
            <div class="partner-top">
              <span class="partner-badge" style="color:${item.accent}">${escapeHtml(item.badge)}</span>
              <span class="partner-disclosure">Partner</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </div>
          <span class="partner-cta">${escapeHtml(item.cta)}</span>
        </a>`
        )
        .join('')}
    </section>`;
}

function buildPlatformPage(p) {
  const categoryOptions = p.categories
    .map(
      (c) =>
        `<option value="${escapeHtml(c.id)}" ${c.id === p.defaults.category ? 'selected' : ''}>${escapeHtml(c.label)}</option>`
    )
    .join('');

  const feeTableRows = p.feeRows
    .map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join('');

  const faqHtml = p.faqs
    .map(
      (f, idx) => `
      <details class="faq-item" open>
        <summary>${escapeHtml(f.q)}</summary>
        <p>${escapeHtml(f.a)}</p>
      </details>`
    )
    .join('');

  const related = SORTED_PLATFORMS.filter((other) => other.slug !== p.slug)
    .map((other) => {
      const logo = PLATFORM_LOGOS[other.id] || { bg: other.color, svg: other.shortName.slice(0, 2) };
      const borderStyle = logo.border ? `;border:${logo.border}` : '';
      return `<a class="related-pill" href="/${other.slug}/"><span class="nav-pill-icon" style="background:${logo.bg}${borderStyle}">${logo.svg}</span><span>${escapeHtml(other.shortName)} Fee Calculator</span></a>`;
    })
    .join('');

  const bodyHtml = `
    <div class="dash-top">
      <h1>${escapeHtml(p.h1)}</h1>
      <a href="/" class="cta-black">← Compare all 16</a>
    </div>

    <div class="toolbar-row">
      <div class="chip-group">
        <button type="button" class="soft-chip preset-chip" data-price="19.99">$19.99</button>
        <button type="button" class="soft-chip preset-chip" data-price="34.99">$34.99</button>
        <button type="button" class="soft-chip preset-chip" data-price="59.99">$59.99</button>
        <button type="button" class="soft-chip preset-chip" data-price="99.99">$99.99</button>
      </div>
      <span class="toolbar-hint">${escapeHtml(p.shortName)} · ${SITE.year} Verified Rates</span>
    </div>

    <section class="calc-layout">
      <!-- Left Card: Profit & Fee Result -->
      <div class="bento-card calc-result-card">
        <div>
          <div class="bento-card-head">
            <h2 class="bento-card-title">Profit &amp; Fee Breakdown</h2>
            <span class="pill-mini">Live Math</span>
          </div>

          <div class="gauge-wrap">
            ${renderArcGaugeSvg('calc')}
            <div class="gauge-center">
              <div class="gauge-val"><span class="currency">$</span><span id="calc-gauge-val">0.00</span></div>
              <div class="gauge-sub">Net profit</div>
            </div>
          </div>

          <div class="gauge-legend">
            <span class="legend-dot"><span class="dot" style="background:#f2542d"></span>Profit</span>
            <span class="legend-dot"><span class="dot" style="background:#fbbf24"></span>Fees</span>
            <span class="legend-dot"><span class="dot" style="background:#7b4bff"></span>Costs</span>
          </div>

          <div class="kpi-row">
            <div class="kpi">
              <div class="kpi-title">Total Fees</div>
              <div id="kpi-fees" class="kpi-num">$0.00</div>
            </div>
            <div class="kpi">
              <div class="kpi-title">Margin</div>
              <div id="kpi-margin" class="kpi-num">0%</div>
            </div>
            <div class="kpi">
              <div class="kpi-title">ROI</div>
              <div id="kpi-roi" class="kpi-num">—</div>
            </div>
          </div>

          <ul id="breakdown-list" class="breakdown-list"></ul>
        </div>

        <div class="actions-row">
          <button type="button" id="copy-summary-btn" class="btn btn-primary">Copy Breakdown</button>
          <button type="button" id="reset-btn" class="btn">Reset</button>
        </div>
      </div>

      <!-- Right Card: Order & Cost Inputs + Reverse Solver -->
      <div class="bento-card calc-inputs-card">
        <div>
          <div class="bento-card-head">
            <h2 class="bento-card-title">Order &amp; Cost Inputs</h2>
            <span class="pill-mini">${escapeHtml(p.badge)}</span>
          </div>

          <div class="field">
            <label for="category">Fee Tier / Category</label>
            <select id="category">${categoryOptions}</select>
          </div>

          <div class="grid-2">
            <div class="field">
              <label for="sale-price">${p.id === 'paypal' ? 'Payment Amount' : 'Item Sale Price'}</label>
              <div class="input-wrap">
                <span class="input-prefix">$</span>
                <input id="sale-price" type="number" inputmode="decimal" step="0.01" min="0" value="${p.defaults.salePrice}" />
              </div>
            </div>

            <div class="field">
              <label for="shipping-charged">Shipping Charged</label>
              <div class="input-wrap">
                <span class="input-prefix">$</span>
                <input id="shipping-charged" type="number" inputmode="decimal" step="0.01" min="0" value="${p.defaults.shippingCharged}" />
              </div>
            </div>
          </div>

          <div class="grid-2">
            <div class="field">
              <label for="item-cost">Item Cost (COGS)</label>
              <div class="input-wrap">
                <span class="input-prefix">$</span>
                <input id="item-cost" type="number" inputmode="decimal" step="0.01" min="0" value="${p.defaults.itemCost}" />
              </div>
            </div>

            <div class="field">
              <label for="shipping-cost">Your Shipping Cost</label>
              <div class="input-wrap">
                <span class="input-prefix">$</span>
                <input id="shipping-cost" type="number" inputmode="decimal" step="0.01" min="0" value="${p.defaults.shippingCost}" />
              </div>
            </div>
          </div>

          <div class="field">
            <label for="extra-percent">${escapeHtml(p.defaults.extraLabel)}</label>
            <div class="input-wrap">
              <input id="extra-percent" type="number" inputmode="decimal" step="0.1" min="0" max="100" value="${p.defaults.extraPercent}" />
              <span class="input-suffix">%</span>
            </div>
            <small>${escapeHtml(p.defaults.extraHelp)}</small>
          </div>
        </div>

        <div class="reverse-box">
          <h3>Reverse Target Profit Solver</h3>
          <div class="reverse-row">
            <div class="input-wrap">
              <span class="input-prefix">$</span>
              <input id="target-profit" type="number" inputmode="decimal" step="1" min="0" value="15" aria-label="Target Net Profit" />
            </div>
            <span id="reverse-result" class="reverse-result"></span>
          </div>
        </div>
      </div>
    </section>

    <div class="mobile-sticky-profit" id="mobile-sticky-profit" aria-live="polite">
      <div class="msp-left">
        <span class="msp-label">Net Profit</span>
        <strong class="msp-val" id="msp-val">$0.00</strong>
      </div>
      <div class="msp-right">
        <span class="msp-margin" id="msp-margin">0.0%</span>
        <button type="button" class="msp-copy" id="msp-copy">Copy</button>
      </div>
    </div>

    ${renderPartnerCards(p.id)}

    <section class="content-section">
      <h2>${escapeHtml(p.shortName)} ${SITE.year} Fee Schedule Overview</h2>
      <table class="fee-table">
        <thead>
          <tr><th>Fee Type</th><th>${SITE.year} Rate</th></tr>
        </thead>
        <tbody>${feeTableRows}</tbody>
      </table>
    </section>

    <section class="content-section">
      <h2>Frequently Asked Questions</h2>
      ${faqHtml}
    </section>

    <section class="content-section">
      <h2>More Free Seller Calculators</h2>
      <div class="related-links">${related}</div>
    </section>

    <script id="platform-config" type="application/json">${JSON.stringify(p)}</script>`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: p.h1,
      url: `${SITE.domain}/${p.slug}/`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  writeOut(
    `${p.slug}/index.html`,
    renderLayout({
      title: `${p.title} | ${SITE.name}`,
      description: p.metaDescription,
      canonicalPath: `/${p.slug}/`,
      activeSlug: p.slug,
      jsonLd,
      bodyHtml,
    })
  );
}

function buildComparisonPage(c) {
  const byId = Object.fromEntries(PLATFORMS.map((p) => [p.id, p]));
  const compared = c.platformIds.map((id) => byId[id]).filter(Boolean);

  const cardsHtml = compared
    .map((p) => {
      const logo = PLATFORM_LOGOS[p.id];
      const logoStyle = logo
        ? `background:${logo.bg};${logo.border ? `border:${logo.border};` : ''}`
        : `background:${p.color};`;
      const logoContent = logo ? logo.svg : escapeHtml(p.shortName.slice(0, 2).toUpperCase());
      return `
      <div class="compare-card" id="cmp-card-${p.id}" style="--card-accent:${p.color}">
        <div>
          <div class="platform-card-top">
            <div class="platform-id-wrap">
              <span class="platform-monogram" style="${logoStyle}">${logoContent}</span>
              <div>
                <div class="platform-title">${escapeHtml(p.shortName)}</div>
                <div class="platform-sub-rate">${escapeHtml(QUICK_FEE_SUMMARY[p.id] || '')}</div>
              </div>
            </div>
            <span class="winner-badge" id="cmp-badge-${p.id}" style="display:none">★ Winner</span>
          </div>
          <div style="margin:12px 0 6px;font-size:12px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.04em">Est. Net Profit</div>
          <div class="compare-profit-big" id="cmp-profit-${p.id}">$0.00</div>
        </div>
        <div>
          <div class="compare-meta-row"><span>Total Platform Fees</span><strong id="cmp-fee-${p.id}">$0.00</strong></div>
          <div class="compare-meta-row"><span>Net Profit Margin</span><strong id="cmp-margin-${p.id}">0.0%</strong></div>
          <div style="margin-top:14px">
            <a href="/${p.slug}/" class="open-pill">Full ${escapeHtml(p.shortName)} Calculator →</a>
          </div>
        </div>
      </div>`;
    })
    .join('');

  const headCols = compared.map((p) => `<th>${escapeHtml(p.shortName)}</th>`).join('');
  const tableRows = c.rows
    .map(
      (r) =>
        `<tr><td><strong>${escapeHtml(r[0])}</strong></td>${r
          .slice(1)
          .map((cell) => `<td>${escapeHtml(cell)}</td>`)
          .join('')}</tr>`
    )
    .join('');

  const faqHtml = c.faqs
    .map(
      (f) => `
      <details class="faq-item" open>
        <summary>${escapeHtml(f.q)}</summary>
        <p>${escapeHtml(f.a)}</p>
      </details>`
    )
    .join('');

  const otherComparisons = COMPARISONS.filter((x) => x.slug !== c.slug)
    .map(
      (x) => `
      <a class="compare-link-card" href="/${x.slug}/">
        <strong>${escapeHtml(x.h1)}</strong>
        <span>Compare fees side by side →</span>
      </a>`
    )
    .join('');

  const bodyHtml = `
    <div class="dash-top">
      <div>
        <h1>${escapeHtml(c.h1)}</h1>
        <p style="margin:8px 0 0;color:var(--ink-secondary);max-width:740px;font-size:15px">${escapeHtml(c.subtitle)}</p>
      </div>
      <a href="/" class="cta-black">← All 16 Platforms</a>
    </div>

    <div class="compare-inputs-bar">
      <div class="account-input-row">
        <label for="cmp-price">Item sale price</label>
        <div class="account-input-box"><span>$</span><input id="cmp-price" type="number" step="1" min="0" value="${c.defaultPrice}" /></div>
      </div>
      <div class="account-input-row">
        <label for="cmp-cost">Product cost (COGS)</label>
        <div class="account-input-box"><span>$</span><input id="cmp-cost" type="number" step="1" min="0" value="${c.defaultCost}" /></div>
      </div>
      <div class="account-input-row">
        <label for="cmp-ship">Shipping cost</label>
        <div class="account-input-box"><span>$</span><input id="cmp-ship" type="number" step="0.5" min="0" value="${c.defaultShip}" /></div>
      </div>
    </div>

    <section class="compare-cards-grid" aria-label="Live Side-by-Side Comparison">
      ${cardsHtml}
    </section>

    <div class="verdict-box">
      <h3>${SITE.year} Quick Verdict</h3>
      <p>${escapeHtml(c.verdict)}</p>
    </div>

    <section class="content-section">
      <h2>Side-by-Side ${SITE.year} Fee Breakdown</h2>
      <div style="overflow-x:auto">
        <table class="fee-table">
          <thead>
            <tr><th>Fee / Policy</th>${headCols}</tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
      </div>
    </section>

    <section class="content-section">
      <h2>Frequently Asked Questions</h2>
      ${faqHtml}
    </section>

    <section class="content-section">
      <h2>More ${SITE.year} Platform Comparisons</h2>
      <div class="compare-links-grid">${otherComparisons}</div>
    </section>

    <script id="compare-config" type="application/json">${JSON.stringify({ platformIds: c.platformIds })}</script>`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: c.h1,
      url: `${SITE.domain}/${c.slug}/`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: c.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  writeOut(
    `${c.slug}/index.html`,
    renderLayout({
      title: `${c.title} | ${SITE.name}`,
      description: c.metaDescription,
      canonicalPath: `/${c.slug}/`,
      activeSlug: c.slug,
      jsonLd,
      bodyHtml,
    })
  );
}

function buildStaticPages() {
  writeOut(
    'about/index.html',
    renderLayout({
      title: `About ${SITE.name}`,
      description: `Learn about ${SITE.name}, a free browser-based e-commerce fee and profit calculator suite.`,
      canonicalPath: '/about/',
      activeSlug: 'about',
      bodyHtml: `
        <section class="content-section">
          <h1>About ${escapeHtml(SITE.name)}</h1>
          <p>${escapeHtml(SITE.name)} is a free, fast, mobile-friendly suite of seller fee and profit margin calculators built for online sellers, resellers, and freelancers.</p>
          <p>All calculations run 100% locally in your browser—we never collect or store your product pricing, costs, or sales figures. Fee schedules are reviewed regularly to reflect current ${SITE.year} marketplace policies.</p>
        </section>`,
    })
  );

  writeOut(
    'privacy/index.html',
    renderLayout({
      title: `Privacy Policy | ${SITE.name}`,
      description: `Privacy Policy for ${SITE.name}.`,
      canonicalPath: '/privacy/',
      activeSlug: 'privacy',
      bodyHtml: `
        <section class="content-section">
          <h1>Privacy Policy</h1>
          <p>Last updated: ${SITE.year}</p>
          <p><strong>Local Processing:</strong> All fee and profit calculations on ${escapeHtml(SITE.name)} execute entirely inside your web browser.</p>
          <p><strong>Cookies &amp; Advertising:</strong> Third-party vendors, including Google, may use cookies to serve ads. You may opt out via <a href="https://www.google.com/settings/ads" rel="noopener noreferrer" target="_blank">Google Ads Settings</a>.</p>
        </section>`,
    })
  );

  writeOut(
    'contact/index.html',
    renderLayout({
      title: `Contact | ${SITE.name}`,
      description: `Contact ${SITE.name}.`,
      canonicalPath: '/contact/',
      activeSlug: 'contact',
      bodyHtml: `
        <section class="content-section">
          <h1>Contact Us</h1>
          <p>Spotted a marketplace fee change or want a new platform added? Email us at <strong>hello@sellerfeepilot.com</strong>.</p>
        </section>`,
    })
  );
}

function buildSeoFiles() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${SITE.domain}/`, priority: '1.0' },
    ...PLATFORMS.map((p) => ({ loc: `${SITE.domain}/${p.slug}/`, priority: '0.9' })),
    ...COMPARISONS.map((c) => ({ loc: `${SITE.domain}/${c.slug}/`, priority: '0.85' })),
    { loc: `${SITE.domain}/about/`, priority: '0.4' },
    { loc: `${SITE.domain}/privacy/`, priority: '0.3' },
    { loc: `${SITE.domain}/contact/`, priority: '0.3' },
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  const robots = `User-agent: *
Allow: /

Sitemap: ${SITE.domain}/sitemap.xml
`;

  const adsTxt = `google.com, pub-8390624930424307, DIRECT, f08c47fec0942fa0\n`;

  writeOut('sitemap.xml', sitemap);
  writeOut('robots.txt', robots);
  writeOut('ads.txt', adsTxt);
  writeOut('favicon.svg', FAVICON_SVG);
}

function copyAssets() {
  ensureDir(path.join(DIST, 'assets'));
  for (const file of ['styles.css', 'calc.js']) {
    const src = path.join(ASSETS, file);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(DIST, 'assets', file));
  }
}

fs.rmSync(DIST, { recursive: true, force: true });
ensureDir(DIST);
copyAssets();
buildHomePage();
PLATFORMS.forEach(buildPlatformPage);
COMPARISONS.forEach(buildComparisonPage);
buildStaticPages();
buildSeoFiles();

console.log(`Rebuilt Dribbble-style ${SITE.name} into ${DIST}.`);
