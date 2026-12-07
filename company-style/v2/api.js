/* Fake APIs for the company style prototype.
   Every call waits a little, logs "[fake api]" in the console and returns
   sample data. Names and shapes match what the real endpoints could return,
   so developers can read this file as the contract sketch.

   Internal name: "mode". User-facing name is picked in the review bar.  */
(function () {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const log = (name, payload) => console.log('[fake api]', name, payload || '');

  /* Sample brands. Fictional companies, drawn here, not fetched. */
  const BRANDS = {
    'zindex.com': {
      name: 'Zindex', domain: 'zindex.com',
      colors: [
        { hex: '#0B6E4F', role: 'Primary' },
        { hex: '#FF6B4A', role: 'Accent' },
        { hex: '#B8E15A', role: 'Highlight' },
        { hex: '#14213D', role: 'Dark' },
        { hex: '#F4EFE6', role: 'Light' },
      ],
      fonts: { heading: 'Space Grotesk', body: 'Inter' },
      motif: 'arcs',
      logo: 'z',
      /* Brand guide copy, as the back end reads it off the website */
      guide: {
        headline: 'Find anything your team has ever made',
        sample: 'Every file, one search away',
        cta: 'Try Zindex free', cta2: 'See how it works',
        stat: ['2.4M', 'Files found every day'],
        voice: ['clear', 'curious', 'practical', 'warm'],
        voiceLine: 'A sharp, friendly guide that gets your team to the right file fast.',
      },
    },
    'northwind.io': {
      name: 'Northwind', domain: 'northwind.io',
      colors: [
        { hex: '#1E3A8A', role: 'Primary' },
        { hex: '#F59E0B', role: 'Accent' },
        { hex: '#38BDF8', role: 'Highlight' },
        { hex: '#0F172A', role: 'Dark' },
        { hex: '#F1F5F9', role: 'Light' },
      ],
      fonts: { heading: 'DM Serif Display', body: 'DM Sans' },
      motif: 'waves',
      logo: 'n',
      guide: {
        headline: 'Freight across the sea, on time',
        sample: 'Every container, tracked to the dock',
        cta: 'Get a quote', cta2: 'Track a shipment',
        stat: ['98%', 'Shipments on time'],
        voice: ['steady', 'direct', 'expert', 'calm'],
        voiceLine: 'A calm, expert partner that keeps every shipment moving.',
      },
    },
    'lumenhealth.com': {
      name: 'Lumen Health', domain: 'lumenhealth.com',
      colors: [
        { hex: '#6D28D9', role: 'Primary' },
        { hex: '#EC4899', role: 'Accent' },
        { hex: '#FDE68A', role: 'Highlight' },
        { hex: '#1E1B2E', role: 'Dark' },
        { hex: '#FAF5FF', role: 'Light' },
      ],
      fonts: { heading: 'Fraunces', body: 'Manrope' },
      motif: 'dots',
      logo: 'l',
      guide: {
        headline: 'Care that fits around your life',
        sample: 'See a doctor the same day',
        cta: 'Book a visit', cta2: 'Find a clinic',
        stat: ['40k', 'Patients seen each month'],
        voice: ['kind', 'clear', 'reassuring', 'human'],
        voiceLine: 'A kind, clear voice that makes care feel simple and close.',
      },
    },
  };

  /* Any other domain: build a steady palette from the domain name. */
  function brandFromDomain(domain) {
    let h = 0;
    for (const c of domain) h = (h * 31 + c.charCodeAt(0)) % 360;
    /* hex out, so slide art can add alpha (#RRGGBBAA) */
    const hsl = (hh, s, l) => {
      hh = ((hh % 360) + 360) % 360; s /= 100; l /= 100;
      const k = (n) => (n + hh / 30) % 12;
      const a = s * Math.min(l, 1 - l);
      const f = (n) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))));
      return '#' + [f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
    };
    const word = domain.split('.')[0].replace(/[^a-z0-9]/gi, '') || 'acme';
    const fontsList = [
      { heading: 'Space Grotesk', body: 'Inter' },
      { heading: 'DM Serif Display', body: 'DM Sans' },
      { heading: 'Fraunces', body: 'Manrope' },
    ];
    const name = word.charAt(0).toUpperCase() + word.slice(1);
    return {
      name, domain,
      guide: {
        headline: `${name} for teams that move fast`,
        sample: 'Built for the way you work',
        cta: `Try ${name}`, cta2: 'See how it works',
        stat: ['10k+', `Teams on ${name}`],
        voice: ['clear', 'confident', 'friendly', 'practical'],
        voiceLine: `A clear, confident voice that says what ${name} does and why it helps.`,
      },
      colors: [
        { hex: hsl(h, 70, 32), role: 'Primary' },
        { hex: hsl(h + 150, 85, 60), role: 'Accent' },
        { hex: hsl(h + 60, 75, 70), role: 'Highlight' },
        { hex: hsl(h, 45, 14), role: 'Dark' },
        { hex: hsl(h, 40, 96), role: 'Light' },
      ],
      fonts: fontsList[h % 3],
      motif: ['arcs', 'waves', 'dots'][h % 3],
      logo: word.charAt(0).toLowerCase(),
    };
  }

  function brandFor(domain) {
    const d = (domain || 'zindex.com').toLowerCase().trim();
    return BRANDS[d] || brandFromDomain(d);
  }

  const DECKS = [
    { id: 'd1', title: 'Q1 product roadmap', slides: 9, edited: 'Edited 3 hours ago', look: 'clean', layout: 'title' },
    { id: 'd2', title: 'Customer onboarding playbook', slides: 12, edited: 'Edited 4 hours ago', look: 'bold', layout: 'chart' },
    { id: 'd3', title: 'December all-hands', slides: 7, edited: 'Edited 5 hours ago', look: 'soft', layout: 'image' },
  ];

  window.API = {
    brandFor,

    /* GET brandfetch.com/v2/brands/{domain}: colours, fonts, logo. Runs at sign-up (not shown in this proto). */
    async brandfetch(domain) {
      log('GET /brandfetch', { domain });
      await wait(900);
      const b = brandFor(domain);
      return { name: b.name, domain: b.domain, colors: b.colors, fonts: b.fonts, logo: b.logo };
    },

    /* GET /api/company-mode: status of the full mode built in the back end. */
    async getCompanyMode(domain, state) {
      log('GET /api/company-mode', { domain, state });
      await wait(250);
      const b = brandFor(domain);
      return {
        status: state, // 'building' | 'ready'. The UI shows nothing until 'ready'.
        etaHours: state === 'building' ? 4 : 0,
        brand: b,
        assets: { colors: 5, fonts: 2, logos: 4, shapes: 6, pictures: 14 }, // logos: light, brand, dark, symbol
        source: b.domain,
      };
    },

    /* GET /api/decks */
    async getDecks() {
      log('GET /api/decks');
      await wait(200);
      return DECKS.map((d) => ({ ...d }));
    },

    /* POST /auth/magic-link: email link signs the person in, then lands on Home. */
    async signInWithLink(token) {
      log('POST /auth/magic-link', { token });
      await wait(1300);
      return { ok: true };
    },

    /* POST /api/company-mode/apply { deckIds }. Calls onEach after each deck. */
    async applyMode(deckIds, onEach) {
      log('POST /api/company-mode/apply', { deckIds });
      for (let i = 0; i < deckIds.length; i++) {
        await wait(850);
        onEach && onEach(deckIds[i], i);
      }
      return { ok: true, applied: deckIds.length };
    },

    /* POST /api/company-mode/undo { deckIds } */
    async undoApply(deckIds) {
      log('POST /api/company-mode/undo', { deckIds });
      await wait(400);
      return { ok: true };
    },

    /* POST /api/decks { prompt, modeId } */
    async createDeck(prompt, modeId) {
      log('POST /api/decks', { prompt, modeId });
      await wait(300);
      return { id: 'd4' };
    },
  };
})();
