/* Everything the guest can touch. Works with or without the animation library. */
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2600); };

/* Countdown */
{
  const out = $$('#count b'), end = +new Date(WEDDING.start);
  const tick = () => { const s = Math.max(0, Math.floor((end - Date.now()) / 1000)); [s / 86400, s / 3600 % 24, s / 60 % 60, s % 60].forEach((n, i) => { const v = String(Math.floor(n)).padStart(2, '0'); if (out[i].textContent !== v) out[i].textContent = v; }); };
  tick(); setInterval(tick, 1000);
}

/* Copy address */
$('#copy').onclick = async () => { const a = `${WEDDING.venue.name}, ${WEDDING.venue.address}`; try { await navigator.clipboard.writeText(a); toast('Address copied'); } catch { toast(a); } };

/* Family scrolls */
$$('.scroll-card').forEach(c => { const b = $('button.rod', c); b.onclick = () => { b.setAttribute('aria-expanded', c.classList.toggle('open')); $('.cloth', c).inert = !c.classList.contains('open'); }; });

/* Ceremony cards */
$$('.flip').forEach(c => c.addEventListener('click', () => { const on = c.classList.toggle('on'), [f, b] = $$('.side', c); f.inert = on; b.inert = !on; const k = document.activeElement; if (k === document.body || c.contains(k)) $('button', on ? b : f).focus({ preventScroll: true }); }));

/* Page dots under the mobile carousels */
$$('.dots').forEach(d => { const row = $('#' + d.dataset.for), dots = [...d.children];
  const mark = () => { const mid = row.scrollLeft + row.clientWidth / 2; let best = 0, gap = 1e9; [...row.children].forEach((k, i) => { const g = Math.abs(k.offsetLeft - row.offsetLeft + k.offsetWidth / 2 - mid); if (g < gap) { gap = g; best = i; } }); dots.forEach((k, i) => k.classList.toggle('on', i === best)); };
  row.addEventListener('scroll', mark, { passive: true }); mark(); });

/* Gallery lightbox: a native swipeable film strip */
{
  const box = $('#lightbox'), film = $('.film', box), n = film.children.length, at = () => Math.round(film.scrollLeft / film.clientWidth);
  const show = (i, smooth) => film.scrollTo({ left: ((i + n) % n) * film.clientWidth, behavior: smooth ? 'smooth' : 'instant' });
  $('#mosaic').onclick = e => { const b = e.target.closest('button'); if (b) { box.showModal(); show(+b.dataset.i); } };
  $('.close', box).onclick = () => box.close(); $('.prev', box).onclick = () => show(at() - 1, true); $('.next', box).onclick = () => show(at() + 1, true);
  box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { e.preventDefault(); show(at() - 1, true); } if (e.key === 'ArrowRight') { e.preventDefault(); show(at() + 1, true); } });
  box.addEventListener('click', e => { if (e.target.tagName === 'FIGURE') box.close(); });
}

/* The lamp, and wishes on lanterns */
{
  const lamp = $('#lamp'), sec = $('#wishes'), say = $('#blessing'), w = WEDDING.wishes;
  $$('.wick').forEach((b, i) => b.onclick = () => { const on = b.classList.toggle('lit'); b.setAttribute('aria-pressed', on); const lit = $$('.wick.lit').length; sec.style.setProperty('--lit', lit / 5); lamp.classList.toggle('all', lit === 5); say.textContent = lit === 5 ? w.done : on ? w.blessings[i] : ''; if (lit === 5) Sky.gust = 1; });
  $('#wish').onsubmit = e => { e.preventDefault(); const f = $('#wishText'), el = document.createElement('div'); el.className = 'wish-lantern'; el.innerHTML = '<b></b><span></span>'; $('span', el).textContent = f.value.trim() || w.placeholder;
    const r = lamp.getBoundingClientRect(); el.style.left = r.left + r.width / 2 + 'px'; document.body.append(el); setTimeout(() => el.remove(), 9000); f.value = ''; Sky.gust = .8; toast('Your lantern is on its way'); };
}

/* Optional sound: a soft tanpura made in the browser, off until asked for */
{
  const b = $('#sound'); let ac, out, timer, step = 0;
  const pluck = f => { const t = ac.currentTime; [1, 2, 3, 4, 5, 6].forEach(n => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * n * (1 + n * .0004); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.11 / n, t + .03 * n); g.gain.exponentialRampToValueAtTime(.0001, t + 4.500); o.connect(g).connect(out); o.start(t); o.stop(t + 4.600); }); };
  b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true';
    try { if (!ac) { ac = new AudioContext(); out = ac.createGain(); const lp = ac.createBiquadFilter(); lp.frequency.value = 1300; out.connect(lp).connect(ac.destination); } ac.resume(); out.gain.linearRampToValueAtTime(on ? .7 : 0, ac.currentTime + .6); } catch { return toast('Sound is not available here'); }
    clearInterval(timer); if (on) { const go = () => { if (!document.hidden) pluck([98, 130.810, 130.810, 65.410][step++ % 4]); }; go(); timer = setInterval(go, 1150); }
    b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Turn music off' : 'Play music'); b.innerHTML = icon(on ? 'sound' : 'mute'); };
}
