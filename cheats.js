// Direction inputs are platform-independent. Evidence and exceptions in checks/cheats-sources.md.
;(() => {
 'use strict'
 const title='GTA6 치트키 61개와 숨은 조작법'
 const description='PS5와 Xbox에서 쓰는 현금, 탄약, 차량 소환 치트의 입력 순서와 해금 조건을 찾아보세요. 자동 운전과 차량 메뉴 등 기본 패드 단축키도 확인할 수 있어요.'
 // Each row is [effect, directional input, unlock condition, optional guide, extra search terms].
 const sections=[
  ['돈·능력·수배',[
   ['현금 25만 달러','↑→↓←↑←↓→','엔딩 후 확인하세요. 잠긴 경우 장물 판매 수익 25만 달러가 필요하다는 보고도 있어요.','money','돈 250000 250,000 cash money'],
   ['집중력 무제한','↓↑↑↓↑↓↑↓↑→','스토리 엔딩 보기','','무한 집중 모드 focus'],
   ['방탄복 지급','↓↑←↑↑↑↑↑↓↓','운동 100회 완료','','방어구 헬스장 armor'],
   ['낙하 피해 방지','↓↑↑↑↑↑↑↑↓','40피트(약 12m) 높이에서 자유 낙하 후 20회 생존','','추락 데미지 fall'],
   ['낙하산 지급','→↑←↑→↑←↑→','300피트(약 91m) 이상에서 스카이다이빙 또는 베이스 점프 50회 완료','g-aviator','parachute'],
   ['둘 다 술에 취하기','↑←→↑↑←→↑←→','술에 2,500달러 소비','','음주 취한 drunk'],
   ['경찰 경계도 올리기','←↓→↓↑↓↑','별 3개 수배에서 25회 탈출','wanted','heat 히트'],
   ['수배 단계 올리기','←↓→↓↑→↑','별 3개 수배에서 50회 탈출','wanted','wanted 수배도']
  ]],
  ['무기·전투',[
   ['탄약 가득 채우기','↓↑→↓←←↑↑↓←','사격장 동메달 이상 25개 획득','weapons','총알 ammo'],
   ['무한 탄약','↓↑→↓←←↑↓↓↓','사격장 은메달 이상 25개 획득','weapons','탄약 무제한 총알 무한탄 infinite ammo'],
   ['재장전 생략','↓↑→↓←←↑↓↓↑','사격장 금메달 25개 획득','weapons','무한 탄창 reload'],
   ['폭발 무기 세트','→↑←↑→↑←↑←','수류탄 100회 투척'],
   ['소이탄 적용','↓↑→↓←↓↑→↓↓','적 100명에게 화염 피해 주기'],
   ['폭발탄 샷건 지급','↓↑→↓←↓↑→↓←','적 100명에게 폭발 피해 주기','','산탄총 shotgun'],
   ['하우너스 H-AT 지급','→↑←↑→↑←↑↑','차량 100대 폭파','','RPG 로켓 런처 발사기 Hauners'],
   ['타격 시 상대 날리기','↓↑←←→↓↓↑↓','스토리 엔딩 보기','','근접 공격 attack force'],
   ['병이 깨질 때 폭발','↓↑←←→↓↓↑←','화염병 100회 투척'],
   ['스포츠 공 충돌 시 폭발','↓↑←←→↓↓↑→','적 20명에게 폭발 피해 주기'],
   ['차량 충돌 시 상대 날리기','↓↑←←→↓←↑↓','차량으로 적 25명 처치']
  ]],
  ['차량 수리·니트로',[
   ['탑승 차량 수리','→↓↓→↓→→↓','겔혼 레이스웨이, 스릴빌리 머드 클럽, 분 스피드웨이의 레이스에서 총 10회 우승','','자동차 repair 레이싱'],
   ['니트로·연료 무제한','→↓↓→↓→→←','스턴트 점프 50회 성공','','무한 부스터 기름 NOS']
  ]],
  ['이동수단 소환',[
   ['라이노 전차','←↑→↓←→←↑','생존 도전 전부 완료','ride-hauners-rhino-tank','탱크 Rhino Tank'],
   ['P-996 레이저 전투기','←↑→↓←↑↑↓','모든 분야의 도전 완료','ride-hauners-p-996-lazer','비행기 제트기 Lazer'],
   ['씨 스패로우 헬기','←↑→↓←↑↑→','탐험 도전 5개 완료','ride-sea-sparrow','헬리콥터 시 스패로우 Sea Sparrow'],
   ['말라드 곡예 비행기','←↑→↓←↑↑↑','이동수단 도전 5개 완료','ride-lapwing-mallard','Mallard'],
   ['프로젠 에메루스','←↑→↓←→↑→','이동수단 도전 전부 완료','ride-progen-emerus','자동차 슈퍼카 Progen Emerus'],
   ['트루페이드 스랙스','←↑→↓←→↑↑','쇼핑 도전 전부 완료','ride-truffade-thrax','트랙스 자동차 슈퍼카 Thrax'],
   ['브라바도 밴시','←↑→↓←→↑←','전투 도전 전부 완료','ride-bravado-banshee','스포츠카 자동차 Banshee'],
   ['1965년형 도미네이터','←↑→↓←→←→','체력 도전 전부 완료','ride-vapid-dominator-65','자동차 머슬카 Dominator'],
   ['브림스톤 골퍼','←↑→↓←→↑↓','스포츠 도전 전부 완료','car-hot-rods-3','자동차 Golfer'],
   ['스태니어 G2 택시','←↑→↓←→→←','스포츠 도전 5개 완료','collect-hoops','자동차 taxi Stanier'],
   ['펌퍼 소방차','←↑→↓←→→↑','진행도에 MTL 펌퍼 발견 기록 남기기','ride-mtl-pumper','MTL Pumper'],
   ['인터스테이트 구급차','←↑→↓←→→→','진행도에 인터스테이트 구급차 발견 기록 남기기','','앰뷸런스 Ambulance'],
   ['HVY 불도저','←↑→↓←→→↓','진행도에 HVY 불도저 발견 기록 남기기','ride-hvy-bulldozer','Bulldozer'],
   ['나가사키 카본 RS','←↑→↓←←↑↑','탐험 도전 전부 완료','ride-nagasaki-carbon-rs','오토바이 바이크 Carbon'],
   ['마이바츠 산체스','←↑→↓←←→↑','범죄 도전 5개 완료','ride-maibatsu-sanchez','오토바이 바이크 Sanchez'],
   ['웨스턴 좀비 바버','←↑→↓←←↑↓','범죄 도전 전부 완료','ride-western-zombie-bobber','오토바이 바이크 Zombie Bobber'],
   ['마이바츠 부마줌','←↑→↓←←↑←','쇼핑 도전 5개 완료','ride-maibatsu-boomazoom','킥보드 전동 스쿠터 Boomazoom'],
   ['터프 BMX','←↑→↓←←↑→','체력 도전 5개 완료','ride-tuff-bmx','자전거'],
   ['스피더 700 GT','←↑→↓←↓↑↑','전투 도전 5개 완료','ride-speeder-700-gt','배 보트 Speeder'],
   ['에어보트 09','←↑→↓←↓↑→','생존 도전 5개 완료','ride-airgator-airboat-09','배 Airboat'],
   ['홍학 튜브','←↑→↓←↓↑↓','홍학 장식 50개 파괴','collect-flamingo','플라밍고 Flamingo']
  ]],
  ['시간·날씨',[
   ['시간 앞당기기','↓→↑↓→↑↑','수집용 시계 10개 발견','watch-robot','시간 변경'],
   ['현재 시간대 고정','↓→↑↓→↑←','수집용 시계 20개 발견','watch-rainbow','시간 정지'],
   ['날씨 바꾸기','↓→↑↓→↑→','엔딩 후 잠겨 있다면 지도 전체 공개 조건을 확인하세요. 자료에 따라 조건이 달라요.','','비 맑음 날씨 변경 weather']
  ]],
  ['화면 필터',[
   ['골든 아워 · 황금빛 와이드 화면','↓↓↑→→↑←←↑↑','파트너와 손을 잡은 시간 4시간 달성','','Golden Hour'],
   ['파우더드 슈거 · 흰빛 반짝임','↓↓↑→→↑←←↑→','WAiNK로 우주선 잔해 모두 스캔','collect-space','Powdered Sugar'],
   ['핀홀 · 바늘구멍 카메라','↓↓↑→→↑←←↑↓','파트너와 갱단 작전 25곳 정리','','Pinhole'],
   ['네온 정글 · 네온 색감','↓↓↑→→↑←←↑←','걸리팝 차량 16대 모두 발견','car-girlypop-16','Girlypop Neon Jungle'],
   ['예스터이어 · 흑백 브라운관','↓↓↑→→↑←←→↑','리지웨이 발견','ride-hauners-ridgway','Yesteryear'],
   ['대격변 · 자욱한 연기','↓↓↑→→↑←←→→','진행도에 마사의 바모스 발견 기록 남기기','car-ripped-shredded-10','Cataclysm'],
   ['비디오테이프 · VHS 화면','↓↓↑→→↑←←→↓','파트너와 활동 50회 완료','','Videotape'],
   ['다크 미러 · 상하 반전','↓↓↑→→↑←←→←','차량 판매 수익 50만 달러 달성','g-moses','Dark Mirror'],
   ['편두통 · 흐릿한 왜곡','↓↓↑→→↑←←↓↑','수배 별 6개 상태에서 6분 생존','','Migraine'],
   ['인형의 집 · 선명한 좁은 화면','↓↓↑→→↑←←↓→','파트너와 함께 8시간 보내기','','Dollhouse'],
   ['버블검 · 보라와 노란빛 반짝임','↓↓↑→→↑←←↓↓','바이스 시티 플라밍고스 카드 24장 수집','collect-cards','Bubblegum'],
   ['빨리 감기 · 구름 가속','↓↓↑→→↑←←↓←','명상 50회 완료','','Fast Forward'],
   ['어안 렌즈 · 둥근 화면','↓↓↑→→↑←←←↑','물고기 100마리 잡기','','낚시 Fisheye'],
   ['빛바랜 영광 · 컬러 브라운관','↓↓↑→→↑←←←→','파트너와 상점 50곳 털기','','강도 Faded Glory'],
   ['픽셀 아트 · 도트 화면','↓↓↑→→↑←←←↓','수집품 판매 수익 25만 달러 달성','','Pixel Art'],
   ['지옥도 · 붉은 열기','↓↓↑→→↑←←←←','경찰 차량 100대 훔치기','','순찰차 Hellscape']
  ]]
 ]
 // The left column contains visual directions, not a sequence of PC keys.
 const buttons=(ps,xb)=>'<kbd class="ck-ps">'+ps+'</kbd><span class="ck-or"> / </span><kbd class="ck-xb">'+xb+'</kbd>'
 const controls=[
  ['자동 운전','지도에 목적지를 찍고 출발하세요. 방향키 ↓를 누른 채 '+buttons('Options','Menu')+'로 시네마틱 카메라를 켠 뒤 '+buttons('○','B')+'를 길게 눌러요.'],
  ['차량 메뉴','차 안에서 방향키 ←를 길게 눌러 라디오가 뜨면 오른쪽 스틱을 위로 밀어요. 창문, 비상등, 트렁크 등 차종별 기능을 확인하세요.'],
  ['시동 켠 채 내리기','차를 완전히 세우고 '+buttons('△','Y')+'를 빠르게 두 번 눌러요. 달리는 중에는 차에서 뛰어내리니 주의하세요.'],
  ['뒤집힌 차 세우기','차 안에서 왼쪽 스틱을 눌렀다가 '+buttons('□','X')+'를 길게 눌러요.'],
  ['전조등과 몸 숨기기','운전석에서 '+buttons('○','B')+'를 짧게 누르면 전조등을 조절하고, 길게 누르면 고개를 숙여요.'],
  ['방향지시등과 라디오','방향키 ← 또는 →를 한 번 누르면 해당 쪽 깜빡이가 켜져요. ←를 빠르게 두 번 누르면 라디오가 꺼져요.'],
  ['차량 상태 확인','운전 중 방향키 ↓를 짧게 눌러 미니맵 옆 연료량과 차량 상태를 확인해요.'],
  ['보트 위를 걷기','직진 중인 보트에서 '+buttons('△','Y')+'를 빠르게 두 번 눌러요. 보트는 앞으로 가고 캐릭터는 운전석을 벗어나요.'],
  ['제트스키 밀기','뭍에 걸린 제트스키 뒤에 서서 '+buttons('R1','RB')+'를 길게 누르면 물 쪽으로 밀 수 있어요.'],
  ['스캔 앱 바로 열기','도보로 이동할 때 방향키 ↑를 짧게 누르면 휴대폰이 열리고, 길게 누르면 WAiNK 앱이 열려요.'],
  ['조준 어깨 바꾸기',buttons('L2','LT')+'로 조준한 채 방향키 ←를 눌러 시점을 반대쪽 어깨로 옮겨요.'],
  ['벽에 기대거나 앉기','벽이나 차 옆, 부두 끝에 가까이 가서 '+buttons('○','B')+'를 길게 눌러요. 위치에 따라 기대거나 앉아요.']
 ]
 const names={'↑':'위','→':'오른쪽','↓':'아래','←':'왼쪽'}
 const guides={money:'돈 모으는 법',wanted:'수배 해제법',weapons:'무기 도감','collect-hoops':'농구 도전','collect-flamingo':'홍학 위치','collect-space':'잔해 위치','collect-cards':'카드 위치','car-girlypop-16':'걸리팝 차량','g-moses':'차량 판매'}
 const codeRow=([label,code,condition,guide],i)=>{
  const linked=guide?'<a href="#'+guide+'">'+(guides[guide]||'위치 보기')+' ↗</a>':''
  const symbols='<span class="ck-arrows" role="img" aria-label="'+[...code].map(c=>names[c]).join(', ')+'">'+[...code].map(c=>'<kbd>'+c+'</kbd>').join('')+'</span>'
  return '<li class="ck-item"><div class="ck-copyline"><h3>'+label+'</h3><button type="button" data-copy="'+i+'" aria-label="'+label+' 입력 순서 복사" hidden>복사</button></div>'+symbols+'<p>'+condition+' '+linked+'</p></li>'
 }
 const html='<article class="learn ck">'+
 '<div class="lr-lead"><span>스토리 모드　 /　 PS5 · Xbox Series X|S</span><h1>'+title+'</h1></div>'+
 '<div class="ck-bar" hidden><div class="ck-modes" role="group" aria-label="공략 선택"><button type="button" data-mode="codes" aria-pressed="true">치트키</button><button type="button" data-mode="controls" aria-pressed="false">숨은 조작 '+controls.length+'개</button></div>'+
 '<div class="ck-platform" role="group" aria-label="콘솔 선택"><button type="button" data-pad="ps" aria-pressed="true">PS5</button><button type="button" data-pad="xb" aria-pressed="false">Xbox</button></div></div>'+
 '<div class="ck-codes"><div class="ck-help"><p><b>먼저 별도 슬롯에 저장하세요.</b> 치트를 켠 뒤에는 저장과 트로피·도전 과제 획득이 막혀요. 계속 진행하려면 이전 저장 파일을 불러오세요.</p>'+
 '<ol><li><a href="#story-the-end-of-the-road">5챕터 마지막 임무</a>를 끝낸 뒤 게임의 <b>진행도 → 치트</b>에서 잠금 조건을 확인하세요.</li>'+
 '<li>자유 이동 중 방향키 ↑를 짧게 눌러 휴대폰을 여세요.</li>'+
 '<li>휴대폰 첫 화면에서 '+buttons('L1 + R1','LB + RB')+'을 함께 누른 채 아래 순서대로 <b>방향키</b>를 누르세요. 두 기종의 화살표 순서는 같아요.</li></ol></div>'+
 '<div class="ck-filters" hidden><input type="search" aria-label="치트 검색" placeholder="효과, 차종, 해금 조건 검색" autocomplete="off"><select aria-label="치트 분류"><option value="">모든 분류</option>'+sections.map(([label,rows],i)=>'<option value="'+i+'">'+label+' ('+rows.length+')</option>').join('')+'</select></div>'+
 '<div class="ck-info" hidden><span role="status"></span><button type="button">필터 초기화</button></div>'+
 '<p class="ck-empty" hidden>검색 결과가 없어요. 효과 이름을 줄이거나 분류를 바꿔 보세요.</p>'+
 sections.map(([label,rows],i)=>'<section class="ck-section" data-section="'+i+'"><h2>'+label+'</h2><ul>'+rows.map(codeRow).join('')+'</ul></section>').join('')+
 '<details><summary>슈퍼 점프나 무적, 수배 해제 치트도 있나요?</summary><p class="lr-body">슈퍼 점프는 실제 해금과 작동 여부가 확인되지 않아 목록에서 뺐어요. 무적·수배 해제 코드는 확인되지 않았어요. 위의 수배 치트 두 개는 단계를 높이므로 주의하세요. <a href="#wanted">수배를 푸는 방법</a></p></details>'+
 '<details><summary>코드를 입력해도 반응이 없어요</summary><p class="lr-body">엔딩을 본 저장 파일인지, 진행도에서 해당 항목이 열렸는지 확인하세요. 휴대폰을 여는 ↑는 첫 입력에 포함되지 않아요. 코드를 다시 시도할 때는 왼쪽 스틱 대신 십자 방향키를 쓰고, 마지막 방향까지 양쪽 상단 버튼을 놓지 마세요.</p></details>'+
 '<p class="ck-note">2026. 12. 21. 자료 대조 기준이에요. 패치와 기종에 따라 차이가 있을 수 있으니 게임에 표시된 해금 조건을 우선하세요.</p></div>'+
 '<div class="ck-controls"><h2>숨은 조작법</h2><p>기본 버튼 배치 기준이에요. 치트와 달리 엔딩 전에도 해당 기능이 열리면 사용할 수 있어요.</p><dl>'+controls.map(([key,value])=>'<div><dt>'+key+'</dt><dd>'+value+'</dd></div>').join('')+'</dl></div>'+
 '<div class="lr-links"><a href="#controller">패드 설정</a><a href="#trophies">트로피와 100%</a><a href="#bugs">버그·글리치</a></div></article>'
 const clean=s=>s.toLowerCase().replace(/[.,\s-]/g,'')
 function mount(root,api){
  const host=root.querySelector('.ck')
  const query=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s))
  const state=api.S
  const choosePad=value=>{
   state.cheatPad=value
   host.dataset.platform=value
   all('[data-pad]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.pad===value)))
  }
  const chooseMode=value=>{
   state.cheatMode=value
   query('.ck-codes').hidden=value!=='codes'
   query('.ck-controls').hidden=value!=='controls'
   all('[data-mode]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.mode===value)))
  }
  all('[data-pad]').forEach(el=>el.onclick=()=>choosePad(el.dataset.pad))
  all('[data-mode]').forEach(el=>el.onclick=()=>chooseMode(el.dataset.mode))
  choosePad(state.cheatPad==='xb'?'xb':'ps')
  chooseMode(state.cheatMode==='controls'?'controls':'codes')
  const input=query('input'), select=query('select'), reset=query('.ck-info button')
  const groups=all('.ck-section').map((section,i)=>{
   const [group,source]=sections[i]
   const items=Array.from(section.querySelectorAll('.ck-item')).map((row,j)=>{
    const [label,code,condition,,tags='']=source[j]
    const button=row.querySelector('[data-copy]')
    let timer
    button.hidden=false
    button.onclick=async()=>{
     clearTimeout(timer)
     try{
      await navigator.clipboard.writeText(label+' · '+[...code].join(' '))
      button.textContent='복사됨'
     }catch{
      const range=document.createRange(),selection=window.getSelection()
      range.selectNodeContents(row.querySelector('.ck-arrows'))
      selection.removeAllRanges()
      selection.addRange(range)
      button.textContent='직접 복사'
     }
     timer=setTimeout(()=>{button.textContent='복사'},2400)
    }
    return {row,key:clean([group,label,code,condition,tags].join(' '))}
   })
   return {section,items}
  })
  const update=()=>{
   state.cheatQuery=input.value
   state.cheatGroup=select.value
   const words=input.value.trim().split(/\s+/).map(clean)
   let count=0
   groups.forEach(({section,items},i)=>{
    const match=select.value===''||select.value===String(i)
    const before=count
    items.forEach(({row,key})=>{
     row.hidden=!match||!words.every(w=>key.includes(w))
     if(!row.hidden)count++
    })
    section.hidden=before===count
   })
   query('.ck-info span').textContent='치트키 '+count+'개'
   query('.ck-empty').hidden=!!count
   reset.hidden=!select.value&&!input.value
  }
  input.value=state.cheatQuery||''
  select.value=state.cheatGroup||''
  input.oninput=select.onchange=update
  reset.onclick=()=>{input.value=select.value='';update();input.focus()}
  all('.ck-bar,.ck-filters,.ck-info').forEach(el=>el.hidden=false)
  update()
 }
 window.CheatBook={id:'cheats',path:'/cheats',title,description,keywords:'슈퍼 점프 무적 수배 날씨 니트로 탱크 전차 헬기 자동 운전 시동 핸드폰 25만달러 치트 코드 숨겨진 조작 단축키',html,mount}
})()
