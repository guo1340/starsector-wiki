'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;

function mkEl() {
  return {
    _html: '',
    _text: '',
    attributes: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    set innerHTML(v) { this._html = String(v); },
    get innerHTML() { return this._html; },
    set textContent(v) { this._text = String(v); },
    get textContent() { return this._text; },
    setAttribute(k, v) { this.attributes[k] = v; },
    getAttribute(k) { return this.attributes[k] || null; },
    addEventListener() {},
    querySelector() { return mkEl(); },
    querySelectorAll() { return []; },
    appendChild() {},
    remove() {},
    closest() { return null; },
    focus() {},
    blur() {}
  };
}
const els = {};
['main', 'leftNav', 'rightNav', 'searchInput', 'searchResults', 'menuToggle'].forEach((id) => { els[id] = mkEl(); });
const headEl = mkEl();
global.document = {
  getElementById: (id) => els[id] || null,
  querySelector: () => mkEl(),
  querySelectorAll: () => [],
  createElement: () => mkEl(),
  addEventListener() {},
  get activeElement() { return mkEl(); },
  head: headEl
};
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
global.history = { pushState() {} };
let CURRENT = '/';
global.location = { get pathname() { return CURRENT; }, origin: 'https://starsector.gamewikihub.com' };
global.window = { addEventListener() {}, scrollTo() {}, adsbygoogle: [], __GW_PRERENDER__: true };
global.URL = URL;
global.setTimeout = () => {};

require('./js/data.js');
global.window.WikiData = window.WikiData;
require('./js/meta.js');
global.window.WikiMeta = window.WikiMeta;
const D = window.WikiData;
const M = window.WikiMeta;
const APP = require.resolve('./js/app.js');
const PARTIALS = path.join(ROOT, 'partials');

function escAttr(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escText(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function readPartial(name) {
  return fs.readFileSync(path.join(PARTIALS, name), 'utf8').trim();
}
function pageTemplate() {
  let template = readPartial('layout.html');
  template = template.replace(/<!-- ssw:header -->[\s\S]*?<!-- \/ssw:header -->/, '<!-- ssw:header -->\n' + readPartial('header.html') + '\n    <!-- /ssw:header -->');
  template = template.replace(/<!-- ssw:sidebar -->[\s\S]*?<!-- \/ssw:sidebar -->/, '<!-- ssw:sidebar -->\n' + readPartial('sidebar.html') + '\n    <!-- /ssw:sidebar -->');
  template = template.replace(/<!-- ssw:footer -->[\s\S]*?<!-- \/ssw:footer -->/, '<!-- ssw:footer -->\n' + readPartial('footer.html') + '\n    <!-- /ssw:footer -->');
  return template;
}
function renderRoute(route) {
  CURRENT = route;
  delete require.cache[APP];
  els.main._html = '';
  els.leftNav._html = '';
  els.rightNav._html = '';
  require('./js/app.js');
  return {
    main: els.main._html,
    leftNav: els.leftNav._html,
    rightNav: els.rightNav._html
  };
}
function headBlock(route) {
  const seo = M.seoFor(route);
  return '    ' + [
    `<title>${escText(seo.title)}</title>`,
    `<meta name="description" content="${escAttr(seo.description)}" />`,
    `<meta name="keywords" content="${escAttr((seo.keywords || []).join(', '))}" />`,
    `<link rel="canonical" href="${escAttr(seo.canonical)}" />`,
    ...(route === '/' ? ['<link rel="alternate" type="application/rss+xml" title="GameWikiHub news" href="https://gamewikihub.com/news/feed.xml" />'] : []),
    `<meta property="og:site_name" content="Starsector Wiki" />`,
    `<meta property="og:title" content="${escAttr(seo.ogTitle)}" />`,
    `<meta property="og:description" content="${escAttr(seo.ogDescription)}" />`,
    `<meta property="og:type" content="${escAttr(seo.ogType)}" />`,
    `<meta property="og:url" content="${escAttr(seo.canonical)}" />`,
    `<meta property="og:image" content="${escAttr(seo.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escAttr(seo.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escAttr(seo.ogDescription)}" />`,
    `<meta name="twitter:image" content="${escAttr(seo.ogImage)}" />`
  ].join('\n    ');
}
// Directory pages are served at the trailing-slash URL. Leave files and fragments intact.
function directPageLinks(html) {
  return html.replace(/(<a\b[^>]*?\shref=["'])(\/[\w-]+(?:\/[\w-]+)*)(?=["'?#])/gi, '$1$2/');
}

function buildPage(template, route) {
  let html = template.replace(/\s*<script defer src="\/js\/hub-news\.js"><\/script>/g, '');
  if (route === '/') {
    // The landing page already has its article and primary navigation in HTML.
    html = html.replace('<body class="is-loading">', '<body class="shell-ready main-ready">');
    html = html.replace('</head>', `  <style>
      .sector-hero .hero-copy { container-type: inline-size; }
      .sector-hero .hero-copy h1 {
        font-size: clamp(20px, 6vw, 46px);
        font-size: clamp(20px, 10.5cqi, 82px);
        letter-spacing: .04em;
        overflow-wrap: anywhere;
      }
    </style>
  </head>`);
    html = html.replace('</head>', '  <script defer src="/js/hub-news.js"></script>\n  </head>');
  }
  const planner = route === '/beginner-guides/supply-fuel-basics';
  const freight = route === '/fleet-building/early-game-fleets';
  if (planner || freight || ['/ships', '/fighters', '/weapons'].includes(route) || M.routeInfo(route).kind === 'info') {
    html = html.replace(/\s*<script\b[^>]*\bsrc="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"]*"[^>]*><\/script>/g, '');
  }
  const rendered = renderRoute(route);
  if (route === '/ships') {
    const marker = '<section class="data-panel intel-section"';
    if (rendered.main.split(marker).length !== 2) throw new Error('Missing ship guide');
    rendered.main = rendered.main.replace(marker, () => readPartial('destroyer.html') + marker);
    html = html.replace('</head>', '  <link rel="stylesheet" href="/css/destroyer.css" />\n    <script defer src="/js/destroyer.js"></script>\n  </head>');
  }
  if (freight) {
    const marker = '<div class="article-grid">';
    if (rendered.main.split(marker).length !== 2) throw new Error('Missing early fleet article');
    rendered.main = rendered.main.replace(marker, () => readPartial('freighter.html') + marker);
    html = html.replace('</head>', '  <link rel="stylesheet" href="/css/freighter.css" />\n    <script defer src="/js/freighter.js"></script>\n  </head>');
  }
  if (planner) {
    const marker = '<div class="article-grid">';
    if (!rendered.main.includes(marker)) throw new Error('Missing fleet calculator insertion point');
    rendered.main = rendered.main.replace(marker, () => readPartial('fleet.html') + marker);
    html = html.replace('</head>', '  <link rel="stylesheet" href="/css/fleet.css" />\n    <script defer src="/js/fleet.js"></script>\n  </head>');
  }
  if (!rendered.main.trim()) {
    throw new Error(`Prerender produced empty main content for ${route}`);
  }
  html = html.replace(/<!-- ssw:head -->[\s\S]*?<!-- \/ssw:head -->/, '<!-- ssw:head -->\n' + headBlock(route) + '\n    <!-- /ssw:head -->');
  html = html.replace(/<script type="application\/ld\+json" id="ssw-jsonld">[\s\S]*?<\/script>/, '<script type="application/ld+json" id="ssw-jsonld">' + JSON.stringify(M.jsonLdFor(route)) + '</script>');
  html = html.replace(/<aside class="sector-index" id="leftNav">[\s\S]*?<main id="main">/,
    '<aside class="sector-index" id="leftNav">' + rendered.leftNav + '</aside>\n      <main id="main">');
  html = html.replace(/<main id="main">[\s\S]*?<\/main>/, '<main id="main">' + rendered.main + '</main>');
  html = html.replace(/<aside class="intel-rail" id="rightNav">[\s\S]*?<\/aside>\s*(?:<\/aside>\s*)*<\/div>\s*<footer/,
    '<aside class="intel-rail" id="rightNav">' + rendered.rightNav + '</aside>\n    </div>\n    <footer');
  return directPageLinks(html);
}
function routes() {
  return ['/', '/about', '/privacy-policy', '/contact'].concat(D.categories.map((c) => '/' + c.id)).concat(D.pages.map((p) => '/' + p.category + '/' + p.id));
}
function outPath(route) {
  return route === '/' ? path.join(ROOT, 'index.html') : path.join(ROOT, route.replace(/^\//, ''), 'index.html');
}
function writeSitemap(allRoutes) {
  const urls = allRoutes.map((r) => {
    const loc = M.seoFor(r).canonical;
    const depth = r.split('/').filter(Boolean).length;
    return `  <url><loc>${loc}</loc><lastmod>${r === '/privacy-policy' ? '2026-12-30' : r === '/' ? '2026-12-18' : M.routeInfo(r).page?.lastUpdated || M.routeInfo(r).category?.directory?.lastUpdated || D.site.lastUpdated}</lastmod><changefreq>${r === '/' ? 'daily' : 'weekly'}</changefreq><priority>${r === '/' ? '1.0' : (depth === 1 ? '0.8' : '0.7')}</priority></url>`;
  }).join('\n');
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, 'utf8');
}
function run() {
  const template = pageTemplate();
  const allRoutes = routes();
  allRoutes.forEach((route) => {
    const file = outPath(route);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, staticArticle(route, buildPage(template, route)), 'utf8');
  });
  writeSitemap(allRoutes);
  console.log('Static prerender complete: ' + allRoutes.length + ' HTML files generated.');
}
run();

// Include hand-picked next steps in the static article, even without JavaScript.
function addFurtherReading() {
  const links = {
    "beginner-guides/best-starting-ships/index.html": [
      [
        "https://starsector.gamewikihub.com/ships/frigates/",
        "Compare frigate roles"
      ]
    ],
    "beginner-guides/make-credits-fast/index.html": [
      [
        "https://starsector.gamewikihub.com/economy/smuggling-guide/",
        "Weigh smuggling profits against patrol scans"
      ]
    ],
    "colonies/industries/index.html": [
      [
        "https://starsector.gamewikihub.com/mods/industrial-evolution/",
        "Explore Industrial Evolution"
      ]
    ],
    "combat/armor-mechanics/index.html": [
      [
        "https://starsector.gamewikihub.com/weapons/best-weapons/",
        "Choose weapons for shields and armor"
      ]
    ],
    "combat/battle-positioning/index.html": [
      [
        "https://starsector.gamewikihub.com/guides/ai-manipulation/",
        "Read combat AI behavior"
      ]
    ],
    "combat/flux-management/index.html": [
      [
        "https://starsector.gamewikihub.com/ships/phase-ships/",
        "Plan a safe phase ship attack"
      ]
    ],
    "combat/shield-mechanics/index.html": [
      [
        "https://starsector.gamewikihub.com/combat/armor-mechanics/",
        "Understand armor damage"
      ]
    ],
    "exploration/salvaging/index.html": [
      [
        "https://starsector.gamewikihub.com/exploration/domain-era-ruins/",
        "Search Domain-era ruins"
      ]
    ],
    "exploration/warning-beacons/index.html": [
      [
        "https://starsector.gamewikihub.com/factions/remnants/",
        "Prepare for a Remnant encounter"
      ]
    ],
    "factions/sindrian-diktat/index.html": [
      [
        "https://gamewikihub.com/news/starsector-0985a-diktat/",
        "Sindrian Diktat changes in Starsector 0.98.5a"
      ]
    ],
    "fighters/carrier-doctrine/index.html": [
      [
        "https://starsector.gamewikihub.com/combat/fighter-control/",
        "Control carrier fighters in combat"
      ]
    ],
    "fleet-building/index.html": [
      [
        "https://starsector.gamewikihub.com/guides/fleet-doctrine-theory/",
        "Choose a fleet doctrine"
      ]
    ],
    "fleet-building/exploration-fleets/index.html": [
      [
        "https://starsector.gamewikihub.com/skills/best-industry-skills/",
        "Compare industry skills for fleet logistics"
      ]
    ],
    "guides/flux-warfare/index.html": [
      [
        "https://starsector.gamewikihub.com/weapons/energy-weapons/",
        "Compare energy weapon damage types"
      ]
    ],
    "guides/officer-min-maxing/index.html": [
      [
        "https://starsector.gamewikihub.com/skills/ai-officer-builds/",
        "Plan AI officer builds"
      ],
      [
        "https://starsector.gamewikihub.com/skills/best-leadership-skills/",
        "Review leadership skill choices"
      ]
    ],
    "hullmods/logistics-hullmods/index.html": [
      [
        "https://starsector.gamewikihub.com/hullmods/s-mod-planning/",
        "Budget ordnance points for S-mods"
      ]
    ],
    "mods/nexerelin/index.html": [
      [
        "https://starsector.gamewikihub.com/mods/tahlan-shipworks/",
        "Review Tahlan Shipworks"
      ]
    ],
    "mods/starship-legends/index.html": [
      [
        "https://starsector.gamewikihub.com/mods/ship-weapon-pack/",
        "Check Ship/Weapon Pack bounty rewards"
      ]
    ],
    "patch-notes/mod-compatibility/index.html": [
      [
        "https://starsector.gamewikihub.com/mods/best-mods/",
        "Choose mods for a new campaign"
      ]
    ],
    "ships/best-ships/index.html": [
      [
        "https://starsector.gamewikihub.com/guides/best-ship-tier-list/",
        "Compare ships by role"
      ]
    ],
    "ships/capital-ships/index.html": [
      [
        "https://starsector.gamewikihub.com/fleet-building/endgame-fleets/",
        "Plan an endgame fleet"
      ]
    ],
    "ships/carriers/index.html": [
      [
        "https://starsector.gamewikihub.com/fleet-building/carrier-fleets/",
        "Build a carrier fleet"
      ]
    ],
    "skills/officer-training/index.html": [
      [
        "https://starsector.gamewikihub.com/skills/best-combat-skills/",
        "Compare combat skill choices"
      ]
    ]
  };
  const escapeText = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const [name, items] of Object.entries(links)) {
    const file = require('path').join(__dirname, name);
    const doc = fs.readFileSync(file, 'utf8');
    if (doc.split('</main>').length !== 2 || doc.includes('aria-label="Further reading"')) {
      throw new Error('Unexpected article layout in ' + name);
    }
    const anchors = items.map(([url, label]) =>
      '<a style="display:block;min-width:0;padding:.5rem 0;overflow-wrap:anywhere;text-decoration:underline;text-underline-offset:.22em;color:inherit;font-size:1rem" href="' + url + '">' + escapeText(label) + '</a>'
    ).join('');
    const nav = '<nav aria-label="Further reading" style="display:flex;flex-wrap:wrap;align-items:center;gap:.55rem 1rem;margin:2.25rem 0 1.25rem;padding:1rem;border:1px solid currentColor;border-radius:.45rem;text-align:left;line-height:1.45"><strong style="font-size:.9rem">Further reading</strong>' + anchors + '</nav>';
    fs.writeFileSync(file, doc.replace('</main>', () => nav + '\n</main>'));
  }
}
addFurtherReading();

// Serve the article immediately. Only interactive navigation waits for app.js.
function staticArticle(route, html) {
  const key = route.replace(/\/+$/, '');
  if (!key || key === '/404' || /<meta name="robots" content="noindex/i.test(html)) return html;
  const collections = {
    "/beginner-guides/supply-fuel-basics": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=starsector.beginner-guides.supply-fuel-basics,starsector.beginner-guides.supply-fuel-basics.trade-plan,starsector.fleet-building.early-game-fleets\">Trade run in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Reserve fuel for the return trip, compare profit per day and check how many trips would cover a freighter.</p></nav>",
    "/fleet-building/early-game-fleets": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=starsector.beginner-guides.supply-fuel-basics,starsector.beginner-guides.supply-fuel-basics.trade-plan,starsector.fleet-building.early-game-fleets\">Trade run in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Reserve fuel for the return trip, compare profit per day and check how many trips would cover a freighter.</p></nav>"
  };
  const pack = collections[key];
  const styles = `<style id="gwh-static">
    html[data-gwh-static] .load-buffer { display: none !important; }
    body.is-loading :is(.command-top, .transmission-bar, .sector-index, .intel-rail, .site-footer) { opacity: 1; transform: none; }
    html[data-gwh-static] #main { min-width: 0; visibility: visible; opacity: 1; pointer-events: auto; transform: none; }
    html[data-gwh-static]:not(.gwh-bound) :is(.sector-search, #menuToggle) { display: none; }
    #main .gwh-collection { display: block; margin: 2rem 0 1rem; padding: 1rem 1.15rem; border-inline-start: .22rem solid currentColor; background: color-mix(in srgb,currentColor 5%,transparent); font: inherit; line-height: 1.55; overflow-wrap: anywhere; }
    #main .gwh-collection a { display: inline-block; padding: .25rem 0; font-weight: 700; text-decoration: underline; text-underline-offset: .18em; }
    #main .gwh-collection a:focus-visible { outline: 2px solid currentColor; outline-offset: .2rem; }
    #main .gwh-collection p { margin: .3rem 0 0; color: inherit; }
  </style>`;
  return html.replace('<html lang="en">', '<html lang="en" data-gwh-static>')
    .replace(/<body class="(?:is-loading|pzw-loading|site-loading)">/, '<body class="shell-ready main-ready">')
    .replace('</head>', () => styles + '\n</head>')
    .replace('src="/js/app.js"', 'src="/js/app.js?v=static-20270102"')
    .replace('</main>', () => (pack || '') + '</main>');
}
