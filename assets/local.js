const captions=[
 '사진에서 욕조 오른쪽 유리문 안으로 나무 벤치가 보여요. 이전 글에서는 건식 사우나로 소개했지만 공식 메뉴에는 스팀 목욕으로 적혀 있어요. 건식 여부가 중요하다면 미리 확인하세요.',
 '욕조는 객실 안쪽, 유리문 바로 옆에 있어요. 물을 받거나 씻는 시간이 코스에 들어가는지 물어보면 실제로 쓸 수 있는 시간을 가늠하기 쉬워요.',
 '벽면의 꽃 장식과 침대 아래 보랏빛 조명이 눈에 띄어요. 다른 사진에는 침대 위에 둥근 붉은 조명이 있어요. 모든 방의 구조와 조명이 같지는 않아요.'
];
function selectFeature(i){
 all('[data-index]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.index===i));
 one('#caption').textContent=captions[i]
}
selectFeature(0);
all('[data-index]').forEach(b=>b.onclick=()=>selectFeature(+b.dataset.index));
all('[data-frame]').forEach(b=>b.onclick=()=>{
 all('[data-frame]').forEach(el=>el.setAttribute('aria-pressed',el===b));
 const next=new Image();setPhoto(next,+b.dataset.frame);next.id='wall';one('#wall').replaceWith(next)
});
const course=one('#course'),clock=one('#clock');
function calculate(){
 const [h,m]=clock.value.split(':').map(Number),t=60*h+m,duration=+course.value,finish=t+duration;
 const end=(finish>=1440?'다음 날 ':'')+String(Math.floor(finish/60)%24).padStart(2,'0')+':'+String(finish%60).padStart(2,'0');
 const unavailable=t>150&&t<600;
 const warning=(t<600?finish:finish-1440)>180?'영업 종료인 03:00을 넘겨요. 이 시각에 코스를 끝까지 받을 수 있는지 확인하세요.':'입실 즉시 시간을 잰다고 가정한 종료 시각입니다.';
 one('#estimate').innerHTML=!clock.value?'입실 시각을 선택해 주세요.':unavailable?'마지막 접수 02:30 이후부터 오전 10시 전까지는 새로 접수할 수 없어요.':'<b>'+end+' 종료 예상</b>'+warning;
 one('#question').textContent='다낭 169 Nguyễn Văn Thoại 로컬 사쿠라 문의입니다. '+(clock.value?'현지 시간 '+clock.value+'에 ':'')+course.selectedOptions[0].textContent.split('　')[0]+' 이용이 가능한가요? 샤워와 사우나가 '+duration+'분에 포함되는지, 팁을 포함한 총금액과 결제 방법도 알려 주세요.'
}
calculate();[course,clock].forEach(el=>el.oninput=calculate)
