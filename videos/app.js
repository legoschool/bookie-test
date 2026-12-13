// 부기 홍보 영상 모음. 목록은 data.js(window.BOOKIE_VIDEOS)에서 읽는다.
(() => {
  const D = window.BOOKIE_VIDEOS;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const RN = { h: '가로', v: '세로' };
  const POST = 'assets/posters/';
  const PLAY = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  const films = [
    ['one','한 권을 읽고, 서로를 듣다','OneBook',54,5],
    ['words','도움은 살며시, 이야기는 끝까지','Words',60,3],
    ['languages','다른 언어로 읽는 같은 이야기','Languages',51,1]
  ].map(([key,title,file,dur,scene])=>({key,title,cuts:[{dur,files:{h:{qr:{url:file+'.mp4'}}},poster:{h:'../scene'+scene+'.webp'}}]}));
  const forest = [
    ['trial','숲속 법정 · 누가 먼저 말했지?','Trial',66,0],
    ['proud','자랑 하나 해 봐!','Proud',23,1],
    ['race','같은 말, 다른 소리','Race',24,2]
  ].map(([key,title,file,dur,n])=>({key,title,cuts:[{dur,files:{h:{qr:{url:'theater/'+file+'.mp4' + (key==='trial'?'?v=261213story':'')}}},poster:{h:'../../theater/p'+n+'.webp'}}]}));
  const lengths={"short-clay": 38, "promo-60s": 67, "q-2m": 142, "teachers-30": 39, "book-prince": 64, "book-anne": 65, "howto-teacher": 207, "short-word": 24, "parents-30": 42, "short-heart": 23, "book-tokki": 67, "short-motion": 43, "howto-student": 39};
  const native = {'book-tokki':['book-tokki',59], 'book-prince':['book-prince',56], 'book-anne':['book-anne',57],
    teacher:['teachers-30',30],parent:['parents-30',33],'howto-teacher':['howto-teacher',30],'howto-student':['howto-student',31],
    'short-word':['short-word',15],'short-heart':['short-heart',15],'short-motion':['short-motion',34],'short-clay':['short-clay',29],
    question:['q-2m',134],intro:['promo-60s',58]};
  const covers={'book-tokki':'01','book-prince':'05','book-anne':'09'};
  const descriptions={proud:'토끼와 함께 ‘자랑하다’의 뜻을 찾아봐요.',race:'한국어와 베트남어에서 같은 문장을 찾아봐요.',one:'같은 책을 읽은 친구의 마음',words:'어휘력 진단과 읽기 도움',languages:'한국어와 베트남어 나란히 보기',teacher:'교실에서 시작하는 독서 수업',parent:'집에서 이어가는 책 이야기', 'howto-teacher':'회원가입 · PIN 넣기 · 학급과 수업 관리','howto-student':'학생을 위한 사용법'};
  for(const group of D.sections)for(const w of group.works){
    if(!native[w.key])continue;
    const [file,dur]=native[w.key];
    w.web={url:'theater/'+file+'.mp4?v=qr2',dur:lengths[file]};
    if(w.key==='howto-teacher'){
      w.title='교사 사용법 · 회원가입과 PIN';
      w.web.url='theater/howto-teacher.mp4?v=261213story';
      w.cuts=[{label:'전체',dur:207,files:{h:{qr:{url:w.web.url}}}},
        {label:'가입과 PIN',dur:82,files:{h:{qr:{url:'../promo/video/howto-teacher.mp4?v=261213story'}}}},
        {label:'이미 가입',dur:32,files:{h:{qr:{url:'theater/PinOnly.mp4'}}}},
        {label:'처음 가입',dur:50,files:{h:{qr:{url:'theater/JoinOnly.mp4'}}}}];
    }
    if(w.key==='question')w.cuts[0].label=Math.floor(lengths[file]/60)+'분 '+lengths[file]%60+'초';
  }
  D.sections[0].title='부기 소개';
  D.sections.unshift({id:'new',title:'함께 읽는 우리 반',works:films});
  D.sections.unshift({id:'forest',title:'숲속 친구들과 읽기',works:forest.slice(1)});
  const WORKS = {};
  D.sections.forEach(s => s.works.forEach(w => { WORKS[w.key] = w; }));
  const mmss = t => { t = Math.round(t); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };

  WORKS.trial=forest[0];
  $('.hero-art').onclick=()=>open('trial');
  $('#nav').innerHTML = D.sections.map(s => `<a href="#sec-${s.id}">${esc(s.title)}</a>`).join('');

  // ── 카드: 포스터와 제목 ──
  function shot(w, big) {
    const c = w.cuts[0], p = c.poster;
    const dur = w.cuts.length > 1 ? w.cuts.map(x => x.label).join(' · ') : mmss(w.web?.dur || c.dur);
    const play = `<span class="play">${PLAY}</span><span class="dur">${dur}</span>`;
    if(w.key==='howto-teacher')return '<div class="shot"><img src="../promo/video/guide-teacher.jpg?v=261213story" alt="">'+play.replace(dur,'3:27')+'</div>';
    if(covers[w.key]) return `<div class="shot cover"><img src="../promo/booth/img/app/cover-${covers[w.key]}.webp" alt="" loading="lazy">${play}</div>`;
    if (p.h) return `<div class="shot"><img src="${POST}${p.h}" alt="" loading="${big ? 'eager' : 'lazy'}">${play}</div>`;
    return `<div class="shot tall"><img class="bg" src="${POST}${p.v}" alt="" loading="lazy"><img class="fg" src="${POST}${p.v}" alt="" loading="lazy">${play}</div>`;
  }
  const card = (w, feat) => `<button class="card${feat ? ' feat' : ''}" type="button" data-w="${w.key}" aria-label="${esc(w.title)} 재생">${shot(w, feat)}<h3>${esc(w.title)}</h3>${descriptions[w.key]?'<p>'+descriptions[w.key]+'</p>':''}</button>`;
  $('#sections').innerHTML = D.sections.map((s, si) => `
    <section class="sec" id="sec-${s.id}"><div class="wrap">
      <h2>${esc(s.title)}</h2>
      <div class="grid">${s.works.map((w, wi) => card(w, false)).join('')}</div>
    </div></section>`).join('');
  document.addEventListener('click', e => { const b = e.target.closest('.card'); if (b) open(b.dataset.w); });

  // ── 재생 창 ──
  const dlg = $('#player');
  let st = null;
  function pick(w, ci, r, e) {
    const c = w.cuts[ci] || w.cuts[0];
    const rs = Object.keys(c.files);
    if (!rs.includes(r)) r = rs.includes('h') ? 'h' : rs[0];
    const es = Object.keys(c.files[r]);
    if (!es.includes(e)) e = es.includes('qr') ? 'qr' : es[0];
    return { w, ci: w.cuts.indexOf(c), r, e };
  }
  const seg = (items, cur, key) => `<div class="seg" role="group">${items.map(([v, t]) =>
    `<button type="button" data-k="${key}" data-v="${v}" aria-pressed="${v === cur}">${t}</button>`).join('')}</div>`;
  const jury=$('#jury');
  function setReading(key){
    const titles={'book-anne':'빨간 머리 앤','book-prince':'행복한 왕자'};
    const book=titles[key]||(['trial','proud','race','book-tokki','one','languages','words'].includes(key)?'토끼와 거북이':'');
    $('#read').textContent=book?book+' 펼치기 ↗':'서재에서 책 고르기 ↗';
    $('#read').href='https://bookie.io.kr/seojae'+(book?'?read='+encodeURIComponent(book):'');
    jury.hidden=true;jury.replaceChildren();
  }
  function participate(video){
    let voted=false;
    video.ontimeupdate=()=>{
      if(video.currentTime<21)voted=false;
      if(voted || video.currentTime<26.12 || video.currentTime>28.95 || !video.isConnected)return;
      voted=true;video.pause();jury.hidden=false;
      jury.innerHTML='<strong>누가 먼저 시합을 제안했을까요?</strong><button>토끼</button><button>거북이</button><button>계속 보기</button>';
      const choices=jury.querySelectorAll('button');
      choices[0].focus({preventScroll:true});
      choices.forEach((button,i)=>button.onclick=()=>{
        jury.textContent=['토끼를 골랐군요. 앞 문장에서 단서를 찾아보세요.','거북이를 골랐군요. 책에서 근거를 확인해 볼까요?','책 속에서 답을 찾아볼까요?'][i];
        video.currentTime=29.04;video.play().catch(()=>{});
      });
    };
    video.onplay=()=>{if(!video.paused && (jury.querySelector('button') || video.currentTime<21))jury.hidden=true};
    video.addEventListener('timeupdate',()=>{if(video.currentTime>34 && !video.ended)jury.hidden=true});
    video.onended=()=>{jury.hidden=false;jury.textContent='거북이는 왜 시합을 제안했을까요? 2쪽에서 근거를 찾아 짝과 이야기해 보세요.'};
  }
  function render() {
    const { w, ci, r, e } = st, c = w.cuts[ci], f = c.files[r][e];
    setReading(w.key);
    $('#plTitle').textContent = w.title;
    const url=f.url || (ci===0 && ((r==='h' && e==='qr') || (r==='v' && !c.files.h)) && w.web?.url);
    const stage=$('#plStage');
    const original = f.id ? 'https://drive.google.com/file/d/'+f.id+'/preview' : '';
    if(url){
      const video=document.createElement('video');
      video.controls=true;video.playsInline=true;video.autoplay=true;
      video.className=r;video.src=url;video.title=w.title;
      video.onerror=()=>{if(original)stage.innerHTML=`<iframe class="h" src="${original}" title="${esc(w.title)}" allowfullscreen></iframe>`;else stage.textContent='아래 내려받기로 영상을 열어 주세요.'};
      stage.replaceChildren(video);
      if(w.key==='trial')participate(video);
    } else stage.innerHTML = `<iframe class="${r}" src="https://drive.google.com/file/d/${f.id}/preview" allow="autoplay; fullscreen" allowfullscreen title="${esc(w.title)} 영상"></iframe>`;
    let o = '';
    if (w.cuts.length > 1) o += seg(w.cuts.map((x, i) => [String(i), x.label]), String(ci), 'c');
    if (Object.keys(c.files).length > 1) o += seg(['h', 'v'].map(x => [x, RN[x]]), r, 'r');
    $('#plOpts').innerHTML = o;
    if(w.key==='howto-teacher'){
      $('#read').textContent='부기 교사 로그인 ↗';
      $('#read').href='https://bookie.io.kr/teacher/';
      const chapters=ci===2 ? [[0,'설정 위치'],[12.9,'아래로 이동'],[17.6,'PIN 입력']] : ci===3 ? [[0,'부기 앱 열기'],[11.7,'회원가입'],[29.35,'PIN 입력']] : [[0,'가입 후 PIN'],[31.95,'처음 가입'],[61.3,'가입 중 PIN']];
      if(!ci)chapters.push([81.7,'구글 가입'],[106.2,'학급 관리'],[135.35,'진단'],[146.75,'수업 준비'],[177.9,'독후활동'],[189.6,'기록']);
      $('#plTitle').textContent=['교사 사용법 · 전체 안내','회원가입과 PIN 넣기','이미 가입했다면 · PIN 넣기','처음이라면 · 이메일 가입과 PIN'][ci];
      const segbar=$('#plOpts .seg');segbar.style.cssText='display:grid;width:100%;grid-template-columns:repeat(4,1fr);border-radius:15px';
      segbar.querySelectorAll('button').forEach((el,i)=>{el.style.cssText='padding:8px 1px;border-radius:12px;font-size:13px';el.innerHTML=w.cuts[i].label+'<br>'+mmss(w.cuts[i].dur)});
      const list=document.createElement('div');
      list.style.cssText='display:flex;flex-wrap:wrap;gap:6px;width:100%';
      for(const [at,label] of chapters){
        const b=document.createElement('button');b.className='act';b.type='button';
        b.style.cssText='font-size:13px;padding:5px 9px;cursor:pointer';b.textContent=mmss(Math.floor(at))+' '+label;
        b.onclick=()=>{const v=stage.querySelector('video');if(v){v.currentTime=at;v.play().catch(()=>{})}};
        list.append(b);
      }
      $('#plOpts').append(list);
    }
    if(url) $('#plDown').download=w.title+(w.key==='howto-teacher'?'_'+c.label:'')+'.mp4';else $('#plDown').removeAttribute('download');
    if(w.web && original && url){
      const old=document.createElement('a'); old.href=original;old.target='_blank';old.rel='noopener';old.className='act';old.textContent='이전 버전 열기';$('#plOpts').append(old);
    }
    $('#plDown').href = url || `https://drive.google.com/uc?export=download&id=${f.id}`;
    history.replaceState(null, '', '#' + new URLSearchParams({ w: w.key, c: String(ci), r, e }).toString());
  }
  function open(key, ci = 0, r = 'h', e = 'qr') {
    const w = WORKS[key]; if (!w) return;
    st = pick(w, ci, r, e); render();
    if (!dlg.open) dlg.showModal();
  }
  $('#plOpts').addEventListener('click', ev => {
    const b = ev.target.closest('button[data-k]'); if (!b) return;
    const k = b.dataset.k, v = b.dataset.v;
    st = pick(st.w, k === 'c' ? +v : st.ci, k === 'r' ? v : st.r, st.e); render();
  });
  $('#plClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', ev => { if (ev.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { $('#plStage').innerHTML = ''; history.replaceState(null, '', location.pathname + location.search); });
  $('#heroPlay').addEventListener('click', () => open('trial'));

  // 주소에 #w=... 가 있으면 그 영상을 바로 연다
  const q = new URLSearchParams(location.hash.slice(1));
  if (q.get('w')) open(q.get('w'), +(q.get('c') || 0), q.get('r') || 'h', q.get('e') || 'qr');
})();
