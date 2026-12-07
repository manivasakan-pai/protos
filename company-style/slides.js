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

  /* Logo mark: rounded tile + letter, then wordmark. Drawn, not fetched. */
  function logo(b, opts = {}) {
    const c = palette(b);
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

  /* One slide. layout: 'title' | 'chart' | 'image' */
  function slide(b, look, layout, title) {
    const c = palette(b);
    const hf = `font-family:'${b.fonts.heading}',sans-serif`;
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
        ${motif(b, 'cs-motif-corner')}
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
        ? `<div class="cs-split">${lines(3, L.sub)}<div class="cs-ph" style="background:${L.sub}"></div></div>`
        : lines(2, L.sub, [60, 44]);

    return `<div class="cs-slide cs-look-${look} cs-${layout}" style="background:${L.bg};color:${L.ink}">
      ${look === 'split' ? `<div class="cs-band" style="background:${c.p}"></div>` : ''}
      <i class="cs-rule" style="background:${L.acc}"></i>
      <div class="cs-h" style="${hf}">${t}</div>
      ${body}
    </div>`;
  }

  /* Hero art for the ready dialog and email: what we pulled from the website. */
  function collage(b) {
    const c = palette(b);
    const sw = b.colors.map((x, i) => `<i class="cs-sw" style="background:${x.hex};--i:${i}"></i>`).join('');
    return `<div class="cs-collage" style="--cl:${c.l};--cp:${c.p}">
      <div class="cs-col-bg" style="background:radial-gradient(120% 120% at 100% 0%, ${c.h}55, transparent 55%), radial-gradient(90% 90% at 0% 100%, ${c.p}26, transparent 60%), ${c.l}"></div>
      <div class="cs-piece cs-p-logo" style="--d:0">${logo(b, { markOnly: true })}</div>
      <div class="cs-piece cs-p-sw" style="--d:1">${sw}</div>
      <div class="cs-piece cs-p-font" style="--d:2;color:${c.d}">
        <b style="font-family:'${b.fonts.heading}',sans-serif">Aa</b>
        <span><em style="font-family:'${b.fonts.heading}',sans-serif">${esc(b.fonts.heading)}</em><em style="font-family:'${b.fonts.body}',sans-serif">${esc(b.fonts.body)}</em></span>
      </div>
      <div class="cs-piece cs-p-s1" style="--d:3">${slide(b, 'company', 'title', b.name + ' all-hands')}</div>
      <div class="cs-piece cs-p-s2" style="--d:4">${slide(b, 'company', 'chart', 'Growth this quarter')}</div>
      <div class="cs-piece cs-p-ill" style="--d:5">${illustration(b)}</div>
      <div class="cs-piece cs-p-shape" style="--d:6">${motif(b)}</div>
    </div>`;
  }

  window.CS = { slide, logo, motif, collage, palette, esc };
})();
