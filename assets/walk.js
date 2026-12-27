const calc=one('.calc');
if(calc){
 function update(){
 const tm=one('[type=time]'),select=one('.calc select'),output=one('output');
 if(tm){
 if(!tm.value){output.textContent='시작 시간을 선택하세요';return}
 const start=tm.valueAsNumber/60000;
 output.innerHTML=tm.dataset.min.split(',').map(x=>{
 const end=start+Number(x);
 return x+'분　→　'+(end>=1440?'다음 날 ':'')+[Math.floor(end/60)%24,end%60].map(n=>String(n).padStart(2,'0')).join(':')
 }).join('<br>')
 } else {
 const n=select?Number(select.value)*10000:all('.calc input').reduce((sum,f)=>sum+Math.max(0,Number(f.value)),1300000);
 output.textContent=(select?'선택 금액 ':'교통비 포함 ')+n.toLocaleString('ko-KR')+' VND';
 }
 }
 calc.oninput=update;update()
}
all('.choose button').forEach((btn,i)=>btn.onclick=()=>{
 all('.choose button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
 all('dl div').forEach(r=>r.hidden=!!i&&!r.textContent.trim().startsWith(btn.innerText))
});
one('.choose button')?.click()
