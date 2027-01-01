const Preview=(()=>{
'use strict'
const kinds={hair:['헤어','미용실','Scissors'],tattoo:['타투','타투숍','Sparkles'],outfit:['의상','의류점','Shirt']}
const box=document.getElementById('showroom')
const buttons=(key,value,html,cls='',label='',pressed)=>`<button type="button" class="${cls}" data-look="${key}" data-key="${e(value)}"${label?` aria-label="${e(label)}"`:''}${pressed!=null?` aria-pressed="${pressed}"`:''}>${html}</button>`
const media=(url,name,loading='lazy')=>url?`<img src="${e(url)}" alt="${e(name)}" draggable="false" loading="${loading}" decoding="async" referrerpolicy="no-referrer">`:'<span>사진 미확인</span>'
box.addEventListener('error',ev=>{
 const img=ev.target
 if(img.tagName!=='IMG')return
 const text=document.createElement('span')
 text.textContent='사진을 불러올 수 없어요'
 img.replaceWith(text)
},true)

function costs(p){
 const fee=p.canRegister===false?'등록 불가':Number.isFinite(p.registration)?dollars(p.registration):'미확인'
 const sale=p.canSell===false?'판매 불가':!Number.isFinite(p.sale)?'미확인':dollars(p.sale)+(Number.isFinite(p.saleMax)?'~'+dollars(p.saleMax):'')
 return [fee,sale]
}
function trackerValue(scan){
 return `<b data-tracker="${scan.grade}">${e(scan.value)}</b>`
}
function costLine(g){
 const p=window.VEHICLE_PRICES?.[g.id],scan=trackerOf(g)
 if(!p&&!scan)return ''
 const [fee,sale]=p?costs(p):[]
 const price=p?`<span>등록비 <b>${fee}</b></span><span>판매가 <b>${sale}</b></span>`:''
 return `<div class="cost-line">${price}${scan?`<span>추적기 ${trackerValue(scan)}</span>`:''}</div>`
}
function vehicle(g){
 const p=window.VEHICLE_PRICES?.[g.id]||g.pricing,scan=trackerOf(g)
 if(!p&&!scan)return ''
 const [fee,sale]=p?costs(p):[]
 const note=window.VehicleTrackers.priceNote(p,scan)
 return `<section class="car-prices" aria-label="차량 가격과 위치 추적기">
  ${p?`<div><div>등록비<strong>${fee}</strong></div><div>미등록 차량 판매가<strong>${sale}</strong></div></div>`:''}
  ${scan?`<p class="scan-label">위치 추적기 ${trackerValue(scan)}</p><p>${e(scan.detail)}</p>`:''}
  ${note?`<p>${e(note)}</p>`:''}
  ${Number.isFinite(p?.sale)?'<p>실제 판매가는 차량 상태와 판매처에 따라 달라질 수 있어요.</p>':''}
 </section>`
}
const entry=cat=>cat==='마스크'?'<div class="look-links">'+btn('preview:outfit:masks',I('ShoppingBag',16)+'매장 마스크 디자인·가격 보기'+I('ChevronRight',14),'','','style="--tint:#9dbbff"')+'</div>':`<div class="look-links">${(cat==='의상'?['outfit']:['hair','tattoo']).map(k=>btn('preview:'+k,I(kinds[k][2],17)+kinds[k][1]+' 미리보기'+I('ChevronRight',14),'','',`style="--tint:${k==='outfit'?'#9dbbff':k==='hair'?'#cca6ff':'#ff99b8'}"`)).join('')}</div>`
function related(g){
 if(g.npc)return ''
 if(g.wear&&g.tags.includes('마스크'))return entry('마스크')
 if(g.atlas){
  const k=window.STORE_TYPES?.[g.mid]
  return k?btn('preview:'+k+':'+g.mid,I('ShoppingBag',17)+'매장 상품 보기'+I('ChevronRight',15),'look-related'):''
 }
 return g.cat==='헤어·잡지'||g.wear||g.cat==='의상'?entry(g.wear?'의상':g.cat):''
}

// Keep the shop catalogue out of guide counts and first page downloads.
const downloads=new Map()
function loadFile(file,property){
 if(window[property])return Promise.resolve(window[property])
 if(!downloads.has(file)){
  const script=document.createElement('script')
  const promise=new Promise((resolve,reject)=>{
   script.src=`data/${file}.js?v=${file==='wardrobe'?28:file==='fits'?11:10}`
   script.onload=()=>window[property]?resolve(window[property]):reject(new Error(file))
   script.onerror=()=>reject(new Error(file))
   document.head.append(script)
  }).catch(error=>{script.remove();downloads.delete(file);throw error})
  downloads.set(file,promise)
 }
 return downloads.get(file)
}
const initial=kind=>({kind,store:'',who:'',part:'',q:'',limit:36,scroll:0,item:'',angle:0,variant:kind==='outfit'?0:-1,tryOn:false})
const maps=store=>store.mapIds||[store.mapId].filter(Boolean)
const panels=new Map()
function catalog(kind,set){
 if(panels.has(kind))return panels.get(kind)
 const shopNames={'wear-phil-s-ammu-nation':'필 아뮤네이션','wear-suburban':'서버번'}
 const shops=set.shops.filter(shop=>shop.type===kind).map(s=>shopNames[s.id]?{...s,name:shopNames[s.id],en:s.name}:s)
 const byId=new Map(shops.map(s=>[s.id,s]))
 const items=set.items.filter(i=>i.type===kind).map(i=>({...i,
  search:norm([i.name,i.en,i.part,i.color,i.who,
   // A story reward mentioned in the note isn't a shop color.
   i.en==='Cuffed Utility Cargos'?'롤업 유틸리티 카고':i.note,...(i.variants||[]).map(v=>v.name),
   ...i.shops.map(id=>{const s=byId.get(id);return s?[s.name,s.en,s.region,s.location].join(' '):''})].join(' '))
 }))
 const result={shops,byId,items}
 panels.set(kind,result)
 return result
}
function top(title,icon='ShoppingBag'){
 return `<div class="look-top">${btn('back',I('ArrowLeft',21),'','뒤로 가기')}<h2 id="look-title">${I(icon,19)}${e(title)}</h2>${buttons('exit','',I('X',20),'','미리보기 닫기')}</div>`
}
function stack(spec){
 checkpoint()
 dismiss()
 displayPopup(spec)
 commit(true)
}
function switchView(v){
 stack({raw:'preview:'+v.kind,view:v,levels:(overlay?.levels||1)+1})
}
function exit(){
 if(depth)history.go(-Math.min(depth,overlay?.levels||1))
 else back()
}
function close(){
 if(box.open)box.close()
 box.replaceChildren()
}
function show(){
 if(!box.open)box.showModal()
 box.scrollTop=0
}
function open(spec){
 if(spec.raw==='model'){renderModel(spec);return}
 const [,kind,pin]=spec.raw.split(':')
 if(!Object.hasOwn(kinds,kind))return
 const v=spec.view||=initial(kind)
 box.dataset.kind=kind
 box.innerHTML=top('매장 미리보기')+'<div class="look-status" role="status">상품을 불러오는 중…</div>'
 show()
 const outfit=kind==='outfit'
 if(kind!=='tattoo')loadFile('fits','FITTING_LINKS').then(()=>{
  if(overlay!==spec||!panels.has(kind))return
  if(v.item&&$('fit-button'))updateButton(v)
  else if(!v.item&&$('look-list'))drawGrid(v)
 }).catch(()=>{})
 loadFile(outfit?'wardrobe':'salons',outfit?'WARDROBE':'SALONS').then(set=>{
  if(spec!==overlay||!box.open)return
  const data=catalog(kind,set)
  if(pin&&!spec.visited){
   if(outfit&&pin==='masks')v.part='마스크'
   else v.store=data.shops.find(s=>maps(s).includes(pin))?.id||''
   spec.visited=true
  }
  if(v.item&&data.items.some(i=>i.id===v.item))renderItem(v)
  else {v.item='';renderShelf(v)}
 }).catch(error=>{
  if(spec!==overlay)return
  console.error(error)
  box.innerHTML=top('매장 미리보기')+'<div class="look-status" role="alert">목록을 불러오지 못했어요.'+buttons('retry','','다시 시도','chip')+'</div>'
 })
}
function results(v){
 const {items}=panels.get(v.kind)
 const terms=searchWords(v.q).map(w=>w.replace('콘트라스트','배색').replace('서브어반','서버번'))
 return items.filter(i=>(!v.tryOn||canTry(i,v))&&(!v.who||i.who===v.who||i.who==='공통')&&(!v.part||i.part===v.part||i.alsoPart===v.part)&&(!v.store||i.shops.includes(v.store))&&terms.every(w=>i.search.includes(w)))
}
function shopInfo(s){
 if(!s)return ''
 const pins=maps(s).map(mid=>point[mid]).filter(Boolean)
 const site=(m)=>buttons('location',m.mid,I('MapPin',15)+e(pins.length>1?m.en+' · '+m.region:'지도 보기'),'shop-loc')
 return `<div class="shop-info"><div><strong>${e(s.name)}</strong>${s.ultimate?'<em>얼티밋</em>':''}
  <small>${e([s.region,s.location].filter(Boolean).join(' · '))}</small></div>
  ${pins.length>1?`<details><summary>지점 ${pins.length}곳</summary>${pins.map(site).join('')}</details>`:pins.map(site).join('')}</div>`
}
function displayPrice(i,v,variant){
 if(!i.prices)return dollars(variant?variant.price:i.price)
 if(v.who)return dollars(i.prices[v.who])
 return Object.entries(i.prices).map(([who,price])=>who+' '+dollars(price)).join(' · ')
}
function itemCard(i,v){
 const label=i.angles?.length>1?I('Images',13)+i.angles.length+'컷':i.variants?.length>1?'옵션 '+i.variants.length:''
 const store=panels.get(v.kind).byId.get(i.shops[0])
 const hint=v.store?i.part:i.shops.length>1?i.part+' · '+i.shops.length+'곳':store?.name||'판매처 미확인'
 return buttons('item',i.id,`<div class="look-thumb">${media(i.type==='tattoo'?i.icon||i.image:i.image,'')}${label?`<small>${label}</small>`:''}</div>
  <div class="look-text"><small>${e(i.who)} · ${e(hint)}</small><strong>${e(i.name)}</strong><b>${e(displayPrice(i,v))}</b></div>`,'look-card')
}
function tabs(v){
 return `<div class="look-cats" role="group" aria-label="상품 분류">
  ${Object.entries(kinds).map(([k,[text,,icon]])=>buttons('kind',k,I(icon,18)+text,'','',v.kind===k)).join('')}</div>`
}
function renderShelf(v){
 const {shops,items}=panels.get(v.kind),label=kinds[v.kind][1]
 const counts=new Map()
 for(const i of items)for(const store of i.shops)counts.set(store,(counts.get(store)||0)+1)
 const stores=shops.map(s=>[s.id,`${s.name}${v.kind!=='outfit'&&s.region?' · '+s.region:''} (${counts.get(s.id)||0})`])
 const parts=[...new Set(items.map(i=>i.part).filter(Boolean))].map(p=>[p,p])
 box.innerHTML=top('매장 미리보기')+tabs(v)+`
  <div class="look-tools">
   <div class="look-who" role="group" aria-label="착용 인물">${['','루시아','제이슨'].map(w=>buttons('who',w,w||'전체','','',w===v.who)).join('')}</div>
   <div class="look-stores">${sel('look-shop',[['',label+' 전체 · '+shops.length+'곳'],...stores],v.store,label+' 선택')}</div>
   ${sel('look-part',[['',v.kind==='tattoo'?'모든 부위':'모든 종류'],...parts],v.part,'종류 선택')}
   <label class="look-query">${I('Search',17)}<input type="search" id="look-query" placeholder="이름, 매장, 지역 검색" aria-label="상품 검색" value="${e(v.q)}"></label>
  </div><div id="look-list" class="look-scroll"></div>`
 $('look-query').oninput=ev=>{v.q=ev.target.value;v.scroll=0;v.limit=36;drawGrid(v);scheduleCheckpoint()}
 $('look-list').onscroll=ev=>{if(overlay?.view===v){v.scroll=ev.target.scrollTop;scheduleCheckpoint()}}
 drawGrid(v)
}
// Lucia's magazine is documented separately from Jason's priced salon design.
function magazineHint(v){
 if(v.kind!=='hair'||v.tryOn||v.who==='제이슨'||(v.part&&v.part!=='디자인 헤어'))return ''
 const q=norm(v.q).replace(/^(루시아의?|lucia)/,''),g=index.get('style-l05')
 if(!g||q.length<2||![g.title,g.en].some(s=>norm(s).includes(q)))return ''
 return btn('guideItem:'+g.id,I('BookOpen',16)+e(g.who+' '+g.title)+' 잡지 위치'+I('ChevronRight',15),'look-related')
}
function drawGrid(v){
 const data=panels.get(v.kind),list=$('look-list'),items=results(v)
 const banner=v.store?shopInfo(data.byId.get(v.store)):''
 const guide=v.kind==='outfit'?'브랜드별 상품이에요. 지점마다 재고가 다를 수 있어요.':v.kind==='tattoo'?'도안을 누르면 적용 부위와 가격을 확인할 수 있어요.':'디자인을 고르면 각도별 사진과 취급 매장을 볼 수 있어요.'
 const reset=v.store||v.who||v.part||v.q||v.tryOn?buttons('clear','',I('RotateCcw',14)+'초기화','look-reset'):''
 const displayFit=v.kind!=='tattoo'&&window.FITTING_LINKS?buttons('filter-fit','',I(v.tryOn?'CircleCheck':'UserRound',15)+'착용 가능','fit-only','착용 가능한 상품만 보기',v.tryOn):''
 const cargos=v.kind==='outfit'&&Front.pantsQuery(v.q)
 const hint=cargos?btn('read:tactical',I('BookOpen',16)+'루시아·제이슨 전술바지 획득법'+I('ChevronRight',15),'look-related'):magazineHint(v)
 const summary=hint&&!items.length?'해금 공략':`${v.kind==='outfit'?'상품':'디자인'} <em>${f(items.length)}</em>`
 const top=`<div class="look-summary"><b>${summary}</b>${reset}${displayFit}</div>`
 const empty=hint?'':'<div class="look-status">일치하는 디자인이 없어요. 다른 매장이나 인물을 선택해 보세요.</div>'
 const content=items.length?`<div class="look-grid">${items.slice(0,v.limit).map(i=>itemCard(i,v)).join('')}</div>`:empty
 const tip=cargos?'루시아의 검은 커프드 카고는 스토리 보상이에요. 필 아뮤네이션의 니패드 블랙 카모는 제이슨용이에요.':hint?'햄릿의 단층집 거실에서 잡지를 스캔하면 루시아의 헤어스타일로 열려요.':guide
 list.innerHTML=banner+top+hint+`<p class="look-tip">${tip}</p>`+content+(items.length>v.limit?buttons('more','',`더 보기　${v.limit} / ${f(items.length)}`+I('ChevronDown',16),'more'):'')
 list.scrollTop=v.scroll
}
function getItem(v){return panels.get(v.kind).items.find(i=>i.id===v.item)}
function canTry(i,v){
 const who=i.who==='공통'?(v.who||'루시아'):i.who
 return window.FITTING_LINKS?.[i.id]?.[who]
}
function updateButton(v){
 const holder=$('fit-button')
 if(!holder||v.kind==='tattoo')return
 const match=canTry(getItem(v),v)
 holder.innerHTML=match?buttons('studio','',I('UserRound',18)+'착용 모습 보기 · 정면','model-button')+
  '<small>대표 색상으로 입혀 봐요. 피팅룸에서 다른 색을 고를 수 있어요.</small>':''
}
function options(i){
 if(i.type==='outfit')return i.variants||[]
 if(i.variants?.length)return i.variants
 return i.icon&&i.icon!==i.image?[{name:'메뉴 도안',image:i.icon,price:i.price}]:[]
}
function renderItem(v){
 const i=getItem(v),choices=results(v),pos=choices.findIndex(x=>x.id===v.item)
 const angles=i.angles?.length>1?i.angles:[]
 const stores=i.shops.map(id=>panels.get(v.kind).byId.get(id)).filter(Boolean).sort((a,b)=>Number(b.id===v.store)-Number(a.id===v.store))
 const variants=options(i)
 const main=i.type==='outfit'?[]:[[-1,'적용 모습']]
 const variantLabel=i.type==='tattoo'?'도안 보기':i.type==='hair'?'스타일 보기':'색상·무늬 '+variants.length+'종'
 box.innerHTML=top(kinds[v.kind][0]+' 미리보기',kinds[v.kind][2])+`<div class="look-scroll">
  <div class="look-detail">
   <div class="look-media">
    <div id="look-stage" class="${angles.length?'multi':''}"></div>
    ${angles.length?`<div class="look-angles">${buttons('angle',-1,I('ChevronLeft',21),'','이전 각도')}<b id="angle-label" aria-live="polite"></b>${buttons('angle',1,I('ChevronRight',21),'','다음 각도')}</div>
     <div id="angle-index">${angles.map((u,n)=>buttons('jump',n,media(u,''),'',i.angleLabels?.[n]||'사진 '+(n+1),n===v.angle)).join('')}</div><p class="look-tip">사진을 좌우로 밀거나 작은 사진을 선택하세요.</p>`:''}
   </div>
   <div class="look-details"><small>${e(i.who)} · ${e(i.part||kinds[v.kind][0])}</small>
    <h3>${e(i.name)}</h3>${i.en&&i.en!==i.name?`<div class="look-en">${e(i.en)}</div>`:''}
    <b id="look-price" aria-live="polite"></b>
    ${variants.length?`<label class="look-color">${variantLabel}${sel('look-choice',main.concat(variants.map((x,j)=>[j,x.name])),v.variant,variantLabel)}</label>
    <div id="swatches">${main.length?buttons('variant',-1,media(i.image,''),'','적용 모습',v.variant===-1):''}${variants.map((x,j)=>buttons('variant',j,media(x.image,''),'',x.name,j===v.variant)).join('')}</div>`:i.color?`<p>${e(i.color)}</p>`:''}
    ${i.note?`<p>${e(i.note)}</p>`:''}
    ${i.type==='tattoo'?'':'<div id="fit-button"></div>'}
    <h4>취급 매장 · ${stores.length}곳</h4>
    ${stores.map(shopInfo).join('')||'<p>취급 지점 미확인</p>'}
   </div>
  </div></div>
  <div class="look-bottom">${buttons('step',-1,I('ChevronLeft',19)+'이전')}<span>${pos+1} / ${f(choices.length)}</span>${buttons('step',1,'다음'+I('ChevronRight',19))}</div>`
 paint(v)
 updateButton(v)
 if(angles.length)enableSwipe($('look-stage'),v)
 if(choices.length<2)box.querySelector('.look-bottom').hidden=true
}
function paint(v){
 const i=getItem(v),variant=options(i)[v.variant],angle=i.angleLabels?.[v.angle]
 $('look-price').textContent=displayPrice(i,v,variant)
 $('look-stage').innerHTML=media(variant?.image||i.angles?.[v.angle]||i.image,[i.name,variant?.name||angle].filter(Boolean).join(' · '),'eager')
 $('look-stage').classList.toggle('diagram',variant&&i.type!=='outfit'||i.type==='tattoo'&&i.icon===i.image)
 if($('angle-label'))$('angle-label').textContent=variant?'적용 사진으로 전환':`${angle||'사진'}　${v.angle+1} / ${i.angles.length}`
 if($('look-choice'))$('look-choice').value=String(v.variant)
 for(const [wrap,value] of [['swatches',v.variant],['angle-index',variant?-1:v.angle]]){
  if(!$(wrap))continue
  for(const el of $(wrap).children)el.setAttribute('aria-pressed',Number(el.dataset.key)===value)
 }
}
function enableSwipe(stage,v){
 // Advance one still photo on release, leaving vertical scrolling and pinch zoom native.
 let start
 stage.onpointerdown=ev=>{
  if(!ev.isPrimary||ev.button!==0){start=null;return}
  start={x:ev.clientX,y:ev.clientY}
  stage.setPointerCapture(ev.pointerId)
 }
 stage.onpointerup=ev=>{
  if(!start||!ev.isPrimary)return
  const dx=start.x-ev.clientX,dy=start.y-ev.clientY
  start=null
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))chooseAngle(v,v.angle+Math.sign(dx))
 }
 stage.onlostpointercapture=()=>{start=null}
}
function chooseAngle(v,n){
 const total=getItem(v).angles?.length
 if(!total)return
 const next=((n%total)+total)%total
 if(next===v.angle&&v.variant===-1)return
 v.variant=-1
 v.angle=next
 paint(v)
 scheduleCheckpoint()
}
function choice(v,key){
 v.variant=+key
 paint(v)
 checkpoint()
}
function changeItem(v,n){
 const items=results(v)
 const pos=items.findIndex(x=>x.id===v.item)
 v.item=items[(pos+n+items.length)%items.length].id
 v.variant=v.kind==='outfit'?0:-1;v.angle=0
 renderItem(v)
 checkpoint()
}
function model(){
 const v=overlay.view,fit=canTry(getItem(v),v)
 if(fit)stack({raw:'model',fit,levels:(overlay.levels||1)+1})
}
function renderModel(spec){
 if(spec.car&&index.has(spec.car)){showSpecs(index.get(spec.car));return}
 const url='https://grzy.tools/wardrobe#'+encodeURI(spec.fit)
 box.dataset.kind='model'
 box.innerHTML=top('착용 미리보기','UserRound')+`<div class="model-tip"><p>피팅룸에서 색상과 조합을 바꿔 보세요. 게임에는 반영되지 않아요.</p></div>
  <iframe class="external-model" title="착용 미리보기" sandbox="allow-scripts allow-same-origin" referrerpolicy="no-referrer" src="${e(url)}"></iframe>`
 show()
}
function visit(id){
 if(!index.has(id))return
 checkpoint()
 dismiss()
 showItem(id);seek(0);updateLayout();commit(true)
}
box.addEventListener('change',ev=>{
 const {id,value}=ev.target,v=overlay?.view
 if(!v)return
 if(id==='look-choice')choice(v,value)
 if(id==='look-shop'||id==='look-part'){
  if(id==='look-shop'){v.store=value;v.part=''}
  else v.part=value
  v.scroll=0;v.limit=36
  renderShelf(v);checkpoint()
 }
})
box.addEventListener('keydown',ev=>{
 const v=overlay?.view
 if(!v?.item||ev.target.closest('select,input')||!['ArrowLeft','ArrowRight'].includes(ev.key))return
 ev.preventDefault()
 const step=ev.key==='ArrowLeft'?-1:1
 if(getItem(v).angles?.length>1)chooseAngle(v,v.angle+step)
 else changeItem(v,step)
})
box.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-look]')
 if(!b)return
 const {look,key}=b.dataset,v=overlay.view
 switch(look){
  case 'exit':exit();break
  case 'retry':open(overlay);break
  case 'kind':if(key!==v.kind)switchView({...initial(key),who:v.who});break
  case 'who':v.who=key;v.scroll=0;v.limit=36;renderShelf(v);checkpoint();break
  case 'clear':Object.assign(v,initial(v.kind));renderShelf(v);checkpoint();break
  case 'more':v.limit+=48;drawGrid(v);checkpoint();break
  case 'item':v.scroll=$('look-list').scrollTop;switchView({...v,item:key,variant:v.kind==='outfit'?0:-1,angle:0});break
  case 'step':changeItem(v,+key);break
  case 'angle':chooseAngle(v,v.angle+Number(key));break
  case 'jump':chooseAngle(v,+key);break
  case 'variant':choice(v,key);break
  case 'filter-fit':v.tryOn=!v.tryOn;v.scroll=0;v.limit=36;drawGrid(v);checkpoint();break
  case 'studio':model();break
  case 'location':visit('map-'+key);break
 }
})
return {entry,related,vehicle,costLine,open,close}

})()
