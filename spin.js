// Media are fetched on demand. Keep the original photo mounted when changing views.
const Spin=(()=>{
 'use strict'
 const directions=[0,45,90,135,180,225,270,315]
 // Some front thumbnails have transparent padding. Measure it for layout
 // only so switching to a close-fitting side view doesn't change the scale.
 function alignFront(img){
  const w=img.naturalWidth,h=img.naturalHeight
  if(!w||!h||w*h>512*512)return
  if(w!==h)return
  const mask=document.createElement('canvas')
  mask.width=w;mask.height=h
  const ctx=mask.getContext('2d')
  if(!ctx)return
  ctx.drawImage(img,0,0)
  const pixels=ctx.getImageData(0,0,w,h).data
  let left=w,right=0,top=h,bottom=0
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   if(pixels[(y*w+x)*4+3]<7)continue
   left=Math.min(x,left);right=Math.max(x,right)
   top=Math.min(y,top);bottom=Math.max(y,bottom)
  }
  if(right<=left||bottom<=top)return
  const scale=Math.min(2.5,Math.max(w,h)/Math.max(right-left+1,bottom-top+1))
  // The transparent source is square. Keep its centre on the same axis.
  if(scale>1.07){
   img.style.setProperty('--subject-size',scale)
   img.style.setProperty('--subject-x',((w-left-right-1)*50/w)+'%')
   img.style.setProperty('--subject-y',((h-top-bottom-1)*50/h)+'%')
  }
 }
 const vehicleKey=g=>window.VEHICLE_VIEWS?.[specOf(g)?.en]
 function product(item,who){
  const links=window.PRODUCT_ANGLES?.[item.id]||window.GUIDE_ANGLES?.[item.id]
  if(!links)return
  const person=who||Object.keys(links)[0]
  if(links[person])return {who:person,key:links[person]}
 }
 function wrap(photo,attrs,label,caption='360° 보기'){
  return `<inline-spin ${attrs}${photo?'':' class="spin-standalone"'}>
   <div class="spin-still">${photo}</div>
   <button type="button" class="spin-toggle" aria-pressed="false" aria-label="${e(label)} ${caption}">${I('RotateCcw',17)}${caption}</button>
  </inline-spin>`
 }
 function picture(g,html){
  const key=vehicleKey(g)
  if(key)return wrap(html,`data-car="${e(key)}"`,specOf(g).model||g.en,key==='blazer4'?'차체 360°':'360° 보기')
  return window.GUIDE_ANGLES?.[g.id]?style(g,'',html):html
 }
 function style(item,who,html){
  const match=product(item,who)
  if(!match)return html
  return wrap(html,`data-product="${e(match.key)}" data-person="${e(match.who)}" data-hair="${item.type==='hair'||item.cat==='헤어·잡지'}"`,item.name||item.title)
 }
 class InlineSpin extends HTMLElement{
  connectedCallback(){
   this.onclick=ev=>{
    if(ev.target.closest('.spin-toggle'))this.active?this.reset():this.start()
    const turn=ev.target.closest('[data-turn]')
    if(turn)this.turn(this.angle+Number(turn.dataset.turn))
   }
   this.onkeydown=ev=>{
    if(!this.active||!['ArrowLeft','ArrowRight'].includes(ev.key))return
    ev.stopPropagation()
    ev.preventDefault()
    if(this.frames)this.turn(this.angle+(ev.key==='ArrowLeft'?-1:1))
   }
  }
  disconnectedCallback(){this.dispose()}
  dispose(){
   this.resize?.disconnect()
   clearTimeout(this.slow)
  }
  reset(){
   if(!this.active)return
   this.dispose()
   this.active=false
   this.classList.remove('spinning')
   this.view.remove()
   this.view=this.frames=this.status=this.readout=this.resize=null
   this.toggle.innerHTML=this.original
   this.toggle.setAttribute('aria-pressed','false')
   this.toggle.setAttribute('aria-label',this.label)
  }
  start(){
   this.active=true
   this.toggle=this.querySelector('.spin-toggle')
   this.original=this.toggle.innerHTML
   this.label=this.toggle.getAttribute('aria-label')
   this.classList.add('spinning')
   this.toggle.setAttribute('aria-pressed','true')
   const back=this.querySelector('.spin-still').childElementCount?'사진':'닫기'
   this.toggle.setAttribute('aria-label',back==='사진'?'사진으로 돌아가기':'360도 보기 닫기')
   this.toggle.innerHTML=I(back==='사진'?'Image':'X',16)+back
   const view=this.view=document.createElement('div')
   view.className='spin-view'
   this.prepend(view)
   if(navigator.onLine===false)view.innerHTML='<div class="spin-message" role="status">인터넷에 연결한 뒤 다시 눌러 주세요.</div>'
   else if(this.dataset.car)this.car(view)
   else this.angles(view)
  }
  car(view){
   const key=this.dataset.car,bodyOnly=key==='blazer4'
   const instruction=matchMedia('(pointer: coarse)').matches?'좌우로 밀어 회전 · 두 손가락으로 확대':'드래그로 회전 · 휠로 확대'
   const hint=bodyOnly?'바퀴가 없는 차체만 표시돼요.':'기본 차종 기준으로 도색과 부품은 다를 수 있어요.'
   const model=bodyOnly?'vehicle_part/blazer4':'vehicle_config/'+key+'/0'
   view.innerHTML=`<div class="spin-car"><div role="status">3D 불러오는 중…</div></div>
    <div class="spin-meta"><strong>${instruction}</strong><small>${hint}</small></div>`
   const stage=view.querySelector('.spin-car')
   const frame=document.createElement('iframe')
   frame.title=this.label
   frame.sandbox='allow-scripts allow-same-origin'
   frame.referrerPolicy='no-referrer'
   frame.tabIndex=-1
   frame.setAttribute('scrolling','no')
   frame.src='https://leonidapedia.wiki/models/vehicles?m='+model
   const status=stage.firstElementChild
   const error=()=>{status.textContent='연결을 확인한 뒤 다시 시도해 주세요.'}
   this.slow=setTimeout(error,17000)
   frame.onerror=error
   frame.onload=()=>{
    if(this.view!==view)return
    clearTimeout(this.slow)
    status.remove()
    frame.classList.add('ready')
   }
   // The public model link opens on the interactive viewport. Scale it as
   // a single unit so a small screen keeps the same full-size drag target.
   this.resize=new ResizeObserver(()=>{
    frame.style.transform='scale('+stage.getBoundingClientRect().width/682+') translate(-19px,-77px)'
   })
   this.resize.observe(stage)
   stage.append(frame)
  }
  turn(n){
   this.angle=((n%8)+8)%8
   const image=this.frames[this.angle]
   this.frames.forEach(i=>i.hidden=i!==image)
   this.status.textContent=image.dataset.failed?'이 각도를 불러오지 못했어요':image.naturalWidth?'':'사진 불러오는 중…'
   this.readout.textContent=(this.angle+1)+' / 8'
  }
  angles(view){
   const {product,person,hair}=this.dataset
   const origin='https://cdn.grzy.tools/gta-vi-wardrobe/'+(person==='루시아'?'lucia':'jason')+'/web/'
   view.innerHTML=`<div class="spin-angles" tabindex="0" role="group" aria-label="좌우로 밀거나 방향키로 돌리기"><div role="status"></div></div>
    <div class="spin-steps">
     <button type="button" data-turn="-1" aria-label="이전 방향">${I('ChevronLeft',22)}</button>
     <b aria-live="polite"></b>
     <button type="button" data-turn="1" aria-label="다음 방향">${I('ChevronRight',22)}</button>
    </div>
    <div class="spin-meta"><strong>좌우로 밀어 8방향 보기</strong><small>${person} · 대표 디자인이라 색상과 ${hair==='true'?'장식이':'무늬가'} 다를 수 있어요.</small></div>`
   const stage=view.querySelector('.spin-angles')
   this.status=stage.firstElementChild
   this.readout=view.querySelector('.spin-steps b')
   this.frames=directions.map((angle,index)=>{
    const image=new Image()
    image.draggable=false
    image.alt=this.label+' · '+(index+1)+'번째 방향'
    image.referrerPolicy='no-referrer'
    if(!index)image.crossOrigin='anonymous'
    image.onload=image.onerror=ev=>{
     if(this.view!==view)return
     if(ev.type==='error'&&image.crossOrigin){
      image.removeAttribute('crossorigin')
      image.src=image.src
      return
     }
     if(ev.type==='error')image.dataset.failed='1'
     else if(!index&&image.crossOrigin)alignFront(image)
     if(index===this.angle)this.turn(index)
    }
    image.src=origin+(index?'v/'+product+'_'+angle:'t/'+product)+'.webp'
    stage.append(image)
    return image
   })
   this.turn(0)
   let drag
   stage.onpointerdown=ev=>{
    if(!ev.isPrimary||ev.button!==0)return
    drag={x:ev.clientX,start:this.angle}
    stage.setPointerCapture(ev.pointerId)
   }
   stage.onpointermove=ev=>{
    if(!drag||!ev.isPrimary)return
    const steps=Math.round((drag.x-ev.clientX)/Math.max(23,stage.clientWidth/10))
    if((drag.start+steps-this.angle)%8)this.turn(drag.start+steps)
   }
   stage.onlostpointercapture=()=>{drag=null}
  }
 }
 customElements.define('inline-spin',InlineSpin)
 return {picture,product,style,vehicleKey}
})()
