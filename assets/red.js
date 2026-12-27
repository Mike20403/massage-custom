const programs={
 V:[350,'붉은 천을 이용하는 구성이 궁금할 때. 출처마다 단계와 전체 시간을 다르게 설명합니다.',[60,[70,80],90,110]],
 A:[300,'네 가지 중 표시 금액이 가장 낮습니다. 60분과 전체 90분을 구별해서 확인하세요.',[60,60,90,90]],
 B:[500,'동시에 진행하는 구성입니다. 같은 가격의 C와 전체 시간이 달라요.',[60,[80,90],90,110]],
 C:[500,'릴레이로 소개되는 순차 진행입니다. 중간 대기와 샤워까지 언제 끝나는지 물어보세요.',[90,[80,90],120,140]]
}
const origins=['다낭스파 [5]','보관 자료','위드VN [4]','다낭붐 [2]'];
const val=s=>one(s).value,number=(s,lo,hi)=>Math.min(hi,Math.max(lo,Math.floor(one(s).valueAsNumber||lo)));
let option='V';
function format(min){return (min>=1440?'다음 날 ':'')+[Math.floor(min/60)%24,min%60].map(n=>String(n).padStart(2,'0')).join(':')}
function updateTrip(){
 const [cost,summary,list]=programs[option],when=val('#arrivalAt'),start=one('#arrivalAt').valueAsNumber/60000,wait=number('#wait',0,180),qty=number('#people',1,30);
 all('[data-option]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.option===option))
 one('.keyline').textContent=summary;
 one('#picked').textContent=option+'　/　'+(cost*10000).toLocaleString('en-US')+' VND';
 one('#estimates').innerHTML=!when?'시작 시간을 선택해 주세요.':list.map((n,i)=>{
  if(!n)return '';
  const times=[n].flat()
  return '<div><span>'+origins[i]+'<small>'+times.join('~')+'분 기준</small></span><b>'+times.map(x=>format(x+wait+start)).join(' – ')+'</b></div>'
 }).join('');
 const latest=start+wait+Math.max(...list.flat());
 one('#warning').textContent=!when?'시작 시각 미정':start<840?'안내된 영업시간 밖입니다. 문의 전 방문 시간을 조정하세요.':latest>1380?'23시 이후까지 이어질 수 있어요. 접수와 퇴실 시각을 모두 확인하세요.':'자료에 적힌 시간을 더한 예시입니다. 실제 접수 가능 여부는 문의하세요.';
 const leave=one('#leaveBy').valueAsNumber/60000;
 const limit=leave+(leave<start?1440:0);
 const earliest=start+wait+Math.min(...list.flat());
 const compare=Number.isFinite(limit)&&!!when;
 one('#slack').textContent=!compare?'':format(limit)+' 퇴실 기준 · '+(limit<earliest?'가장 짧은 일정도 '+(earliest-limit)+'분 늦어요.':limit<latest?'짧은 일정은 가능하지만 가장 긴 일정은 '+(latest-limit)+'분 늦어요.':limit===latest?'가장 긴 일정은 여유 시간이 없어요.':'가장 긴 일정 뒤에도 '+(limit-latest)+'분 남아요.');
 const add=all('#extras input:checked').map(i=>i.value);
 one('#question').textContent='다낭 45 Hà Bổng 빨간그네 문의입니다. '+(val('#day')?val('#day')+' ':'')+(when?when+'쯤 ':'')+qty+'명 방문을 희망합니다. '+option+'코스가 가능한가요? '+(qty>1?'일행이 동시에 시작할 수 있는지와 ':'')+'대기·샤워 포함 예상 퇴실 시간, 팁 포함 '+(qty>1?'일행 전체 ':'')+'총액을 동으로 알려 주세요.'+(compare?' '+format(limit)+'까지 나갈 수 있을까요?':'')+(add.length?' '+add.join(', ')+'도 부탁드립니다.':'')
}
all('[data-option]').forEach(b=>b.onclick=()=>{option=b.dataset.option;updateTrip()})
all('input').forEach(i=>{i.oninput=updateTrip;if(i.type==='number')i.onchange=()=>{i.value=number('#'+i.id,+i.min,+i.max);updateTrip()}})
all('[data-crop]').forEach((b,i)=>b.onclick=()=>{
 one('.focus').dataset.focus=b.dataset.crop;all('[data-crop]').forEach(t=>t.setAttribute('aria-pressed',b===t))
 one('#facade').textContent=['왼쪽 금빛 필기체와 오른쪽 노란 간판을 구분하세요. 사진을 누르면 원본이 열립니다.','01　노란 조명으로 쓴 Chill Place Hotel. 공개 안내에 나온 호텔 이름입니다.','02　오른쪽의 노란 바탕에 적힌 Valentine Hotel은 다른 이름입니다.'][i]
})
one('[data-crop]').click();updateTrip()
const links=all('.acts a')
function highlight(){
 let active=links.filter(a=>one(a.hash).getBoundingClientRect().top<innerHeight*.53).pop()
 links.forEach(a=>a===active?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'))
}
addEventListener('scroll',highlight,{passive:true});highlight()
