;(()=>{
 'use strict'
 const P=window.GuidePhotos
 const book={
  id:'aim',path:'/tips/aim',title:'GTA6 총 조준과 패드 설정 Q&A',
  description:'조준점이 자꾸 표적을 지나치나요? PS5와 Xbox의 감도 설정, 조준 보정, 빠른 무기 교체와 듀크 1922 개조를 질문별로 찾아보세요.',
  keywords:'에임 락온 조준 보정 조이스틱 스틱 데드존 감도 사격 조준선 중앙점 크로스헤어 자유 조준 권총 총기 반동 무기 교체 어깨 전환 듀크 1922 duke 컨트롤러 패드 ps5 xbox griffin 그리핀 사격장'
 }
 const key=(ps,xb)=>'<kbd data-xbox="'+xb+'" data-ps="'+ps+'">'+ps+'</kbd>'
 const aim=key('L2','LT'),fire=key('R2','RT'),load=key('L1','LB'),cover=key('R1','RB'),swap=key('△','Y')
 const btns=(id,labels,label)=>'<div class="ag-tabs" hidden role="group" aria-label="'+label+'">'+labels.map((s,i)=>'<button type="button" data-ag-'+id+'="'+i+'" aria-pressed="'+(i===0)+'">'+s+'</button>').join('')+'</div>'
 const steps=[
  ['시점 맞추기','오른쪽 표적을 화면 가운데로','이동 멈춤','오른쪽으로',0,0,14,0,
   '먼저 '+aim+' 버튼에서 손을 떼세요. 오른쪽 스틱으로 옆 표적을 화면 가운데 근처까지 옮겨요. 표적이 가운데에 다가오면 스틱을 먼저 놓으세요.'],
  ['조준하기','큰 움직임에서 작은 움직임으로','중립 유지','살짝 위로',0,0,0,-6,
   aim+' 버튼을 누른 채 조준점을 확인하세요. 점이 표적 중앙보다 낮을 때만 오른쪽 스틱을 위로 아주 살짝 밀었다 놓아요. 중앙에 들어오면 '+fire+' 버튼을 한 번 누르세요.'],
  ['따라가기','옆으로 이동하며 같은 표적 유지','오른쪽으로','살짝 왼쪽으로',13,0,-6,0,
   aim+' 버튼을 유지한 채 왼쪽 스틱을 오른쪽으로 밀어 한 걸음 움직여 보세요. 표적이 조준점 왼쪽으로 밀린 만큼만 오른쪽 스틱을 왼쪽으로 보정하세요. 반대쪽도 연습해요.'],
  ['다음 표적','조준을 풀고 다시 잡기','이동 멈춤','왼쪽으로',0,0,-14,0,
   aim+' 버튼을 놓고 오른쪽 스틱으로 왼쪽 표적을 화면 중앙 근처에 둔 뒤 다시 '+aim+' 버튼을 누르세요. 같은 두 표적을 번갈아 보며 조준점을 되돌리지 않고 멈추는 연습을 해요.']
 ]
 const stick=(label,text,x,y)=>'<div class="ag-stick"><span>'+label+'</span><div class="ag-ring" aria-hidden="true"><i style="transform:translate('+x+'px,'+y+'px)"></i></div><b>'+text+'</b></div>'
 const part=(label,body)=>'<section class="lr-group"><h2>'+label+'</h2>'+body+'</section>'
 const map=(id,label)=>'<button hidden type="button" data-ag-map="map-'+id+'">'+label+' 지도 ↗</button>'
 const example='<a href="#weapons" data-ag-mod>듀크 1922 개조 전후 비교 ↗</a>'
 const qa=(id,question,answer)=>'<details data-ag-question="'+id+'"><summary><span>'+question+'</span></summary><div class="lr-body">'+answer+'</div></details>'
 const paths=[
  ['시점 감도','7 / 7','8 / 7','조준을 풀고 옆을 볼 때 화면이 너무 느리게 돌아가면 가로를 한 칸 올려 보세요.'],
  ['조준 감도','7 / 7','6 / 7<br>또는 7 / 6','좌우로 지나치면 가로만 6으로, 위아래로 지나치면 세로만 6으로 낮춰 보세요.'],
  ['조준 가속','7','6','스틱을 계속 밀고 있을 때 갑자기 빨라지는 느낌이 들면 한 칸 낮춰 보세요.'],
  ['오른쪽 데드존','4','3','스틱을 살짝 움직여도 반응이 없을 때만 낮춰 보세요. 손을 뗐는데 화면이 움직이면 원래 값으로 돌리세요.'],
  ['조준 방식','부분 보정','락온','움직이는 대상을 자꾸 놓칠 때 써 보세요. 다른 대상으로 옮기기 어렵다면 부분 보정으로 돌아오세요.'],
  ['조준 보정 강도','4','3','다음 표적으로 옮길 때 조준점이 이전 표적에 붙는 느낌이 강하면 한 칸 낮춰 보세요.']
 ]
 const settings='<p>일시 정지 메뉴에서 <b>설정 → 컨트롤러</b>를 열면 감도, 가속, 데드존을 바꿀 수 있어요. 조준 방식과 보정 강도는 <b>설정 → 게임플레이 → 전투</b>에 있어요.</p>'+
  '<p class="ag-hint">PS5 설정 예시예요. 감도는 가로 / 세로 순서로 읽으세요. 지금 불편한 항목 하나만 바꿔 보고, 나머지는 그대로 두세요.</p>'+
  '<table class="ag-table"><thead><tr><th scope="col">항목</th><th scope="col">기준 예시</th><th scope="col">바꿔 볼 값</th></tr></thead><tbody>'+
  paths.map(([name,stock,pick,why])=>'<tr><th scope="row">'+name+'</th><td>'+stock+'</td><td>'+pick+'</td></tr><tr><td colspan="3">'+why+'</td></tr>').join('')+
  '</tbody></table><div class="ag-links"><a href="#controller">PS5 패드 설정 화면 보기 ↗</a></div>'
 book.html='<article class="learn ag-page"><div class="lr-lead"><span>꿀팁 모음　/　무기</span><h1>총 조준과 패드 설정 Q&amp;A</h1>'+
  '<p>옆을 볼 때는 빠르게, 조준할 때는 천천히 움직이고 싶다면 <b>시점 감도</b>와 <b>조준 감도</b>를 따로 맞춰 보세요.</p></div>'+
  '<div class="ag-console"><strong>기본 버튼 배치</strong>'+btns('pad',['PS5','Xbox'],'콘솔 선택')+'</div>'+
  '<section class="ag-first"><h2>조준점이 자꾸 표적을 지나쳐요. 감도를 낮춰야 할까요?</h2>'+
  '<p>'+aim+' 버튼을 <b>누른 뒤에만</b> 표적을 지나친다면 조준 감도를 한 칸 낮춰 보세요. <b>누르기 전부터</b> 화면이 너무 많이 돌아가면 시점 감도를 낮추면 돼요.</p>'+
  '<p>옆 표적으로 바꿀 땐 '+aim+' 버튼을 잠깐 놓으세요. 오른쪽 스틱으로 표적을 화면 가운데에 옮긴 뒤 다시 '+aim+' 버튼을 누르면 조준점을 조금만 움직여도 돼요.</p></section>'+
  '<div class="ag-practice">'+btns('step',steps.map(s=>s[0]),'스틱 연습 순서')+
  '<div aria-live="polite" aria-atomic="true">'+steps.map(([label,title,left,right,lx,ly,rx,ry,text],i)=>'<section data-ag-frame="'+i+'"><h2><span>0'+(i+1)+'</span>'+title+'</h2><div class="ag-pair">'+stick('왼쪽 스틱',left,lx,ly)+stick('오른쪽 스틱',right,rx,ry)+'</div><p>'+text+'</p></section>').join('')+'</div>'+
  '<div class="ag-foot"><small>스틱 그림은 움직이는 방향을 보여 줘요.</small><button hidden type="button" data-ag-next>다음 단계 →</button></div></div>'+
  '<div class="ag-links">'+map('shooting-range-015','그리핀 자유 사격장')+example+'</div>'+
  part('감도와 조준 보정',
   qa('settings','감도는 어디서, 얼마나 바꾸면 될까요?',settings)+
   qa('center','조준을 풀면 화면 한가운데가 어딘지 모르겠어요. 점을 계속 띄울 수 있나요?',
    '<p><b>설정 → UI → 조준선 → 중앙점 상시 표시</b>(Persistent Center Dot)를 켜세요. '+aim+' 버튼을 놓아도 점이 남아요. 다음 표적에 그 점을 먼저 가져다 놓으면 조준할 때 스틱을 덜 움직여도 돼요.</p><p>사격장에서 맞혔는지 잘 안 보일 때는 같은 메뉴의 명중 표시(Reticle Hit Markers)도 켜 보세요.</p>')+
   qa('assist','조준이 엉뚱한 상대에게 붙어요. 락온을 꺼야 할까요?',
    '<p>여럿이 가까이 있을 때 자주 그렇다면 <b>설정 → 게임플레이 → 전투</b>에서 부분 보정(Partial)을 먼저 써 보세요. 가까운 대상 쪽으로 조준을 도와주면서 다른 쪽으로 옮길 수 있어요.</p><p>보정 없이 직접 움직이고 싶으면 자유 조준(Free Aim)을, 한 명을 따라가기가 어렵다면 락온(Lock-On)을 써 보세요.</p>')+
   qa('drift','스틱에서 손을 뗐는데도 조준점이 흔들려요. 뭘 확인해야 하나요?',
    '<p><b>배경도 같이 움직이면</b> 오른쪽 스틱의 데드존을 한 칸 올려 보세요. 데드존은 스틱이 가운데에서 조금 움직여도 입력으로 받아들이지 않는 범위예요.</p><p><b>배경은 그대로인데 총만 흔들리면</b> 설정 → 카메라에서 무기 흔들림(Weapon Sway)을 꺼 보세요.</p>'))+
  part('패드 조작과 연습',P.pair([P.atlas('shooting-range-014'),'그리핀 사격장 입구'],[P.atlas('shooting-range-015'),'자유 사격 구역의 표적'])+
   qa('cover','엄폐할 때 캐릭터가 시야를 가려요. 반대쪽으로 볼 수 있나요?',
    '<p>엄폐물 옆에서 '+cover+' 버튼을 짧게 눌러 붙으세요. '+aim+' 버튼으로 조준하면서 <b>방향키 ←</b>를 길게 누르면 반대쪽 어깨 너머로 볼 수 있어요.</p>')+
   qa('swap','방금 쓰던 무기로 빨리 바꾸는 버튼이 있나요?',
    '<p>무기 휠을 닫고 조준 중에 '+swap+' 버튼을 누르면 직전 무기로 돌아가요. 두 자루를 번갈아 쓸 때 편해요.</p><p>처음 고를 때는 '+load+' 버튼을 길게 눌러 무기 휠을 열고 오른쪽 스틱으로 원하는 칸을 가리키세요. 같은 칸에 무기가 여러 개 있으면 '+aim+' 또는 '+fire+' 버튼으로 넘기면 돼요.</p>')+
   qa('range','바꾼 감도가 나한테 맞는지 어디서 확인하죠?',
    '<p>바이스 시티 발세로의 <b>그리핀 사격장</b>으로 가세요. 기록을 재는 코스 옆에 시간 제한이 없는 자유 사격 구역(Free Fire Range)이 있어요.</p><ol><li>같은 자리에서 같은 무기로 왼쪽과 오른쪽 표적을 다섯 번 번갈아 맞혀 보세요.</li><li>표적을 지나쳐 스틱을 반대로 당긴 횟수를 세어 보세요.</li><li>감도를 한 칸만 바꿔서 다섯 번 더 해 보세요. 되돌려야 하는 횟수가 줄고 다음 표적으로 옮기기도 편하면 그 값을 유지하세요.</li></ol>'+
    '<div class="ag-links">'+map('shooting-range-015','자유 사격 구역')+map('shooting-range-014','그리핀 사격장')+'</div>'))+
  part('듀크 1922 개조',P.figure(P.gun('Duke 1922'),'듀크 1922 · 일반형','gp-product')+
   qa('duke','듀크 1922를 샀는데 돈이 빠듯해요. 뭘 먼저 달까요?',
    '<p><b>조준이 불편하면 야광 조준기($95)</b>부터 보세요. 무기점에서 일반형 듀크 1922의 개조 메뉴를 열고 부착물에서 나이트 글로(Night Glow)를 고르면 정확도가 4.8에서 5.1로 올라요.</p><p><b>재장전이 잦으면 15발 탄창($155)</b>이 먼저예요. 기본 8발보다 7발이 더 들어가요. 두 부품을 모두 사면 본체를 제외하고 정가로 $250예요.</p>'+
    '<div class="ag-links">'+example+map('ammu-nation-002','포트 겔혼 무기점')+'</div>')+
   qa('fixed','루소의 1922와 몬티의 1922도 개조할 수 있나요?',
    '<p>두 모델은 부품이 고정된 고유 무기예요. 직접 조합을 바꾸고 싶으면 무기점에서 일반형 듀크 1922를 골라 보세요. 부품을 고를 때는 정확도와 함께 조작성도 확인하세요. 한쪽이 오르면서 다른 쪽이 내려갈 수 있어요.</p><div class="ag-links"><a href="#weapons">무기 도감 보기 ↗</a><a href="#tips">꿀팁 모음</a></div>'))+
  part('도움이 될 만한 영상','<div class="dr-reel"><div><strong>@flickadah</strong><small>Instagram · 패드 플레이</small></div>'+
   '<a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/reel/DhDBawUh9r3/" aria-label="@flickadah 인스타그램 영상 보기 (새 탭)">영상 보기 <span aria-hidden="true">↗</span></a></div>')+'</article>'
 book.mount=(root,api)=>{
  const page=root.querySelector('.ag-page'), S=api.S
  const next=page.querySelector('[data-ag-next]')
  const each=(q,f)=>page.querySelectorAll(q).forEach(f)
  each('.ag-tabs, [data-ag-next], [data-ag-map]',el=>el.hidden=false)
  each('[data-ag-question]',el=>{
   el.open=!!S.aimQuestions?.includes(el.dataset.agQuestion)
   el.ontoggle=()=>{
    if(!page.isConnected)return
    S.aimQuestions=Array.from(page.querySelectorAll('[data-ag-question][open]'),q=>q.dataset.agQuestion)
    api.checkpoint()
   }
  })
  function update(){
   const pad=S.aimPad===1?1:0,step=steps[S.aimStep]?S.aimStep:0
   each('[data-ag-pad]',el=>el.setAttribute('aria-pressed',Number(el.dataset.agPad)===pad))
   each('[data-ag-step]',el=>el.setAttribute('aria-pressed',Number(el.dataset.agStep)===step))
   each('kbd',el=>el.textContent=pad?el.dataset.xbox:el.dataset.ps)
   each('[data-ag-frame]',el=>el.hidden=Number(el.dataset.agFrame)!==step)
   next.textContent=step===steps.length-1?'처음부터 ↺':'다음 단계 →'
  }
  page.onclick=ev=>{
   const el=ev.target.closest('button,a')
   if(!el)return
   if(el.hasAttribute('data-ag-mod')&&!ev.metaKey&&!ev.ctrlKey&&!ev.shiftKey&&!ev.altKey){
    ev.preventDefault()
    return api.navigate('weapons',{weapons:{tab:2,model:0}})
   }
   if(el.dataset.agMap)return api.openMap(el.dataset.agMap)
   if(el.dataset.agPad!==undefined)S.aimPad=Number(el.dataset.agPad)
   else if(el.dataset.agStep!==undefined)S.aimStep=Number(el.dataset.agStep)
   else if(el===next)S.aimStep=((S.aimStep||0)+1)%steps.length
   else return
   update();api.checkpoint()
  }
  update()
 }
 window.AimGuide=book
})()
