/* LES INDUSTRIES · AUDIO ENTERPRISE DEPARTMENT · HERTZ DAW — shared interactions */
const DISCORD_URL = 'https://discord.gg/qsxU8dGppy';

const PAGES = [
  ['index.html', 'Home'],
  ['features.html', 'The DAW'],
  ['hzfx.html', '.hzfx'],
  ['marketplace.html', 'Marketplace'],
  ['creators.html', 'Creators']
];
const HZ_SVG = '<svg viewBox="96 106 800 800" fill="currentColor"><path d="M166.65 768.1C158.95 768.1 152.4 765.3 147.05 759.7 141.7 754.3 139 747.7 139 739.75 139 732.3 141.7 725.9 147.05 720.5 152.4 714.9 158.95 712.1 166.65 712.1 174.6 712.1 181.2 714.9 186.6 720.5 192.2 725.9 195 732.3 195 739.75 195 747.7 192.2 754.3 186.6 759.7 181.2 765.3 174.6 768.1 166.65 768.1Z"/><path d="M525.2 551.35V768H476.2V561.15C476.2 542 471.5 524.6 462.2 509 452.9 493.4 440.4 480.9 424.75 471.55 409.1 462.2 391.7 457.55 372.6 457.55 353.7 457.55 336.3 462.2 320.45 471.55 304.8 480.9 292.3 493.4 283 509 273.7 524.6 269 542 269 561.15V768H220V243H269V466.3C281.4 448.6 297.5 434.45 317.3 423.95 337.1 413.45 358.7 408.2 382.05 408.2 408.4 408.2 432.45 414.6 454.15 427.45 475.85 440.3 493.1 457.55 505.95 479.25 518.8 500.95 525.2 525 525.2 551.35Z"/><path d="M852.9 467 623.3 719H852.9V768H554V719L783.6 467H554V418H852.9Z"/></svg>';
const DISCORD_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>';
const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
const arrow = '<svg viewBox="0 0 12 12"><path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5"/></svg>';
const cta = (href, label, cls = '', ext = false) =>
  `<a class="cta ${cls}" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${label}<span class="dot">${arrow}</span></a>`;

/* ---------- chrome: nav, menu, footer, curtain ---------- */
document.body.insertAdjacentHTML('afterbegin', `
<div id="curtain">
  <div class="curt-lockup">
    <img class="curt-les" src="assets/les-logo-white.png" alt="LES Industries">
    <span class="curt-dept">Audio Enterprise Department · HERTZ DAW</span>
  </div>
  <div class="bar"><i></i></div>
</div>
<div class="hud" id="hud"></div>
<nav class="nav">
  <a class="logo" href="index.html" title="LES Industries — Audio Enterprise Department · HERTZ DAW">
    <img class="les-mark" src="assets/les-logo-black.png" alt="LES Industries">
    <span class="dept-sep"></span>
    <img class="hz-word" src="assets/hertz-wordmark-black.png" alt="HERTZ">
    <span class="beta-soon-pill"><i class="pulse"></i>Beta Soon</span>
  </a>
  <ul>${PAGES.map(([h, l]) => `<li><a href="${h}" class="${h === here ? 'on' : ''}">${l}</a></li>`).join('')}</ul>
  <div class="right">
    <a class="disc-btn" href="${DISCORD_URL}" target="_blank" rel="noopener" title="Join Hertz DAW Updates Discord">${DISCORD_SVG}<span>Discord</span></a>
    <button class="auth-btn" id="navAuthBtn" type="button">Sign in</button>
    ${cta('download.html', 'Beta Soon')}
    <button class="burger" aria-label="menu"><i></i><i></i></button>
  </div>
</nav>
<div class="mmenu">
  ${[...PAGES, ['download.html', 'Beta Rollout']].map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}
  <a href="${DISCORD_URL}" target="_blank" rel="noopener">Join Discord ↗</a>
  <a href="#" id="mAuthBtn">Sign in / Sign up</a>
</div>`);

document.body.insertAdjacentHTML('beforeend', `
<footer class="foot" data-theme="dark">
  <div class="wrap">
    <div class="cols">
      <div>
        <div class="les-foot-brand">
          <img src="assets/les-logo-white.png" alt="LES Industries">
          <span>Audio Enterprise Department</span>
        </div>
        <p style="font-size:clamp(22px,2.2vw,34px);letter-spacing:-.04em;line-height:1.15;color:#eef0f2;max-width:470px">Desktop-grade plugins.<br><span style="color:#6f747c">Pocket-sized studio. Beta rolling out soon.</span></p>
        <div style="margin-top:28px;display:flex;gap:10px;flex-wrap:wrap">
          ${cta(DISCORD_URL, 'Join Discord', 'discord', true)}
          ${cta('download.html', 'Beta Rollout', 'light')}
          ${cta('marketplace.html', 'Marketplace', 'ghost')}
        </div>
      </div>
      <div>
        <h6>Product</h6>
        <a href="features.html">The DAW</a>
        <a href="hzfx.html">How We Did .hzfx</a>
        <a href="marketplace.html">.hzfx Marketplace</a>
        <a href="download.html">Beta Rollout (Soon)</a>
      </div>
      <div>
        <h6>Creators &amp; Community</h6>
        <a href="${DISCORD_URL}" target="_blank" rel="noopener">Official Discord ↗</a>
        <a href="creators.html">Hertz Hub</a>
        <a href="hzfx.html#build">Build a .hzfx</a>
        <a href="marketplace.html#drop">Add .hzfx (Opens at Release)</a>
      </div>
      <div>
        <h6>LES Industries</h6>
        <a href="mailto:lesindusties@gmail.com?subject=LES%20Industries%20Audio%20Enterprise%20%E2%80%94%20Inquiry">lesindusties@gmail.com</a>
        <div class="foot-typo">Yes, <b>lesindusties</b> — no "r" (NOT lesindustries@gmail.com!). Google locked changes for 12 months &amp; way too much is built on this account to migrate — a lil woopsie from LES hehe.</div>
        <a href="${DISCORD_URL}" target="_blank" rel="noopener">Beta Updates Server ↗</a>
        <a href="mailto:lesindusties@gmail.com?subject=Hertz%20Beta%20Feedback">Send Beta feedback</a>
        <a href="#" data-top>Back to top ↑</a>
      </div>
    </div>
    <div class="word">LES INDUSTRIES</div>
    <div class="bot">
      <span>© ${new Date().getFullYear()} LES INDUSTRIES · AUDIO ENTERPRISE DEPARTMENT — HERTZ DAW (BETA ROLLING OUT SOON)</span>
      <span>DISCORD.GG/QSXU8DGPPY · LESINDUSTIES@GMAIL.COM (NO "R" — LIL WOOPSIE HEHE)</span>
    </div>
  </div>
</footer>`);

document.querySelectorAll('.cta').forEach(a => { if (!a.querySelector('.dot')) a.insertAdjacentHTML('beforeend', `<span class="dot">${arrow}</span>`) });
document.querySelectorAll('[data-discord]').forEach(a => { a.href = DISCORD_URL; a.target = '_blank'; a.rel = 'noopener'; });
document.querySelector('.burger').onclick = () => document.body.classList.toggle('menu-open');
document.querySelector('[data-top]').onclick = e => { e.preventDefault(); window.lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: 'smooth' }) };

/* page transitions (curtain) */
if (sessionStorage.getItem('pt')) { document.body.classList.add('arriving'); sessionStorage.removeItem('pt'); requestAnimationFrame(() => requestAnimationFrame(() => { document.body.classList.add('arrived'); setTimeout(() => document.body.classList.remove('arriving', 'arrived'), 1200) })) }
document.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return;
  if (a.hasAttribute('download')) return;
  const h = a.getAttribute('href'); if (!h || h.startsWith('#') || a.target || /^(https?:|mailto:)/.test(h) || /\.(hzfx)(\?|$)/i.test(h) || e.metaKey || e.ctrlKey) return;
  const dest = new URL(h, location.href);
  if (dest.pathname === location.pathname) {
    e.preventDefault(); document.body.classList.remove('menu-open');
    const target = dest.hash ? document.querySelector(dest.hash) : null;
    if (target) { window.lenis ? lenis.scrollTo(target, { offset: -80 }) : target.scrollIntoView({ behavior: 'smooth' }); }
    else { window.lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: 'smooth' }); }
    return;
  }
  e.preventDefault(); document.body.classList.remove('menu-open'); sessionStorage.setItem('pt', 1);
  document.body.classList.add('leaving'); setTimeout(() => location.href = h, 750);
});
addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('leaving') });

/* ---------- text splitting ---------- */
function split(el, mode) {
  let i = 0;
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(tok => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) { frag.append(' '); return }
        const w = document.createElement('span');
        if (mode === 'chars') { w.className = 'wd'; [...tok].forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i++); s.textContent = c; w.append(s) }) }
        else { w.className = 'w'; w.textContent = tok }
        frag.append(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
  });
  walk(el);
}
document.querySelectorAll('[data-chars]').forEach(el => split(el, 'chars'));
document.querySelectorAll('[data-words]').forEach(el => split(el, 'words'));

/* ---------- reveal on view + scroll safety net ---------- */
const revealEls = [...document.querySelectorAll('.rv,[data-chars],.cells,.mask,.scanner,[data-count],.term')];
const revealOne = el => { el.classList.add('in', 'on') };
const revealVisible = () => {
  const lim = innerHeight * 1.04;
  for (let i = revealEls.length - 1; i >= 0; i--) {
    const el = revealEls[i];
    if (el.getBoundingClientRect().top < lim) { revealOne(el); revealEls.splice(i, 1) }
  }
};
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { revealOne(e.target); io.unobserve(e.target); const idx = revealEls.indexOf(e.target); if (idx > -1) revealEls.splice(idx, 1) }
}), { threshold: 0.01, rootMargin: '0px 0px 40px 0px' });
revealEls.forEach(el => io.observe(el));
requestAnimationFrame(revealVisible);
addEventListener('scroll', revealVisible, { passive: true });
addEventListener('resize', revealVisible, { passive: true });

/* counters */
const countIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; countIO.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, pre = el.dataset.pre || '', suf = el.dataset.suf || ''; const t0 = performance.now();
  (function f(t) { const p = Math.min(1, (t - t0) / 1500), v = to * (1 - Math.pow(1 - p, 4)); el.textContent = pre + (to % 1 ? v.toFixed(1) : Math.round(v)) + suf; p < 1 && requestAnimationFrame(f) })(t0);
}), { threshold: .1 });
document.querySelectorAll('[data-count]').forEach(el => countIO.observe(el));

/* mouse-follow highlights + tilt */
document.querySelectorAll('.card,.skin').forEach(c => c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - b.left + 'px'); c.style.setProperty('--my', e.clientY - b.top + 'px') }));
document.querySelectorAll('[data-tilt]').forEach(c => {
  c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; c.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)` });
  c.addEventListener('pointerleave', () => c.style.transform = '');
});
/* magnetic buttons */
document.querySelectorAll('.cta').forEach(b => {
  b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)` });
  b.addEventListener('pointerleave', () => b.style.transform = '');
});
/* hero glow follows pointer */
document.querySelectorAll('.glow').forEach(g => { const host = g.parentElement; host.addEventListener('pointermove', e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; g.style.transform = `translate(${x * 60}px,${y * 40}px)` }) });

/* marquee duplication */
document.querySelectorAll('.marq .tr').forEach(t => t.innerHTML += t.innerHTML);

/* ---------- GSAP / Lenis powered scroll ---------- */
window.addEventListener('load', () => {
  if (window.Lenis) { window.lenis = new Lenis({ lerp: .09 }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf) }; requestAnimationFrame(raf) }
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.lenis) lenis.on('scroll', ScrollTrigger.update);

  /* theme wash */
  const themed = [...document.querySelectorAll('main [data-theme], footer[data-theme]')];
  const syncTheme = () => {
    const mid = innerHeight * .55;
    for (const s of themed) { const r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom >= mid) { document.body.dataset.theme = s.dataset.theme; return } }
    if (themed[0]) document.body.dataset.theme = themed[0].dataset.theme;
  };
  themed.forEach(s => ScrollTrigger.create({
    trigger: s, start: 'top 55%', end: 'bottom 55%',
    onEnter: () => document.body.dataset.theme = s.dataset.theme,
    onEnterBack: () => document.body.dataset.theme = s.dataset.theme
  }));

  /* pinned word-by-word statements */
  document.querySelectorAll('.pin-sec').forEach(sec => {
    const words = sec.querySelectorAll('[data-words] .w');
    gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=130%', scrub: .5, pin: true } })
      .to(words, { opacity: 1, stagger: .12, ease: 'none' })
      .to(sec.querySelector('.pin-inner'), { scale: .98, duration: Math.max(.4, words.length * .02) });
  });

  /* feature cycler */
  document.querySelectorAll('.cycler').forEach(cy => {
    const rows = cy.querySelectorAll('.cyc-row'), figs = cy.querySelectorAll('.cyc-r figure'), bars = cy.querySelectorAll('.cyc-prog b'), n = rows.length;
    let cur = -1;
    const set = i => { if (i === cur) return; cur = i; rows.forEach((r, k) => r.classList.toggle('on', k === i)); figs.forEach((f, k) => { f.classList.toggle('on', k === i); f.classList.toggle('past', k < i) }) };
    set(0);
    if (innerWidth < 980) { rows.forEach((r, k) => r.addEventListener('click', () => set(k))); return }
    const st = ScrollTrigger.create({
      trigger: cy, start: 'top top', end: `+=${n * 65}%`, pin: true, scrub: true,
      onUpdate: s => { const p = s.progress * n; set(Math.min(n - 1, Math.floor(p))); bars.forEach((b, k) => b.style.transform = `scaleX(${Math.max(0, Math.min(1, p - k))})`) }
    });
    rows.forEach((r, k) => r.addEventListener('click', () => {
      const targetY = st.start + ((k + 0.15) / n) * (st.end - st.start);
      window.lenis ? lenis.scrollTo(targetY) : scrollTo({ top: targetY, behavior: 'smooth' });
    }));
  });

  /* horizontal gallery */
  document.querySelectorAll('.hscroll').forEach(h => {
    const tr = h.querySelector('.htrack'); if (innerWidth < 980) { h.style.overflowX = 'auto'; return }
    gsap.to(tr, { x: () => -Math.max(0, tr.scrollWidth - innerWidth), ease: 'none', scrollTrigger: { trigger: h, start: 'top top', end: () => '+=' + Math.max(0, tr.scrollWidth - innerWidth), pin: true, scrub: .8, invalidateOnRefresh: true } });
  });

  /* parallax media */
  document.querySelectorAll('[data-speed]').forEach(el => gsap.to(el, { yPercent: -(+el.dataset.speed * 20), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }));
  document.querySelectorAll('.phero h1').forEach(h => gsap.to(h, { yPercent: -12, ease: 'none', scrollTrigger: { trigger: h.closest('section'), start: 'top top', end: 'bottom top', scrub: true } }));
  gsap.from('.foot .word', { yPercent: 50, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  ScrollTrigger.refresh();
  if (location.hash) {
    const t = document.querySelector(location.hash);
    if (t) { const y = t.getBoundingClientRect().top + scrollY - 80; window.lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y); }
  }
  syncTheme();
  revealVisible();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { ScrollTrigger.refresh(); syncTheme(); revealVisible(); });
});

/* ---------- .hzfx v2 explorer ---------- */
const HZ = {
  'manifest.json': ['THE CONTRACT · v2', 'Tells Hertz Plugin Manager and Picker everything about the plugin in under 5 ms — without loading audio into RAM. Declares hzfx_version 2, reverse-DNS id, type, category, brand, telemetry support and canonical parameters[] schema.',
`{
  <k>"hzfx_version"</k>: <n>2</n>,
  <k>"id"</k>: <s>"com.lesindustries.verbhz"</s>,
  <k>"name"</k>: <s>"Verb HZ"</s>,
  <k>"type"</k>: <s>"effect"</s>,
  <k>"category"</k>: <s>"Reverb"</s>,
  <k>"brand"</k>: <s>"LES Industries"</s>,
  <k>"icon"</k>: <s>"ui/icon.png"</s>,
  <k>"parameters"</k>: [
    { <k>"id"</k>: <s>"size"</s>,   <k>"min"</k>: <n>0</n>,  <k>"max"</k>: <n>1</n>,     <k>"default"</k>: <n>0.6</n>, <k>"curve"</k>: <s>"linear"</s> },
    { <k>"id"</k>: <s>"lowcut"</k>, <k>"min"</k>: <n>20</n>, <k>"max"</k>: <n>20000</n>, <k>"unit"</k>: <s>"Hz"</s>,   <k>"curve"</k>: <s>"log"</s> }
  ]
}`],
  'dsp.wasm': ['PORTABLE KERNEL', 'A valid WebAssembly v1 module. For native-engine plugins it provides a strict validation signature; for custom C++ / Rust / Faust DSP it runs architecture-independent audio math with zero separate ARM64/x64 binaries.',
`<c>// header — validated by HzfxReader</c>
<n>00 61 73 6D</n>  <c>\\0asm  magic</c>
<n>01 00 00 00</n>  <c>version 1</c>

<c>// real-time anti-pop DSP contract</c>
<k>(func</k> <s>$process</s> (param <s>$in</s> i32) (param <s>$out</s> i32) (param <s>$n</s> i32)
  <c>;; zero heap alloc · zero I/O · zero locks</c>
  <c>;; 15 ms per-sample parameter smoothing + denormal guard</c>
<k>)</k>`],
  'dsp_graph.json': ['SOUND ENGINE BLUEPRINT', 'Declares which native real-time C++17 engine processes the audio, multi-sample zone mappings with zero-crossing loop crossfades, kit maps, anti-pop envelope calibration, and bus FX routing.',
`{
  <k>"engine"</k>: <s>"melodic_multisampler"</s>,
  <k>"anti_pop_ramp_ms"</k>: <n>5.0</n>,
  <k>"zones"</k>: [
    { <k>"midi_note"</k>: <n>48</n>, <k>"min_note"</k>: <n>46</n>, <k>"max_note"</k>: <n>50</n>,
      <k>"sample"</k>: <s>"samples/pool/a94f1c2e.wav"</s>,
      <k>"loop_start"</k>: <n>18342</n>, <k>"loop_end"</k>: <n>61120</n>,
      <k>"loop_crossfade_samples"</k>: <n>512</n> }
  ],
  <k>"fx_chain"</k>: [ <s>"parametric_eq_7band"</s>, <s>"effect_convolver_fx"</s> ]
}`],
  'ui.json': ['DECOUPLED INTERFACE + LIVE VISUALIZERS', 'Either a native Hertz template or a pixel-accurate replicated_vst3_skin with mapped controls AND live visualizers[] regions (pitch curve, spectrum, VU, waveform) driven at 60 FPS by real audio telemetry.',
`{
  <k>"template"</k>: <s>"replicated_vst3_skin"</s>,
  <k>"size"</k>: { <k>"w"</k>: <n>807</n>, <k>"h"</k>: <n>638</n> },
  <k>"skin"</k>: <s>"ui/skin_base.png"</s>,
  <k>"controls"</k>: [
    { <k>"param_id"</k>: <s>"cutoff"</s>, <k>"type"</k>: <s>"rotary_knob"</s>,
      <k>"x"</k>: <n>412</n>, <k>"y"</k>: <n>188</n>, <k>"w"</k>: <n>64</n>, <k>"h"</k>: <n>64</n>,
      <k>"sprite"</k>: <s>"ui/sprites/cutoff.png"</s>, <k>"frames"</k>: <n>20</n> }
  ],
  <k>"visualizers"</k>: [
    { <k>"kind"</k>: <s>"spectrum_meter"</s>, <k>"x"</k>: <n>120</n>, <k>"y"</k>: <n>64</n>, <k>"w"</k>: <n>340</n>, <k>"h"</k>: <n>110</n> }
  ]
}`],
  'presets.json': ['FACTORY BANK', 'Optional standalone preset bank. Every key maps directly to a parameter id declared in manifest.json and can crossfade smoothly without audio clicks.',
`[
  { <k>"name"</k>: <s>"Cathedral"</s>, <k>"values"</k>: { <k>"size"</k>: <n>0.92</n>, <k>"lowcut"</k>: <n>180</n> } },
  { <k>"name"</k>: <s>"Tight Room"</s>, <k>"values"</k>: { <k>"size"</k>: <n>0.21</n>, <k>"lowcut"</k>: <n>90</n> } }
]`],
  'icon.png': ['256 × 256', 'Crisp badge rendered in Hertz Plugin Manager, Channel Rack, and the FX Picker.', `<c>ui/icon.png</c>\n<c>PNG · 256×256 · RGBA</c>\n\n<k>Plugin Manager</k>  ▸ grid tile\n<k>FX Rack Slot</k>   ▸ live plugin badge`],
  'skin_base.png': ['FACEPLATE', 'High-DPI faceplate background captured cleanly from the real desktop VST2/VST3 window via PrintWindow (Per-Monitor DPI Aware v2).', `<c>ui/skin_base.png</c>\n<c>captured: PrintWindow(hwnd, PW_RENDERFULLCONTENT)</c>\n<c>dpi: Per-Monitor Aware v2 → 1:1 logical pixels</c>`],
  'sprites/': ['FILMSTRIPS', 'Vertically stacked PNG filmstrips — 16–24 equal-height frames for knobs and sliders, 2 frames for switches — sliced on GPU via drawImageRect at 60 FPS.', `<c>ui/sprites/cutoff.png</c>   <n>20</n> frames ▮▮▮▮▮▮▮▮▮▮\n<c>ui/sprites/bypass.png</c>   <n>2</n>  frames ▮▮\n\n<k>frame</k> = round(value × (frames − 1))\n<k>src</k>   = Rect(0, frame × h, w, h)`],
  'preset_displays/': ['LCD OVERLAYS', 'Cropped LCD display overlays per preset or kit, swapped cleanly as you browse patches on mobile.', `<c>ui/preset_displays/patch_000.png</c>\n<c>ui/preset_displays/patch_001.png</c>\n<c>…</c>`],
  'samples/pool/': ['SHA-256 DEDUPLICATED AUDIO', 'Content-addressed 16-bit PCM stereo WAVs. Identical hits across kits are stored once so massive multi-kit banks stay lightweight on phones. Streamed lazily via an LRU float32 cache.', `<c>samples/pool/</c>\n  <n>a94f1c2e</n>.wav   <s>16-bit · 48 kHz · stereo</s>\n  <n>81bc09d4</n>.wav   <s>16-bit · 44.1 kHz · stereo</s>\n\n<k>LRU</k> keeps active kit + recent → zero-pop float32 PCM`]
};
const TREE = [['MyPlugin.hzfx', 'root'], ['├── ', 'manifest.json'], ['├── ', 'dsp.wasm'], ['├── ', 'dsp_graph.json'], ['├── ', 'ui.json'], ['├── ', 'presets.json'], ['├── ', 'ui/', 1], ['│   ├── ', 'icon.png'], ['│   ├── ', 'skin_base.png'], ['│   ├── ', 'sprites/'], ['│   └── ', 'preset_displays/'], ['└── ', 'samples/pool/']];
const fmt = s => s.replace(/<(k|s|n|c)>/g, '<span class="$1">').replace(/<\/(k|s|n|c)>/g, '</span>');
document.querySelectorAll('[data-explorer]').forEach(ex => {
  ex.innerHTML = `<div class="ex-tree">${TREE.map(([g, f, d]) => f === 'root' ? `<div class="root">${g}<em>ZIP · v2</em></div>` : `<button class="ex-item ${d ? 'dir' : ''}" data-f="${f}"><span class="gl">${g}</span>${f}</button>`).join('')}</div>
  <div class="ex-view"><h3></h3><p></p><div class="ex-code"></div></div>`;
  const h3 = ex.querySelector('h3'), p = ex.querySelector('.ex-view p'), code = ex.querySelector('.ex-code'); let timer;
  const show = f => {
    ex.querySelectorAll('.ex-item').forEach(b => b.classList.toggle('on', b.dataset.f === f));
    const [tag, desc, src] = HZ[f]; h3.innerHTML = `${f}<small>${tag}</small>`; p.textContent = desc;
    const html = fmt(src); clearInterval(timer); let i = 0;
    timer = setInterval(() => { i += 9; if (i >= html.length) { code.innerHTML = html + '<span class="caret"></span>'; clearInterval(timer); return } let cut = html.slice(0, i); const lt = cut.lastIndexOf('<'), gt = cut.lastIndexOf('>'); if (lt > gt) cut = cut.slice(0, lt); code.innerHTML = cut + '<span class="caret"></span>' }, 16);
  };
  ex.querySelectorAll('.ex-item:not(.dir)').forEach(b => b.addEventListener('click', () => show(b.dataset.f)));
  show('manifest.json');
});

/* ---------- touch knobs ---------- */
const hud = document.getElementById('hud');
document.querySelectorAll('.kn').forEach(k => {
  const min = +k.dataset.min, max = +k.dataset.max, def = +k.dataset.def, log = k.dataset.curve === 'log', unit = k.dataset.unit || '';
  const toN = v => log ? Math.log(v / min) / Math.log(max / min) : (v - min) / (max - min);
  const toV = n => log ? min * Math.pow(max / min, n) : min + n * (max - min);
  let n = toN(def); const val = k.querySelector('.val');
  const show = v => v >= 1000 ? (v / 1000).toFixed(2) + ' k' + unit : (Math.abs(v) < 10 ? v.toFixed(2) : Math.round(v)) + (unit ? ' ' + unit : '');
  const draw = () => { k.style.setProperty('--a', n * 270 + 'deg'); k.querySelector('.cap').style.setProperty('--r', n * 270 - 135 + 'deg'); val.textContent = show(toV(n)); k.dataset.value = toV(n); k.dispatchEvent(new Event('knob', { bubbles: true })) };
  draw(); let sy, sn, last = 0;
  k.addEventListener('pointerdown', e => { sy = e.clientY; sn = n; k.setPointerCapture(e.pointerId); if (Date.now() - last < 300) { n = toN(def); draw() } last = Date.now(); hud.classList.add('on') });
  k.addEventListener('pointermove', e => { hud.style.left = e.clientX + 'px'; hud.style.top = e.clientY + 'px'; if (sy == null) return; n = Math.max(0, Math.min(1, sn + (sy - e.clientY) / 220)); draw(); hud.textContent = k.querySelector('.lbl').textContent + ' · ' + val.textContent; navigator.vibrate && navigator.vibrate(1) });
  k.addEventListener('pointerup', () => { sy = null; hud.classList.remove('on') });
});

/* ---------- terminal typing ---------- */
document.querySelectorAll('[data-term]').forEach(pre => {
  const lines = pre.dataset.term.split('|'); pre.innerHTML = '';
  const tio = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; tio.disconnect(); let li = 0;
    const next = () => { if (li >= lines.length) return; const L = lines[li++]; const isCmd = L.startsWith('$');
      if (!isCmd) { pre.innerHTML += `<span class="${L.startsWith('✓') ? 'ok' : ''}">${L}</span>\n`; setTimeout(next, 180); return }
      let c = 0; const span = document.createElement('span'); span.className = 'p'; pre.append(span);
      const t = setInterval(() => { span.textContent = L.slice(0, ++c); if (c >= L.length) { clearInterval(t); pre.append('\n'); setTimeout(next, 400) } }, 32) };
    next() }, { threshold: .4 });
  tio.observe(pre);
});

/* ---------- hero waveform canvas ---------- */
document.querySelectorAll('canvas.wave').forEach(cv => {
  const c = cv.getContext('2d'); let W, H; const dark = cv.dataset.dark;
  const rs = () => { W = cv.width = cv.offsetWidth * devicePixelRatio; H = cv.height = cv.offsetHeight * devicePixelRatio }; rs(); addEventListener('resize', rs);
  let amp = 1; cv.parentElement.addEventListener('pointermove', e => amp = 1 + (1 - e.clientY / innerHeight));
  (function d(t) { t /= 1000; c.clearRect(0, 0, W, H);
    for (let k = 0; k < 6; k++) { c.beginPath(); for (let x = 0; x <= W; x += 5) { const u = x / W, env = Math.sin(u * Math.PI) ** 1.5, y = H / 2 + (Math.sin(u * 10 + t * 1.3 + k * .55) * .32 + Math.sin(u * 27 - t + k) * .12) * H * env * amp * .9; x ? c.lineTo(x, y) : c.moveTo(x, y) }
      c.strokeStyle = dark ? `rgba(255,255,255,${.55 - k * .08})` : `rgba(11,12,14,${.5 - k * .07})`; c.lineWidth = (1.4 - k * .15) * devicePixelRatio; c.stroke() }
    requestAnimationFrame(d) })(0);
});

/* ==========================================================
   v2 modules
   ========================================================== */
document.querySelectorAll('[data-hz]').forEach(el => el.innerHTML = HZ_SVG);
{ const f = document.querySelector('main [data-theme]'); if (f) document.body.dataset.theme = f.dataset.theme; requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready'))) }
setTimeout(() => { if (!window.ScrollTrigger) document.querySelectorAll('[data-words] .w').forEach(w => w.style.opacity = 1) }, 2500);

/* ---------- shared Web Audio ---------- */
let AC, master, analyser;
function audio() {
  if (!AC) {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    master = AC.createGain(); master.gain.value = .8;
    const comp = AC.createDynamicsCompressor(); analyser = AC.createAnalyser(); analyser.fftSize = 2048;
    master.connect(comp); comp.connect(analyser); analyser.connect(AC.destination);
  }
  if (AC.state === 'suspended') AC.resume();
  return AC;
}
const noiseBuf = () => { const b = AC.createBuffer(1, AC.sampleRate, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b };
let NB;
function voice(type) {
  const t = audio().currentTime; NB = NB || noiseBuf();
  const env = (node, a, peak, dec) => { node.gain.setValueAtTime(0, t); node.gain.linearRampToValueAtTime(peak, t + a); node.gain.exponentialRampToValueAtTime(.0001, t + dec) };
  const osc = (f, wave = 'sine') => { const o = AC.createOscillator(); o.type = wave; o.frequency.value = f; return o };
  const noise = (fType, freq, q = 1) => { const s = AC.createBufferSource(); s.buffer = NB; const f = AC.createBiquadFilter(); f.type = fType; f.frequency.value = freq; f.Q.value = q; s.connect(f); return [s, f] };
  const g = AC.createGain(); g.connect(master);
  const P = {
    kick() { const o = osc(150); o.frequency.exponentialRampToValueAtTime(42, t + .12); o.connect(g); env(g, .002, 1, .45); o.start(t); o.stop(t + .5) },
    '808'() { const o = osc(110); o.frequency.exponentialRampToValueAtTime(48, t + .08); const ws = AC.createWaveShaper(); const c = new Float32Array(256).map((_, i) => Math.tanh((i / 128 - 1) * 2.5)); ws.curve = c; o.connect(ws); ws.connect(g); env(g, .003, .9, 1.4); o.start(t); o.stop(t + 1.5) },
    snare() { const [s, f] = noise('highpass', 1400); f.connect(g); const o = osc(190, 'triangle'); const g2 = AC.createGain(); o.connect(g2); g2.connect(master); env(g2, .001, .5, .12); env(g, .001, .7, .22); s.start(t); s.stop(t + .3); o.start(t); o.stop(t + .2) },
    clap() { const [s, f] = noise('bandpass', 1500, 1.2); f.connect(g); g.gain.setValueAtTime(0, t); [0, .012, .024].forEach(d => { g.gain.setValueAtTime(.9, t + d); g.gain.exponentialRampToValueAtTime(.1, t + d + .01) }); g.gain.setValueAtTime(.7, t + .034); g.gain.exponentialRampToValueAtTime(.0001, t + .3); s.start(t); s.stop(t + .35) },
    hat() { const [s, f] = noise('highpass', 8000); f.connect(g); env(g, .001, .45, .06); s.start(t); s.stop(t + .1) },
    open() { const [s, f] = noise('highpass', 7000); f.connect(g); env(g, .001, .4, .45); s.start(t); s.stop(t + .5) },
    rim() { const o = osc(1700, 'square'); const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1700; o.connect(f); f.connect(g); env(g, .001, .35, .04); o.start(t); o.stop(t + .06) },
    tom() { const o = osc(180); o.frequency.exponentialRampToValueAtTime(90, t + .3); o.connect(g); env(g, .002, .9, .5); o.start(t); o.stop(t + .55) }
  };
  (P[type] || P.kick)();
}

/* drum pads */
document.querySelectorAll('[data-pads]').forEach(box => {
  const pads = [...box.querySelectorAll('.pad')];
  const hit = p => { voice(p.dataset.v); p.classList.add('hit'); setTimeout(() => p.classList.remove('hit'), 140) };
  pads.forEach(p => p.addEventListener('pointerdown', e => { e.preventDefault(); hit(p) }));
  addEventListener('keydown', e => { if (e.repeat) return; const p = pads.find(p => p.dataset.key === e.key.toLowerCase()); if (p && box.getBoundingClientRect().top < innerHeight && box.getBoundingClientRect().bottom > 0) hit(p) });
  const play = document.querySelector('[data-groove]');
  if (play) { let timer = null; const seq = ['kick', 'hat', 'snare', 'hat', 'kick', 'kick', 'snare', 'open'];
    play.addEventListener('click', e => { e.preventDefault(); if (timer) { clearInterval(timer); timer = null; play.firstChild.textContent = 'Play a groove'; return }
      let s = 0; play.firstChild.textContent = 'Stop'; timer = setInterval(() => { const v = seq[s++ % 8]; const p = pads.find(p => p.dataset.v === v); p ? hit(p) : voice(v); if (s % 2) voice('hat') }, 230) }) }
});

/* oscilloscope / spectrum */
document.querySelectorAll('.scope canvas').forEach(cv => {
  const c = cv.getContext('2d'); let data;
  (function d() { const W = cv.width = cv.offsetWidth * devicePixelRatio, H = cv.height = cv.offsetHeight * devicePixelRatio; c.clearRect(0, 0, W, H);
    if (analyser) { data = data || new Uint8Array(analyser.fftSize); analyser.getByteTimeDomainData(data);
      c.beginPath(); for (let i = 0; i < data.length; i++) { const x = i / data.length * W, y = (data[i] / 255) * H; i ? c.lineTo(x, y) : c.moveTo(x, y) }
      c.strokeStyle = '#fff'; c.lineWidth = 2 * devicePixelRatio; c.shadowColor = '#fff'; c.shadowBlur = 12; c.stroke() }
    else { c.fillStyle = '#3a3d42'; c.fillRect(0, H / 2, W, devicePixelRatio) }
    requestAnimationFrame(d) })();
});

/* knob synth */
document.querySelectorAll('[data-synth]').forEach(box => {
  const btn = box.querySelector('[data-synth-play]'); let nodes = null, step;
  const val = id => { const k = box.querySelector(`.kn[data-id="${id}"]`); return k ? +k.dataset.value : 0 };
  const apply = () => { if (!nodes) return; const t = AC.currentTime;
    nodes.f.frequency.setTargetAtTime(val('cutoff'), t, .03); nodes.f.Q.setTargetAtTime(val('reso'), t, .03);
    nodes.ws.curve = new Float32Array(512).map((_, i) => Math.tanh((i / 256 - 1) * (1 + val('drive') / 10)));
    nodes.wet.gain.setTargetAtTime(val('space') / 100, t, .05) };
  box.addEventListener('knob', apply);
  btn.addEventListener('click', e => { e.preventDefault();
    if (nodes) { clearInterval(step); nodes.out.gain.setTargetAtTime(0, AC.currentTime, .1); const n = nodes; setTimeout(() => n.oscs.forEach(o => o.stop()), 400); nodes = null; btn.firstChild.textContent = 'Play sound'; return }
    audio(); const out = AC.createGain(); out.gain.value = .0; out.connect(master);
    const f = AC.createBiquadFilter(); f.type = 'lowpass'; const ws = AC.createWaveShaper(); const amp = AC.createGain(); amp.gain.value = 0;
    const dl = AC.createDelay(1); dl.delayTime.value = .32; const fb = AC.createGain(); fb.gain.value = .45; const wet = AC.createGain();
    const oscs = [-7, 0, 7].map(d => { const o = AC.createOscillator(); o.type = 'sawtooth'; o.detune.value = d; o.connect(f); o.start(); return o });
    f.connect(ws); ws.connect(amp); amp.connect(out); amp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(out);
    out.gain.setTargetAtTime(.35, AC.currentTime, .1);
    nodes = { f, ws, wet, out, oscs }; apply(); btn.firstChild.textContent = 'Stop';
    const notes = [45, 45, 57, 45, 48, 45, 52, 55]; let i = 0;
    const tick = () => { const t = AC.currentTime, n = notes[i++ % 8], hz = 440 * Math.pow(2, (n - 69) / 12); oscs.forEach(o => o.frequency.setValueAtTime(hz, t)); amp.gain.cancelScheduledValues(t); amp.gain.setValueAtTime(0, t); amp.gain.linearRampToValueAtTime(.6, t + .01); amp.gain.exponentialRampToValueAtTime(.05, t + .2) };
    tick(); step = setInterval(tick, 230) });
});

/* video sound & play/pause toggles (auto-mute sibling videos when unmuting one) */
document.querySelectorAll('[data-snd]').forEach(b => b.addEventListener('click', e => {
  e.preventDefault();
  const v = document.getElementById(b.dataset.snd);
  if (!v) return;
  const unmuting = v.muted;
  if (unmuting) {
    document.querySelectorAll('[data-snd]').forEach(other => {
      if (other === b) return;
      const ov = document.getElementById(other.dataset.snd);
      if (ov && !ov.muted) {
        ov.muted = true;
        const ol = other.querySelector('[data-lbl]') || other.firstChild;
        if (ol) ol.textContent = 'Sound on';
      }
    });
  }
  v.muted = !v.muted;
  if (v.paused) v.play();
  const label = b.querySelector('[data-lbl]') || b.firstChild;
  if (label) label.textContent = v.muted ? 'Sound on' : 'Mute';
}));
document.querySelectorAll('[data-vplay]').forEach(b => b.addEventListener('click', e => {
  e.preventDefault();
  const v = document.getElementById(b.dataset.vplay);
  if (!v) return;
  if (v.paused) { v.play(); b.textContent = 'Pause'; }
  else { v.pause(); b.textContent = 'Play'; }
}));

/* tutorial nav highlight */
const tnav = document.querySelectorAll('.tut-nav a');
if (tnav.length) { const tio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) tnav.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)) }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('.tstep').forEach(s => tio.observe(s));
  tnav.forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = document.querySelector(a.getAttribute('href')); window.lenis ? lenis.scrollTo(t, { offset: -100 }) : t.scrollIntoView({ behavior: 'smooth' }) })) }
