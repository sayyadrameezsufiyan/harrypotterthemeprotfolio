(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function decorate() {
    const letter = document.querySelector('.invitation');
    if (!letter || letter.dataset.enchanted) return;
    letter.dataset.enchanted = 'true';
    for (const position of ['one','two','three']) {
      const star = document.createElement('span');star.className = 'letter-star '+position;
      star.textContent = '✧';star.setAttribute('aria-hidden','true');letter.append(star);
    }
    const oldSeal = letter.querySelector('.seal');
    const seal = document.createElement('button');seal.className='seal';seal.type='button';seal.textContent='S';
    seal.setAttribute('aria-label','Enchant the invitation seal');oldSeal.replaceWith(seal);
    const hint = document.createElement('div');hint.className='seal-hint';hint.textContent='Touch the seal. Discover a little magic.';hint.setAttribute('role','status');seal.after(hint);
    const layer = document.createElement('div');layer.className='letter-spell';layer.setAttribute('aria-hidden','true');letter.append(layer);
    seal.addEventListener('click',()=>{
      hint.textContent='Your adventure awaits, traveler.';
      if (reduced.matches) return;
      layer.replaceChildren();
      for(let i=0;i<18;i++){
        const mote=document.createElement('span');mote.className='letter-mote';mote.textContent=i%3?'✧':'✦';
        const angle=i/18*Math.PI*2;const radius=60+Math.random()*100;
        mote.style.setProperty('--dx',Math.cos(angle)*radius+'px');mote.style.setProperty('--dy',Math.sin(angle)*radius-60+'px');
        mote.style.left=seal.offsetLeft+seal.offsetWidth/2+'px';mote.style.top=seal.offsetTop+seal.offsetHeight/2+'px';
        layer.append(mote);mote.addEventListener('animationend',()=>mote.remove(),{once:true});
      }
    });
    letter.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||reduced.matches)return;
      const box=letter.getBoundingClientRect();const x=(e.clientX-box.left)/box.width;const y=(e.clientY-box.top)/box.height;
      letter.style.setProperty('--tilt-x',(y-.5)*-4+'deg');letter.style.setProperty('--tilt-y',(x-.5)*5+'deg');
      letter.style.setProperty('--light-x',x*100+'%');letter.style.setProperty('--light-y',y*100+'%');
    });
    letter.addEventListener('pointerleave',()=>{letter.style.setProperty('--tilt-x','0deg');letter.style.setProperty('--tilt-y','0deg')});
  }
  new MutationObserver(decorate).observe(document.querySelector('#main'),{childList:true});
  decorate();
})();
