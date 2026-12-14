(()=>{
 'use strict';
 const q=s=>document.querySelector(s);
 const back=q('[data-back]');
 if(back){
   back.addEventListener('click',e=>{
     if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     if(typeof turn==='function' && typeof step==='number' && step>0){
       e.preventDefault();turn(step-1);return;
     }
     let prev;
     try{prev=new URL(document.referrer)}catch{return}
     const base=new URL(q('.nav-home').href);
     const local=prev.origin===location.origin&&prev.pathname.startsWith(base.pathname);
     if(local&&prev.pathname!==location.pathname&&history.length>1){
       e.preventDefault();history.back();
     }
   });
 }
 const rail=q('.hub-rail');
 if(!rail)return;
 const rows=Array.from(document.querySelectorAll('.roles .item,aside a[id]'));
 const shortcuts=[...rail.querySelectorAll('.jump')];
 function jumpTo(el,center){
   el.focus({preventScroll:true});
   el.scrollIntoView({block:center?'center':'start',behavior:'instant'});
 }
 function clearMark(){
   for(const r of rows)r.classList.remove('just-back');
 }
 // Give each outgoing link a bookmark in this history entry only.
 for(const link of rows)link.addEventListener('click',event=>{
   if(event.defaultPrevented||event.button||event.ctrlKey||event.shiftKey||event.metaKey||event.altKey)return;
   clearMark();
   history.replaceState({...history.state,backTo:link.id},'','#'+link.id);
 });
 for(const a of shortcuts)a.addEventListener('click',e=>{
   if(e.button||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
   const dest=document.getElementById(a.hash.slice(1));if(!dest)return;
   e.preventDefault();clearMark();
   history.replaceState(null,'',a.hash);
   jumpTo(dest,false);schedule();
 });
 function restore(){
   const row=rows.find(a=>'#'+a.id===location.hash);
   if(!row)return;
   clearMark();row.classList.add('just-back');
   row.focus({preventScroll:true});schedule();
   const box=row.getBoundingClientRect();
   if(box.top<rail.getBoundingClientRect().bottom+6||box.bottom>innerHeight-8)jumpTo(row,true);
 }
 window.addEventListener('pageshow',()=>requestAnimationFrame(()=>requestAnimationFrame(restore)));
 window.addEventListener('hashchange',()=>{clearMark();restore()});
 let raf=0;
 function track(){
   raf=0;
   if(!shortcuts[0].offsetWidth)return;
   const line=rail.getBoundingClientRect().bottom+30;
   let here=shortcuts[0];
   for(const el of shortcuts){
     if(document.getElementById(el.hash.slice(1)).getBoundingClientRect().top<=line)here=el;
   }
   const marked=rows.find(el=>el.classList.contains('just-back'));
   if(marked && marked.getBoundingClientRect().bottom>line && marked.getBoundingClientRect().top<innerHeight-12){
     const group=marked.closest('section,aside');
     here=shortcuts.find(a=>a.hash==='#'+group.id)||here;
   }else if(document.documentElement.scrollHeight<=innerHeight+scrollY+2){
     const selected=document.getElementById(location.hash.slice(1));
     const group=selected&&selected.closest('section,aside');
     here=shortcuts.find(a=>group && group.getBoundingClientRect().bottom>line+30 && a.hash==='#'+group.id)||shortcuts.at(-1);
   }
   for(const el of shortcuts){
     const active=el===here;el.classList.toggle('is-here',active);
     if(active)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current');
   }
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(track)}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);track();
})();
