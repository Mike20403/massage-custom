const labels={sign:'MANGO House & Spa 아래에 ‘다낭 사쿠라 DLG’가 적혀 있어요.',number:'왼쪽 유리문에 97이 보여요. 사진 한 장으로 현재 번지를 확정할 수는 없어요.',door:'파라솔 왼쪽, 검은 문틀 안쪽이 사진 속 입구입니다.'};
all('[data-focus]').forEach(b=>b.onclick=()=>{
 all('[data-focus]').forEach(a=>a.setAttribute('aria-pressed',a===b));
 one('.finder').dataset.look=b.dataset.focus;one('#legend').textContent=labels[b.dataset.focus]
});
one('.swap').onclick=e=>{
 const b=e.currentTarget,other=b.getAttribute('aria-pressed')==='false';
 b.setAttribute('aria-pressed',other);setPhoto(one('#roomPic'),other?4:3)
};
function update(){
 const t=one('#target').value,[h,m]=t.split(':').map(Number);
 const minutes=h*60+m-Number(one('#bags').value)-Number(one('#ride').value);
 const format=n=>String(n).padStart(2,'0');
 const time=(minutes<0?'전날 ':'')+format(Math.floor((1440+minutes)/60)%24)+':'+format((1440+minutes)%60);
 one('#leave').textContent=t?time:'—';
 one('#question').textContent='다낭 사쿠라 DLG 2호점 문의입니다. '+(t?'공항에 '+t+'까지 도착하려고 해요. '+time+'까지 퇴실하려면 몇 시에 시작해야 하나요? ':'')+'캐리어 보관 가능 시간, 예상 소요 시간과 총요금, 출입구 위치 핀을 알려 주세요.'
}
update();all('.boarding input, .boarding select').forEach(el=>el.oninput=update)
