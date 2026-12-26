(() => {
  const stops = [
    ['✧','School foundations','FIRST CHAPTER','A foundation in problem solving, curiosity, and technology. Customize this milestone with details you are comfortable making public.'],
    ['⌘','Cyber Security','NEXT CHAPTER','Exploring cybersecurity, web security, OSINT, threat analysis, and application security.'],
    ['⚗','Hands-on learning','PRACTICAL CHAPTER','Hands-on projects with Node.js, Express.js, IoT, and embedded systems.'],
    ['◈','Professional development','EXPERIENCE CHAPTER','Learning through collaborative projects, research, communication, and development.'],
    ['☆','Advanced study & building','CURRENT CHAPTER','Continuing to explore cybersecurity, secure development, and AI-based platforms.']
  ];
  views.about = () => `<section class="hero scene"><div class="eyebrow">03 · The Great Hall</div><h2>About Me</h2><p>Hello, I’m Sayyad Rameez Sufiyan — you can call me Sufi. This is my corner of the castle: a space for exploring technology, turning ideas into projects, and learning along the way.</p><div class="traits"><span><b>✧</b> Problem solver</span><span><b>◇</b> Creative thinker</span><span><b>⌘</b> Lifelong learner</span><span><b>✦</b> Tech enthusiast</span></div><div class="hall-actions">${button('Explore my journey','journey')}<button class="button lumos-switch" aria-pressed="false">✦ Lumos</button></div></section><aside class="hall-caption">A little curiosity.<br>A world of possibilities.<small>WELCOME TO THE GREAT HALL</small></aside>`;
  views.journey = () => `<section class="enchanted-map scene"><div class="eyebrow">06 · The Marauder’s Map</div><h2>My Journey</h2><p class="map-intro">Every step has shaped me.</p><div class="map-route" aria-label="Journey milestones"><span class="map-traveler" aria-hidden="true">✧</span>${stops.map((s,i)=>`<button class="map-stop" data-stop="${i}" aria-pressed="${i===0}" aria-controls="map-detail"><span class="map-symbol" aria-hidden="true">${s[0]}</span><strong>${s[1]}</strong><small>${s[2]}</small></button>`).join('')}</div><div class="map-detail" id="map-detail" role="status"><h3>${stops[0][1]}</h3><p>${stops[0][3]}</p></div><div class="map-bottom"><p>“I solemnly swear that I am up to something creative.”</p><button class="button map-next">Follow the footsteps <span>→</span></button></div></section>`;
  function wire() {
    const lumos = document.querySelector('.lumos-switch');
    if(lumos)lumos.onclick=()=>{const on=document.body.classList.toggle('lumos');lumos.setAttribute('aria-pressed',String(on));lumos.textContent=on?'✦ Nox':'✦ Lumos'};
    const map = document.querySelector('.enchanted-map');if(!map)return;
    let active=0;
    function select(index){active=index;map.querySelectorAll('[data-stop]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));const detail=map.querySelector('#map-detail');detail.querySelector('h3').textContent=stops[index][1];detail.querySelector('p').textContent=stops[index][3];}
    map.querySelectorAll('[data-stop]').forEach(b=>b.onclick=()=>select(Number(b.dataset.stop)));
    map.querySelector('.map-next').onclick=()=>select((active+1)%stops.length);
  }
  new MutationObserver(wire).observe(document.querySelector('#main'),{childList:true});
  render();wire();
})();

