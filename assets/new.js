let active=2,people=3;
const copy=['금빛 아치 아래의 SAKURA 간판. 박당 거리에서 볼 수 있는 입구예요.','크림색 소파 위의 새 그림과 검은 격자문을 살펴보세요.','왼쪽에는 소파와 화면, 오른쪽에는 푸른 타일의 실내 풀.','함께 쓰는 공간에서 개인실로 이동하기 전, 남은 시간을 확인하세요.'];
function selectPanel(n){
 active=(4+n)%4;
 all('.panel').forEach((el,i)=>el.setAttribute('aria-pressed',i===active));
 one('#desc').textContent=copy[active]
}
selectPanel(active);
all('.panel').forEach((el,i)=>el.onclick=()=>i===active?one('.expand').click():selectPanel(i));
one('#prev').onclick=()=>selectPanel(active-1);
one('#next').onclick=()=>selectPanel(active+1);
document.addEventListener('keydown',e=>{
 if(e.target.matches('input')||one('dialog')||scrollY>innerHeight*.5||e.altKey||e.metaKey)return;
 if(e.key==='ArrowRight')selectPanel(active+1);if(e.key==='ArrowLeft')selectPanel(active-1)
});
let swipe;
one('.curtain').addEventListener('touchstart',e=>{swipe=e.touches.length===1?e.touches[0]:null},{passive:true});
one('.curtain').addEventListener('touchend',e=>{if(!swipe)return;
 const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY;swipe=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>1.25*Math.abs(dy))selectPanel(active+(dx<0?1:-1))},{passive:true});
function estimate(){
 const b=one('.packages [aria-pressed=true]'),price=Number(b.dataset.price),mins=Number(b.dataset.min),spent=one('#spent');
 one('#minus').disabled=people<=1;one('#plus').disabled=people>=12;
 one('#people').textContent=people+'명';
 one('#math').textContent=price+'만 동 × '+people+'명';
 one('#total').textContent=(price*10000*people).toLocaleString('ko-KR')+' VND';
 one('#delta').textContent=price===400?'30분 더 긴 Lux Pool을 선택하면 일행 전체 기준 '+people*100+'만 동이 더 들어요.':price===500?'VIP Pool보다 30분 더 길고, 총 '+people*100+'만 동이 더 들어요.':'Lux Pool과 시간은 같고, 총 '+people*300+'만 동이 더 들어요.';
 spent.max=mins;
 one('#used').textContent=spent.value+'분';
 one('.bars i').style.width=spent.value/mins*100+'%';
 one('#left').textContent=mins+'분 중 '+(mins-Number(spent.value))+'분이 남아요.';
 one('#question').textContent='다낭 박당 거리 뉴 사쿠라에 '+people+'명 방문 예정입니다. '+b.querySelector('b').textContent+' 기준으로 팁과 추가 비용을 포함해 총 '+one('#total').textContent+'이 맞나요? 일행끼리만 풀을 쓸 수 있는지, '+mins+'분 안에 환복과 이동 시간이 포함되는지, 정확한 하차 위치도 알려 주세요.'
}
one('#minus').onclick=()=>{people=Math.max(1,people-1);estimate()};
one('#plus').onclick=()=>{people=Math.min(12,people+1);estimate()};
all('[data-price]').forEach(b=>b.onclick=()=>{all('[data-price]').forEach(x=>x.setAttribute('aria-pressed',x===b));estimate()});
one('#spent').oninput=estimate;estimate()
