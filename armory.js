// Game catalog. Keep display names independent of the keys used by history and saved builds.
window.Armory=(()=>{
 'use strict'
 const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const norm=s=>String(s||'').toLowerCase().replace(/[^가-힣a-z0-9]/g,'')
 const slug=s=>s.toLowerCase().replace(/['’.]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
 const price=n=>Number.isFinite(n)?'$'+n.toLocaleString('en-US'):'가격 미확인'
 const button=(key,id,label,cls='')=>'<button class="'+cls+'" type="button" data-ar-'+key+'="'+esc(id)+'">'+label+'</button>'
 const link=(key,label)=>button('gun',key,esc(label),'ar-link')
 const choose=(key,title,entries,value)=>'<select aria-label="'+esc(title)+'" data-ar-select="'+esc(key)+'">'+entries.map(([v,label])=>'<option value="'+esc(v)+'"'+(v===value?' selected':'')+'>'+esc(label)+'</option>').join('')+'</select>'
 const photo=w=>'<span class="ar-photo"><span>준비중</span>'+(w.image?'<img loading="lazy" referrerpolicy="no-referrer" alt="'+esc(w.name)+'" src="'+esc(w.image)+'">':'')+'</span>'
 const metrics=['피해량','정확도','조작성','사거리','장탄수']
 const val=(n,i)=>Number.isFinite(n)?i===4?n+'발':n.toFixed(1):'—'
 const delta=(n,i)=>Number.isFinite(n)?(n>0?'+':'')+val(n,i):'—'
 const token=p=>p.slot+'/'+p.name
 const labels=a=>a.map(p=>esc(p.replace('/',' · '))).join(' / ')
 const sum=list=>list.reduce((n,p)=>n+(p.price??0),0)
 const same=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x))
 const filters=[['','전체 획득법'],['일반형','일반형'],['개조','부품 선택 가능'],['고유','고유 무기 전체'],['구매','매장 파생형'],['발견','현장 발견'],['빼앗기','갱단·적에게서 획득'],['회수','회수'],['선물','선물'],['기타','기타 조건'],['보상','에디션 보상']]
 const methods={'빼앗기':'적에게서 획득','구매':'매장 파생형','발견':'현장 발견','기타':'기타 조건','보상':'에디션 보상'}
 const guideAliases={'군인의 나이프':"Soldier's Combat Knife",'탈랄로코 나이프':'Tallaloko Knife'}
 const storeAliases={'Griffin Range':'Griffin Shooting Range','R. Willis Jr. Supplies':'Rusty Willis Jr. Hunting Supplies','Hamlet Traders Pawn Shop':'Hamlet Traders'}
 const keyStore=x=>norm(storeAliases[x]||x)
 const combos={
  'duke-1922':[
   ['실속','기계식 조준기/나이트 글로','탄창/15발'],
   ['외형','슬라이드/모던'],
   ['잠입 예시','프레임/택티컬','기계식 조준기/나이트 글로','라이트/컨버트 컴팩트','탄창/15발','탄창 삽입구/플레어','총구 & 소음기/애프터매스 소음기','광학 장비/플렉서 마이크로','슬라이드/모던','방아쇠/컴페티션']
  ],
  'duke-556':[['범용','탄창/40발 메탈'],['조작성','총열/7" 피스톨'],['사거리','총열/18" 롱']],
  'zhang-wu-type-9':[['실속','탄창/20발'],['근거리 예시','총열/3" 숏','볼트/택티컬','탄창/20발','광학 장비/브라이트아워 마이크로','개머리판/라이트','소음기/애프터매스 소음기']]
 }
 function build(guides){
  const shops=window.ArmoryShops.map(s=>({...s,guns:new Set(s.guns)}))
  const guns=window.ArmoryGuns
  const items=window.ArmoryArt.map(art=>{
   const base=guns.find(w=>w.en===art.en)
   const sold=shops.flatMap(s=>s.variants).find(v=>v.en===art.en)
   const guide=guides.find(g=>norm(g.name)===norm(art.name)||guideAliases[g.name]===art.en)
   return {...art,...base,...sold,image:art.image,artName:art.name,key:base?.id||slug(art.en),
    kind:base?.kind||art.kind,name:base?.name||art.name,stats:sold?.stats||base?.stats||art.stats,guide}
  })
  for(const g of guns)if(!items.some(w=>w.en===g.en))items.push({...g,key:g.id,method:'보상'})
  const byKey=new Map(items.map(w=>[w.key,w]))
  const byEn=new Map(items.map(w=>[w.en,w]))
  for(const w of items){
   const parent=byEn.get(w.base)
   if(parent)w.kind=parent.kind
   if(!w.stats?.some(Number.isFinite))w.stats=null
   w.type=methods[w.method]||w.method
   w.shops=shops.filter(s=>s.guns.has(w.en)||s.variants.some(v=>v.en===w.en)||w.stores?.some(x=>keyStore(x)===norm(s.en)))
   for(const s of w.shops)if(!w.variant)s.guns.add(w.en)
   w.search=[w.name,w.artName,w.en,w.kind,w.note,w.guide?.name,w.type,w.method==='빼앗기'?'갱단':'',w.kind==='산탄총'?'샷건':'',w.kind.includes('소총')?'라이플':'',w.variant?'고유 전설':'',...w.shops.map(s=>s.name+' '+s.en+' '+s.area)].join(' ')
   w.parts=w.parts||[]
  }
  const keywords=items.map(w=>[w.name,w.en].join(' ')).concat(shops.map(s=>s.name+' '+s.en)).join(' ')
  const kinds=[...new Set(items.map(w=>w.kind))]

  const picks=['Duke 1922','Duke 556','Zhang Wu Type 9','The Silver 1922']
  const order=w=>picks.includes(w.en)?picks.indexOf(w.en):w.variant?6:5
  items.sort((a,b)=>order(a)-order(b))
  const html='<section class="wb-panel ar"><h2>일반형과 고유 무기</h2><p>'+items.map(w=>esc(w.name)).join(' · ')+'</p></section>'+
   '<section class="wb-panel ar"><h2>총포상과 사격장</h2><p>'+shops.map(s=>esc(s.name)).join(' · ')+'</p></section>'+
   '<section class="wb-panel ar"><h2>회원 세팅</h2></section>'
  function card(w){
   return button('gun',w.key,photo(w)+'<span class="ar-body"><small>'+esc(w.kind)+' · '+esc(w.type)+'</small><strong>'+esc(w.name)+'</strong><span>'+esc(w.en)+'</span><b>'+(w.price!=null?price(w.price):w.shops.length?esc(w.shops[0].name):w.variant?'획득 조건 보기':'상세 보기')+'</b></span>','ar-card'+(w.variant?' unique':''))
  }
  const grid=arr=>'<div class="ar-grid">'+arr.map(card).join('')+'</div>'
  const shopBtn=s=>button('shop',s.id,esc(s.name)+' <small>'+esc(s.area)+'</small>','ar-pill')
  const bundleToggle=owned=>'<label class="ar-check"><input type="checkbox" data-ar-owned'+(owned?' checked':'')+'>일반형 보유 시 부품 가격 보기</label>'
  const bundlePrice=(b,owned)=>owned?(b.owned==null?'부품 가격 미확인':price(b.owned)):price(b.price)
  function bundle(s,b,owned,inShop){
   const w=byEn.get(b.name)
   return '<div class="ar-bundle"><div>'+(inShop?link(w.key,w.name):shopBtn(s))+'<b>'+bundlePrice(b,owned)+'</b></div>'+
    '<small>'+esc(inShop?b.name:s.en)+(owned?' · 본체 포함 '+price(b.price):b.owned!=null?' · 보유 시 '+price(b.owned):'')+'</small>'+
    (b.note?'<p>'+esc(b.note)+'</p>':'')+'</div>'
  }
  function mount({page,root,prefs:P,api,setTab,panels}){
   // Older history entries may contain an acquisition-only category here.
   if(P.kind&&!kinds.includes(P.kind))P.kind=''
   const [catalog,stores,member]=panels.slice(4)
   const $=(s,n=page)=>n.querySelector(s)
   const go=(tab,values)=>api.travel(()=>{
    Object.assign(P,values)
    setTab(tab)
    render(tab)
    const nav=$('.wb-tabs')
    root.scrollTop+=nav.getBoundingClientRect().top-root.getBoundingClientRect().top-10
   })
   const points=[...api.index.values()].filter(p=>p.atlas&&p.key==='weapon'&&p.hasMap)
   const fieldPins={'Golf Club':'weapon-spawn-143','Wrench':'weapon-spawn-147'}
   const maps=w=>points.filter(p=>p.mid===(w.mapId||fieldPins[w.en])||norm(p.en)===norm(w.en))
   const pin=(id,label)=>api.index.get(id)?.hasMap?button('map',id,esc(label)+' ↗','ar-pill'):''
   const lookup=q=>s=>(q||'').trim().split(/\s+/).every(t=>norm(s).includes(norm(t)))
   const search=(key,label)=>'<input type="search" data-ar-field="'+key+'" placeholder="'+label+'" aria-label="'+label+'" value="'+esc(P[key])+'">'
   function results(){
    const test=lookup(P.find)
    const list=items.filter(w=>(!P.kind||P.kind===w.kind)&&(!P.method||P.method===w.method||P.method==='일반형'&&!w.variant||P.method==='고유'&&w.variant||P.method==='개조'&&w.parts.length)&&test(w.search))
    const limit=P.limit||24
    $('[data-ar-count]',catalog).textContent=(P.kind||'전체')+' · '+list.length+'종'
    $('[data-ar-output]',catalog).innerHTML=list.length?grid(list.slice(0,limit))+(list.length>limit?button('more','',Math.min(24,list.length-limit)+'종 더 보기','ar-more'):''):'<p>조건에 맞는 무기가 없어요. 무기 이름이나 매장 이름으로 다시 검색해 보세요.</p>'
   }
   function list(){
    catalog.innerHTML='<div class="ar-filters">'+search('find','무기 이름, 매장, 지역 검색')+choose('kind','종류',[['','전체 종류'],...kinds.map(k=>[k,k])],P.kind)+choose('method','획득법',filters,P.method)+'</div>'+
     '<div class="ar-line"><strong role="status" data-ar-count></strong>'+button('reset','','필터 초기화','ar-link')+'</div><div data-ar-output></div>'
    results()
   }
   function shopList(){
    const test=lookup(P.shopQuery)
    const found=shops.filter(s=>test([s.area,s.name,s.en,s.stock,...[...s.guns,...s.variants.map(v=>v.en),...s.bundles.map(b=>b.name)].map(en=>en+' '+byEn.get(en)?.name)].join(' '))&&(!P.stock||s.stock===P.stock||P.stock==='번들'&&s.bundles.length))
    $('[data-ar-output]',stores).innerHTML='<p>'+found.length+'곳 · 확인된 판매 목록만 표시해요. 빠진 품목도 현장에서 판매할 수 있어요.</p><div class="ar-shops">'+found.map(s=>{
     const w=byEn.get(s.variants[0]?.en||s.bundles[0]?.name)
     return button('shop',s.id,(w?photo(w):'')+'<span><small>'+esc(s.area)+' · '+esc(s.stock)+'</small><strong>'+esc(s.name)+'</strong><small>'+esc(s.en)+'</small><b>일반형 '+s.guns.size+' · 파생형 '+s.variants.length+' · 번들 '+s.bundles.length+'</b></span>','ar-shop')
    }).join('')+'</div>'
   }
   function shopPanel(){
    const s=shops.find(x=>x.id===P.shop)
    if(!s){
     stores.innerHTML='<div class="ar-filters shops">'+search('shopQuery','매장, 지역, 무기 검색')+choose('stock','매장 종류',[['','전체 매장'],['번들','번들 판매'],...[...new Set(shops.map(s=>s.stock))].map(k=>[k,k])],P.stock)+'</div><div data-ar-output></div>'
     return shopList()
    }
    stores.innerHTML='<div class="ar-line">'+button('shops','','‹ 매장 목록','ar-link')+pin('map-'+s.id,'지도에서 보기')+'</div>'+
     '<h2>'+esc(s.name)+'</h2><p>'+esc(s.area)+' · '+esc(s.en)+'</p><p class="ar-tip">'+esc(s.note)+'</p>'+
     '<h3>매장 파생형</h3>'+(s.variants.length?grid(s.variants.map(v=>byEn.get(v.en))):'<p>이 지점에서 판매하는 파생형은 아직 확인되지 않았어요.</p>')+
     (s.bundles.length?'<h3>번들 '+s.bundles.length+'종</h3>'+bundleToggle(P.owned)+s.bundles.map(b=>bundle(s,b,P.owned,true)).join('')+'<p class="ar-muted">가격은 매장 메뉴 기준이에요. 구매 전 잠금 조건과 결제 금액을 확인하세요.</p>':'')+
     '<h3>일반형 '+s.guns.size+'종</h3><p>판매가 확인된 품목만 표시해요.</p>'+grid([...s.guns].map(en=>byEn.get(en)))
   }
   function editor(w){
    const slots=[...new Set(w.parts.map(p=>p.slot))]
    const filled=new Set(P.chosen)
    const examples=combos[w.key]||[]
    return '<h3>부품 선택 <small>'+w.parts.length+'개 옵션</small></h3>'+
     (w.kind==='발사기'?'<p class="ar-tip">게임 데이터의 옵션이에요. 실제 매장에서 장착할 수 있는지는 확인 중이에요.</p>': '<p class="ar-muted">무기점 카운터에서 PS5는 L2 + △, Xbox는 LT + Y를 눌러요. ‘무기 및 개조’에서 구매한 일반형을 고르고 ‘개조 → 부착물’을 여세요.</p>')+
     (examples.length?'<p class="ar-muted">추천 조합을 누르면 아래 부품이 자동으로 선택돼요.</p>':'')+
     '<div class="ar-pills">'+button('clear','','기본으로','ar-pill')+examples.map(([label,...tokens],i)=>button('preset',i,esc(label),'ar-pill')).join('')+'</div>'+
     '<div class="ar-slots">'+slots.map(slot=>{
      const list=w.parts.filter(p=>p.slot===slot)
      return '<label><span>'+esc(slot)+'</span>'+choose(slot,slot,[['','선택 안 함'],...list.map(p=>[token(p),p.name+' · '+price(p.price)])],list.map(token).find(key=>filled.has(key))||'')+'</label>'
     }).join('')+'</div><div data-ar-preview aria-live="polite"></div>'+
     '<p class="ar-muted">새로 선택한 부품의 정가만 더해요. 보유 부품과 할인, 호환 여부는 게임 메뉴에서 확인해 주세요.</p>'+
     '<section class="ar-social" data-ar-social aria-label="세팅 저장과 회원 통계"></section>'
   }
   function statTable(w,after,readout='선택 후'){
    if(!w.stats)return ''
    const base=w.stats
    return '<table class="wb-readings" aria-label="'+esc(w.name)+' 성능"><thead><tr><th>성능</th><th>'+(w.variant?'파생형':'기본')+'</th>'+
     (after?'<th>'+readout+'</th><th>변화</th>':'<th>10점 기준</th>')+'</tr></thead><tbody>'+
     metrics.map((m,i)=>{
      const n=base[i],v=after?.[i],diff=Number.isFinite(n)&&Number.isFinite(v)?Math.round((v-n)*10)/10:null
      return '<tr><th scope="row">'+m+'</th><td>'+val(n,i)+'</td>'+(after?'<td>'+val(v,i)+'</td><td class="'+(diff>0?'up':diff<0?'down':'')+'">'+delta(diff,i)+'</td>':'<td>'+(i===4?'':'<i style="--level:'+n*10+'%"></i>')+'</td>')+'</tr>'
     }).join('')+'</tbody></table>'
   }
   function preview(w){
    const list=w.parts.filter(p=>P.chosen?.includes(token(p)))
    const target=$('[data-ar-preview]',catalog)
    const notice=$('[data-ar-notice]',catalog)
    if(notice)notice.textContent=''
    const consent=$('[data-ar-publish]',catalog)
    if(consent)consent.checked=false
    if(!list.length){target.innerHTML='<p>현재 기본형이에요. 부품을 고르면 이곳에서 변화를 볼 수 있어요.</p>';return}
    const chosen=list.map(token)
    const cost=sum(list),unknown=list.filter(p=>p.price==null).length
    const measured=w.key==='duke-1922'&&same(chosen,combos[w.key][2].slice(1))?[5.5,5.5,6.9,4.3,15]:
     w.key==='zhang-wu-type-9'&&same(chosen,combos[w.key][1].slice(1))?[4.2,5.1,6.6,2.6,20]:null
    const single=list[0]
    const after=measured||(list.length===1?metrics.map((m,i)=>{
     if(i===4&&single.capacity)return single.capacity
     const d=single.delta?.[i],n=w.stats?.[i]
     return Number.isFinite(d)&&Number.isFinite(n)?Math.round((n+d)*10)/10:null
    }):null)
    const warning=w.key==='duke-1922'&&list.some(p=>p.slot==='라이트')&&!chosen.includes('프레임/택티컬')?'조명에는 택티컬 프레임이 필요해요.':
     w.key==='zhang-wu-type-9'&&chosen.includes('총열/3" 숏')&&list.some(p=>p.slot==='포어그립')?'3인치 숏 총열과 앞손잡이는 함께 쓸 수 없어요.':''
    target.innerHTML='<div class="ar-total"><span>'+list.length+'개 선택 · '+(unknown?'확인된 비용':'부품 합계')+'</span><strong>'+price(cost)+'</strong></div>'+
     (unknown?'<p>금액 미확인 '+unknown+'개는 합계에서 제외했어요.</p>':w.price!=null?'<p>본체까지 구매하면 '+price(w.price+cost)+'</p>':'')+
     (warning?'<p class="ar-warn">'+warning+'</p>':'')+
     (after?statTable(w,after)+'<p class="ar-muted">'+(measured?'같은 조합의 장착 후 기록이에요.':'‘—’는 변경 후 수치가 확인되지 않은 항목이에요.')+'</p>':'<p class="ar-muted">이 조합의 최종 수치는 미확인이에요. 아래 변화량은 각 부품을 따로 적용했을 때의 값이에요.</p>')+
     list.map(p=>{
      const effects=metrics.flatMap((m,i)=>i===4&&p.capacity?[m+' '+p.capacity+'발']:p.delta?.[i]!=null?[m+' '+delta(p.delta[i],i)]:[])
      return '<div class="ar-part"><b>'+esc(p.slot)+' · '+esc(p.name)+'</b><span>'+(effects.join(' / ')||'변화량 미확인')+'</span>'+(p.note?'<p>'+esc(p.note)+'</p>':'')+'</div>'
     }).join('')
   }
   function detail(w){
    const parent=byEn.get(w.base)
    const relatives=items.filter(x=>x.variant&&x.base===w.en)
    const bundles=shops.flatMap(s=>s.bundles.filter(b=>b.name===w.en).map(b=>bundle(s,b,P.owned,false)))
    const points=maps(w)
    catalog.innerHTML='<div class="ar-line">'+button('list','','‹ 무기 목록','ar-link')+(w.variant&&parent?link(parent.key,'일반형 보기'):'')+'</div>'+
     '<div class="ar-hero"><div>'+button('photo',w.key,photo(w)+'<span class="ar-zoom">확대 보기</span>','ar-view')+
     '<p class="ar-muted">게임 내 무기 이미지 · '+(w.variant?'파생형':w.method==='보상'?'에디션 보상':'기본 외형')+'</p></div><div>'+
     '<small>'+esc(w.kind)+' · '+esc(w.type)+'</small><h2>'+esc(w.name)+'</h2><p>'+esc(w.en)+'</p>'+
     (w.price!=null?'<strong class="ar-cost">'+price(w.price)+'</strong>':'')+
     (w.parts.length?button('jump','','부품 선택과 회원 세팅 ↓','ar-link'):'')+statTable(w)+'</div></div>'+
     (w.stats?'<p class="ar-muted">게임 메뉴와 게임 파일의 표시값 기준이에요. 버전, 장착 부품, 매장에 따라 달라질 수 있어요.</p>':'')+
     '<h3>'+(w.variant||w.method==='보상'?'획득 방법':'구매와 획득')+'</h3>'+
     (w.guide?'<p>'+esc(w.guide.hint)+'</p><a href="#'+w.guide.id+'" data-go="'+w.guide.id+'">단계별 획득 공략 ↗</a>':w.note?'<p>'+esc(w.note)+'</p>':'')+
     (w.variant?'<p class="ar-muted">고유 무기는 외형과 부품이 고정돼요.</p>':'')+
     (points.length&&w.method!=='구매'?'<div class="ar-pills">'+points.map((p,i)=>pin(p.id,'획득 위치'+(points.length>1?' '+(i+1):''))).join('')+'</div>':'')+
     (w.shops.length?'<div class="ar-pills">'+w.shops.map(shopBtn).join('')+'</div>':'')+
     (w.method==='구매'?w.shops.map(s=>'<p class="ar-tip">'+esc(s.note)+'</p>'+pin('map-'+s.id,'매장 지도')).join(''):'')+
     (!w.note&&!w.guide&&!w.shops.length?'<p>구체적인 획득 장소는 확인 중이에요.</p>':'')+
     (w.parts.length?'<div class="ar-editor">'+editor(w)+'</div>':'')+
     (bundles.length?'<h3>매장별 번들</h3>'+bundleToggle(P.owned)+bundles.join(''):'')+
     (parent&&w.variant?'<h3>같은 계열 일반형</h3>'+grid([parent]):'')+
     (relatives.length?'<h3>같은 계열 파생형 '+relatives.length+'종</h3>'+grid(relatives):'')+
     '<dialog class="ar-pop" aria-label="무기 이미지 확대"></dialog>'
    if(w.parts.length){preview(w);loadSocial(w)}
   }
   async function request(payload){
    await Board.members()
    const owner=Membership.id()
    if(owner)return Account.rpc('armory_builds',payload)
    if(payload.action!=='read')throw Error('로그인이 필요해요.')
    const {base,key}=Board.connection()
    const response=await fetch(base+'/rest/v1/rpc/armory_builds',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({payload}),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)})
    if(!response.ok)throw Error()
    const result=await response.json()
    if(result.error||Membership.id())throw Error()
    return result
   }
   function statText(set){
    return '<span>'+labels(set.parts)+'</span>'
   }
   function ranking(w,data){
    const selected=Object.entries(data.counts).sort((a,b)=>b[1]-a[1])
    return '<h3>인기 세팅 TOP 5</h3><p class="ar-muted">최근 30일 · 이 사이트에서 '+esc(w.name)+' 세팅을 공개한 회원 '+data.count+'명 · 1인 1세팅 · 선택 인원순, 동률은 추천순</p>'+
     (!data.count?'<p class="ar-tip">아직 공개된 세팅이 없어요.</p>':
     data.top.map((set,i)=>'<div class="ar-saved"><strong>'+(i+1)+'위 · '+set.n+'명 선택</strong>'+statText(set)+'<div class="ar-pills">'+
      button('apply',i,'불러오기','ar-pill')+button('like',i,(set.liked?'추천 취소':'추천')+' '+set.likes,'ar-pill')+button('keep',i,set.kept?'보관 취소':'보관','ar-pill')+'</div></div>').join('')+
      '<details><summary>부품별 선택률</summary><p>공개 세팅 '+data.count+'개 중 해당 부품을 선택한 비율이에요.</p>'+
      selected.map(([name,n])=>'<div class="ar-line"><span>'+labels([name])+'</span><b>'+Math.round(n*1000/data.count)/10+'% · '+n+'명</b></div>').join('')+'</details>')
   }
   let version=0,latest,library=[]
   async function loadSocial(w,action='read',extra={}){
    const box=$('[data-ar-social]',catalog)
    const v=++version
    box.setAttribute('aria-busy','true')
    if(action==='read')box.innerHTML='<p>회원 세팅을 불러오는 중이에요.</p>'
    try{
     const data=await request({action,model:w.key,...extra})
     if(v!==version||!box.isConnected)return
     const consent=action!=='read'&&action!=='save'&&action!=='remove'&&$('[data-ar-publish]',box)?.checked
     latest=data
     box.innerHTML='<h3>내 세팅</h3>'+(Membership.id()?
      '<p class="ar-muted">무기마다 하나씩 저장돼요. 다시 저장하면 기존 세팅을 바꿔요.</p>'+
      (data.mine?'<div class="ar-saved"><strong>'+(data.mine.published?(data.mine.expired?'공개 기간 종료':'공개 중'):'나만 보기')+'</strong>'+statText(data.mine)+'<div class="ar-pills">'+button('mine','','불러오기','ar-pill')+button('remove','','삭제','ar-link')+'</div></div>':'')+
      '<label class="ar-check"><input type="checkbox" data-ar-publish'+(consent?' checked':'')+'>이름 없이 30일간 세팅 공개 및 통계 참여</label>'+
      button('save','','선택한 세팅 저장','ar-primary'):
      button('login','','로그인하고 내 세팅 저장','ar-primary'))+
      '<p data-ar-notice role="status">'+(action==='save'?'저장했어요.':action==='remove'?'삭제했어요.':'')+'</p>'+ranking(w,data)
    }catch(e){
     if(v!==version||!box.isConnected)return
     if(action==='read')box.innerHTML='<p role="status">회원 세팅을 불러오지 못했어요. '+button('retry','','다시 시도','ar-link')+'</p>'
     else $('[data-ar-notice]',box).textContent=e.message||'저장하지 못했어요. 다시 시도해 주세요.'
    }finally{if(v===version)box.removeAttribute('aria-busy')}
   }
   async function memberPanel(){
    const v=++version
    member.innerHTML='<h2>회원 세팅</h2><p>일반형을 고르면 부품을 비교하고, 해당 무기의 인기 세팅과 부품별 선택률을 볼 수 있어요.</p>'+
     choose('pick','세팅을 볼 무기',[['','무기 선택'],...items.filter(w=>w.parts.length).map(w=>[w.key,w.name])])+
     '<div data-ar-personal></div><h3>목적별 개조 예시</h3><p>처음 살 때 참고할 만한 도감 추천이에요. 카드에서 부품과 비용을 확인해 보세요.</p>'+
     '<div class="ar-grid">'+picks.slice(0,3).map((en,i)=>'<div>'+card(byEn.get(en))+'<p>'+['실속 · 탄창과 야광 조준기<br>외형 · 모던 슬라이드<br>잠입 · 소음기 조합','범용 · 40발 메탈 탄창<br>조작성과 사거리 · 총열 비교','근거리 · 20발 탄창과 소음기'][i]+'</p></div>').join('')+'</div>'
    const box=$('[data-ar-personal]',member)
    try{
     await Board.members()
     if(v!==version||!box.isConnected)return
     if(!Membership.id()){box.innerHTML=button('login','','로그인하고 내 세팅 보기','ar-primary');return}
     const data=await request({action:'library'})
     if(v!==version||!box.isConnected)return
     library=[]
     box.innerHTML=[['내 세팅',data.saved],['보관한 세팅',data.kept]].map(([name,list])=>'<h3>'+name+' '+list.length+'</h3>'+
      (list.length?list.map(set=>{
       const w=byKey.get(set.model)
       if(!w)return ''
       const i=library.push(set)-1
       return '<div class="ar-saved"><strong>'+esc(w.name)+'</strong>'+statText(set)+button('restore',i,'불러오기','ar-link')+
       (name==='보관한 세팅'?button('drop',i,'보관 취소','ar-link'):'')+'</div>'
      }).join(''):'<p>아직 세팅이 없어요.</p>')).join('')
    }catch{if(v===version)box.innerHTML=button('reload','','회원 세팅 다시 불러오기','ar-link')}
   }
   function render(tab){
    if(tab!==4)catalog.replaceChildren()
    if(tab!==5)stores.replaceChildren()
    if(tab!==6){member.replaceChildren();library=[]}
    version++
    latest=null
    if(tab===4){
     const w=byKey.get(P.item)
     if(w)detail(w)
     else list()
    }else if(tab===5)shopPanel()
    else if(tab===6)memberPanel()
   }
   const openGun=(key,chosen=[])=>go(4,{item:key,chosen})
   const current=()=>byKey.get(P.item)
   const apply=tokens=>{
    P.chosen=tokens
    for(const el of catalog.querySelectorAll('.ar-slots select')){
     el.value=[...el.options].find(o=>tokens.includes(o.value))?.value||''
    }
    preview(current())
    $('.ar-editor',catalog).scrollIntoView({block:'start'})
    api.checkpoint()
   }
   page.addEventListener('input',e=>{
    const name=e.target.dataset.arField
    if(!name)return
    P[name]=e.target.value
    if(name==='find'){P.limit=24;results()}else shopList()
    api.checkpoint()
   })
   page.addEventListener('change',e=>{
    const t=e.target,key=t.dataset.arSelect
    if(t.hasAttribute('data-ar-owned')){
     P.owned=t.checked
     const before=t.getBoundingClientRect().top
     render(P.tab)
     const replacement=$('[data-ar-owned]',panels[P.tab])
     root.scrollTop+=replacement.getBoundingClientRect().top-before
     replacement.focus({preventScroll:true})
    }else if(!key)return
    else if(t.closest('.ar-slots')){
     P.chosen=Array.from(catalog.querySelectorAll('.ar-slots select'),s=>s.value).filter(Boolean)
     preview(current())
    }else if(key==='pick'){
     if(t.value)openGun(t.value)
     return
    }else{
     P[key]=t.value
     if(key==='stock')shopList()
     else{P.limit=24;results()}
    }
    api.checkpoint()
   })
   page.addEventListener('error',e=>{
    const img=e.target
    if(img.matches?.('.ar-photo img'))img.hidden=true
   },true)
   page.addEventListener('click',async e=>{
    const b=e.target.closest('button')
    if(!b||b.closest('[aria-busy=true]'))return
    const d=b.dataset,w=current()
    if(d.arGun)return openGun(d.arGun)
    if(d.arShop)return go(5,{shop:d.arShop})
    if(d.arMap)return api.openMap(d.arMap)
    if('arShops' in d)return go(5,{shop:null})
    if('arList' in d)return go(4,{item:null,chosen:[]})
    if('arReset' in d){Object.assign(P,{kind:'',method:'',find:'',limit:24});list();return api.checkpoint()}
    if('arMore' in d){P.limit=(P.limit||24)+24;results();return api.checkpoint()}
    if('arPhoto' in d){
     const dialog=$('.ar-pop',catalog)
     dialog.innerHTML=button('close','','닫기','ar-pill')+photo(w)+'<strong>'+esc(w.name)+'</strong>'
     dialog.onclick=()=>dialog.close()
     return dialog.showModal()
    }
    if('arLogin' in d)return api.action('myAccount')
    if('arReload' in d)return memberPanel()
    if('arRestore' in d){
     const saved=library[d.arRestore]
     return openGun(saved.model,saved.parts)
    }
    if('arDrop' in d){
     const saved=library[d.arDrop]
     b.disabled=true
     try{await request({model:saved.model,action:'keep',parts:saved.parts,active:false});if(b.isConnected&&P.tab===6)memberPanel()}
     catch{b.disabled=false;b.textContent='취소 다시 시도'}
     return
    }
    if(!w)return
    if('arJump' in d)return $('.ar-editor',catalog).scrollIntoView()
    if('arClear' in d)return apply([])
    if('arPreset' in d)return apply(combos[w.key][d.arPreset].slice(1))
    if('arRetry' in d)return loadSocial(w)
    if(!latest)return
    if('arMine' in d)return apply(latest.mine.parts)
    if('arApply' in d)return apply(latest.top[d.arApply].parts)
    if('arRemove' in d){
     if(confirm(w.name+'에 저장한 내 세팅을 삭제할까요?'))loadSocial(w,'remove')
     return
    }
    if('arSave' in d){
     if(!P.chosen?.length){$('[data-ar-notice]',catalog).textContent='먼저 부품을 골라 주세요.';return}
     if($('.ar-warn',catalog)){$('[data-ar-notice]',catalog).textContent='호환 조건을 먼저 확인해 주세요.';return}
     return loadSocial(w,'save',{parts:P.chosen,published:$('[data-ar-publish]',catalog).checked})
    }
    if('arKeep' in d||'arLike' in d){
     if(!Membership.id())return api.action('myAccount')
     const like='arLike' in d,set=latest.top[like?d.arLike:d.arKeep]
     return loadSocial(w,like?'like':'keep',{parts:set.parts,active:!(like?set.liked:set.kept)})
    }
   })
   page.addEventListener('accountchange',()=>{
    latest=null
    library=[]
    $('[data-ar-personal]',member)?.replaceChildren()
    $('[data-ar-social]',catalog)?.replaceChildren()
    render(P.tab)
   })
   if(!Object.hasOwn(P,'item')&&P.tab===4){
    const gun=new URLSearchParams(location.search).get('weapon')
    if(byKey.has(gun))P.item=gun
   }
   render(P.tab)
   return {activate(tab){
    if(tab===4){P.item=null;P.chosen=[]}
    if(tab===5)P.shop=null
    render(tab)
   }}
  }
  return {items,html,keywords,link,mount,lookup:key=>byKey.get(key),
   preview:w=>button('gun',w.key,photo(w)+'<span>'+esc(w.name)+'</span>','ar-view')}
 }
 return {build}
})()
