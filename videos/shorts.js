/* 부기 숏폼. 홍보 자료실과 상영관이 같은 재생기와 대사를 사용합니다. */
(() => {
  'use strict';
  const films=[{"key":"tinyguest","title":"책에서 누가 이사 왔다!","feature":"부기월드 내 방","style":"클레이","portrait":true,"to":"student parent","topic":"부기월드 내 방 · 새 식구를 어디에 둘까?","group":"부기 숏폼","script":[[0.0,"어? 내 방에 누가 이사 왔어!"],[2.792,"누군데? 나도 아는 애야?"],[5.417,"부기에서 선물 상자를 열었더니,"],[7.875,"우리가 읽은 책에 나온 그 친구야!"],[10.583,"잠깐, 곰도 데려온 건 아니지?"],[13.75,"새 식구를 어디에 둘까?"]],"src":"classroom/tinyguest.mp4","cover":"classroom/tinyguest.jpg","size":11.3,"dur":16.0},{"key":"hushbear","title":"곰의 비밀을 들은 사람","feature":"낱말 뜻 보기","style":"그림책 추리","portrait":true,"to":"student teacher","topic":"낱말 뜻 보기 · 친구에게 살짝 속삭여 봐!","group":"부기 숏폼","script":[[0.0,"곰이 귓속말을 했대!"],[2.125,"근데 속삭인다는 게 뭐야?"],[4.375,"부기에서 이 낱말을 눌러 봐."],[6.792,"남이 못 듣게 작은 목소리로 말해요."],[9.375,"아, 그럼 나도 비밀 하나 알려 줄게."],[12.542,"어제 네 푸딩, 내가 먹었어."],[15.042,"친구에게 살짝 속삭여 봐!"]],"src":"classroom/hushbear.mp4","cover":"classroom/hushbear.jpg","size":11.9,"dur":17.2917},{"key":"redwind","title":"빨간 외투의 비밀","feature":"장면 색칠하기","style":"색연필","portrait":true,"to":"student teacher","topic":"장면 색칠하기 · 네가 고른 색은?","group":"부기 숏폼","script":[[0.0,"이 그림에서 제일 추운 사람은?"],[2.5,"저 아저씨! 벌벌 떨고 있잖아."],[6.167,"그럼 부기에서 색을 좀 빌리자."],[8.583,"빨간 외투를 입혀 주면 어때?"],[11.292,"이제 바람이 아무리 불어도 안 벗겠다!"],[14.167,"네가 고른 색은?"]],"src":"classroom/redwind.mp4","cover":"classroom/redwind.jpg","size":8.3,"dur":16.4167},{"key":"platebook","title":"식당에 곰이 나타났다","feature":"소리로 읽기","style":"클레이","portrait":true,"to":"parent student","topic":"소리로 읽기 · 오늘은 누가 읽어 줄까?","group":"부기 숏폼","script":[[0.0,"여기 식당인데, 웬 곰이야?"],[3.042,"아빠, 책에서 나온 곰이야."],[5.542,"부기에서 읽어 주기를 눌러 봐."],[7.833,"밥 나올 때까지 한 쪽만 읽자."],[10.25,"아빠가 아까도 한 쪽만 그랬잖아!"],[13.083,"오늘은 누가 읽어 줄까?"]],"src":"classroom/platebook.mp4","cover":"classroom/platebook.jpg","size":12.7,"dur":15.3333},{"key":"dearsun","title":"해님에게 딱 하나만 묻자","feature":"인물과 대화하기","style":"클레이","portrait":true,"to":"student teacher","topic":"인물과 대화하기 · 너라면 무슨 말을 걸까?","group":"부기 숏폼","script":[[0.0,"해님아, 잠깐만!"],[2.083,"왜 힘자랑 대신 내기를 하자고 했어?"],[4.917,"부기에서 책 속 해님에게 물어봤어요."],[7.5,"어? 해님이 나한테 도로 물어보네?"],[10.583,"바람이 세게 불면, 외투를 더 꼭 잡겠지!"],[14.167,"너라면 무슨 말을 걸까?"]],"src":"classroom/dearsun.mp4","cover":"classroom/dearsun.jpg","size":10.8,"dur":16.4167},{"key":"twolines","title":"한 장에 숨어 있는 두 이야기","feature":"번역 나란히 보기","style":"인형극","portrait":true,"to":"teacher student","topic":"번역 나란히 보기 · 같은 문장을 찾아봐!","group":"부기 숏폼","script":[[0.0,"우리, 같은 책 읽는 거 맞아?"],[2.542,"나는 베트남어로 읽고 있거든."],[4.917,"부기에서 나란히 보기를 누르면,"],[7.375,"여기 3번이랑, 저기 3번이랑 똑같아!"],[10.792,"아, 너도 곰이 속삭이는 데까지 읽었구나!"],[14.083,"같은 문장을 찾아봐!"]],"src":"classroom/twolines.mp4","cover":"classroom/twolines.jpg","size":7.4,"dur":16.3333},{"key":"waitword","title":"아빠, 아직 멀었어?","feature":"내 낱말장","style":"달리기 만화","portrait":true,"to":"parent student","topic":"내 낱말장 · 다음 문제는 누가 낼까?","group":"부기 숏폼","script":[[0.0,"아빠, 우리 언제 도착해?"],[2.708,"그럼 아빠가 문제 하나 낼까?"],[4.792,"부기 낱말장에 있는 걸로 내 줘."],[7.25,"도착하다. 무슨 뜻일까요?"],[10.292,"가려던 곳에 닿다!"],[12.208,"그런데 아빠, 우리 아직 멀었어?"],[15.042,"다음 문제는 누가 낼까?"]],"src":"classroom/waitword.mp4","cover":"classroom/waitword.jpg","size":11.8,"dur":17.2917},{"key":"stampmail","title":"도장이 먼저 도착했어요","feature":"선생님 한마디","style":"교실 편지","portrait":true,"to":"teacher student","topic":"선생님 한마디 · 도장 옆에 어떤 말을 쓸까?","group":"부기 숏폼","script":[[0.0,"선생님, 제 글 읽어 보셨어요?"],[2.833,"그럼. 부기에 답장도 남겼는데?"],[5.75,"어디요? 아, 내 활동!"],[8.542,"와, 참 잘했어요 도장이다!"],[11.417,"도장 옆에 쓴 말도 읽어 줄래?"],[13.625,"까닭을 덧붙여 써서 장면이 더 잘 보여요."],[17.0,"도장 옆에 어떤 말을 쓸까?"]],"src":"classroom/stampmail.mp4","cover":"classroom/stampmail.jpg","size":10.0,"dur":19.25},{"key":"emptypost","title":"편지가 도착할 집이 없다!","feature":"이야기 공방","style":"종이 공작","portrait":true,"to":"student teacher","topic":"이야기 공방 · 다음 장에는 뭘 그릴까?","group":"부기 숏폼","script":[[0.0,"편지가 길을 잃었어!"],[2.083,"편지 받을 집을 안 그렸잖아."],[4.583,"부기 이야기 공방에서 그림을 넣자."],[7.583,"여기, 이 문단 바로 밑에!"],[10.167,"됐다! 해가 제일 먼저 뜨는 집이야."],[13.208,"다음 장에는 뭘 그릴까?"]],"src":"classroom/emptypost.mp4","cover":"classroom/emptypost.jpg","size":8.5,"dur":15.4583},{"key":"lionwater","title":"사자도 멧돼지도 놓친 한 모금","feature":"고민으로 수업 짜기","style":"교실 토론","portrait":true,"to":"teacher","topic":"고민으로 수업 짜기 · 우리 반이라면 어떻게 할까?","group":"부기 숏폼","script":[[0.0,"한 친구만 말하는 모둠, 어떻게 하죠?"],[2.792,"부기에서 비슷한 고민을 골라 봤어요."],[5.625,"사자와 멧돼지가 물을 두고 싸운대요."],[8.333,"둘 다 물을 마시려면 어떻게 해야 할까?"],[11.417,"싸우는 동안 제가 먼저 마실래요!"],[14.292,"우리 반이라면 어떻게 할까?"]],"src":"classroom/lionwater.mp4","cover":"classroom/lionwater.jpg","size":10.3,"dur":16.5417},{"key":"onestar","title":"별 다섯 개에서 하나를 뺀 이유","feature":"별점과 까닭","style":"클레이","portrait":true,"to":"student teacher","topic":"별점과 까닭 · 너는 별을 몇 개 줄래?","group":"부기 숏폼","script":[[0.0,"잠깐! 별 하나만 빼 줘."],[2.583,"왜? 아까는 다섯 개라며?"],[5.042,"부기에서 별점을 주고, 까닭을 적다가,"],[8.542,"까치한테 미안한 생각이 들었어."],[11.167,"그럼 그 별 하나는 까치한테 줄까?"],[13.958,"너는 별을 몇 개 줄래?"]],"src":"classroom/onestar.mp4","cover":"classroom/onestar.jpg","size":10.9,"dur":16.2083},{"key":"thirdpal","title":"곰한테도 친구가 필요해","feature":"뒷이야기 쓰기","style":"수채화","portrait":true,"to":"student parent teacher","topic":"뒷이야기 쓰기 · 네 결말도 책으로 남겨 봐!","group":"부기 숏폼","script":[[0.0,"이 책 제목, 바꿔도 돼?"],[2.75,"『곰과 두 친구』를 뭐로 바꾸게?"],[5.208,"부기 체험관에서 뒷이야기를 썼거든."],[8.125,"그날부터 곰도 두 친구랑 같이 걸었다."],[11.208,"그럼 이제, 세 친구네!"],[13.583,"네 결말도 책으로 남겨 봐!"]],"src":"classroom/thirdpal.mp4","cover":"classroom/thirdpal.jpg","size":10.3,"dur":15.8333},{"key":"sorry","title":"심심한 사과가 왜 심심해?","topic":"문맥으로 낱말 뜻 찾기","to":"student teacher parent","group":"부기 숏폼","dur":42.75,"script":[[0.0,"심심한 사과? 그럼 내가 사과랑 놀아 줘야 돼?"],[5.0,"그 사과가 그 사과가 아닌데?"],[8.62,"둘 다 심심하다고 하는데, 두 문장을 들어 보자."],[12.38,"비가 와서 놀러 못 나가니 심심해."],[15.44,"약속을 지키지 못해 심심한 사과를 드립니다."],[18.75,"앞은 할 일이 없어 지루하다는 뜻. 뒤는 마음이 깊고 간절하다는 뜻이야."],[24.06,"그럼 내 말로 할래. 어제 약속 못 지켜서 정말 미안해."],[29.0,"부기에서도 밑줄 친 낱말을 눌러 뜻을 살핀 뒤, 문장으로 돌아가 보세요."],[34.5,"자랑했어요. 음, 잘한다고 뽐냈어요!"],[38.81,"오늘 읽은 문장 하나를 네 말로 바꿔 볼래?"]],"cover":"classroom/sorry.jpg?v=261213page","src":"classroom/sorry.mp4?v=261213page","size":21.2},{"key":"shortword","title":"한 낱말에서 멈췄나요?","topic":"밑줄을 누르고 다시 읽기","to":"student parent","group":"부기 숏폼","dur":12.625,"script":[[0.0,"자랑했어요? 그게 뭐지?"],[3.19,"밑줄을 눌러 봐."],[4.88,"아, 잘하는 걸 남한테 말하는 거구나!"],[7.94,"내가 제일 빠르다고!"],[9.81,"이제 무슨 말인지 알겠어!"]],"cover":"classroom/shortword.jpg?v=261213page","src":"classroom/shortword.mp4?v=261213page","size":6.1},{"key":"heart","title":"마음이 머문 한 장면","topic":"오늘의 독서 습관","to":"all","group":"부기 숏폼","dur":15.375,"script":[[0.0,"다 읽었어?"],[1.56,"아뇨. 여기서 자꾸 앞으로 돌아가요."],[5.56,"왜 거기서 멈췄는데?"],[7.62,"저도 느리거든요. 근데 거북이는 자기가 먼저 하자잖아요."],[12.19,"오늘은 그 한 줄로 충분해."]],"cover":"classroom/heart.jpg?v=261213page","src":"classroom/heart.mp4?v=261213page","size":7.5},{"key":"motion","title":"책 읽기, 자꾸 멈추나요?","topic":"아이에게 맞는 도움 고르기","to":"all","group":"부기 숏폼","dur":25.75,"script":[[0.0,"같은 줄을 세 번이나 읽었어."],[2.5,"낱말이 어렵다면 밑줄을 눌러 봐."],[5.25,"전 한국어 문장이 너무 길어요."],[8.0,"같은 번호의 문장을 두 언어로 비교해 볼까?"],[11.19,"읽긴 했는데 뭘 써야 할지 모르겠어."],[14.12,"한 장면만 골라 봐. 왜 거기가 눈에 들어왔어?"],[18.06,"거북이가 먼저 도전한 게 나랑 달라서요."],[21.12,"멈춘 이유가 다르면, 돕는 방법도 달라집니다."]],"cover":"classroom/motion.jpg?v=261213page","src":"classroom/motion.mp4?v=261213page","size":12.3}], icons={"play":"<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"currentColor\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M8 5 19 12 8 19Z\"/><\/svg>","pause":"<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"3.6\" aria-hidden=\"true\"><path d=\"M8 6v12m8-12v12\"/><\/svg>","text":"<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M4 5h16v12H9l-5 4Zm4 4h8m-8 4h5\"/><\/svg>"};
  const byKey=new Map(films.map(f=>[f.key,f]));
  const root=new URL('./',document.currentScript.src);
  const $=id=>document.getElementById('short'+id);
  const box=$('Player'), video=$('Media'), cue=$('Cue'), info=$('Info'), again=$('Retry');
  const shelf=document.querySelector('#short-films .sf-cards');
  const promo=!!shelf;
  const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let film, order, pos, token=0, anchor, lastCue, oldOverflow, reopening=false, lost=false, hadHistory=false;
  const url=k=>new URL('?series=short#w='+k,root).href;
  const signal=(btn,key)=>btn.setAttribute('aria-pressed',String(key));
  const getLink=k=>document.querySelector('[data-short="'+k+'"]');
  function drawList(){
    if(!shelf)return;
    const length=shelf.scrollWidth-shelf.clientWidth;
    $('Left').disabled=shelf.scrollLeft<=1;
    $('Right').disabled=shelf.scrollLeft>=length-2;
    $('Rail').hidden=length<2;
  }
  function slide(offset){
    const active=[...shelf.children].filter(x=>!x.hidden);
    if(!active.length)return;
    const distance=active[1]?active[1].offsetLeft-active[0].offsetLeft:active[0].offsetWidth;
    const step=Math.max(1,Math.floor(shelf.clientWidth/distance));
    shelf.scrollBy({left:distance*step*offset,behavior:reduce.matches?'instant':'smooth'});
  }
  if(shelf){
    $('Left').onclick=()=>slide(-1);
    $('Right').onclick=()=>slide(1);
    shelf.addEventListener('scroll',drawList,{passive:true});
    window.addEventListener('resize',drawList);
    if(window.ResizeObserver)new ResizeObserver(drawList).observe(shelf);
    for(const chip of document.querySelectorAll('#p-video .vfilter [data-aud]')){
      chip.addEventListener('click',()=>{shelf.scrollLeft=0;requestAnimationFrame(drawList)});
    }
    const hero=document.getElementById('heroShorts');
    hero.addEventListener('click',ev=>{
      if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey||ev.button)return;
      ev.preventDefault();
      document.querySelector('#p-video [data-aud=""]').click();
      shelfHistory.jump(document.getElementById('shorts'));
    });
    drawList();
  }
  function syncToggle(){
    const stopped=video.paused||video.ended;
    const button=$('Toggle');
    button.innerHTML=stopped?icons.play:icons.pause;
    button.title=stopped?'재생':'일시 정지';
    button.setAttribute('aria-label',button.title);
  }
  function failure(){
    lost=true;
    again.hidden=false;
    again.querySelector('span').textContent='다시 재생';
    syncToggle();
  }
  function play(){
    const marker=token;
    again.hidden=true;
    if(lost){lost=false;video.load()}
    video.play().catch(err=>{
      if(!box.open||marker!==token||err.name==='AbortError')return;
      if(err.name==='NotAllowedError'&&!video.muted){
        video.muted=true;
        return play();
      }
      if(err.name==='NotAllowedError'){
        again.querySelector('span').textContent='재생';
        again.hidden=false;
      }else failure();
      syncToggle();
    });
  }
  function transcript(open){
    box.classList.toggle('sf-read',open);
    info.setAttribute('aria-expanded',String(open));
    info.innerHTML=open?icons.play+'영상':icons.text+'대사';
  }
  function highlight(){
    if(!film||!box.open)return;
    let line=-1;
    for(const [start] of film.script){if(start>video.currentTime+.015)break;line++}
    if(line===lastCue)return;
    cue.children[lastCue]?.removeAttribute('aria-current');
    lastCue=line;
    const chosen=cue.children[line];if(!chosen)return;
    chosen.setAttribute('aria-current','true');
    if(cue.clientHeight&&cue.scrollHeight>cue.clientHeight&&!cue.matches(':hover,:focus-within')){
      const rect=chosen.getBoundingClientRect(),frame=cue.getBoundingClientRect();
      if(rect.top<frame.top||rect.bottom>frame.bottom)cue.scrollTop+=rect.top-frame.top-24;
    }
  }
  function setFilm(index){
    ++token;
    pos=(index+order.length)%order.length;
    film=byKey.get(order[pos]);
    video.pause();lost=false;
    const state=history.state?.shortViewer?{...history.state,shortViewer:film.key}:history.state;
    if(state!==history.state||(!promo&&location.hash!=='#w='+film.key)){
      history.replaceState(state,'',promo?location.href:'#w='+film.key);
    }
    box.classList.toggle('sf-wide',!film.portrait);
    $('Name').textContent=film.title;
    $('Label').textContent=[film.feature,film.style].filter(Boolean).join(' · ')||'부기 숏폼';
    const prefix=film.feature+' · ';
    $('Topic').textContent=film.end||(film.topic.startsWith(prefix)?film.topic.slice(prefix.length):film.topic);
    $('Topic').hidden=$('Topic').textContent===$('Label').textContent;
    $('Count').textContent=(pos+1)+' / '+order.length;
    $('Copy').querySelector('span').textContent='링크 복사';
    $('Save').href=new URL(film.src,root);
    $('Save').download='부기_'+film.title.replace(/[<>:"/\\|?*]/g,'')+'.mp4';
    $('Side').scrollTop=0;
    cue.replaceChildren();lastCue=-1;cue.scrollTop=0;
    for(const [start,line] of film.script){
      const el=document.createElement('button'),time=document.createElement('time');
      time.textContent=clock(start);
      el.type='button';el.append(time,document.createTextNode(line));
      el.onclick=()=>{video.currentTime=start;transcript(false);play()};
      cue.append(el);
    }
    transcript(false);
    video.title=film.title;
    video.poster=new URL(film.cover,root);
    video.src=new URL(film.src,root);
    video.loop=$('Loop').getAttribute('aria-pressed')==='true';
    if(document.hidden)reopening=true;
    else play();
    syncToggle();
    highlight();
  }
  function open(key,fromHash=false){
    if(!byKey.has(key))return;
    order=films.map(f=>f.key);
    if(promo){
      const filtered=[...shelf.querySelectorAll('.vcard:not([hidden]) [data-short]')].map(b=>b.dataset.short);
      if(filtered.includes(key))order=filtered;
    }
    if(!box.open){
      anchor=document.activeElement;
      oldOverflow=document.body.style.overflow;
      document.body.style.overflow='hidden';
      hadHistory=!fromHash||!!history.state?.shortViewer;
      if(!fromHash){
        try{
          if(promo)shelfHistory.rememberShort?.();
          history.pushState({...history.state,shortViewer:key},'',location.href);
        }catch{hadHistory=false}
      }
      if(!promo&&document.getElementById('player')?.open)document.getElementById('player').close();
      box.showModal();
      for(const el of document.querySelectorAll('video'))if(el!==video&&!el.paused)el.pause();
      reopening=false;
      signal($('Loop'),false);
      $('Loop').querySelector('span').textContent='이어 보기';
      $('Loop').title='한 편만 반복하기';
    }
    setFilm(order.indexOf(key));
  }
  function close(useHistory=true){
    if(!box.open)return;
    ++token;
    reopening=false;
    video.pause();video.removeAttribute('src');video.removeAttribute('poster');video.load();
    document.body.style.overflow=oldOverflow;
    box.close();
    if(anchor?.isConnected&&anchor!==document.body)anchor.focus({preventScroll:true});
    else if(!promo){
      const target=getLink(film.key)||document.querySelector('#filters [aria-pressed=true]');
      target?.focus({preventScroll:true});
      target?.scrollIntoView({block:'center',behavior:'instant'});
    }
    if(!useHistory)return;
    if(hadHistory&&history.state?.shortViewer)history.back();
    else if(!promo&&location.hash.startsWith('#w='))history.replaceState(null,'',location.pathname+location.search);
  }
  window.addEventListener('popstate',()=>{
    const key=history.state?.shortViewer;
    if(box.open&&!key)close(false);
    else if(promo&&!box.open&&byKey.has(key))open(key,true);
  });
  window.addEventListener('pagehide',()=>{if(box.open)video.pause()});
  document.addEventListener('visibilitychange',()=>{
    if(!box.open)return;
    if(document.hidden){reopening=!video.paused;video.pause()}
    else if(reopening){reopening=false;play()}
  });
  document.addEventListener('click',e=>{
    const card=e.target.closest('[data-short]');
    if(card)open(card.dataset.short);
    if(e.target.closest('#shortStart')){
      const first=shelf?.querySelector('.vcard:not([hidden]) [data-short]');
      if(first)open(first.dataset.short);
    }
  });
  $('Close').onclick=()=>close();
  box.addEventListener('cancel',e=>{e.preventDefault();close()});
  box.addEventListener('click',e=>{if(e.target===box)close()});
  $('Prev').onclick=()=>setFilm(pos-1);
  $('Next').onclick=()=>setFilm(pos+1);
  $('Toggle').onclick=()=>video.paused?play():video.pause();
  again.onclick=play;
  video.addEventListener('volumechange',()=>{$('Sound').hidden=!video.muted&&video.volume>0});
  $('Sound').onclick=()=>{
    video.muted=false;
    if(video.volume===0)video.volume=1;
    if(video.paused)play();
  };
  $('Loop').onclick=()=>{
    video.loop=!video.loop;
    signal($('Loop'),video.loop);
    $('Loop').querySelector('span').textContent=video.loop?'한 편 반복':'이어 보기';
    $('Loop').title=video.loop?'다음 숏폼으로 이어 보기':'한 편만 반복하기';
  };
  info.onclick=()=>transcript(!box.classList.contains('sf-read'));
  $('Copy').onclick=async()=>{
    const link=url(film.key);
    try{await navigator.clipboard.writeText(link);$('Copy').querySelector('span').textContent='복사 완료'}
    catch{window.prompt('이 숏폼 주소를 복사하세요.',link)}
  };
  video.addEventListener('timeupdate',highlight);
  video.addEventListener('error',()=>{if(video.hasAttribute('src')&&box.open)failure()});
  video.addEventListener('ended',()=>{if(box.open&&!video.loop)setFilm(pos+1)});
  video.addEventListener('pause',syncToggle);
  video.addEventListener('playing',()=>{if(!box.open||document.hidden){video.pause();return}again.hidden=true;syncToggle()});
  box.addEventListener('keydown',e=>{
    if(e.metaKey||e.altKey||e.ctrlKey||e.target===video)return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();setFilm(pos+(e.key==='ArrowRight'?1:-1));
    }
  });
  let origin;
  video.addEventListener('touchstart',e=>{
    const t=e.touches[0];origin=e.touches.length===1&&t.clientY<video.getBoundingClientRect().bottom-62?t:null;
  },{passive:true});
  video.addEventListener('touchend',e=>{
    if(!origin||!e.changedTouches.length)return;
    const t=e.changedTouches[0],dx=t.clientX-origin.clientX,dy=t.clientY-origin.clientY;origin=null;
    if(Math.abs(dx)>64&&Math.abs(dx)>Math.abs(dy)*1.5)setFilm(pos+(dx>0?-1:1));
  },{passive:true});
  window.BookieShorts={open,has:k=>byKey.has(k),close};
})();
