(()=>{
 const $=q=>document.querySelector(q);
 const hero=$('header.hero'), list=$('.tabs .tablist');
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 if (!hero || !list) return;
 const tabs=Array.from(list.querySelectorAll('[data-tab]'));
 const menu=$('#show-menu'), pop=$('#shelf-list');
 const open=v=>{
   menu.setAttribute('aria-expanded',String(v));pop.hidden=!v;
   if(v) pop.querySelector('[aria-current]')?.focus({preventScroll:true});
 };
 function mark(){
   const tab=tabs.find(t=>t.getAttribute('aria-selected')==='true');
   if(!tab)return;
   const keys=innerWidth<360?['web','book','video']:
     innerWidth<470?['web','book','video','bm']:
     innerWidth<610?['web','book','video','prop','bm']:
     innerWidth<750?['web','book','video','prop','press','pilot','bm']:
     innerWidth<=930?['web','book','video','prop','press','pilot','bm','act']:[];
   if(keys.length&&!keys.includes(tab.dataset.tab))keys[keys.length-1]=tab.dataset.tab;
   tabs.forEach(t=>{
     t.tabIndex=t===tab?0:-1;
     t.classList.toggle('shelf-overflow',keys.length>0&&!keys.includes(t.dataset.tab));
   });
   for(const a of document.querySelectorAll('.shelf-map [data-open]')){
     if(a.dataset.open===tab.dataset.tab)a.setAttribute('aria-current','page');
     else a.removeAttribute('aria-current');
   }
   const r=tab.getBoundingClientRect(), box=list.getBoundingClientRect();
   if(r.left<box.left||r.right>box.right)list.scrollTo({left:list.scrollLeft+(r.left+r.right-box.left-box.right)/2,behavior:'instant'});
 }
 menu.addEventListener('click',()=>open(pop.hidden));
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!pop.hidden){e.preventDefault();open(false);menu.focus({preventScroll:true});return}
   if(!tabs.includes(e.target))return;
   const i=tabs.indexOf(e.target),n=tabs.length;
   const next={ArrowRight:(i+1)%n,ArrowLeft:(i-1+n)%n,Home:0,End:n-1}[e.key];
   if(typeof next!=='number')return;
   e.preventDefault();tabs[next].click();mark();tabs[next].focus({preventScroll:true});
 });
 document.addEventListener('click',e=>{
   if(!pop.hidden && !menu.contains(e.target))open(false);
   const a=e.target.closest('a[data-open],a[data-go]');
   if(!a||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   const key=a.dataset.open||a.dataset.go;
   const tab=tabs.find(t=>t.dataset.tab===key);
   if(!tab)return;
   e.preventDefault();
   if(key==='book')$('#heroBook').click();
   else tab.click();
   mark();tab.focus({preventScroll:true});
 });
 document.addEventListener('focusin',e=>{if(!pop.hidden&&!pop.contains(e.target)&&!menu.contains(e.target))open(false)});
 list.addEventListener('click',e=>{
   if(e.target.closest('[data-tab="book"]') && $('#book-booklet').hidden)$('#p-book [data-sub="booklet"]').click();
 },true);
 new MutationObserver(mark).observe(list,{attributes:true,subtree:true,attributeFilter:['aria-selected']});
 window.addEventListener('resize',()=>{mark();if(!menu.offsetWidth)open(false)});
 mark();document.fonts?.ready.then(mark);
 const deck=$('.shelf-welcome'), film=$('#student-tour');
 if(!deck || !film || !window.IntersectionObserver)return;
 let seen=false;
 const sync=()=>{
   const active=seen&&!document.hidden&&(!reduce.matches||hero.dataset.motion==='on')&&!hero.classList.contains('story-still')&&
     !$('#p-web').hidden&&!$('dialog[open],#loopPlayer:not([hidden])')&&!navigator.connection?.saveData;
   deck.classList.toggle('is-reading',active);
   if(active && !hero.hasAttribute('data-feature-active')){film.muted=true;film.play().catch(()=>{});}
   else film.pause();
 };
 new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;sync()},{rootMargin:'-48px 0px 0px'}).observe(deck);
 const observer=new MutationObserver(sync);
 for (const item of document.querySelectorAll('header.hero,#p-web,dialog,#loopPlayer'))
   observer.observe(item,{attributes:true,attributeFilter:['hidden','open','class','data-feature-active']});
 document.addEventListener('visibilitychange',sync);
 reduce.addEventListener?.('change',sync);
})();
