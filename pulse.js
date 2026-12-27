// Public tallies never carry a viewer ID. Each vote belongs to the current authenticated session.
window.Pulse=(()=>{
 'use strict'
 const choices={success:'성공했어요',fail:'안 돼요',moved:'위치가 달라요',patch:'패치됐어요'}
 const fmt=n=>Number(n).toLocaleString('ko-KR')
 const pending=new Set(),seen=new Map(),reads=new WeakMap()
 const ttl=30*60*1000
 const offline='제보를 불러오지 못했어요.'
 let poll=0,showTop=false,topPending=false,lastLoad=0

 // Keep only a fixed source category and campaign slot. Never send a referrer, path, search term or account.
 function disabled(){
  if(navigator.doNotTrack==='1'||window.doNotTrack==='1'||navigator.globalPrivacyControl)return true
  try{return localStorage.getItem('gta6kr:metrics-optout')==='1'}catch{return false}
 }
 function recordEntry(){
  if(disabled()||navigator.webdriver||!['gta6kr.com','www.gta6kr.com'].includes(location.hostname))return
  const query=new URLSearchParams(location.search)
  const source=(query.get('utm_source')||'').toLowerCase()
  const campaign=query.get('utm_campaign')
  const tag=query.get('ig')||(source==='instagram'&&campaign==='gta6kr_profile'?'profile':
   source==='instagram'&&campaign==='gta6kr_people'?query.get('utm_content'):'')
  const episode=/^ep(0[1-9]|[12]\d|3[0-2])$/.test(tag)?Number(tag.slice(2)):0
  const profile=tag==='profile'
  const clips=['01_comet88','02_shirley','03_luchador','04_yacht','05_bag']
  let channel_name='unknown',clip_number=0
  if(profile||episode){
   channel_name='instagram'
  }else if(['instagram','youtube'].includes(source)&&campaign==='gta6kr_first5'){
   channel_name=source
   clip_number=1+clips.indexOf(query.get('utm_content'))
  }else if(['instagram','youtube'].includes(source)){
   channel_name=source
  }else if(document.referrer){
   const host=new URL(document.referrer).hostname
   const is=d=>host===d||host.endsWith('.'+d)
   if(is('gta6kr.com'))return
   channel_name=is('google.com')||is('google.co.kr')?'google':is('naver.com')?'naver':is('instagram.com')?'instagram':is('youtube.com')||is('youtu.be')?'youtube':'other'
  }
  const stored='entry:'+channel_name+':'+(profile?'profile':episode?'ep'+episode:clip_number)
  setTimeout(()=>{
   if(document.hidden||disabled())return
   try{
    if(Date.now()-Number(sessionStorage.getItem(stored))<ttl)return
    sessionStorage.setItem(stored,String(Date.now()))
   }catch{}
   const {base,key}=Board.connection()
   fetch(base+'/rest/v1/rpc/note_entry',{
    method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
    headers:{'Content-Type':'application/json',apikey:key},body:JSON.stringify({channel_name,clip_number})
   }).catch(()=>{})
   if(profile||episode)window.SiteMetrics?.entry(channel_name,episode,profile)
  },1500)
 }
 try{recordEntry()}catch{}

 async function publicCall(payload){
  const {base,key}=Board.connection()
  const ctl=new AbortController(),cancel=setTimeout(()=>ctl.abort(),8500)
  try{
   const r=await fetch(base+'/rest/v1/rpc/guide_pulse',{
    method:'POST',credentials:'omit',referrerPolicy:'no-referrer',signal:ctl.signal,
    headers:{'Content-Type':'application/json',apikey:key},body:JSON.stringify({payload})
   })
   if(!r.ok)throw Error(offline)
   const data=await r.json()
   if(!data||data.error)throw Error(offline)
   return data
  }finally{clearTimeout(cancel)}
 }
 function panel(id){
  return '<section class="pl-report" data-pulse="'+e(id)+'" aria-label="회원 제보">'+
   '<div class="pl-status" role="status">최근 7일 제보를 확인하는 중…</div></section>'
 }
 function render(el,data,message=''){
  const total=data.success+data.fail
  const share=total>=5?'<strong>성공률 '+Math.round(100*data.success/total)+'%</strong>':''
  const date=new Date(data.lastSuccess)
  const latest=data.lastSuccess&&Number.isFinite(date.getTime())?'<time datetime="'+e(date.toISOString())+'">마지막 성공 제보 '+e(date.toLocaleString('ko-KR',{timeZone:'Asia/Seoul',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}))+' (한국 시간)</time>':''
  const selected=data.mine&&Object.hasOwn(choices,data.mine)?data.mine:''
  const tip=data.patch?'패치 제보가 있어요. 공식 수정 여부는 업데이트 소식에서 확인하세요.':'회원 제보는 공식 확인 결과와 다를 수 있어요.'
  el.innerHTML='<div class="pl-heading"><b>직접 해 보셨나요?</b>'+share+'</div>'+
    '<div class="pl-period">최근 7일 · '+(total>=5?'성공·실패 '+fmt(total)+'건 기준':'성공·실패 합계 5건부터 성공률 표시')+'</div>'+
    '<div class="pl-options" role="group" aria-label="결과 한 가지 선택">'+Object.entries(choices).map(([id,label])=>
    '<button type="button" data-pick="'+id+'" aria-pressed="'+(selected===id&&!data.expired)+'"><span>'+label+'</span><b>'+fmt(data[id])+'</b></button>').join('')+'</div>'+
    '<div class="pl-notes">'+latest+'<span>'+tip+'</span></div>'+
    (selected?'<div class="pl-mine"><span>'+(data.expired?'지난':'내')+' 제보 · '+choices[selected]+'</span><button type="button" data-pick="clear">제보 취소</button></div>':'')+
    '<div class="pl-status" role="status">'+e(message||(data.expired?'다시 확인한 결과를 눌러 갱신할 수 있어요.':selected?'다른 결과를 누르면 기존 제보가 바뀌어요.':Membership.id()?'한 항목당 한 번만 집계돼요.':'제보할 때만 로그인이 필요해요.'))+'</div>'
 }
 async function load(el){
  const request={at:Date.now()},id=el.dataset.pulse
  reads.set(el,request)
  await Board.members()
  if(!el.isConnected||reads.get(el)!==request)return
  const owner=Membership.id()
  try{
   const payload={action:'read',id}
   const data=await (owner?Account.rpc('guide_pulse',payload):publicCall(payload))
   if(!Object.keys(choices).every(k=>Number.isInteger(data[k])&&data[k]>=0))throw Error()
   if(el.isConnected&&reads.get(el)===request&&owner===Membership.id())render(el,data)
  }catch{
   if(el.isConnected&&reads.get(el)===request)
    el.innerHTML='<div class="pl-status" role="status">'+offline+' <button type="button" data-pick="retry">다시 시도</button></div>'
  }
 }
 async function vote(button,el){
  const id=el.dataset.pulse,choice=button.dataset.pick
  if(choice==='retry')return load(el)
  if(!Membership.id())return action('myAccount')
  if(button.getAttribute('aria-pressed')==='true')return
  if(pending.has(id))return
  const owner=Membership.id()
  pending.add(id)
  reads.delete(el)
  el.setAttribute('aria-busy','true')
  el.querySelectorAll('button').forEach(b=>b.disabled=true)
  try{
   const data=await Account.rpc('guide_pulse',{action:'vote',id,choice})
   lastLoad=0
   if(owner!==Membership.id())return
   if(!el.isConnected)return changed()
   render(el,data,choice==='clear'?'제보를 취소했어요.':'제보를 반영했어요. 다른 결과로 바꿀 수 있어요.')
   el.querySelector('[data-pick="'+(choice==='clear'?'success':choice)+'"]')?.focus({preventScroll:true})
  }catch(err){
   if(el.isConnected&&owner===Membership.id()){
    const msg=el.querySelector('.pl-status')
    if(msg)msg.textContent=err.message||'제보 결과를 확인할 수 없어요. 다시 시도해 주세요.'
   }
  }finally{
   pending.delete(id)
   el.removeAttribute('aria-busy')
   el.querySelectorAll('button').forEach(b=>b.disabled=false)
  }
 }
 // Count an opened guide after a short dwell, not on prefetch or UI re-renders.
 function count(el){
  const id=el.dataset.pulse
  if(disabled()||id.startsWith('glitch-')||document.hidden||navigator.webdriver||
     !['gta6kr.com','www.gta6kr.com','uni-park7491.github.io'].includes(location.hostname))return
  setTimeout(()=>{
   if(disabled()||!el.isConnected||document.hidden||(current?.id!==id&&page!==id)||el.closest('[hidden]'))return
   const key='gta6kr-view:'+id,now=Date.now()
   let previous=seen.get(id)||0
   try{previous=Math.max(previous,Number(sessionStorage.getItem(key))||0)}catch{}
   if(now-previous<ttl)return
   seen.set(id,now)
   try{sessionStorage.setItem(key,String(now))}catch{}
   // No account authorization or tab identifier is included.
   publicCall({action:'view',id}).catch(()=>{})
   window.SiteMetrics?.guide(id)
  },4000)
 }
 function mount(root){
  for(const el of root.querySelectorAll('[data-pulse]')){
   // A restored open <details> can also fire a toggle event on the same frame.
   if(Date.now()-(reads.get(el)?.at||0)<3000)continue
   el.onclick=ev=>{
    const b=ev.target.closest('button[data-pick]')
    if(b)vote(b,el)
   }
   load(el)
   count(el)
  }
 }
 function changed(){
  for(const el of document.querySelectorAll('[data-pulse]')){
   if(el.closest('details:not([open])'))continue
   el.innerHTML='<div class="pl-status" role="status">최근 7일 제보를 확인하는 중…</div>'
   load(el)
  }
 }
 function completion(){
  // Private checklist milestone. No completion details go to the public stats RPC.
  const n=state.done.size,goal=n<10?10:n<50?50:100
  const title=n>=100?'리오나이다 완주자':n>=50?'베테랑 탐험가':n>=10?'초보 탈출':'첫 완주 도전'
  return '<div class="pl-progress">'+I('Medal',28)+'<div><b>'+title+'</b><span>나만 보는 완료 기록 · '+fmt(n)+'건'+
    (n<100?' · 다음 배지까지 '+(goal-n)+'건':'')+'</span></div></div>'
 }
 const findGlitch=id=>window.GTA_UPDATES.glitches.find(g=>'glitch-'+g.id===id)
 function group(rows,glitch){
  if(!Array.isArray(rows))return ''
  const matched=rows.filter(r=>Number.isInteger(r.hits)&&r.hits>=(glitch?3:5)&&(glitch?findGlitch(r.id):index.has(r.id)||libraryPages.has(r.id)))
  if(!matched.length)return ''
  return '<section><h2>'+(glitch?'성공 제보가 많은 글리치':'지금 많이 보는 공략')+'</h2>'+
   '<p>'+(glitch?'최근 7일 · 회원 제보 3건 이상 · 재현 여부는 달라질 수 있어요.':'최근 24시간 · 시간 단위 집계 · 조회 5회 이상 · 1분마다 갱신')+'</p>'+
   matched.map(({id,hits},i)=>{
    const title=glitch?findGlitch(id).title:libraryPages.get(id)?.title||name(index.get(id))
    const op=glitch?'data-pulse-glitch="'+e(id)+'"':'data-act="'+(libraryPages.has(id)?'read:':'guideItem:')+e(id)+'"'
    return '<button type="button" '+op+'><i>0'+(i+1)+'</i><span>'+e(title)+'</span><small>'+(glitch?'성공 '+fmt(hits)+'명':'조회 '+fmt(hits)+'회')+'</small>'+I('ChevronRight',14)+'</button>'
   }).join('')+'</section>'
 }
 async function refresh(){
  const slot=document.querySelector('[data-pulse-home]')
  if(!slot||!showTop||topPending||document.hidden||Date.now()-lastLoad<55000)return
  topPending=true;lastLoad=Date.now()
  try{
   const data=await publicCall({action:'top'})
   const html=group(data.popular,false)+group(data.working,true)
   if(!slot.isConnected)return
   if(slot._plMarkup!==html){
    slot._plMarkup=html
    slot.innerHTML=html
    slot.onclick=ev=>{
     const glitch=findGlitch(ev.target.closest('[data-pulse-glitch]')?.dataset.pulseGlitch)
     if(!glitch)return
     Bulletins.openReport(glitch.id)
    }
   }
   slot.hidden=!html
  }catch{slot.hidden=true}
  finally{topPending=false}
 }
 function home(on){
  showTop=!!on
  if(!showTop){clearInterval(poll);poll=0;return}
  if(!poll)poll=setInterval(refresh,60000)
  refresh()
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)return
  if(showTop)refresh()
  else document.querySelectorAll('#detail [data-pulse]').forEach(count)
 })
 return {panel,mount,home,changed,completion}
})()
