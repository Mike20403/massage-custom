// No values leave the page. A visitor copies the text before opening Kakao.
(() => {
 const by=id=>document.getElementById(id), val=id=>by(id).value, choice=id=>by(id).selectedIndex;
 const pad=n=>String(n).padStart(2,'0'), clock=m=>pad(Math.floor(m/60)%24)+':'+pad(m%60);
 const start=()=>by('at').valueAsNumber/60000;
 const date=by('date');
 if(date)date.value=new Date(Date.now()+9*3600000).toISOString().slice(0,10);
 const tools={
  cheon(){
   const m=start(),end=n=>(m+n>=1440?'다음 날 ':'')+clock(m+n);
   return ['80분 → '+end(80)+'\n90분 → '+end(90)+(m+90>=1440?'\n자정 이후 운영 여부를 확인하세요.':''),val('at')+' 시작 희망합니다. ']
  },
  coco(){
   return [['맞는 거리입니다. 104–106 건물의 노란 세로 간판도 확인하세요.','호텔 안의 코코스파는 별도 매장입니다. 목적지가 이곳이면 Calmette로 다시 검색하세요.','70번은 도도스파입니다. 코코는 104–106 Calmette로 확인하세요.'][choice('pin')],'지도에 '+val('pin')+' 표시가 나옵니다. 정확한 핀을 부탁드립니다. ']
  },
  dodo(){
   const m=start(), t=(m<600?1440+m:m), end=t+Number(val('mins'));
   const note=t>1500?'마지막 입장 안내를 지난 시각입니다.':end>1560?'마감보다 '+(end-1560)+'분 늦습니다. 더 이른 시작을 문의하세요.':end===1560?'마감과 맞닿아 대기할 여유가 없습니다.':'안내된 영업시간 안에 끝납니다. 접수 가능 여부는 별도 확인하세요.';
   return ['예상 종료 '+(m+Number(val('mins'))>=1440?'다음 날 ':'')+clock(end)+'\n'+note,val('at')+' 도착, '+val('mins')+'분 이용 희망합니다. ']
  },
  phung(){
   const a=Number(val('ticket')),b=Number(val('tip')),sum=a+b;
   return [a+' + '+b+' = '+sum+'만 동\n'+(sum*10000).toLocaleString('en-US')+' VND','티켓 '+a+'만 동에 팁 '+b+'만 동으로 들었습니다. ']
  },
  sala(){
   const d=new Date(val('date')+'T'+val('at')+':00Z');d.setUTCHours(d.getUTCHours()-2);
   const vn=d.toISOString().slice(0,16).replace('T',' ');
   return ['호치민 현지 시각 '+vn+'\n'+(d.toISOString().slice(0,10)!==val('date')?'한국 날짜보다 하루 전입니다.':'한국과 같은 날짜입니다.'),'베트남 현지 '+vn+' 방문 예정입니다. ']
  },
  king(){
   const i=choice('pair'),sum=[580,520,760][i];
   return [val('pair')+' · 합계 '+sum+'만 동\n1인당 '+sum/2+'만 동'+[' (2인 합계 가정)',' · G보다 총 60만 동 적음',' · G보다 총 180만 동 많음'][i],val('pair')+' 기준입니다. ']
  },
  star(){
   const i=choice('base'),a=i?200:150,b=choice('extra')?(i?120:100):0;
   return [a+' + '+b+' = '+(a+b)+'만 동\n기본 팁 포함',val('base')+', 인력 추가 '+val('extra')+' 기준입니다. ']
  },
  berry(){
   return [choice('lang')?'7군 람반벤 94번 HOA MAI SPA의 분홍색 입구 앞에 내려 주세요.':'Cho tôi xuống trước cửa màu hồng của HOA MAI SPA, số 94 Lâm Văn Bền, Quận 7. Cảm ơn anh/chị!','']
  },
  super(){
   return [choice('scrub')?'C · 90분 · 200만 동\nB보다 10분 길고 20만 동 높습니다.':'B · 80분 · 180만 동\nC보다 10분 짧고 20만 동 낮습니다.',val('scrub')+' 기준입니다. ']
  },
  new(){
   const n=val('party');
   return ['Nhóm chúng tôi có '+n+' người. Có phòng có hồ bơi và karaoke cho cả nhóm không? Tổng tiền cho cả nhóm, bao gồm cả tiền tip, là bao nhiêu?',n+'명입니다. ']
  },
  tokyo(){
   const d=choice('slip'),a=d?115:105;
   one('.split span').style.width=(a/245*100)+'%';
   return [(d?'D · 90분 · 건식':'C · 60분 · 스팀')+'\n티켓 '+a+' + 팁 '+(245-a)+' = 245만 동',val('slip')+'코스 기준입니다. ']
  }
 };
 function change(){
  const valid=all('.fields input').every(el=>el.value&&el.validity.valid);
  const [answer,request]=valid?tools[document.body.className]():['입력값을 확인해 주세요.',''];
  by('result').textContent=answer;one('#question span').textContent=request;
  const copy=one('[data-copy="#result"]');if(copy)copy.disabled=!valid
 }
 by('plan').addEventListener('input',change);change();
})();
