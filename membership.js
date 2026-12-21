// The account identifier is private. The public nickname belongs to a separate profile.
const Membership=(()=>{
 const suffix='@accounts.gta6kr.invalid'
 let client,current=null,ready,changed
 const flowKey='gta6kr-oauth-v1', storageKey='gta6kr-member-v1'
 let pendingGoogle=readReturn(),rechecked='',recheckedAt=0
 function readReturn(){
  // Strip OAuth parameters before app.js snapshots the current route.
  const args=new URLSearchParams(location.search),hash=new URLSearchParams(location.hash.slice(1))
  const failed=args.has('error')||hash.has('error')||hash.has('error_description')||hash.has('access_token')
  if(!args.has('code')&&!failed)return
  let request
  try{
   request=JSON.parse(sessionStorage.getItem(flowKey))
   sessionStorage.removeItem(flowKey)
  }catch{}
  const valid=request&&['login','link','withdraw'].includes(request.mode)&&typeof request.owner==='string'&&
   /^[a-zA-Z0-9_-]{8,64}$/.test(request.flowId)&&Math.abs(Date.now()-request.time)<15*60*1000
  const route=valid&&/^#(?:me|community(?:-[\w-]+)?)$/.test(request.route)?request.route:'#me'
  history.replaceState(null,'',location.pathname+route)
  return {request:valid?request:null,code:failed?'':args.get('code'),failed}
 }
 function hasGoogle(user){
  return !!user&&(user.identities?.some(item=>item.provider==='google')||
   user.app_metadata?.providers?.includes('google')||user.app_metadata?.provider==='google')
 }
 const googleLinked=()=>!!hasGoogle(current?.user)
 const googleOnly=()=>googleLinked()&&!current.user.email?.endsWith(suffix)
 const freshGoogle=()=>!!rechecked&&rechecked===id()&&googleOnly()&&Date.now()-recheckedAt<240000
 // Keep only the site session. A Google access token is not needed by the guide.
 async function authFetch(input,init){
  const res=await fetch(input,init)
  if(!res.ok||!String(input).includes('grant_type=pkce'))return res
  const data=await res.json()
  const request=pendingGoogle?.request
  if(!request||!hasGoogle(data.user)||request.owner&&data.user.id!==request.owner)
   throw Error('Google 계정을 다시 확인해 주세요.')
  delete data.provider_token
  delete data.provider_refresh_token
  return new Response(JSON.stringify(data),{status:res.status,headers:{'Content-Type':'application/json'}})
 }
 async function google(mode='login'){
  await ready
  if(!client||!window.crypto?.subtle)throw Error('Safari 또는 Chrome에서 사이트를 열어 주세요.')
  const owner=id()
  if(mode==='login'?owner:!owner)throw Error('로그인 상태가 바뀌었어요. 새로고침 후 시도해 주세요.')
  const redirectTo=new URL('./',document.baseURI).href
  const opts={provider:'google',options:{redirectTo,skipBrowserRedirect:true,queryParams:{prompt:'select_account'}}}
  try{
   const {data,error}=await (mode==='link'?client.linkIdentity(opts):client.signInWithOAuth(opts))
   if(error||!data.url||!data.flowId||owner!==id())throw Error()
   const dest=new URL(data.url)
   if(dest.protocol!=='https:'||dest.origin!==(mode==='link'?'https://accounts.google.com':new URL(Board.connection().base).origin))throw Error()
   sessionStorage.setItem(flowKey,JSON.stringify({mode,owner,flowId:data.flowId,time:Date.now(),route:location.hash}))
   location.assign(dest.href)
  }catch{throw Error('Google 로그인을 시작하지 못했어요. 브라우저의 사이트 데이터 저장 설정을 확인한 뒤 다시 시도해 주세요.')}
 }
 async function finishGoogle(){
  const {request,code,failed}=pendingGoogle
  try{
   if(!request||!code||request.owner!==id()){
    if(failed&&request?.mode==='link')return '연결을 완료하지 못했어요. 다른 회원에게 연결된 Google 계정인지 확인해 주세요.'
    return failed?'Google 로그인을 취소했거나 완료하지 못했어요.':'로그인을 시작한 브라우저에서 다시 시도해 주세요.'
   }
   const {data,error}=await client.exchangeCodeForSession(code,{flowId:request.flowId})
   if(error||!data?.session)return 'Google 로그인 시간이 지났거나 인증을 마치지 못했어요. 다시 시도해 주세요.'
   current=data.session
   if(request.mode==='withdraw'&&request.owner===id()&&googleOnly()){
    rechecked=id();recheckedAt=Date.now()
    return ''
   }
   return request.mode==='link'?'Google 계정을 연결했어요.':'Google로 로그인했어요.'
  }catch{return 'Google 인증을 완료하지 못했어요. 같은 계정으로 다시 시도해 주세요.'}
  finally{
   if(request)try{
    const key=storageKey+'-flow-'+request.flowId+'-code-verifier'
    const legacy=storageKey+'-code-verifier'
    if(localStorage.getItem(key)===localStorage.getItem(legacy))localStorage.removeItem(legacy)
    localStorage.removeItem(key)
   }catch{}
   pendingGoogle=null
  }
 }
 async function unlinkGoogle(){
  await ready
  const owner=id()
  if(!owner||googleOnly())throw Error('아이디로 가입한 회원만 연결을 해제할 수 있어요.')
  const {data}=await client.getUser()
  const identity=data?.user?.identities?.find(item=>item.provider==='google')
  if(!identity||owner!==data.user.id||owner!==id()||!data.user.email?.endsWith(suffix)||
     !data.user.identities.some(item=>item.provider==='email'))throw Error('계정 연결 상태를 확인할 수 없어요. 다시 로그인해 주세요.')
  const {error}=await client.unlinkIdentity(identity)
  if(error)throw Error('Google 계정 연결을 해제하지 못했어요. 다시 시도해 주세요.')
  const result=await client.refreshSession()
  if(!result.error&&owner===id())current=result.data.session
 }
 function open(url,key,onChange){
  if(ready)return ready
  changed=onChange
  ready=(async()=>{
   try{
    client=new KoreaAuth.AuthClient({
     url:url+'/auth/v1',headers:{apikey:key},storageKey,flowType:'pkce',fetch:authFetch,
     persistSession:true,autoRefreshToken:true,detectSessionInUrl:false
    })
    const initial=await client.getSession()
    current=initial.data.session
    if(pendingGoogle){
     const message=await finishGoogle()
     if(message)toast(message)
     else if(freshGoogle())Account.security()
    }
    client.onAuthStateChange((event,session)=>{
     const before=current?.user?.id
     current=session
     if(before!==current?.user?.id)rechecked=''
     if(before!==current?.user?.id&&event!=='INITIAL_SESSION')queueMicrotask(()=>changed(before))
    })
   }catch{current=null}
  })()
  return ready
 }
 const id=()=>current?.user?.id||''
 async function access(){
  await ready
  if(!client||!id())return ''
  const {data,error}=await client.getSession()
  if(error||!data.session)return ''
  return data.session.access_token
 }
 async function end(){
  if(!client)return
  const {error}=await client.signOut({scope:'local'})
  if(error)throw Error('로그아웃하지 못했어요. 연결 상태를 확인하고 다시 시도해 주세요.')
 }
 async function enter(form){
  await ready
  if(!client)throw Error('로그인 기능을 불러오지 못했어요. 새로고침해 주세요.')
  const login=form.elements.login.value.trim().toLowerCase(),password=form.elements.password.value
  if(!/^[a-z][a-z0-9_]{3,23}$/.test(login))throw Error('아이디는 영문으로 시작하고 영문, 숫자, 밑줄을 조합해 4~24자로 적어 주세요.')
  const signup=form.dataset.mode==='signup'
  let backup
  if(signup){
   if(password.length<10||password.length>64||!password.trim()||new TextEncoder().encode(password).length>72)throw Error('비밀번호는 10~64자로 적어 주세요. 한글 등은 최대 72바이트까지 가능해요.')
   if(password!==form.elements.confirmPassword.value)throw Error('비밀번호가 서로 다릅니다. 다시 확인해 주세요.')
   const result=await Account.send({action:'join',login,password,mail:form.elements.mail.value,pin:form.elements.pin.value})
   backup=result.backup
  }
  const {error}=await client.signInWithPassword({email:login+suffix,password})
  if(error){
   if(signup)throw Error('가입을 마쳤어요. 로그인 화면에서 다시 시도해 주세요.')
   if(error.status===429)throw Error('로그인 요청이 많아요. 잠시 후 다시 시도해 주세요.')
   if(error.code==='invalid_credentials'||error.status===400)throw Error('아이디 또는 비밀번호를 확인해 주세요.')
   throw Error('로그인하지 못했어요. 연결 상태를 확인하고 다시 시도해 주세요.')
  }
  if(backup)Account.showBackup(backup,'가입을 마쳤어요')
 }
 return {open,access,id,enter,end,google,googleLinked,googleOnly,unlinkGoogle,freshGoogle,login:()=>googleOnly()?'':current?.user?.email?.split('@')[0]||''}
})()
