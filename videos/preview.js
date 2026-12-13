(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const base = new URL('preview/',document.currentScript.src);
  const panel = $('#p-video'), main = $('#vp'), sound = $('#vpSound');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const touch = matchMedia('(hover:none) and (pointer:coarse)');
  const network = navigator.connection;
  const quiet = () => reduce.matches || !!network?.saveData || /^(slow-)?2g$/.test(network?.effectiveType || '');
  const blocked = () => document.hidden || panel?.hidden || !!$('dialog[open],#loopPlayer:not([hidden])');
  const cards = '.vplay[data-v],.older-play[data-v],#sections .card[data-w],.hero-art[data-w]';
  const surface = card => card.matches('.hero-art') ? card : card.querySelector('.th,.older-shot,.shot');
  const root = panel || $('#sections');
  if (!root || !('IntersectionObserver' in window)) return;

  // The visible full-size player is the only element allowed to play audio.
  // A manual pause, unmute, selection or natural end takes it out of auto mode.
  let auto = true, visible = false, wasVisible = false, mutedByUs = false;
  let active = null, pending = null, delay, retry, ignorePause = false;
  function syncSound() {
    if (sound) sound.hidden = main.paused || (!main.muted && main.volume > 0);
  }
  function pauseMain() {
    if (!main || main.paused) return;
    ignorePause = true;
    main.pause();
    syncSound();
  }
  function syncMain() {
    if (!main) return;
    clearTimeout(retry);
    if (blocked() || (wasVisible && !visible) || (auto && quiet())) {
      if (!main.matches(':fullscreen') && document.pictureInPictureElement!==main) pauseMain();
      return;
    }
    if (!auto || !visible || active || !main.paused || main.ended) return;
    retry = setTimeout(() => {
      if (blocked() || quiet() || !auto || !visible || active || !main.paused) return;
      mutedByUs = true;
      main.muted = true;
      main.play().catch(() => syncSound());
    },120);
  }
  if (main) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= (visible ? .1 : .38);
      if (visible) wasVisible = true;
      syncMain();
    },{threshold:[0,.1,.38,.9],rootMargin:'-48px 0px 0px'}).observe(main);
    main.addEventListener('bookie:select', () => {
      auto = false;
      wasVisible = visible;
      cancelPreview(false);
      if (mutedByUs) main.muted = false;
      mutedByUs = false;
    });
    main.addEventListener('pause', () => {
      if (!ignorePause && !blocked() && visible && !main.ended && main.paused) auto=false;
      ignorePause=false;
      syncSound();
    });
    main.addEventListener('ended', () => { auto=false; syncSound(); });
    main.addEventListener('play', () => {
      if (!main.muted) auto=false;
      if (blocked()) { pauseMain(); return; }
      cancelPreview(false);
      syncSound();
    });
    main.addEventListener('volumechange', () => {
      if (!main.muted) { auto=false; mutedByUs=false; }
      syncSound();
    });
    sound.addEventListener('click', () => {
      auto=false; mutedByUs=false;
      if (!main.volume) main.volume=1;
      main.muted=false;
      main.play().catch(syncSound);
      syncSound();
    });
  }

  // One silent, short media file at a time. No hidden full-length players.
  const seen = new WeakSet();
  function cancelPreview(resume=true) {
    clearTimeout(delay);
    pending=null;
    if (!active) return;
    const {video,wrap}=active;
    active=null;
    video.pause();video.removeAttribute('src');video.load();
    wrap.remove();
    if (resume) syncMain();
  }
  function eligible(card) {
    if (blocked() || quiet() || !card?.isConnected || !card.getClientRects().length) return false;
    if (main && !main.paused && !auto) return false;
    const rect=surface(card)?.getBoundingClientRect();
    return !!rect && rect.bottom>55 && rect.top<innerHeight && rect.right>0 && rect.left<innerWidth;
  }
  function preview(card) {
    pending=null;
    if (!eligible(card)) return;
    const id=card.dataset.v || card.dataset.w;
    if (!/^[a-z0-9-]+$/.test(id)) return;
    if (main && auto) pauseMain();
    const host=surface(card);
    const wrap=document.createElement('span');
    const video=document.createElement('video');
    wrap.className='bk-preview';
    wrap.setAttribute('aria-hidden','true');
    video.defaultMuted=true;video.muted=true;video.playsInline=true;
    video.disablePictureInPicture=true;video.disableRemotePlayback=true;
    video.tabIndex=-1;
    wrap.append(video);host.append(wrap);
    active={card,video,wrap};
    const finish=()=>{ if (active?.video===video) cancelPreview(); };
    video.onended=finish;video.onerror=finish;
    video.onplaying=()=>{
      if (active?.video!==video) return;
      if (!eligible(card)) {finish();return;}
      wrap.classList.add('is-playing');
      seen.add(card);
    };
    video.ontimeupdate=()=>wrap.style.setProperty('--played',String(Math.min(1,video.currentTime/4.5)));
    video.src = new URL(id+'.mp4?v=261214a',base).href;
    video.play().catch(finish);
  }
  function cue(card) {
    if (pending===card || active?.card===card || !eligible(card)) return;
    cancelPreview();
    pending=card;
    delay=setTimeout(()=>preview(card),170);
  }
  function release(card) {
    if (card && (pending===card || active?.card===card)) cancelPreview();
  }
  document.addEventListener('pointerover', e => {
    if (e.pointerType==='touch') return;
    const card=e.target.closest(cards);
    if (card && !card.contains(e.relatedTarget)) cue(card);
  });
  document.addEventListener('pointerout', e => {
    if (e.pointerType==='touch') return;
    const card=e.target.closest(cards);
    if (card && !card.contains(e.relatedTarget)) release(card);
  });
  document.addEventListener('focusin',e=>{
    const card=e.target.closest(cards);
    if (card?.matches(':focus-visible')) cue(card);
  });
  document.addEventListener('focusout',e=>release(e.target.closest(cards)));
  document.addEventListener('click',e=>{
    if (e.target.closest(cards)) cancelPreview(false);
  },true);

  // Show one silent scene after the first pair of blinks in the film library.
  const art = $('.hero-art[data-w="mainfilm"]');
  if (art) {
    const hero=art.closest('.hero');
    const reduced=()=>hero.classList.contains('story-still');
    new MutationObserver(()=>{if(reduced())release(art)}).observe(hero,{attributes:true,attributeFilter:['class']});
    setTimeout(()=>{
      if(reduced()||quiet()||active||pending||seen.has(art)||blocked())return;
      const r=art.getBoundingClientRect();
      if(r.top>=0&&r.bottom<=innerHeight)cue(art);
    },3000);
  }
  // On touch screens preview only the most central card after scrolling settles.
  // Each thumbnail is previewed at most once, not every time a row drifts by.
  let idle;
  function scan() {
    clearTimeout(idle);
    const current=active?.card || pending;
    if (current && !eligible(current)) cancelPreview();
    if (!touch.matches || blocked() || quiet()) return;
    idle=setTimeout(()=>{
      if (blocked() || quiet() || active || pending || (main && (!main.paused || visible))) return;
      let best=null,distance=innerHeight*.27;
      for (const card of root.querySelectorAll(cards)) {
        const b=surface(card)?.getBoundingClientRect();
        if (!b?.height || b.top<48 || b.bottom>innerHeight || b.left<0 || b.right>innerWidth) continue;
        const d=Math.abs((b.top+b.bottom-innerHeight)*.5)+Math.abs((b.left+b.right-innerWidth)*.13);
        if (d<distance) {distance=d;best=card;}
      }
      if (best && !seen.has(best)) cue(best);
    },300);
  }
  function update() {
    if (blocked() || quiet()) cancelPreview(false);
    syncMain();scan();
  }
  const watch=new MutationObserver(update);
  document.querySelectorAll('#p-video,#loopPlayer,dialog').forEach(el=>
    watch.observe(el,{attributes:true,attributeFilter:['open','hidden']}));
  if (!panel) watch.observe(root,{childList:true});
  window.addEventListener('scroll',scan,{passive:true,capture:true});
  window.addEventListener('resize',scan,{passive:true});
  window.addEventListener('pagehide',()=>{cancelPreview(false);pauseMain()});
  document.addEventListener('visibilitychange',update);
  reduce.addEventListener?.('change',update);
  network?.addEventListener?.('change',update);
  update();
})();
