// One inline player shared by the resource page and the screening room.
(() => {
  const $ = q => document.querySelector(q);
  const film=$('#frontFilm');
  if(!film) return;
  const box=film.closest('.front-cinema'), hero=film.closest('.hero');
  const play=$('#frontPlay'), cover=$('#frontCover'), volume=$('#frontSound');
  const time=$('#frontElapsed'), seek=$('#frontSeek'), expand=$('#frontExpand');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const restricted=()=>reduce.matches||!!navigator.connection?.saveData;
  const modal=()=>!!document.querySelector('dialog[open],#loopPlayer:not([hidden])');
  const hidden=()=>document.hidden||modal();
  let inView=false, stopped=false, denied=false, requested=false, retrying=false, drag=false;
  let pending=0;
  const duration=()=>Number.isFinite(film.duration)&&film.duration>0?film.duration:295;
  const clock=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
  function track(){
    const current=drag?duration()*Number(seek.value)/1000:film.currentTime;
    time.textContent=clock(current);
    if(!drag) seek.value=String(Math.min(1000,Math.round(1000*current/duration())));
    seek.style.setProperty('--done', Number(seek.value)/10+'%');
    seek.setAttribute('aria-valuetext',clock(current)+' / '+clock(duration()));
  }
  function draw(){
    const state=!film.paused && !film.ended;
    hero.toggleAttribute('data-feature-active',state);
    box.classList.toggle('front-playing',state);
    box.classList.toggle('front-silent',film.muted);
    play.title=state?'대표 영상 일시 정지':'대표 영상 재생';
    play.setAttribute('aria-label',play.title);
    volume.querySelector('span').textContent=film.muted?'소리 켜기':'소리 끄기';
    volume.setAttribute('aria-label',volume.textContent.trim());
    cover.hidden=state || !(denied||stopped||restricted()||hero.classList.contains('story-still'));
    cover.querySelector('span').textContent=retrying?'다시 재생':'재생';
  }
  const allowed=()=>inView && !hidden() && !stopped && !denied &&
     (requested || (!restricted() && !hero.classList.contains('story-still')));
  function halt(){
    ++pending;
    if(!film.paused)film.pause();
    draw();
  }
  function start(explicit=false){
    if(explicit){
      requested=true; stopped=denied=false;
      inView=true;
    }
    if(!allowed()||!film.paused)return;
    const request=++pending;
    if(!film.getAttribute('src')||retrying) {
      retrying=false;
      film.preload='auto';
      film.src=film.dataset.film;
    }
    const student=$('#student-tour');
    if(student && !student.paused) student.pause();
    film.play().catch(err=>{
      if(request!==pending || err.name==='AbortError'||hidden())return;
      denied=true;
      if(err.name!=='NotAllowedError') retrying=true;
      draw();
    });
  }
  function sync(){
    if(!allowed())halt();
    else if(film.paused)start();
  }
  function toggle(){
    if(film.paused)start(true);
    else {stopped=true; halt();}
  }
  film.muted=true;
  film.loop=true;
  for(const btn of [play,cover])btn.addEventListener('click',toggle);
  film.addEventListener('click',toggle);
  volume.addEventListener('click',()=>{
    if(film.muted){
      if(!film.volume)film.volume=1;
      film.muted=false;
      if(film.paused)start(true);
    }else film.muted=true;
    draw();
  });
  expand.addEventListener('click',()=>($('#heroFilm')||$('#heroPlay'))?.click());
  seek.addEventListener('input',()=>{drag=true;track();});
  seek.addEventListener('change',()=>{
    if(!film.getAttribute('src'))film.src=film.dataset.film;
    film.currentTime=duration()*Number(seek.value)/1000;
    drag=false;track();
  });
  for(const event of ['durationchange','timeupdate','seeked'])film.addEventListener(event,track);
  film.addEventListener('volumechange',draw);
  film.addEventListener('pause',draw);
  film.addEventListener('play',()=>{ if(!allowed())halt();else draw() });
  film.addEventListener('playing',()=>{
    if(!allowed())return halt();
    box.classList.add('front-ready');draw();
  });
  film.addEventListener('error',()=>{
    if(film.getAttribute('src')){denied=true;retrying=true;draw();}
  });
  film.addEventListener('loadeddata',()=>{box.classList.add('front-ready');track()});
  function visible(ratio){
    const next=ratio>=(inView ? .12 : .36);
    if(next===inView)return;
    inView=next;
    if(!inView&&!film.muted)film.muted=true;
    sync();
  }
  if('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>visible(entry.intersectionRatio),
     {threshold:[0,.12,.36,.75]}).observe(film);
  } else visible(1);
  const gate=new MutationObserver(sync);
  for(const q of document.querySelectorAll('#loopPlayer,dialog'))gate.observe(q,{attributes:true,attributeFilter:['open','hidden']});
  const motion=$('.story-toggle');
  motion?.addEventListener('click',()=>{
    requested=false;
    if(!hero.classList.contains('story-still'))stopped=false;
    sync();
  });
  reduce.addEventListener?.('change',()=>{requested=false;sync()});
  navigator.connection?.addEventListener?.('change',sync);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide',halt);
  window.addEventListener('pageshow',sync);
  // First-page visitors see the complete looping film. Anchor links farther
  // down the page do not request its MP4 until the player is in the viewport.
  const pos=film.getBoundingClientRect();
  if(pos.height>0 && (!location.hash || ['#web','#top'].includes(location.hash))){
    visible(Math.max(0,Math.min(innerHeight,pos.bottom)-Math.max(0,pos.top))/pos.height);
  }
  draw();track();
  for(const link of document.querySelectorAll('.jump-list a:not([data-open])')){
    link.addEventListener('click',event=>{
      const target=document.getElementById(link.hash.slice(1));
      if(!target||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
      event.preventDefault();
      history.replaceState(null,'',link.hash);
      target.setAttribute('tabindex','-1');
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
    });
  }
})();
