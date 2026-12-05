/* ==========================================================================
   Subomi & Damilola wedding invitation  (#TheOOSTORY)
   --------------------------------------------------------------------------
   1) EDIT ONLY THE "CONFIG" OBJECT BELOW. Everything under the line
      "APP CODE" should never need editing.
   2) Items marked  TO CONFIRM  or  ASSUMED  are placeholders waiting for
      real details.
   ========================================================================== */
const CONFIG = {
  site: {
    url: 'https://gocportfolio.github.io/o-o-2027/'      // ASSUMED: your live address (also set in index.html meta tags and admin.html)
  },

  couple: {
    short: { bride: 'Subomi', groom: 'Damilola' },      // names shown big in the hero, footer, messages
    hashtag: '#TheOOSTORY',
    tagline: 'For His Glory',
    seal: 'O&O'
  },

  bride: { title: 'Miss', given: 'Olasubomi', surname: 'Oladunni' },
  groom: { title: 'Mr',   given: 'Oluwadamilola', surname: 'Samuel' },

  event: {
    startISO: '2027-01-02T10:00:00+01:00',              // Saturday, 2 January 2027, 10:00 AM Lagos time (church service)
    timeZone: 'Africa/Lagos',
    tzLabel: 'WAT (UTC+1)',
    hours: 6,                                           // ASSUMED: length used for the calendar entry (TO CONFIRM)
    cityLine: 'Isolo, Lagos'
  },

  // The day, in order. (Church 9 to 11, then the engagement, then the reception at the same venue.)
  order: [
    { time: '10:00 AM – 12:00 noon', title: 'Wedding Ceremony', note: '' },
    { time: '12:00 noon', title: 'Engagement & Reception', note: 'Traditional marriage, followed by the reception.' }   // ASSUMED: engagement and reception together at Apata
  ],


  venues: [
    {
      label: 'Wedding ceremony',
      name: 'My Father’s House RCCG, Cornerstone Parish',
      address: '',                       // church street address removed on request (the Maps button still works)
      time: 'Saturday, 10:00 AM',
      mapQuery: 'My Father’s House RCCG Cornerstone Parish, Cele Okata Road, Lagos',
      mapsUrl: 'https://maps.app.goo.gl/YL6aKLLQjUHnNYyV6?g_st=ac'
    },
    {
      label: 'Engagement & reception',
      name: 'Apata Memorial High School',
      address: 'Ire-Akari Estate, Plot 36/42 Godwin Omonua St, Isolo, Lagos 102214, Lagos',
      time: 'Saturday, 12:00 noon',
      mapQuery: 'Apata Memorial High School, Ire-Akari Estate, Plot 36/42 Godwin Omonua St, Isolo, Lagos 102214, Lagos',
      mapsUrl: 'https://maps.app.goo.gl/S5Tuocte9Bg2xHcS8?g_st=ac'
    }
  ],


  // Colours of the day
  colours: [
    { name: 'Mauve',    hex: '#941047' },
    { name: 'Burgundy', hex: '#630b3f' },
    { name: 'Cream',    hex: '#deadad' },
    { name: 'White',    hex: '#ffffff' }
  ],

  // Contacts. The first person is the main contact (used if the form cannot be sent).
  contact: {
    people: [
      { name: 'Mayowa', call: '07012557272', whatsapp: '2347012557272', display: '0701 255 7272' },
      { name: 'Supo',   call: '09037567921', whatsapp: '2349037567921', display: '0903 756 7921' }
    ]
  },

  // Father of the Day: TO CONFIRM. Leave names empty ([]) to hide the whole section.
  father: { label: 'Father of the Day', names: [], role: '' },

  // Hero slideshow: the pictures fade into each other. Add, remove or reorder freely (use 2 to 6).
  hero: {
    alt: 'Photos of Subomi and Damilola',
    seconds: 6.5,
    slides: [
      { src: 'assets/hero.webp',   pos: '50% 22%' },
      { src: 'assets/p-lift.webp', pos: '50% 30%' },
      { src: 'assets/p-kiss.webp', pos: '50% 28%' },
      { src: 'assets/p-face.webp', pos: '50% 30%' }
    ]
  },

  // Our story: five beats. Tap the hero button or any card to play them as a story.
  story: [
    { label: 'The first moment', title: 'An ordinary meeting',
      text: 'What started as an ordinary meeting became the beginning of something beautiful.',
      img: 'assets/p-trad2.webp', sm: 'assets/p-trad2-sm.webp', alt: 'Subomi and Damilola standing side by side in traditional attire' },
    { label: 'The connection', title: 'A bond we did not expect',
      text: 'A simple encounter blossomed into a bond neither of us expected.',
      img: 'assets/p-lift.webp', sm: 'assets/p-lift-sm.webp', alt: 'Subomi laughing as she lifts Damilola’s chin' },
    { label: 'Laughter and prayer', title: 'Comfort and strength',   // ASSUMED title
      text: 'Through laughter, prayers and shared dreams, we found comfort and strength in each other.',
      img: 'assets/p-kiss.webp', sm: 'assets/p-kiss-sm.webp', alt: 'Damilola kissing Subomi on the cheek as she smiles' },
    { label: 'The commitment', title: 'For every season',
      text: 'We chose each other, not just for the beautiful moments, but for every season life brings.',
      img: 'assets/p-face.webp', sm: 'assets/p-face-sm.webp', alt: 'Subomi and Damilola laughing, face to face' },
    { label: 'Forever', title: 'One covenant',
      text: 'Two hearts, one love, one covenant — forever, by God.',
      img: 'assets/p-hug.webp', sm: 'assets/p-hug-sm.webp', alt: 'Subomi resting her head on Damilola’s shoulder' }
  ],
  storyStep: 6500,                                       // milliseconds each story picture stays

  gallery: [
    { img: 'assets/p-face.webp',  sm: 'assets/p-face-sm.webp',  w: 560, h: 662, alt: 'Subomi and Damilola laughing, face to face' },
    { img: 'assets/p-kiss.webp',  sm: 'assets/p-kiss-sm.webp',  w: 560, h: 662, alt: 'Damilola kissing Subomi on the cheek' },
    { img: 'assets/p-teal.webp',  sm: 'assets/p-teal-sm.webp',  w: 560, h: 741, alt: 'A quiet teal-toned moment, foreheads almost touching' },
    { img: 'assets/p-lift.webp',  sm: 'assets/p-lift-sm.webp',  w: 560, h: 662, alt: 'Subomi laughing as she lifts Damilola’s chin' },
    { img: 'assets/p-hug.webp',   sm: 'assets/p-hug-sm.webp',   w: 560, h: 662, alt: 'Subomi resting her head on Damilola’s shoulder' },
    { img: 'assets/p-seat.webp',  sm: 'assets/p-seat-sm.webp',  w: 560, h: 662, alt: 'Subomi leaning toward Damilola, seated on a white box' },
    { img: 'assets/card.webp',    sm: 'assets/card-sm.webp',    w: 560, h: 662, alt: 'Subomi in her gele, Damilola behind her, in close portrait' },
    { img: 'assets/p-dark.webp',  sm: 'assets/p-dark-sm.webp',  w: 560, h: 662, alt: 'Subomi and Damilola in black, portrait' },
    { img: 'assets/p-trad2.webp', sm: 'assets/p-trad2-sm.webp', w: 560, h: 662, alt: 'Subomi and Damilola standing side by side in traditional attire' },
    { img: 'assets/g-pose.webp', sm: 'assets/g-pose-sm.webp', w: 560, h: 662, alt: 'Damilola in white embracing Subomi from the side, with warm pink studio light' },
    { img: 'assets/g-mono.webp', sm: 'assets/g-mono-sm.webp', w: 560, h: 662, alt: 'Black-and-white portrait of Subomi with Damilola standing behind her' },
    { img: 'assets/g-split.webp', sm: 'assets/g-split-sm.webp', w: 560, h: 741, alt: 'Damilola in black and white in the foreground, Subomi in colour behind him, looking at the camera' },
    { img: 'assets/g-dance.webp', sm: 'assets/g-dance-sm.webp', w: 560, h: 662, alt: 'Subomi and Damilola embracing and smiling against a dark studio backdrop' }
  ],

  // Memory wall: guests add their own pictures. They appear after the couple approves them in the Guest Desk.
  memories: {
    intro: 'Were you there? Add your pictures and share the memories with us.',
    maxFiles: 4,
    maxEdge: 1280,                  // pictures are shrunk to this many pixels on the long side before sending
    showWall: true
  },

  toast: [
    'Ladies and gentlemen, please raise your glasses!',
    'To love that brought us together, to family and friends who have stood by us, and to everyone who made today special by being here.',
    'May our home be filled with laughter, our marriage with endless love, and our journey together with God’s blessings.',
    'To love, friendship, and a lifetime of happiness. Cheers! 🥂'
  ],

  rsvp: {
    endpoint: 'https://script.google.com/macros/s/AKfycbzVNYbqLfr2JhyDf1-QRqLQO_qcJbu-aNotens2aGOcL0x4F_ABYrFUz1Iz2TRK87gl/exec',                   // PASTE your Apps Script Web app URL (ends in /exec) between the quotes. See README step 4.
    deadlineISO: '2026-12-25T23:59:59+01:00',   // RSVP closes at the end of 25 December 2026 (Lagos time). Set '' for no deadline.
    askGuests: true,                // false = invitation is for one person only; the number-of-guests box is hidden
    maxGuests: 4,                   // highest party size a guest can enter
    passNote: 'Please save this pass and show it at the entrance on the day.'
  },

  // Notice shown under the RSVP form
  asoEbi: {
    title: 'Aso Ebi, Cap & Gele',
    text: 'Aso Ebi, Cap and Gele are still available upon request. Kindly contact',
    phone: '08139460144', whatsapp: '2348139460144', display: '0813 946 0144',
    deadline: 'The deadline is the 15th of December.'
  },

  gifts: {
    message: 'Having you celebrate this special moment with us means the world. If you wish to bless us with a gift, you may do so through the account below.',   // ASSUMED wording (TO CONFIRM)
    bank: 'UBA',
    name: 'OLADUNNI OLASUBOMI',
    account: '2084855411'
  },

  faq: [
    { q: 'What is the dress code?',
      p: ['Please dress in the colours of the day: Mauve, Burgundy, Cream and White.'], swatches: true },
    { q: 'Where will guests park?',
      // TO CONFIRM: replace with real parking details
      p: ['Parking details will be shared soon. For help on the day, please call one of our contacts.'], contact: true },
    { q: 'Where can I stay?',
      // TO CONFIRM: replace with real accommodation suggestions
      p: ['Accommodation suggestions will be shared soon. If you need help planning your stay, please reach out.'], contact: true },
    { q: 'Who created this beautiful wedding website?',
      p: ['This website was proudly designed by G.O.C | Brand Strategist, where we create beautiful, personalized digital wedding experiences.', 'Planning your wedding? Let’s create yours too!'],
      link: { text: 'Chat with us on WhatsApp', url: 'https://wa.me/2348027134537' } },
    { q: 'Who can I contact?',
      p: ['For any question about the day, please reach out to our contacts.'], contact: true }
  ],

  // Vendors: [role, name]. TO CONFIRM. Leave the list empty ([]) to hide the whole section.
  vendors: [],
  developer: null,                  // e.g. ['Website Design', 'Studio name', 'https://wa.me/…']

  footer: {
    thanks: 'Thank you for being part of our story. Your love, prayers and presence mean the world to us.',
    img: 'assets/p-hug-sm.webp',
    imgAlt: 'Subomi resting her head on Damilola’s shoulder'
  },
  credits: { photo: 'Photography by 703 Media' },

  share: { message: 'You are invited to the wedding of Subomi & Damilola, #TheOOSTORY. Open your invitation here:' },

  music: { src: 'assets/music.mp3', volume: 0.6 }       // Calum Scott, "Biblical"
};

/* ==========================================================================
   APP CODE: no need to edit below this line
   ========================================================================== */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const html = document.documentElement;
  const params = new URLSearchParams(location.search);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const enc = encodeURIComponent;
  const clean = s => (s || '').toString().replace(/[<>]/g, '').trim();
  const CODE_RE = /^OO-[A-HJ-NP-Z2-9]{8}$/;

  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const k in (attrs || {})) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    kids.flat().forEach(c => { if (c != null) e.append(c.nodeType ? c : document.createTextNode(c)); });
    return e;
  }

  /* ---------- test helper: ?now=2027-01-02T09:00:00%2B01:00 pretends it is a different time ---------- */
  const nowOffset = params.get('now') ? (new Date(params.get('now')).getTime() - Date.now()) || 0 : 0;
  const now = () => Date.now() + nowOffset;

  /* ---------- derived values ---------- */
  const START = new Date(CONFIG.event.startISO);
  const END = new Date(START.getTime() + CONFIG.event.hours * 3600e3);
  const ord = n => { const s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: CONFIG.event.timeZone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    .formatToParts(START).reduce((a, x) => (a[x.type] = x.value, a), {});
  const timeText = new Intl.DateTimeFormat('en-GB', { timeZone: CONFIG.event.timeZone, hour: 'numeric', minute: '2-digit', hour12: true })
    .format(START).toUpperCase();
  const view = Object.assign({}, CONFIG, {
    d: {
      dateLong: `${parts.weekday}, ${ord(+parts.day)} ${parts.month} ${parts.year}`,
      dateShort: `${parts.day} ${parts.month} ${parts.year}`,
      time: timeText,
      tzLabel: CONFIG.event.tzLabel,
      city: CONFIG.event.cityLine
    }
  });
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), view);
  const names = `${CONFIG.couple.short.bride} & ${CONFIG.couple.short.groom}`;
  const guest = clean(params.get('guest')).slice(0, 60);
  const people = CONFIG.contact.people;
  const main = people[0];

  /* ---------- fill data-cfg ---------- */
  $$('[data-cfg]').forEach(el => { const v = get(el.dataset.cfg); if (v != null) el.textContent = v; });
  (function heroSlides() {
    const box = $('#heroSlides'), dots = $('#heroDots'), L = CONFIG.hero.slides;
    box.setAttribute('aria-label', CONFIG.hero.alt);
    const imgs = L.map((s, i) => {
      const im = h('img', { alt: '', width: 1000, height: 1181, decoding: 'async', loading: i ? 'lazy' : 'eager' });
      im.style.objectPosition = s.pos || '50% 30%'; im.src = s.src;
      box.appendChild(im); dots.appendChild(h('i')); return im;
    });
    const ds = $$('i', dots); let k = 0, prevT;
    const show = n => {
      const old = imgs[k];
      if (n !== k) {
        imgs.forEach(im => im.classList.remove('prev'));
        old.classList.remove('on'); old.classList.add('prev');            // keeps zooming while it fades out
        clearTimeout(prevT); prevT = setTimeout(() => old.classList.remove('prev'), 2700);
      }
      imgs[n].classList.add('on'); ds.forEach((d, i) => d.classList.toggle('on', i === n)); k = n;
    };
    imgs.forEach(im => im.classList.remove('on')); show(0);
    if (reduce || L.length < 2) { dots.hidden = true; return; }
    setInterval(() => { if (!document.hidden) show((k + 1) % L.length); }, CONFIG.hero.seconds * 1000);
  })();

  /* ---------- SVG art: wax seal ---------- */
  (function buildArt() {
    let d = '';
    for (let i = 0; i <= 240; i++) {
      const a = i / 240 * Math.PI * 2, r = 45 + 3.2 * Math.cos(a * 18) + 1.2 * Math.sin(a * 5);
      d += (i ? 'L' : 'M') + (50 + r * Math.cos(a)).toFixed(2) + ' ' + (50 + r * Math.sin(a)).toFixed(2);
    }
    $('#sealEdge').setAttribute('d', d + 'Z');
    $('#sealText').textContent = CONFIG.couple.seal;
  })();

  /* ---------- calendar ---------- */
  const utc = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const calTitle = `${names} Wedding`;
  const v0 = CONFIG.venues[0];
  const calLoc = [v0.name, v0.address].filter(Boolean).join(', ');
  const calDesc = `Wedding of ${names}. ${CONFIG.couple.hashtag}. ` + (CONFIG.venues[1] ? `Reception: ${CONFIG.venues[1].name}, ${CONFIG.venues[1].address}. ` : '') + `RSVP: ${main.display} (${main.name})`;
  $('#gcal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + `&text=${enc(calTitle)}&dates=${utc(START)}/${utc(END)}&details=${enc(calDesc)}&location=${enc(calLoc)}&ctz=${enc(CONFIG.event.timeZone)}`;
  function buildICS() {
    const esc = s => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
    const fold = l => { const o = []; while (l.length > 73) { o.push(l.slice(0, 73)); l = ' ' + l.slice(73); } o.push(l); return o.join('\r\n'); };
    return [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Subomi and Damilola Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT', `UID:${utc(START)}-${CONFIG.couple.hashtag.replace('#', '')}@wedding`, `DTSTAMP:${utc(new Date())}`,
      `DTSTART:${utc(START)}`, `DTEND:${utc(END)}`, fold('SUMMARY:' + esc(calTitle)), fold('LOCATION:' + esc(calLoc)),
      fold('DESCRIPTION:' + esc(calDesc)), 'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
  }
  $('#ics').addEventListener('click', () => {
    const blob = new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = h('a', { href: url, download: `${CONFIG.couple.short.bride}-and-${CONFIG.couple.short.groom}-wedding.ics` });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    toast('Calendar file downloaded');
  });

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $('#toastMsg'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400);
  }

  /* ---------- guest greeting ---------- */
  if (guest) {
    const ig = $('#introGuest'); ig.textContent = `Dear ${guest}`; ig.hidden = false;
    const cg = $('#cardGuest'); cg.textContent = `Dear ${guest},`; cg.hidden = false;
    $('#rName').value = guest; $('#mName').value = guest;
  }

  /* ---------- renderers ---------- */
  function swatchList(target) {
    CONFIG.colours.forEach(c => target.appendChild(
      h('li', null, h('span', { class: 'sw', style: `background:${c.hex}`, role: 'img', 'aria-label': c.name }), c.name)));
  }
  swatchList($('#cardSwatches'));

  CONFIG.order.forEach(o => $('#orderList').appendChild(h('li', null,
    h('p', { class: 'o-time', text: o.time }), h('p', { class: 'o-title', text: o.title }), o.note ? h('p', { class: 'o-note', text: o.note }) : null)));

  CONFIG.venues.forEach(v => {
    const maps = v.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${enc(v.mapQuery)}`;
    const dir = `https://www.google.com/maps/dir/?api=1&destination=${enc(v.mapQuery)}`;
    $('#venueList').appendChild(h('article', { class: 'paper vcard reveal' },
      h('p', { class: 'small-caps', text: v.label }),
      h('h3', { text: v.name }),
      h('p', { class: 'vtime', text: v.time }),
      v.address ? h('address', { text: v.address }) : null,
      h('div', { class: 'btn-row' },
        h('a', { class: 'btn btn-wine', href: maps, target: '_blank', rel: 'noopener', text: 'Open in Google Maps' }),
        h('a', { class: 'btn btn-ghost-dark', href: dir, target: '_blank', rel: 'noopener', text: 'Get directions' }))));
  });

  if (CONFIG.father && CONFIG.father.names && CONFIG.father.names.length) {
    $('#father').hidden = false;
    $('#fodName').textContent = CONFIG.father.names.join(' & ');
    $('#fodRole').textContent = CONFIG.father.role || '';
  }

  CONFIG.toast.forEach((t, i, a) => $('#toastLines').appendChild(
    h('p', { class: 'reveal' + (i === a.length - 1 ? ' hl' : ''), text: t })));

  $('#footImg').src = CONFIG.footer.img; $('#footImg').alt = CONFIG.footer.imgAlt;

  const vend = CONFIG.vendors.concat(CONFIG.developer ? [CONFIG.developer] : []);
  if (vend.length) {
    $('#vendors').hidden = false;
    vend.forEach(v => $('#vlist').appendChild(h('li', null, h('span', { class: 'v-role', text: v[0] }),
      v[2] ? h('a', { class: 'v-name v-link', href: v[2], target: '_blank', rel: 'noopener', text: v[1] }) : h('span', { class: 'v-name', text: v[1] }))));
  }

  /* contact buttons (FAQ + RSVP) */
  const contactBtns = () => h('div', { class: 'btn-row' }, people.map(p => [
    h('a', { class: 'btn btn-wine', href: 'tel:' + p.call, text: 'Call ' + p.name }),
    h('a', { class: 'btn btn-wa', href: 'https://wa.me/' + p.whatsapp, target: '_blank', rel: 'noopener', text: 'WhatsApp ' + p.name })]));
  CONFIG.faq.forEach((f, i) => {
    const body = h('div', { class: 'acc-body' }, f.p.map(t => h('p', { text: t })));
    if (f.swatches) { const ul = h('ul', { class: 'swatches' }); swatchList(ul); body.appendChild(ul); }
    if (f.contact) {
      body.appendChild(h('p', null, 'Contacts: ', h('strong', { text: people.map(p => `${p.name} (${p.display})`).join(' or ') })));
      body.appendChild(contactBtns());
    }
    if (f.link) body.appendChild(h('div', { class: 'btn-row' }, h('a', { class: 'btn btn-wa', href: f.link.url, target: '_blank', rel: 'noopener', text: f.link.text }), f.link.note ? h('span', { class: 'faq-note', text: f.link.note }) : null));
    const btn = h('button', { type: 'button', class: 'acc-btn', id: 'q' + i, 'aria-expanded': 'false', 'aria-controls': 'a' + i },
      h('span', { text: f.q }), h('span', { class: 'acc-ico', 'aria-hidden': 'true' }));
    const panel = h('div', { class: 'acc-panel', id: 'a' + i, role: 'region', 'aria-labelledby': 'q' + i }, h('div', null, body));
    $('#acc').appendChild(h('div', { class: 'acc-item' }, h('h3', { style: 'margin:0;font-weight:inherit' }, btn), panel));
  });
  $('#acc').addEventListener('click', e => {
    const b = e.target.closest('.acc-btn'); if (!b) return;
    const item = b.parentElement.parentElement, wasOpen = item.classList.contains('open');
    $$('.acc-item', $('#acc')).forEach(it => { it.classList.remove('open'); $('.acc-btn', it).setAttribute('aria-expanded', 'false'); });
    if (!wasOpen) { item.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  });

  /* gifts */
  $('#copyAcct').addEventListener('click', async () => {
    const v = CONFIG.gifts.account;
    try { await navigator.clipboard.writeText(v); }
    catch (e) {
      const ta = h('textarea', { 'aria-hidden': 'true', style: 'position:fixed;opacity:0;top:0' }); ta.value = v;
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e2) { /* ignore */ } ta.remove();
    }
    toast('Account number copied');
  });

  /* share */
  $('#shareWa').addEventListener('click', () =>
    window.open('https://wa.me/?text=' + enc(`${CONFIG.share.message} ${CONFIG.site.url}`), '_blank', 'noopener'));

  /* ---------- lightbox (used by the gallery and the memory wall) ---------- */
  const lb = $('#lb'), lbImg = $('#lbImg');
  let LIST = [], lbI = 0, lastFocus = null, introDone = false;
  function lbShow() {
    const g = LIST[lbI]; lbImg.src = g.img; lbImg.alt = g.alt;
    const dl = $('#lbDl'); dl.hidden = !g.dl; if (g.dl) dl.href = g.dl;
    $('#lbCap').textContent = g.cap || g.alt; $('#lbCount').textContent = `${lbI + 1} / ${LIST.length}`;
    [1, -1].forEach(d => { new Image().src = LIST[(lbI + d + LIST.length) % LIST.length].img; });
  }
  function lbOpen(list, i) { LIST = list; lastFocus = document.activeElement; lbI = i; lb.hidden = false; html.classList.add('locked'); lbShow(); $('#lbClose').focus(); }
  function lbClose() { lb.hidden = true; if (introDone && sv.hidden) html.classList.remove('locked'); if (lastFocus) lastFocus.focus(); }
  const lbGo = d => { lbI = (lbI + d + LIST.length) % LIST.length; lbShow(); };
  $('#lbClose').addEventListener('click', lbClose);
  $('#lbPrev').addEventListener('click', () => lbGo(-1));
  $('#lbNext').addEventListener('click', () => lbGo(1));
  lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbClose();
    else if (e.key === 'ArrowLeft') lbGo(-1);
    else if (e.key === 'ArrowRight') lbGo(1);
    else if (e.key === 'Tab') {
      const f = [$('#lbClose'), $('#lbPrev'), $('#lbNext'), ...($('#lbDl').hidden ? [] : [$('#lbDl')])], i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  (function swipe(el, onLeft, onRight) {
    let x0 = null;
    el.addEventListener('pointerdown', e => { x0 = e.clientX; });
    el.addEventListener('pointerup', e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (dx < -50) onLeft(); else if (dx > 50) onRight(); });
    el.addEventListener('pointercancel', () => { x0 = null; });
  })($('.lb-fig'), () => lbGo(1), () => lbGo(-1));

  const GL = CONFIG.gallery.map(g => ({ img: g.img, alt: g.alt }));
  CONFIG.gallery.forEach((g, i) => $('#masonry').appendChild(h('button', { type: 'button', 'aria-label': 'Open photo ' + (i + 1) + ': ' + g.alt, 'data-i': i },
    h('img', { src: g.sm, width: g.w, height: g.h, alt: g.alt, loading: 'lazy', decoding: 'async' }))));
  $('#masonry').addEventListener('click', e => { const b = e.target.closest('button'); if (b) lbOpen(GL, +b.dataset.i); });

  /* ---------- story gallery: cards + full-screen story viewer ---------- */
  const S = CONFIG.story, sv = $('#sv');
  let svI = 0, svT0 = 0, svElapsed = 0, svRaf = 0, svPaused = false, svFocus = null, holdT = 0, held = false;
  S.forEach((s, i) => $('#storyStrip').appendChild(h('button', { type: 'button', class: 's-card', role: 'listitem', 'data-i': i, 'aria-label': `Play our story from: ${s.label}` },
    h('img', { src: s.sm, alt: '', loading: 'lazy', decoding: 'async', width: 560, height: 662 }),
    h('span', { class: 's-ring', 'aria-hidden': 'true', text: i + 1 }),
    h('span', { class: 's-txt' }, h('span', { class: 's-lab', text: s.label }), h('span', { class: 's-tit', text: s.title })))));
  S.forEach(() => $('#svBars').appendChild(h('i', null, h('b'))));
  const bars = $$('#svBars i');
  function svRender() {
    const s = S[svI];
    const img = $('#svImg'); img.src = s.img; img.alt = s.alt;
    if (!reduce) { img.style.animation = 'none'; void img.offsetWidth; img.style.animation = ''; }
    $('#svLabel').textContent = s.label; $('#svTitle').textContent = s.title; $('#svText').textContent = s.text;
    bars.forEach((b, i) => { b.classList.toggle('done', i < svI); $('b', b).style.transform = i < svI ? 'scaleX(1)' : 'scaleX(0)'; });
    svElapsed = 0; svT0 = performance.now();
    if (S[svI + 1]) new Image().src = S[svI + 1].img;
  }
  function svLoop(t) {
    if (sv.hidden) return;
    if (!svPaused && !document.hidden) {
      svElapsed += t - svT0;
      const p = Math.min(1, svElapsed / CONFIG.storyStep);
      $('b', bars[svI]).style.transform = `scaleX(${p})`;
      if (p >= 1) { svGo(1); }
    }
    svT0 = t; svRaf = requestAnimationFrame(svLoop);
  }
  function svGo(d) {
    const n = svI + d;
    if (n >= S.length) { svClose(); return; }
    svI = Math.max(0, n); svRender();
  }
  function svOpen(i) {
    svFocus = document.activeElement; svI = i || 0; sv.hidden = false; html.classList.add('locked');
    svPaused = false; svRender(); cancelAnimationFrame(svRaf); svT0 = performance.now();
    svRaf = requestAnimationFrame(svLoop); $('#svClose').focus();
  }
  function svClose() {
    sv.hidden = true; cancelAnimationFrame(svRaf);
    if (introDone && lb.hidden) html.classList.remove('locked');
    if (svFocus && svFocus.focus) svFocus.focus();
  }
  $('#storyStrip').addEventListener('click', e => { const b = e.target.closest('.s-card'); if (b) svOpen(+b.dataset.i); });
  $('#storyPlay').addEventListener('click', () => svOpen(0));
  $('#tapStory').addEventListener('click', e => { e.preventDefault(); if (introDone) svOpen(0); });
  $('#svClose').addEventListener('click', svClose);
  ['#svPrev', '#svNext'].forEach(sel => {
    const b = $(sel), dir = sel === '#svNext' ? 1 : -1;
    b.addEventListener('pointerdown', () => { held = false; clearTimeout(holdT); holdT = setTimeout(() => { held = true; svPaused = true; }, 260); });
    const up = () => { clearTimeout(holdT); svPaused = false; };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
    b.addEventListener('click', () => { if (held) { held = false; return; } svGo(dir); });
  });
  document.addEventListener('keydown', e => {
    if (sv.hidden) return;
    if (e.key === 'Escape') svClose();
    else if (e.key === 'ArrowRight') svGo(1);
    else if (e.key === 'ArrowLeft') svGo(-1);
    else if (e.key === 'Tab') {
      const f = [$('#svClose'), $('#svPrev'), $('#svNext')], i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });

  /* ---------- countdown ---------- */
  const cdEls = { D: $('#cdD'), H: $('#cdH'), M: $('#cdM'), S: $('#cdS') };
  function setCd(el, v) {
    const t = String(v).padStart(2, '0');
    if (el.textContent !== t) { el.textContent = t; if (!reduce) { el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); } }
  }
  function tick() {
    const diff = START.getTime() - now();
    if (diff <= 0) { $('#cd').hidden = true; $('#married').hidden = false; return false; }
    $('#cd').hidden = false; $('#married').hidden = true;
    const s = Math.floor(diff / 1000);
    setCd(cdEls.D, Math.floor(s / 86400)); setCd(cdEls.H, Math.floor(s % 86400 / 3600));
    setCd(cdEls.M, Math.floor(s % 3600 / 60)); setCd(cdEls.S, s % 60);
    return true;
  }
  if (tick()) { const iv = setInterval(() => { if (!tick()) clearInterval(iv); }, 1000); }

  /* ---------- RSVP ---------- */
  const form = $('#rsvpForm'), sel = $('#rGuests');
  for (let i = 1; i <= CONFIG.rsvp.maxGuests; i++) sel.appendChild(h('option', { value: i, text: i === 1 ? '1 guest' : i + ' guests' }));
  const fieldOf = el => el.closest('.field');
  function setErr(id, inputSel, msg) {
    const p = $('#' + id); p.textContent = msg;
    const inp = $(inputSel, form); if (inp) { inp.setAttribute('aria-invalid', msg ? 'true' : 'false'); fieldOf(inp).classList.toggle('bad', !!msg); }
  }
  // WhatsApp / call buttons under the form (one pair per contact)
  const waBtns = people.map(p => h('a', { class: 'btn btn-wa wa-rsvp', href: '#', target: '_blank', rel: 'noopener', 'data-num': p.whatsapp, text: 'RSVP on WhatsApp: ' + p.name }));
  $('#rsvpContacts').append(...waBtns, ...people.map(p => h('a', { class: 'btn btn-ghost-dark', href: 'tel:' + p.call, text: 'Call ' + p.name })));
  (function asoEbi() {
    const a = CONFIG.asoEbi; if (!a) return;
    $('#asoBox').hidden = false;
    $('#asoTitle').textContent = a.title; $('#asoText').textContent = a.text + ' ' + a.display + '. ' + a.deadline;
    $('#asoBtns').append(h('a', { class: 'btn btn-wine', href: 'tel:' + a.phone, text: 'Call ' + a.display }),
      h('a', { class: 'btn btn-wa', href: 'https://wa.me/' + a.whatsapp + '?text=' + enc('Hello, I would like Aso Ebi / Cap / Gele for ' + names + '’s wedding.'), target: '_blank', rel: 'noopener', text: 'WhatsApp' }));
  })();
  function waLink() {
    const n = clean(form.name.value), a = (form.attending.value || ''), g = form.guests.value;
    let t = `Hello! This is ${n || '[my name]'}. `;
    t += a ? `I would like to RSVP for ${names}'s wedding on ${view.d.dateShort}: ${a}.` + (a === 'Joyfully accept' && CONFIG.rsvp.askGuests ? ` Number of guests: ${g}.` : '')
           : `I would like to RSVP for ${names}'s wedding on ${view.d.dateShort}.`;
    waBtns.forEach(b => { b.href = `https://wa.me/${b.dataset.num}?text=${enc(t)}`; });
  }
  /* RSVP deadline: countdown while open, polite closed message afterwards */
  const DL = CONFIG.rsvp.deadlineISO ? new Date(CONFIG.rsvp.deadlineISO) : null;
  let rsvpClosed = false;
  if (DL) {
    const dlText = new Intl.DateTimeFormat('en-GB', { timeZone: CONFIG.event.timeZone, day: 'numeric', month: 'long', year: 'numeric' }).format(DL);
    const set = (id, v) => { $('#' + id).textContent = String(v).padStart(2, '0'); };
    const closeRsvp = () => {
      rsvpClosed = true; $('#rsvpTimer').hidden = true; form.hidden = true;
      if (!$('#rsvpDone').hidden) return;                                      // a guest who just submitted keeps their pass on screen
      $('#rsvpClosed').hidden = false; $('#rsvpSub').hidden = true;
      $('#closedP').textContent = `The RSVP deadline of ${dlText} has passed. If you still plan to come, please contact ${people.map(p => p.name).join(' or ')} using the buttons below.`;
    };
    const tickD = () => {
      const diff = DL.getTime() - now();
      if (diff <= 0) { closeRsvp(); return false; }
      const s = Math.floor(diff / 1000);
      $('#rsvpTimerLabel').textContent = `RSVP closes ${dlText}`;
      set('rtD', Math.floor(s / 86400)); set('rtH', Math.floor(s % 86400 / 3600)); set('rtM', Math.floor(s % 3600 / 60)); set('rtS', s % 60);
      return true;
    };
    if (tickD()) { const iv2 = setInterval(() => { if (!tickD()) clearInterval(iv2); }, 1000); }
  } else { $('#rsvpTimer').hidden = true; }
  const syncGuests = () => { $('#guestsField').hidden = !CONFIG.rsvp.askGuests || form.attending.value !== 'Joyfully accept'; };
  form.addEventListener('input', waLink);
  form.addEventListener('change', () => { syncGuests(); waLink(); });
  syncGuests(); waLink();
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (rsvpClosed) return;
    const btn = $('#rSubmit'); if (btn.disabled) return;                       // double-submit protection
    const name = clean(form.name.value), phone = clean(form.phone.value), att = form.attending.value;
    let first = null;
    const bad = (id, sel2, msg) => { setErr(id, sel2, msg); if (msg && !first) first = $(sel2, form); };
    bad('eName', '#rName', name.length < 2 ? 'Please enter your full name.' : '');
    bad('ePhone', '#rPhone', phone.replace(/\D/g, '').length < 7 ? 'Please enter a phone number we can reach.' : '');
    $('#eAtt').textContent = att ? '' : 'Please choose one option.';
    if (!att && !first) first = $('input[name=attending]', form);
    if (first) { first.focus(); return; }
    const going = att === 'Joyfully accept';
    const nGuests = going ? (CONFIG.rsvp.askGuests ? +form.guests.value : 1) : 0;
    if (form.website.value) { showDone(name, att, going ? { code: newCode(), name, guests: nGuests } : null); return; }   // honeypot: bots see a fake success, nothing is sent
    if (!CONFIG.rsvp.endpoint) {
      $('#rNote').textContent = 'Online RSVP is not switched on yet. Please use the WhatsApp or Call buttons below.';
      return;
    }
    btn.disabled = true; btn.textContent = 'Sending…'; $('#rNote').textContent = '';
    const payload = { name, phone, attending: att, guests: nGuests, message: clean(form.message.value), website: '', sentAt: new Date().toISOString(), code: going ? newCode() : '' };
    try {
      await fetch(CONFIG.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
      const pass = going ? { code: payload.code, name, guests: nGuests } : null;
      if (pass) store.set('oo-pass', JSON.stringify(pass));
      showDone(name, att, pass);
    } catch (err) {
      btn.disabled = false; btn.textContent = 'Send my RSVP';
      const note = $('#rNote'); note.textContent = 'We could not send that. Please check your connection and press the button again, or ';
      note.appendChild(h('a', { href: `https://wa.me/${main.whatsapp}?text=${enc(`Hello! This is ${name}. I would like to RSVP for ${names}'s wedding: ${att}.`)}`, target: '_blank', rel: 'noopener', text: `RSVP to ${main.name} on WhatsApp` }));
      note.append('.');
    }
  });
  function showDone(name, att, pass, again) {
    form.hidden = true; $('#passAgain').hidden = true; $('#rsvpClosed').hidden = true; $('#rsvpTimer').hidden = true;
    const d = $('#rsvpDone'); d.hidden = false;
    const first = (name || '').split(' ')[0];
    $('#doneH').textContent = again ? 'Welcome back' : att === 'Joyfully accept' ? 'Thank you!' : 'Thank you for letting us know';
    $('#doneP').textContent = again ? '' : att === 'Joyfully accept'
      ? `We can’t wait to celebrate with you, ${first}.`
      : `We will miss you, ${first}, and keep you in our hearts on the day.`;
    renderPass(pass);
    d.focus();
  }

  /* ---------- entry pass (unique QR code per accepted RSVP) ---------- */
  // 8 random characters from a 32-letter alphabet without look-alikes (no 0, O, 1 or I): about 1 trillion combinations
  function newCode() {
    const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const r = new Uint8Array(8);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(r); else for (let i = 0; i < 8; i++) r[i] = Math.floor(Math.random() * 256);
    return 'OO-' + Array.from(r, b => A[b & 31]).join('');
  }
  function passQR(code) { try { return window.QR ? QR.encode(code) : null; } catch (e) { return null; } }
  const admitsText = n => (n === 1 ? 'admits 1 guest' : 'admits ' + n + ' guests');
  function renderPass(pass) {
    const box = $('#pass');
    if (!pass) { box.hidden = true; return; }
    const qr = passQR(pass.code);
    $('#passQr').innerHTML = qr ? QR.toSVG(qr, { label: 'Your entry QR code' }) : '';
    $('#passQr').hidden = !qr;
    $('#passCode').textContent = pass.code;
    $('#passMeta').textContent = `${pass.name} \u00b7 ${admitsText(pass.guests)}`;
    $('#passHint').textContent = CONFIG.rsvp.passNote;
    $('#passSave').hidden = !qr;
    $('#passSave').onclick = () => savePassImage(pass);
    box.hidden = false;
  }
  async function savePassImage(pass) {
    const qr = passQR(pass.code); if (!qr) return;
    try { await Promise.all(['72px "Pinyon Script"', '500 30px "Playfair Display"', '400 22px "Jost"', 'italic 400 26px "Lora"'].map(f => document.fonts.load(f))); } catch (e) { /* fall back to system fonts */ }
    const W = 760, H = 1150, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'), serif = '"Lora", Georgia, serif', disp = '"Playfair Display", Georgia, serif', sans = '"Jost", Arial, sans-serif';
    g.fillStyle = '#fdf8f5'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#630b3f'; g.fillRect(0, 0, W, 16); g.fillRect(0, H - 16, W, 16);
    g.strokeStyle = '#941047'; g.lineWidth = 3; g.strokeRect(28, 40, W - 56, H - 80);
    g.strokeStyle = '#deadad'; g.lineWidth = 1; g.strokeRect(40, 52, W - 80, H - 104);
    g.textAlign = 'center';
    g.fillStyle = '#941047'; g.font = `500 22px ${sans}`;
    if ('letterSpacing' in g) g.letterSpacing = '6px';
    g.fillText('ENTRY PASS', W / 2, 112);
    if ('letterSpacing' in g) g.letterSpacing = '0px';
    g.fillStyle = '#630b3f'; g.font = '90px "Pinyon Script", "Snell Roundhand", cursive';
    let nfs = 90; while (g.measureText(names).width > W - 140 && nfs > 40) { nfs -= 4; g.font = `${nfs}px "Pinyon Script", "Snell Roundhand", cursive`; }
    g.fillText(names, W / 2, 218);
    g.fillStyle = '#3b1428'; g.font = `500 30px ${disp}`;
    g.fillText(view.d.dateLong, W / 2, 284);
    g.fillStyle = '#7a5566'; g.font = `italic 400 25px ${serif}`;
    g.fillText(`${view.d.time} \u00b7 ${view.d.city}`, W / 2, 326);
    const q = 4, n = qr.size + q * 2, px = Math.floor(440 / n), box = n * px, bx = (W - box) / 2, by = 372;
    g.fillStyle = '#fff'; g.fillRect(bx - 14, by - 14, box + 28, box + 28);
    g.strokeStyle = '#deadad'; g.lineWidth = 2; g.strokeRect(bx - 14, by - 14, box + 28, box + 28);
    g.fillStyle = '#000';
    for (let y = 0; y < qr.size; y++) for (let x = 0; x < qr.size; x++) if (qr.get(x, y)) g.fillRect(bx + (x + q) * px, by + (y + q) * px, px, px);
    const ny = by + box + 92;
    let fs = 44; g.fillStyle = '#3b1428';
    do { g.font = `500 ${fs}px ${disp}`; fs -= 2; } while (g.measureText(pass.name).width > W - 140 && fs > 20);
    g.fillText(pass.name, W / 2, ny);
    g.fillStyle = '#7a5566'; g.font = `italic 400 28px ${serif}`;
    g.fillText(pass.guests === 1 ? 'Admits 1 guest' : `Admits ${pass.guests} guests`, W / 2, ny + 48);
    g.fillStyle = '#630b3f'; g.font = '600 34px ui-monospace, Menlo, Consolas, monospace';
    g.fillText(pass.code, W / 2, ny + 116);
    g.fillStyle = '#7a5566'; g.font = `italic 400 22px ${serif}`;
    g.fillText('Please show this at the entrance', W / 2, H - 112);
    g.fillStyle = '#941047'; g.font = `500 18px ${sans}`;
    g.fillText(CONFIG.couple.hashtag, W / 2, H - 80);
    const file = 'subomi-damilola-entry-pass.png';
    const finish = blob => {
      const url = URL.createObjectURL(blob), a = h('a', { href: url, download: file });
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    };
    if (c.toBlob) c.toBlob(b => b ? finish(b) : window.open(c.toDataURL('image/png'), '_blank'), 'image/png');
    else window.open(c.toDataURL('image/png'), '_blank');
  }
  // a guest who RSVP'd earlier on this phone can bring their pass back up
  (function () {
    let saved = null; try { saved = JSON.parse(store.get('oo-pass') || 'null'); } catch (e) { /* ignore */ }
    if (!saved || !CODE_RE.test(saved.code || '')) return;
    const b = $('#passAgain'); b.hidden = false;
    b.addEventListener('click', () => showDone(saved.name || '', 'Joyfully accept', saved, true));
  })();

  /* ---------- memory wall: guests upload pictures ---------- */
  const MEM = CONFIG.memories, mFile = $('#mFile'), mForm = $('#memForm');
  $('#mMax').textContent = MEM.maxFiles + ' at a time';
  let picked = [];
  function shrink(file) {                                           // returns a Promise of { b64, url }
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onload = () => {
        const k = Math.min(1, MEM.maxEdge / Math.max(im.naturalWidth, im.naturalHeight));
        const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        const data = c.toDataURL('image/jpeg', 0.82); URL.revokeObjectURL(url);
        res({ b64: data.split(',')[1], url: data });
      };
      im.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
      im.src = url;
    });
  }
  mFile.addEventListener('change', async () => {
    $('#eMem').textContent = ''; picked = [];
    const files = Array.from(mFile.files || []);
    const imgs = files.filter(f => /^image\//.test(f.type));
    if (files.length && !imgs.length) $('#eMem').textContent = 'Please choose picture files (JPG, PNG or similar).';
    if (imgs.length > MEM.maxFiles) $('#eMem').textContent = `Only the first ${MEM.maxFiles} pictures will be sent this time.`;
    const prev = $('#mPrev'); prev.innerHTML = ''; prev.hidden = !imgs.length;
    for (const f of imgs.slice(0, MEM.maxFiles)) {
      const st = h('span', { class: 'm-st', text: 'Ready' }), box = h('div', null, st);
      prev.appendChild(box);
      try { const r = await shrink(f); box.prepend(h('img', { src: r.url, alt: 'Preview of ' + clean(f.name) })); picked.push({ b64: r.b64, st }); }
      catch (e) { st.textContent = 'Skipped'; }
    }
  });
  mForm.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = $('#mSubmit'), note = $('#mNote'); if (btn.disabled) return;
    if ($('#mHp').value) { note.textContent = 'Thank you! Your pictures will appear once the couple has approved them.'; return; }   // honeypot
    if (!picked.length) { $('#eMem').textContent = 'Please choose at least one picture first.'; mFile.focus(); return; }
    if (!CONFIG.rsvp.endpoint) { note.textContent = 'Picture sharing is not switched on yet.'; return; }
    const last = +store.get('oo-mem-t') || 0;
    if (Date.now() - last < 8000) { note.textContent = 'One moment, then please try again.'; return; }
    btn.disabled = true; btn.textContent = 'Sending…'; note.textContent = ''; store.set('oo-mem-t', String(Date.now()));
    const who = clean($('#mName').value).slice(0, 60), cap = clean($('#mCap').value).slice(0, 140);
    let okCount = 0;
    for (const p of picked) {
      p.st.textContent = 'Sending…';
      try {
        await fetch(CONFIG.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ type: 'memory', name: who, caption: cap, mime: 'image/jpeg', image: p.b64, website: '' }) });
        p.st.textContent = 'Sent'; okCount++;
      } catch (err) { p.st.textContent = 'Failed'; }
    }
    btn.disabled = false; btn.textContent = 'Share my memories';
    if (okCount === picked.length) {
      note.textContent = 'Thank you! Your pictures will appear on the wall once the couple has approved them.';
      picked = []; mFile.value = ''; toast('Pictures sent');
    } else note.textContent = 'Some pictures could not be sent. Please check your connection and try again.';
  });
  // approved pictures from other guests
  const driveDl = id => `https://drive.google.com/uc?export=download&id=${enc(id)}`;
  const driveImg = (id, w) => `https://drive.google.com/thumbnail?id=${enc(id)}&sz=w${w}`;
  async function loadWall() {
    if (!MEM.showWall || !CONFIG.rsvp.endpoint) return;
    try {
      const r = await fetch(CONFIG.rsvp.endpoint + '?action=memories');
      const j = await r.json(); if (!j || !j.ok || !j.items || !j.items.length) return;
      const items = j.items.filter(i => /^[A-Za-z0-9_-]{10,}$/.test(i.id || '')).map(i => ({ id: i.id, alt: `Memory shared by ${clean(i.name) || 'a guest'}`, cap: [clean(i.caption), clean(i.name) ? '— ' + clean(i.name) : ''].filter(Boolean).join(' ') }));
      if (!items.length) return;
      const list = items.map(i => ({ img: driveImg(i.id, 1600), alt: i.alt, cap: i.cap || i.alt, dl: driveDl(i.id) }));
      const grid = $('#memGrid'); grid.innerHTML = '';
      items.forEach((i, k) => grid.appendChild(h('div', { class: 'mem-tile' },
        h('button', { type: 'button', 'aria-label': 'Open memory ' + (k + 1), 'data-i': k },
          h('img', { src: driveImg(i.id, 600), alt: i.alt, loading: 'lazy', decoding: 'async' })),
        h('a', { class: 'dl', href: driveDl(i.id), target: '_blank', rel: 'noopener', 'aria-label': 'Download this picture', title: 'Download', text: '↓' }))));
      grid.onclick = e => { const b = e.target.closest('button'); if (b) lbOpen(list, +b.dataset.i); };
      $('#memWall').hidden = false;
    } catch (e) { /* the wall simply stays hidden */ }
  }
  loadWall();

  /* ---------- reveal on scroll ---------- */
  (function reveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduce) { items.forEach(i => i.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(i => io.observe(i));
  })();

  /* ---------- music ---------- */
  const audio = new Audio(); audio.loop = true; audio.preload = 'none';
  let muted = store.get('oo-muted') === '1', fadeT = null, audioReady = false;
  const sound = $('#sound');
  function paintSound() {
    sound.setAttribute('aria-pressed', muted ? 'true' : 'false');
    sound.setAttribute('aria-label', muted ? 'Unmute music' : 'Mute music');
  }
  function fadeTo(v, ms) {
    clearInterval(fadeT);
    const from = audio.volume, steps = 20; let i = 0;
    fadeT = setInterval(() => {
      i++; audio.volume = Math.max(0, Math.min(1, from + (v - from) * i / steps));
      if (i >= steps) { clearInterval(fadeT); if (v === 0) audio.pause(); }
    }, ms / steps);
  }
  function startMusic() {
    if (muted) return;
    try {
      if (!audioReady) { audio.src = CONFIG.music.src; audioReady = true; }
      audio.volume = 0;
      const p = audio.play();
      if (p && p.then) p.then(() => fadeTo(CONFIG.music.volume, 2200)).catch(() => { /* blocked: stays silent */ });
    } catch (e) { /* ignore */ }
  }
  sound.addEventListener('click', () => {
    muted = !muted; store.set('oo-muted', muted ? '1' : '0'); paintSound();
    if (muted) { if (audioReady) fadeTo(0, 300); } else startMusic();
  });
  paintSound();

  /* ---------- envelope intro ---------- */
  const intro = $('#intro'), page = $('#page');
  let finished = false;
  function finishIntro() {
    if (finished) return; finished = true; introDone = true;
    intro.classList.add('done');
    $$('.fly').forEach(e => e.remove());
    page.removeAttribute('inert'); page.removeAttribute('aria-hidden');
    if (lb.hidden && sv.hidden) html.classList.remove('locked');
    if (!params.has('nointro')) { try { $('.hero-names').focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  function anim(el, kf, o) {
    try { return el.animate(kf, Object.assign({ fill: 'forwards' }, o)); } catch (e) { return null; }
  }
  const fin = a => (a && a.finished ? a.finished.catch(() => {}) : Promise.resolve());

  let opened = false;
  async function openEnvelope(quick) {
    if (opened) return; opened = true;
    intro.classList.add('opening');
    try { $('#seal').blur(); } catch (e) { /* ignore */ }
    $('#tapHint').style.opacity = 0;
    startMusic();
    setTimeout(finishIntro, 7000);                                   // safety net
    if (quick || reduce) {
      const a = anim(intro, [{ opacity: 1 }, { opacity: 0 }], { duration: reduce ? 200 : 400 });
      await fin(a); finishIntro(); return;
    }
    const env = $('#env'), seal = $('#seal'), flap = $('#envFlap'), card = $('#envCard'), wrap = $('.env-wrap');
    const halves = $$('.seal-half', seal);
    try {
      /* 1. seal presses in, then cracks */
      anim(seal, [{ transform: 'scale(1)' }, { transform: 'scale(.9)' }], { duration: 180, easing: 'ease-out' });
      await wait(180);
      anim(halves[0], [{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(-26%,14%) rotate(-16deg)', opacity: 0 }], { duration: 650, easing: 'ease-in' });
      anim(halves[1], [{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(26%,14%) rotate(16deg)', opacity: 0 }], { duration: 650, easing: 'ease-in' });
      anim($('.roses-env'), [{ opacity: 1 }, { opacity: 0 }], { duration: 500 });
      for (let i = 0; i < 16; i++) {
        const sp = h('span', { class: 'spark', style: 'left:50%;top:62%' });
        env.appendChild(sp);
        const ang = (i / 16) * Math.PI * 2 + Math.random() * .4, dist = 50 + Math.random() * 70;
        const a = anim(sp, [{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(ang) * dist}px,${Math.sin(ang) * dist}px) scale(.2)`, opacity: 0 }], { duration: 700 + Math.random() * 300, easing: 'ease-out' });
        fin(a).then(() => sp.remove());
      }
      await wait(260);
      /* 2. flap opens in 3D */
      anim(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-180deg)' }], { duration: 850, easing: 'cubic-bezier(.5,0,.2,1)' });
      setTimeout(() => { flap.style.zIndex = 1; }, 420);
      await wait(520);
      /* 3. the photo card slides up out of the envelope */
      const envH = env.offsetHeight, cardH = card.offsetHeight;
      const s0 = Math.min(1, envH * 0.62 / cardH);
      const rise = anim(card, [{ opacity: 1, transform: `translateY(0) scale(${s0})` }, { opacity: 1, transform: `translateY(${-0.58 * envH}px) scale(1)` }], { duration: 950, easing: 'cubic-bezier(.3,.7,.2,1)' });
      await fin(rise); await wait(60);
      /* 4. card flies to fill the screen, envelope drops away */
      const r = card.getBoundingClientRect();
      const clone = card.cloneNode(true); clone.removeAttribute('id'); clone.className = 'fly';
      Object.assign(clone.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', margin: 0, opacity: 1, transform: 'none', transformOrigin: '50% 50%' });
      intro.appendChild(clone);
      if (rise) rise.cancel(); card.style.opacity = 0;
      const sc = Math.min(innerWidth * 0.94 / r.width, innerHeight * 0.8 / r.height);
      const dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight / 2 - (r.top + r.height / 2);
      const fly = anim(clone, [{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${dx}px,${dy}px) scale(${sc})` }], { duration: 950, easing: 'cubic-bezier(.6,0,.2,1)' });
      anim(wrap, [{ transform: 'translateY(0)', opacity: 1 }, { transform: `translateY(${innerHeight * 0.9}px)`, opacity: 0 }], { duration: 850, delay: 120, easing: 'ease-in' });
      await fin(fly);
      /* 5. cross-fade into the page */
      page.removeAttribute('inert');
      anim(clone, [{ opacity: 1 }, { opacity: 0 }], { duration: 650, easing: 'ease' });
      const fade = anim(intro, [{ opacity: 1 }, { opacity: 0 }], { duration: 650, easing: 'ease' });
      await fin(fade);
    } catch (err) { /* any animation failure: just open the page */ }
    finishIntro();
  }

  function initIntro() {
    paintSound();
    if (params.has('nointro')) { intro.classList.add('done'); finishIntro(); return; }
    html.classList.add('locked');
    page.setAttribute('inert', ''); page.setAttribute('aria-hidden', 'true');
    $('#seal').addEventListener('click', () => openEnvelope(false));
    $('#skip').addEventListener('click', () => openEnvelope(true));
  }
  initIntro();
})();
