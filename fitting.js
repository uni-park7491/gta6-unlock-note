const Fitting=(()=>{
'use strict'
const presets=window.FITTING_PRESETS
const people={lucia:'루시아',jason:'제이슨'}
let activated=false
const action=(name,value,inner,label,pressed)=>`<button type="button" data-fit="${name}" value="${e(value)}" aria-label="${e(label)}"${pressed==null?'':` aria-pressed="${pressed}"`}>${inner}</button>`

// Only the third-party stage is visible. Keep the frame's internal layout constant
// across devices and resize the viewport instead of reloading the chosen outfit.
class FitStage extends HTMLElement {
 connectedCallback(){
  this.sizer=new ResizeObserver(([{contentRect}])=>this.style.setProperty('--scale',contentRect.width/522))
  this.sizer.observe(this)
 }
 disconnectedCallback(){
  this.sizer.disconnect()
  clearTimeout(this.timer)
 }
 display(who,s,delay){
  clearTimeout(this.timer)
  if(!activated){
   this.innerHTML=`<div class="fit-start">${I('Shirt',40)}<strong>내 코디를 360°로 보기</strong>
    <p>이 화면에서 GTA6SPOT 뷰어를 열어요.<br>외부 광고·방문 분석 서비스에도 연결돼요.</p>
    ${action('start','',I('RotateCcw',18)+'3D 피팅 시작','3D 피팅 시작')}</div>`
   return
  }
  if(!navigator.onLine){
   this.innerHTML='<p role="status">인터넷에 연결한 뒤 다시 불러와 주세요.</p>'
   return
  }
  this.innerHTML='<p role="status">3D 코디를 불러오는 중…</p>'
  this.timer=setTimeout(()=>{
   const params=new URLSearchParams({who,outfit:s.outfit,hh:s.hair,hc:s.color})
   if(who==='jason')params.set('hf',s.beard)
   const frame=document.createElement('iframe')
   frame.title=people[who]+' 3D 착용 모습'
   frame.setAttribute('sandbox','allow-scripts allow-same-origin')
   frame.setAttribute('scrolling','no')
   frame.referrerPolicy='no-referrer'
   frame.setAttribute('credentialless','')
   frame.tabIndex=-1
   frame.src='https://gta6spot.ru/odevalka-gta-6/?'+params
   // Replace the element so changing clothes doesn't add iframe history entries.
   this.replaceChildren(frame)
  },delay)
 }
}
customElements.define('fit-stage',FitStage)

function mount(box,v){
 const root=document.createElement('div')
 root.className='look-scroll fitting'
 v.who=v.who||'루시아'
 v.looks||={
  lucia:{outfit:48,hair:presets.hair.lucia[0][0],color:'5c3e28'},
  jason:{outfit:74,hair:presets.hair.jason[0][0],color:'5c3e28',beard:'4812'}
 }
 const person=()=>v.who==='제이슨'?'jason':'lucia'
 const ref=v.reference
 root.innerHTML=`<div class="fit-screen">
  <div class="fit-bar">
   <div class="look-who" role="group" aria-label="피팅 인물">${Object.entries(people).map(([key,name])=>action('person',key,name,name)).join('')}</div>
   <div class="look-who" role="group" aria-label="화면 크기">${action('view','body','전신','전신')}${action('view','head','헤어 확대','헤어 확대')}</div>
  </div>
  <fit-stage></fit-stage>
  <div class="fit-caption"><span>${I('RotateCcw',15)} 좌우로 밀어 360° 회전</span>${action('retry','','다시 불러오기','선택한 코디 다시 불러오기')}</div>
 </div>
 <div class="fit-options">
  ${ref?`<div class="fit-reference">${ref.image?`<img src="${e(ref.image)}" referrerpolicy="no-referrer" alt="">`:''}<div><b>비교 상품 · ${e(ref.name)}</b><p>이 상품과 일치하는 3D 자료는 아직 확인되지 않았어요. 아래 코디를 직접 골라 보세요.</p></div></div>`:''}
  <div class="fit-choices"></div>
  <p class="fit-info">GTA6SPOT에서 불러오는 별도 코디예요. 헤어와 색상은 게임 속 모습과 다를 수 있어요.</p>
 </div>`
 box.append(root)
 const stage=root.querySelector('fit-stage')
 const caption=root.querySelector('.fit-caption')
 const choices=root.querySelector('.fit-choices')
 function paint(){
  const who=person(),s=v.looks[who]
  const outfits=presets.outfits[who].map(([id,name])=>[id,`${id} · ${name}`])
  const picker=(key,title,list)=>`<div class="fit-field"><label for="fit-${key}">${title}<small>${list.length}종</small></label>
   <div>${action('prev',key,I('ChevronLeft',18),'이전 '+title)}${sel('fit-'+key,list,s[key],title)}${action('next',key,I('ChevronRight',18),'다음 '+title)}</div></div>`
  choices.innerHTML=picker('outfit','의상',outfits)+picker('hair','헤어',presets.hair[who])+
   (who==='jason'?picker('beard','수염',presets.beard):'')+
   `<div class="fit-field"><span>헤어 컬러 <small aria-live="polite"></small></span>
   <div class="fit-colors" role="group" aria-label="헤어 컬러">${presets.colors.map(([hex,name])=>action('color',hex,`<i style="background:#${hex}"></i>`,name)).join('')}</div></div>`
 }
 function refresh(reload,delay=0){
  const who=person(),s=v.looks[who]
  caption.hidden=!activated
  stage.classList.toggle('head',!!v.focus)
  const selected={person:who,view:v.focus?'head':'body',color:s.color}
  for(const b of root.querySelectorAll('[data-fit]')){
   if(Object.hasOwn(selected,b.dataset.fit))b.setAttribute('aria-pressed',b.value===selected[b.dataset.fit])
  }
  choices.querySelector('span small').textContent=presets.colors.find(([key])=>key===s.color)[1]
  if(reload)stage.display(who,s,delay)
 }
 function choose(key,value){
  const s=v.looks[person()]
  if(s[key]===value)return
  s[key]=key==='outfit'?Number(value):value
  refresh(true,220)
  checkpoint()
 }
 choices.onchange=ev=>{
  if(ev.target.matches('select'))choose(ev.target.id.slice(4),ev.target.value)
 }
 root.onclick=ev=>{
  const b=ev.target.closest('[data-fit]')
  if(!b)return
  const key=b.value,op=b.dataset.fit
  if(op==='start')activated=true
  if(op==='prev'||op==='next'){
   const select=$('fit-'+key)
   select.selectedIndex=(select.selectedIndex+(op==='next'?1:-1)+select.length)%select.length
   choose(key,select.value)
   return
  }
  if(op==='color'){choose('color',key);return}
  if(op==='person'){
   if(person()===key)return
   v.who=people[key]
   paint()
  }
  if(op==='view')v.focus=key==='head'
  refresh(op!=='view')
  checkpoint()
 }
 paint()
 refresh(true)
}
return {mount}
})()
