// Account settings and recovery live in a separate dialog. No recovery material in URLs or storage.
window.Account=(()=>{
 'use strict'
 const warnings={
  CURRENT:'현재 비밀번호를 확인해 주세요.', INVALID:'인증번호나 복구 코드를 확인해 주세요. 만료됐다면 다시 요청하세요.',
  EXPIRED:'인증 시간이 지났어요. 다시 본인 인증을 해 주세요.', MISSING:'인증한 이메일에 연결된 계정이 없어요.',
  BOUND:'이미 가입한 이메일이에요. 로그인 화면에서 아이디를 찾을 수 있어요.',
  FORMAT:'입력 내용을 확인해 주세요.', TAKEN:'이미 사용 중인 아이디예요. 아이디를 바꾸고 인증번호를 다시 받아 주세요.',
  VERIFY:'이메일로 받은 인증번호 8자리를 입력해 주세요.',MAIL:'이메일 주소를 확인해 주세요.',
  RATE:'요청이 많아요. 1분 후 다시 시도해 주세요. 메일 발송 한도에 도달한 경우 복구 코드도 사용할 수 있어요.',
  WEAK:'다른 비밀번호로 다시 시도해 주세요. 10~64자, 최대 72바이트까지 쓸 수 있어요.',
  DELIVERY:'인증 메일을 보내지 못했어요. 잠시 후 다시 시도하거나 복구 코드를 사용해 주세요.',
  ORIGIN:'gta6kr.com에서 진행해 주세요.',LOGIN_REQUIRED:'다시 로그인해 주세요.'
 }
 const unavailable='연결이 원활하지 않아요. 잠시 후 다시 시도해 주세요.'
 let sheet,attended='',pending=false
 async function rpc(name,payload){
  const {base,key}=Board.connection(),owner=Membership.id(),access=await Membership.access()
  const isPublic=name==='member_hub'&&payload.id&&['profile','history'].includes(payload.action)
  if((!access&&!isPublic)||owner!==Membership.id())throw Error(warnings.LOGIN_REQUIRED)
  const res=await fetch(base+'/rest/v1/rpc/'+name,{
   method:'POST',headers:{apikey:key,'Content-Type':'application/json',...(access?{Authorization:'Bearer '+access}:{})},
   body:JSON.stringify({payload}),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)
  }).catch(()=>null)
  const data=res?.ok?await res.json().catch(()=>null):null
  if(Membership.id()!==owner)throw Error(warnings.LOGIN_REQUIRED)
  if((res?.status===401||data?.code==='LOGIN_REQUIRED')&&owner&&access){
   await Membership.end().catch(()=>{})
   throw Error(warnings.LOGIN_REQUIRED)
  }
  if(!data||data.error)throw Error(data?.error||unavailable)
  return data
 }
 async function send(payload,auth=false){
  const {base,key}=Board.connection(),owner=Membership.id(),access=auth?await Membership.access():''
  if(auth&&(!access||owner!==Membership.id()))throw Error(warnings.LOGIN_REQUIRED)
  const res=await fetch(base+'/functions/v1/board-join',{
   method:'POST',headers:{apikey:key,'Content-Type':'application/json',...(access?{Authorization:'Bearer '+access}:{})},
   body:JSON.stringify(payload),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(25000)
  }).catch(()=>null)
  const result=res?await res.json().catch(()=>null):null
  if(!result?.ok)throw Error(warnings[result?.code]||unavailable)
  return result
 }
 async function attend(){
  const id=Membership.id()
  if(!id)return
  const stamp=id+new Date(Date.now()+9*3600000).toISOString().slice(0,10)
  if(stamp===attended)return
  attended=stamp
  try{await rpc('member_hub',{action:'me'})}catch{if(stamp===attended)attended=''}
 }
 function changed(before){
  if(before&&sheet?.open)sheet.close()
  Sync.changed()
  navbar()
  attended=''
  attend()
 }
 function init(){
  sheet=document.createElement('dialog')
  sheet.id='accountSheet'
  sheet.setAttribute('aria-labelledby','accountTitle')
  document.body.append(sheet)
  sheet.addEventListener('close',()=>{if(!sheet.open)sheet.replaceChildren()})
  sheet.addEventListener('click',ev=>{if(ev.target.closest('[data-ac-close]'))sheet.close()})
  Board.members().then(()=>{Sync.init();navbar();attend()})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)attend()})
  window.addEventListener('popstate',()=>{if(sheet.open)sheet.close()})
  document.addEventListener('click',ev=>{
   const trigger=ev.target.closest('[data-ac-send]')
   if(trigger)requestCode(trigger)
  })
 }
 const message='<p class="ac-message" role="alert" hidden></p>'
 function tell(root,text,ok=false){
  const node=root.querySelector('.ac-message')
  if(!node)return
  node.textContent=text;node.hidden=false;node.classList.toggle('ok',ok)
 }
 function panel(title,html){
  sheet.innerHTML='<div class="ac-head"><h2 id="accountTitle">'+e(title)+'</h2><button type="button" data-ac-close aria-label="닫기">'+I('X',21)+'</button></div>'+html
  if(!sheet.open)sheet.showModal()
  sheet.scrollTop=0
  return sheet.querySelector('form')
 }
 const input=(label,name,type='text',attr='')=>'<label class="ac-label">'+label+'<input required type="'+type+'" name="'+name+'" '+attr+'></label>'
 const current=()=>input('현재 비밀번호','current','password','maxlength="64" autocomplete="current-password"')
 const fresh=()=>input('새 비밀번호','password','password','minlength="10" maxlength="64" autocomplete="new-password" placeholder="10~64자"')+input('새 비밀번호 확인','confirm','password','minlength="10" maxlength="64" autocomplete="new-password"')
 const mailFields=kind=>'<div class="ac-mail"><div class="ac-address">'+input(kind==='recover'?'계정에 등록한 이메일':'복구용 이메일','mail','email','autocomplete="email" inputmode="email" maxlength="254" autocapitalize="none" placeholder="name@example.com"')+
  '<button type="button" data-ac-send="'+kind+'">인증번호 받기</button></div><p class="ac-message" role="status" hidden></p>'+
  input('이메일 인증번호','pin','text','autocomplete="one-time-code" inputmode="numeric" maxlength="8" pattern="[0-9]{8}" placeholder="숫자 8자리"')+'</div>'
 const signupFields=()=>mailFields('join')+'<p class="b-member-note">계정 확인과 복구용 인증번호를 Resend로 발송해요. 이메일은 공개되지 않아요. 가입 후에는 보관함과 완료 기록이 본인 계정에 동기화돼요.</p>'
 async function requestCode(button){
  const host=button.closest('.ac-mail'),mail=host.querySelector('[name=mail]'),kind=button.dataset.acSend
  if(button.disabled||!mail.reportValidity())return
  button.disabled=true
  const addr=mail.value.trim()
  try{
   tell(host,'인증번호를 보내고 있어요.',true)
   await send({action:'request',kind,mail:addr},kind==='link')
   tell(host,addr+' 주소로 보냈어요. 10분 안에 입력해 주세요. 보이지 않으면 스팸함도 확인해 주세요.',true)
   host.querySelector('[name=pin]').focus()
   let wait=60
   button.textContent='재전송 60초'
   const handle=setInterval(()=>{
    if(!button.isConnected||!--wait){clearInterval(handle);button.disabled=false;button.textContent='다시 받기'}
    else button.textContent='재전송 '+wait+'초'
   },1000)
  }catch(err){tell(host,err.message);button.disabled=false}
 }
 const submit=text=>'<button type="submit" class="ac-main">'+text+'</button>'
 const option=(id,label,icon)=>'<button type="button" class="ac-choice" data-choice="'+id+'">'+I(icon,18)+'<span>'+label+'</span>'+I('ChevronRight',16)+'</button>'
 function task(title,body,button,run){
  const form=panel(title,'<form method="post">'+body+'<p class="ac-message ac-result" role="alert" hidden></p>'+submit(button)+'</form>')
  form.onsubmit=async ev=>{
   ev.preventDefault()
   if(pending)return
   const data=Object.fromEntries(new FormData(form))
   const result=form.querySelector('.ac-result')
   if(data.password!==data.confirm){result.hidden=false;result.textContent='새 비밀번호가 서로 달라요.';return}
   if(data.password&&(new TextEncoder().encode(data.password).length>72||!data.password.trim()||data.current===data.password)){
    result.hidden=false;result.textContent=warnings.WEAK;return
   }
   pending=true
   result.hidden=true
   const btn=form.querySelector('[type=submit]')
   btn.disabled=true
   try{await run(data,form)}
   catch(err){result.hidden=false;result.textContent=err.message}
   finally{pending=false;btn.disabled=false}
  }
  return form
 }
 function showBackup(code,title){
  if(!/^[0-9a-f]{32}$/.test(code))return
  const printed=code.match(/.{4}/g).join('-')
  panel(title,'<h3>일회용 복구 코드</h3><p>이메일을 사용할 수 없을 때 아이디를 찾거나 비밀번호를 바꿀 수 있어요. 아래 코드는 지금 한 번만 표시돼요. 다른 사람과 공유하지 말고 암호 관리자에 보관하세요.</p><code>'+e(printed)+'</code><button type="button" class="ac-main">복구 코드 복사</button><button type="button" data-ac-close>확인</button>')
  const button=sheet.querySelector('.ac-main')
  button.onclick=async()=>{
   try{await navigator.clipboard.writeText(printed);button.textContent='복사했어요'}
   catch{button.textContent='코드를 길게 눌러 복사해 주세요'}
  }
 }
 function recover(mode='mail'){
  const byMail=mode==='mail'
  const form=task('아이디 찾기 · 비밀번호 재설정',(byMail?mailFields('recover'):input('가입할 때 저장한 일회용 복구 코드','backup','text','maxlength="45" autocapitalize="none" autocomplete="off" spellcheck="false"')+'<p>아이디만 확인해도 코드가 소진돼요. 로그인 후 새로 발급할 수 있어요.</p>')+
   '<button class="ac-alt" type="button">'+(byMail?'이메일을 쓸 수 없어요 · 복구 코드 사용':'이메일로 인증하기')+'</button>','아이디 확인',async(data,host)=>{
    const r=await send({action:'recover',...data})
    if(!host.isConnected)return
    task('아이디를 확인했어요','<p>가입한 아이디는 <strong>'+e(r.login)+'</strong>입니다. 비밀번호를 알고 있다면 이 창을 닫고 로그인하세요.</p><p>재설정은 10분 안에 마쳐 주세요.</p>'+fresh(),'비밀번호 재설정',async(d,el)=>{
     const result=await send({action:'reset',proof:r.proof,password:d.password})
     if(el.isConnected)showBackup(result.backup,'새 비밀번호로 로그인해 주세요')
    })
   })
  form.querySelector('.ac-alt').onclick=()=>recover(byMail?'backup':'mail')
 }
 async function security(){
  const uid=Membership.id()
  if(!uid)return
  panel('계정 관리','<p>내 아이디 <strong>'+e(Membership.login())+'</strong></p><p id="verifiedMail">이메일 등록 상태 확인 중…</p>'+
   option('link','복구 이메일 등록·변경','Messages')+option('password','비밀번호 변경','KeyRound')+option('rotate','복구 코드 재발급','KeyRound')+option('withdraw','회원 탈퇴','UserRound'))
  const status=sheet.querySelector('#verifiedMail')
  for(const el of sheet.querySelectorAll('[data-choice]'))el.onclick=()=>{
   const action=el.dataset.choice
   const forms={
    link:['복구 이메일 등록·변경',mailFields('link')+'<p>새로 인증한 주소로만 복구할 수 있어요.</p>','이메일 저장'],
    password:['비밀번호 변경',fresh()+'<p>변경 후 새 비밀번호로 다시 로그인해 주세요.</p>','변경하고 로그아웃'],
    rotate:['복구 코드 재발급','<p>재발급하면 이전 코드를 사용할 수 없어요.</p>','새 코드 발급'],
    withdraw:['회원 탈퇴','<p>계정, 보관함과 완료 기록, 등급·배지가 영구 삭제돼요. 작성한 글과 댓글은 탈퇴회원으로 남아요. 지울 내용은 먼저 직접 삭제해 주세요.</p>'+input('계속하려면 ‘회원탈퇴’를 입력하세요.','confirmWord','text','pattern="회원탈퇴" autocomplete="off"'),'계정 영구 삭제']
   }
   const [title,extra,caption]=forms[action]
   task(title,current()+extra,caption,async(d,host)=>{
    if(uid!==Membership.id())throw Error(warnings.LOGIN_REQUIRED)
    const data=await send({action,current:d.current,mail:d.mail,pin:d.pin,password:d.password,confirm:d.confirmWord},true)
    if(action==='link'){if(host.isConnected){sheet.close();toast('복구 이메일을 저장했어요.')}return}
    if(action==='withdraw')Sync.forget(uid)
    if(action==='withdraw'||action==='password'){
     if(uid===Membership.id())await Membership.end().catch(()=>{})
     if(action==='withdraw'){
      sheet.close()
      try{localStorage.removeItem('unlock-community-name-v1-'+uid)}catch{}
      goHome();toast('회원 탈퇴가 완료됐어요.');return
     }
    }
    showBackup(data.backup,action==='rotate'?'새 코드를 발급했어요':'새 비밀번호로 로그인해 주세요')
   })
  }
  try{const r=await send({action:'status'},true);status.textContent=r.verified?'복구 이메일 인증 완료':'분실에 대비해 복구 이메일을 등록해 주세요.'}
  catch(err){status.textContent=err.message}
 }
 return {rpc,send,init,changed,security,recover,signupFields,showBackup}
})()
