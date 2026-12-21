const GarageBook=(()=>{
'use strict'
const batch=24
const sorts=[['','기본순'],['speed','최고 속도순'],['strength','내구성순'],['registration','등록비 낮은 순'],['sale','판매가 높은 순'],['name','이름순']]
const scopes=[['','전체'],['linked','공략·위치'],['profile','목격 정보']]
let catalog,types

// Multiple guide IDs and map points can identify the same model. Only follow explicit links.
function build(){
 const {models,index:ids}=D.vehicles
 const groups=models.map(()=>[])
 for(const [id,num] of Object.entries(ids)){
  const guide=index.get(id)
  if(guide)groups[num].push(guide)
 }
 const ranks=window.RANK_DATA?.vehicles||[]
 const ranked=new Map(ranks.filter(v=>v.guide).map(v=>[ids[v.guide],v]))
 catalog=models.map((v,i)=>{
  const group=groups[i]
  const guide=group.find(g=>!g.atlas&&g.cat==='이동수단')||group.find(g=>!g.atlas)||group.find(g=>picFor(g))||group[0]
  return entry(v,guide,ranked.get(i))
 })
 for(const v of ranks)if(!v.guide)catalog.push(entry(v,null,v))
 types=[['','모든 차종'],...Array.from(new Set(catalog.map(row=>row.v.type)),type=>[type,type])]
}

function entry(v,guide,rank){
 const pricing=guide?window.VEHICLE_PRICES?.[guide.id]:rank?.profile
 const photo=guide&&(rewardPhotos(guide).find(p=>!p.external)?.url||picFor(guide))
 return {
  v,guide,pricing:pricing||{},stock:guide?v.stock:rank,scope:guide&&guide.ride!=='sighting'?'linked':'profile',
  action:guide?'specs:'+guide.id:'rankSpec:'+rank.slug,
  image:rank?.image||(photo&&smallPhoto(photo,true)),
  search:norm([v.make,v.model,v.en,v.type,v.year&&v.year+'년',guide?.title,vehicleAliases(guide),companySearch(v),rank?.category==='car'?'자동차':''].join(' '))
 }
}

function results(){
 const words=S.q.trim().split(/\s+/).map(norm)
 const rows=catalog.filter(row=>(!S.gbType||row.v.type===S.gbType)&&words.every(word=>row.search.includes(word)))
 const filtered=S.gbScope?rows.filter(row=>row.scope===S.gbScope):rows
 const key=S.gbSort
 if(key==='name')filtered.sort((a,b)=>a.v.model.localeCompare(b.v.model,'ko',{numeric:true}))
 else if(key){
  const value=row=>key==='sale'||key==='registration'?row.pricing[key]:row.stock?.[key]
  filtered.sort((a,b)=>{
   const x=value(a),y=value(b)
   if(!Number.isFinite(x)||!Number.isFinite(y))return Number.isFinite(y)-Number.isFinite(x)
   return key==='registration'?x-y:y-x
  })
 }
 for(const button of $('vehiclesBook').querySelectorAll('[data-gb-scope]')){
  const scope=button.dataset.gbScope
  button.setAttribute('aria-pressed',scope===(S.gbScope||''))
  button.querySelector('b').textContent=f(scope?rows.filter(r=>r.scope===scope).length:rows.length)
 }
 $('garageCount').textContent=f(filtered.length)
 $('garageReset').hidden=!(S.q||S.gbType||S.gbScope||S.gbSort)
 return filtered
}

function metric(label,value){
 const known=Number.isFinite(value)
 return `<div><span>${label}</span><b>${known?value.toFixed(1):'미확인'}</b>
  <i aria-hidden="true" style="--score:${known?Math.min(100,Math.max(0,value*10)):0}%"></i></div>`
}
function card({v,guide,pricing:p,stock,image,action}){
 const fee=p.canRegister===false?'등록 불가':Number.isFinite(p.registration)?dollars(p.registration):'미확인'
 const sale=p.canSell===false?'판매 불가':!Number.isFinite(p.sale)?'미확인':dollars(p.sale)+(Number.isFinite(p.saleMax)?'~'+dollars(p.saleMax):'')
 const meta=[v.make,v.year&&v.year+'년'].filter(Boolean).join(' · ')
 const photo=image?`<img alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${e(image)}" onerror="this.hidden=true">`:''
 const details=btn(action,I('Gauge',16)+'차량 정보','gb-info',v.model+' 차량 정보','aria-haspopup="dialog"')
 const guideLink=guide?btn('guideItem:'+guide.id,I('MapPin',15)+(guide.atlas?'발견 위치':guide.ride==='sighting'?'차량 식별':'획득 공략'),'gb-guide'):'<span class="gb-missing">위치 미확인</span>'
 return `<article class="gb-card">
   <div class="gb-model">
    <div class="gb-photo" aria-hidden="true">${I('CarFront',28)}${photo}</div>
    <div class="gb-caption">
     <div><strong>${e(v.type)}</strong> ${e(meta)}</div>
     <h3>${e(companyByModel.get(v)?.model||v.model)}</h3>
     <span lang="en">${e(v.en)}</span>
    </div>
   </div>
   <div class="gb-stats" aria-label="기본 성능 10점 만점">${metric('최고 속도',stock?.speed)}${metric('내구성',stock?.strength)}</div>
   <div class="gb-cost"><div>등록비 <b>${fee}</b></div><div>판매가 <b>${sale}</b></div></div>
   <div class="gb-actions">${details}${guideLink}</div>
  </article>`
}

function draw(append=false){
 const rows=results()
 const list=$('garageResults'),more=$('garageMore')
 const start=append?list.childElementCount:0
 const end=Math.min(rows.length,S.gbLimit||batch)
 if(!append)list.replaceChildren()
 list.insertAdjacentHTML('beforeend',rows.slice(start,end).map(card).join(''))
 $('garageEmpty').hidden=!!rows.length
 more.hidden=end>=rows.length
 more.innerHTML='더 보기 · '+f(end)+' / '+f(rows.length)+I('ChevronDown',15)
 if(append)list.children[start]?.querySelector('.gb-info')?.focus({preventScroll:true})
}

function change(fields){
 Object.assign(S,fields,{gbLimit:batch,boardTop:0})
 $('vehiclesBook').scrollTop=0
 draw()
 checkpoint()
}

function render(){
 if(!catalog)build()
 const root=$('vehiclesBook')
 root.hidden=false
 root.innerHTML=`<div class="gb-shell">
  <div class="gb-head">
   <h1>차량 도감</h1>
   <div>${btn('navRanks',I('Trophy',16)+'차량 순위')}${btn('navVehicles',I('MapPin',16)+'획득 공략')}</div>
  </div>
  <div class="gb-filters">
   <label>${I('Search',19)}<input type="search" id="garageQuery" value="${e(S.q)}" placeholder="차량명, 제조사, 연식 검색" aria-label="차량 검색" autocomplete="off" enterkeyhint="search"></label>
   ${sel('garageType',types,S.gbType||'','차종')}
   ${sel('garageSort',sorts,S.gbSort||'','정렬')}
  </div>
  <div class="gb-toolbar">
   <div class="gb-scopes" role="group" aria-label="공략 연결 여부">
    ${scopes.map(([key,label])=>`<button data-gb-scope="${key}">${label} <b></b></button>`).join('')}
   </div>
   <button id="garageReset" hidden>초기화</button>
  </div>
  <div class="gb-summary">
   <span role="status">검색 결과 <b id="garageCount"></b>종</span>
   <span>기본 성능 10점 만점 · 판매가는 미등록 차량 기준</span>
  </div>
  <div id="garageResults"></div>
  <div id="garageEmpty" hidden>${I('Search',25)}<p>일치하는 차량이 없어요.</p><button>검색·필터 초기화</button></div>
  <button id="garageMore" hidden></button>
 </div>`
 $('garageQuery').oninput=ev=>change({q:ev.target.value})
 $('garageType').onchange=ev=>change({gbType:ev.target.value})
 $('garageSort').onchange=ev=>change({gbSort:ev.target.value})
 for(const button of root.querySelectorAll('[data-gb-scope]'))button.onclick=()=>change({gbScope:button.dataset.gbScope})
 $('garageReset').onclick=$('garageEmpty').querySelector('button').onclick=()=>{
  $('garageQuery').value=$('garageType').value=$('garageSort').value=''
  change({q:'',gbType:'',gbSort:'',gbScope:''})
 }
 $('garageMore').onclick=()=>{
  S.gbLimit=(S.gbLimit||batch)+batch
  draw(true)
  checkpoint()
 }
 draw()
 root.scrollTop=S.boardTop||0
}
function leave(){
 const root=$('vehiclesBook')
 root.hidden=true
 root.replaceChildren()
}
return {render,leave}
})()
