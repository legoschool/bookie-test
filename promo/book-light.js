// Coordinates in the two published illustrations. The original image never moves.
(() => {
  const host = document.querySelector('[data-story-art]');
  if (!host) return;
  const hero = host.closest('.hero');
  const img = host.querySelector('img');
  const toggle = hero.querySelector('.story-toggle');
  const poster = host.dataset.storyArt === 'poster';
  const [width, height, scale, eyes] = poster
    ? [1920, 1080, 1.177, [[1140,399.5,-.25],[1250.6,371.8,-.22],[1515.7,365.3,.18],[1627,388.8,.21]]]
    : [720, 637, 1, [[159.2,246.9,-.25],[253.3,223.5,-.22],[478.5,217.9,.18],[573,237.9,.21]]];

  // Draw only a small transparent patch during the blink. Work in each eye's
  // local axes so the closed lash follows the child's head angle.
  function makeLid([x,y,angle]) {
    const layer = document.createElement('canvas');
    layer.width = layer.height = 96;
    layer.ariaHidden = 'true';
    layer.className = 'story-lid';
    const side = 48 * scale;
    Object.assign(layer.style, {
      width: 100*side/width+'%', height: 100*side/height+'%',
      left: 100*(x-side/2)/width+'%', top: 100*(y-side/2)/height+'%'
    });
    const ctx = layer.getContext('2d');
    const patch = document.createElement('canvas');
    patch.width = patch.height = 48;
    const p = patch.getContext('2d', {willReadFrequently:true});
    p.translate(24,24);
    p.rotate(-angle);
    p.scale(1/scale,1/scale);
    p.drawImage(img,-x,-y);
    p.resetTransform();
    const ink = p.getImageData(0,0,48,48);
    const skin = p.createImageData(48,48);
    // Interpolate between the two margins of each row, retaining the grain
    // from the nearby cheek. The only pixels covered are the ink and its edge.
    for (let row=6;row<42;row++) {
      const start = row*48;
      for (let col=13;col<35;col++) {
        const i = (start+col)*4;
        const t = (col-12)/23;
        const d = Math.hypot((col-23.5)/11.5,(row-23.5)/18.6);
        const a = Math.max(0,Math.min(1,(1-d)*8));
        if (!a) continue;
        for (let k=0;k<3;k++) {
          const left = ink.data[(start+12)*4+k], right = ink.data[(start+35)*4+k];
          const grain = ink.data[(start+(col<24?col-11:col+11))*4+k];
          skin.data[i+k] = .84*(left*(1-t)+right*t)+.16*grain;
        }
        skin.data[i+3] = 255*a;
      }
    }
    const back = document.createElement('canvas');
    back.width=back.height=48;
    back.getContext('2d').putImageData(skin,0,0);
    ctx.translate(48,48);
    ctx.rotate(angle);
    ctx.scale(2,2);
    ctx.lineWidth=3.6;
    ctx.lineCap='round';
    ctx.strokeStyle='#482a1a';
    host.append(layer);
    return shut => {
      ctx.clearRect(-30,-30,60,60);
      if (shut<=0) return;
      ctx.drawImage(back,-24,-24);
      const offset = 3.3*shut;
      if (shut<.98) {
        ctx.save();
        ctx.translate(0,offset);
        ctx.scale(1,1-shut);
        ctx.beginPath();
        ctx.ellipse(0,0,10.1,17.3,0,0,Math.PI*2);
        ctx.clip();
        ctx.drawImage(patch,-24,-24);
        ctx.restore();
      }
      if (shut>.62) {
        const t = Math.min(1,(shut-.62)/.38);
        ctx.globalAlpha=t;
        ctx.beginPath();
        ctx.moveTo(-9,offset-1.4);
        ctx.quadraticCurveTo(0,offset+5.5*t,9,offset-1.4);
        ctx.stroke();
        ctx.globalAlpha=1;
      }
    };
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'bookie:story-motion';
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  let enabled = !reduce.matches && choice!=='off';
  let ready=false, visible=true, running=false, lids=[];
  const modal = () => document.querySelector('#loopPlayer:not([hidden]),dialog[open]');
  const timers = [0,0], frames = [0,0];
  function blink(child) {
    if(!running || lids.length!==4) return;
    const start=performance.now();
    const paint = now => {
      if (!running) return;
      const ms=Math.max(0,now-start);
      // A quick close, a small hold, then a slower open.
      const t=ms<79 ? ms/79 : ms<=129 ? 1 : Math.max(0,1-(ms-129)/124);
      const amount=t*t*(3-2*t);
      lids[child*2](amount);
      lids[child*2+1](amount);
      if(ms<253) frames[child]=requestAnimationFrame(paint);
      else timers[child]=setTimeout(()=>blink(child),3350+child*420+Math.random()*2210);
    };
    frames[child]=requestAnimationFrame(paint);
  }
  function sync() {
    hero.classList.toggle('story-still',!enabled);
    const play = visible && !document.hidden && !modal();
    hero.classList.toggle('story-away',!play);
    const label=enabled?'첫 화면 움직임 멈추기':'첫 화면 움직임 켜기';
    toggle.setAttribute('aria-label',label);
    toggle.title=label;
    const active=!!(enabled && play && ready);
    if(active===running) return;
    running=active;
    for(let i=0;i<2;i++){
      clearTimeout(timers[i]);
      cancelAnimationFrame(frames[i]);
      if (active) timers[i]=setTimeout(()=>blink(i),i===0?1030:2330);
    }
    if (!active) lids.forEach(draw=>draw(0));
  }
  function init() {
    if (ready || img.naturalWidth!==width || img.naturalHeight!==height) return;
    // Keep the unmodified illustration if canvas readback is unavailable.
    try { lids=eyes.map(makeLid); } catch { return; }
    ready=true;
    sync();
  }
  toggle.hidden=false;
  toggle.addEventListener('click',()=>{
    enabled=!enabled;
    choice=enabled?'on':'off';
    hero.classList.toggle('story-chosen',enabled);
    try {localStorage.setItem(key,enabled?'on':'off');} catch {}
    sync();
  });
  reduce.addEventListener?.('change',()=>{enabled=!reduce.matches && choice!=='off';sync()});
  document.addEventListener('visibilitychange',sync);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(host);
  }
  const dialogObserver=new MutationObserver(sync);
  document.querySelectorAll('dialog,#loopPlayer').forEach(el=>{
    dialogObserver.observe(el,{attributes:true,attributeFilter:['open','hidden']});
  });
  sync();
  if (img.complete) init();
  else img.addEventListener('load',init,{once:true});
})();
