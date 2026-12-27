const $ = s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const home=$('#home'), panel=$('#panel'), mode=document.body.className;
const venue=id=>venues.find(r=>r.id===id);
const fmt=n=>String(n).padStart(2,'0');
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const img=(v,n=0,attrs='')=>v.img[n]? '<img draggable="false" src="media/'+v.img[n]+'" alt="'+escapeText(v.alt[n]||v.name)+'" '+attrs+'>':'<span class="missing">사진 준비 중</span>';
const paths={next:'M3 12h17m-7-7 7 7-7 7',prev:'M21 12H4m7-7-7 7 7 7',down:'M12 3v17m-7-7 7 7 7-7',exit:'M5 19 19 5M6 5h13v13',search:'M18 10a7.5 7.5 0 1 0-15 0 7.5 7.5 0 1 0 15 0Zm-2 6 5 5',book:'M5 3h14v18l-7-5-7 5z',close:'M5 5l14 14M5 19 19 5',zoom:'M18 10a7.5 7.5 0 1 0-15 0 7.5 7.5 0 1 0 15 0Zm-2 6 5 5M7 10h7m-3.5-3.5v7',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',star:'M12 0Q13 11 24 12 13 13 12 24 11 13 0 12 11 11 12 0Z',menu:'M2 8h20M2 15h20',pin:'M12 22C9 19 4 14 4 9a8 8 0 1 1 16 0c0 5-5 10-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0'};
const ic=k=>'<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
const btn=(k,act,label,cls='round')=>'<button class="'+cls+'" data-action="'+act+'" aria-label="'+label+'" title="'+label+'">'+ic(k)+'</button>';
const logo='<svg class="mark" viewBox="0 0 47 46" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 42V23a20 20 0 0 1 40 0v19H30V23a7 7 0 0 0-14 0v19H3ZM9.5 42V23a13.5 13.5 0 0 1 27 0v19"/><path d="M23 22q1 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10Z" fill="currentColor" stroke="none"/></svg>';
const brand='<a class="brand" href="#home" aria-label="붐 베트남 홈">'+logo+'<span>BOOM<small>VIETNAM</small></span></a>';
function header(nav){return '<header>'+brand+'<nav>'+nav+'</nav><div class="tools">'+btn('search','search','공간 검색','plain')+btn('book','saved','저장한 공간','plain')+btn('menu','menu','메뉴','plain burger')+'</div></header>'}
let saved=[];
try {saved=JSON.parse(localStorage.getItem('boom-shortlist')||'[]')} catch {}
function pin(id){return '<button class="pin round" data-action="pin" data-id="'+id+'" aria-label="저장" aria-pressed="'+saved.includes(id)+'">'+ic('book')+'</button>'}
function save(id){
 saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];
 try{localStorage.setItem('boom-shortlist',JSON.stringify(saved))}catch{}
 $$('.pin[data-id="'+id+'"]').forEach(b=>b.setAttribute('aria-pressed',saved.includes(id)))
 if($('#results')&&listing.onlySaved) results()
}
let current=null,step=0,listing=null;
function show(html,cls='paper'){
 panel.className=cls;
 panel.innerHTML=html;
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;
 document.body.classList.add('locked');
 panel.querySelector('button')?.focus({preventScroll:true})
}
panel.onclose=()=>{document.body.classList.remove('locked');current=null;listing=null;panel.innerHTML=''};
panel.addEventListener('click',e=>{if(e.target===panel){let b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close()}})
function head(text,back=''){return '<div class="phead">'+(back?btn('prev',back,'뒤로','plain'):'')+'<strong>'+text+'</strong>'+btn('close','close','닫기','plain')+'</div>'}
const cities=[...new Set(venues.map(x=>x.city))];
function archive(city='',onlySaved=false,q=''){
 listing={city,onlySaved,q};current=null;
 show(head(onlySaved?'저장한 공간':'베트남 마사지 · 공간 찾기')+'<section class="lib"><label>'+ic('search')+'<input type="search" id="query" placeholder="도시, 이름, 거리 또는 궁금한 점" aria-label="공간 검색"></label><div class="filters">'+['',...cities].map(x=>'<button data-action="filter" data-id="'+x+'">'+(x||'전체')+'</button>').join('')+'</div><div id="results" aria-live="polite"></div></section>');
 $('#query').value=q;$('#query').oninput=e=>{listing.q=e.target.value;results()};results()
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').replace(/[ -]/g,'');
function lookup(v,q){
 const info=mode==='gallery'?intentIndex[v.id]:null;
 const words=[v.city,v.name,v.vn,v.id,v.street,info?.name,...(info?.aliases||[])].filter(Boolean).map(norm);
 const input=norm(q),direct=info?.keys.find(([k])=>norm(k)===input);
 if(direct)return {score:100,hit:direct};
 if(!input||words.some(s=>s.includes(input)))return {score:60};
 const pieces=q.trim().split(/\s+/).map(norm);
 const rest=pieces.filter(x=>!words.some(w=>w.includes(x)));
 if(!rest.length)return {score:40};
 const hit=info?.keys.find(([t])=>rest.every(x=>norm(t).includes(x)));
 if(hit)return {score:30,hit};
 const withoutCity=input.replace(norm(v.city),'');
 for(const name of words.sort((a,b)=>b.length-a.length)){
  if(!name||!withoutCity.startsWith(name)||name===norm(v.city))continue;
  const end=withoutCity.slice(name.length);
  if(!end)return {score:50};
  const related=info?.keys.find(([k])=>norm(k).includes(end));
  if(related)return {score:20,hit:related}
 }
 return null
}
function results(){
 const {city,q,onlySaved}=listing;
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===city));
 const list=venues.filter(v=>(!onlySaved||saved.includes(v.id))&&(!city||v.city===city)).map(v=>({v,res:lookup(v,q)})).filter(x=>x.res).sort((a,b)=>b.res.score-a.res.score);
 $('#results').innerHTML='<p>'+list.length+'곳 · 기존 자료 기준 · 방문 전 확인 필요</p>'+list.map(({v,res})=>{
 const info=mode==='gallery'?intentIndex[v.id]:null;
 const line=res.hit?res.hit[0]+'　↗':v.street.split(',')[0];
 return '<div class="result"><button data-action="open" data-id="'+v.id+'" data-target="'+(res.hit?.[1]||'')+'">'+(v.front?img(v,0,'loading="lazy"'):'<span class="missing">외관 사진 확인 중</span>')+'<span><small>'+v.city+'</small><b>'+escapeText(info?.name||v.name)+'</b><small>'+escapeText(line)+'</small></span></button>'+pin(v.id)+'</div>'
 }).join('')+(!list.length?'<p>'+(onlySaved?'저장할 공간의 책갈피를 눌러 주세요.':'다른 이름이나 도시로 검색해 보세요.')+'</p>':'')
}
function openRoom(id,at=0,target=''){
 location.assign(intentIndex[id].page+(target?'#'+target:''))
}
function info(){location.assign("guide/index.html")}
function menu(){show(head('메뉴')+'<div class="menu">'+[['search','도시별 공간 찾기'],['saved','저장한 공간'],['cities','여섯 도시 가이드'],['catalogue','전체 52곳'],['info','이용 안내']].map(([act,x])=>'<button data-action="'+act+'">'+x+ic('next')+'</button>').join('')+'</div>')}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 const {action:a,id}=b.dataset;
 switch(a){
 case 'close':panel.close();break;
 case 'back':if(listing) archive(listing.city,listing.onlySaved,listing.q);else panel.close();break;
 case 'pin':save(id);break;
 case 'search':archive(id||'');if(!id)$('#query').focus();break;
 case 'saved':archive('',true);break;
 case 'menu':menu();break;
 case 'info':info();break;
 case 'cities':cityIndex();break;case 'catalogue':panel.close();chooseCity('');location.hash='collection';break;
 case 'filter':listing.city=id;results();break;
 case 'open':openRoom(id,0,b.dataset.target);break;
 case 'stop':openRoom(current.id,Number(id));break;
 case 'forward':openRoom(current.id,step+1);break;
 case 'copy':try{await navigator.clipboard.writeText($('#question').textContent);b.textContent='복사 완료'}catch{window.getSelection().selectAllChildren($('#question'));b.textContent='선택한 질문을 복사해 주세요'}break;
 default:break
 }
});

window.addEventListener('pageshow',()=>{
 try{saved=JSON.parse(localStorage.getItem('boom-shortlist')||'[]')}catch{}
 if(panel.open&&listing)results()
});
