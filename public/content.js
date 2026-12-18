/* Goggins preview content + shared behaviour. Same file is published with every concept. */
window.GOGGINS = {
  address: ['99 Monkstown Road', 'Monkstown, Co. Dublin', 'A94 Y8D8'],
  email: 'info@gogginspub.com',
  phone: '01 515 4893',
  phoneTel: '+35315154893',
  opening: { iso: '2026-11-27T15:00:00Z', label: 'Friday 27 November 2026, 3pm', short: '27 November' },

  hours: [
    ['Monday', '15:00', '23:30'],
    ['Tuesday', '15:00', '23:30'],
    ['Wednesday', '15:00', '23:30'],
    ['Thursday', '15:00', '23:30'],
    ['Friday', '15:00', '00:30'],
    ['Saturday', '12:00', '00:30'],
    ['Sunday', '12:00', '00:30'],
  ],

  // Christmas hours, from the pub's Instagram story (18 Dec). Shown on the site until 'until'; the "Open today" line uses them on these dates.
  // [date, name, short date, opens, closes]; no times = closed.
  christmasHours: {
    until: '2026-12-31',
    days: [
      ['2026-12-24', 'Christmas Eve', 'Thu 24 Dec', '14:00', '22:00'],
      ['2026-12-25', 'Christmas Day', 'Fri 25 Dec', '', ''],
      ['2026-12-26', "St Stephen's Day", 'Sat 26 Dec', '14:00', '22:00'],
      ['2026-12-27', 'Sunday', 'Sun 27 Dec', '14:00', '00:30'],
      ['2026-12-31', "New Year's Eve", 'Thu 31 Dec', '15:00', '00:30'],
    ],
  },

  storyIntro: [
    'Goggins has been on Monkstown Road since 1957. It has been a family pub its entire life — passed down through generations, each putting their own mark on it while keeping the things that made it worth keeping.',
    'After a difficult few years and more than two years with the doors shut, Goggins reopened on Friday 27 November 2026 under new family management, with a new red front and a refurbished bar. The intention is to get back to what Goggins has always been: a good local pub for a great part of Dublin.',
  ],

  timeline: [
    { year: 'Early 1900s', text: "The Goggin name on Monkstown Road goes back further than the pub. Old notices that hang in the bar today show Goggin and Co. trading from 99 Monkstown Road, and C.J. Goggin's family grocery and licensed premises nearby.", colour: true, images: [
      { src: '/img/photos/story-plaques.jpg', alt: 'Framed notices in the bar: a sale notice for 99 Monkstown Road, trading as Goggin and Co., and an advertisement for C.J. Goggin, family grocer' },
      { src: '/img/photos/story-crescent.jpg', alt: 'A print of The Crescent, Monkstown, around 1900' },
    ] },
    { year: '1957', text: "Goggins opened on Monkstown Road as a family-run local. From the start it was a straightforward place — good pints, familiar faces, and a welcome that didn't need to try too hard." },
    { year: '1960s – 80s', text: 'The bar expanded, the upstairs lounge was added, and Goggins settled into its role as a proper neighbourhood pub. It became the kind of place that hosted the big nights and the quiet ones equally well.', images: ['/img/archive-1.jpg', '/img/archive-2.jpg', '/img/archive-3.jpg'] },
    { year: 'Late 1990s', text: 'The pub passed to the next generation, who renovated and ran it through its busiest years. For a long stretch Goggins was well-known across South Dublin — a reliable spot with a good atmosphere and a loyal crowd.' },
    { year: '2020 – 2025', text: 'Like much of the pub trade, Goggins struggled in the years after Covid. We closed our doors in April 2024, and the navy front stayed dark through 2025 while we planned the reopening.', colour: true, images: [
      { src: '/img/photos/front-2025.jpg', alt: 'The Goggins front in 2025, painted navy, while the pub was closed' },
    ] },
    { year: 'Today', text: 'Goggins reopened on Friday 27 November 2026 under new family management. The navy front is now Goggins red, the bar has been refurbished, and the lights are back on along Monkstown Road. The aim is simple: restore what made the pub worth coming to in the first place, and give Monkstown back its local.', colour: true, images: [
      { src: '/img/photos/front-2026.jpg', alt: 'The Goggins front in 2026, painted red and lit up at night' },
      { src: '/img/photos/space-snug.jpg', alt: 'Seating under the balcony, with old whiskey signs on the walls' },
    ] },
  ],

  menu: [
    { name: 'Pub Classics', note: 'Full food menu lands for opening. Sample dishes and prices shown.', items: [
      ['Toasted Special', 'Ham, cheese and tomato, toasted, with chips.', '€8.50'],
      ['Wings', 'Buffalo, BBQ or honey mustard.', '€9.50'],
      ['Fish & Chips', 'Cod in batter, hand-cut chips, mushy peas, tartare sauce.', '€16.50'],
      ['Beef Burger', 'Irish beef, lettuce, tomato, onion, house sauce, chips.', '€14.50'],
    ]},
    { name: 'Draught', items: [
      ['Guinness', 'Poured slowly, served right.', '€6.50'],
      ['Heineken', 'Crisp, cold lager.', '€6.20'],
      ['Hop House 13', 'Irish lager with a citrus hop note.', '€6.20'],
      ["Smithwick's", 'Smooth Irish red ale.', '€6.00'],
    ]},
    { name: 'Spirits & Wine', note: 'Ask at the bar for the full spirits list.', items: [
      ['Irish Whiskey', 'Jameson, Proper Twelve, Teeling and more.', 'from €5.50'],
      ['Gin & Tonic', 'House gin, Fever-Tree tonic.', 'from €7.50'],
      ['House Wine', 'Red, white or rosé.', 'glass from €6.50'],
    ]},
    { name: 'Soft & Hot', items: [
      ['Soft Drinks', 'Coca-Cola, 7UP, Club Orange, water.', '€3.00'],
      ['Tea or Coffee', 'Freshly brewed.', '€3.50'],
    ]},
    { name: 'Christmas Party Menu', note: 'Placeholder. Set menus for groups of 12+ to be confirmed with the kitchen.', items: [
      ['Two courses', 'Starter and main, tea or coffee.', 'TBC'],
      ['Three courses', 'Starter, main and dessert, tea or coffee.', 'TBC'],
      ['Finger food', 'Platters for standing parties upstairs.', 'TBC'],
    ]},
  ],

  weekly: [
    ['Monday', 'Quiet Monday', 'The easy start to the week. Fire on, papers out.', 'From 3pm'],
    ['Friday', 'After Work', 'Doors open at 3pm and a full bar by six.', 'From 3pm'],
    ['Saturday', 'Live Music', 'Local acts, from folk to covers.', 'From 10pm'],
    ['Sunday', 'Sunday Sport', 'The match on every screen. Sunday roasts are coming in the new year.', 'From 12pm'],
  ],

  december: [
    ['All month', 'Christmas Parties', 'The upstairs lounge takes 25 to 40.'],
    ['Sun 27 Dec', 'Munster v Leinster', 'On the screens from 6pm. Kick-off 7.45pm.'],
    ['Thu 31 Dec', "New Year's Eve", 'See the year out at the local.'],
  ],

  sports: [
    ['Weekends', 'Premier League', 'The weekend fixtures on every screen.'],
    ['December', 'Champions Cup Rugby', 'Leinster and Munster, on every screen.'],
    ['Sun 27 Dec', 'Munster v Leinster', 'On the screens from 6pm. Kick-off 7.45pm at Thomond Park.'],
    ['New year', 'GAA & Six Nations', 'On every screen.'],
  ],


  outstanding: [
    'Logo files (chosen concept, outlined vector)',
    'Professional photos: bar, upstairs lounge, food, pints, staff',
    'Final food menu and prices',
    'Booking system',
    'Confirmed weekly events and December programme',
  ],
};

/* ---------- shared behaviour ---------- */
window.GG = (function () {
  const G = window.GOGGINS;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  function route() {
    const pages = [...document.querySelectorAll('[data-page]')];
    const ids = pages.map((p) => p.dataset.page);
    const hash = location.hash.slice(1);
    let id = ids.includes(hash) ? hash : null;
    // A link to a section inside a page (e.g. #signup) opens that page and returns the section to scroll to.
    const target = !id && hash ? document.getElementById(hash) : null;
    if (!id) { const host = target && target.closest('[data-page]'); id = host ? host.dataset.page : ids[0]; }
    pages.forEach((p) => (p.hidden = p.dataset.page !== id));
    document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === id));
    document.body.dataset.current = id;
    trackPage(id);
    return target;
  }

  // Each section counts as its own page in Vercel Analytics (/, /story, /menu, /whatson, /book).
  let trackedPage = null;
  function trackPage(id) {
    if (id === trackedPage || typeof window.va !== 'function') return;
    trackedPage = id;
    const path = id === 'home' ? '/' : '/' + id;
    window.va('pageview', { route: path, path });
  }

  function setMode(mode) {
    document.body.classList.toggle('is-open', mode === 'after');
    document.querySelectorAll('[data-when]').forEach((el) => (el.hidden = el.dataset.when !== mode));
    document.querySelectorAll('[data-mode-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.modeBtn === mode)));
    store.set('gg-mode', mode);
  }

  function countdown() {
    const target = new Date(G.opening.iso).getTime();
    const els = document.querySelectorAll('[data-countdown]');
    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => {
      let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      const d = Math.floor(s / 86400); s -= d * 86400;
      const h = Math.floor(s / 3600); s -= h * 3600;
      const m = Math.floor(s / 60); s -= m * 60;
      els.forEach((el) => {
        const set = (k, v) => { const n = el.querySelector(`[data-cd="${k}"]`); if (n) n.textContent = v; };
        set('d', d); set('h', pad(h)); set('m', pad(m)); set('s', pad(s));
      });
    };
    tick();
    const timer = setInterval(() => {
      tick();
      if (Date.now() >= target) { clearInterval(timer); setMode('after'); }
    }, 1000);
  }

  const dublinDate = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Dublin' }).format(new Date());

  // Christmas hours rows while they are still current, otherwise an empty list.
  function christmasDays() {
    const x = G.christmasHours;
    return x && dublinDate() <= x.until ? x.days : [];
  }

  function todayHours() {
    const day = new Intl.DateTimeFormat('en-IE', { weekday: 'long', timeZone: 'Europe/Dublin' }).format(new Date());
    const special = christmasDays().find((d) => d[0] === dublinDate());
    if (special) return { day, open: special[3], close: special[4], closed: !special[3], name: special[1] };
    const row = G.hours.find((h) => h[0] === day) || G.hours[0];
    return { day, open: row[1], close: row[2], closed: false };
  }

  function forms() {
    document.querySelectorAll('form[data-mailto]').forEach((f) => {
      // Hidden spam trap: people never see this box, bots fill it in.
      const trap = document.createElement('input');
      trap.name = 'website'; trap.tabIndex = -1; trap.autocomplete = 'off'; trap.setAttribute('aria-hidden', 'true');
      trap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
      f.appendChild(trap);

      f.addEventListener('submit', async (e) => {
        e.preventDefault();
        const lines = [];
        let name = '', email = '';
        f.querySelectorAll('input, select, textarea').forEach((el) => {
          if (el === trap) return;
          const lab = el.closest('label') || (el.id && f.querySelector(`label[for="${el.id}"]`));
          const label = (lab ? lab.textContent : (el.placeholder || el.name || '')).trim();
          if (el.type === 'checkbox') { if (el.checked) lines.push('Interested in: ' + label); return; }
          if (el.type === 'email') email = el.value.trim();
          else if (el.autocomplete === 'name') name = el.value.trim();
          if (el.value) lines.push(label + ': ' + el.value);
        });
        const kind = f.dataset.mailto || 'Enquiry';
        const note = f.querySelector('.form-note');
        const btn = f.querySelector('button[type="submit"]');
        const say = (t) => { if (note) { note.hidden = false; note.textContent = t; } };
        if (btn) btn.disabled = true;
        say('Sending…');
        try {
          const r = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, name, email, lines, website: trap.value }) });
          const j = await r.json().catch(() => ({}));
          if (!r.ok || !j.ok) throw new Error('not sent');
          f.reset();
          say(kind === 'Mailing list signup' ? "Thanks, you're on the list." : "Thanks, your message is with us. We'll be in touch soon.");
        } catch (err) {
          // Fallback: open the visitor's email app with the details filled in, as before.
          location.href = 'mailto:' + G.email + '?subject=' + encodeURIComponent('Website: ' + kind) + '&body=' + encodeURIComponent(lines.join('\n') + '\n');
          say('Your email app should open with your details filled in. Press send and we will be in touch. If nothing opened, email us at ' + G.email + '.');
        } finally {
          if (btn) btn.disabled = false;
        }
      });
    });
  }


  function init() {
    window.addEventListener('hashchange', () => { const t = route(); if (t) t.scrollIntoView(); else window.scrollTo(0, 0); });
    const first = route();
    if (first) requestAnimationFrame(() => first.scrollIntoView());
    document.querySelectorAll('[data-mode-btn]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.modeBtn)));
    setMode(Date.now() >= new Date(G.opening.iso).getTime() ? 'after' : 'before');
    document.querySelectorAll('[data-today]').forEach((el) => {
      const t = todayHours();
      el.textContent = t.closed ? `Closed today, ${t.name}` : `Open today ${t.open}–${t.close}`;
    });
    countdown();
    forms();
  }

  return { G, esc, init, todayHours, christmasDays };
})();
