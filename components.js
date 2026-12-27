/* Reusable building blocks, and the first render of every section. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/* Lucide icons (ISC licence), inlined so nothing extra has to load */
const ICONS = {
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  heart: '<path d="M19 14c1.500-1.500 3-3.200 3-5.500A5.500 5.500 0 0 0 16.500 3c-1.800 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7z"/>',
  pin: '<path d="M20 10c0 5-5.500 10.200-7.400 11.800a1 1 0 0 1-1.200 0C9.500 20.200 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  calendar: '<path d="M8 2v4M16 2v4M3 10h18"/><rect width="18" height="18" x="3" y="4" rx="2"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.100-3.100a2 2 0 0 0-2.800 0L6 21"/>',
  flame: '<path d="M8.500 14.500A2.500 2.500 0 0 0 11 12c0-1.400-.5-2-1-3-1.100-2.100-.2-4 2-6 .5 2.500 2 4.900 4 6.500s3 3.500 3 5.500a7 7 0 1 1-14 0c0-1.200.4-2.300 1-3a2.500 2.500 0 0 0 2.500 2.500z"/>',
  sound: '<path d="M11 5 6 9H3v6h3l5 4zM15.500 8.500a5 5 0 0 1 0 7M18.500 5.500a9 9 0 0 1 0 13"/>',
  mute: '<path d="M11 5 6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>',
  turn: '<path d="M3 12a9 9 0 0 1 15-6.700L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.700L3 16M3 21v-5h5"/>'
};
const icon = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

/* A looping line drawing in the manner of a kolam, drawn as one stroke */
const kolam = (petals = 8, cls = '') => {
  const loop = (a, b, n) => { let d = ''; for (let i = 0; i <= 480; i++) { const t = i / 480 * Math.PI * 2, r = a + b * Math.cos(n * t), s = t + .32 * Math.sin(n * t); d += `${i ? 'L' : 'M'}${(200 + r * Math.cos(s)).toFixed(1)} ${(200 + r * Math.sin(s)).toFixed(1)}`; } return `<path pathLength="1" d="${d}Z"/>`; };
  let dots = ''; for (let i = 0; i < petals * 2; i++) { const t = (i + .5) / petals * Math.PI, r = i % 2 ? 176 : 184; dots += `<circle cx="${(200 + r * Math.cos(t)).toFixed(1)}" cy="${(200 + r * Math.sin(t)).toFixed(1)}" r="2.200"/>`; }
  return `<svg class="kolam ${cls}" viewBox="0 0 400 400" aria-hidden="true">${loop(136, 34, petals)}${loop(136, -34, petals)}${loop(84, 24, petals)}${loop(84, -24, petals)}<g>${dots}</g></svg>`;
};
/* Splits a line into letters (or words) that can be animated; screen readers get the whole line */
const split = (text, by = '') => text.split(by).map(c => c === ' ' ? ' ' : `<span class="ch">${esc(c)}</span>`).join(by === ' ' ? ' ' : '');
const heading = (text, tag = 'h2') => `<${tag} class="title" aria-label="${esc(text)}"><span aria-hidden="true">${split(text, ' ')}</span></${tag}>`;
const names = tag => `<${tag} class="couple" aria-label="${esc(WEDDING.groom)} and ${esc(WEDDING.bride)}"><span aria-hidden="true"><span class="nm">${split(WEDDING.groom)}</span> <span class="amp"><span class="ch">&amp;</span></span> <span class="nm it">${split(WEDDING.bride)}</span></span></${tag}>`;
const backdrop = (wide, tall) => `<div class="bg"><picture>${tall ? `<source media="(max-width:700px)" srcset="${tall}">` : ''}<img src="${wide}" alt="" loading="lazy"></picture></div>`;
const divider = '<svg class="rule" viewBox="0 0 240 20" aria-hidden="true"><path d="M0 10h92M148 10h92"/><path d="M120 1c5 5 5 13 0 18-5-5-5-13 0-18zM102 10c5-5 10-5 14 0-4 5-9 5-14 0zM138 10c-5-5-10-5-14 0 4 5 9 5 14 0z"/></svg>';

const LINKS = [['home', 'Home', 'home'], ['story', 'Story', 'heart'], ['venue', 'Venue', 'pin'], ['events', 'Events', 'calendar'], ['gallery', 'Gallery', 'image'], ['wishes', 'Wishes', 'flame']];
const mapsURL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(WEDDING.venue.mapsQuery);
const stamp = d => new Date(d).toISOString().replace(/[-:]|\.\d+/g, '');
const calendarURL = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(`Wedding of ${WEDDING.groom} & ${WEDDING.bride}`) + `&dates=${stamp(WEDDING.start)}/${stamp(WEDDING.end)}&location=` + encodeURIComponent(`${WEDDING.venue.name}, ${WEDDING.venue.address}`);

/* ---------- render ---------- */
{
  const w = WEDDING, f = w.families, s = w.story, v = w.venue, e = w.events, g = w.gallery, p = w.wishes, z = w.finale;

  $('#nav').innerHTML = `<a class="mono" href="#home" aria-label="Back to the beginning">${esc(w.groom[0])}<i>&amp;</i>${esc(w.bride[0])}</a>
    <nav aria-label="Sections">${LINKS.map(([id, t, i]) => `<a href="#${id}">${icon(i)}<span>${t}</span></a>`).join('')}</nav>
    <button id="sound" type="button" aria-pressed="false" aria-label="Play music">${icon('mute')}</button>`;

  $('#names').innerHTML = names('h1');
  $('.halo').innerHTML = kolam(12);
  $('#gate').innerHTML = `<p class="tamil" lang="ta">${esc(w.tamil)}</p><div class="low"><p class="msg">${esc(w.message)}</p><p>${esc(w.dateLong)}, ${esc(w.city)}</p><button id="enter" class="btn gold" type="button">${esc(w.enter)}</button></div>`;
  $('#date').innerHTML = `<div><p class="msg">${esc(w.invite)}</p><p class="big">${esc(w.dateLong)}</p><p>${esc(w.city)}</p></div>`;
  $('#threshold').textContent = w.threshold;

  $('#story').innerHTML = `${backdrop('images/hall-wide.webp', 'images/hall.webp')}
    <div class="wrap families">${heading(f.title)}<p class="lead" data-r>${esc(f.intro)}</p>
      <div class="scrolls">${f.people.map((x, i) => `<article class="scroll-card open"><div class="cords"></div>
        <button class="rod" type="button" aria-expanded="true" aria-controls="cloth${i}" aria-label="Roll or unroll ${esc(x.name)}’s scroll"></button>
        <div class="cloth" id="cloth${i}"><div><div class="face"><div class="arch"><img src="${x.photo}" alt="" loading="lazy" style="object-position:${x.focus}"></div>
          <div><p class="role">${esc(x.role)}</p><h3>${esc(x.name)}</h3><p class="par">${esc(x.parents)}</p><p>${esc(x.about)}</p></div></div></div></div><div class="rod low" aria-hidden="true"></div></article>`).join('')}</div></div>
    <div class="wrap moments"><div class="window"><img src="${s.photo}" alt="The couple’s joined hands during the ceremony" loading="lazy"></div>
      <div>${heading(s.title)}<ol>${s.moments.map(m => `<li data-r><time>${esc(m.when)}</time><h3>${esc(m.title)}</h3><p>${esc(m.text)}</p></li>`).join('')}</ol></div></div>`;

  $('#venue').innerHTML = `${backdrop('images/venue.webp')}
    <div class="wrap">${heading(v.title)}<div class="place"><div class="when"><p class="big" data-r>${esc(w.dateLong)}</p>
        <div class="count" id="count" role="timer" data-r>${['Days', 'Hours', 'Minutes', 'Seconds'].map(u => `<div><b>0</b><span>${u}</span></div>`).join('')}</div></div>
      <div class="card" data-r><h3>${esc(v.name)}</h3><p>${esc(v.address)}</p><dl>${v.rows.map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl>
        <a class="btn gold" href="${esc(mapsURL)}" target="_blank" rel="noopener">${icon('pin')}Open in Google Maps</a>
        <div class="two"><a class="btn" href="${esc(calendarURL)}" target="_blank" rel="noopener">${icon('calendar')}Add to calendar</a><button class="btn" id="copy" type="button">${icon('copy')}Copy address</button></div></div></div></div>`;

  $('#events').innerHTML = `${backdrop('images/events-bg.webp')}
    <div class="wrap wide">${heading(e.title)}<p class="lead" data-r>${esc(e.intro)}</p>
      <div class="cards" id="cards" tabindex="0" role="group" aria-label="Ceremonies">${e.list.map(x => `<article class="flip"><div class="turn">
        <div class="side front"><div class="pic"><img src="${x.photo}" alt="" loading="lazy" style="object-position:${x.focus}"></div><div class="txt"><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p><p class="time">${esc(x.day)}<br>${esc(x.time)}</p><button type="button">${icon('turn')}Place and dress</button></div></div>
        <div class="side back" inert><h3>${esc(x.name)}</h3><dl><div><dt>Where</dt><dd>${esc(x.place)}</dd></div><div><dt>What to wear</dt><dd>${esc(x.wear)}</dd></div></dl><div class="sw" aria-hidden="true">${x.swatches.map(c => `<i style="background:${c}"></i>`).join('')}</div><button type="button">${icon('turn')}Back to the time</button></div></div></article>`).join('')}</div>
      <div class="dots" data-for="cards" aria-hidden="true">${e.list.map(() => '<i></i>').join('')}</div></div>`;

  $('#gallery').innerHTML = `<div class="wrap wide">${heading(g.title)}<p class="lead" data-r>${esc(g.intro)}</p>
      <div class="mosaic" id="mosaic">${g.photos.map((x, i) => `<button type="button" data-i="${i}" aria-label="Open photo: ${esc(x.caption)}"><img src="${x.src}" alt="${esc(x.alt)}" loading="lazy"><span>${esc(x.caption)}</span></button>`).join('')}</div>
      <div class="dots" data-for="mosaic" aria-hidden="true">${g.photos.map(() => '<i></i>').join('')}</div></div>`;
  $('#lightbox').innerHTML = `<button class="round close" type="button" aria-label="Close">${icon('x')}</button><div class="film">${g.photos.map(x => `<figure><img src="${x.src}" alt="${esc(x.alt)}" loading="lazy"><figcaption>${esc(x.caption)}</figcaption></figure>`).join('')}</div>
    <button class="round prev" type="button" aria-label="Previous photo">${icon('left')}</button><button class="round next" type="button" aria-label="Next photo">${icon('right')}</button>`;

  /* Brass lamp: every tier is the same drawing, mirrored around x = 200 */
  const wx = [92, 146, 200, 254, 308], wy = [150, 164, 170, 164, 150];
  $('#wishes').innerHTML = `${backdrop('images/lamps.webp')}
    <div class="wrap altar"><div>${heading(p.title)}<p class="lead" data-r>${esc(p.intro)}</p><p class="blessing" id="blessing" aria-live="polite"></p>
        <form id="wish" data-r><label for="wishText">Your wish</label><input id="wishText" maxlength="60" autocomplete="off" placeholder="${esc(p.placeholder)}"><button class="btn gold">${esc(p.button)}</button><p class="note">${esc(p.note)}</p></form></div>
      <div class="lamp" id="lamp">${kolam(8, 'floor')}<svg class="brass" viewBox="0 0 400 620" aria-hidden="true"><defs>
        <linearGradient id="br" x1="0" x2="1"><stop offset="0" stop-color="#4a2a0c"/><stop offset=".22" stop-color="#c58a34"/><stop offset=".38" stop-color="#ffe9ac"/><stop offset=".55" stop-color="#c98d35"/><stop offset=".85" stop-color="#6b3f12"/><stop offset="1" stop-color="#2f1806"/></linearGradient></defs>
        <g fill="url(#br)"><path d="M200 34c12 16 18 26 12 40 14 4 14 16 4 22 12 10 8 26-4 34l-2 40h-20l-2-40c-12-8-16-24-4-34-10-6-10-18 4-22-6-14 0-24 12-40z"/>
        <path d="M70 158c30 22 80 30 130 30s100-8 130-30c0 40-52 66-108 70h-44C122 224 70 198 70 158z"/><path d="M184 226h32l8 16-10 12c10 8 10 20 0 28l6 60c14 8 14 24 0 32l4 60c14 8 14 24 2 34l8 40h-68l8-40c-12-10-12-26 2-34l4-60c-14-8-14-24 0-32l6-60c-10-8-10-20 0-28l-10-12z"/>
        <path d="M160 508h80c8 20 60 34 84 60 4 10 0 18-8 22H84c-8-4-12-12-8-22 24-26 76-40 84-60z"/></g>
        <g fill="none" stroke="#3a1f08" stroke-opacity=".55" stroke-width="2"><path d="M74 170c36 24 84 28 126 28s90-4 126-28M182 254h36M180 282h40M176 342h48M176 374h48M172 434h56M172 468h56M92 562h216M78 576h244"/></g></svg>
        ${p.blessings.map((b, i) => `<button class="wick" type="button" aria-pressed="false" aria-label="Light the flame of ${esc(b)}" style="left:${wx[i] / 4}%;top:${wy[i] / 6.2}%"><i></i></button>`).join('')}</div></div>`;

  $('#finale').innerHTML = `${backdrop('images/finale.webp')}<div class="wrap end">${kolam(12)}<p class="msg" data-r>${esc(z.lead)}</p>${names('h2')}<p class="big" data-r>${esc(w.dateLong)}</p>${divider}
      <p class="lead" data-r>${esc(z.text)}</p><p class="sign" data-r>${esc(z.sign)}</p><a class="btn" href="#home">${esc(z.replay)}</a></div>`;
}
