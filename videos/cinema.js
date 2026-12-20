(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const films=window.BOOKIE_FILMS, idx=new Map(films.map(m=>[m.key,m])), shorts=films.filter(m=>m.short),reading=shorts.filter(m=>m.readingSeries)
const svgPaths={
play:'M6.5 4q0-1 1-.5l13 8q1 .5 0 1l-13 8q-1 .5-1-.5Z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',
save:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
files:'M7 7h13v14H7zM16 4V3H3v13h1',grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
short:'M8 2h8q3 0 3 3v14q0 3-3 3H8q-3 0-3-3V5q0-3 3-3ZM10 9l5 3-5 3Z',find:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
prev:'M15 5 8 12l7 7',next:'M9 5l7 7-7 7',up:'M5 15l7-7 7 7',down:'M5 9l7 7 7-7',out:'M6 18 18 6M6 6h12v12',
loop:'M4 11V9a3 3 0 0 1 3-3h13m-4-4 4 4-4 4M20 13v2a3 3 0 0 1-3 3H4m4 4-4-4 4-4',mute:'M4 9h4l5-5v16l-5-5H4ZM17 10l5 5m-5 0 5-5',sound:'M3 9h4l5-5v16l-5-5H3ZM15 8q4 4 0 8M18 5q7 7 0 14',
share:'M10 14q-4-4 1-8l2-2a5 5 0 0 1 7 7l-3 3M14 10q4 4-1 8l-2 2a5 5 0 0 1-7-7l3-3',
close:'M5 5l14 14M5 19 19 5',back:'M20 12H4m7-7-7 7 7 7',expand:'M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4',
spark:'M11 2Q10 11 2 12q8 1 9 10 1-9 9-10-8-1-9-10ZM19 2v5m-2.5-2.5h5',
book:'M12 7Q6 3 2 5v14q4-2 10 2 6-4 10-2V5q-4-2-10 2Zm0 0v14',
image:'M4 4h16v16H4ZM4 16l5-5 5 5 3-3 3 3M15 8h1',cc:'M2 4h20v16H2ZM10 10a2.6 2.6 0 1 0 0 4m8-4a2.6 2.6 0 1 0 0 4',
movie:'M2 5h20v14H2ZM6 6v12M18 6v12M3 10h3m-3 4h3m12-4h3m-3 4h3',people:'M10 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM1 20q0-6 6-6t6 6M15 5a3.5 3.5 0 0 1 0 7m2 2q5 0 5 6',
school:'M2 9 12 4l10 5-10 5-10-5ZM6 12v5q6 5 12 0v-5M22 9v9'}
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(['play','pause'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(k==='pause'?0:1.9)+'"><path d="'+svgPaths[k]+'"/></svg>'
const text=(el,k,t)=>el.innerHTML=icon(k)+esc(t)
$$('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i))
if(location.protocol==='file:')document.addEventListener('click',e=>{const a=e.target.closest('a[download]');if(a){a.target='_blank';a.rel='noopener'}},true)
// 윈도우 「애니메이션 효과」 설정과 관계없이 움직임을 켠다. 추천 멈추기 단추로 멈춘다.
const reduce={matches:false},noPreview=!!navigator.connection?.saveData
const sec=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'),len=n=>sec(Math.round(n))
const safe=t=>t.replace(/[\\?*:|"<>/]/g,'').trim()
const bytes=n=>(n/1048576).toFixed(1)+' MB'
const ids=x=>x.split(' ').map(k=>idx.get(k)).filter(Boolean)
const opening=ids('read-first read-together words quiet bridge workshop prepare');
const dialog=$('#player'),dl=$('#download'),movie=$('#movie'),stage=$('#stage'),box=$('.box')
let here='home',live=null,queue=[],step=0,serial=0,guide=0,mode='all',wantAudio=false,returnEl,originHash='',jumpTo=0
let teaser=null,wait,teaserNode
function unplug(v){v.pause();v.removeAttribute('src');v.load()}
function off(){
 clearTimeout(wait);if(teaser){unplug(teaser);teaser.remove();teaser=null}teaserNode=null
}
function peek(btn,m){
 if(noPreview||dialog.open||dl.open)return
 off();teaserNode=btn;wait=setTimeout(()=>{
   if(!btn.isConnected||(!btn.matches(':hover')&&!btn.matches(':focus-visible')))return
   const v=teaser=document.createElement('video')
   v.muted=true;v.playsInline=true;v.preload='metadata';v.setAttribute('aria-hidden','true')
   const entry=m.previewStart??(m.fresh ? .1 : Math.min(3,m.dur*.09))
   v.src=m.src+'#t='+entry
   v.onplaying=()=>{if(v===teaser)v.classList.add('shown')}
   v.ontimeupdate=()=>{if(v===teaser&&v.currentTime>entry+7.8)v.currentTime=entry}
   btn.querySelector('.frame').append(v);v.play().catch(()=>{})
 },420)
}
function card(m,tall=false){
 const el=document.createElement('article'),upright=!!m.portrait
 el.className='tile'+(upright?' upright':'');el.dataset.k=m.key
 if(m.timeTop)el.setAttribute('data-time-top','')
 const tag=m.fresh?'<span class="label">'+esc(m.format)+'</span>':''
 const mix=tall!==upright
 el.innerHTML='<button class="face" aria-label="'+esc(m.title)+' 재생" aria-haspopup="dialog"><span class="frame">'+(mix?'<span class="blur"></span>':'')+'<img alt="" loading="lazy" decoding="async" src="'+esc(m.cover)+'"><span class="dur">'+len(m.dur)+'</span><span class="watch">'+icon('play')+'</span></span><span class="title">'+esc(m.title)+'</span><span class="note">'+tag+esc(m.short?(m.cardLabel||m.feature):m.format+' · '+m.group)+'</span></button><button class="quick" aria-label="'+esc(m.title)+' 내려받기" aria-haspopup="dialog" title="원본과 홍보용 파일 내려받기">'+icon('save')+'</button>'
 if(mix)el.querySelector('.blur').style.backgroundImage='url("'+m.cover+'")'
 const btn=el.firstChild
 btn.onpointerenter=e=>{if(e.pointerType==='mouse')peek(btn,m)}
 btn.onpointerleave=btn.onblur=()=>{if(teaserNode===btn)off()}
 btn.onfocus=()=>{if(btn.matches(':focus-visible'))peek(btn,m)}
 return el
}
const slides=[
 ['mainfilm','film','대표 영상','한 권에서 시작한','우리 반 이야기','같은 책을 읽어도 아이마다 마음에 남는 장면이 달라요.<br> 읽고, 묻고, 직접 한 권의 책을 만드는 교실을 만나 보세요.'],
 ['trial','trial','독서 극장','숲속 법정','누가 먼저 말했지?','토끼와 거북이가 숲속 법정에서 만났어요.<br> 판결을 내리기 전, 책 속에서 증거를 찾아보세요.'],
 ['intro','intro','교실 독서 수업','우리 반이','부기를 쓰는 이유','모자를 바꿔 쓰면 등장인물의 마음도 달라 보일까요?<br> 같은 책을 각자의 속도로 읽는 아이들을 만나 보세요.'],
 ['mentor','teacher','교사 사용법','선생님의 첫 수업,','어디서 시작할까요?','학급을 만들고 수업에 쓸 한 권을 고르세요.<br> 가입부터 첫 과제까지 실제 화면으로 안내합니다.']
]
let slide=0,clock,stopped=noPreview
function runClock(){clearTimeout(clock);if(!stopped&&!document.hidden&&!dialog.open&&!dl.open&&here==='home'&&scrollY<innerHeight*.46)clock=setTimeout(()=>showSlide(slide+1),11500)}
function showSlide(n){
 slide=(n+slides.length)%slides.length
 const [key,image,tag,l1,l2,desc]=slides[slide],m=idx.get(key),p=$('#pitch')
 let img=new Image();img.alt='';img.fetchPriority='high';img.src=idx.get(image).cover;$('#vista').replaceChildren(img)
 p.classList.remove('enter');p.innerHTML='<div class="kicker"><strong>'+icon('spark')+tag+'</strong><time>'+len(m.dur)+'</time></div><h1>'+l1+'<br><span>'+l2+'</span></h1><p>'+desc+'</p>';void p.offsetHeight;p.classList.add('enter')
 $$('#dots button').forEach((el,i)=>i===slide?el.setAttribute('aria-current','true'):el.removeAttribute('aria-current'))
 $('#see').onclick=()=>openFilm(m,[m,...films.filter(x=>x.key!==key)],false)
 $('#saveHero').onclick=()=>download(m)
 runClock()
}
slides.forEach((s,j)=>{const b=document.createElement('button');b.setAttribute('aria-label',s[2]+' 추천 보기');b.onclick=()=>showSlide(j);$('#dots').append(b)})
$('#rew').onclick=()=>showSlide(slide-1);$('#fwd').onclick=()=>showSlide(slide+1)
function hold(){const b=$('#halt');b.setAttribute('aria-label',stopped?'추천 이어 보기':'추천 멈추기');b.innerHTML=icon(stopped?'play':'pause');$('#vista').style.setProperty('--state',stopped?'paused':'running')}
$('#halt').onclick=()=>{stopped=!stopped;hold();runClock()}
$('#feature').onfocusin=()=>clearTimeout(clock);$('#feature').onfocusout=runClock
window.addEventListener('scroll',()=>{if(!dialog.open&&here==='home')runClock();if(teaserNode&&!teaserNode.matches(':hover,:focus-visible'))off()},{passive:true})
document.addEventListener('visibilitychange',()=>{if(document.hidden)off();runClock()})
const theme=[
 ['short','부기 숏폼','short',shorts.filter(m=>m.portrait)],
 ['story','독서 극장','movie',films.filter(m=>m.group==='독서 극장')],
 ['guide','부기 사용법','school',films.filter(m=>m.group==='사용법')],
 ['moment','한 장면 독서','book',films.filter(m=>m.group==='한 장면 독서')],
 ['why','부기를 쓰는 이유','spark',films.filter(m=>m.group==='부기를 쓰는 이유')],
 ['class','교실에서 함께 읽기','people',films.filter(m=>m.group==='교실 독서 수업')],
 ['family','가족과 함께 읽기','book',films.filter(m=>m.group==='가족과 함께 읽기')],
 ['quick','짧은 이야기 극장','movie',shorts.filter(m=>!m.portrait)],
 ['archive','이전 영상','movie',films.filter(m=>m.archive)]
]
const sets=new Map(theme.map(a=>[a[0],a[3]]));sets.set('short',shorts);sets.set('all',films)
const sections=$('#sections')
document.querySelector('.bk-picks').addEventListener('click',e=>{
 const pick=e.target.closest('[data-pick]')?.dataset.pick
 if(!pick)return
 openFilm(pick==='all'?opening[0]:idx.get(pick),opening,true)
})
for(let [id,title,sym,ls] of theme){
 if(!ls.length)continue
 const tall=id==='short'
 const section=document.createElement('section')
 section.className='shelf';section.dataset.set=id
 section.innerHTML='<div class="line"><h2>'+icon(sym)+title+'</h2><div class="tools"><button class="allBtn">'+(tall?'숏폼 넘겨보기':'모두 보기')+icon('next')+'</button><button aria-label="'+title+' 이전 목록" class="rowbtn">'+icon('prev')+'</button><button aria-label="'+title+' 다음 목록" class="rowbtn">'+icon('next')+'</button></div></div><div class="rail'+(tall?' tall':'')+'"></div>'
 const rail=section.lastChild;rail.append(...ls.map(x=>card(x,tall)))
 const [show,b,f]=section.querySelectorAll('button')
 show.onclick=()=>{if(tall){openFilm(shorts[0],shorts,true);return}toSet(id)}
 function status(){const max=rail.scrollWidth-rail.clientWidth;b.disabled=rail.scrollLeft<2;f.disabled=rail.scrollLeft>=max-2;b.hidden=f.hidden=max<=2}
 const move=(dir)=>{let gap=rail.children[0].getBoundingClientRect().width+parseFloat(getComputedStyle(rail).columnGap);let len=rail.clientWidth-2*parseFloat(getComputedStyle(rail).paddingLeft)
 rail.scrollBy({left:dir*Math.max(1,Math.floor(len/gap+.12))*gap,behavior:reduce.matches?'instant':'smooth'})}
 rail.addEventListener('scroll',()=>{status();if(teaserNode&&!teaserNode.matches(':hover,:focus-visible'))off()},{passive:true});new ResizeObserver(status).observe(rail)
 b.onclick=()=>move(-1);f.onclick=()=>move(1);sections.append(section)
}
const query=$('#query'),order=$('#order'),medium=$('#medium'),who=$('#who'),tiles=$('#tiles')
let category='all',matches=films
$('#count').textContent=films.length+'편'
for(const [id,txt] of [['all','전체'],['short','숏폼'],['story','독서 극장'],['guide','사용법'],['moment','한 장면'],['why','부기 소개'],['class','교실'],['family','가족'],['archive','이전 영상']]){
 const b=document.createElement('button');b.textContent=txt;b.dataset.val=id
 b.onclick=()=>{category=id;list();b.scrollIntoView({block:'nearest',inline:'nearest'})}
 $('#chips').append(b)
}
const styles=[
 ['arcade','게임과 퀴즈',/게임|퀴즈|추리/,'M7 6h10q3 0 4 5l1 6q.4 4-3 2l-3-3H8l-3 3q-3.4 2-3-2l1-6q1-5 4-5ZM5 11h5M7.5 8.5v5M15 12h.1M18 10h.1'],
 ['talk','대화와 코미디',/대화|인터뷰|코미디|시트콤|토론|법정극/,'M2 4h14v10H8l-5 4v-4H2ZM19 8h3v11h-2v3l-5-3h-4v-2M6 9h.1m3 0h.1m3 0h.1'],
 ['toon','만화와 그림책',/웹툰|그림|만화|수채화|색연필/,'M3 3h18v18H3zM3 11h18M12 11v10M6 7h4M17 14l-2 4M6 15h2'],
 ['clay','클레이와 인형극',/클레이|공작|인형극|모형극/,'M6 10Q1 8 3 5q2-3 6 1h6q4-4 6-1 2 3-3 5Q25 21 12 21T6 10ZM9 12h.1m6 0h.1M10 16q2 2 4 0'],
 ['sound','소리와 음악',/소리|리듬|음악|사운드|낭독|라디오/,'M9 17V5l11-2v12M9 9l11-2M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 15a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'],
 ['show','소개와 시연',/시연|소개|사용법|요리 방송|패션 화보/,'M2 4h20v14H2zM8 21h8m-4-3v3M10 8l5 3-5 3Z']
]
const tray=document.createElement('section')
tray.className='genres';tray.setAttribute('aria-label','광고 형식별로 보기')
sections.firstChild.after(tray)
const genre=document.createElement('optgroup'),detail=document.createElement('optgroup')
genre.label='비슷한 형식 모아 보기';detail.label='세부 형식'
for(let [key,name,pattern,d] of styles){
 const count=films.filter(x=>pattern.test(x.format)).length
 if(!count)continue
 const btn=document.createElement('button')
 svgPaths[key]=d;btn.innerHTML=icon(key)+'<span>'+name+'<small>'+count+'편</small></span>'
 btn.dataset.genre=key;btn.onclick=()=>{toSet('all');medium.value=key;list()}
 tray.append(btn);genre.append(new Option(name,key))
}
for(const s of [...new Set(films.map(m=>m.format))].sort((a,b)=>a.localeCompare(b,'ko')))detail.append(new Option(s,s))
medium.append(genre,detail)
const searchText=t=>t.normalize('NFC').toLowerCase().replace(/[\s.,·‘’“”『』「」?!'"]/g,'')
const filmText=new Map(films.map(m=>{
 const props=[m.title,m.topic,m.feature,m.cardLabel,m.style,m.format,m.group,m.blurb,...(m.keywords||[])].filter(Boolean).map(searchText)
 const dialogue=(m.script||[]).filter(([,s])=>!s.includes('‘부기독서’를 검색하세요')).map(([,s])=>s).join(' ')
 return [m.key,[...props,searchText(dialogue)].join('|')]
}))
function list(){
 off()
 const val=searchText(query.value).replaceAll('단문화','다문화')
 const style=styles.find(x=>x[0]===medium.value)
 matches=sets.get(category).filter(m=>(!medium.value||m.format===medium.value||style?.[2].test(m.format))&&(!who.value||m.to==='all'||m.to.split(' ').includes(who.value))&&(!val||filmText.get(m.key).includes(val)))
 if(val&&!order.value){
  const first={'어휘력진단':'words','어휘진단':'words','어려운단어':'quiet','모르는단어':'quiet','어려운낱말':'quiet','낱말뜻풀이':'quiet','다문화':'bridge','다문화읽기':'bridge','다국어':'bridge','나란히보기':'bridge','다국어읽기':'bridge','다문화친구들':'bridge','베트남어':'bridge','다문화수업':'bridge','한국어배우기':'bridge','글쓰기공방':'workshop','그림책만들기':'workshop','모르는낱말':'quiet','밑줄':'quiet','수업만들기':'prepare','이야기공방':'workshop','수업커스텀':'prepare','교사수업커스텀':'prepare','선생님수업커스텀':'prepare','교사맞춤수업':'prepare','맞춤수업':'prepare','수업편집':'prepare','수업설계':'prepare','수업설정':'prepare','수업맞춤설정':'prepare','활동지수정':'prepare'}
  const n=matches.findIndex(m=>m.key===first[val])
  if(n>0)matches.unshift(...matches.splice(n,1))
 }
 if(order.value)matches.sort((a,b)=>order.value==='name'?a.title.localeCompare(b.title,'ko'):(order.value==='short'?1:-1)*(a.dur-b.dur))
 for(let b of $$('#chips button'))b.setAttribute('aria-pressed',b.dataset.val===category)
 $('#found').textContent=!matches.length?'0편':matches.length+'편 · '+(Math.floor(matches.reduce((t,x)=>t+x.dur,0)/60)||'1분 미만').toString().replace(/^\d+$/,n=>n+'분')
 $('#nohits').hidden=!!matches.length;$('#multi').hidden=!matches.length
 if(category==='all'&&!order.value&&!query.value){
  const mixed=matches.filter(m=>opening.includes(m)||m.readingSeries),rest=matches.filter(m=>!mixed.includes(m))
  const a=rest.filter(m=>m.portrait),b=rest.filter(m=>!m.portrait)
  while(a.length||b.length){mixed.push(...a.splice(0,1),...b.splice(0,2))}
  matches=mixed
 }
 tiles.classList.toggle('tall',category==='short')
 tiles.replaceChildren(...matches.map(x=>card(x,x.portrait)))
 fitGrid()
}
function fitGrid(){
 if(!tiles.clientWidth)return
 const els=Array.from(tiles.children),heights=els.map(x=>x.firstChild.offsetHeight)
 els.forEach((x,i)=>x.style.gridRowEnd='span '+Math.ceil((heights[i]+25)/4))
}
new ResizeObserver(fitGrid).observe(tiles)
document.fonts.ready.then(fitGrid)
function reset(id='all'){category=id;query.value=order.value=medium.value=who.value='';list()}
$('#reset').onclick=()=>reset()
query.addEventListener('input',list);for(let el of [order,medium,who])el.onchange=list
function toSet(id){reset(id);if(here!=='all')location.hash='all';else window.scrollTo(0,0)}
$('#find').onclick=()=>{toSet('all');setTimeout(()=>query.focus(),80)}
$('#up').onclick=e=>{if(here==='home'){e.preventDefault();window.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'})}}
document.addEventListener('click',e=>{
 const tile=e.target.closest('.tile');if(!tile)return
 const m=idx.get(tile.dataset.k)
 if(e.target.closest('.quick')){download(m);return}
 if(!e.target.closest('.face'))return
 const rail=tile.closest('.shelf'),group=rail?.dataset.set
 openFilm(m,group?sets.get(group):matches,m.short)
})
$('#multi').onclick=()=>{if(matches[0])openFilm(matches[0],matches,category==='short',true)}
function saveAs(a,m,type,url,extension){a.href=url;a.download=safe('부기_'+m.title+'_'+type)+'.'+extension}
let resume=false
function download(m){
 off();clearTimeout(clock);resume=dialog.open&&!movie.paused
 if(resume)movie.pause()
 const area=$('#dlContent');area.innerHTML='<div><img src="'+esc(m.cover)+'" alt=""><b>'+esc(m.title)+'</b></div>'
 function add(role,info,url,ext,k,slug){
  const a=document.createElement('a');a.innerHTML=icon(k)+'<span>'+esc(role)+'<small>'+esc(info)+'</small></span><i>'+icon('save')+'</i>'
  a.dataset.file=slug;saveAs(a,m,role,url,ext);area.append(a)
 }
 add('원본 MP4',(m.short&&!m.readingSeries?'길 안내와 검색 안내를 붙이기 전':'검색 안내를 붙이기 전')+(m.originalSize?' · '+bytes(m.originalSize):''),m.original,'mp4','movie','original')
 add('홍보용 MP4',(m.short&&!m.readingSeries?'마지막에 길 안내와 ‘부기독서’ 검색 안내 포함':'마지막에 ‘부기독서’ 검색 안내 포함')+(m.bytes?' · '+bytes(m.bytes):''),m.src,'mp4','play','promo')
 if(!m.part)add('표지 이미지','JPG',m.cover,'jpg','image','poster')
 add(m.part||!m.script?.length?'검색 안내 자막':'홍보용 자막','한국어 · SRT',m.sub,'srt','cc','sub')
 dl.showModal()
}
dl.addEventListener('close',()=>{if(resume&&dialog.open)movie.play().catch(()=>{});runClock()})
dl.onclick=e=>{if(e.target===dl&&e.target.getBoundingClientRect().x>e.clientX||e.target===dl&&e.clientX>dl.getBoundingClientRect().right)dl.close()}


const alias={'howto-teacher':'mentor','guide-teacher':'mentor','book-prince':'prince','book-anne':'anne','book-tokki':'tokki','short-motion':'motion','short-word':'shortword','short-heart':'heart','short-clay':'clay','howto-student':'student','guide-student':'student','guide-admin':'admin','guide-story':'workshop'};
function chapters(x,ci){
 const k=x.key;
 if(k==='mainfilm')return [[0,'다섯 고비'],[21.417,'학년별 추천 도서'],[26.417,'어휘력 진단'],[37.875,'낱말 뜻풀이'],[59.708,'두 언어로 읽기'],[97.792,'학생의 독서'],[123.542,'책갈피 만들기'],[150.875,'교사의 수업'],[158.708,'AI 수업 설계'],[184.958,'활동지 수정'],[226.583,'이야기 공방'],[263.917,'시범 사용 기록']];
 if(k==='mentor'){
 if(ci===2)return [[0,'설정'],[12.9,'아래로 이동'],[17.6,'PIN 입력']];
 if(ci===3)return [[0,'부기 앱'],[11.7,'회원가입'],[29.35,'PIN 입력']];
 const a=[[0,'가입 후 PIN'],[31.95,'처음 가입'],[61.3,'가입 중 PIN']];
 if(!ci)a.push([81.7,'구글 가입'],[106.2,'학급 관리'],[135.35,'어휘 진단'],[146.75,'수업 준비'],[177.9,'활동 시연'],[x.script[41][0],'피드백']);return a;
 }
 if(k==='trial')return [[0,'결승선'],[5.42,'재판 시작'],[23.95,'투표'],[41.2,'본문 확인'],[55.8,'생각 나누기']];
 const special={
 'read-word':[[3,'밑줄 누르기'],[4,'시합의 뜻']],
 quiet:[[0,"곰 역할을 맡은 소미"],[4,"나만 모르나?"],[6,"밑줄 누르기"],[8,"속삭이다의 뜻"],[11,"다시 역할 읽기"],[14,"역할 바꾸기"]],
 languages:[[1,'언어 선택'],[3,'나란히 보기'],[7,'낱말 뜻풀이']],
 student:[[1,'로그인'],[6,'나의 책상'],[9,'활동 제출'],[13,'다시 쓰기']],workshop:[[0,"재밌었다. 끝?"],[3,"다음 날 아침"],[6,"이야기 공방"],[8,"첫 문장 쓰기"],[10,"그림 그리기"],[12,"공개 범위"],[14,"다음 장은 어디 있어?"]],admin:[[1,'권한'],[4,'학교 현황'],[8,'우리 반'],[10,'교육청']],prepare:[[0,"종이 울리기 직전"],[4,"선생님의 고민"],[5,"수업 만들기"],[6,"그림책 3차시"],[8,"활동지 고치기"],[10,"질문 바꾸기"],[11,"학급에 적용"],[12,"학생에게 배포"],[13,"다음 날 교실"]],trace:[[1,'기록'],[4,'한마디'],[7,'고친 답']],words:[[0,"바꾸고 싶은 책"],[4,"어휘력 진단"],[7,"점수와 풀이 설정"],[8,"학생별 기록"],[9,"유리 구두와 낱말"],[11,"보물 상자 속 편지"],[15,"준이의 선택"]],bridge:[[0,"린의 첫 수업"],[4,"선생님의 고민"],[6,"베트남어 선택"],[8,"나란히 보기"],[11,"베트남어로 읽기"],[13,"한국어로 읽기"],[15,"시합의 뜻"],[17,"쉬는 시간"]]};
 return (special[k]||[]).map(([i,s])=>[x.script[i][0],s]);
}



const guideNames=['전체 안내','가입과 PIN','이미 가입한 선생님','처음 가입하는 선생님']
const bonusPaths=['','../../bookie-films-3/bonus/howto-teacher.mp4','../../bookie-films-4/bonus/PinOnly.mp4','../../bookie-films-2/bonus/JoinOnly.mp4']
const guidePaths=['','../promo/video/howto-teacher.mp4','theater/PinOnly.mp4','theater/JoinOnly.mp4']
const at=(n,t)=>{let b=document.createElement('button');b.innerHTML='<time>'+sec(n)+'</time> '+esc(t)
 b.onclick=()=>{const args=new URLSearchParams(location.hash.slice(1));args.set('t',n);history.replaceState(history.state,'','#'+args);text($('#copy'),'share','링크 복사');movie.currentTime=n;movie.play().catch(()=>{});$('#details').scrollTop=0};return b}
function controls(){
 const a=$('#repeat'),b=$('#mute')
 text(a,'loop',mode==='one'?'한 편 반복':'연속 재생')
 a.setAttribute('aria-pressed',mode==='one');a.title=mode==='one'?'누르면 연속 재생':'누르면 한 편 반복'
 movie.loop=mode==='one'
 text(b,movie.muted?'mute':'sound',movie.muted?'소리 켜기':'소리 끄기')
 b.setAttribute('aria-pressed',!movie.muted)
}
$('#repeat').onclick=()=>{mode=mode==='one'?'all':'one';controls()}
$('#mute').onclick=()=>{movie.muted=!movie.muted;wantAudio=!movie.muted;controls();if(movie.paused)movie.play().catch(()=>{})}
movie.onvolumechange=()=>{wantAudio=!movie.muted;controls()}
function requestFull(){const el=stage
 if(document.fullscreenElement){document.exitFullscreen().catch(()=>{});return}
 if(el.requestFullscreen)el.requestFullscreen().catch(()=>{})
 else if(movie.webkitEnterFullscreen)movie.webkitEnterFullscreen()
}
$('#expand').onclick=requestFull
$('#copy').onclick=async()=>{
 let path=location.href
 try{await navigator.clipboard.writeText(path);text($('#copy'),'share','복사 완료')}catch{window.prompt('이 영상의 주소',path)}
}
function configure(m){
 const ch=$('#chapters'),lines=$('#lines'),gs=$('#guides')
 gs.replaceChildren();ch.replaceChildren();lines.replaceChildren()
 if(m.key==='mentor'){
 guideNames.forEach((name,i)=>{const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',i===guide)
 b.onclick=()=>{guide=i;loadFilm(0,0,true)};gs.append(b)})
 }
 for(const [n,t]of chapters(m,guide))ch.append(at(n,t))
 $('#transcript').open=false;$('#transcript').hidden=!!guide||!m.script?.length
 if(!guide&&m.script?.length)for(const [n,t] of m.script)lines.append(at(n,t))
 $('#save').hidden=false
 $('#try').textContent='부기 체험관'
 if(['mentor','teacher','prepare','trace','admin','question','words','reasons','year'].includes(m.key)){
 $('#try').href='https://bookie.io.kr/teacher/';text($('#try'),'out','교사 화면')
 }else if(['tokki','anne','prince','swallow'].includes(m.key)){
 $('#try').href='https://bookie.io.kr/seojae?read='+encodeURIComponent(m.key==='anne'?'빨간 머리 앤':m.key==='tokki'?'토끼와 거북이':'행복한 왕자');text($('#try'),'book','책 읽기')
 }else{$('#try').href='../promo/experience/index.html';text($('#try'),'out','부기 체험관')}
}
function active(v){for(let a of $$('nav a'))a.dataset.view===v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')}
function loadFilm(dir=0,t=0,update=true){
 const m=live=queue[step],id=++serial
 if(!m){end();return}
 const src=guide?bonusPaths[guide]:m.src,fmt=guide?guideNames[guide]:m.format
 if(update)history.replaceState(history.state,'','#play='+m.key+(queue===opening?'&series=opening':queue===reading?'&series=reading':'')+(guide?'&c='+guide:''))
 active(queue!==opening&&m.short?'shorts':here)
 box.classList.toggle('vert',!!m.portrait)
 $('#back span').textContent=here==='all'?'모아보기':'둘러보기'
 $('#name').textContent=guide?guideNames[guide]:m.title
 $('#kind').textContent=fmt;$('#length').textContent=guide?'':len(m.dur)
 $('#about').textContent=m.feature||m.topic
 $('#details').scrollTop=0
 $$('.pos').forEach(e=>e.textContent=(step+1)+' / '+queue.length)
 for(let id of ['#last','#more','#previous','#next'])$(id).disabled=queue.length<=1
 text($('#copy'),'share','링크 복사')
 saveAs($('#original'),m,'원본',guide?guidePaths[guide]:m.original,'mp4')
 if(guide)$('#original').download='부기_'+guideNames[guide]+'.mp4'
 $('#save').onclick=()=>download(guide?{...m,title:guideNames[guide],original:guidePaths[guide],src,sub:src.slice(0,-4)+'.srt',originalSize:0,bytes:0,part:true}:m)
 configure(m)
 document.title=$('#name').textContent+' | 부기 상영관'
 $('.error').hidden=true
 movie.pause();movie.poster=guide?'':m.cover;movie.muted=!wantAudio
 movie.src=src
 controls()
 if(!dialog.open)dialog.showModal()
 if(dir&&!reduce.matches)$('#reel').animate([{opacity:.36,transform:'translateY('+(dir*26)+'%) scale(.98)'},{opacity:1,transform:'none'}],{duration:270,easing:'cubic-bezier(.23,.79,.22,1)'})
 movie.onloadedmetadata=()=>{if(serial!==id)return;$('#length').textContent=len(movie.duration)
 if(t>0&&t<movie.duration)movie.currentTime=t}
 movie.onerror=()=>{if(serial===id&&movie.getAttribute('src'))$('.error').hidden=false}
 movie.play().catch(e=>{if(id!==serial||e.name==='AbortError')return;movie.muted=true;wantAudio=false;controls();movie.play().catch(()=>{if(id===serial)$('.error').hidden=false})})
}
function openFilm(m,ls,isShort=false,full=false,fromURL=false,chapter=0,t=0){
 off();clearTimeout(clock)
 if(!dialog.open){
  returnEl=document.activeElement
  originHash='#'+here
  if(!fromURL){history.pushState({watch:true,base:here},'','#play='+m.key)}
 }
 wantAudio=!fromURL;queue=ls.length&&ls.includes(m)?ls:[m]
 step=queue.indexOf(m);guide=m.key==='mentor'&&guideNames[chapter]?chapter:0
 mode=full||isShort?'all':'one';loadFilm(0,t,!fromURL)
 if(full&&!fromURL)requestFull()
}
function advance(dir){
 if(!dialog.open||dl.open)return
 if(queue.length<2){movie.currentTime=0;movie.play().catch(()=>{});return}
 guide=0;step=(step+dir+queue.length)%queue.length;loadFilm(dir)
}
function end(){
 if(!dialog.open)return
 ++serial;live=null;movie.onerror=null;movie.onloadedmetadata=null
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 unplug(movie);dialog.close()
 $('nav [aria-current]')?.removeAttribute('aria-current')
 document.title='부기 상영관 | 한 권에서 시작한 우리 반 이야기'
 if(returnEl&&returnEl.isConnected)returnEl.focus({preventScroll:true})
 active(here);runClock()
}
function goBack(){
 if(history.state?.watch)history.back()
 else{history.replaceState(null,'',originHash||'#home');end();route()}
}
$('#close').onclick=$('#back').onclick=goBack
dialog.oncancel=e=>{e.preventDefault();goBack()}
dialog.onclick=e=>{if(e.target===dialog)goBack()}
$('#previous').onclick=$('#last').onclick=()=>advance(-1)
$('#next').onclick=$('#more').onclick=()=>advance(1)
$('#retry').onclick=()=>loadFilm(0)
movie.onended=()=>{if(mode==='all')advance(1)}
let lastScroll=0,start=null
stage.addEventListener('wheel',e=>{
 if(!live?.short||e.ctrlKey||Math.abs(e.deltaY)<10||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
 e.preventDefault()
 if(performance.now()-lastScroll<490)return
 lastScroll=performance.now();advance(e.deltaY>0?1:-1)
},{passive:false})
function swipe(node,callback,vertical){
 let x,y
 node.addEventListener('touchstart',e=>{const t=e.touches[0];x=t.clientX;y=t.clientY},{passive:true})
 node.addEventListener('touchend',e=>{
 if(x==null)return
 const t=e.changedTouches[0],dy=y-t.clientY,dx=x-t.clientX
 const [a,b]=vertical?[dy,dx]:[dx,dy];x=null
 if(Math.abs(a)>49&&Math.abs(a)>1.3*Math.abs(b)){if(e.cancelable)e.preventDefault();callback(a>0?1:-1)}
 },{passive:false})
 node.addEventListener('touchcancel',()=>{x=null})
}
swipe(stage,advance,true);swipe($('#feature'),n=>showSlide(slide+n),false)
document.addEventListener('keydown',e=>{
 if(dl.open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,select,textarea'))return
 if(!dialog.open){
 if(e.key==='/'){e.preventDefault();$('#find').click()}
 return
 }
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();if(!e.repeat)advance(e.key==='ArrowDown'?1:-1)}
 else if(e.key.toLowerCase()==='m'){e.preventDefault();$('#mute').click()}
 else if(e.key.toLowerCase()==='f'){e.preventDefault();requestFull()}
 else if(e.code==='Space'&&!e.target.closest('button,a,summary,video')){e.preventDefault();if(movie.paused)movie.play().catch(()=>{});else movie.pause()}
})
function route(){
 const h=location.hash.slice(1),p=new URLSearchParams(h),name=p.get('play')||p.get('w')
 if(dl.open)dl.close()
 if(h==='opening'){openFilm(opening[0],opening,true,false,true);return}
 if(h==='reading'&&reading.length){openFilm(reading[0],reading,true,false,true);return}
 if(h==='shorts'||name){
 const k=h==='shorts'?shorts[0].key:p.has('play')&&idx.has(name)?name:Object.hasOwn(alias,name)?alias[name]:name
 const m=idx.get(k)
 if(m){
 const fromNav=h==='shorts'
 if(p.get('series')==='opening'&&opening.includes(m)){openFilm(m,opening,true,false,true,0,Number(p.get('t'))||0);return}
 openFilm(m,p.get('series')==='reading'&&m.readingSeries?reading:m.short?shorts:films,m.short,false,true,Number(p.get('c'))||0,Number(p.get('t'))||0)
 if(fromNav)history.replaceState(history.state,'','#play='+m.key)
 return
 }
 }
 end()
 const tab=h||new URLSearchParams(location.search).get('series')
 const prev=here;here=['all','read'].includes(tab)?'all':'home'
 $('#home').hidden=here!=='home';$('#all').hidden=here!=='all'
 active(here)
 if(tab==='read')reset('moment')
 if(tab==='short'){openFilm(shorts[0],shorts,true,false,true);return}
 if(here==='all'&&!tiles.children.length)list()
 if(prev!==here)window.scrollTo(0,0)
 runClock()
}
$('nav a[data-view="shorts"]').onclick=e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();openFilm(shorts[0],shorts,true)}
window.addEventListener('hashchange',route)
hold();showSlide(0);route()
})()
