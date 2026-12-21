// Stable PS5 list identifiers and separate story-stat counters. No access to a console or PSN.
window.TrophyBook = (() => {
 'use strict'
 const title='GTA6 트로피와 100% 달성 체크리스트'
 const description='PS5 트로피 55개와 게임 달성도 100%에 필요한 35개 조건을 따로 기록하세요. 레이싱과 스턴트처럼 목표가 다른 항목도 비교할 수 있어요.'
 // #, plain-language objective, tip, related route. Keep spoilers inside collapsed sections.
 const awards=[
  ['스토리 진행',[
   [2,'1챕터 첫 낚시','제이슨의 「낚으러 가기」를 마치세요.','story-gone-fishing'],
   [3,'1챕터 완료','다음 챕터의 「가방에 뭐 들었어?」까지 진행한 뒤 확인하세요.','story-whats-in-the-bag'],
   [8,'2챕터 아침 임무','「바쁜 아침」을 완료하세요.','story-breakfast-run'],
   [4,'2챕터 완료','3챕터 첫 임무 「웰컴 투 바이스 시티」까지 이어서 진행하세요.','story-welcome-to-vice-city'],
   [9,'3챕터 카르텔 습격','「카르텔 습격」을 마치세요.','story-the-cartel-heist'],
   [5,'3챕터 완료','4챕터 「오션 비치」와 「또 다른 삶」까지 마친 뒤 확인하세요.','story-another-life'],
   [10,'4챕터 가족 문제','「애들 장난」을 완료하세요.','story-childs-play'],
   [11,'4챕터 공연 임무','「헤드라이너」를 완료하세요.','story-headliners'],
   [12,'4챕터 공항 임무','「VCIA 테이크다운」을 끝내세요.','story-vcia-takedown'],
   [6,'4챕터 완료','「모든 것의 원점」을 마치세요.','story-starting-from-zero'],
   [13,'5챕터 작전','「새비지 글로리 작전」을 완료하세요.','story-operation-savage-glory'],
   [7,'5챕터 엔딩','마지막 임무 「여정의 끝」을 완료하세요.','story-the-end-of-the-road']
  ]],
  ['의뢰와 만남',[
   [22,'앤디의 마지막 의뢰','「퍼프 퍼프 패스」까지 진행하세요.','story-puff-puff-pass'],
   [23,'켄턴의 마지막 의뢰','「해양 분쟁」을 마무리하세요.','story-maritime-disputes'],
   [24,'빌리의 마지막 의뢰','「고향의 영웅들」을 마치세요.','story-hometown-heroes'],
   [25,'낯선 사람 연속 의뢰 8개','사람별로 마지막 임무까지 끝내야 한 줄로 집계돼요.','story'],
   [26,'랜디의 마지막 의뢰','「딜리버리 데이」까지 마치세요.','story-delivery-day'],
   [27,'타이론의 마지막 의뢰','제이슨으로 「스핀 온 디스」를 완료하세요.','story-spin-on-this'],
   [29,'브렛의 특별한 동물','제이슨으로 브렛의 후반 사냥 의뢰에서 고유 동물을 사냥하세요.','hunting-bret']
  ]],
  ['활동과 수집',[
   [15,'스턴트 250개','점프, 다리 밑 비행, 나이프 비행, 베이스 점프를 합산해요. 달성도 100%에는 300개가 필요해요.'],
   [16,'활동 전 종류 체험','낚시·사냥·골프·사격·당구·농구·비디오 게임·경주·스턴트를 확인하세요. 스턴트는 네 종류를 모두 시도해 보세요.'],
   [17,'사격장 금메달 42개','사격장 12곳의 도전에서 모두 금메달을 받으세요.'],
   [18,'드론 경주 전 지역 우승','탑 펀 드론 경주장 14곳에서 각각 승리하세요. 달성도 100%는 타임 트라이얼 42개를 요구해요.'],
   [19,'서로 다른 레이스 20승','새 코스 위주로 도전하세요. 달성도 100%에는 30승이 필요해요.','racing'],
   [20,'캘과 낚시 대결','1챕터 「풍수지리」 이후 캘의 문자로 열린 낚시 대결에서 이기세요.','fishing-cal'],
   [21,'아케이드 게임 하나 클리어','집 콘솔이나 오락기에서 한 게임을 끝까지 깨세요.'],
   [28,'명상 장소 순회','보라색 명상 지점을 확인하세요. 마지막 칼라가산에는 둘이 함께 가세요.','collect-summit'],
   [30,'카드 3세트 완성','같은 묶음의 카드를 모아 세트를 완성하세요. 달성도 100%에는 15세트가 필요해요.','collect-cards'],
   [31,'WAiNK 고인물','주변 명소와 조형물 등 서로 다른 장소 100곳을 스캔하세요.','collectibles'],
   [32,'도전 50개','게임 내 도전 목록에서 확인하세요. 달성도 100% 기준은 70개예요.'],
   [35,'차량 100종 발견','새 차종을 보면 스캔하세요. 달성도 100%에는 기본 모델 200종이 필요해요.','vehicles'],
   [42,'리오나이다 전역 탐험','지도에 남은 미탐험 구역을 확인하고 해안과 외곽도 둘러보세요.','atlas']
  ]],
  ['수배와 강도',[
   [33,'파트너와 수배 4단계 해제','두 사람이 함께 있는 상태에서 수배 별 네 개가 모두 없어질 때까지 버티세요.','wanted'],
   [34,'두 사람이 함께 매장 세 곳','파트너와 수배 상태가 이어지는 동안 상점 세 곳의 강도를 마치세요.','robberies-store'],
   [36,'집중력 한 번에 적 5명','전투 집중력을 채우고 한 번 발동해 적 다섯 명을 쓰러뜨리세요.','stats'],
   [39,'보석상 잠입','발각되지 않고 보석상 강도를 완료하세요.','robberies-jewelry'],
   [40,'은행 금고 5곳','대형 은행 금고 다섯 곳을 공략하고 수배를 해제하세요. 달성도 100% 기준은 8곳이에요.','robberies-vault'],
   [41,'현금 수송차','수송차 강도를 마치고 수배가 풀렸는지 확인하세요.','robberies-truck'],
   [43,'갱단별 거점 공략','갱단마다 불법 사업장 한 곳 이상을 완료하세요. 진행 메뉴에서 갱단별 기록을 확인할 수 있어요.','robberies-gang'],
   [46,'킹핀 볼링장 귀중품','고급 시계, 고유 산탄총, 금고 내용물을 챙기고 수배를 해제하세요.','story-hit-kingpin-bowling'],
   [48,'범죄 프로필 변화 500회','HUD 알림에서 범죄 프로필을 켜고 PS5 트로피 상세의 카운트를 확인하세요.'],
   [49,'루시아로 첫 대출점 재방문','3챕터 「신용 조회」 이후 루시아 혼자 프롤로그의 대출점을 다시 털고 도보로 벗어나세요.','story-credit-check']
  ]],
  ['숨은 행동과 이동수단',[
   [37,'VCIA 여객기 이륙','탑승구의 여객기를 타고 이륙해 공항에서 약 1km 떨어질 때까지 비행하세요.'],
   [38,'라이노 전차 탑승','마일 제로 기지의 전차를 타고 적을 상대하세요.','ride-hauners-rhino-tank'],
   [44,'오션 비치에서 칵테일 한 잔','오션 뷰 루프톱 바에서 애플 마티니를 사서 바 근처에 서서 마셔 보세요.'],
   [45,'밴시로 전시장 탈출','3챕터 키 클로너를 얻은 뒤 바이스 시티 남쪽 전시장의 파란 밴시로 유리창을 통과하세요.','g-clone'],
   [47,'제이슨과 루시아의 근력','두 사람의 근력을 동시에 최대로 유지하세요. 함께 운동하면 둘 다 훈련할 수 있어요.','gyms'],
   [50,'심야의 UFO 조우','켈리 카운티에 혼자 가서 외계인 구조 이벤트를 마치세요.','g-alien'],
   [51,'바이크 근접 공격','바이크에 탄 채 60초 안에 게임 속 보행자 10명을 발차기로 넘어뜨리세요.']
  ]],
  ['소비와 자산',[
   [52,'표시된 지폐 25만 달러','연락책을 통해 처리한 표시 지폐 금액을 누적하세요.','robberies-bank'],
   [53,'상점 지출 10만 달러','무기 구매와 차량 개조 등 상점에서 쓴 금액을 합산해요.','money'],
   [54,'판매 차고 8곳 매입','2챕터 「데일리 카」 후 부동산 앱에서 구입할 수 있는 차고를 모으세요.','story-daily-driver'],
   [55,'차량 10대 등록','스쿠터 브로스 앱에 등록된 차량 수를 확인하세요. 차고 공간도 필요해요.','g-moses']
  ]],
  ['최종 달성',[
   [14,'머나먼 길','게임 내 달성도 100%를 채우세요. 위의 100% 조건 탭에서 항목별 진행량을 기록할 수 있어요.'],
   [1,'플래티넘','나머지 트로피 54개를 모두 획득한 뒤 PS5 트로피 목록에서 확인하세요.']
  ]]
 ]
 // Stable key, label, threshold, hint, optional route. These are milestones, not weights.
 const goals=[
  ['스토리와 의뢰',[
   ['ending','메인 스토리',1,'5챕터의 마지막 임무까지 완료하세요.','story'],
   ['optional','선택 과제',100,'선택 임무와 차량 납품 등으로 채우세요.','story'],
   ['gang','갱단 사업장',39,'각 사업장의 주요 귀중품을 모두 확보해야 완료로 표시돼요.','robberies-gang'],
   ['banks','은행 작업',22,'은행 아이콘에서 현금 서랍과 금고 등 빠진 목표를 확인하세요.','robberies-bank'],
   ['loans','대출점 작업',7,'3챕터 「신용 조회」 뒤 열려요. 뒷방 금고가 남았는지 확인하세요.','robberies-payday'],
   ['smash','보석상과 전당포',34,'35곳 중 34곳에서 작업을 끝내세요. 진열대와 금고를 모두 확인하세요.','robberies'],
   ['stores','소형 매장',50,'서로 다른 편의점·주류점·패스트푸드점 등을 완료하세요.','robberies-store'],
   ['vaults','대형 은행 금고',8,'4챕터 「돈이 있는 곳」 의뢰를 확인하세요.','robberies-vault']
  ]],
  ['장물 판매액 · 달러',[
   ['drugs','마약 판매',100000,'소지액 대신 장물아비에게 실제 판매한 금액을 입력하세요.','robberies-gang'],
   ['jewels','보석 판매',100000,'상점에서 확보한 보석을 처분한 금액을 합산하세요.','robberies-jewelry'],
   ['bills','표시된 지폐 처리',250000,'연락책에게 넘긴 지폐 누적액을 확인하세요.','robberies-bank'],
   ['cars','차량 판매',200000,'판매한 차량의 누적 금액을 입력하세요.','money']
  ]],
  ['탐험과 수집',[
   ['kenton','켄턴의 보물 세트',5,'난파선 7곳 중 5곳에서 세트를 완성하세요.','box-kenton'],
   ['cards','수집 카드 세트',15,'완성된 세트 수를 세세요. 전체 18세트 중 15세트가 필요해요.','collect-cards'],
   ['scan','WAiNK 장소 스캔',100,'랜드마크와 조형물 등 장소 스캔을 합산해요.','collectibles'],
   ['dives','수중 발견물',33,'수중 발견물 33곳을 모두 채우세요. 켄턴 의뢰와 함께 진행하면 좋아요.','box-kenton'],
   ['books','잡지·책·만화',30,'서로 다른 제목을 모으세요. 책 교환함도 확인하세요.','collect-books'],
   ['meditate','명상',15,'게임 수집 기록에서 명상 횟수를 확인하세요.','collect-summit'],
   ['birds','코카인 홍학 파괴',100,'홍학 50개 보상 이후에도 계속 찾아야 해요.','collect-flamingo'],
   ['music','특별 플레이리스트',2,'바이스 시티의 포스터를 확인해 두 재생 목록을 완성하세요.','collect-vault'],
   ['style','발견한 스타일',70,'헤어, 타투, 고급 시계 등 수집 기록을 확인하세요.','hair']
  ]],
  ['경주와 활동',[
   ['races','레이스 우승',30,'서로 다른 코스에서 이긴 횟수예요.','racing'],
   ['race-gold','레이스 도전 금메달',10,'13개 과제 중 금메달 10개를 모으세요.','racing'],
   ['range','사격장 금메달',42,'각 사격장 도전에서 금메달을 모으세요.'],
   ['arcade','비디오 게임 플레이',4,'집에서 3종, 오락기에서 1종을 각각 플레이하세요.'],
   ['pool','당구 상대 격파',5,'서로 다른 상대 5명에게 이기세요.'],
   ['golf','미니골프장 방문',2,'미니골프장 두 곳에서 실제로 플레이하세요.'],
   ['hoops','농구 골대 득점',90,'같은 골대의 반복 득점은 한 곳으로 세세요.','collect-hoops'],
   ['drone','드론 타임 트라이얼',42,'14개 장소에서 각 3개 과제를 모두 완료하세요.'],
   ['stunts','스턴트',300,'점프·다리 밑 비행·나이프 비행·베이스 점프를 합산하세요.'],
   ['challenges','도전 과제',70,'전체 80개 중 자신 있는 도전부터 채우세요.'],
   ['hunt','브렛의 사냥 표적 덱',15,'제이슨으로 각 덱에 있는 표적을 모두 채우세요.','hunting-bret']
  ]],
  ['도감 발견',[
   ['vehicles','차량 기본 모델',200,'변형 차량이 같은 기본 모델로 집계될 수 있어요. 선박과 항공기도 스캔해 보세요.','vehicles'],
   ['weapons','일반 무기 발견',50,'고유 변형과 구분해서 일반 무기 발견 기록을 확인하세요.','weapons'],
   ['animals','동물 연구',100,'쌍안경의 연구 기능을 사용하세요. 반려동물도 살펴보세요.','hunting']
  ]]
 ]
 const storagePrefix='gta6kr.trophies.v1.'
 const memory=new Map()
 const format=n=>n.toLocaleString('ko-KR')
 function medal(n){
  if(n===1)return '플래티넘'
  if(n===7||n===14)return '골드'
  return [15,17,25,30,31,40].includes(n)?'실버':'브론즈'
 }
 const groups=[awards,goals].map((tab,t)=>tab.map(([name,rows],i)=>({
  name,id:t+'-'+i,items:rows.map(([n,label,...rest])=>{
   const [target,hint,route]=t?rest:[1,...rest]
   const rank=t?'':medal(n)
   const meta=t?(target===1?'완료':'목표 '+format(target)+(target>=100000?'달러':'')):'#'+String(n).padStart(2,'0')+' · '+rank
   const key=(t?'stat-':'ps5-')+n
   const match=(label+' '+meta+' '+hint).replace(/\s|,/g,'').toLowerCase()
   return {key,label,meta,match,rank,hint,route,target}
  })
 })))
 const tabs=['PS5 트로피','100% 조건']
 const all=groups.flat().flatMap(g=>g.items)
 const row=item=>{
   const {key,label,meta,hint,rank,route,target}=item
   const counter=target>1?'<div class="tb-count"><input type="number" inputmode="numeric" step="1" min="0" max="'+target+'" placeholder="0" aria-label="'+label+' 현재 수량" autocomplete="off"><span> / '+format(target)+'</span></div>':''
   return '<div class="tb-row" data-tb-key="'+key+'"><label class="tb-tick"><input type="checkbox" autocomplete="off"><span><small data-tier="'+rank+'">'+meta+'</small>'+label+'</span></label>'+
    counter+'<p>'+hint+(route?' <a href="#'+route+'">관련 공략</a>':'')+'</p></div>'
 }
 const html='<article class="learn trophy-book">'+
  '<div class="lr-lead"><span>GTA6 KOREA &nbsp; / &nbsp; 스토리 모드</span><h1>'+title+'</h1>'+
  '<p>트로피는 레이스 20승, 게임 달성도 100%는 30승이 필요해요. 두 목록을 따로 기록하고 남은 목표를 찾아보세요.</p></div>'+
  '<div class="tb-picker" hidden>'+groups.map((tab,t)=>'<button type="button" aria-controls="tb-panel-'+t+'">'+tabs[t]+'<strong></strong><progress></progress></button>').join('')+'</div>'+
  '<div class="tb-tools" hidden><input type="search" aria-label="목표 검색" placeholder="목표, 활동, 미션 검색" autocomplete="off"><button type="button" aria-pressed="false">미완료만</button></div>'+
  '<p class="tb-storage" role="status">표시한 항목은 이 브라우저에만 저장돼요. PS5와 회원 계정에는 동기화되지 않아요.</p>'+
  groups.map((tab,t)=>'<section id="tb-panel-'+t+'" class="tb-panel"><h2>'+tabs[t]+'</h2><p class="tb-intro">'+
   (t?'엔딩 후 진행 → 통계 → 100% 달성도에서 확인하세요. 엔딩 전에 쌓은 기록도 반영돼요. 아래 숫자는 완료한 조건 수이며 게임 속 퍼센트와 다를 수 있어요. 목표를 넘긴 항목은 완료로 표시하세요.':
    'PS5 목록 번호와 등급을 기준으로 목표를 정리했어요. 치트 사용 중에는 트로피 획득과 저장이 제한되니 먼저 별도 슬롯에 저장하세요.')+'</p>'+
   tab.map((g,i)=>'<details data-tb-group="'+g.id+'"'+(i===0?' open':'')+'><summary><span>'+g.name+'</span><small>'+g.items.length+'개</small></summary>'+g.items.map(row).join('')+'</details>').join('')+'</section>').join('')+
  '<p class="tb-empty" role="status" hidden>조건에 맞는 항목이 없어요. 검색어나 미완료 필터를 확인해 주세요.</p>'+
  '<div class="lr-links"><a href="#next">지금 뭐 하지?</a><a href="#missables">놓치기 쉬운 보상</a><a href="#story">스토리 공략</a></div></article>'

 function mount(root,api){
  const panel=root.querySelector('.trophy-book')
  const find=q=>panel.querySelector(q)
  const nodes=q=>Array.from(panel.querySelectorAll(q))
  panel.classList.add('tb-live')
  const status=find('.tb-storage')
  const search=find('.tb-tools input')
  const pending=find('.tb-tools button')
  const buttons=nodes('.tb-picker button')
  const view=api.S.trophyView??={tab:0,filter:false,query:'',open:{}}
  const markFailure=()=>{
    status.textContent='저장 공간을 사용할 수 없어요. 새로고침하면 이번 변경이 사라질 수 있어요.'
    status.classList.add('tb-warning')
  }
  const records=new Map()
  for(const {key,target} of all){
    const row=find('[data-tb-key="'+key+'"]')
    const box=row.querySelector('[type=checkbox]')
    const count=row.querySelector('[type=number]')
    let value=0,prior=0
    try{
      const raw=memory.get(key)??localStorage.getItem(storagePrefix+key)
      const saved=raw?JSON.parse(raw):null
      const valid=n=>Number.isInteger(n)&&n>=0&&n<=target
      if(valid(saved?.value))value=saved.value
      if(valid(saved?.prior)&&saved.prior<target)prior=saved.prior
      if(memory.has(key))markFailure()
    }catch{markFailure()}
    const update=()=>{
      box.checked=value===target
      row.classList.toggle('tb-done',box.checked)
      if(count)count.value=value||''
    }
    const persist=()=>{
      const raw=JSON.stringify({value,prior})
      try{
        localStorage.setItem(storagePrefix+key,raw)
        memory.delete(key)
      }catch{memory.set(key,raw);markFailure()}
    }
    update()
    records.set(key,{row,box})
    box.onchange=()=>{
      if(box.checked){prior=value;value=target}
      else value=prior
      update()
      persist()
      render()
    }
    if(count){
      // Do not overwrite valid progress with a partially typed invalid number.
      count.oninput=()=>{
        if(count.validity.rangeOverflow)value=target
        else if(!count.validity.valid)return
        else value=count.valueAsNumber||0
        prior=0
        box.checked=value===target
        row.classList.toggle('tb-done',box.checked)
        persist()
        render()
      }
      count.onblur=()=>{
        update()
        render()
      }
    }
  }
  function render(){
    const query=view.query.replace(/\s|,/g,'').toLowerCase()
    let visible=0
    pending.setAttribute('aria-pressed',String(view.filter))
    groups.forEach((tab,t)=>{
      const active=t===view.tab
      let total=0,done=0
      find('#tb-panel-'+t).hidden=!active
      for(const g of tab){
        const details=find('[data-tb-group="'+g.id+'"]')
        let checked=0,shown=0
        for(const item of g.items){
          const {row,box}=records.get(item.key)
          if(box.checked)checked++
          row.hidden=!item.match.includes(query)||(view.filter&&box.checked&&row.querySelector('[type=number]')!==document.activeElement)
          if(!row.hidden)shown++
        }
        done+=checked;total+=g.items.length
        if(active)visible+=shown
        details.hidden=!shown
        details.querySelector('summary small').textContent=checked+' / '+g.items.length
        details.open=!!query||(view.open[g.id]??g===tab[0])
      }
      const button=buttons[t]
      button.setAttribute('aria-pressed',String(active))
      button.querySelector('strong').textContent=done+' / '+total
      const progress=button.querySelector('progress')
      progress.max=total
      progress.value=done
    })
    find('.tb-empty').hidden=visible>0
  }
  for(const d of nodes('[data-tb-group]')){
   d.ontoggle=()=>{
     if(view.query.trim())return
     view.open[d.dataset.tbGroup]=d.open
   }
  }
  buttons.forEach((b,t)=>b.onclick=()=>{view.tab=t;view.query=search.value='';render()})
  pending.onclick=()=>{view.filter=!view.filter;render()}
  search.value=view.query
  search.oninput=()=>{view.query=search.value;render()}
  find('.tb-picker').hidden=find('.tb-tools').hidden=false
  render()
 }
 return {id:'trophies',path:'/trophies',title,description,html,mount}
})()
