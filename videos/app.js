(()=>{
const $=s=>document.querySelector(s), all=window.REELS, idx=Object.fromEntries(all.map(f=>[f.key,f]));
const time=t=>Math.floor(Math.round(t)/60)+':'+String(Math.round(t)%60).padStart(2,'0');
const groups=['부기 숏폼',...new Set(all.map(x=>x.group).filter(g=>g!=='부기 숏폼'))], escapes=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const alias={'howto-teacher':'mentor','guide-teacher':'mentor','book-prince':'prince','book-anne':'anne','book-tokki':'tokki','short-motion':'motion','short-word':'shortword','short-heart':'heart','short-clay':'clay','howto-student':'student','guide-student':'student','guide-admin':'admin','guide-story':'workshop'};
const icon='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4v16l13-8z"/></svg>';
let group='',last='',menu='';
const categories=['전체',...groups];
$('#filters').innerHTML=categories.map((t,i)=>'<button data-filter="'+i+'" aria-pressed="'+(!i)+'">'+t+'</button>').join('');
function draw(){
 const q=$('#find').value.trim().toLowerCase();
 let n=0;
 $('#sections').innerHTML=groups.map((g,i)=>{
 const list=all.filter(x=>x.group===g&&(!group||group===g)&&(!q||[x.title,x.topic,x.group,x.feature,x.style,x.blurb,...x.script.map(l=>l[1])].join(' ').toLowerCase().includes(q)));
 n+=list.length;
 return !list.length?'':'<section class="sec" id="part'+i+'"><div class="wrap"><h2>'+g+' <small>'+list.length+'편</small></h2><div class="grid">'+list.map(x=>'<button type="button" '+(BookieShorts.has(x.key)?'class="card '+(x.portrait?'sf-tall':'sf-classic')+'" data-short':'class="card" data-w')+'="'+x.key+'"><div class="shot"><img src="'+x.cover+'" alt="" loading="lazy"><span class="play">'+icon+'</span><span class="dur">'+time(x.dur)+'</span></div><h3>'+x.title+'</h3><p>'+x.topic+'</p></button>').join('')+'</div></div></section>';
 }).join('');
 if(!n)$('#sections').innerHTML='<p class="wrap empty">검색 결과가 없습니다. 다른 낱말을 입력하거나 전체를 선택해 보세요.</p>';
 $('#count').textContent=n+'편';
}
$('#find').oninput=draw;
$('#filters').onclick=e=>{
 const b=e.target.closest('[data-filter]');if(!b)return;
 const i=+b.dataset.filter;group=i?categories[i]:'';
 if(!i)$('#find').value='';
 for(const el of $('#filters').children)el.setAttribute('aria-pressed',String(el===b));draw();
};
document.querySelector('#filters [data-filter="1"]').setAttribute('data-sf','');
draw();
const series = new URLSearchParams(location.search).get('series');
if (series==='read'||series==='short') {
 const num=categories.indexOf(series==='read'?'한 장면 독서':'부기 숏폼');
 if(num>0)document.querySelector('#filters [data-filter="'+num+'"]').click();
 if(series==='short'&&!location.hash)requestAnimationFrame(()=>document.getElementById('library').scrollIntoView({behavior:'instant'}));
}
const player=$('#player'),jury=$('#jury');
const cuts=['전체 안내','가입과 PIN','이미 가입','처음 가입'];
const cutTimes=[230,82,32,50];
const cutPaths=[idx.mentor.src,'../promo/video/howto-teacher.mp4?v=261213page','theater/PinOnly.mp4?v=261213page','theater/JoinOnly.mp4?v=261213page'];
function chapters(x,ci){
 const k=x.key;
 if(k==='mainfilm')return [[0,'다섯 고비'],[97.792,'학생의 독서'],[150.875,'교사의 수업'],[263.917,'시범 사용 기록']];
 if(k==='mentor'){
 if(ci===2)return [[0,'설정'],[12.9,'아래로 이동'],[17.6,'PIN 입력']];
 if(ci===3)return [[0,'부기 앱'],[11.7,'회원가입'],[29.35,'PIN 입력']];
 const a=[[0,'가입 후 PIN'],[31.95,'처음 가입'],[61.3,'가입 중 PIN']];
 if(!ci)a.push([81.7,'구글 가입'],[106.2,'학급 관리'],[135.35,'어휘 진단'],[146.75,'수업 준비'],[177.9,'활동 시연'],[x.script[41][0],'피드백']);return a;
 }
 if(k==='trial')return [[0,'결승선'],[5.42,'재판 시작'],[23.95,'투표'],[41.2,'본문 확인'],[55.8,'생각 나누기']];
 const special={student:[[1,'로그인'],[6,'나의 책상'],[9,'활동 제출'],[13,'다시 쓰기']],workshop:[[1,'작품 시작'],[5,'글과 그림'],[10,'공개'],[13,'교사 메뉴']],admin:[[1,'권한'],[4,'학교 현황'],[8,'우리 반'],[10,'교육청']],prepare:[[1,'책 정하기'],[3,'수업 만들기'],[6,'활동지'],[8,'적용과 배포']],trace:[[1,'기록'],[4,'한마디'],[7,'고친 답']],words:[[1,'일반 진단'],[2,'쉬운 진단'],[5,'책 낱말 확인']],bridge:[[2,'언어 선택'],[4,'나란히 보기'],[6,'한 줄씩 읽기']]};
 return (special[k]||[]).map(([i,s])=>[x.script[i][0],s]);
}
function play(key,ci=0){
 key=Object.hasOwn(alias,key)?alias[key]:key;if(!Object.hasOwn(idx,key))return;const x=idx[key];
 if(BookieShorts.has(key)){BookieShorts.open(key);return}
 const isT=key==='mentor';ci=isT&&cuts[ci]?ci:0;
 const hash='#w='+(isT?'howto-teacher':key)+(ci?'&c='+ci:'');
 history.replaceState(null,'',hash);
 $('#plTitle').textContent=ci?['', '회원가입과 PIN','이미 가입한 선생님 · PIN 등록','처음 가입하는 선생님 · 이메일 가입'][ci]:x.title;
 const v=document.createElement('video');v.className='h';v.autoplay=true;v.playsInline=true;v.controls=true;v.preload='metadata';v.title=x.title;v.poster=x.cover;
 v.src=isT && ci ? cutPaths[ci] : (x.src || 'classroom/'+key+'.mp4');
 $('#plStage').replaceChildren(v);
 if(key==='mainfilm' && !player.open){
   const source=$('#frontFilm');
   if(source?.currentTime>0)v.currentTime=source.currentTime;
 }
 $('#plDown').href=v.src;$('#plDown').download='부기_'+(ci?cuts[ci]:x.title)+'.mp4';
 const book={swallow:'행복한 왕자',prince:'행복한 왕자',anne:'빨간 머리 앤'}[key]||'토끼와 거북이';
 let read=$('#read');read.textContent=book+' 읽기 ↗';read.href='https://bookie.io.kr/seojae?read='+encodeURIComponent(book);
 if(['mentor','teacher','prepare','trace','admin','question','words','reasons','year'].includes(key)){read.textContent='교사 화면 열기 ↗';read.href='https://bookie.io.kr/teacher/'}
 if(['mainfilm','umbrella','nextline','student','litguide','workshop'].includes(key)){read.textContent='부기 시작하기 ↗';read.href='https://bookie.io.kr/?intro=skip'}
 $('#plOpts').replaceChildren();jury.hidden=true;jury.replaceChildren();
 const opt=$('#plOpts');
 v.loop=true;
 const repeat=document.createElement('button');repeat.type='button';repeat.className='act';
 const switchRepeat=()=>{repeat.setAttribute('aria-pressed',String(v.loop));repeat.textContent=v.loop?'한 편 반복 켜짐':'한 편 반복 꺼짐'};
 repeat.onclick=()=>{v.loop=!v.loop;switchRepeat()};switchRepeat();opt.append(repeat);
 
 if(isT){
 let bar=document.createElement('div');bar.className='seg guide';cuts.forEach((s,i)=>{let b=document.createElement('button');b.innerHTML=s+'<br>'+time(cutTimes[i]);b.setAttribute('aria-pressed',String(i===ci));b.onclick=()=>play(key,i);bar.append(b)});opt.append(bar);
 }
 function seek(t){v.currentTime=t;v.play().catch(()=>{});player.querySelector('.pl-box').scrollTop=0}
 let ch=chapters(x,ci);
 if(ch.length){let row=document.createElement('div');row.className='jump';ch.forEach(([t,s])=>{let b=document.createElement('button');b.className='act';b.textContent=time(t)+' '+s;b.onclick=()=>seek(t);row.append(b)});opt.append(row)}
 let talk=x.script;if(ci)talk=talk.filter(([t])=>ci===1?t<81.7:ci===2?t<31.95:t>=31.95&&t<81.7).map(([t,l])=>[ci===3?t-31.95:t,l]);
 const details=document.createElement('details');details.innerHTML='<summary>대사로 장면 찾기</summary>';
 talk.forEach(([t,s])=>{const b=document.createElement('button');b.innerHTML='<time>'+time(t)+'</time>'+escapes(s);b.onclick=()=>seek(t);details.append(b)});opt.append(details);
 let voted=false;
 v.ontimeupdate=()=>{
 if(!v.isConnected)return;
 if(v.currentTime<21)voted=false;
 if(key!=='trial'||voted||v.currentTime<26.12||v.currentTime>28.95)return;
 voted=true;v.pause();jury.hidden=false;jury.innerHTML='<strong>먼저 시합을 제안한 건 누구일까요?</strong><button>토끼</button><button>거북이</button><button>계속 보기</button>';
 jury.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{jury.textContent=['토끼라고 생각한 이유는 무엇인가요?','거북이가 한 말을 찾아볼까요?','이제 2쪽에서 단서를 찾아볼까요?'][i];seek(29.04)});
 };
 v.addEventListener('timeupdate',()=>{if(!v.isConnected||v.ended)return;if(v.currentTime>34||v.currentTime<21)jury.hidden=true});
 v.onplay=()=>{if(!v.paused&&jury.querySelector('button'))jury.hidden=true};
 v.onended=()=>{if(!v.isConnected)return;jury.hidden=false;jury.textContent=x.question|| (key==='trial'?'거북이는 왜 도전했을까요? 2쪽에서 근거를 찾아 짝에게 말해 보세요.':'다음 영상');const next=all[(all.indexOf(x)+1)%all.length];let b=document.createElement('button');b.textContent=next.title+' ▶';b.onclick=()=>play(next.key);jury.append(b)};
 if(!player.open)player.showModal();
 player.querySelector('.pl-box').scrollTop=0;
 $('#copy').textContent='링크 복사';
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('#copy').textContent='복사 완료'}catch{window.prompt('이 영상 주소를 복사하세요',location.href)}};
}
document.addEventListener('click',e=>{
 const link=e.target.closest('#nav a[href*="#w="]');
 if(link){
  if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  play(new URLSearchParams(link.hash.slice(1)).get('w'));
  return;
 }
 const b=e.target.closest('[data-w]');if(b)play(b.dataset.w);
});
$('#plClose').onclick=()=>player.close();
player.addEventListener('click',e=>{if(e.target===player)player.close()});
player.onclose=()=>{if(player.open)return;
 const v=$('#plStage video'),first=$('#frontFilm');
 if(first?.readyState>=1 && v?.readyState>=1 && v.src.includes('/mainfilm.mp4'))first.currentTime=v.currentTime;
 $('#plStage').replaceChildren();if(!document.getElementById('shortPlayer').open&&location.hash.startsWith('#w='))history.replaceState(null,'',location.pathname+location.search)};
function fromHash(){
 const q=new URLSearchParams(location.hash.slice(1));
 if(BookieShorts.has(q.get('w')))BookieShorts.open(q.get('w'),true);
 else if(q.get('w')){BookieShorts.close(false);play(q.get('w'),+q.get('c')||0)}
 else if(document.getElementById('shortPlayer').open)BookieShorts.close(false);
 else if(player.open)player.close();
}
window.addEventListener('hashchange',fromHash);
fromHash();
})();
