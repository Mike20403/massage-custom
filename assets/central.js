/* Each exhibit keeps the actual prices and caveats in static HTML. */
(()=>{
  const get=id=>document.getElementById(id), report=get('report'), choice=get('choice')
  const amount=get('amount'), hour=get('hour'), opt=get('opt')
  const cash=v=>Number(v).toLocaleString('en-US')+'동'
  const clock=minute=>(minute>=1440?'다음 날 ':minute<0?'전날 ':'')+
    [Math.floor((minute+1440)%1440/60),(minute+1440)%60].map(n=>String(n).padStart(2,'0')).join(':')
  const emit=(line,question='')=>{
    report.textContent=line
    choice.textContent=question?question.trim()+' ':''
  }
  const update=()=>{
    const v=opt?.value, checked=[...document.querySelectorAll('#plan input:checked')].map(el=>el.value)
    if(hour && (!hour.value || !hour.validity.valid))return emit('시작 예정 시각을 입력해 주세요.')
    if(amount && (!amount.value || !amount.validity.valid))return emit('0 이상의 정수를 입력해 주세요.')
    const n=Number(amount?.value), time=hour?.value, minutes=hour?.valueAsNumber/60000
    const end=minutes+Number(v)
    switch(item.id){
      case 'apple':{
        const spare=1560-(minutes<720?1440:0)-end
        if(minutes<720&&minutes>=120)return emit('두 안내가 일치하는 시간 밖입니다. 당일 오픈 시각을 확인하세요.')
        emit(clock(end)+' 종료 · '+(spare<0?(-spare)+'분 초과':spare+'분 여유'),time+' 시작으로 '+v+'분 코스를 검토하고 있어요.')
        break
      }
      case 'bana':{
        const crossed=minutes<120?end>120:minutes<600||end>1560
        emit(clock(end)+' 종료 예정 · '+(crossed?'24시간 운영 여부 확인 필수':'10시~새벽 2시 범위 안입니다.'),time+' 시작, '+v+'분 코스를 원해요.')
        break
      }
      case 'beanh':{
        const usd=document.querySelector('#plan input')
        usd.disabled=v==='59'
        if(usd.disabled)usd.checked=false
        const base=v==='59'?130:v==='60'?140:160, dollars=v==='60'?50:60
        emit(usd.checked?'$'+dollars+' + $10 = $'+(dollars+10):base+'만 + 20만 = '+cash((base+20)*10000), (v==='59'?60:v)+'분을 '+(usd.checked?'달러':'베트남 동')+'로 계산하려고 해요.')
        break
      }
      case 'da-nang-bong-lai-cac':{
        let questions=checked.map(x=>({'25인승 이상 차량':'대형 차량이 정차할 수 있는 지점을 보내 주시겠어요?','전용 풀 희망':'풀 전용 이용 시간과 최대 인원은 어떻게 되나요?','여러 방 동시 시작':'동시에 쓸 수 있는 객실은 몇 개인가요?'})[x]).join(' ')
        emit(questions || '일행 수와 이동 수단을 먼저 정해 주세요.',questions)
        break
      }
      case 'donquixote':{
        const base={A:250,B:390,C:410}[v], oil=checked.length?(v==='A'?30:60):0
        emit(base+'만 + '+oil+'만 = '+cash((base+oil)*10000),v+' 코스에 오일 '+(oil?'포함':'제외')+' 기준 '+(base+oil)+'만 동으로 보았습니다.')
        break
      }
      case 'hai-van':{
        emit((v==='2'?'왕복':'편도')+' · A코스 + 차량 '+cash(n*v)+' = '+cash(1300000+n*v))
        break
      }
      case 'hoa-kieu':{
        if(n>240)return emit('준비 시간은 240분 이하로 입력해 주세요.')
        const arrival=clock(240-n-v)
        emit(arrival+' 도착 목표 · 준비 '+n+'분 포함',arrival+'에 도착해 '+v+'분 코스를 이용하려고 합니다.')
        break
      }
      case 'hwawollu':{
        emit('E 종료 '+clock(minutes+90)+' · '+(v==='100'?'A':'C')+' 종료 '+clock(end)+' · '+(v-90)+'분 차이',time+'에 E와 '+(v==='100'?'A':'C')+'를 예약하고 싶어요.')
        break
      }
      case 'moonlight':{
        report.lang='vi'
        emit({floor:'Quầy tiếp đón của spa có ở tầng 4 không ạ?',guest:'Tôi không lưu trú ở đây. Tôi có thể sử dụng spa không ạ?',open:'Hôm nay spa nhận khách cuối cùng lúc mấy giờ ạ?'}[v])
        break
      }
      case 'mua-hong':{
        const remaining=n-v*10000
        emit(remaining===0?'요금과 같은 금액입니다. 교통비는 별도예요.':cash(Math.abs(remaining))+(remaining<0?' 부족':' 남음'),v+'만 동으로 안내된 60분 코스를 보고 있어요.')
        break
      }
      case 'newlife':{
        const request=checked.length?checked.join(' · ')+' 항목을 뺄 수 있을까요?':''
        emit(request||'현재 제외 요청이 없습니다.',request)
        break
      }
      case 'phungthuy':{
        report.lang='vi'
        emit({street:'Đây có phải là khách sạn Bantique không ạ?',desk:'Cho tôi hỏi thang máy lên tầng 3 ở đâu ạ?',floor:'Cho tôi hỏi quầy lễ tân của Phụng Thủy Spa ở đâu ạ?'}[v])
        break
      }
    }
  }
  if(['phungthuy','moonlight'].includes(item.id)){
    const copy=document.createElement('button')
    copy.dataset.copy='#report'
    copy.textContent='베트남어 질문 복사'
    report.after(copy)
  }
  get('plan').addEventListener('input',update)
  window.addEventListener('pageshow',update)
  update()
})()

/* Photo stations are fully local, including the room selector. */
;(()=>{
  const get=id=>document.getElementById(id)
  const select=key=>{
    all('[data-view]').forEach(b=>{
      b.hidden=b.dataset.view!==key
      if(!b.hidden && one('[data-caption]')){
        one('[data-caption]').textContent=b.querySelector('img').alt
      }
    })
    all('[data-scene]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scene===key))
    document.body.dataset.stage=key
  }
  all('[data-scene]').forEach(b=>b.addEventListener('click',()=>select(b.dataset.scene)))
  if(item.id==='beanh'){
    const right=one('.sprig.right'),copy=one('.herb').cloneNode(true)
    copy.querySelector('defs').remove()
    right.append(copy)
  }
  if(item.id==='hwawollu'){
    const b=get('unfold')
    b.onclick=()=>{
      const open=one('.screen').classList.toggle('flat')
      b.setAttribute('aria-expanded',open)
      b.textContent=open?'병풍 접기 −':'병풍 펼치기 ＋'
    }
  }
  if(item.id==='phungthuy'){
    const button=get('third'), cabin=one('.insidecar button')
    cabin.disabled=true
    button.onclick=get('call').onclick=()=>{
      const open=one('.tower').classList.toggle('open')
      button.setAttribute('aria-expanded',open)
      button.setAttribute('aria-label',open?'문 닫기':'3층 문 열기')
      get('floor').textContent=open?'▴ 3F':'▲ G'
      get('call').textContent=open?'3층 대기 공간 · 문 닫기　 ↓':'3층 버튼을 눌러 문 열기　 ↑'
      cabin.disabled=!open
    }
  }
})()
