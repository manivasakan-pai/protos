/* Company style prototype. Plain JS, no build.
   Steps: ready email → link signs in → ready dialog → closed (where it waits) →
   apply to decks → new deck with style. The back-end build is never shown. */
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
    right: 'M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3',
    inbox: 'M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H6.911a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661Z',
    send: 'M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5',
    draft: 'm16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10',
    archive: 'm20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z',
    mail: 'M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75',
    reply: 'M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3',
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
    { id: 'email', label: '1 · Email: your style is ready' },
    { id: 'auth', label: '2 · Email link signs you in' },
    { id: 'ready', label: '3 · Ready dialog on All decks' },
    { id: 'closed', label: '4 · Dialog closed: where it waits' },
    { id: 'pick', label: '5 · Apply to existing decks' },
    { id: 'editor', label: '6 · Editor: the style goes on' },
    { id: 'create', label: '7 · New deck with the style on' },
  ];
  /* Every screen the reviewer walks, in order. Step 4 has one screen per place the style waits. */
  const SCREENS = [
    { step: 'email', label: 'Email: your style is ready' },
    { step: 'auth', label: 'Email link signs you in' },
    { step: 'ready', label: 'Ready dialog on All decks' },
    { step: 'closed', surface: 'sidebar', group: 'Dialog closed: where it waits', label: 'A · Sidebar card' },
    { step: 'closed', surface: 'home', label: 'B · Card on All decks' },
    { step: 'closed', surface: 'topbar', label: 'C · Top bar button' },
    { step: 'pick', label: 'Pick one deck to apply' },
    { step: 'editor', label: 'Editor: the style goes on' },
    { step: 'create', label: 'New deck with the style on' },
  ];
  const screenIndex = () => Math.max(0, SCREENS.findIndex((x) => x.step === S.step && (!x.surface || x.surface === S.surface)));
  const screenTitle = (x) => (x.surface ? `Dialog closed: ${x.label}` : x.label);
  function goScreen(i) {
    const x = SCREENS[i];
    if (!x) return;
    if (x.surface) S.surface = x.surface;
    go(x.step);
  }
  const LOOKS = [
    { id: 'clean', name: 'Clean' }, { id: 'bold', name: 'Bold' },
    { id: 'soft', name: 'Soft' }, { id: 'split', name: 'Split' },
  ];

  const S = {
    step: 'email', surface: 'sidebar', name: 'style', domain: 'dropbox.com', mail: 'full', // mail: 'full' | 'plain' (text and one button)
    brand: null, decks: [], extraDeck: null,
    applied: new Set(), used: false, hidden: false, seen: false,
    designPick: 'look:clean', busy: false, building: false,
    pickedId: null, // the one deck chosen in the picker (one deck at a time)
    edSlide: 0, edRun: 0, // edRun: bumps when the editor opens or closes, so stale apply work stops
    gen: 0, // bumps on every step jump so stale async work stops
    after: null, // step an email link lands on after sign-in
  };

  /* ---------- copy helpers ---------- */
  const NOUN = { style: 'style', theme: 'theme' }; // 'look' dropped (Mani, 8 Dec: call it style)
  const N = () => `${S.brand.name} ${NOUN[S.name]}`;
  const email = () => `maya@${S.brand.domain}`;
  const dots = (b, n = 3) => `<span class="dz-dots">${b.colors.slice(0, n).map((c) => `<i style="background:${c.hex}"></i>`).join('')}</span>`;
  const mark = () => `<span class="sf-mark">${CS.logo(S.brand, { markOnly: true })}</span>`;
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  /* What the back end found on the website, counted (real brands differ: Airbnb has 1 font) */
  const A = () => S.brand.assets;
  const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
  const assetBits = () => {
    const a = A();
    return [plural(a.colors, 'colour', 'colours'), plural(a.fonts, 'font', 'fonts'),
      ...(a.shapes ? [plural(a.shapes, 'shape', 'shapes')] : []), plural(a.pictures, 'picture', 'pictures')];
  };
  const logoLine = () => (A().logos > 1 ? `Logo in ${A().logos} versions` : 'Logo');

  /* ---------- hash state ---------- */
  function readHash() {
    const q = new URLSearchParams(location.hash.slice(1));
    if (STEPS.some((s) => s.id === q.get('step'))) S.step = q.get('step');
    if (['sidebar', 'home', 'topbar'].includes(q.get('surface'))) S.surface = q.get('surface');
    if (NOUN[q.get('name')]) S.name = q.get('name');
    if (['full', 'plain'].includes(q.get('mail'))) S.mail = q.get('mail');
    const br = (q.get('brand') || '').toLowerCase().trim();
    if (br) S.domain = br;
  }
  function writeHash() {
    const q = new URLSearchParams({ step: S.step, surface: S.surface, name: S.name, brand: S.domain, mail: S.mail });
    history.replaceState(null, '', '#' + q.toString());
    syncBar();
  }

  /* ---------- review bar ---------- */
  function syncBar() {
    $('#rb-brand').value = S.domain;
    const nm = $('#rb-name');
    nm.value = S.name;
    [...nm.options].forEach((o) => { o.textContent = `${S.brand.name} ${NOUN[o.value]}`; });
    $('#rb-co-mark').innerHTML = CS.logo(S.brand, { markOnly: true });
    $('#rb-co-name').textContent = S.brand.name;
    $('#rb-co').setAttribute('aria-label', `Company: ${S.brand.name}`);
    $('#rb-mail').hidden = S.step !== 'email';
    $('#rb-mail').value = S.mail;
    const i = screenIndex(), x = SCREENS[i];
    $('#rb-now').innerHTML = `<b>${i + 1}/${SCREENS.length}</b><span>${esc(screenTitle(x))}</span>`;
    $('#rb-now').title = screenTitle(x);
    $('#rb-prev').disabled = i <= 0;
    $('#rb-next').disabled = i >= SCREENS.length - 1;
    $$('#sp-list [data-screen]').forEach((el) => {
      const on = +el.dataset.screen === i;
      el.classList.toggle('is-on', on);
      on ? el.setAttribute('aria-current', 'step') : el.removeAttribute('aria-current');
    });
    keepBarIn();
  }
  /* The bar floats: drag the grip (or use arrow keys on it); the spot is kept between visits */
  const RB_KEY = 'cs-rb-pos';
  let barPos = null; // where the reviewer put the bar; re-applied whenever its width or the window changes
  function keepBarIn() {
    const rb = $('#rb');
    rb.classList.toggle('is-ed', S.step === 'editor');
    if (barPos) placeBar(barPos.x, barPos.y);
  }
  function placeBar(x, y) {
    const rb = $('#rb'), m = 8;
    const sp = parseFloat(getComputedStyle(document.body).getPropertyValue('--sp-w')) || 0; // stay clear of the open screens panel
    const left = Math.max(sp + m, Math.min(x, window.innerWidth - rb.offsetWidth - m));
    const top = Math.max(m, Math.min(y, window.innerHeight - rb.offsetHeight - m));
    rb.style.left = left + 'px'; rb.style.top = top + 'px';
    rb.classList.add('is-moved');
    return { x: left, y: top };
  }
  function moveBar(x, y) { barPos = placeBar(x, y); }
  function saveBar() {
    try { localStorage.setItem(RB_KEY, JSON.stringify(barPos)); } catch (e) { /* private mode */ }
  }
  function resetBar() {
    const rb = $('#rb');
    barPos = null; rb.classList.remove('is-moved'); rb.style.left = ''; rb.style.top = '';
    try { localStorage.removeItem(RB_KEY); } catch (e) { /* ignore */ }
  }
  function initDrag() {
    const rb = $('#rb'), grip = $('#rb-grip');
    try { const p = JSON.parse(localStorage.getItem(RB_KEY) || 'null'); if (p && isFinite(p.x) && isFinite(p.y)) barPos = p; } catch (e) { /* ignore */ }
    grip.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      const r = rb.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
      const ac = new AbortController();
      if (grip.setPointerCapture) grip.setPointerCapture(e.pointerId);
      rb.classList.add('is-drag');
      grip.addEventListener('pointermove', (ev) => moveBar(ev.clientX - dx, ev.clientY - dy), { signal: ac.signal });
      const end = () => { ac.abort(); rb.classList.remove('is-drag'); if (barPos) saveBar(); };
      grip.addEventListener('pointerup', end, { signal: ac.signal });
      grip.addEventListener('pointercancel', end, { signal: ac.signal });
    });
    grip.addEventListener('keydown', (e) => {
      if (e.key === 'Home') { e.preventDefault(); resetBar(); return; }
      const d = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key];
      if (!d) return;
      e.preventDefault();
      const r = rb.getBoundingClientRect();
      moveBar(r.left + d[0], r.top + d[1]); saveBar();
    });
    grip.addEventListener('dblclick', resetBar);
    window.addEventListener('resize', keepBarIn);
  }
  function ensureBrandOption(domain) {
    const sel = $('#rb-brand');
    if (!sel.options.length) Object.keys(window.REAL_BRANDS || {}).forEach((dm) => sel.add(new Option(dm, dm)));
    if (![...sel.options].some((o) => o.value === domain)) sel.add(new Option(domain, domain), 0); // a domain from the link goes first
  }
  /* Company menu on the bar: every example company, each in its own logo and colours */
  let coDir = null; // 'down' | 'up': picked when the menu opens, kept while it stays open
  const coList = () => [...$('#rb-brand').options].map((o) => o.value); // same list as the panel select
  function renderCo() {
    $('#rb-co-menu').innerHTML = '<div class="rb-menu-cap" aria-hidden="true">Preview with</div>' + coList().map((dm) => {
      const b = dm === S.domain ? S.brand : API.brandFor(dm), c = CS.palette(b), on = dm === S.domain;
      return `<div class="rb-opt${on ? ' is-on' : ''}" role="option" aria-selected="${on}" tabindex="-1" data-domain="${esc(dm)}">
        <span class="rb-co-mark">${CS.logo(b, { markOnly: true })}</span>
        <span class="rb-opt-t"><b>${esc(b.name)}</b><small>${esc(dm)}</small></span>
        <span class="rb-dots" aria-hidden="true">${[c.p, c.a, c.h, c.d, c.l].map((x) => `<i style="background:${x}"></i>`).join('')}</span>
        <svg class="rb-tick" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg></div>`;
    }).join('');
  }
  /* Below when it fits, above when there is more room there; height capped to the space left */
  function placeCo(keep) {
    const m = $('#rb-co-menu'), r = $('#rb-co').getBoundingClientRect();
    const vh = window.innerHeight, below = vh - r.bottom - 14, above = r.top - 14;
    if (!keep || !coDir) { m.style.maxHeight = 'none'; const h = m.scrollHeight; coDir = h <= below || below >= above ? 'down' : 'up'; }
    m.style.maxHeight = Math.max(120, coDir === 'down' ? below : above) + 'px';
    m.style.left = Math.max(8, Math.min(r.left, window.innerWidth - m.offsetWidth - 8)) + 'px';
    m.style.top = coDir === 'down' ? r.bottom + 6 + 'px' : 'auto';
    m.style.bottom = coDir === 'up' ? vh - r.top + 6 + 'px' : 'auto';
  }
  function openCo() {
    const m = $('#rb-co-menu');
    renderCo(); m.hidden = false; coDir = null; placeCo();
    $('#rb-co').setAttribute('aria-expanded', 'true');
    const on = m.querySelector('.rb-opt.is-on') || m.querySelector('.rb-opt');
    on.focus(); on.scrollIntoView && on.scrollIntoView({ block: 'nearest' });
  }
  function closeCo(refocus) {
    const m = $('#rb-co-menu');
    if (m.hidden) return;
    m.hidden = true; $('#rb-co').setAttribute('aria-expanded', 'false');
    if (refocus) $('#rb-co').focus();
  }
  function chooseCo(dm) {
    closeCo(true);
    if (dm !== S.domain) { S.domain = dm; go(S.step); }
  }
  function initCo() {
    const btn = $('#rb-co'), m = $('#rb-co-menu');
    btn.onclick = () => (m.hidden ? openCo() : closeCo(true));
    btn.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); openCo(); } });
    m.addEventListener('click', (e) => { const o = e.target.closest('.rb-opt'); if (o) chooseCo(o.dataset.domain); });
    m.addEventListener('keydown', (e) => {
      const opts = [...m.querySelectorAll('.rb-opt')], i = opts.indexOf(e.target.closest('.rb-opt'));
      const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: opts.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); const o = opts[Math.max(0, Math.min(opts.length - 1, to))]; o.focus(); o.scrollIntoView && o.scrollIntoView({ block: 'nearest' }); return; }
      if (e.key === ' ') { e.preventDefault(); return; } // chosen on keyup, below
      if (e.key === 'Enter' && i > -1) { e.preventDefault(); chooseCo(opts[i].dataset.domain); return; }
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeCo(true); return; }
      if (e.key === 'Tab') closeCo(false);
    });
    m.addEventListener('keyup', (e) => { const o = e.key === ' ' && e.target.closest('.rb-opt'); if (o) { e.preventDefault(); chooseCo(o.dataset.domain); } });
    document.addEventListener('pointerdown', (e) => { if (!m.hidden && !m.contains(e.target) && !btn.contains(e.target)) closeCo(false); });
    window.addEventListener('resize', () => { if (!m.hidden) placeCo(true); });
  }
  /* Screens panel: closed by default; the Screens button in the bar opens it */
  function setPanel(open) {
    document.body.classList.toggle('sp-open', open);
    const t = $('#rb-screens');
    t.classList.toggle('is-on', open); t.setAttribute('aria-expanded', String(open));
    keepBarIn();
  }
  function initBar() {
    initDrag();
    $('#sp-count').textContent = `${SCREENS.length} screens`;
    $('#sp-list').innerHTML = SCREENS.map((x, i) => `<li>${x.group ? `<span class="sp-group" aria-hidden="true">${esc(x.group)}</span>` : ''}<button class="sp-item${x.surface ? ' is-sub' : ''}" data-screen="${i}" data-step="${x.step}"${x.surface ? ` data-surface="${x.surface}"` : ''}><span class="sp-n">${i + 1}</span><span>${esc(x.surface ? screenTitle(x) : x.label).replace(/^Dialog closed: /, '<span class="sr">Dialog closed: </span>')}</span></button></li>`).join('');
    $('#sp-list').onclick = (e) => { const b = e.target.closest('[data-screen]'); if (b) goScreen(+b.dataset.screen); };
    setPanel(false); // closed by default (Mani, 8 Dec); the Screens button opens it
    $('#rb-screens').onclick = () => setPanel(!document.body.classList.contains('sp-open'));
    $('#sp-x').onclick = () => { setPanel(false); $('#rb-screens').focus(); };
    $('#rb-name').onchange = (e) => { S.name = e.target.value; go(S.step); };
    $('#rb-brand').onchange = (e) => { S.domain = e.target.value; go(S.step); };
    $('#rb-mail').onchange = (e) => { S.mail = e.target.value; go(S.step); };
    initCo();
    $('#rb-prev').onclick = () => goScreen(screenIndex() - 1);
    $('#rb-next').onclick = () => goScreen(screenIndex() + 1);
  }

  /* ---------- step control ---------- */
  function resetFor(step) {
    S.brand = API.brandFor(S.domain);
    S.applied = new Set(); S.pickedId = step === 'editor' ? (S.pickedId || (S.decks[0] && S.decks[0].id)) : null;
    S.used = false; S.hidden = false; S.seen = false; S.extraDeck = null; S.busy = false;
    S.designPick = step === 'create' ? 'company' : 'look:clean';
    S.seen = ['closed', 'pick', 'editor', 'create'].includes(step);
    S.building = false;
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
      case 'email': app.innerHTML = emailHTML(); break;
      case 'auth':
        app.innerHTML = `<div class="au scr"><div><div class="spinner"></div><h2>Signing you in…</h2><p>${esc(email())} · the link opens ${esc(N())}</p></div></div>`;
        { const g = S.gen, to = S.after; S.after = null; // a way link in the email lands on its own step
          API.signInWithLink('link-token').then(() => {
            if (g !== S.gen) return;
            if (to === 'create') { S.seen = true; renderShell(); startCreate(false); return; } // same as step 6
            const v = to === 'pick' ? 'pick' : 'ready';
            setStep(v); renderShell(); openReady(v);
          }); }
        break;
      case 'ready': renderShell(); openReady('ready'); break;
      case 'closed': renderShell(); setTimeout(() => ping($('#sf')), 350); break;
      case 'pick': renderShell(); openReady('pick'); break;
      case 'editor': openEditor(S.pickedId); break;
      case 'create': renderShell(); startCreate(false); break;
      default: renderShell();
    }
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
          <button class="sb-item"><span class="sb-proj-tile">${CS.logo(b, { markOnly: true })}</span><span class="sb-label">${esc(b.name)}</span><span class="sb-proj-org" title="Everyone at ${esc(b.domain)}">${ic('building', 'ic-16')}</span></button>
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
        <div class="cr-chip"><span class="cr-chip-tile">${CS.logo(b, { markOnly: true })}</span>
          <span><b>${esc(b.name)}</b><small>Project · 7 files ready</small></span>
          <button class="icon-btn" aria-label="Remove project">${ic('x', 'ic-16')}</button></div>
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
    // Nothing shows while the style is being built: it appears only once it is ready.
    if (S.surface !== where || S.used || S.hidden) return '';
    const b = S.brand;
    if (where === 'sidebar') {
      return `<div class="sf-card" id="sf" role="button" tabindex="0" data-act="open-ready">${mark()}<div><b>${esc(N())} is ready</b>
            <p>Logo, ${andList(assetBits())} from ${esc(b.domain)}.</p><span class="sf-link">${dots(b)}Open it</span></div>
            <button class="sf-x" data-act="hide-sf" aria-label="Hide">${ic('x', 'ic-12')}</button></div>`;
    }
    if (where === 'home') {
      return `<div class="sf-home" id="sf">${mark()}<div><b>Your ${esc(N())} is ready</b>
            <p>Built from ${esc(b.domain)}: logo, ${assetBits().join(', ')}. Put it on a deck or start a new one.</p></div>
            <button class="btn btn-secondary btn-sm" data-act="open-ready">Open it</button>
            <button class="sf-x" data-act="hide-sf" aria-label="Hide">${ic('x', 'ic-16')}</button></div>`;
    }
    return `<button class="sf-top" id="sf" data-act="open-ready">${mark()}${esc(N())} is ready<span class="sf-pulse"></span></button>`;
  }
  function refreshSurfaces() {
    const set = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };
    set('#slot-sb', surfaceHTML('sidebar'));
    set('#slot-tb', surfaceHTML('topbar'));
    set('#slot-hm', surfaceHTML('home'));
    set('#bellDot', !S.seen ? '<span class="tb-dot"></span>' : '');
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
      <p class="dlg-text">We read ${esc(b.domain)} and set up your logo, colours, fonts and pictures for slides. Put it on a deck, or start a new one with it.</p>
      <ul class="dlg-assets">
        ${[logoLine(), ...assetBits()].map((t) => `<li>${ic('check', 'ic-16')}${t}</li>`).join('')}
      </ul>
      <div class="dlg-actions">
        <button class="btn btn-primary btn-lg" data-act="to-pick">Use ${esc(N())}</button>
      </div>
      <p class="dlg-note">Nothing changes on a deck until you apply the style.</p>
    </div>`;
    const first = $('[data-act="to-pick"]'); first && first.focus({ preventScroll: true });
  }

  function showPick() {
    setStep('pick');
    $('#dlgHero').classList.add('is-gone');
    $('#dlgView').innerHTML = `<div class="dlg-view" style="min-height:0">
      <div class="pk-head"><button class="icon-btn" data-act="back-ready" aria-label="Back">${ic('left', 'ic-16')}</button>
        <div><h2 class="pk-title" id="dlgT">Choose a deck for ${esc(N())}</h2>
        <p class="pk-sub">It opens in the editor with the new style on. Your words and slide order stay.</p></div></div>
      <div class="pk-list" id="pkList" role="radiogroup" aria-labelledby="dlgT">
        ${S.decks.map((d) => `<button class="pk-row" role="radio" aria-checked="false" data-act="pick" data-id="${d.id}" id="pk-${d.id}">
          <span class="pk-state"><span class="rd"></span></span>
          <span class="pk-thumb"><span class="dk-art">${CS.slide(S.brand, d.look, d.layout, d.title)}</span><span class="dk-art pk-after">${CS.slide(S.brand, 'company', d.layout, d.title)}</span></span>
          <span style="flex:1;min-width:0"><b>${esc(d.title)}</b><span>${d.slides} slides · ${esc(d.edited)}</span></span>
        </button>`).join('')}
      </div>
      <p class="pk-note" id="pkNote">One deck at a time. The old style stays in version history.</p>
      <div class="pk-foot"><button class="btn btn-secondary" data-act="to-create">${ic('plus', 'ic-16')}Create a deck</button>
        <button class="btn btn-primary" data-act="apply" id="applyBtn">Apply ${esc(N())}</button></div>
    </div>`;
    syncPick();
    const row = $('#pkList .pk-row[tabindex="0"]'); row && row.focus({ preventScroll: true }); // focus stays in the dialog
  }
  function syncPick() {
    S.decks.forEach((d) => {
      const r = $('#pk-' + d.id); if (!r) return;
      const on = S.pickedId === d.id;
      r.classList.toggle('is-on', on); r.setAttribute('aria-checked', String(on));
      r.tabIndex = on || (!S.pickedId && d === S.decks[0]) ? 0 : -1;
    });
    $('#applyBtn').disabled = !S.pickedId;
  }

  /* ---------- editor: the chosen deck opens and the style goes on while you watch ---------- */
  const ED_TITLES = ['Where we are', 'Numbers that matter', 'What customers say', 'What changed this quarter', 'Risks and asks', 'Plan for next quarter', 'Team and owners', 'Timeline', 'Next steps', 'Questions', 'Appendix'];
  const ED_LAYOUTS = ['chart', 'image', 'title'];
  const edDeck = () => S.decks.find((x) => x.id === S.pickedId) || S.decks[0];
  const edSlides = (d) => Array.from({ length: d.slides }, (_, i) => (i ? { layout: ED_LAYOUTS[(i - 1) % 3], title: ED_TITLES[(i - 1) % ED_TITLES.length] } : { layout: d.layout, title: d.title }));
  const lookName = (d) => (LOOKS.find((l) => l.id === d.look) || LOOKS[0]).name;
  function edPaint(el, look, s) {
    if (!el) return;
    el.innerHTML = CS.slide(S.brand, look, s.layout, s.title);
    el.dataset.look = look;
    el.classList.remove('is-flip'); void el.offsetWidth; el.classList.add('is-flip');
  }
  function openEditor(id) {
    setStep('editor');
    S.pickedId = id || (S.decks[0] && S.decks[0].id); S.edSlide = 0; S.edRun++; S.used = true;
    const d = edDeck(), b = S.brand, slides = edSlides(d);
    $('#app').innerHTML = `<div class="ed scr">
      <header class="ed-top">
        <button class="icon-btn" data-act="ed-back" aria-label="Back to All decks">${ic('left', 'ic-16')}</button>
        <div class="ed-name"><b>${esc(d.title)}</b><span>${d.slides} slides · Saved</span></div>
        <div class="ed-tools">
          <span class="ed-design" id="edDesign" title="Design">${ic('palette', 'ic-16')}${esc(lookName(d))}</span>
          <button class="btn btn-secondary btn-sm">${ic('userPlus', 'ic-16')}Share</button>
          <button class="btn btn-primary btn-sm">Present</button>
        </div>
      </header>
      <div class="ed-main">
        <nav class="ed-rail" aria-label="Slides">${slides.map((s, i) => `<button class="ed-th${i ? '' : ' is-on'}" data-act="ed-slide" data-i="${i}" aria-label="Slide ${i + 1}"${i ? '' : ' aria-current="true"'}><span class="ed-n">${i + 1}</span><span class="ed-art" data-look="${d.look}">${CS.slide(b, d.look, s.layout, s.title)}</span></button>`).join('')}</nav>
        <div class="ed-stage">
          <div class="ed-status" id="edStatus" aria-live="polite"><span class="spinner"></span>Applying ${esc(N())}</div>
          <div class="ed-canvas" id="edCanvas"><span class="ed-art" data-look="${d.look}">${CS.slide(b, d.look, slides[0].layout, slides[0].title)}</span></div>
        </div>
      </div></div>`;
    edApply(true);
  }
  /* on: the style goes on, canvas first, then slide by slide down the rail. off: Undo, the old style comes back the same way */
  async function edApply(on) {
    const g = S.gen, run = ++S.edRun, d = edDeck(), slides = edSlides(d), look = on ? 'company' : d.look, st = $('#edStatus');
    if (!st) return;
    const live = () => g === S.gen && run === S.edRun && !!$('#edCanvas');
    st.classList.remove('is-done');
    st.innerHTML = `<span class="spinner"></span>${on ? `Applying ${esc(N())}` : 'Putting the old style back'}`;
    on ? API.applyMode([d.id]) : API.undoApply([d.id]);
    await wait(on ? 500 : 200);
    if (!live()) return;
    edPaint($('#edCanvas .ed-art'), look, slides[S.edSlide]);
    const th = $$('.ed-th .ed-art');
    for (let i = 0; i < th.length; i++) {
      await wait(110);
      if (!live()) return;
      edPaint(th[i], look, slides[i]);
      if (i === S.edSlide && $('#edCanvas .ed-art').dataset.look !== look) edPaint($('#edCanvas .ed-art'), look, slides[i]); // picked mid-apply
      if (on) st.innerHTML = `<span class="spinner"></span>Applying ${esc(N())} · slide ${i + 1} of ${slides.length}`;
    }
    on ? S.applied.add(d.id) : S.applied.delete(d.id);
    if (!on) S.used = S.designPick === 'company' || !!S.extraDeck; // undone: the ready card comes back
    st.classList.add('is-done');
    st.innerHTML = `${ic('check', 'ic-16')}${on ? `${esc(N())} is on all ${slides.length} slides` : 'Old style is back'}`;
    $('#edDesign').innerHTML = on ? `<span class="dz-logo">${CS.logo(S.brand, { markOnly: true })}</span>${esc(N())}` : `${ic('palette', 'ic-16')}${esc(lookName(d))}`;
    if (on) toast({ title: `${N()} is on ${d.title}`, text: 'Your words and slide order stay. Undo puts the old style back.', action: 'Undo', onAction: () => { if (S.pickedId === d.id && $('#edCanvas')) edApply(false); } });
    else toast({ title: `Old style is back on ${d.title}`, text: `${N()} stays in Design for your next deck.` });
  }
  function edShow(i) {
    const d = edDeck(), s = edSlides(d)[i], art = $$('.ed-th .ed-art')[i];
    if (!s || !art) return;
    S.edSlide = i;
    $$('.ed-th').forEach((x, k) => { x.classList.toggle('is-on', k === i); k === i ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'); });
    const c = $('#edCanvas .ed-art');
    c.innerHTML = CS.slide(S.brand, art.dataset.look, s.layout, s.title); c.dataset.look = art.dataset.look;
  }
  function edBack() {
    const id = S.pickedId;
    S.edRun++; // stop any apply still running
    $('#toasts').innerHTML = ''; // its Undo belonged to the editor
    if (!S.applied.has(id)) S.used = S.designPick === 'company' || !!S.extraDeck;
    renderShell('decks');
    const c = $('#dk-' + id);
    if (c) { c.classList.add('is-glow'); setTimeout(() => c.classList.remove('is-glow'), 1600); }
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
      showTip($('#dz'), `Design: ${N()} is on for this deck`);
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
    $('#hm').innerHTML = `<div class="bd scr"><h2 id="bdT">Building your deck${esc(named)}…</h2>
      <p>${esc(prompt)} · 6 slides</p><div class="bd-grid" id="bdGrid">${titles.map(() => '<div class="bd-skel"></div>').join('')}</div>
      <div class="bd-row" id="bdRow"></div></div>`;
    $('#hmScroll').scrollTo({ top: 0 });
    const cells = $$('#bdGrid > div');
    for (let i = 0; i < titles.length; i++) {
      await wait(420);
      if (g !== S.gen || !$('#bdGrid')) return;
      cells[i].outerHTML = `<div>${CS.slide(S.brand, look, layouts[i], titles[i])}</div>`;
    }
    $('#bdT').textContent = `Your deck is ready${named}: 6 slides`;
    S.building = false;
    $('#bdRow').innerHTML = `<button class="btn btn-primary" data-act="build-home">See it in All decks</button>`;
    S.extraDeck = { id: 'd4', title: prompt.length > 48 ? prompt.slice(0, 46) + '…' : prompt, slides: 6, edited: 'Edited just now', look, layout: 'title', company: look === 'company' };
  }

  /* ---------- Design gallery (LooksGalleryModal) ---------- */
  function galCard(id, name, foot) {
    const b = S.brand, on = S.designPick === id;
    const look = id === 'company' ? 'company' : id.replace('look:', '');
    const band = `<div class="gal-band"><div>${CS.slide(b, look, 'title', id === 'company' ? `${b.name} all-hands` : 'Q1 plan')}</div>
          <div>${CS.slide(b, look, 'chart', 'Growth')}${CS.slide(b, look, 'image', 'Team')}</div></div>`;
    return `<button class="gal-card${on ? ' is-on' : ''}" data-act="gal-pick" data-id="${id}">
      ${on ? `<span class="gal-inuse">${ic('check', 'ic-12')}In use</span>` : ''}
      ${band}
      <span class="gal-use"><span>${ic('check', 'ic-16')}${on ? 'Remove' : 'Use'}</span></span>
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
      <p>A style for this deck. Items tagged Workspace are shared with everyone in your workspace.</p>
      <div class="gal-sec">Your company</div>
      <div class="gal-grid">
        <button class="gal-add">${ic('plus')}Add new Brand Kit</button>
        ${galCard('company', N(), '<span class="sf-badge gal-ws">Workspace</span>')}
      </div>
      <div class="gal-sec">Styles in ${esc(b.name)} colours</div>
      <div class="gal-grid">${LOOKS.map((l) => galCard('look:' + l.id, l.name, dots(b))).join('')}</div>
    </div></div>`;
    el.addEventListener('mousedown', (e) => { if (e.target === el) el.remove(); });
    document.body.appendChild(el);
  }

  /* ---------- notifications ---------- */
  function toggleBell() {
    const open = $('#np'); if (open) { open.remove(); return; }
    if (!$('.tb')) return;
    const el = document.createElement('div');
    el.className = 'np'; el.id = 'np';
    el.innerHTML = `<div class="np-h">Notifications</div>
      <button class="np-row" data-act="open-ready">${mark()}<span><b>Your ${esc(N())} is ready</b><p>Built from ${esc(S.brand.domain)} · 2 hours ago</p></span></button>`;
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
    tip.style.top = Math.max(8, Math.min(below ? r.bottom + 8 : r.top - h - 8, window.innerHeight - h - 8)) + 'px';
    tip.style.setProperty('--ax', (r.left + r.width / 2 - left) + 'px');
    tip.classList.add(below ? 'is-below' : 'is-above');
    tip.style.visibility = '';
    tipTimer = setTimeout(hideTip, 4200);
  }
  function hideTip() { clearTimeout(tipTimer); const t = $('#tip'); t && t.remove(); }
  window.addEventListener('resize', hideTip);

  /* Dummy slide in the new theme: placeholder bars with the company's logo and colours (Mani picked it, 8 Dec) */
  function themedSlide(b) {
    const c = CS.palette(b), l = c.d + '2e';
    return `<div class="cs-slide dm" style="background:${c.l}">
      <div class="dm-top">${CS.logo(b, { on: c.l })}<i class="dm-tag" style="background:${c.h}"></i></div>
      <div class="dm-main"><div class="dm-copy"><i class="dm-k" style="background:${c.p}"></i>
        <i class="dm-h" style="background:${c.d}"></i><i class="dm-h" style="background:${c.d}"></i>
        <i class="dm-l" style="background:${l}"></i><i class="dm-l" style="background:${l}"></i><i class="dm-l" style="background:${l}"></i>
        <i class="dm-b" style="background:${c.p}"></i></div>
        <div class="dm-art" style="background:${c.p}"><i class="dm-c" style="background:${c.h}"></i><i class="dm-s" style="background:${c.a}"></i></div></div></div>`;
  }

  /* ---------- email (v2: detailed, with a picture of every part) ---------- */
  const lumOf = (h) => { const v = parseInt(h.slice(1), 16); return (0.299 * (v >> 16 & 255) + 0.587 * (v >> 8 & 255) + 0.114 * (v & 255)) / 255; };
  function emailHTML() {
    const b = S.brand, c = CS.palette(b), g = b.guide || {};
    const n = S.decks.length;
    const hf = CS.hfOf(b), bf = CS.bfOf(b), a = A();
    const on = (hex) => (lumOf(hex) > 0.6 ? c.d : '#FFFFFF');
    const line = `box-shadow:inset 0 0 0 1px ${c.d}1a`;
    const part = (title, sub, body) => `<div class="em-part"><div class="em-part-h"><b>${title}</b><span>${sub}</span></div>${body}</div>`;
    const shapes = [
      ['none', c.l], ['rotate(90deg)', '#FFFFFF'], ['rotate(180deg)', c.l],
      ['rotate(270deg)', '#FFFFFF'], ['scale(1.9)', c.d], ['scale(.6) rotate(180deg)', c.h],
    ];
    const voice = b.real ? g.voice : (g.voice || ['clear', 'confident', 'friendly']);
    const subj = `Your ${N()} is ready${n ? ` for your ${plural(n, 'deck', 'decks')}` : ''}`;
    const pai = '<img src="assets/pai/icon.png" alt="">';
    /* The rest of Maya's inbox: ordinary work mail, so the new email reads as one message among many */
    const inbox = [
      { from: 'Presentations.AI', subj, snip: `We built ${N()} from ${b.domain}: your logo, ${assetBits().join(', ')}.`, time: '15:40', on: true },
      { from: 'Priya Shah', subj: 'Q1 roadmap review moves to Thursday', snip: 'Same room, 10:00. Bring the latest deck.', time: '14:12', tone: '#1BAF7A' },
      { from: 'Calendar', subj: 'December all-hands, Fri 16:00', snip: 'Accepted by 42 people. The agenda is attached.', time: '12:30', tone: '#EB6834' },
      { from: 'Tom Becker', subj: 'Customer onboarding playbook, v3', snip: 'Two new slides on support; the rest is unchanged.', time: '11:05', tone: '#3427FF' },
      { from: 'Finance', subj: 'Expense report approved', snip: '€184.20 goes out with the next payroll.', time: 'Yesterday', tone: '#EDA100' },
      { from: 'Lena Ortiz', subj: 'Photos from the offsite', snip: '38 photos are in the shared folder.', time: 'Yesterday', tone: '#C2255C' },
    ];
    const folders = [['inbox', 'Inbox', '1'], ['star', 'Starred', ''], ['send', 'Sent', ''], ['draft', 'Drafts', ''], ['archive', 'Archive', '']];
    return `<div class="em scr mail">
      <header class="mail-top"><span class="mail-app">${ic('mail', 'ic-20')}Mail</span>
        <span class="mail-search">${ic('search', 'ic-16')}<span>Search mail</span></span><span class="mail-me">M</span></header>
      <div class="mail-main">
      <nav class="mail-rail" aria-label="Folders"><span class="mail-compose">${ic('draft', 'ic-16')}<span>Compose</span></span>
        ${folders.map(([i, t, k], x) => `<span class="mail-fold${x ? '' : ' is-on'}" title="${t}">${ic(i, 'ic-16')}<span>${t}</span>${k ? `<b>${k}</b>` : ''}</span>`).join('')}</nav>
      <div class="mail-list"><div class="mail-list-h">Inbox</div>
        ${inbox.map((m) => `<div class="mail-item${m.on ? ' is-on is-new' : ''}"><span class="mail-av" style="${m.on ? '' : `background:${m.tone}`}">${m.on ? pai : esc(m.from.charAt(0))}</span>
          <div class="mail-it"><div class="mail-it-top"><b>${esc(m.from)}</b><time>${m.time}</time></div><div class="mail-it-subj">${esc(m.subj)}</div><div class="mail-it-snip">${esc(m.snip)}</div></div></div>`).join('')}</div>
      <div class="mail-read"><div class="em-box">
      <div class="mail-tools"><span title="Archive">${ic('archive', 'ic-16')}</span><span title="Star">${ic('star', 'ic-16')}</span><span class="mail-reply">${ic('reply', 'ic-16')}Reply</span></div>
      <div class="em-head"><span class="em-av">${pai}</span><div>
        <h1 class="em-subj">${esc(subj)}</h1>
        <div class="em-from">Presentations.AI · to ${esc(email())}</div></div><span class="em-time">Today, 15:40</span></div>
      ${S.mail === 'plain' ? plainBody() : `<div class="em-body">
        <div class="em-brand"><img src="assets/pai/logo.png" alt="Presentations.AI"></div>
        <div class="em-hero">${CS.collage(b).replace('cs-collage"', 'cs-collage is-still"')}</div>
        <h2>Your decks can match ${esc(b.domain)} now</h2>
        <p>Hi Maya,</p>
        <p>We built ${esc(N())} from ${esc(b.domain)}: your logo, ${andList(assetBits())}, set up for slides. Nothing on your decks has changed; you choose where it goes.</p>
        <div class="em-cta"><button class="btn btn-primary btn-lg" data-act="email-cta">Open ${esc(N())}</button></div>


        <section class="em-sec">
          <h3>What we took from ${esc(b.domain)}</h3>
          ${b.real
            ? part(logoLine(), andList(b.logos.map((l, i) => (i ? l.label.toLowerCase() : l.label))), `<div class="em-logos" style="--n:${b.logos.length}">${b.logos.map((l) => `<div style="background:${l.bg};${lumOf(l.bg) > 0.9 ? line : ''}"><img src="${l.src}" alt="${esc(b.name)} logo, ${esc(l.label.toLowerCase())}"></div>`).join('')}</div>`)
            : part(logoLine(), 'Light, brand, dark and symbol', `<div class="em-logos">
            <div style="background:#FFFFFF;${line}">${CS.logo(b)}</div>
            <div style="background:${c.p}">${CS.logo(b, { invert: true })}</div>
            <div style="background:${c.d}">${CS.logo(b, { invert: true })}</div>
            <div style="background:#FFFFFF;${line}">${CS.logo(b, { markOnly: true })}</div></div>`)}
          ${part(plural(a.colors, 'colour', 'colours'), 'With the hex codes from your website', `<div class="em-colours" style="--n:${a.colors > 5 ? 4 : Math.max(a.colors, 3)}">${(b.real ? b.colours.map((x) => ({ hex: x.hex, role: x.name })) : b.colors).map((x) => `<div><i style="background:${x.hex}"></i><b>${esc(x.role)}</b><span>${x.hex}</span></div>`).join('')}</div>`)}
          ${part(plural(a.fonts, 'font', 'fonts'), a.fonts > 1 ? `${esc(b.fonts.heading)} for headings, ${esc(b.fonts.body)} for text` : `${esc(b.fonts.heading)} for headings and text`, `<div class="em-type" style="background:${c.l};color:${c.d}"><b style="${hf}">Aa</b><div><strong style="${hf}">${esc(g.sample || b.name)}</strong><span style="${bf}">${esc(b.real ? b.type.body : (g.voiceLine || ''))}</span></div></div>`)}
          ${part(plural(a.pictures, 'picture', 'pictures'), a.pictures > 4 ? `4 shown here; all ${a.pictures} are in the style` : 'From your website, ready for slides', `<div class="em-pics">${['land', 'people', 'product', 'detail'].map((k) => `<div>${CS.pic(b, k)}</div>`).join('')}</div>`)}
          ${a.shapes ? part(plural(a.shapes, 'shape', 'shapes'), 'Cut from the shapes on your website', `<div class="em-shapes">${shapes.map(([t, bg]) => `<div style="background:${bg};${line}"><span style="transform:${t}">${CS.motif(b)}</span></div>`).join('')}</div>`) : ''}
          ${part(voice.length ? `Voice in ${voice.length} words` : 'Voice', `How ${esc(b.name)} sounds on its website`, `${voice.length ? `<div class="em-voice">${voice.map((v) => `<span style="${bf};${b.real ? CS.look(b.voice.chipStyle, true) : `background:${c.p};color:${on(c.p)}`}">${esc(v)}</span>`).join('')}</div>` : ''}
            ${b.real ? `<p class="em-vline" style="${bf}">${esc(b.voice.line)}</p>${(b.voice.quote ? [`“${b.voice.quote}”`] : b.voice.samples || []).map((t) => `<p class="em-vsample" style="${hf}">${esc(t)}</p>`).join('')}${b.voice.quote && b.voice.by ? `<p class="em-vby">${esc(b.voice.by)}</p>` : ''}` : ''}`)}
        </section>

        <section class="em-sec">
          <h3>Two ways to use it</h3>
          <div class="em-ways">
            <div class="em-way is-stack"><div class="em-way-img em-theme" style="--tint:${c.p}"><span class="em-tbox">${themedSlide(b)}</span>
                <div class="em-sw" aria-hidden="true">${[c.p, c.a, c.h, c.d, c.l].map((x) => `<i style="background:${x}"></i>`).join('')}</div></div>
              <div class="em-way-txt"><b>Apply to a deck</b>
                <p>${n ? `Pick one of your ${plural(n, 'deck', 'decks')}. ` : 'Pick a deck. '}It opens in the editor with the new style on; one undo puts the old style back.</p>
                <button class="em-way-go" data-act="email-way" data-to="pick">Choose a deck${ic('arrowR', 'ic-16')}</button></div></div>
            <div class="em-way"><div class="em-way-img em-make" style="--tint:${c.p}">
                <div class="em-mk-card"><div class="em-mk-q">Q1 plan for the sales team</div>
                  <div class="em-mk-row"><span class="em-mock-chip">${CS.logo(b, { markOnly: true })}${esc(N())}</span><span class="em-mk-go">${ic('up', 'ic-12')}</span></div></div>
                <span class="em-mk-slide">${CS.slide(b, 'company', 'title', 'Q1 plan for the sales team')}</span></div>
              <div class="em-way-txt"><b>Start a new deck</b>
                <p>Create opens with ${esc(N())} on. Describe the deck in a line; we build the slides with your logo, colours and fonts.</p>
                <button class="em-way-go" data-act="email-way" data-to="create">Open Create${ic('arrowR', 'ic-16')}</button></div></div>
          </div>
        </section>

        <section class="em-sec">
          <h3>What stays the same</h3>
          <ul class="em-keep">
            <li>${ic('check', 'ic-16')}Your words and slide order, on every deck</li>
            <li>${ic('check', 'ic-16')}Every old style, in version history</li>
            <li>${ic('check', 'ic-16')}Decks you do not pick</li>
          </ul>
        </section>

        <section class="em-sec em-team">
          <h3>Everyone in your workspace can use it</h3>
          <p>${esc(N())} sits in Design for everyone in your workspace. Each person still chooses which decks get it.</p>
        </section>

        <div class="em-cta em-cta-end"><button class="btn btn-primary btn-lg" data-act="email-cta">Open ${esc(N())}</button></div>
        <div class="em-fine">You get this email because ${esc(email())} signed up with a work email. We send it once, when your style is ready.</div>
      </div>`}</div></div></div></div>`;
  }
  /* Plain email: text and one button, no pictures. Light HTML like this is likelier to land in the main inbox, not promotions or spam. */
  function plainBody() {
    return `<div class="em-body is-plain">
        <p>Hi Maya,</p>
        <p>${esc(N())} is ready. We built it from ${esc(S.brand.domain)}: your logo, ${andList(assetBits())}, set up for slides.</p>
        <p>Nothing on your decks has changed. Apply it to one deck, or start a new deck with it.</p>
        <div class="em-cta"><button class="btn btn-primary btn-lg" data-act="email-cta">Open ${esc(N())}</button></div>
        <p>The Presentations.AI team</p>
        <div class="em-fine">You get this email because ${esc(email())} signed up with a work email. We send it once, when your style is ready.</div>
      </div>`;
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
      case 'email-cta': go('auth'); break;
      case 'email-way': S.after = t.dataset.to; go('auth'); break;
      case 'open-ready': setStep('ready'); openReady('ready'); break;
      case 'close-dlg': if (!S.busy) closeReady(); break;
      case 'hide-sf': e.stopPropagation(); S.hidden = true; refreshSurfaces(); toast({ title: `${N()} is in Design`, text: 'Open it from Design on the Create page, any time.' }); break;
      case 'to-pick': showPick(); break;
      case 'back-ready': setStep('ready'); showReadyView(); break;
      case 'to-create': startCreate(true); break;
      case 'pick': S.pickedId = t.dataset.id; syncPick(); break;
      case 'apply': if (S.pickedId) { closeDialogPlain(); openEditor(S.pickedId); } break;
      case 'ed-slide': edShow(+t.dataset.i); break;
      case 'ed-back': edBack(); break;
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
    const row = e.target.closest && e.target.closest('#pkList .pk-row');
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (row && step) { // radio group: arrow keys move the one choice
      e.preventDefault();
      const rows = $$('#pkList .pk-row'), next = rows[(rows.indexOf(row) + step + rows.length) % rows.length];
      S.pickedId = next.dataset.id; syncPick(); next.focus();
      return;
    }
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
