// The reel confirms a controller and a Duke 1922. Stick diagrams and practice settings are editorial.
;(()=>{
 'use strict'
 const book={
  id:'aim',path:'/tips/aim',title:'GTA6 총 조준 꿀팁과 패드 감도 설정',
  description:'PS5와 Xbox에서 조준점이 표적을 지나치거나 움직임을 놓칠 때의 설정과 연습 순서예요. 듀크 1922 개조 전후도 비교해 보세요.',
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
 const paths=[
  ['조준 방식','부분 보정','락온','게임에서 대상을 놓치기 쉽다면 락온(Lock-On)을 써 보세요. 가까운 대상에 조준을 고정하려고 시도해요.'],
  ['조준 보정 강도','4','4','다른 표적으로 옮길 때 붙잡히는 느낌이 강하면 3도 시험해 보세요.'],
  ['시점 감도','7 / 7','8 / 7','조준을 풀고 옆을 볼 때만 답답하면 가로를 한 칸 올리세요.'],
  ['조준 감도','7 / 7','6 / 6','조준점이 자꾸 지나칠 때만 해당 방향을 한 칸 낮춰요.'],
  ['조준 가속','7','7','처음엔 그대로 두세요. 스틱을 오래 밀 때 너무 빨라지면 6과 비교해요.'],
  ['오른쪽 데드존','4','4 → 3','작게 밀어도 반응이 없을 때만 3을 시험해요. 손을 뗐는데도 시점이 움직이면 다시 올리세요.']
 ]
 const problems=[
  ['조준을 풀면 화면 한가운데를 찾기 어려워요','설정 → UI → 조준선에서 중앙점 상시 표시(Persistent Center Dot)를 켜세요. 조준을 풀어도 점이 남아 있어 첫 단계에서 시점을 어디까지 돌릴지 판단하기 쉬워요. 명중 표시(Reticle Hit Markers)도 켜 두면 사격장에서 맞혔는지 바로 확인할 수 있어요.'],
  ['다른 대상에 조준이 자꾸 붙어요','설정 → 게임플레이 → 전투에서 조준 방식을 부분 보정(Partial)으로 바꾸세요. 조준점을 가까운 대상 쪽으로 당기되 고정하지 않아요. 자유 조준(Free Aim)은 목표 고정 없이 직접 맞추는 방식이에요.'],
  ['조준점이 위아래로 흔들려요','같은 거리에서 한 발씩 눌러 보세요. 손을 뗐을 때 화면 전체가 움직이면 오른쪽 데드존부터 확인하세요. 시점은 멈춰 있는데 총만 흔들린다면 설정 → 카메라에서 무기 흔들림(Weapon Sway)을 꺼 보세요. 손을 움직일 때만 빗나가면 조준 세로 감도를 한 칸 낮춰요.'],
  ['캐릭터가 화면을 가려요','엄폐물 근처에서 '+cover+' 버튼을 짧게 눌러 붙으세요. '+aim+' 조준 중에 방향키 ←를 길게 눌러 반대쪽 어깨 시점도 확인해 보세요.'],
  ['무기 휠을 열다가 흐름이 끊겨요',load+' 버튼을 길게 누르고 오른쪽 스틱으로 원하는 무기 칸을 가리키세요. 같은 칸에 여러 자루가 있으면 '+aim+' 또는 '+fire+' 버튼으로 넘겨요. 두 무기를 번갈아 쓸 때는 휠을 닫은 상태에서 조준 중 '+swap+' 버튼으로 직전 무기를 꺼내세요.']
 ]
 book.html='<article class="learn ag-page"><div class="lr-lead"><span>꿀팁 모음　/　패드 조작</span><h1>총 조준이 빨라지는 패드 연습</h1>'+
 '<p>시점을 돌릴 때와 조준할 때는 서로 다른 감도가 적용돼요. 먼저 화면 가운데에 표적을 두고 조준을 시작하면 오른쪽 스틱을 훨씬 적게 움직여도 돼요.</p></div>'+
 '<div class="ag-console"><strong>기본 버튼 배치</strong>'+btns('pad',['PS5','Xbox'],'콘솔 선택')+'</div>'+
 '<div class="ag-practice">'+btns('step',steps.map(s=>s[0]),'스틱 연습 순서')+
 '<div aria-live="polite" aria-atomic="true">'+steps.map(([label,title,left,right,lx,ly,rx,ry,text],i)=>'<section data-ag-frame="'+i+'"><h2><span>0'+(i+1)+'</span>'+title+'</h2><div class="ag-pair">'+stick('왼쪽 스틱',left,lx,ly)+stick('오른쪽 스틱',right,rx,ry)+'</div><p>'+text+'</p></section>').join('')+'</div>'+
 '<div class="ag-foot"><small>방향 예시 · 실제 입력량은 화면을 보며 조절하세요.</small><button hidden type="button" data-ag-next>다음 단계 →</button></div></div>'+
 '<div class="ag-links">'+map('shooting-range-015','그리핀 자유 사격장')+example+'</div>'+
 part('릴스에서 눈여겨볼 두 장면','<p>영상 작성자 flickadah는 댓글에서 컨트롤러와 듀크 1922를 썼다고 답했어요. 감도, 조준 보정 방식과 부품 조합은 확인되지 않았어요.</p>'+
 '<dl class="ag-time"><div><dt>00:08</dt><dd>제이슨이 상자 옆에 있을 때 흰 점이 이미 건물 출입구 근처에 있어요. 시점을 먼저 맞추는 1단계 연습과 비교해 보세요.</dd></div>'+
 '<div><dt>00:16–20</dt><dd>회색 차 옆에서 파란 건물 쪽으로 화면이 돌아가요. 오른쪽 스틱으로 시점을 옮기고 조준점만 조금씩 고치는 연습을 해 보세요.</dd></div></dl>'+
 '<div class="ag-links"><a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/reel/DhDBawUh9r3/">제이슨 플레이 영상 보기 ↗</a></div>')+
 part('감도를 어디서 바꿀까?','<p>일시 정지 → 설정에서 <b>게임플레이 → 전투</b>로 가면 조준 방식과 보정 강도가 있어요. <b>컨트롤러</b> 탭에는 감도와 가속, 스틱 데드존이 있어요.</p>'+
 '<p class="ag-hint">PS5 설정 화면 기준이며 감도는 가로 / 세로 순서예요. 연습 추천값은 조준점이 자주 빗나갈 때의 출발점이에요. 한 번에 하나만 바꿔 보세요.</p>'+
 '<table class="ag-table"><thead><tr><th scope="col">항목</th><th scope="col">기본 예시</th><th scope="col">연습 추천</th></tr></thead><tbody>'+
 paths.map(([name,stock,pick,why])=>'<tr><th scope="row">'+name+'</th><td>'+stock+'</td><td>'+pick+'</td></tr><tr><td colspan="3">'+why+'</td></tr>').join('')+
 '</tbody></table><div class="ag-links"><a href="#controller">PS5 패드 설정 화면 보기 ↗</a></div>')+
 part('그리핀에서 감도 맞추기','<p>바이스 시티 발세로의 그리핀 사격장으로 가세요. 기록을 재는 코스 옆에 시간 제한 없이 쓸 수 있는 자유 사격 구역(Free Fire Range)이 있어요.</p><ol><li>같은 무기로 좌우 표적을 다섯 번 번갈아 맞혀 보세요.</li><li>조준을 시작하기 전부터 지나치면 시점 감도, 조준하고 나서 지나치면 조준 감도를 한 칸 낮추세요.</li><li>같은 거리에서 다섯 번 더 해 보고, 스틱을 반대로 되돌려야 했던 횟수가 줄었는지 비교하세요.</li></ol>'+
 '<div class="ag-links">'+map('shooting-range-015','자유 사격 구역')+map('shooting-range-014','그리핀 사격장')+'</div>')+
 part('어디에서 막혔나요?',problems.map(([q,a])=>'<details><summary>'+q+'</summary><div class="lr-body"><p>'+a+'</p></div></details>').join(''))+
 part('듀크 1922는 무엇부터 바꿀까?','<p>무기점에서 일반형을 보유했다면 개조(Modify)에서 야광 조준기(Night Glow)를 먼저 미리 보세요. PS5 매장 기록에서 정확도가 4.8에서 5.1로 올랐어요. 재장전이 잦으면 기본 8발 대신 15발 탄창도 살펴보세요. 두 부품 정가는 합계 $250예요.</p><p>총을 고르면 오른쪽에 표시되는 피해량, 정확도, 조작성, 사거리를 확인하세요. 부품을 더 달면 오히려 조작성이 내려가기도 해요. 고유형인 루소의 1922와 몬티의 1922는 부품이 고정돼요.</p>'+
 '<div class="ag-links">'+example+map('ammu-nation-002','포트 겔혼 무기점')+'<a href="#tips">꿀팁 모음</a></div>')+'</article>'
 book.mount=(root,api)=>{
  const page=root.querySelector('.ag-page'), S=api.S
  const next=page.querySelector('[data-ag-next]')
  const each=(q,f)=>page.querySelectorAll(q).forEach(f)
  each('.ag-tabs, [data-ag-next], [data-ag-map]',el=>el.hidden=false)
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
