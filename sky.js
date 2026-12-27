/* One light canvas for the whole page: gold dust everywhere, lanterns when Sky.lanterns > 0. */
const Sky = (() => {
  const c = $('#sky'), x = c.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const api = { lanterns: 1, dust: 1, gust: 0 }; let W, H, shown = 1, last = 0;
  const sprite = (w, h, draw) => { const s = document.createElement('canvas'); s.width = w; s.height = h; draw(s.getContext('2d')); return s; };
  const lantern = sprite(160, 200, g => {
    let r = g.createRadialGradient(80, 110, 8, 80, 100, 80); r.addColorStop(0, 'rgba(255,170,60,.5)'); r.addColorStop(1, 'rgba(255,120,20,0)'); g.fillStyle = r; g.fillRect(0, 0, 160, 200);
    r = g.createLinearGradient(0, 45, 0, 152); r.addColorStop(0, '#8f3f10'); r.addColorStop(.35, '#d9782a'); r.addColorStop(.75, '#ffc266'); r.addColorStop(1, '#fff3c4');
    g.fillStyle = r; g.beginPath(); g.moveTo(52, 62); g.bezierCurveTo(56, 42, 104, 42, 108, 62); g.bezierCurveTo(112, 95, 104, 125, 100, 150); g.quadraticCurveTo(80, 158, 60, 150); g.bezierCurveTo(56, 125, 48, 95, 52, 62); g.fill();
    g.fillStyle = '#5a2408'; g.beginPath(); g.ellipse(80, 151, 20, 4.500, 0, 0, 7); g.fill(); g.fillStyle = '#fffbe0'; g.beginPath(); g.ellipse(80, 147, 6, 7, 0, 0, 7); g.fill();
  });
  const mote = sprite(32, 32, g => { const r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, 'rgba(255,238,185,1)'); r.addColorStop(.25, 'rgba(240,190,95,.75)'); r.addColorStop(1, 'rgba(220,150,50,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); });
  const rnd = (a, b) => a + Math.random() * (b - a);
  /* big, near lanterns keep to the edges so they never sit on the names */
  const newLantern = any => { const z = Math.random() ** 2 * (innerWidth < 700 ? .7 : 1), near = z > .16; return { z, x: near ? (Math.random() < .5 ? rnd(-.03, innerWidth < 700 ? .04 : .16) : rnd(innerWidth < 700 ? .96 : .84, 1.030)) : Math.random(), y: any ? rnd(0, 1.100) : 1.150, p: rnd(0, 6.300), v: rnd(.6, 1.200) }; };
  let L = [], D = [];
  const size = () => { const d = Math.min(devicePixelRatio || 1, 1.500); W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    const small = W < 700; L = Array.from({ length: small ? 18 : 34 }, () => newLantern(true)); D = Array.from({ length: small ? 34 : 70 }, () => ({ x: Math.random(), y: Math.random(), r: rnd(1.500, 5), p: rnd(0, 6.300), v: rnd(.3, 1) })); };
  const frame = t => {
    const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; x.clearRect(0, 0, W, H); shown += (api.lanterns - shown) * Math.min(1, dt * 2.500); api.gust *= 1 - dt * .7;
    for (const m of D) { m.y -= dt * .018 * m.v * (1 + api.gust * 5); if (m.y < -.02) { m.y = 1.020; m.x = Math.random(); } x.globalAlpha = api.dust * (.25 + .55 * Math.abs(Math.sin(t / 1400 * m.v + m.p))); const s = m.r * 2.600; x.drawImage(mote, m.x * W + Math.sin(t / 2600 + m.p) * 14, m.y * H, s, s); }
    if (shown > .01) for (let i = 0; i < L.length; i++) { const l = L[i]; l.y -= dt * (.012 + .03 * l.z) * l.v * (1 + api.gust * 9); if (l.y < -.2) L[i] = newLantern(); const s = (16 + 92 * l.z) * (W < 700 ? .8 : 1); x.globalAlpha = Math.min(1, shown) * (.6 + .4 * l.z) * (.88 + .12 * Math.sin(t / 260 + l.p));
      x.save(); x.translate(l.x * W + Math.sin(t / 3400 + l.p) * 18, l.y * H); x.rotate(Math.sin(t / 2600 + l.p) * .07); x.drawImage(lantern, -s / 2, -s * .6, s, s * 1.250); x.restore(); }
    x.globalAlpha = 1; if (!calm && !document.hidden) requestAnimationFrame(frame);
  };
  let w0 = 0; size(); w0 = W; addEventListener('resize', () => { if (innerWidth !== w0 || Math.abs(innerHeight - H) > 160) { size(); w0 = W; if (calm) frame(0); } });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !calm) { last = performance.now(); requestAnimationFrame(frame); } });
  requestAnimationFrame(frame); return api;
})();
