(() => {
  const mouse = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Native cursors remain responsive, including inside modal dialogs.
  const art = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><defs><radialGradient id="g"><stop stop-color="#fffbe2"/><stop offset=".3" stop-color="#ffe5a3" stop-opacity=".9"/><stop offset="1" stop-color="#f5b84d" stop-opacity="0"/></radialGradient><linearGradient id="w" x2="1" y2="1"><stop stop-color="#edcf91"/><stop offset=".4" stop-color="#96602e"/><stop offset="1" stop-color="#302019"/></linearGradient></defs><circle cx="8" cy="8" r="8" fill="url(#g)"/><path d="M9 9L39 35Q43 40 39 42Q37 43 34 39Z" fill="url(#w)" stroke="#211711" stroke-width="1"/><path d="M29 31L33 28M32 35L37 31M35 38L40 35" stroke="#cfaa65" stroke-width="1.3"/><path d="M8 2V14M2 8H14" stroke="#fff4ca" stroke-width="1"/><circle cx="8" cy="8" r="2" fill="#fffdf0"/></svg>`;
  const style = document.createElement('style');
  style.textContent = `@media(any-hover:hover) and (any-pointer:fine){html,body,body *{cursor:url("data:image/svg+xml,${encodeURIComponent(art)}") 8 8, auto!important}body input,body textarea,body [contenteditable="true"]{cursor:text!important}}.wand-magic{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none!important;z-index:2147483647;border:0;margin:0;padding:0;background:transparent}`;
  document.head.append(style);
  const canvas = document.createElement('canvas');
  canvas.className = 'wand-magic';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let particles = [], frame = 0, previous = 0, lastTrail = 0;
  function resize() {
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * scale; canvas.height = innerHeight * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }
  function clear() {
    cancelAnimationFrame(frame); frame = 0; previous = 0; particles = [];
    ctx.clearRect(0, 0, innerWidth, innerHeight);
  }
  function draw(time) {
    const dt = previous ? Math.min((time - previous) / 1000, .035) : .016;
    previous = time; ctx.clearRect(0, 0, innerWidth, innerHeight);
    particles = particles.filter(p => p.life > 0);
    for (const p of particles) {
      p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 22 * dt;
      const opacity = Math.max(0, p.life / p.max);
      ctx.globalAlpha = opacity; ctx.strokeStyle = ctx.fillStyle = p.color;
      ctx.shadowBlur = 9; ctx.shadowColor = p.color;
      const r = p.size * opacity;
      ctx.beginPath(); ctx.moveTo(p.x-r*2,p.y);ctx.lineTo(p.x+r*2,p.y);
      ctx.moveTo(p.x,p.y-r*2);ctx.lineTo(p.x,p.y+r*2);ctx.lineWidth=.8;ctx.stroke();
      ctx.beginPath();ctx.arc(p.x,p.y,Math.max(.3,r*.5),0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    if (particles.length) frame = requestAnimationFrame(draw);
    else { frame = 0; previous = 0; }
  }
  function cast(e, burst) {
    if (!mouse.matches || reduced.matches || e.pointerType !== 'mouse') return;
    if (e.target.closest('input,textarea,[contenteditable="true"]')) return;
    const host = e.target.closest('dialog[open]') || document.body;
    if (canvas.parentNode !== host) host.append(canvas);
    const count = burst ? 28 : 2;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 35 + Math.random() * 125 : 5 + Math.random() * 22;
      const life = burst ? .5 + Math.random() * .5 : .3 + Math.random() * .35;
      particles.push({x:e.clientX,y:e.clientY,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
        life,max:life,size:burst ? 1+Math.random()*2 : .6+Math.random(),color:['#ffe8af','#dcb365','#fff9e5','#b7dfff'][Math.floor(Math.random()*4)]});
    }
    particles = particles.slice(-180);
    if (!frame) frame = requestAnimationFrame(draw);
  }
  document.addEventListener('pointermove', e => {
    const now = performance.now(); if (now - lastTrail < 22) return;
    lastTrail = now; cast(e, false);
  }, {passive:true});
  document.addEventListener('pointerdown', e => { if (e.button === 0) cast(e, true); }, {passive:true});
  window.addEventListener('resize', resize);
  window.addEventListener('blur', clear);
  document.addEventListener('visibilitychange', () => { if (document.hidden) clear(); });
  reduced.addEventListener('change', clear); mouse.addEventListener('change', clear);
  resize();
})();
