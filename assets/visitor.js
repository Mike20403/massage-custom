const one=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const item=venues.find(v=>v.id===document.body.dataset.venue);
const icons={back:'M20 12H3m7 7-7-7 7-7',down:'M12 2v19m-7-7 7 7 7-7',up:'M12 21V3m-7 7 7-7 7 7',go:'M4 20 19 5M5 5h14v14',forward:'M3 12h17m-7-7 7 7-7 7',book:'M5 3h14v18l-7-5-7 5z',copy:'M7 8h12v13H7zM4 17H3V3h12v2'};
for(const el of all('[data-symbol]')) el.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[el.dataset.symbol]+'"/></svg>';
function setPhoto(img,index){
 img.src='../media/'+item.img[index];img.alt=item.alt[index];img.dataset.photo=index
}
all('img[data-photo]').forEach(el=>setPhoto(el,Number(el.dataset.photo)));
const storage='boom-shortlist';
let saved=[];
try{saved=JSON.parse(localStorage.getItem(storage)||'[]')}catch{}
function mark(){all('[data-save]').forEach(b=>b.setAttribute('aria-pressed',saved.includes(item.id)))}
mark();
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-save')){
  saved=saved.includes(item.id)?saved.filter(x=>x!==item.id):[...saved,item.id];mark();
  try{localStorage.setItem(storage,JSON.stringify(saved))}catch{}
 }
 if(b.classList.contains('photo')||b.dataset.enlarge){
  const src=b.dataset.enlarge?one(b.dataset.enlarge):b.querySelector('img');
  const d=document.createElement('dialog');d.setAttribute('aria-label','사진 확대');
  const picture=new Image();picture.src=src.src;picture.alt=src.alt;
  d.innerHTML='<button aria-label="사진 닫기">×</button>';d.prepend(picture);document.body.append(d);d.showModal();
  d.onclick=()=>d.close();d.onclose=()=>d.remove()
 }
 if(b.dataset.copy){
  const target=one(b.dataset.copy),old=b.innerHTML;
  const extra=target.id==='question' && one('#noteExtra:not([hidden])');
  const message=target.innerText+(extra?'\n'+extra.innerText:'');
  try{await navigator.clipboard.writeText(message);b.textContent='복사했어요'}
  catch{
   const selection=getSelection(),range=document.createRange();
   range.setStartBefore(target);range.setEndAfter(extra||target);
   selection.removeAllRanges();selection.addRange(range);
   b.textContent='선택한 문구를 복사하세요'}
  setTimeout(()=>b.innerHTML=old,2000)
 }
});

// Open the exact answer selected in search, including the second part of compound questions.
function revealAnswer(){
 const anchor=location.hash.slice(1);
 if(!/^answer-\d+$/.test(anchor))return;
 const answer=document.getElementById(anchor);
 if(!answer)return;
 if(answer.matches('details'))answer.open=true;
 if(answer.hasAttribute('data-next-answer') && answer.nextElementSibling?.matches('details'))answer.nextElementSibling.open=true;
 answer.scrollIntoView({block:'start',behavior:'instant'});
}
window.addEventListener('hashchange',revealAnswer);
revealAnswer();
