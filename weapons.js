// A guide may award several variants. Keep the site's guide IDs as the only completion keys.
// Editorial checks, outlying figures and observation dates are recorded in checks/weapons-sources.md.
;(() => {
 'use strict'
 const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const guides=new Map(D.guides.map(g=>[g.id,g]))
 const metrics=['피해량','정확도','조작성','사거리']
 const variants=[
  // Guide, category, Korean display name, highlights, in-game hint, optional menu meters (0–10).
  ['g-assassin','권총','어쌔신 니퍼 .38','초반 추천 · 소음기','키 렌토 서쪽 퍼밋 키스에서 부서진 배를 찾아요. 갑판 중앙의 틈 아래를 확인하세요.',[2.8,3.5,8.7,2.7]],
  ['g-trailer','기관단총','컨스피러시스트 타입 9','외형 추천 · 만화풍 무늬','그리핀 사격장 맞은편에서 안테나가 많은 파란 트레일러를 찾으세요. 주방 바닥의 해치 아래에 있어요.',[4.2,5,5.8,3.9]],
  ['g-polilla','라이플','라 폴리야 네그라 VF-G1','외형 추천 · 금빛 소음기','왓슨 베이 북쪽 저택으로 가세요. 아래층 부엌에는 시계가 있고, 라이플은 2층 안쪽 방에 있어요.',[5,6.2,6.2,5.6]],
  ['g-eagle','라이플','블랙 이글 임포트 M306 TMR','정확도 추천 · 소음기','발세로의 블랙 이글 창고에서 지게차로 통로를 막은 팔레트를 옮기세요. 안쪽 방에 총이 있어요.',[6.2,9.5,4.1,7.5]],
  ['g-stoner','권총','스토너 K17 MCD','자유 탐색 · 자동 권총','앰브로시아 북쪽 35번 도로 옆 빅 데이 모텔로 가세요. 115호 안 침대 옆 탁자에 있어요.',[4,3.2,7.6,4.2]],
  ['g-donn','권총','도니의 H&L .38','임무 중 · 리볼버','제이슨으로 「사라진 도니」를 진행할 때 차량을 처분하기 전에 트렁크부터 확인하세요.',[2.5,5,9,4.1]],
  ['g-gil','권총','길의 칼링가 .50','임무 중 · 금고 연습','「세이프 워드」 후반 라울의 차고에서 연습을 건너뛰지 마세요. 금고 안에 현금과 권총이 함께 있어요.',[7,4.3,7.9,5]],
  ['g-monty','권총','몬티의 1922','임무 중 · 금빛 각인','「미싱 링크」에서 안드레아와 촬영한 방을 기억해 두세요. 첫 대치 직후 그 방에 돌아가 바닥을 살펴보세요.',[5.5,4.8,8,4.6]],
  ['g-bunker','권총','루소의 1922','연속 보상 · 첫 벙커','기념관에서 호세를 만나 단서를 모으세요. 샤크투스 섬 벙커의 집무실 금고에서 꺼내요.',[5.5,4.8,8,4.6]],
  ['g-bunker','라이플','콜드 워 556','연속 보상 · 두 번째 벙커','루소의 금고에서 사진을 챙겨 다음 시설로 가세요. 두 번째 벙커의 전원을 켜고 안쪽을 확인하세요.',[5,7.5,4,7.3]],
  ['g-curse','나이프','저주받은 나이프','야간 · 유령선','세인트 루시아 등대에서 단서를 찾고 동쪽 바다로 나가세요. 지도는 유령선 출현 해역을 표시해요. 정확한 회수 위치는 확인 중이에요.'],
  ['g-lake','나이프','탈랄로코 나이프','단서 수집 · 오두막','「체크아웃」 이후 연구소와 편의점에서 이메일을 하나씩 촬영하세요. 호수 서쪽 오두막 위층으로 가세요.'],
  ['g-soldier','나이프','군인의 나이프','해변 · 전차','밥캣 바이트와 밥캣 키 사이의 서쪽 해안선을 따라가세요. 반쯤 잠긴 전차의 해치 근처에 있어요.'],
  ['g-cave','나이프','탐험가의 나이프','잠수 · 동굴','셀키 홀 오두막에서 잠수 장비와 손전등을 챙기세요. 수중 경고판 옆 노란 안내선을 따라 끝까지 가세요.'],
  ['g-shark','나이프','샤크 나이프','잠수 · 해저 협곡','세인트 애터웨이 제도 북쪽 협곡에서 상어 관찰용 철창을 찾아요. 철창 주변 바닥을 확인하세요.']
 ].map(([id,kind,name,tag,hint,stats])=>({id,kind,name,tag,hint,stats,g:guides.get(id)}))
 const guns=variants.filter(w=>w.stats)
 const presets=[
  ['듀크 1922',1050,'권총 · 비용 절약','15발 탄창과 야광 조준기를 고르면 250달러로 기본 8발에서 15발로 늘고, 기본 가늠쇠보다 조준하기 편해져요.',[
   ['15발 탄창',155],['야광 조준기 (Night Glow)',95],['애프터매스 소음기',1050],['모던 슬라이드 · 외형',140]]],
  ['듀크 556',1450,'라이플 · 범용','재장전이 잦으면 40발 탄창부터 고르세요. 잠입 위주라면 소음기를 먼저 사고 조준경은 기본 조작에 익숙해진 뒤 결정해도 돼요.',[
   ['40발 금속 탄창',235],['애프터매스 소음기',900],['스티프 팁 레드 도트',260]]],
  ['장 우 타입 9',1100,'기관단총 · 소형','일반형은 그리핀 사격장 매장에서 개조할 수 있어요. 외형을 중시하면 근처 파란 트레일러에서 고유형을 먼저 찾아보세요.',[
   ['20발 탄창',130],['브라이트아워 마이크로',180],['애프터매스 소음기',1050]]]
 ]
 const dollars=n=>'$'+n.toLocaleString('en-US')
 const option=(s,i)=>'<option value="'+esc(i)+'">'+esc(s)+'</option>'
 const button=(group,id,title)=>'<button type="button" data-wb-'+group+'="'+esc(id)+'">'+esc(title)+'</button>'
 const link=(id,title)=>'<a data-go="'+esc(id)+'" href="#'+esc(id)+'">'+esc(title)+'</a>'
 function entry(w) {
  const {id,name,g,kind,tag,hint}=w
  const shot=id==='g-donn'?null:id==='g-bunker'?g.pics.find(([label])=>label==='벙커 입구'):g.pics?.find(([label,url])=>label==='현장'&&url)
  const image=id==='g-curse'?D.rewards?.[id]?.find(r=>!r.external)?.url:shot?.[1]
  const badge=id==='g-curse'?'보관함':id==='g-bunker'?'첫 벙커':'현장'
  const timing=[g.chapter&&g.chapter+'챕터',kind].filter(Boolean).join(' · ')
  return '<div class="wb-entry"><a class="wb-body" href="#'+id+'">'+
   '<span class="wb-shot"><span>준비중</span>'+(image?'<img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="'+esc(image)+'" alt="'+badge+'"><small>'+badge+'</small>':'')+'</span>'+
   '<span class="wb-copy"><small>'+timing+'</small><strong>'+esc(name)+'</strong><em>'+tag+'</em></span>'+
   '<span class="wb-tip">'+hint+'</span></a><div class="wb-foot">'+link(id,'획득 순서')+
   '<span class="wb-done" hidden>공략 완료</span><button type="button" data-wb-map="'+id+'" hidden>'+(id==='g-bunker'?'시작 위치':'지도 보기')+'</button></div></div>'
 }
 const names=guns.map((w,i)=>option(w.name,i)).join('')
 const parts=presets.map(([name,cost,style,tip,list],p)=>'<div class="wb-build"><h3>'+name+' <small>'+style+'</small></h3><p>'+tip+'</p>'+
  '<div class="wb-price"><label><input type="checkbox" data-wb-part="0" data-cost="'+cost+'" checked>일반형 본체<b>'+dollars(cost)+'</b></label>'+
  list.map(([part,price],i)=>'<label><input type="checkbox" data-wb-part="'+(i+1)+'" data-cost="'+price+'">'+part+'<b>'+dollars(price)+'</b></label>').join('')+
  '</div><div class="wb-total"><button type="button" data-wb-reset="'+p+'">기본으로</button><span>예상 지출 <output>'+dollars(cost)+'</output></span></div></div>').join('')
 const title='GTA6 전설 무기 도감과 개조 가이드'
 const description='고유 무기 위치와 획득 조건을 찾고 두 총의 성능을 비교하세요. 일반형은 원하는 개조 부품만 골라 비용을 계산할 수 있어요.'
 const tabs=['획득 공략','성능 비교','개조 비용','위치 찾기']
 const html='<article class="learn wb"><div class="lr-lead"><span>GTA6 KOREA &nbsp; / &nbsp; 스토리 모드</span><h1>전설 무기 도감</h1>'+
 '<p>금색 아이콘은 고유 무기예요. 외형과 부품이 정해져 있어서 직접 개조하려면 무기점에서 일반형을 구매하세요.</p></div>'+
 '<div class="wb-tabs" role="group" aria-label="무기 도감 메뉴" hidden>'+tabs.map((s,i)=>button('tab',i,s)).join('')+'</div>'+
 '<section class="wb-panel"><div class="wb-intro"><h2>숨겨진 무기 '+variants.length+'종</h2>'+
 '<p>처음이라면 어쌔신 니퍼를, 독특한 디자인을 찾는다면 금빛 소음기가 달린 라 폴리야 네그라를 추천해요.</p></div>'+
 '<div class="wb-tools" hidden><input type="search" aria-label="공략에서 찾기" placeholder="이름, 지역, 임무, 소음기 검색"><select aria-label="무기 종류">'+['전체 종류','권총','기관단총','라이플','나이프'].map((t,i)=>option(t,i?t:'')).join('')+'</select></div>'+
 '<div class="wb-filter" hidden><span role="status"></span><label><input type="checkbox">미완료만</label></div>'+
 '<div class="wb-cards">'+variants.map(entry).join('')+'</div></section>'+
 '<section class="wb-panel"><div class="wb-intro"><h2>고유 무기 성능 비교</h2><p>게임 메뉴의 10점 척도예요. 피해량과 사거리는 게임 속 비교 점수라 실제 체력 감소량이나 거리와는 달라요.</p></div>'+
 '<div class="wb-tools wb-pair" hidden><label>첫 번째<select>'+names+'</select></label><label>두 번째<select>'+names+'</select></label></div>'+
 '<div class="wb-bars" aria-live="polite"></div>'+
 '<details><summary>무기별 수치 모두 보기</summary><div class="wb-grid"><b>무기</b>'+metrics.map(m=>'<b>'+m+'</b>').join('')+guns.map(w=>link(w.id,w.name)+w.stats.map(n=>'<span>'+n.toFixed(1)+'</span>').join('')).join('')+'</div></details>'+
 '<p class="wb-note">공개된 게임 메뉴 기준으로 정리했어요. 버전이나 화면에 따라 일부 수치가 다를 수 있어요. 특히 스토너 K17 MCD와 컨스피러시스트 타입 9의 조작성은 자료별로 차이가 있어요.</p></section>'+
 '<section class="wb-panel"><div class="wb-intro"><h2>내 총도 개조할 수 있을까?</h2>'+
 '<p>무기 선택 화면에서 아이콘 색을 먼저 확인하세요.</p></div>'+
 '<dl class="wb-keys"><div><dt>금색 · 고유형</dt><dd>부품과 도색이 고정돼요. 잃어버렸다면 무기 보관함의 변형 모델 목록을 확인하세요.</dd></div>'+
 '<div><dt>흰색 · 주운 총</dt><dd>임시로 쓰는 총이에요. 같은 모델을 무기점에서 구매해야 개조 메뉴를 이용할 수 있어요.</dd></div>'+
 '<div><dt>하늘색 · 보유</dt><dd>일반형을 구매하면 둘 다 쓸 수 있어요. 루시아와 제이슨의 개조 부품은 각각 적용해야 해요.</dd></div></dl>'+
 '<details><summary>무기점에서 개조 메뉴 열기</summary><div class="lr-body"><p>앰뮤네이션 카운터에서 PS5는 L2를 누른 채 △, Xbox는 LT를 누른 채 Y를 선택하세요. 무기 및 개조(Weapons &amp; Mods)에서 보유한 일반형을 고르고 개조(Modify)를 여세요.</p>'+
 '<p>외형만 바꾸고 싶다면 꾸미기(Cosmetics)에서 본체와 부품 색을 따로 골라 보세요. 무광 느낌을 원하면 어두운 색으로 통일하고, 더 눈에 띄게 하려면 작은 부품에만 밝은 색을 써 보세요.</p></div></details>'+
 '<div class="wb-intro"><h2>일반형 개조 비용</h2><p>총을 이미 샀다면 본체를 해제하세요. 스토리 모드 매장 가격 예시로, 매장 재고와 할인에 따라 달라져요. 탄약과 도색은 제외했어요.</p></div>'+
 '<div class="wb-tabs wb-models" role="group" aria-label="일반형 선택" hidden>'+presets.map(([name],i)=>button('model',i,name)).join('')+'</div>'+parts+'</section>'+
 '<section class="wb-panel"><div class="wb-intro"><h2>지도에서 무기 찾기</h2><p>지도에 등록된 고유 무기 제보와 획득 공략을 모았어요. 같은 무기가 여러 곳에 표시될 수 있고, 임무 전용이나 상점 한정 무기도 포함돼요.</p></div>'+
 '<div class="wb-tools" hidden><input type="search" aria-label="무기 지도 검색" placeholder="무기 이름이나 영문 모델명"><select aria-label="지도 지역"></select></div>'+
 '<p class="wb-note" role="status"></p><div class="wb-places"></div></section></article>'
 function mount(root,api){
  const page=root.querySelector('.wb')
  const all=(s,scope=page)=>Array.from(scope.querySelectorAll(s))
  const one=(s,scope=page)=>scope.querySelector(s)
  const panels=all('.wb-panel')
  const [catalog,compare,modify,atlas]=panels
  const saved=api.S.weapons||{}
  const prefs=api.S.weapons={...saved}
  const save=()=>api.checkpoint()
  all('.wb-tools,.wb-tabs,.wb-filter').forEach(n=>n.hidden=false)
  const imageFallback=img=>{img.hidden=true;img.nextElementSibling.hidden=true}
  page.addEventListener('error',e=>{if(e.target.matches('.wb-shot img'))imageFallback(e.target)},true)
  all('.wb-shot img').forEach(img=>{if(img.complete&&!img.naturalWidth)imageFallback(img)})
  function switcher(prop,attr,sections){
   const buttons=all('[data-wb-'+attr+']')
   function set(i){
    prefs[prop]=i
    sections.forEach((section,k)=>{
     section.hidden=k!==i
     buttons[k].setAttribute('aria-pressed',String(k===i))
    })
   }
   buttons.forEach((b,i)=>b.onclick=()=>{set(i);save()})
   set(buttons[saved[prop]]?saved[prop]:0)
  }
  switcher('tab','tab',panels)
  switcher('model','model',all('.wb-build'))
  const normalized=s=>String(s).toLowerCase().replace(/[^a-z0-9가-힣]/g,'')
  const matches=(s,q)=>q.trim().split(/\s+/).every(w=>normalized(s).includes(normalized(w)))
  const cards=all('.wb-entry')
  const [query,todo]=all('input',catalog)
  const type=one('select',catalog)
  query.value=saved.q||''
  todo.checked=!!saved.todo
  type.value=saved.kind||''
  cards.forEach((card,k)=>{
   const {id,g}=variants[k]
   one('[data-wb-map]',card).hidden=!api.route(g).length
   one('.wb-done',card).hidden=!api.state.done.has(id)
  })
  function filter(){
   let count=0
   const {value:q}=query
   const kind=type.value
   cards.forEach((card,i)=>{
    const {id,g,name,kind:k,hint,tag}=variants[i]
    const text=[name,k,tag,hint,g.en,g.region,g.place,g.title,g.chapter&&g.chapter+'챕터',g.tags?.join(' '),id==='g-trailer'?'SMG 기관권총':'',id==='g-bunker'?(k==='권총'?'Russo 1922':'Cold War 556'):''].filter(Boolean).join(' ')
    card.hidden=!!((kind&&kind!==k)||(todo.checked&&api.state.done.has(id))||!matches(text,q))
    if(!card.hidden)count++
   })
   one('[role=status]',catalog).textContent=count?count+'종 · 공략 완료 기준':'일치하는 무기가 없어요'
   Object.assign(prefs,{q,kind,todo:todo.checked})
  }
  catalog.oninput=()=>{filter();save()}
  filter()
  const [a,b]=all('select',compare)
  a.selectedIndex=guns[saved.a]?saved.a:2
  b.selectedIndex=guns[saved.b]?saved.b:3
  function draw(){
   prefs.a=a.selectedIndex
   prefs.b=b.selectedIndex
   const x=guns[prefs.a],y=guns[prefs.b]
   const meter=n=>'<i><i style="width:'+n*10+'%"></i></i>'
   one('.wb-bars').innerHTML=x===y?'<p>다른 무기를 고르면 차이를 확인할 수 있어요.</p>':
     metrics.map((label,i)=>'<div><b>'+x.stats[i].toFixed(1)+'</b>'+meter(x.stats[i])+'<span>'+label+'</span>'+meter(y.stats[i])+'<b>'+y.stats[i].toFixed(1)+'</b></div>').join('')+
     '<div class="wb-duo">'+link(x.id,x.name+' 공략')+link(y.id,y.name+' 공략')+'</div>'
  }
  compare.onchange=()=>{
   draw()
   for(const a of all('.wb-duo a',compare)){
    const base=one('a[data-go="'+a.dataset.go+'"]',catalog)
    if(base)a.href=base.href
   }
   save()
  }
  draw()
  const buildOptions=all('.wb-build',modify)
  prefs.costs=buildOptions.map((node,i)=>{
   const inputs=all('input',node)
   const choices=inputs.map((el,j)=>el.checked=saved.costs?.[i]?.[j]??el.checked)
   function total(){
    const n=inputs.reduce((sum,el,j)=>{
     choices[j]=el.checked
     return sum+(el.checked?Number(el.dataset.cost):0)
    },0)
    one('output',node).textContent=dollars(n)
   }
   one('button',node).onclick=()=>{inputs.forEach((el,j)=>el.checked=j===0);total();save()}
   node.onchange=()=>{total();save()}
   total()
   return choices
  })
  const points=new Map()
  for(const item of api.index.values()){
   if(item.atlas&&item.key==='weapon'&&item.type==='Unique Weapon'&&item.hasMap)points.set(item.mid,item)
  }
  for(const {g} of variants){
   if(g.mapId?.startsWith('weapon-spawn-')&&api.index.get('map-'+g.mapId)?.hasMap)points.set(g.mapId,api.index.get('map-'+g.mapId))
  }
  const matching=new Map(variants.filter(w=>w.id!=='g-bunker').map(w=>[w.g.mapId,w]))
  matching.set('unique-weapon-039',variants.find(w=>w.id==='g-donn'))
  matching.set('unique-weapon-076',variants.find(w=>w.id==='g-curse'))
  matching.set('unique-weapon-040',variants.find(w=>w.name==='루소의 1922'))
  matching.set('unique-weapon-012',variants.find(w=>w.name==='콜드 워 556'))
  const rows=Array.from(points.values()).map(p=>{
   const w=matching.get(p.mid)
   return {id:p.id,region:p.region,name:w?.name||p.localName||p.en,keywords:[p.en,p.region,p.localName,w?.name,w?.g.en,w?.kind,...p.tags].join(' ')}
  }).sort((a,b)=>a.name.localeCompare(b.name,'ko'))
  const region=one('select',atlas)
  const term=one('input',atlas)
  region.innerHTML=option('모든 지역','')+Array.from(new Set(rows.map(r=>r.region))).sort().map(s=>option(s,s)).join('')
  term.value=saved.term||''
  region.value=saved.region||''
  function locations(){
   const found=rows.filter(r=>(!region.value||r.region===region.value)&&matches(r.keywords,term.value))
   one('[role=status]',atlas).textContent=found.length?found.length+'곳 · 이름을 누르면 지도가 열려요.':'찾는 지점이 없어요. 영문 모델명으로 다시 찾아보세요.'
   one('.wb-places',atlas).innerHTML=found.map(r=>'<button type="button" data-wb-map="'+esc(r.id)+'">'+esc(r.name)+'<span>'+esc(r.region)+'</span></button>').join('')
   Object.assign(prefs,{region:region.value,term:term.value})
  }
  atlas.oninput=()=>{locations();save()}
  locations()
  page.addEventListener('click',e=>{
   const b=e.target.closest('[data-wb-map]')
   if(b)api.openMap(b.dataset.wbMap)
  })
 }
 window.WeaponBook={id:'weapons',path:'/weapons',title,description,html,mount}
})()
