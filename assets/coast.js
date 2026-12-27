(() => {
  const el=s=>document.querySelector(s), set=s=>[...document.querySelectorAll(s)];
  const pick=el('#selection');
  const buttons=set('#tool [aria-controls]');
  buttons.forEach(button=>button.addEventListener('click',()=>{
    buttons.forEach(b=>{
      b.setAttribute('aria-pressed',String(b===button));
      document.getElementById(b.getAttribute('aria-controls')).hidden=b!==button;
    });
    if(el('.phrase')) el('.phrase').dataset.copy='#'+button.getAttribute('aria-controls');
    pick.textContent='['+button.textContent+'] ';
  }));
  const clock=el('.clock input');
  if(clock){
    const select=el('.clock select');
    const show=m=>(m>=1440?'다음 날 ':'')+String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
    function recalc(){
      const [h,m]=clock.value.split(':').map(Number), start=h*60+m;
      const end=start+(select?Number(select.value):80);
      if(!clock.validity.valid||!Number.isFinite(start)){
        el('output').textContent='시와 분을 모두 입력해 주세요.';pick.textContent='';return;
      }
      const diff=1440-end;
      el('output').textContent=select?'종료 '+show(end)+' 예상. '+(start<600?'오전 10시 오픈 기록보다 이릅니다.':diff>0?'자정까지 '+diff+'분 남아요.':diff===0?'자정에 끝나므로 대기할 여유가 없습니다.':'자정을 '+(-diff)+'분 넘겨요. 당일 마감을 확인하세요.'):'60분 뒤 '+show(start+60)+' · 준비까지 약 80분이면 '+show(end)+'에 나올 수 있어요.'+(start<720?' 정오 오픈 전 시각입니다.':start>=1410?' 채널별 마지막 접수 시각을 확인하세요.':'');
      pick.textContent='['+clock.value+' 입실 희망'+(select?' · '+select.value+'분':'')+'] ';
    }
    el('.clock').addEventListener('input',recalc);recalc();
  }
  el('a[href="#sources"]').addEventListener('click',()=>{el('#sources').open=true});
})();
