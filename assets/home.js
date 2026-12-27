$('.mast').innerHTML=header('<button data-action="cities">도시별 가이드</button><a href="#collection">전체 52곳</a><button data-action="info">이용 안내</button>');
$('footer').insertAdjacentHTML('afterbegin',brand);
const regions=$('.regions'),directory=$('.directory');
const counts=new Map(cities.map(city=>[city,venues.filter(v=>v.city===city).length]));
for(const city of ['',...cities]){
 const b=document.createElement('button');
 b.type='button';b.dataset.city=city;
 b.innerHTML=(city||'전체')+' <sup>'+(city?counts.get(city):venues.length)+'</sup>';
 b.onclick=()=>chooseCity(city);
 regions.append(b);
}
regions.insertAdjacentHTML('beforeend','<button data-action="search">'+ic('search')+' 검색</button>');
const layout=$('.view-choice');
function chooseCity(city){
 for(const b of regions.querySelectorAll('[data-city]'))b.setAttribute('aria-pressed',String(b.dataset.city===city));
 for(const a of directory.children)a.hidden=!!city&&a.dataset.region!==city;
 $('#resultCount').textContent=city?city+' '+counts.get(city)+'곳':'전체 '+venues.length+'곳';
}
function displayEdition(active){
 directory.classList.toggle('illustrated',active);
 [...layout.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(!active))));
}
layout.firstElementChild.onclick=()=>displayEdition(true);
layout.lastElementChild.onclick=()=>displayEdition(false);
function fromHash(){
 const selected=venue(location.hash.slice(1));
 if(selected){
  chooseCity(selected.city);
  requestAnimationFrame(()=>document.getElementById(selected.id).scrollIntoView({behavior:'instant',block:'center'}))
 }else if(['','#home','#collection','#cities'].includes(location.hash))chooseCity('');
}
window.addEventListener('hashchange',fromHash);
for(const a of $$('a[href="#collection"]'))a.addEventListener('click',()=>chooseCity(''));
displayEdition(true);
fromHash();
// A long directory can also be entered directly at a deep venue hash.
const jump=document.createElement('a');
jump.className='filter-back';jump.href='#collection';jump.textContent='↑ 도시 선택';
jump.hidden=true;
document.body.append(jump);
function updateJump(){
 jump.hidden=innerWidth>850||panel.open||directory.getBoundingClientRect().top> -innerHeight*.7
}
addEventListener('scroll',updateJump,{passive:true});
addEventListener('resize',updateJump);
new MutationObserver(updateJump).observe(panel,{attributeFilter:['open']});
updateJump();

const hall=$('.hall'),doors=$$('.door'),museum=$('.museum'),motion=matchMedia('(prefers-reduced-motion:reduce)');
const places=['center','right','far-right','away','far-left','left'];
const play=$('.playback'),caption=$('#caption');
let position=0,timer,paused=motion.matches,inView=true,touch=null;
function cityIndex(){show(head('도시별 가이드')+$('#cityList').innerHTML)}
$('.arrows').innerHTML=btn('prev','previous-city','이전 도시')+btn('next','next-city','다음 도시');
$('.tools').insertAdjacentHTML('afterbegin','<a class="allLink" href="#collection">전체 52곳</a>');
function schedule(){
 clearTimeout(timer);
 if(paused||document.hidden||panel.open||!inView||touch)return;
 timer=setTimeout(()=>move(1),5200)
}
function setPaused(value){
 paused=value;
 play.textContent=paused?'▶':'Ⅱ';
 play.setAttribute('aria-label',paused?'자동 넘김 재생':'자동 넘김 일시 정지');
 caption.setAttribute('aria-live',paused?'polite':'off');
 schedule()
}
function move(delta){
 position=(position+delta+doors.length)%doors.length;
 doors.forEach((d,i)=>{
  const spot=(i-position+doors.length)%doors.length;
  d.dataset.place=places[spot];
  d.inert=spot>1&&spot<doors.length-1;
  d.tabIndex=spot===0?0:-1;
  d.setAttribute('aria-label',d.dataset.city+(spot?' 선택':' 마사지 '+d.dataset.total+'곳 보기'))
 });
 const current=doors[position],{city,roman,total}=current.dataset;
 caption.innerHTML='<div class="inscription"><div class="label" lang="vi">'+roman+'</div><h1>'+city+'</h1><a class="go" href="'+current.getAttribute('href')+'">'+total+'곳 둘러보기 '+ic('next')+'</a></div>';
 $('#count b').textContent=fmt(position+1);
 $('#count i').style.left=position*100/doors.length+'%';
 schedule()
}
doors.forEach((d,i)=>d.onclick=e=>{
 if(i===position||e.metaKey||e.ctrlKey)return;
 e.preventDefault();move(d.dataset.place==='right'?1:-1);
});
$('.arrows').onclick=e=>{
 const button=e.target.closest('button');if(button)move(button.dataset.action==='next-city'?1:-1)
};
play.onclick=()=>setPaused(!paused);
museum.addEventListener('focusin',e=>{if(e.target!==play&&e.target.matches(':focus-visible'))setPaused(true)});
motion.addEventListener('change',e=>setPaused(e.matches));
document.addEventListener('visibilitychange',schedule);
new MutationObserver(schedule).observe(panel,{attributes:true,attributeFilter:['open']});
new IntersectionObserver(([entry])=>{inView=entry.intersectionRatio>.42;schedule()},{threshold:[0,.42,.5]}).observe(museum);
// The browser owns vertical scrolling and pinch zoom. Horizontal drags scrub the
// existing arch transforms, including the two doors entering from the wings.
let dragFrames=[],suppressedUntil=0,raf=0;
const clampSlide=x=>Math.max(-1,Math.min(1,x));
function poses(){
 // Use the actual CSS poses so drag and autoplay agree across breakpoints.
 const values=[];
 doors.forEach((d,i)=>values[(i-position+doors.length)%doors.length]=getComputedStyle(d).transform);
 return values
}
function drawDrag(){
 raf=0;
 if(!touch?.dragging)return;
 const f=touch.fraction;
 for(const frame of dragFrames)frame.currentTime=500+500*f;
}
function beginScrub(){
 museum.classList.add('dragging');
 const states=poses();
 doors.forEach((d,i)=>{
  const spot=(i-position+doors.length)%doors.length;
  if(spot===3)return;
  const steps=[spot+1,spot,spot-1].map(n=>{
   const phase=(n+doors.length)%doors.length,center=phase===0;
   return {transform:states[phase],opacity:center||phase===1||phase===5?1:0}
  });
  const frame=d.animate(steps,{duration:1000,fill:'both'});
  frame.pause();frame.currentTime=500;dragFrames.push(frame)
 })
}
function startPan(x,y,kind){
 if(touch||panel.open)return;
 touch={x,y,kind,last:x,lastTime:performance.now(),fraction:0,velocity:0,width:Math.min(innerWidth*.68,470)};
 schedule()
}
function pan(x,y){
 if(!touch)return;
 const dx=x-touch.x,dy=y-touch.y;
 if(!touch.dragging){
  if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;
  if(Math.abs(dy)>=Math.abs(dx)*.95){endPan(true);return}
  touch.dragging=true;
  beginScrub()
 }
 const now=performance.now(),dt=now-touch.lastTime;
 if(dt>0)touch.velocity=(touch.last-x)/dt;
 touch.last=x;touch.lastTime=now;
 touch.fraction=clampSlide(-dx/touch.width);
 if(!raf)raf=requestAnimationFrame(drawDrag)
}
function endPan(cancel=false){
 const t=touch;
 if(!t)return;
 touch=null;
 if(!t.dragging){schedule();return}
 cancelAnimationFrame(raf);raf=0;
 suppressedUntil=performance.now()+350;
 const fling=performance.now()-t.lastTime<100&&Math.abs(t.velocity)>.35&&Math.abs(t.fraction)>.07;
 const delta=cancel?0:fling?Math.sign(t.velocity):Math.abs(t.fraction)>.2?Math.sign(t.fraction):0;
 const frames=dragFrames;dragFrames=[];
 // Freeze the scrubbed position before easing into the adjacent door.
 frames.forEach(f=>{const el=f.effect.target,style=getComputedStyle(el);el.style.transform=style.transform;el.style.opacity=style.opacity;f.cancel()});
 if(delta)move(delta);else schedule();
 void hall.offsetWidth;
 museum.classList.remove('dragging');
 museum.classList.add('settling');
 for(const d of doors){d.style.removeProperty('transform');d.style.removeProperty('opacity')}
 clearTimeout(endPan.timer);
 endPan.timer=setTimeout(()=>museum.classList.remove('settling'),390)
}
museum.addEventListener('click',e=>{
 if(e.detail&&performance.now()<suppressedUntil&&e.target.closest('.door,.go')){
  e.preventDefault();e.stopPropagation()
 }
},true)
museum.addEventListener('touchstart',e=>{
 if(e.touches.length!==1){endPan(true);return}
 if(e.target.closest('.mast,.base'))return;
 const p=e.touches[0];startPan(p.clientX,p.clientY,'touch')
},{passive:true});
museum.addEventListener('touchmove',e=>{
 if(touch?.kind!=='touch')return;
 if(e.touches.length!==1){endPan(true);return}
 const p=e.touches[0];pan(p.clientX,p.clientY)
},{passive:true});
museum.addEventListener('touchcancel',()=>endPan(true),{passive:true});
museum.addEventListener('touchend',e=>{
 if(touch?.kind!=='touch')return;
 const p=e.changedTouches[0];
 if(p&&p.clientX!==touch.last)pan(p.clientX,p.clientY);
 endPan()
},{passive:true});
hall.addEventListener('pointerdown',e=>{
 if(e.pointerType==='mouse'&&e.button===0)startPan(e.clientX,e.clientY,'mouse')
});
window.addEventListener('pointermove',e=>{if(touch?.kind==='mouse')pan(e.clientX,e.clientY)});
window.addEventListener('pointerup',()=>{if(touch?.kind==='mouse')endPan()});
window.addEventListener('blur',()=>endPan(true));
window.addEventListener('orientationchange',()=>endPan(true));
document.addEventListener('keydown',e=>{
 if(touch||!inView||panel.open||e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();
 const hadFocus=doors.includes(document.activeElement)||caption.contains(document.activeElement);
 move(e.key==='ArrowLeft'?-1:1);
 if(hadFocus)doors[position].focus({preventScroll:true})
});
if(matchMedia('(hover:hover)').matches){
 museum.addEventListener('pointermove',e=>{if(!motion.matches&&!touch)$('.scenery').style.transform='rotateY('+((e.clientX/innerWidth-.5)*-3)+'deg) rotateX('+((e.clientY/innerHeight-.5)*1.7)+'deg)'});
 museum.onpointerleave=()=>$('.scenery').style.transform=''
}
move(0);setPaused(paused);
