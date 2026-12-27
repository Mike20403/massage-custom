const press=(items,i)=>items.forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
all('.crop button').forEach((b,i)=>b.onclick=()=>{
 press(all('.crop button'),i);
 one('.evidence').dataset.view=i
})
all('.length button').forEach((b,i)=>b.onclick=()=>{
 press(all('.length button'),i);
 all('[data-duration]').forEach(el=>el.hidden=i<3&&el.dataset.duration!==String([65,75,100][i]));
 one('#difference').textContent=['기본 코스는 65분입니다. 준비 시간도 포함되는지 확인하세요.','75분의 가격 차이는 120만 동입니다. 2KTV에 노래방이 포함된다고 단정할 수는 없어요.','같은 100분이지만 90만 동 차이예요. 풀장과 가라오케가 명시된 건 330만 동 구성입니다.','각 금액은 코스별 표시 가격으로 당일 최종 견적과 다를 수 있어요.'][i]
})
all('.length button')[2].click();
const number=one('#party');
function party(){
 const n=Math.min(99,Math.max(1,Math.floor(number.valueAsNumber||1)));
 one('#people').innerHTML='<i></i>'.repeat(Math.min(10,n))+(n>10?' + '+(n-10):'')
 one('#result').textContent='Nhóm chúng tôi có '+n+' người. Có phòng có hồ bơi và karaoke cho cả nhóm không? Giá 3.300.000 đồng tính theo người hay theo phòng? Tổng tiền gồm cả tiền tip là bao nhiêu?'
 one('#question span').textContent=n+'명입니다. 330만 동은 1인 기준인가요, 한 방 기준인가요? ';
}
number.oninput=party;number.onchange=()=>{number.value=Math.min(99,Math.max(1,Math.floor(number.valueAsNumber||1)));party()}
all('.count button').forEach((b,i)=>b.onclick=()=>{number.value=Number(number.value)+(i?1:-1);number.onchange()})
party()
