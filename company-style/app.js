/* Company style prototype. Plain JS, no build.
   Steps: sign up → Home while the style builds → email → link signs in →
   ready dialog → closed (where it waits) → apply to decks → new deck with style. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const esc = (s) => CS.esc(s);

  /* Heroicons 24 outline (app uses these) + a few Phosphor-like marks */
  const P = {
    home: 'm2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25',
    stack: 'M6 6.878V6a2.25 2.25 0 0 1 2.25-2.25h7.5A2.25 2.25 0 0 1 18 6v.878m-12 0c.235-.083.487-.128.75-.128h10.5c.263 0 .515.045.75.128m-12 0A2.25 2.25 0 0 0 4.5 9v.878m13.5-3A2.25 2.25 0 0 1 19.5 9v.878m0 0a2.246 2.246 0 0 0-.75-.128H5.25c-.263 0-.515.045-.75.128m15 0A2.25 2.25 0 0 1 21 12v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6c0-.98.626-1.813 1.5-2.122',
    data: 'M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125',
    swatch: 'M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z',
    pen: 'M12 3v6.75M12 9.75a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM7.5 8.25 4.5 18l7.5 3 7.5-3-3-9.75L12 6 7.5 8.25ZM12 12.75V21',
    gift: 'M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z',
    userPlus: 'M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z',
    cog: 'M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    search: 'm21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z',
    sun: 'M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z',
    help: 'M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z',
    bell: 'M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0',
    upDown: 'M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9',
    down: 'm19.5 8.25-7.5 7.5-7.5-7.5',
    plus: 'M12 4.5v15m7.5-7.5h-15',
    link: 'M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244',
    adjust: 'M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75',
    up: 'M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18',
    x: 'M6 18 18 6M6 6l12 12',
    check: 'm4.5 12.75 6 6 9-13.5',
    star: 'M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z',
    dots: 'M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z',
    left: 'M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18',
    cube: 'm21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9',
    grid: 'M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z',
    list: 'M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z',
    sparkles: 'M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z',
    palette: 'M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3ZM7.5 12.75h.008M9.75 8.25h.008M14.25 8.25h.008',
    crown: 'M3.75 8.25 7.5 12l4.5-6.75L16.5 12l3.75-3.75-1.5 9.75H5.25l-1.5-9.75Z',
    arrowUL: 'M17.25 17.25 6.75 6.75m0 0v9m0-9h9',
    importDoc: 'M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m6.75 12-3-3m0 0-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z',
    refresh: 'M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99',
  };
  Object.assign(P, {
    plusCircle: 'M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
    panel: 'M3.75 5.25h16.5a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-.75.75H3.75A.75.75 0 0 1 3 18V6a.75.75 0 0 1 .75-.75ZM9 5.25v13.5',
    building: 'M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21',
    wave: 'M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4',
    dice: 'M5.25 3.75h13.5a1.5 1.5 0 0 1 1.5 1.5v13.5a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V5.25a1.5 1.5 0 0 1 1.5-1.5ZM8.25 8.25h.008M15.75 8.25h.008M12 12h.008M8.25 15.75h.008M15.75 15.75h.008',
    chart: 'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z',
    arrowR: 'M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3',
  });
  const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;

  const STEPS = [
    { id: 'signup', label: '1 · Sign up with work email' },
    { id: 'building', label: '2 · Home, 2 hours later (style building)' },
    { id: 'email', label: '3 · Email, 6 hours later (style ready)' },
    { id: 'auth', label: '4 · Email link signs you in' },
    { id: 'ready', label: '5 · Ready dialog on Home' },
    { id: 'closed', label: '6 · Dialog closed: where it waits' },
    { id: 'pick', label: '7 · Apply to existing decks' },
    { id: 'create', label: '8 · New deck with the style on' },
  ];
  const LOOKS = [
    { id: 'clean', name: 'Clean' }, { id: 'bold', name: 'Bold' },
    { id: 'soft', name: 'Soft' }, { id: 'split', name: 'Split' },
  ];
  const PERSONAL = ['gmail.com', 'googlemail.com', 'outlook.com', 'hotmail.com', 'live.com', 'yahoo.com', 'aol.com', 'icloud.com', 'me.com', 'proton.me', 'protonmail.com'];

  const S = {
    step: 'ready', surface: 'sidebar', name: 'style', domain: 'zindex.com',
    brand: null, mode: 'ready', decks: [], extraDeck: null,
    picked: new Set(), applied: new Set(), used: false, hidden: false, seen: false,
    designPick: 'look:clean', busy: false, building: false, personal: false,
    gen: 0, // bumps on every step jump so stale async work stops
  };

  /* ---------- copy helpers ---------- */
  const NOUN = { style: 'style', look: 'look', theme: 'theme' };
  const N = () => `${S.brand.name} ${NOUN[S.name]}`;
  const email = () => `maya@${S.brand.domain}`;
  const dots = (b, n = 3) => `<span class="dz-dots">${b.colors.slice(0, n).map((c) => `<i style="background:${c.hex}"></i>`).join('')}</span>`;
  const mark = () => `<span class="sf-mark">${CS.logo(S.brand, { markOnly: true })}</span>`;
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  /* ---------- hash state ---------- */
  function readHash() {
    const q = new URLSearchParams(location.hash.slice(1));
    if (STEPS.some((s) => s.id === q.get('step'))) S.step = q.get('step');
    if (['sidebar', 'home', 'topbar'].includes(q.get('surface'))) S.surface = q.get('surface');
    if (NOUN[q.get('name')]) S.name = q.get('name');
    if (q.get('brand')) S.domain = q.get('brand');
  }
  function writeHash() {
    const q = new URLSearchParams({ step: S.step, surface: S.surface, name: S.name, brand: S.domain });
    history.replaceState(null, '', '#' + q.toString());
    syncBar();
  }

  /* ---------- review bar ---------- */
  function syncBar() {
    $('#rb-step').value = S.step;
    $('#rb-surface').value = S.surface;
    $('#rb-brand').value = S.domain;
    const nm = $('#rb-name');
    nm.value = S.name;
    [...nm.options].forEach((o) => { o.textContent = `${S.brand.name} ${NOUN[o.value]}`; });
    const i = STEPS.findIndex((s) => s.id === S.step);
    $('#rb-prev').disabled = i <= 0;
    $('#rb-next').disabled = i >= STEPS.length - 1;
  }
  function ensureBrandOption(domain) {
    const sel = $('#rb-brand');
    if (![...sel.options].some((o) => o.value === domain)) sel.add(new Option(domain, domain));
  }
  function initBar() {
    $('#rb-step').innerHTML = STEPS.map((s) => `<option value="${s.id}">${s.label}</option>`).join('');
    $('#rb-step').onchange = (e) => go(e.target.value);
    $('#rb-surface').onchange = (e) => { S.surface = e.target.value; go(S.step); };
    $('#rb-name').onchange = (e) => { S.name = e.target.value; go(S.step); };
    $('#rb-brand').onchange = (e) => { S.domain = e.target.value; go(S.step); };
    $('#rb-prev').onclick = () => { const i = STEPS.findIndex((s) => s.id === S.step); if (i > 0) go(STEPS[i - 1].id); };
    $('#rb-next').onclick = () => { const i = STEPS.findIndex((s) => s.id === S.step); if (i < STEPS.length - 1) go(STEPS[i + 1].id); };
  }

  /* ---------- step control ---------- */
  function resetFor(step) {
    S.brand = API.brandFor(S.domain);
    S.mode = ['signup', 'building'].includes(step) ? 'building' : 'ready';
    S.applied = new Set(); S.picked = new Set(S.decks.map((d) => d.id));
    S.used = false; S.hidden = false; S.seen = false; S.extraDeck = null; S.busy = false;
    S.designPick = step === 'create' ? 'company' : 'look:clean';
    S.seen = ['closed', 'pick', 'create'].includes(step);
    S.building = false; S.personal = false;
  }
  function setStep(step) { S.step = step; writeHash(); }
  function go(step) {
    S.gen++;
    $('#toasts').innerHTML = '';
    closeAllOverlays();
    S.step = step;
    resetFor(step);
    writeHash();
    render();
  }

  function render() {
    const app = $('#app');
    hideTip();
    switch (S.step) {
      case 'signup': app.innerHTML = signupHTML(); bindSignup(); break;
      case 'email': app.innerHTML = emailHTML(); break;
      case 'auth':
        app.innerHTML = `<div class="au scr"><div><div class="spinner"></div><h2>Signing you in</h2><p>${esc(email())}</p></div></div>`;
        { const g = S.gen; API.signInWithLink('link-token').then(() => { if (g === S.gen) { setStep('ready'); renderShell(); openReady('ready'); } }); }
        break;
      case 'ready': renderShell(); openReady('ready'); break;
      case 'closed': renderShell(); setTimeout(() => ping($('#sf')), 350); break;
      case 'pick': renderShell(); openReady('pick'); break;
      case 'create': renderShell(); startCreate(false); break;
      default: renderShell();
    }
  }

  /* ---------- sign up + brand read (Brandfetch) ---------- */
  function signupHTML() {
    return `<div class="su scr"><div class="su-card" id="suCard">
      <div class="em-brand"><i></i>Presentations.AI</div>
      <h1>Create your account</h1>
      <p>Use your work email. We set up your company's colours and fonts from it.</p>
      <label for="suEmail">Work email</label>
      <input class="input" id="suEmail" type="email" value="${esc(email())}" autocomplete="off">
      <button class="btn btn-primary btn-lg" data-act="su-go">Continue</button>
      <p class="su-fine" id="suFine">We read public brand details from your company's website. Nothing else.</p>
    </div></div>`;
  }
  function bindSignup() {
    const inp = $('#suEmail');
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') signupGo(); });
  }
  async function signupGo() {
    const val = $('#suEmail').value.trim().toLowerCase();
    const domain = val.split('@')[1];
    const fine = $('#suFine');
    if (!domain || !domain.includes('.')) { fine.textContent = 'Enter an email like name@company.com.'; fine.style.color = 'rgb(var(--bad))'; return; }
    const btn = $('[data-act="su-go"]');
    if (PERSONAL.includes(domain)) {
      if (btn.dataset.personal === domain) { personalHome(); return; }
      btn.dataset.personal = domain; btn.textContent = 'Continue with default looks';
      fine.textContent = `Personal emails have no company website to read, so you get our default looks. A work email gets your company style.`;
      fine.style.color = 'rgb(var(--warn))'; return;
    }
    const g = S.gen;
    S.domain = domain; ensureBrandOption(domain); S.brand = API.brandFor(domain); writeHash();
    const card = $('#suCard');
    card.innerHTML = `<div class="em-brand"><i></i>Presentations.AI</div>
      <h1>Setting up ${esc(S.brand.name)}</h1>
      <p>Reading ${esc(domain)} for your logo, colours and fonts.</p>
      <div class="su-read" id="suRead"><div class="shimmer" style="height:48px;border-radius:12px"></div></div>`;
    const b = await API.brandfetch(domain);
    if (g !== S.gen) return;
    const read = $('#suRead');
    read.innerHTML = `
      <div class="su-row"><span>Logo</span><span class="su-val">${mark()}<b>${esc(b.name)}</b></span></div>
      <div class="su-row" style="animation-delay:.15s"><span>Colours</span><span class="su-val">${b.colors.map((c, i) => `<i class="cs-sw" style="background:${c.hex};animation-delay:${0.25 + i * 0.07}s"></i>`).join('')}</span></div>
      <div class="su-row" style="animation-delay:.3s"><span>Fonts</span><span class="su-val"><span style="font-family:'${b.fonts.heading}'">${esc(b.fonts.heading)}</span><span style="color:rgb(var(--ink-2))">·</span><span style="font-family:'${b.fonts.body}'">${esc(b.fonts.body)}</span></span></div>`;
    await wait(900);
    if (g !== S.gen) return;
    read.insertAdjacentHTML('beforeend', `
      <p class="su-fine" style="margin:4px 0 0;color:rgb(var(--ink))">Your looks now use ${esc(b.name)} colours and fonts.</p>
      <div class="su-looks">${LOOKS.map((l, i) => `<div style="animation-delay:${i * 0.08}s">${CS.slide(S.brand, l.id, 'title', 'Q1 plan')}</div>`).join('')}</div>
      <button class="btn btn-primary btn-lg" data-act="su-home" style="margin-top:4px">Go to Home</button>
      <p class="su-fine" style="margin-top:0">Your full ${esc(N())}, with your shapes and pictures, is ready in about 6 hours. We'll email you.</p>`);
  }

  /* Personal email: Home with default looks, no company style, no surface. */
  function personalHome() {
    S.personal = true; S.brand = API.defaultBrand(); S.mode = 'none';
    S.used = true; S.seen = true; S.designPick = null;
    renderShell();
  }

  /* ---------- shell (latest local dashboard: Create + All decks pages) ---------- */
  function renderShell(page) {
    const b = S.brand;
    const nav = (id, icon, label, extra = '') =>
      `<button class="sb-item" ${id ? `data-act="page" data-page="${id}"` : ''}>${ic(icon)}<span class="sb-label">${label}</span>${extra}</button>`;
    $('#app').innerHTML = `<div class="shell scr">
      <aside class="sb">
        <div class="sb-top">
          <button class="sb-ws"><span class="sb-ws-tile" style="background:#7C3AED">M</span><span class="sb-ws-name">Maya's workspace</span>${ic('upDown', 'ic-16')}</button>
          <button class="icon-btn sb-collapse" aria-label="Collapse sidebar">${ic('panel')}</button>
        </div>
        <div class="sb-mid">
          <nav class="sb-nav">
            ${nav('create', 'plusCircle', 'Create')}
            ${nav('decks', 'grid', 'All decks')}
            ${nav('', 'stack', 'Templates')}
            ${nav('', 'swatch', 'Brand Kit', '<span class="sb-pro">Pro</span>')}
            ${nav('', 'pen', 'Hire an expert')}
          </nav>
          <div class="sb-group">${ic('down', 'ic-12')}Projects<button class="sb-plus" aria-label="New project">${ic('plus', 'ic-16')}</button></div>
          ${S.personal ? '' : `<button class="sb-item"><span class="sb-proj-tile">${CS.logo(b, { markOnly: true })}</span><span class="sb-label">${esc(b.name)}</span><span class="sb-proj-org" title="Everyone at ${esc(b.domain)}">${ic('building', 'ic-16')}</span></button>`}
          <div class="sb-group">${ic('down', 'ic-12')}Folders<button class="sb-plus" aria-label="New folder">${ic('plus', 'ic-16')}</button></div>
          <button class="sb-item">${ic('plus')}<span class="sb-label">Create a folder</span></button>
        </div>
        <div class="sb-foot">
          <div id="slot-sb"></div>
          <div class="sb-plan">
            <div class="sb-plan-row"><b>Starter plan</b><span>160 credits</span></div>
            <div class="sb-bar"><i></i></div>
            <div class="sb-plan-left">160 of 250 credits left</div>
            <button class="btn sb-upg">${ic('crown', 'ic-16')}Upgrade</button>
          </div>
        </div>
      </aside>
      <div class="app-col">
        <header class="tb">
          <div class="tb-search">${ic('search', 'ic-16')}Search decks, settings, actions<kbd>⌘K</kbd></div>
          <div class="tb-right">
            <span id="slot-tb"></span>
            <button class="btn btn-secondary tb-invite">${ic('userPlus', 'ic-16')}Invite</button>
            <button class="icon-btn" aria-label="Theme">${ic('sun')}</button>
            <button class="icon-btn" aria-label="Help">${ic('help')}</button>
            <button class="icon-btn" id="bell" data-act="bell" aria-label="Notifications">${ic('bell')}<span id="bellDot"></span></button>
            <span class="tb-avatar">M</span>
          </div>
        </header>
        <div class="hm-scroll" id="hmScroll"><div class="hm" id="hm"></div></div>
      </div>
    </div>`;
    $('#hmScroll').addEventListener('scroll', hideTip, { passive: true });
    showPage(page || (S.step === 'create' ? 'create' : 'decks'));
  }

  function showPage(page) {
    S.page = page;
    $$('.sb-item[data-page]').forEach((x) => x.classList.toggle('is-on', x.dataset.page === page));
    const hm = $('#hm');
    hm.className = page === 'create' ? 'hm cr' : 'hm';
    hm.innerHTML = page === 'create' ? createHTML() : decksHTML();
    $('#hmScroll').scrollTop = 0;
    refreshSurfaces();
    if (page === 'create') bindHome();
  }

  function decksHTML() {
    return `<div class="ad-head"><div><h1 class="ad-h1">All decks</h1><p class="ad-sub">Every deck in Maya's workspace</p></div>
        <button class="btn btn-primary btn-lg" data-act="page" data-page="create">${ic('plus', 'ic-16')}New deck</button></div>
      <div id="slot-hm"></div>
      <div class="hm-tabs" id="tabs">
        <button class="hm-tab is-on">Recent</button><button class="hm-tab">Created by me</button><button class="hm-tab">Starred</button>
        <button class="hm-tab">Shared with me</button><button class="hm-tab">Downloads</button>
        <div class="hm-tools"><span class="hm-sort">Last edited ${ic('down', 'ic-12')}</span>
          <span class="hm-seg"><button class="is-on" aria-label="Grid">${ic('grid', 'ic-16')}</button><button aria-label="List">${ic('list', 'ic-16')}</button></span></div>
      </div>
      <div class="dk-grid" id="grid">${allDecks().map(deckHTML).join('')}</div>`;
  }

  function createHTML() {
    const b = S.brand;
    return `<h1 class="cr-h1">What are you presenting next?</h1>
      <div class="cr-start"><span>Or start with</span>
        <button class="cr-way"><i class="cr-ppt">P</i>Import PowerPoint${ic('arrowR', 'ic-16')}</button>
        <button class="cr-way"><i style="background:#E7F6EC;color:#1E8E3E">${ic('grid', 'ic-16')}</i>Choose a template${ic('arrowR', 'ic-16')}</button>
        <button class="cr-way"><i style="background:#E5F4FF;color:#007BE5">${ic('refresh', 'ic-16')}</i>Update a deck${ic('arrowR', 'ic-16')}</button>
      </div>
      <div class="cr-box" id="box">
        ${S.personal ? '' : `<div class="cr-chip"><span class="cr-chip-tile">${CS.logo(b, { markOnly: true })}</span>
          <span><b>${esc(b.name)}</b><small>Project · 7 files ready</small></span>
          <button class="icon-btn" aria-label="Remove project">${ic('x', 'ic-16')}</button></div>`}
        <textarea id="prompt" rows="3" placeholder="Describe what your deck is about"></textarea>
        <div class="cr-row"><button class="btn btn-secondary btn-sm hm-sq" aria-label="Add files">${ic('plus', 'ic-16')}</button>
          <button class="icon-btn" aria-label="Speak">${ic('wave')}</button></div>
      </div>
      <div class="cr-tray"><span id="slot-dz">${designTrigger()}</span>
        <button class="btn btn-secondary btn-sm">${ic('adjust', 'ic-16')}Options<span class="hm-badge">1</span></button>
        <i class="cr-div"></i>
        <button class="cr-dash">${ic('plus', 'ic-12')}Audience</button><button class="cr-dash">${ic('plus', 'ic-12')}Tone</button>
      </div>
      <div class="cr-num"><span class="cr-num-ic">${ic('chart', 'ic-16')}</span>
        <span><b>Add your numbers</b><em>Optional</em><small>We put them on your slides as they are. No numbers yet? We'll ask in the next step.</small></span>${ic('down', 'ic-16')}</div>
      <div class="hm-for">Create decks for <button>Product ${ic('down', 'ic-12')}</button><button class="icon-btn" aria-label="Shuffle ideas">${ic('dice', 'ic-16')}</button></div>
      <div class="hm-ex">
        <button>${ic('arrowUL', 'ic-16')}<span>Quarterly business review with wins, risks and next steps</span></button>
        <button>${ic('arrowUL', 'ic-16')}<span>Product launch plan with timeline and owners</span></button>
        <button>${ic('arrowUL', 'ic-16')}<span>Customer onboarding playbook for new accounts</span></button>
      </div>
      <div class="cr-go"><button class="btn btn-primary btn-lg" id="send" disabled>Create</button></div>`;
  }
  const allDecks = () => (S.extraDeck ? [S.extraDeck, ...S.decks] : S.decks);
  const lookOf = (d) => (S.applied.has(d.id) || d.company ? 'company' : d.look);

  function deckHTML(d, i) {
    const styled = lookOf(d) === 'company';
    return `<div class="dk" id="dk-${d.id}" style="animation-delay:${Math.min(i, 6) * 30}ms">
      <div class="dk-thumb"><div class="dk-art">${CS.slide(S.brand, lookOf(d), d.layout, d.title)}</div>
        <button class="dk-star" aria-label="Star">${ic('star', 'ic-16')}</button></div>
      <div class="dk-body"><div><div class="dk-title">${esc(d.title)}</div>
        <div class="dk-meta">${esc(d.edited)}${styled ? ` · <b>${esc(N())}</b>` : ''}</div></div>
        <button class="icon-btn" style="width:32px;height:32px" aria-label="More">${ic('dots', 'ic-16')}</button></div>
    </div>`;
  }

  function designTrigger(isNew) {
    const b = S.brand;
    if (S.designPick === 'company') {
      return `<button class="btn btn-secondary btn-sm dz${isNew ? ' is-new' : ''}" id="dz" data-act="gal">
        <span class="dz-logo">${CS.logo(b, { markOnly: true })}</span><span class="dz-name">${esc(N())}</span>${dots(b)}${ic('down', 'ic-12')}</button>`;
    }
    if (S.designPick && S.designPick.startsWith('look:')) {
      return `<button class="btn btn-secondary btn-sm dz" id="dz" data-act="gal">${ic('palette', 'ic-16')}Design ${dots(b)}${ic('down', 'ic-12')}</button>`;
    }
    return `<button class="btn btn-secondary btn-sm dz" id="dz" data-act="gal"><span class="dz-beam"></span>${ic('palette', 'ic-16')}Design${ic('down', 'ic-12')}</button>`;
  }

  function bindHome() {
    const t = $('#prompt'), send = $('#send');
    t.addEventListener('input', () => { send.disabled = !t.value.trim(); hideTip(); });
    t.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && t.value.trim()) { e.preventDefault(); buildDeck(); } });
    send.addEventListener('click', buildDeck);
  }

  /* ---------- surfaces: where the style waits ---------- */
  function surfaceHTML(where) {
    if (S.surface !== where || S.used || S.hidden) return '';
    const b = S.brand, building = S.mode === 'building';
    if (where === 'sidebar') {
      return building
        ? `<div class="sf-card" id="sf">${mark()}<div><b>${esc(N())}<span class="sf-badge">Building</span></b>
            <p>Adding your logo, shapes and pictures from ${esc(b.domain)}. Ready in about 4 hours.</p><div class="sf-prog"><i></i></div></div></div>`
        : `<div class="sf-card" id="sf" role="button" tabindex="0" data-act="open-ready">${mark()}<div><b>${esc(N())} is ready</b>
            <p>Your logo, colours, fonts and pictures, ready for any deck.</p><span class="sf-link">${dots(b)}Try it</span></div>
            <button class="sf-x" data-act="hide-sf" aria-label="Hide">${ic('x', 'ic-12')}</button></div>`;
    }
    if (where === 'home') {
      return building
        ? `<div class="sf-home" id="sf">${mark()}<div><b>We're building your ${esc(N())}<span class="sf-badge">About 4 hours</span></b>
            <p>Your looks already use ${esc(b.name)} colours and fonts. Next we add your logo, shapes and pictures. We'll email you.</p><div class="sf-prog"><i></i></div></div></div>`
        : `<div class="sf-home" id="sf">${mark()}<div><b>Your ${esc(N())} is ready</b>
            <p>Built from ${esc(b.domain)}. Use it on your ${plural(S.decks.length, 'deck', 'decks')} or a new one.</p></div>
            <button class="btn btn-secondary btn-sm" data-act="open-ready">Try it</button>
            <button class="sf-x" data-act="hide-sf" aria-label="Hide">${ic('x', 'ic-16')}</button></div>`;
    }
    return building
      ? `<span class="sf-top" id="sf"><span class="spinner"></span>Building ${esc(N())}</span>`
      : `<button class="sf-top" id="sf" data-act="open-ready">${mark()}${esc(N())} is ready<span class="sf-pulse"></span></button>`;
  }
  function refreshSurfaces() {
    const set = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };
    set('#slot-sb', surfaceHTML('sidebar'));
    set('#slot-tb', surfaceHTML('topbar'));
    set('#slot-hm', surfaceHTML('home'));
    set('#bellDot', S.mode === 'ready' && !S.seen ? '<span class="tb-dot"></span>' : '');
  }
  function ping(el) {
    if (!el) return;
    el.classList.remove('is-ping'); void el.offsetWidth; el.classList.add('is-ping');
    setTimeout(() => el.classList.remove('is-ping'), 2300);
  }
  const isVisible = (el) => !!el && el.getClientRects().length > 0 && el.getBoundingClientRect().width > 0;

  /* ---------- ready dialog ---------- */
  function openReady(view) {
    closeAllOverlays();
    const el = document.createElement('div');
    el.className = 'dlg-scrim'; el.id = 'dlg';
    el.innerHTML = `<div class="dlg-wrap" role="dialog" aria-modal="true" aria-labelledby="dlgT">
      <button class="dlg-x" data-act="close-dlg" aria-label="Close">${ic('x', 'ic-16')}</button>
      <div class="dlg-card"><div class="dlg-hero${view === 'pick' ? ' is-gone' : ''}" id="dlgHero">${CS.collage(S.brand)}</div><div class="dlg-slot" id="dlgView" style="display:flex;flex-direction:column;min-height:0"></div></div>
    </div>`;
    el.addEventListener('mousedown', (e) => { if (e.target === el && !S.busy) closeReady(); });
    document.body.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => { const c = $('.cs-collage', el); c && c.classList.add('is-in'); }));
    S.seen = true; refreshSurfaces();
    view === 'pick' ? showPick() : showReadyView();
  }

  function showReadyView() {
    const b = S.brand;
    $('#dlgHero').classList.remove('is-gone');
    $('#dlgView').innerHTML = `<div class="dlg-view dlg-body">
      <div class="dlg-eyebrow">${ic('sparkles', 'ic-16')}Built from ${esc(b.domain)}</div>
      <h2 class="dlg-title" id="dlgT">Your ${esc(N())} is ready</h2>
      <p class="dlg-text">Your decks can now use your own logo, colours, fonts, shapes and pictures. Use it on the decks you made or start a new one.</p>
      <ul class="dlg-assets">
        <li>${ic('check', 'ic-16')}1 logo</li><li>${ic('check', 'ic-16')}5 colours</li><li>${ic('check', 'ic-16')}2 fonts</li>
        <li>${ic('check', 'ic-16')}6 shapes</li><li>${ic('check', 'ic-16')}14 pictures</li>
      </ul>
      <div class="dlg-actions">
        <button class="btn btn-secondary btn-lg" data-act="to-create">Create a deck</button>
        <button class="btn btn-primary btn-lg" data-act="to-pick">Apply to my decks</button>
      </div>
      <p class="dlg-note">Nothing changes on a deck until you pick it.</p>
    </div>`;
    const first = $('[data-act="to-pick"]'); first && first.focus({ preventScroll: true });
  }

  function showPick() {
    setStep('pick');
    $('#dlgHero').classList.add('is-gone');
    const decks = S.decks;
    $('#dlgView').innerHTML = `<div class="dlg-view" style="min-height:0">
      <div class="pk-head"><button class="icon-btn" data-act="back-ready" aria-label="Back">${ic('left', 'ic-16')}</button>
        <div><h2 class="pk-title" id="dlgT">Apply ${esc(N())}</h2>
        <p class="pk-sub">Pick the decks to change. Your words and slide order stay. Colours, fonts, logo and pictures change.</p></div></div>
      <div class="pk-list" id="pkList">
        <button class="pk-all" data-act="pick-all"><span class="cb" id="pkAllCb">${ic('check')}</span><span id="pkAllTxt"></span></button>
        ${decks.map((d) => `<button class="pk-row" data-act="pick" data-id="${d.id}" id="pk-${d.id}">
          <span class="pk-state"><span class="cb">${ic('check')}</span></span>
          <span class="pk-thumb"><span class="dk-art">${CS.slide(S.brand, d.look, d.layout, d.title)}</span><span class="dk-art pk-after">${CS.slide(S.brand, 'company', d.layout, d.title)}</span></span>
          <span style="flex:1;min-width:0"><b>${esc(d.title)}</b><span>${d.slides} slides · ${esc(d.edited)}</span></span>
        </button>`).join('')}
      </div>
      <div class="pk-foot"><p id="pkNote">Ticked decks show the new look. Old looks stay in version history.</p>
        <button class="btn btn-ghost" data-act="close-dlg">Cancel</button>
        <button class="btn btn-primary" data-act="apply" id="applyBtn"></button></div>
    </div>`;
    syncPick();
  }
  function syncPick() {
    const n = S.picked.size, total = S.decks.length;
    S.decks.forEach((d) => { const r = $('#pk-' + d.id); r && r.classList.toggle('is-on', S.picked.has(d.id)); });
    const cb = $('#pkAllCb');
    cb.classList.toggle('is-on', n === total); cb.classList.toggle('is-some', n > 0 && n < total);
    $('#pkAllTxt').textContent = `All decks · ${total}`;
    const btn = $('#applyBtn');
    btn.disabled = n === 0;
    btn.textContent = n === 0 ? 'Pick a deck' : `Apply to ${plural(n, 'deck', 'decks')}`;
  }

  async function doApply() {
    if (S.busy || !S.picked.size) return;
    S.busy = true;
    const g = S.gen;
    const ids = S.decks.filter((d) => S.picked.has(d.id)).map((d) => d.id);
    const btn = $('#applyBtn');
    $$('.pk-row, .pk-all, [data-act="back-ready"], .pk-foot .btn-ghost').forEach((x) => { x.disabled = true; });
    $('.dlg-x').style.visibility = 'hidden';
    const spin = (id) => { const s = $('#pk-' + id + ' .pk-state'); if (s) s.innerHTML = '<span class="spinner"></span>'; };
    btn.disabled = true; btn.textContent = `Applying 1 of ${ids.length}`;
    $('#pkNote').textContent = 'We apply one deck at a time. Your words stay as they are.';
    spin(ids[0]);
    await API.applyMode(ids, (id, i) => {
      if (g !== S.gen) return;
      const s = $('#pk-' + id + ' .pk-state'); if (s) s.innerHTML = `<span class="pk-done">${ic('check')}</span>`;
      if (ids[i + 1]) { spin(ids[i + 1]); btn.textContent = `Applying ${i + 2} of ${ids.length}`; }
    });
    if (g !== S.gen) return;
    btn.textContent = 'Done';
    await wait(450);
    if (g !== S.gen) return;
    S.busy = false;
    closeDialogPlain();
    ids.forEach((id) => S.applied.add(id));
    S.used = true; refreshSurfaces();
    await wait(200);
    if (g !== S.gen) return;
    const grid = $('#grid');
    const sc = $('#hmScroll');
    if (grid && sc) sc.scrollTo({ top: grid.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 72, behavior: 'smooth' });
    await wait(450);
    if (g !== S.gen) return;
    ids.forEach((id, i) => setTimeout(() => { if (g === S.gen) restyleCard(id, true); }, i * 260));
    toast({
      title: `${N()} is on ${plural(ids.length, 'deck', 'decks')}`,
      text: 'Old looks stay in version history.',
      action: 'Undo',
      onAction: () => undoApply(ids),
    });
  }
  function restyleCard(id, glow) {
    const card = $('#dk-' + id); if (!card) return;
    const d = allDecks().find((x) => x.id === id);
    const thumb = $('.dk-thumb', card), old = $('.dk-art', thumb);
    const next = document.createElement('div');
    next.className = 'dk-art is-next';
    next.innerHTML = CS.slide(S.brand, lookOf(d), d.layout, d.title);
    thumb.insertBefore(next, $('.dk-star', thumb));
    void next.offsetWidth;
    next.classList.remove('is-next'); old.style.opacity = '0';
    setTimeout(() => old.remove(), 650);
    $('.dk-meta', card).innerHTML = esc(d.edited) + (lookOf(d) === 'company' ? ` · <b>${esc(N())}</b>` : '');
    if (glow) { card.classList.add('is-glow'); setTimeout(() => card.classList.remove('is-glow'), 1600); }
  }
  async function undoApply(ids) {
    await API.undoApply(ids);
    ids.forEach((id) => S.applied.delete(id));
    ids.forEach((id) => restyleCard(id, false));
    S.used = S.designPick === 'company' || !!S.extraDeck;
    refreshSurfaces();
    toast({ title: `Old looks are back on ${plural(ids.length, 'deck', 'decks')}`, text: `${N()} stays in Design for your next deck.` });
  }

  /* Close the ready dialog: it shrinks into the surface where it waits. */
  function closeReady() {
    const dlg = $('#dlg'); if (!dlg) return;
    if (S.step === 'ready' || S.step === 'pick') setStep('closed');
    const wrap = $('.dlg-wrap', dlg), target = $('#sf');
    if (!isVisible(target)) { closeDialogPlain(); return; }
    const a = wrap.getBoundingClientRect(), t = target.getBoundingClientRect();
    const dx = (t.left + t.width / 2) - (a.left + a.width / 2), dy = (t.top + t.height / 2) - (a.top + a.height / 2);
    wrap.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px, ${dy}px) scale(${t.width / a.width}, ${t.height / a.height})`, opacity: 0.15 }],
      { duration: 480, easing: 'cubic-bezier(.2,0,0,1)', fill: 'forwards' });
    dlg.classList.add('is-out');
    setTimeout(() => { dlg.remove(); ping(target); }, 470);
  }
  function closeDialogPlain() {
    const dlg = $('#dlg'); if (!dlg) return;
    dlg.classList.add('is-out');
    $('.dlg-wrap', dlg).animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(8px) scale(.985)' }], { duration: 220, fill: 'forwards' });
    setTimeout(() => dlg.remove(), 260);
  }
  function closeAllOverlays() {
    ['#dlg', '#gal', '#np'].forEach((s) => { const e = $(s); e && e.remove(); });
    hideTip();
  }

  /* ---------- create with the style on ---------- */
  function startCreate(fromDialog) {
    setStep('create');
    if (fromDialog) closeDialogPlain();
    if (S.page !== 'create') showPage('create'); // Create page opens first, then Design switches over
    S.designPick = 'company'; S.used = true;
    refreshSurfaces();
    const g = S.gen;
    setTimeout(() => {
      const slot = $('#slot-dz');
      if (g !== S.gen || !slot) return;
      slot.innerHTML = designTrigger(true);
      const t = $('#prompt'); t && t.focus({ preventScroll: true });
      showTip($('#dz'), `${N()} is on for this deck`);
    }, fromDialog ? 380 : 250);
  }

  async function buildDeck() {
    const t = $('#prompt'); const prompt = t ? t.value.trim() : ''; if (!prompt || S.building) return;
    S.building = true;
    const g = S.gen;
    hideTip();
    await API.createDeck(prompt, S.designPick);
    if (g !== S.gen || !$('#hm')) return;
    const titles = [prompt, 'Where we are', 'What changed this quarter', 'Plan for the next 90 days', 'Numbers that matter', 'Next steps'];
    const layouts = ['title', 'chart', 'image', 'title', 'chart', 'image'];
    const look = S.designPick === 'company' ? 'company' : (S.designPick || 'look:clean').replace('look:', '');
    const named = look === 'company' ? ` in ${N()}` : '';
    $('#hm').innerHTML = `<div class="bd scr"><h2 id="bdT">Building your deck${esc(named)}</h2>
      <p>${esc(prompt)} · 6 slides</p><div class="bd-grid" id="bdGrid">${titles.map(() => '<div class="bd-skel"></div>').join('')}</div>
      <div class="bd-row" id="bdRow"></div></div>`;
    $('#hmScroll').scrollTo({ top: 0 });
    const cells = $$('#bdGrid > div');
    for (let i = 0; i < titles.length; i++) {
      await wait(420);
      if (g !== S.gen || !$('#bdGrid')) return;
      cells[i].outerHTML = `<div>${CS.slide(S.brand, look, layouts[i], titles[i])}</div>`;
    }
    $('#bdT').textContent = `Your deck is ready${named}`;
    S.building = false;
    $('#bdRow').innerHTML = `<button class="btn btn-primary" data-act="build-home">See it in All decks</button>`;
    S.extraDeck = { id: 'd4', title: prompt.length > 48 ? prompt.slice(0, 46) + '…' : prompt, slides: 6, edited: 'Edited just now', look, layout: 'title', company: look === 'company' };
  }

  /* ---------- Design gallery (LooksGalleryModal) ---------- */
  function galCard(id, name, foot) {
    const b = S.brand, on = S.designPick === id;
    const look = id === 'company' ? 'company' : id.replace('look:', '');
    const buildingCompany = id === 'company' && S.mode === 'building';
    const band = buildingCompany
      ? `<div class="gal-band" style="grid-template-columns:1fr"><div class="shimmer" style="height:100%;border-radius:5px;display:grid;place-items:center;font-size:13px;color:rgb(var(--ink-2))">Ready in about 4 hours</div></div>`
      : `<div class="gal-band"><div>${CS.slide(b, look, 'title', id === 'company' ? `${b.name} all-hands` : 'Q1 plan')}</div>
          <div>${CS.slide(b, look, 'chart', 'Growth')}${CS.slide(b, look, 'image', 'Team')}</div></div>`;
    return `<button class="gal-card${on ? ' is-on' : ''}" ${buildingCompany ? 'disabled' : `data-act="gal-pick" data-id="${id}"`}>
      ${on ? `<span class="gal-inuse">${ic('check', 'ic-12')}In use</span>` : ''}
      ${band}
      ${buildingCompany ? '' : `<span class="gal-use"><span>${ic('check', 'ic-16')}${on ? 'Remove' : 'Use'}</span></span>`}
      <span class="gal-foot">${esc(name)}${foot}</span>
    </button>`;
  }
  function openGallery() {
    hideTip();
    const b = S.brand;
    const el = document.createElement('div');
    el.className = 'dlg-scrim'; el.id = 'gal';
    el.innerHTML = `<div class="gal-wrap" role="dialog" aria-modal="true" aria-label="Design">
      <button class="gal-x" data-act="close-gal" aria-label="Close">${ic('x', 'ic-16')}</button><div class="gal">
      <h2>Design</h2>
      <p>A look for this deck. Items tagged Workspace are shared with everyone in your workspace.</p>
      <div class="gal-sec">Your company</div>
      <div class="gal-grid">
        <button class="gal-add">${ic('plus')}Add new Brand Kit</button>
        ${S.personal ? '' : galCard('company', N(), S.mode === 'building' ? '<span class="sf-badge">Building</span>' : '<span class="sf-badge gal-ws">Workspace</span>')}
      </div>
      <div class="gal-sec">${S.personal ? 'Looks' : `Looks in ${esc(b.name)} colours`}</div>
      <div class="gal-grid">${LOOKS.map((l) => galCard('look:' + l.id, l.name, dots(b))).join('')}</div>
    </div></div>`;
    el.addEventListener('mousedown', (e) => { if (e.target === el) el.remove(); });
    document.body.appendChild(el);
  }

  /* ---------- notifications ---------- */
  function toggleBell() {
    const open = $('#np'); if (open) { open.remove(); return; }
    if (!$('.tb')) return;
    const ready = S.mode === 'ready';
    const el = document.createElement('div');
    el.className = 'np'; el.id = 'np';
    el.innerHTML = `<div class="np-h">Notifications</div>
      ${ready
        ? `<button class="np-row" data-act="open-ready">${mark()}<span><b>Your ${esc(N())} is ready</b><p>Built from ${esc(S.brand.domain)} · 2 hours ago</p></span></button>`
        : `<div class="np-row" style="cursor:default"><span><b>You're all caught up.</b></span></div>`}`;
    $('.tb').appendChild(el);
    S.seen = true; refreshSurfaces();
  }

  /* ---------- tooltip (never clipped: flips and clamps) ---------- */
  let tipTimer;
  function showTip(anchor, text) {
    hideTip(); if (!isVisible(anchor)) return;
    const tip = document.createElement('div');
    tip.className = 'tip'; tip.id = 'tip'; tip.textContent = text;
    tip.style.position = 'fixed'; tip.style.visibility = 'hidden';
    document.body.appendChild(tip);
    const r = anchor.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    const below = window.innerHeight - r.bottom >= h + 16;
    const left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 8));
    tip.style.left = left + 'px';
    const rbH = $('#rb') ? $('#rb').offsetHeight : 0;
    tip.style.top = Math.max(rbH + 8, Math.min(below ? r.bottom + 8 : r.top - h - 8, window.innerHeight - h - 8)) + 'px';
    tip.style.setProperty('--ax', (r.left + r.width / 2 - left) + 'px');
    tip.classList.add(below ? 'is-below' : 'is-above');
    tip.style.visibility = '';
    tipTimer = setTimeout(hideTip, 4200);
  }
  function hideTip() { clearTimeout(tipTimer); const t = $('#tip'); t && t.remove(); }
  window.addEventListener('resize', hideTip);

  /* ---------- email ---------- */
  function emailHTML() {
    const b = S.brand;
    return `<div class="em scr"><div class="em-box">
      <div class="em-chrome"><i></i><i></i><i></i><span>Inbox</span></div>
      <div class="em-head"><span class="em-av">P</span><div>
        <h1 class="em-subj">Your ${esc(N())} is ready</h1>
        <div class="em-from">Presentations.AI · to ${esc(email())}</div></div><span class="em-time">Today, 15:40</span></div>
      <div class="em-body">
        <div class="em-brand"><i></i>Presentations.AI</div>
        <div class="em-hero">${CS.collage(b).replace('cs-collage"', 'cs-collage is-still"')}</div>
        <h2>Your decks can look like ${esc(b.name)} now</h2>
        <p>Hi Maya,</p>
        <p>We finished your ${esc(N())}. It's built from ${esc(b.domain)}, so your slides match your website:</p>
        <div class="em-list">
          <span>${ic('check', 'ic-16')}Your logo</span><span>${ic('check', 'ic-16')}5 brand colours</span>
          <span>${ic('check', 'ic-16')}2 fonts: ${esc(b.fonts.heading)} and ${esc(b.fonts.body)}</span><span>${ic('check', 'ic-16')}6 shapes</span>
          <span>${ic('check', 'ic-16')}14 pictures from your website</span>
        </div>
        <p>Use it on the ${plural(S.decks.length, 'deck', 'decks')} you already made, or start a new one with it. Nothing changes until you pick.</p>
        <div class="em-cta"><button class="btn btn-primary btn-lg" data-act="email-cta">Open ${esc(N())}</button></div>
        <div class="em-fine">You're getting this because you signed up with ${esc(email())}. We send this email once.</div>
      </div></div></div>`;
  }

  /* ---------- toast ---------- */
  function toast({ title, text, action, onAction, ms = 6500 }) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<svg class="ic t-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>
      <div><b>${esc(title)}</b>${text ? `<p>${esc(text)}</p>` : ''}</div>
      ${action ? `<button class="btn btn-secondary btn-sm">${esc(action)}</button>` : ''}`;
    const kill = () => { el.classList.add('is-out'); setTimeout(() => el.remove(), 220); };
    if (action) $('button', el).onclick = () => { kill(); onAction && onAction(); };
    $('#toasts').appendChild(el);
    setTimeout(kill, ms);
  }

  /* ---------- one click handler for everything ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-act]');
    if (!t || t.disabled) {
      if (!e.target.closest('#np, #bell')) { const np = $('#np'); np && np.remove(); }
      return;
    }
    const act = t.dataset.act;
    if (act !== 'bell') { const np = $('#np'); np && np.remove(); }
    switch (act) {
      case 'su-go': signupGo(); break;
      case 'su-home': go('building'); break;
      case 'email-cta': go('auth'); break;
      case 'open-ready': setStep('ready'); openReady('ready'); break;
      case 'close-dlg': if (!S.busy) closeReady(); break;
      case 'hide-sf': e.stopPropagation(); S.hidden = true; refreshSurfaces(); toast({ title: `${N()} is in Design`, text: 'Find it under Design when you create a deck.' }); break;
      case 'to-pick': showPick(); break;
      case 'back-ready': setStep('ready'); showReadyView(); break;
      case 'to-create': startCreate(true); break;
      case 'pick': { const id = t.dataset.id; S.picked.has(id) ? S.picked.delete(id) : S.picked.add(id); syncPick(); break; }
      case 'pick-all': S.picked = S.picked.size === S.decks.length ? new Set() : new Set(S.decks.map((d) => d.id)); syncPick(); break;
      case 'apply': doApply(); break;
      case 'gal': openGallery(); break;
      case 'close-gal': { const g = $('#gal'); g && g.remove(); break; }
      case 'gal-pick': {
        const id = t.dataset.id;
        S.designPick = S.designPick === id ? null : id;
        if (id === 'company') S.used = true;
        const g = $('#gal'); g && g.remove();
        $('#slot-dz').innerHTML = designTrigger(S.designPick === 'company');
        refreshSurfaces();
        break;
      }
      case 'bell': toggleBell(); break;
      case 'page': if (!S.building) showPage(t.dataset.page); break;
      case 'build-home': { S.building = false; showPage('decks'); const c = $('#dk-d4'); c && (c.classList.add('is-glow'), setTimeout(() => c.classList.remove('is-glow'), 1600)); break; }
    }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.sf-card[role="button"]')) { e.preventDefault(); setStep('ready'); openReady('ready'); }
    if (e.key !== 'Escape') return;
    if ($('#gal')) { $('#gal').remove(); return; }
    if ($('#np')) { $('#np').remove(); return; }
    if ($('#dlg') && !S.busy) closeReady();
  });

  /* ---------- start ---------- */
  async function init() {
    document.documentElement.setAttribute('data-theme', 'light');
    readHash();
    S.brand = API.brandFor(S.domain);
    ensureBrandOption(S.domain);
    initBar();
    S.decks = await API.getDecks();
    resetFor(S.step);
    writeHash();
    render();
  }
  init();
})();
