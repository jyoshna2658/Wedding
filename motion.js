/* The camera move, scroll-triggered reveals and navigation (GSAP + ScrollTrigger). */
{
  const root = document.documentElement, home = $('#home'), rest = $$('main > section:not(#home)');
  const moving = !!(window.gsap && window.ScrollTrigger) && !matchMedia('(prefers-reduced-motion:reduce)').matches;
  let entered = false, tween;

  /* smooth scrolling that any touch or wheel can interrupt */
  const stop = () => tween && tween.kill();
  ['wheel', 'touchstart', 'keydown'].forEach(k => addEventListener(k, stop, { passive: true }));
  const glide = (y, dur, ease = 'power2.inOut', done) => { if (!moving) return scrollTo(0, y); stop(); const o = { y: scrollY }; tween = gsap.to(o, { y, duration: dur, ease, onUpdate: () => scrollTo(0, o.y), onComplete: done }); };
  const arrive = () => home.offsetTop + (home.offsetHeight - innerHeight) * .4;   // where the temple stands complete
  const target = id => id === 'home' ? (moving ? arrive() : 0) : $('#' + id).getBoundingClientRect().top + scrollY;

  const enter = quick => { if (entered) return; entered = true; root.classList.remove('locked'); root.classList.add('entered'); rest.forEach(s => s.inert = false); $('#nav').inert = false; if (!quick) { Sky.gust = 1; moving ? glide(arrive(), 4.200, 'power1.inOut') : $('#story').scrollIntoView(); } };
  $('#enter').onclick = () => { if (entered) glide(arrive(), 4.200, 'power1.inOut'); else enter(); };
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); const id = a.hash.slice(1); if (id === 'home' && !a.closest('nav')) { if (moving) { const v = $('main'); gsap.to(v, { opacity: 0, duration: .7, onComplete: () => { scrollTo(0, 0); gsap.to(v, { opacity: 1, duration: 1.200 }); } }); } else scrollTo(0, 0); return; } glide(target(id), 1.500); });

  /* which section is on screen */
  const links = $$('#nav nav a');
  const spy = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; links.forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + e.target.id)); Sky.lanterns = { home: 1, wishes: .5, finale: 1 }[e.target.id] || 0; }), { rootMargin: '-50% 0px -50% 0px' });
  $$('main > section').forEach(s => spy.observe(s));

  const jump = location.hash.length > 1 && LINKS.some(l => l[0] === location.hash.slice(1)) && location.hash !== '#home';
  if (!moving) { enter(true); root.classList.add('still'); }
  else {
    gsap.registerPlugin(ScrollTrigger); gsap.ticker.lagSmoothing(0); root.classList.add('moving');
    history.scrollRestoration = 'manual';
    if (jump) enter(true); else { root.classList.add('locked'); rest.forEach(s => s.inert = true); $('#nav').inert = true; scrollTo(0, 0); }

    /* Opening: names arrive letter by letter */
    gsap.timeline({ delay: .3 })
      .from('.stage .sky img', { scale: 1.250, duration: 4, ease: 'power2.out' }, 0)
      .from('#gate .tamil', { opacity: 0, y: 20, duration: 1.200 }, .5)
      .from('#names .ch', { opacity: 0, yPercent: 60, rotate: 8, duration: 1.400, stagger: .08, ease: 'power3.out' }, .5)
      .from('.halo path', { strokeDashoffset: 1, duration: 4, stagger: .3, ease: 'power1.inOut' }, .4)
      .from('#gate .low > *', { opacity: 0, y: 24, duration: 1.100, stagger: .22, ease: 'power2.out' }, 1.600);

    /* Camera: sky, tower rises before the names, through the door, into the hall */
    const vh = k => () => innerHeight * k;
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: home, start: 'top top', end: 'bottom bottom', scrub: .6, invalidateOnRefresh: true } })
      .to('#gate', { autoAlpha: 0, duration: .7 }, 0)
      .to('.halo', { opacity: 0, scale: 1.300, duration: 1.500 }, 0)
      .to('.stage .sky', { yPercent: 8, scale: 1.120, duration: 5 }, 0)
      .to('.names', { y: () => innerHeight * (innerWidth > 700 ? -.27 : -.245), duration: 3, ease: 'power1.inOut' }, .2)
      .to('#names', { scale: () => innerWidth > 700 ? .66 : .5, duration: 3, ease: 'power1.inOut' }, .2)
      .fromTo('.temple', { yPercent: 108 }, { yPercent: 0, duration: 3, ease: 'power2.out' }, .3)
      .fromTo('.shade', { opacity: 0 }, { opacity: 1, duration: 1 }, 2.400)
      .fromTo('.date', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .8 }, 2.700)
      .to('.date,.shade', { autoAlpha: 0, duration: .6 }, 5)
      .to('.names', { autoAlpha: 0, y: vh(-.5), duration: 1 }, 5)
      .to('.temple', { scale: 15, duration: 3, ease: 'power3.in' }, 5)
      .fromTo('.hall', { autoAlpha: 0, scale: 1 }, { autoAlpha: 1, duration: .9 }, 5.900)
      .to('.temple', { autoAlpha: 0, duration: .6 }, 7.400)
      .to('.hall', { scale: 1.280, duration: 3.100 }, 6.900)
      .fromTo('.threshold', { autoAlpha: 0, scale: .92 }, { autoAlpha: 1, scale: 1, duration: .8 }, 7.700)
      .to('.threshold', { autoAlpha: 0, scale: 1.100, duration: .6 }, 9.200)
      .to({}, { duration: .2 }, 9.800);
    ScrollTrigger.create({ trigger: home, start: () => 'top+=' + (home.offsetHeight - innerHeight) * .55 + ' top', end: 'bottom top', onToggle: s => Sky.lanterns = s.isActive ? 0 : scrollY < home.offsetHeight ? 1 : 0 });

    /* Headings, words lifting one after another */
    $$('.title,#finale .couple').forEach(h => gsap.from($$('.ch', h), { opacity: 0, yPercent: 70, rotate: 4, duration: 1.200, stagger: .09, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 85%' } }));
    $$('[data-r]').forEach(el => gsap.from(el, { opacity: 0, y: 44, duration: 1.100, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    /* Slow parallax on every backdrop */
    $$('.bg img').forEach(i => gsap.fromTo(i, { yPercent: -7, scale: 1.180 }, { yPercent: 7, scale: 1.040, ease: 'none', scrollTrigger: { trigger: i.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } }));
    /* Scrolls unroll as they come into view */
    $$('.scroll-card').forEach((c, i) => { c.classList.remove('open'); ScrollTrigger.create({ trigger: c, start: 'top 72%', once: true, onEnter: () => setTimeout(() => c.classList.add('open'), i * (innerWidth > 800 ? 350 : 0)) }); });
    gsap.fromTo('.window img', { scale: 1.300, yPercent: -6 }, { scale: 1.050, yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.window', start: 'top bottom', end: 'bottom top', scrub: true } });
    /* The venue opens like a temple archway */
    gsap.fromTo('#venue .bg', { clipPath: () => innerWidth > 700 ? 'inset(14% 32% 0% 32% round 340px 340px 0px 0px)' : 'inset(10% 12% 0% 12% round 200px 200px 0px 0px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', ease: 'none', scrollTrigger: { trigger: '#venue', start: 'top 80%', end: 'top top', scrub: true, invalidateOnRefresh: true } });
    gsap.from('.flip', { opacity: 0, y: 90, rotate: 3, duration: 1.100, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.cards', start: 'top 82%' } });
    gsap.from('.mosaic button', { opacity: 0, y: 60, scale: .94, duration: 1, stagger: .08, ease: 'power2.out', scrollTrigger: { trigger: '.mosaic', start: 'top 82%' } });
    gsap.from('.floor path', { strokeDashoffset: 1, duration: 3.500, stagger: .3, ease: 'power1.inOut', scrollTrigger: { trigger: '.lamp', start: 'top 70%' } });
    gsap.from('.end .kolam path', { strokeDashoffset: 1, duration: 5, stagger: .4, ease: 'power1.inOut', scrollTrigger: { trigger: '.end', start: 'top 60%' } });
    document.fonts?.ready.then(() => ScrollTrigger.refresh()); addEventListener('load', () => ScrollTrigger.refresh());
    if (jump) addEventListener('load', () => scrollTo(0, target(location.hash.slice(1))));
  }
}
