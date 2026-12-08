/* Slide art for the prototype. Pure HTML strings, sized with container units
   so one slide scales from a 120px thumb to a 400px hero.
   look: 'clean' | 'bold' | 'soft' | 'split'  = default looks in brand colours + fonts
   look: 'company'                              = full company mode (colours, fonts, logo, shapes, pictures) */
(function () {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const col = (b, role) => (b.colors.find((c) => c.role === role) || b.colors[0]).hex;

  function palette(b) {
    return { p: col(b, 'Primary'), a: col(b, 'Accent'), h: col(b, 'Highlight'), d: col(b, 'Dark'), l: col(b, 'Light') };
  }
  /* Font stacks: the brand's own font first, then the free look-alike the strip uses. */
  const hfOf = (b) => `font-family:${b.fonts.hcss || `'${b.fonts.heading}',sans-serif`}`;
  const bfOf = (b) => `font-family:${b.fonts.bcss || `'${b.fonts.body}',sans-serif`}`;

  /* Real brands: the back end cut each logo version off its own background, so pick
     the version whose background is closest to where the logo sits. */
  const dist = (x, y) => rgb(x).reduce((t, v, i) => t + Math.abs(v - rgb(y)[i]), 0);
  function variant(b, bg) {
    const all = [b.logo, ...b.logos.filter((l) => l.label.toLowerCase() !== 'symbol')];
    return all.reduce((best, l) => (dist(l.bg, bg) < dist(best.bg, bg) ? l : best), all[0]);
  }
  /* Real website picture. i picks one; the list wraps. */
  function realPic(b, i) {
    const src = typeof i === 'string' ? i : b.pictures[i % b.pictures.length];
    return `<div class="cs-photo is-real"><img src="${src}" alt="" decoding="async"></div>`;
  }

  /* Logo mark: rounded tile + letter, then wordmark. Drawn, not fetched. */
  function logo(b, opts = {}) {
    const c = palette(b);
    if (b.real) {
      if (opts.markOnly) {
        /* Square slots: the symbol if the brand has one, else the wordmark on its brand tile */
        const v = b.symbol || variant(b, c.p), pad = b.symbol ? 5 : 3;
        if (!b.symbol && v.ar > 2.6) {
          return `<svg viewBox="0 0 40 40" class="cs-logo-mark" aria-hidden="true"><rect width="40" height="40" fill="${c.p}"/>
            <text x="20" y="28" text-anchor="middle" font-family="${b.fonts.hcss}" font-weight="700" font-size="22" fill="${lum(c.p) > 0.6 ? c.d : '#FFFFFF'}">${esc(b.name.charAt(0))}</text></svg>`;
        }
        return `<svg viewBox="0 0 40 40" class="cs-logo-mark" aria-hidden="true"><rect width="40" height="40" fill="${v.bg}"/>
          <image href="${v.src}" x="${pad}" y="${pad}" width="${40 - 2 * pad}" height="${40 - 2 * pad}" preserveAspectRatio="xMidYMid meet"/></svg>`;
      }
      const v = variant(b, opts.on || (opts.invert ? c.p : c.l));
      return `<span class="cs-logo is-img"><img src="${v.src}" alt="${esc(b.name)}" style="aspect-ratio:${v.ar}"></span>`;
    }
    const mark = `<svg viewBox="0 0 40 40" class="cs-logo-mark" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="${opts.invert ? c.l : c.p}"/>
      <circle cx="31" cy="9" r="4.5" fill="${c.a}"/>
      <text x="20" y="28.5" text-anchor="middle" font-family="'${b.fonts.heading}', sans-serif" font-weight="700" font-size="22" fill="${opts.invert ? c.p : c.l}">${esc(b.logo.toUpperCase())}</text>
    </svg>`;
    if (opts.markOnly) return mark;
    return `<span class="cs-logo" style="font-family:'${b.fonts.heading}',sans-serif;color:${opts.invert ? c.l : c.d}">${mark}<span>${esc(b.name)}</span></span>`;
  }

  /* Brand shapes taken from the website: one motif per brand. */
  function motif(b, cls = '') {
    const c = palette(b);
    if (b.motif === 'waves') {
      return `<svg class="cs-motif ${cls}" viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 120 Q50 90 100 120 T200 120 V200 H0Z" fill="${c.h}" opacity=".9"/>
        <path d="M0 145 Q50 115 100 145 T200 145 V200 H0Z" fill="${c.p}"/>
        <path d="M0 172 Q50 150 100 172 T200 172 V200 H0Z" fill="${c.a}"/>
      </svg>`;
    }
    if (b.motif === 'dots') {
      let dots = '';
      for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) dots += `<circle cx="${30 + x * 16}" cy="${30 + y * 16}" r="3" fill="${c.p}" opacity=".35"/>`;
      return `<svg class="cs-motif ${cls}" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="150" cy="150" r="80" fill="${c.a}"/>
        <circle cx="150" cy="150" r="46" fill="${c.h}"/>
        ${dots}
      </svg>`;
    }
    return `<svg class="cs-motif ${cls}" viewBox="0 0 200 200" aria-hidden="true">
      <path d="M200 40 A160 160 0 0 0 40 200 H200Z" fill="${c.p}"/>
      <path d="M200 90 A110 110 0 0 0 90 200 H200Z" fill="${c.a}"/>
      <path d="M200 140 A60 60 0 0 0 140 200 H200Z" fill="${c.h}"/>
    </svg>`;
  }

  /* Illustration in the brand's own style (pulled from the website). */
  function illustration(b) {
    if (b.real) return realPic(b, 2);
    const c = palette(b);
    return `<svg class="cs-illus" viewBox="0 0 160 120" aria-hidden="true">
      <rect x="0" y="0" width="160" height="120" rx="10" fill="${c.l}"/>
      <circle cx="122" cy="34" r="18" fill="${c.h}"/>
      <path d="M0 96 Q40 60 80 86 T160 70 V120 H0Z" fill="${c.p}"/>
      <path d="M0 108 Q50 84 100 104 T160 98 V120 H0Z" fill="${c.d}" opacity=".85"/>
      <rect x="26" y="40" width="34" height="44" rx="6" fill="${c.a}"/>
      <rect x="32" y="48" width="22" height="4" rx="2" fill="${c.l}"/>
      <rect x="32" y="56" width="14" height="4" rx="2" fill="${c.l}" opacity=".7"/>
    </svg>`;
  }

  /* Photo from the website, shown with a brand duotone. */
  function photo(b) {
    if (b.real) return realPic(b, 1);
    const c = palette(b);
    return `<div class="cs-photo" style="background:linear-gradient(160deg, ${c.p}, ${c.d})">
      <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <circle cx="118" cy="30" r="12" fill="${c.h}" opacity=".9"/>
        <path d="M0 100 L40 52 L64 74 L96 38 L160 100Z" fill="${c.l}" opacity=".22"/>
        <path d="M0 100 L52 66 L84 88 L120 60 L160 84 V100Z" fill="${c.l}" opacity=".35"/>
      </svg>
    </div>`;
  }

  function lines(n, color, widths) {
    let out = '';
    for (let i = 0; i < n; i++) out += `<i class="cs-line" style="background:${color};width:${(widths || [86, 72, 64, 78])[i % 4]}%"></i>`;
    return `<div class="cs-lines">${out}</div>`;
  }

  function bars(c1, c2) {
    const hs = [42, 58, 50, 74, 88];
    return `<div class="cs-bars">${hs.map((h, i) => `<i style="height:${h}%;background:${i === 4 ? c2 : c1}"></i>`).join('')}</div>`;
  }

  /* The deck's own picture in a default look (before the company style): a plain
     scene in the look's accent, so the slot reads as a picture, not an empty box. */
  function deckPic(acc) {
    return `<div class="cs-ph" style="background:linear-gradient(160deg, ${acc}2E, ${acc}12)">
      <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <circle cx="118" cy="30" r="12" fill="${acc}" opacity=".8"/>
        <path d="M0 100 L40 52 L64 74 L96 38 L160 100Z" fill="${acc}" opacity=".38"/>
        <path d="M0 100 L52 66 L84 88 L120 60 L160 84 V100Z" fill="${acc}" opacity=".62"/>
      </svg></div>`;
  }

  /* One slide. layout: 'title' | 'chart' | 'image' */
  function slide(b, look, layout, title) {
    const c = palette(b);
    const hf = hfOf(b);
    const t = esc(title || 'Untitled');

    if (look === 'company') {
      const body = layout === 'chart'
        ? `<div class="cs-split"><div>${lines(3, c.d + '33')}</div>${bars(c.p, c.a)}</div>`
        : layout === 'image'
          ? `<div class="cs-split">${lines(3, c.d + '33')}${photo(b)}</div>`
          : `<div class="cs-split">${lines(2, c.d + '33', [70, 52])}${illustration(b)}</div>`;
      return `<div class="cs-slide cs-company cs-${layout}" style="background:${c.l};color:${c.d}">
        <div class="cs-top">${logo(b)}<span class="cs-chip" style="background:${c.h};color:${c.d}">${layout === 'chart' ? 'Q1' : '2027'}</span></div>
        <div class="cs-h" style="${hf}">${t}</div>
        ${body}
        ${b.real ? '' : motif(b, 'cs-motif-corner')}
        <div class="cs-foot" style="border-color:${c.d}22">${logo(b, { markOnly: true })}<span>${esc(b.domain)}</span></div>
      </div>`;
    }

    /* Default looks: colours and fonts only. No logo, no shapes, no pictures. */
    const L = {
      clean: { bg: '#FFFFFF', ink: c.d, acc: c.p, sub: c.d + '2a' },
      bold: { bg: c.p, ink: '#FFFFFF', acc: c.h, sub: '#FFFFFF44' },
      soft: { bg: c.l, ink: c.d, acc: c.a, sub: c.d + '26' },
      split: { bg: '#FFFFFF', ink: c.d, acc: c.p, sub: c.d + '2a' },
    }[look] || { bg: '#FFFFFF', ink: c.d, acc: c.p, sub: c.d + '2a' };

    const body = layout === 'chart'
      ? `<div class="cs-split"><div>${lines(3, L.sub)}</div>${bars(L.sub, L.acc)}</div>`
      : layout === 'image'
        ? `<div class="cs-split">${lines(3, L.sub)}${deckPic(L.acc)}</div>`
        : lines(2, L.sub, [60, 44]);

    return `<div class="cs-slide cs-look-${look} cs-${layout}" style="background:${L.bg};color:${L.ink}">
      ${look === 'split' ? `<div class="cs-band" style="background:${c.p}"></div>` : ''}
      <i class="cs-rule" style="background:${L.acc}"></i>
      <div class="cs-h" style="${hf}">${t}</div>
      ${body}
    </div>`;
  }

  /* Colour helpers for the brand guide: blend two hex colours, pick readable text. */
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
  const mix = (a, b2, t) => '#' + rgb(a).map((v, i) => Math.round(v * (1 - t) + rgb(b2)[i] * t).toString(16).padStart(2, '0')).join('').toUpperCase();
  const lum = (h) => { const [r, g, bl] = rgb(h); return (0.299 * r + 0.587 * g + 0.114 * bl) / 255; };

  /* Website pictures, drawn as brand duotones. kind: land | people | product | detail */
  function pic(b, kind) {
    if (b.real) return realPic(b, { land: 0, people: 1, product: 2, detail: 3 }[kind] || 0);
    const c = palette(b);
    if (kind === 'people') {
      return `<div class="cs-photo" style="background:linear-gradient(160deg, ${c.a}, ${c.p})">
        <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <circle cx="62" cy="42" r="15" fill="${c.l}" opacity=".92"/>
          <path d="M32 100 Q34 64 62 62 Q90 64 92 100Z" fill="${c.l}" opacity=".92"/>
          <circle cx="110" cy="50" r="12" fill="${c.d}" opacity=".5"/>
          <path d="M86 100 Q88 72 110 70 Q132 72 134 100Z" fill="${c.d}" opacity=".5"/>
        </svg></div>`;
    }
    if (kind === 'product') {
      return `<div class="cs-photo" style="background:${c.h}">
        <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect x="26" y="18" width="108" height="70" rx="6" fill="#FFFFFF"/>
          <path d="M32 18 H128 A6 6 0 0 1 134 24 V30 H26 V24 A6 6 0 0 1 32 18Z" fill="${c.p}"/>
          <rect x="36" y="42" width="40" height="5" rx="2.5" fill="${c.d}" opacity=".7"/>
          <rect x="36" y="52" width="28" height="5" rx="2.5" fill="${c.d}" opacity=".3"/>
          <rect x="88" y="40" width="36" height="38" rx="4" fill="${c.a}"/>
        </svg></div>`;
    }
    if (kind === 'detail') {
      return `<div class="cs-photo" style="background:linear-gradient(200deg, ${c.d}, ${c.p})">
        <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <circle cx="96" cy="54" r="34" fill="${c.a}" opacity=".9"/>
          <circle cx="96" cy="54" r="18" fill="${c.h}"/>
          <path d="M0 100 Q40 70 80 86 T160 78 V100Z" fill="${c.l}" opacity=".25"/>
        </svg></div>`;
    }
    return photo(b);
  }

  /* The brand guide the back end builds (same sections as the moods_fetch strips):
     cover, logo, colours, type, pictures, cards and buttons, voice. */
  /* The bits of a strip style we reuse: colours, border, corners (px on a 600px strip -> card units). */
  function look(style, px) {
    const get = (k) => ((style || '').match(new RegExp('(?:^|;)\\s*' + k + ':\\s*([^;]+)')) || [])[1];
    const out = [];
    ['background', 'color', 'border', 'box-shadow'].forEach((k) => { const v = get(k); if (v) out.push(`${k}:${v.trim()}`); });
    const r = parseFloat(get('border-radius'));
    if (!isNaN(r)) out.push(`border-radius:${r >= 40 ? '99px' : px ? r + 'px' : (r / 6).toFixed(2) + 'cqw'}`);
    return out.join(';');
  }

  /* Real brand guide: every card filled from the brand's strip. */
  function realGuideCards(b) {
    const g = b.guide, hf = hfOf(b), bf = bfOf(b), cv = b.cover, k = b.cards, v = b.voice;
    const eb = (t) => `<div class="cs-g-eb">${t}</div>`;
    const card = (inner, cls = '', style = '') => `<div class="cs-g-card ${cls}" style="--d:@D;${style}"><div class="cs-g-in">${inner}</div></div>`;
    const sw = (x, cls) => `<div class="cs-g-sw ${cls}" style="background:${x.hex};color:${x.ink}"><span>${esc(x.name)}</span><span>${x.hex}</span></div>`;
    const lh = (l) => Math.max(5, Math.min(11, Math.sqrt(180 / l.ar))).toFixed(2);
    const own = b.pictures.filter((x) => x !== cv.pic);
    const coverPic = cv.pic || own[1] || own[0];
    const pics = cv.pic || own.length < 2 ? own : [own[0], ...own.slice(2), own[1]];
    const btn = (x) => `<span class="cs-g-btn" style="${bf};${look(x.style)}">${esc(x.label)}</span>`;
    return [
      card(`<div class="cs-g-top"><img class="cs-g-logo" src="${b.logo.src}" alt="${esc(b.name)}" style="height:${lh(b.logo)}cqw;aspect-ratio:${b.logo.ar}"><span class="cs-g-eb">Brand guide</span></div>
        <div class="cs-g-split">
          <div class="cs-g-copy"><div class="cs-g-hl" style="${hf};font-weight:${cv.weight || 700}">${esc(cv.headline)}</div>${cv.cta ? btn(cv.cta) : ''}</div>
          <div class="cs-g-pic">${realPic(b, coverPic)}</div>
        </div>`, 'cs-g-cover', `background:${cv.bg};color:${cv.ink}`),
      card(`${eb('Logo')}<div class="cs-g-tiles" data-n="${b.logos.length}">${b.logos.map((l) => `<div class="cs-g-tile" style="background:${l.bg};${lum(l.bg) > 0.9 ? `box-shadow:inset 0 0 0 1px ${b.page.line};` : ''}">
          <span class="cs-g-lbox"><img src="${l.src}" alt="" style="--ar:${l.ar}"></span><em class="cs-g-lab" style="color:${l.labelInk}">${esc(l.label)}</em></div>`).join('')}</div>`),
      card(`${eb('Colours')}${sw(b.colours[0], 'is-big')}
        ${b.colours.length > 1 ? `<div class="cs-g-sws" style="grid-template-columns:repeat(${Math.min(b.colours.length - 1, 3)},1fr)">${b.colours.slice(1, 4).map((x) => sw(x, '')).join('')}</div>` : ''}
        <div class="cs-g-sub">Neutrals</div>
        <div class="cs-g-ramp" style="box-shadow:inset 0 0 0 1px ${b.page.line}">${b.neutrals.map((h) => `<i style="background:${h}"></i>`).join('')}</div>`),
      card(`${eb('Type')}
        <div class="cs-g-type"><b style="${hf}">Aa</b><div>
          <div class="cs-g-fam"><strong style="${hf}">${esc(b.fonts.heading)}</strong><small>${esc(b.fonts.headingNote)}</small></div>
          ${b.fonts.count > 1 ? `<div class="cs-g-fam"><strong style="${bf}">${esc(b.fonts.body)}</strong><small>${esc(b.fonts.bodyNote)}</small></div>` : ''}
        </div></div>
        <div class="cs-g-sample" style="${hf}">${esc(g.sample)}</div>
        ${b.type.body ? `<div class="cs-g-tb" style="${bf}">${esc(b.type.body)}</div>` : ''}`),
      card(`${eb('Pictures')}<div class="cs-g-pics">${pics.slice(0, 3).map((x) => `<div>${realPic(b, x)}</div>`).join('')}</div>`),
      card(`${eb('Cards and buttons')}
        <div class="cs-g-cards${k.stat ? '' : ' is-one'}">
          ${k.stat ? `<div class="cs-g-stat" style="${look(k.statStyle)}"><b style="${hf}">${esc(k.stat[0])}</b><span style="${bf}">${esc(k.stat[1])}</span></div>` : ''}
          <div class="cs-g-note" style="${look(k.style)}"><b style="${hf}">${esc(k.title)}</b><span class="cs-g-nb" style="${bf}">${esc(k.body)}</span></div>
        </div>
        ${k.buttons.length ? `<div class="cs-g-btns">${k.buttons.map(btn).join('')}</div>` : ''}`),
      card(`${eb('Voice')}
        ${v.words.length ? `<div class="cs-g-chips">${v.words.map((w) => `<span style="${bf};${look(v.chipStyle)}">${esc(w)}</span>`).join('')}</div>` : ''}
        <div class="cs-g-vl" style="${bf}">${esc(v.line)}</div>
        ${v.quote ? `<div class="cs-g-q" style="${hf}">“${esc(v.quote)}”</div>${v.by ? `<div class="cs-g-by">${esc(v.by)}</div>` : ''}` : (v.samples || []).map((t) => `<div class="cs-g-q" style="${hf}">${esc(t)}</div>`).join('')}`),
    ];
  }

  function guideCards(b) {
    if (b.real) return realGuideCards(b);
    const c = palette(b);
    const g = b.guide || {};
    const hf = hfOf(b);
    const bf = bfOf(b);
    const on = (hex) => (lum(hex) > 0.6 ? c.d : '#FFFFFF');
    const role = (r) => b.colors.find((x) => x.role === r) || b.colors[0];
    const eb = (t) => `<div class="cs-g-eb">${t}</div>`;
    const sw = (x, cls) => `<div class="cs-g-sw ${cls}" style="background:${x.hex};color:${on(x.hex)}"><span>${esc(x.role)}</span><span>${x.hex}</span></div>`;
    const tile = (bg, inner, label, dark) =>
      `<div class="cs-g-tile" style="background:${bg};${dark ? '' : `box-shadow:inset 0 0 0 1px ${c.d}1a;`}">${inner}<em class="cs-g-lab" style="color:${dark ? '#FFFFFF' : c.d}">${label}</em></div>`;
    const ramp = ['#FFFFFF', c.l, mix(c.l, c.d, 0.18), mix(c.l, c.d, 0.42), mix(c.l, c.d, 0.7), c.d];
    const cta = g.cta || `Try ${b.name}`;
    const stat = g.stat || ['10k+', `Teams on ${b.name}`];
    /* Outer card = size container; .cs-g-in holds the content, so its padding
       and gaps are measured against the card, not the whole hero. */
    const card = (inner, cls = '', style = '') => `<div class="cs-g-card ${cls}" style="--d:@D;${style}"><div class="cs-g-in">${inner}</div></div>`;
    return [
      card(`<div class="cs-g-top">${logo(b, { invert: lum(c.p) < 0.6 })}<span class="cs-g-eb">Brand guide</span></div>
        <div class="cs-g-split">
          <div class="cs-g-copy"><div class="cs-g-hl" style="${hf}">${esc(g.headline || b.name)}</div>
            <span class="cs-g-btn" style="${bf};background:${c.h};color:${on(c.h)}">${esc(cta)}</span></div>
          <div class="cs-g-pic">${pic(b, 'people')}</div>
        </div>`, 'cs-g-cover', `background:${c.p};color:${on(c.p)}`),
      card(`${eb('Logo')}<div class="cs-g-tiles">
        ${tile('#FFFFFF', logo(b), 'Light')}
        ${tile(c.p, logo(b, { invert: true }), 'Brand', true)}
        ${tile(c.d, logo(b, { invert: true }), 'Dark', true)}
        ${tile('#FFFFFF', `<i class="cs-g-sym">${logo(b, { markOnly: true })}</i>`, 'Symbol')}
      </div>`),
      card(`${eb('Colours')}
        ${sw(role('Primary'), 'is-big')}
        <div class="cs-g-sws">${['Accent', 'Highlight', 'Dark'].map((r) => sw(role(r), '')).join('')}</div>
        <div class="cs-g-sub">Neutrals</div>
        <div class="cs-g-ramp" style="box-shadow:inset 0 0 0 1px ${c.d}1a">${ramp.map((h) => `<i style="background:${h}"></i>`).join('')}</div>`),
      card(`${eb('Type')}
        <div class="cs-g-type"><b style="${hf}">Aa</b><div>
          <div class="cs-g-fam"><strong style="${hf}">${esc(b.fonts.heading)}</strong><small>headings · 500 · 700</small></div>
          <div class="cs-g-fam"><strong style="${bf}">${esc(b.fonts.body)}</strong><small>text · 400 · 500</small></div>
        </div></div>
        <div class="cs-g-sample" style="${hf}">${esc(g.sample || b.name)}</div>
        <div class="cs-g-lines"><i></i><i></i></div>`),
      card(`${eb('Pictures')}
        <div class="cs-g-pics">${['land', 'people', 'product'].map((k) => `<div>${pic(b, k)}</div>`).join('')}</div>`),
      card(`${eb('Cards and buttons')}
        <div class="cs-g-cards">
          <div class="cs-g-stat" style="background:${c.d};color:#FFFFFF"><b style="${hf}">${esc(stat[0])}</b><span style="${bf}">${esc(stat[1])}</span></div>
          <div class="cs-g-note" style="background:#FFFFFF"><b style="${hf}">${esc(g.sample || b.name)}</b><span class="cs-g-lines"><i></i><i></i></span></div>
        </div>
        <div class="cs-g-btns"><span class="cs-g-btn" style="${bf};background:${c.p};color:${on(c.p)}">${esc(cta)}</span><span class="cs-g-btn" style="${bf};color:${c.d};box-shadow:inset 0 0 0 1px ${c.d}">${esc(g.cta2 || 'See how it works')}</span></div>`),
      card(`${eb('Voice')}
        <div class="cs-g-chips">${(g.voice || ['clear', 'confident', 'friendly']).map((v) => `<span style="${bf};background:${c.p};color:${on(c.p)}">${esc(v)}</span>`).join('')}</div>
        <div class="cs-g-vl" style="${bf}">${esc(g.voiceLine || '')}</div>`),
    ];
  }

  /* Hero art for the ready dialog and email: the company's brand guide as a row
     of section cards that drifts past. Two copies of the row make the loop seamless. */
  function collage(b) {
    const c = palette(b);
    const cards = guideCards(b);
    const row = (from) => cards.map((h, i) => h.replace('--d:@D', `--d:${from + i}`)).join('');
    const pg = b.real ? b.page : { bg: c.l, ink: c.d, muted: mix(c.d, c.l, 0.38) };
    return `<div class="cs-collage" aria-hidden="true" style="--gl:${pg.bg};--gd:${pg.ink};--gm:${pg.muted};--gf:${b.fonts.bcss || 'Inter, sans-serif'};background:${mix('#ECECEE', c.p, 0.06)}">
      <div class="cs-g-view"><div class="cs-g-track">${row(0)}${row(cards.length)}</div></div>
    </div>`;
  }

  window.CS = { slide, logo, motif, collage, palette, esc, pic, hfOf, bfOf, look };
})();
