'use strict'

// Use the same guide, map and mission IDs as the guidebook and saved progress.
window.NextUp = (() => {
 const goals = {
   all:['추천 전체','Compass'],money:['돈 벌기','Gem'],ride:['차량 찾기','CarFront'],weapon:['무기 얻기','Crosshair'],
   outfit:['의상 모으기','Shirt'],ability:['능력치 올리기','Zap'],explore:['숨은 장소','MapPinned'],limited:['시한 주의','Clock3']
 }
 const times = {10:'10분',30:'30분',60:'1시간',any:'상관없음'}
 const styles = {any:'상관없음',safe:'안전하게',profit:'고수익 우선'}
 const cash = new Set(['g-parrot','box-ocio','box-kenton','g-gil','g-kyle','watch-belpoint','collect-kitty','car-all-terrain-11'])
 // Exploration-focused alternatives to heists. No claim of zero risk or reliable respawns.
 const scavenging = new Set(['g-parrot','box-ocio','box-kenton','watch-belpoint','car-all-terrain-11'])
 const sideTrips = new Set(['g-scuba','g-curse','g-mill','g-maze','g-cave','g-lake','g-bunker','g-aviator','g-shark','outfit-paper','outfit-portal'])
 const esc = value => String(value??'').replace(/[<>&"']/g,s=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[s]))
 const valid = (obj,key,fallback) => Object.hasOwn(obj,key) ? key : fallback
 function preferences(saved){
   const goal=valid(goals,saved?.goal,'all')
   return {goal,time:valid(times,saved?.time,'any'),style:goal==='money'?valid(styles,saved?.style,'any'):'any',
           offset:Number.isSafeInteger(saved?.offset)&&saved.offset>=0?saved.offset:0}
 }
 function progressFromDevice(){
   try{return JSON.parse(localStorage.getItem('leonida-progress-1'))}
   catch{return typeof unlockProgressCache==='undefined'?null:unlockProgressCache}
 }
 function category(g,goal,limited){
   switch(goal){
    case 'money':return cash.has(g.id)||(/^box-\d+$/.test(g.id)&&/현금(?! 인출기)/.test(g.reward))
    case 'ride':return (g.cat==='이동수단'||g.ride||g.id==='box-emerus')
    case 'weapon':return (g.cat==='아이템'&&g.tags?.some(t=>/권총|라이플|단검|리볼버|나이프|근접|기관단총/.test(t)))||['g-bunker','g-rumba'].includes(g.id)
    case 'ability':return g.cat==='능력치'
    case 'outfit':return !!g.wear||g.cat==='의상'
    case 'explore':return g.cat==='수집·기타'||sideTrips.has(g.id)||scavenging.has(g.id)
    case 'limited':return limited
    default:return true
   }
 }
 function plan({D,index,state},saved,progress,day=null){
   const prefs=preferences(saved)
   const {goal,time,style}=prefs
   const hasProgress=Number.isInteger(progress?.chapter)&&progress.chapter>=1&&progress.chapter<=5
   const chapter=hasProgress?progress.chapter:1
   const recent=hasProgress&&index.get(progress.id)?.cat==='스토리'&&index.get(progress.id).chapter===chapter?progress.id:null
   const completed=id=>id===recent||state.done.has(id)
   const rules=new Map(D.rules.map(r=>[r.id,r]))
   const list=[]
   for(const g of D.guides){
     if(g.supersededBy||completed(g.id)||g.unknown||g.ride==='sighting'||g.id.startsWith('car-mural-')||g.id.startsWith('car-wyman-')||g.tags?.includes('얼티밋 에디션'))continue
     const r=rules.get(g.id), t=D.timing[g.id]||{}
     const until=[...new Set([...(t.before||[]),r?.before].filter(Boolean))]
     const during=t.during||[]
     const limited=!!(until.length||(r&&r.max<5)||g.tags?.some(s=>/놓치기|기간한정|기간 한정/.test(s)))
     if(!category(g,goal,limited))continue
     if(goal==='all'&&!r&&!limited&&!sideTrips.has(g.id)&&!cash.has(g.id)&&g.id!=='g-assassin')continue
     if(goal==='outfit'&&!g.action&&!limited)continue
     if(style==='safe'&&!scavenging.has(g.id))continue
     const parents=during.flatMap(id=>D.timing[id]?.need||[])
     if(g.id==='g-satan')parents.push('story-coffee-break')
     const need=[...new Set([...(t.need||[]),...(r?.need||[]),...parents])].filter(id=>!during.includes(id))
     const min=Math.max(g.chapter||0,r?.min||0,...[...need,...during].map(id=>index.get(id)?.chapter||0))
     const max=Math.min(r?.max||5,...until.filter(id=>!during.includes(id)).map(id=>index.get(id)?.chapter||5))
     if(chapter<min||chapter>max||until.some(completed)||during.some(completed))continue
     // Optional missions can remain open in later chapters. Don't assume that an
     // earlier main-story reward is available after moving on to the next chapter.
     if(during.some(id=>{const m=index.get(id);return m?.kind==='메인'&&m.chapter<chapter}))continue
     if(limited&&g.chapter&&g.chapter<chapter)continue
     const missing=need.filter(id=>!completed(id)&&index.has(id))
     const linked=recent&&need.includes(recent)
     if(g.id==='g-rum'&&completed('story-get-shirleys-rum'))continue
     if(g.id==='ride-maibatsu-penumbra'&&completed('story-steal-the-scooter'))continue
     const markers=(g.route?.length||0)+(g.hasMap?1:0)
     // Time is a planning preference only. Use route complexity, never
     // fabricated clear times. Amounts only come from reported money rewards.
     const money=style==='profit' ? Number(g.reward?.match(/([\d,]+)달러/)?.[1]?.replaceAll(',','')||0) : 0
     let score=(linked?120:0)+(limited?44:0)+(min===chapter?27:min?12:0)+(r?12:0)+(g.hasMap?6:0)+(g.action?5:0)
     if(!hasProgress&&g.id==='g-parrot')score+=85
     if(min===chapter&&g.id==='g-assassin')score+=36
     if(!g.chapter&&during.length&&!linked)score-=22
     if(goal==='ride')score+=(D.vehicles?.models[D.vehicles.index[g.id]]?.stock?.roadRating||0)/80
     if(time==='10')score+=markers===1?25:markers>2?-30:0
     if(time==='30')score+=markers&&markers<=3?14:0
     if(time==='60')score+=markers>2?26:0
     if(style==='profit'){
       if(!money)continue
       score=money
     }
     list.push({g,t,r,missing,linked,limited,until,during,score})
   }
   list.sort((a,b)=>Number(!!a.missing.length)-Number(!!b.missing.length)||b.score-a.score)
   if(day!==null){
     // Rotate in Korea time without changing the order in the full planner.
     const ready=list.filter(item=>!item.missing.length)
     return {chapter,pick:ready.length?ready[day%ready.length].g:null}
   }
   const count=({10:1,30:3,60:5,any:4})[time]
   const offset=prefs.offset<list.length?prefs.offset:0
   return {items:list.slice(offset,offset+count),total:list.length,count,offset,chapter,hasProgress,recent,prefs}
 }
 function mount(root,api){
   const {index,I,picFor,route,S,D}=api
   let prefs=preferences(S.nextPrefs)
   const view=plan(api,prefs,progressFromDevice())
   const options=(key,items)=>Object.entries(items).map(([value,opt])=>{
     const [label,icon]=Array.isArray(opt)?opt:[opt]
     return '<button type="button" data-pref="'+key+'" data-value="'+value+'" aria-pressed="'+(String(prefs[key])===value)+'">'+(icon?I(icon,17):'')+label+'</button>'
   }).join('')
   root.innerHTML='<div class="nextup">'+
    '<div class="nu-heading"><div><span class="nu-brow">내 진행 맞춤 추천</span><h1>지금 뭐 하지?</h1></div>'+
    '<button type="button" data-act="progress" class="nu-progress">'+I('Gamepad2',19)+'<span>'+
    (view.hasProgress?view.chapter+'챕터'+(view.recent?' · '+esc(index.get(view.recent).title):''):'내 진행 설정')+'</span>'+I('ChevronRight',16)+'</button></div>'+
    '<div class="nu-layout"><div class="nu-prefs">'+
     '<fieldset><legend>오늘의 목표</legend><div class="nu-goals">'+options('goal',goals)+'</div></fieldset>'+
     '<fieldset><legend>플레이 시간</legend><div class="nu-tabs">'+options('time',times)+'</div></fieldset>'+
     '<fieldset class="nu-style"><legend>돈 버는 방식</legend><div class="nu-tabs">'+options('style',styles)+'</div></fieldset>'+
     '<p class="nu-privacy">'+(view.hasProgress?'완료한 공략과 마감이 지난 임무는 추천에서 제외해요.':'내 진행을 저장하면 해당 챕터와 최근 완료 미션에 맞춰 추천해요. 지금은 1챕터 기준이에요.')+'</p></div>'+
     '<section class="nu-results" aria-label="추천 공략"><div class="nu-head"><h2></h2><button class="nu-cycle" type="button">'+I('RotateCcw',15)+'<span></span></button></div>'+
     '<p class="nu-summary" role="status"></p><div class="nu-items"></div><button type="button" class="nu-more"></button></section></div></div>'
   const panel=root.querySelector('.nextup')
   const find=s=>panel.querySelector(s)
   function card({g,t,r,missing,limited,linked,until,during}){
     const image=picFor(g)
     const small=D.sizes?.[image]?.[0]||image
     const points=route(g)
     const who=g.who&&g.who!=='공통'&&g.who!=='진행한 인물'?g.who:''
     const tag=missing.length?'선행 미션 확인':linked?'최근 미션 연계':limited?'시한 주의':g.cat
     const badge=tag===g.cat?'':g.cat
     const place=[g.region,g.place?.startsWith(g.region)?g.place.slice(g.region.length).replace(/^\s*·?\s*/,''):g.place].filter(Boolean).join(' · ')
     const missionLabel=ids=>ids.map(id=>index.get(id)?.title).filter(Boolean).map(m=>'「'+m+'」').join(' · ')
     const deadline=until.filter(id=>!during.includes(id))
     const timing=deadline.length?'시작 전까지 · '+missionLabel(deadline):during.length?'임무 중 · '+missionLabel(during):''
     const detail=r?.condition||t.hint||g.steps?.[0]||''
     const copy=deadline.length&&detail.includes(missionLabel(deadline))?'':timing
     const title=esc(g.title)
     const gain=esc(g.reward).replace(/[0-9][0-9,]*달러/g,'<span class="nu-amount">$&</span>')
     const goToMap=points.length&&api.openMap?'data-map-for="'+esc(g.id)+'"':'data-act="guideItem:'+esc(g.id)+'"'
     return '<article class="nu-entry" data-next-id="'+esc(g.id)+'"><button type="button" class="nu-open" data-act="guideItem:'+esc(g.id)+'">'+
      '<span class="nu-photo">'+I(goals[prefs.goal][1],26)+(small?'<img loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="" src="'+esc(small)+'">':'')+'</span>'+
      '<span class="nu-meta"><small><span>'+esc(tag)+'</span>'+esc([badge,who].filter(Boolean).join(' · '))+'</small><strong>'+title+'</strong>'+
      '<span class="nu-gain">'+gain+'</span></span>'+I('ChevronRight',18)+
      '<span class="nu-info">'+(copy?'<b>'+esc(copy)+'</b>':'')+esc(detail)+'</span>'+
      '</button>'+(place||points.length?'<button type="button" class="nu-loc" '+goToMap+'>'+I('MapPin',15)+'<span>'+esc(place||'공략 지도')+'</span>'+(points.length?'<b>지도 '+points.length+'곳 '+I('ArrowUpRight',13)+'</b>':'')+'</button>':'')+
      (missing.length?'<div class="nu-need"><span>먼저 완료했는지 확인하세요</span>'+missing.map(id=>'<button type="button" data-act="guideItem:'+esc(id)+'">'+esc(index.get(id).title)+I('ChevronRight',13)+'</button>').join('')+'</div>':'')+'</article>'
   }
   function show(result){
     const {items,count,offset,total,chapter}=result
     find('.nu-style').hidden=prefs.goal!=='money'
     for(const b of panel.querySelectorAll('[data-pref]'))b.setAttribute('aria-pressed',String(prefs[b.dataset.pref])===b.dataset.value?'true':'false')
     find('.nu-head h2').textContent=chapter+'챕터 · '+goals[prefs.goal][0]
     const next=offset+items.length<total
     const suffix=prefs.style==='safe'?' 보물과 숨은 현금 탐색 위주예요. 현장 위험은 달라질 수 있어요.':
       prefs.style==='profit'?' 금액이 적힌 사례를 선행 조건과 보상액 순으로 정렬해요. 금화는 한 닢 기준이에요.':''
     const range=(offset+1)+(items.length>1?'–'+(offset+items.length):'')+' / '+total+'개'
     const duration=prefs.time==='any'?'':' · '+times[prefs.time]+' 선택 시 최대 '+count+'개씩 보여요. 실제 소요 시간은 미확인이에요.'
     find('.nu-summary').textContent=total?range+duration+suffix:'조건에 맞는 추천이 없어요. 다른 목표를 선택하거나 내 진행을 확인하세요.'
     const label=next?'다음 추천':'처음부터'
     find('.nu-cycle').hidden=total<=count
     find('.nu-cycle span').textContent=label
     find('.nu-items').innerHTML=items.map(card).join('')
     find('.nu-more').hidden=total<=count
     find('.nu-more').innerHTML=label+I(next?'ArrowRight':'RotateCcw',15)
   }
   panel.addEventListener('error',event=>{if(event.target.tagName==='IMG')event.target.hidden=true},true)
   let result=view
   show(result)
   panel.addEventListener('click',event=>{
     const map=event.target.closest('[data-map-for]')
     if(map)return api.openMap(map.dataset.mapFor)
     const option=event.target.closest('[data-pref]')
     const cycle=event.target.closest('.nu-cycle,.nu-more')
     if(!option&&!cycle)return
     const key=option?.dataset.pref
     if(option&&prefs[key]===option.dataset.value)return
     if(option)prefs=preferences({...prefs,[key]:option.dataset.value,offset:0})
     else prefs={...prefs,offset:result.offset+result.items.length<result.total?result.offset+result.items.length:0}
     S.nextPrefs=prefs
     result=plan(api,prefs,progressFromDevice())
     show(result)
     if(cycle){
       find('.nu-cycle').focus({preventScroll:true})
       find('.nu-head').scrollIntoView({block:'start'})
     }
     api.checkpoint()
   })
 }
 const today=(api,now=Date.now())=>plan(api,{},progressFromDevice(),Math.floor((now+9*3600000)/86400000))
 return {mount,plan,today,progressFromDevice}
})()
