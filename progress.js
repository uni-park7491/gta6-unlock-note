let unlockProgressCache
function showProgress(){
 const storageKey='leonida-progress-1'
 const missions=new Map(story.map(m=>[m.id,m]))
 const canScan=D.public===true && /^https?:$/.test(location.protocol) && typeof readShot==='function' && typeof matchProgress==='function'
 if(unlockProgressCache===undefined){
  try{unlockProgressCache=JSON.parse(localStorage.getItem(storageKey))}catch{unlockProgressCache=null}
 }
 const saved=unlockProgressCache
 let chapter=[1,2,3,4,5].includes(saved?.chapter)?saved.chapter:1
 const pct=Number.isFinite(saved?.pct)&&saved.pct>=0&&saved.pct<=100?saved.pct:''
 dialog(`<section id="up-panel">
  <h2>내 진행</h2>
  ${canScan?`<button type="button" id="up-read">${I('Scan',18)} 저장 화면에서 읽기</button>
   <input id="up-file" type="file" accept="image/png,image/jpeg,image/webp" hidden>
   <p>저장 슬롯 한 줄이 보이는 사진을 선택하세요. 이 기기에서만 읽고 사진과 원문은 저장하지 않아요.</p>
   <div id="up-candidates"></div>`:''}
  <div id="up-scan-note" role="status"></div>
  <form id="up-form" autocomplete="off">
   <fieldset><legend>현재 챕터</legend>
    <div class="up-chapters">${[1,2,3,4,5].map(i=>`<button type="button" data-upchapter="${i}">${i}챕터</button>`).join('')}</div>
   </fieldset>
   <div class="up-fields">
    <label>최근 완료 미션<select id="up-mission"></select></label>
    <label>진행률 (%)<input id="up-rate" type="text" inputmode="decimal" value="${pct}" placeholder="예) 12.5"></label>
   </div>
   <div class="up-actions"><button type="submit">${I('Check',18)} 내 진행 저장</button><button type="button" id="up-reset">초기화</button></div>
   <div id="up-feedback" role="status"></div>
  </form>
  <button type="button" data-act="read:next" class="fk-up-next">지금 뭐 하지? ${I("ArrowRight",16)}</button>
  <div id="up-list"></div>
 </section>`)
 const root=$('up-panel'), mission=$('up-mission'), rate=$('up-rate'), feedback=$('up-feedback'), scanNote=$('up-scan-note')
 const chips=[...root.querySelectorAll('[data-upchapter]')]
 function recommend(){
  const complete=id=>id===mission.value||state.done.has(id)
  const rows=[]
  for(const r of D.rules||[]){
   const item=index.get(r.id)
   if(!item||state.done.has(r.id)||chapter<r.min||chapter>r.max||r.before&&complete(r.before))continue
   const urgent=!!r.before||r.max<5
   const missing=(r.need||[]).filter(id=>!complete(id)).map(id=>missions.get(id)?.title).filter(Boolean)
   const score=(urgent?100:0)+(r.need?.includes(mission.value)?40:0)+(chapter===r.min?12:0)-(missing.length?8:0)
   const tags=[urgent?'시한 주의':'',missing.length?'선행 확인':''].filter(Boolean)
   const badge=tags.join(' · ')||(r.need?.includes(mission.value)?'최근 미션 연계':'조건 확인')
   const html=btn('open:'+r.id,`<span><small>${badge}</small><strong>${e(item.title)}</strong>
    <span>${e(r.condition)}</span>${missing.length?`<em>완료 여부 확인 · ${e(missing.join(', '))}</em>`:''}</span>${I('ChevronRight',17)}`,'up-rule'+(urgent?' up-urgent':''))
   rows.push({score,html})
  }
  rows.sort((a,b)=>b.score-a.score)
  const cards=rows.map(r=>r.html)
  $('up-list').innerHTML=`<h3>${chapter}챕터 추천 <small>${cards.length}</small></h3>`+
    (cards.length?cards.slice(0,4).join('')+(cards.length>4?`<details><summary>추천 ${cards.length-4}개 더 보기</summary>${cards.slice(4).join('')}</details>`:''):'<p>이 챕터에 남은 추천이 없어요.</p>')
 }
 function choose(ch,id=''){
  chapter=ch
  for(const c of chips)c.setAttribute('aria-pressed',String(+c.dataset.upchapter===ch))
  const options=story.filter(m=>m.chapter===ch)
  mission.innerHTML='<option value="">선택 안 함</option>'+options.map(m=>`<option value="${e(m.id)}">${m.num?m.num+'. ':''}${e(m.title)}</option>`).join('')
  mission.value=missions.get(id)?.chapter===ch?id:''
  feedback.textContent=''
  recommend()
 }
 for(const c of chips)c.onclick=()=>{if(+c.dataset.upchapter!==chapter)choose(+c.dataset.upchapter)}
 mission.onchange=()=>{feedback.textContent='';recommend()}
 rate.oninput=()=>{feedback.textContent=''}
 choose(chapter,saved?.id)
 function persist(next){
  unlockProgressCache=next
  try{
   if(next)localStorage.setItem(storageKey,JSON.stringify(next))
   else localStorage.removeItem(storageKey)
   feedback.textContent=next?'이 브라우저에 진행을 저장했어요.':'내 진행만 초기화했어요.'
  }catch{feedback.textContent='저장 공간을 사용할 수 없어 이 창에서만 적용돼요.'}
  window.dispatchEvent(new Event('gta-progress-change'))
 }
 $('up-form').onsubmit=ev=>{
  ev.preventDefault()
  const v=rate.value.trim().replace(',','.')
  if(v&&(!/^\d{1,3}(\.\d{1,2})?$/.test(v)||+v>100)){
   feedback.textContent='진행률을 0~100 사이로 입력하세요. 소수 둘째 자리까지 가능해요.'
   rate.focus();return
  }
  persist({chapter,id:mission.value,pct:v?+v:null})
  scanNote.textContent=''
  if(canScan)$('up-candidates').replaceChildren()
 }
 $('up-reset').onclick=()=>{
  choose(1);rate.value='';scanNote.textContent=''
  if(canScan)$('up-candidates').replaceChildren()
  persist(null)
 }
 if(!canScan)return
 const file=$('up-file'), scan=$('up-read'), candidates=$('up-candidates')
 const alive=()=>root.isConnected&&$('modal').open
 scan.onclick=()=>file.click()
 file.onchange=async()=>{
  const picture=file.files[0]
  file.value=''
  if(!picture)return
  const fields=[...root.querySelectorAll('form button,input,select'),scan]
  fields.forEach(el=>el.disabled=true)
  feedback.textContent='';candidates.replaceChildren()
  scanNote.textContent='사진을 읽고 있어요…'
  try{
   const text=await readShot(picture,msg=>{if(alive())scanNote.textContent=msg})
   if(!alive())return
   const r=matchProgress(text,story)
   const apply=p=>{
    choose(p.chapter,p.id)
    rate.value=p.pct??''
    scanNote.textContent='인식한 값을 확인한 뒤 저장하세요.'
    candidates.replaceChildren()
   }
   if(r.id||r.chapter&&!r.list.length)apply(r)
   else if(r.list.length){
    scanNote.textContent=r.inconsistent?'챕터와 미션이 달라요. 맞는 미션을 선택하세요.':'최근에 완료한 미션을 선택하세요.'
    for(const p of r.list){
     const c=document.createElement('button')
     c.textContent=p.chapter+'챕터 · '+missions.get(p.id).title+(p.pct!=null?' ('+p.pct+'%)':'')
     c.onclick=()=>apply(p)
     candidates.append(c)
    }
   }else scanNote.textContent='미션을 찾지 못했어요. 챕터와 미션을 직접 선택하세요.'
  }catch{if(alive())scanNote.textContent='사진을 읽지 못했어요. 다른 사진을 고르거나 직접 입력하세요.'}
  finally{fields.forEach(el=>el.disabled=false)}
 }
}
