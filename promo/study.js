(()=>{
 const $=s=>document.querySelector(s),buttons=Array.from(document.querySelectorAll('.lab-list button')),panels=Array.from(document.querySelectorAll('.lab-detail')),menu=$('#lab-select');
 let selected=0;
 function show(i){
  if(i===selected||!panels[i])return;
  selected=i;menu.selectedIndex=i;
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  panels.forEach((p,j)=>p.hidden=i!==j);
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)panels[i].animate([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:255});
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i));menu.onchange=()=>show(menu.selectedIndex);
 if(menu.selectedIndex>0)show(menu.selectedIndex);
 for(const btn of document.querySelectorAll('.lab-scene')){
  btn.addEventListener('click',()=>{
   const el=document.querySelector('[data-zoom][data-src="'+btn.dataset.image+'"]');
   if(el)el.click();
  });
 }
 const dock=$('.lab-floating');
 let pending=false;
 function reflect(){
  pending=false;
  dock.hidden=innerWidth>640 || $('#p-web').hidden || $('.lab-block').getBoundingClientRect().bottom>innerHeight-76 || document.documentElement.scrollHeight-innerHeight-scrollY<345 || !!$('dialog[open],#loopPlayer:not([hidden])');
  if(!dock.hidden){
   // Leave the controls underneath tappable. This also covers anchored navigation.
   const b=dock.getBoundingClientRect();
   for(const x of [b.left+8,innerWidth/2,b.right-8])for(const y of [b.top+3,b.bottom-3]){
    if(document.elementsFromPoint(x,y).some(e=>!dock.contains(e)&&e.closest('a,button,select,input,summary,.lab-trial-note'))){
     dock.hidden=true;return;
    }
   }
  }
 }
 function request(){if(!pending){pending=true;requestAnimationFrame(reflect)}}
 for(const el of document.querySelectorAll('#p-web,dialog,#loopPlayer'))new MutationObserver(request).observe(el,{attributes:true,attributeFilter:['hidden','open']});
 window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request);reflect();
})();
