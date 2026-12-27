(()=>{
 const button=document.querySelector('#route [data-note]');
 const extra=document.getElementById('noteExtra');
 button.addEventListener('click',()=>{
  const enabled=extra.hidden;
  extra.textContent=enabled?document.getElementById('korean-note').innerText:'';
  extra.hidden=!enabled;
  button.setAttribute('aria-pressed',String(enabled));
  button.textContent=enabled?'문의에 추가됨　✓ 삭제':'한국어 문의에 추가 ＋';
 });
})();
for(const ready of document.querySelectorAll('#route [data-ready]')){
 ready.onclick=()=>{
  const active=ready.getAttribute('aria-pressed')!=='true';
  ready.setAttribute('aria-pressed',active);
  ready.textContent=active?'✓':'□';
 };
}
