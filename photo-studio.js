;(()=>{
 'use strict'
 const P=window.GuidePhotos
 const guide={
  id:'photo-studio',path:'/tips/photo-studio',title:'GTA6 포토 스튜디오 편집하는 법',
  description:'야간에 차를 찍으면 휠이 까맣게 묻히나요? 실제 게임 화면으로 비네트 강도를 비교하고, 차량과 인물에 초점과 조명을 맞춰 보세요.',
  keywords:'사진 모드 포토모드 포토스튜디오 Photo Studio 편집 촬영 스크린샷 스샷 캡처 카메라 셀카 구도 심도 아웃포커싱 조리개 초점 노출 조명 보정 필터 오버레이 비네트 비네팅 색감 차량 인물 스냅매틱 저장 위치 PS5 Xbox'
 }
 const screenshot=(file,caption)=>P.figure('https://static.allthings.how/wp-content/uploads/2026/'+file+'.webp',caption+' · All Things How')
 const group=(title,body)=>'<section class="lr-group"><h2>'+title+'</h2>'+body+'</section>'
 const answer=(q,a,photo='')=>'<details><summary>'+q+'</summary><div class="lr-body"><p>'+a+'</p>'+photo+'</div></details>'
 const list=rows=>'<ol>'+rows.map(row=>'<li>'+row+'</li>').join('')+'</ol>'
 // These are four captures of the same scene. No simulated filter on the preview.
 const versions=[
  ['0%','09-d210s-photo-studio-vignette-0','비네트 0% · 왼쪽 아래 주차선과 바닥을 보세요.'],
  ['12%','10-d210s-photo-studio-vignette-12','비네트 12% · 모서리가 조금 어두워져요.'],
  ['100%','11-d210s-photo-studio-vignette-100','비네트 100% · 화면 양끝이 어두워지고 차 앞쪽에 시선이 모여요.'],
  ['UI 숨김','12-d210s-vignette-100-ui-hidden','비네트 100% · 메뉴를 숨긴 최종 구도예요.']
 ]
 const compare='<div class="psg-comparison" data-photo-group>'+
  '<div class="psg-picks" role="group" aria-label="비네트 비교" hidden>'+
  versions.map(([label],i)=>'<button type="button" data-studio-pick="'+i+'" aria-pressed="'+(i===0)+'">'+label+'</button>').join('')+'</div>'+
  '<div aria-live="polite" aria-atomic="true">'+versions.map(([,file,caption])=>screenshot('12/'+file,caption)).join('')+'</div></div>'
 const controls=[
  ['열기','Options → □','Menu → X'],
  ['탭 이동','L1 / R1','LB / RB'],
  ['앞뒤 이동(줌)','L2 / R2','LT / RT'],
  ['메뉴 숨김','△','Y'],
  ['길게 눌러 저장','×','A'],
  ['저장 위치','미디어 갤러리','캡처']
 ]
 const buttons='<table class="psg-controls"><thead><tr><th scope="col">조작</th><th scope="col">PS5</th><th scope="col">Xbox</th></tr></thead><tbody>'+
  controls.map(([name,ps,xb])=>'<tr><th scope="row">'+name+'</th><td>'+ps+'</td><td>'+xb+'</td></tr>').join('')+'</tbody></table>'
 const sources=[
  ['https://allthings.how/gta-6-photo-mode-photo-studio-controls/','All Things How · PS5 메뉴와 비네트 비교'],
  ['https://leonidaguide.gg/en/guides/gta-6-modalita-foto/','Leonida Guide · Xbox 화면과 촬영 조작'],
  ['https://neonatlasguide.com/gameplay/gta-6-photo-studio/','Neon Atlas · 조명 종류와 저장 위치'],
  ['https://gtanswers.com/guides/photo-studio-and-selfies/','GTAnswers · 화면비와 조명 배치']
 ]
 guide.html='<article class="learn psg gp-feature"><div class="lr-lead">'+
  P.lead('photos/sunset-flight.jpg','꿀팁 모음','포토 스튜디오 편집법')+
  '<p>차체의 선과 휠을 살리는 야간 촬영부터 노을을 등진 얼굴에 빛을 더하는 방법까지, 같은 장면에서 설정을 하나씩 바꿔 보세요.</p></div>'+
  group('비네트로 차에 시선 모으기',
   '<p><b>오버레이 → 비네트(Vignette)</b>는 사진 가장자리를 어둡게 해요. 아래에서 같은 주차장을 찍은 화면을 비교해 보세요.</p>'+
   compare+'<p>튜닝한 차를 보여 줄 때는 <b>0%부터</b> 시작해 보세요. 배경이 시선을 끌면 조금씩 올리되, 뒷바퀴와 바닥의 경계가 사라지기 전에 멈추세요.</p>')+
  group('포토 스튜디오 열기',
   '<p>원하는 순간에 일시 정지하고 <b>도움말과 설정 사이의 포토 스튜디오</b>를 선택하세요. 프롤로그부터 쓸 수 있어요. 아래 단축키로도 바로 열려요.</p>'+
   buttons+'<p>왼쪽 스틱으로 카메라를 옮기고 오른쪽 스틱으로 바라볼 방향을 맞추세요. 카메라가 휙 지나가면 <b>카메라 → 속도(Speed)</b>를 낮추세요.</p>'+
   screenshot('11/01-ps01','왼쪽은 카메라 설정, 오른쪽은 현재 쓸 수 있는 버튼이에요')+
   '<p>구도를 잡기 전에 <b>화면비(Aspect Ratio)</b>부터 골라 두세요. TV 배경은 16:9, 인스타그램 피드는 4:5, 휴대폰 배경은 9:16으로 시작하면 편해요.</p>'+
   '<p class="lr-note">저장 알림을 확인한 뒤 나가세요. 저장하지 않은 편집 내용은 종료하면 사라져요.</p>')+
  group('얼굴만 선명하게 찍으려면?',
   '<p>배경 간판의 글자까지 또렷해서 얼굴이 묻힐 때 써 보세요.</p>'+
   screenshot('11/02-pst1r6','카메라 탭의 피사계 심도와 그 아래 조리개')+
   list(['<b>카메라(Camera)</b>에서 격자(Grid)를 켜고 눈높이를 위쪽 가로선 근처에 맞추세요. 얼굴이 길게 늘어나 보이면 조금 물러나 시야각(Field of View)을 좁혀 보세요.',
    '<b>피사계 심도(Depth of Field)</b>와 초점 가이드(Focus Guide)를 켜세요. 초점 거리(Focus Distance)를 움직여 가까운 쪽 눈에 초점을 맞춰요.',
    '<b>조리개(Aperture)</b>의 f값을 조금씩 낮추면 배경이 더 흐려져요. 두 사람을 찍을 때 뒤쪽 얼굴까지 흐려지면 f값을 올려 초점이 맞는 범위를 넓히세요.'])+
   '<p>카메라를 옮겼다면 초점 거리를 다시 확인하세요. 마지막에 격자와 초점 가이드를 끄고 두 눈이 또렷한지 봐요.</p>')+
  group('노을은 살리고 얼굴만 밝히려면?',
   '<p>하늘이 이미 밝다면 전체 노출을 더 올릴수록 구름과 노을의 색이 사라져요. 아래 순서로 한 항목씩 바꿔 보세요.</p>'+
   screenshot('11/04-pst2r1','효과 탭 · 노출, 대비, 하이라이트, 그림자 순서예요')+
   list(['<b>효과(Effects)</b>에서 노출(Exposure)로 전체 밝기를 잡으세요. 하늘이 하얗게 뭉치면 하이라이트(Highlights)를 낮추고, 어두운 옷의 주름이 안 보이면 그림자(Shadows)를 살짝 올려요.',
    '<b>조명(Lighting) → 빈 슬롯(Empty Slot)</b>에서 소프트박스를 하나 켜세요. 조명이 비출 대상을 인물로 한정해요. 정면에서 살짝 옆으로 옮기고, 볼과 코의 그림자가 보일 만큼만 밝기를 올려요.',
    '어깨와 배경이 한 덩어리처럼 보이면 인물 뒤쪽에 두 번째 조명을 두세요. 머리카락 가장자리에 얇게 빛이 들어오면 충분해요.'])+
   screenshot('11/06-pst3r1','조명은 최대 5개까지 추가할 수 있어요')+
   '<p><b>조명 위치가 헷갈릴 때</b>는 조명 편집 중 PS5 R1 또는 Xbox RB로 카메라 조작으로 전환하세요. 빛을 보낼 위치로 카메라를 옮긴 다음 오른쪽 스틱을 누르면 그 자리에 조명이 놓여요.</p>'+
   '<p>노을빛이 부족하면 <b>색온도(Temperature)</b>를 따뜻한 쪽으로 조금 옮기세요. 피부까지 주황빛이 돌면 한 단계 되돌려 보세요.</p>')+
  group('야간 차량 사진을 찍으려면?',
   '<p>카메라를 헤드라이트 높이로 내려 차 앞과 옆면이 함께 보이는 자리를 찾으세요. <b>차량(Vehicle)</b> 탭이 보이면 전조등과 안개등을 하나씩 켜서 비교해 보세요. 후면을 찍을 땐 브레이크등도 확인하세요.</p>'+
   screenshot('11/08-pst4r4','차량 탭 · 도보 상태에서 방향지시등을 사용할 수 없는 예시')+
   '<p>휠이 검게 묻히면 차 옆에 조명을 하나 두고 문을 따라 빛이 길게 반사되도록 옮겨 보세요. 보닛에 흰 얼룩이 생기면 조명 각도를 바꾸거나 강도를 낮추세요.</p>'+
   '<p><b>오버레이(Overlays)</b>에서 필터를 잠시 꺼 도장 색을 비교하세요. 특정 색만 강조하려면 색상 분리(Color Isolation)를 시험해 보세요.</p>')+
  group('자주 막히는 부분',
   answer('필터를 껐는데 화면에 효과가 남아요.','오버레이에서 게임플레이 효과(Gameplay Effects)를 꺼 보세요. 가장자리만 검다면 비네트도 0%로 돌려 보세요.')+
   answer('한 항목만 처음으로 돌릴 수 있나요?','PS5에서는 초기화할 항목에 커서를 놓고 □를 누르세요. 조명 탭에서는 같은 버튼이 조명 삭제로 바뀌니 오른쪽 버튼 설명을 먼저 확인하세요.')+
   answer('시간이나 날씨도 바꿀 수 있나요?','포토 스튜디오에서는 시간과 날씨가 고정돼요. 노을이 필요하면 실제 게임에서 해가 질 때 열어 주세요. 컷신에서는 일부 설정이 잠길 수 있어요.',
    P.figure('https://leonidaguide.gg/_astro/gta-6-modalita-foto-photo-studio.DNU5KrxN_Z1eIuhS.webp','루시아의 컷신에서 잠긴 오버레이 설정 · Leonida Guide'))+
   answer('표정을 바꾸거나 벽화 인증 사진을 찍으려면?','방향키 ↑로 게임 속 휴대폰을 열고 카메라를 고르세요. 오른쪽 스틱을 눌러 셀카로 전환하면 포즈와 표정을 고를 수 있어요. 벽화는 후면 카메라로 맞춘 뒤 PS5 R2, Xbox RT로 찍으세요. 휴대폰 사진은 휴대폰 갤러리에 저장돼요.')+
   '<div class="lr-links"><a href="#sights">사진 명소 8곳</a><a href="#car-ultra-luxe-1">1010 벽화 위치</a><a href="#dslr-camera">DSLR 얻는 법</a><a href="#tips">꿀팁 모음</a></div>')+
  group('게임 화면과 조작 자료','<p class="lr-note">게임 화면 © Rockstar Games. 조명 배치와 보정 순서는 장면별 추천 예시예요.</p><div class="lr-links">'+
   sources.map(([url,name])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+'</a>').join('')+'</div>')+'</article>'
 guide.mount=root=>{
  const panel=root.querySelector('.psg-comparison')
  const toggles=panel.querySelector('.psg-picks')
  const picks=toggles.querySelectorAll('[data-studio-pick]'),shots=panel.querySelectorAll('figure')
  const show=index=>{
   picks.forEach((button,i)=>button.setAttribute('aria-pressed',String(index===i)))
   shots.forEach((shot,i)=>shot.hidden=i!==index)
  }
  picks.forEach((button,i)=>button.onclick=()=>show(i))
  show(0)
  toggles.hidden=false
 }
 window.PhotoStudioGuide=guide
})()
