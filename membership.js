// The account identifier is private. The public nickname belongs to a separate profile.
const Membership=(()=>{
 const suffix='@accounts.gta6kr.invalid'
 let client,current=null,ready,changed
 const flowKey='gta6kr-oauth-v1', storageKey='gta6kr-member-v1'
 const labels={google:'Google',discord:'Discord'}
 let pendingOAuth=readReturn(),rechecked='',recheckedAt=0
 let discordCheck,checkedAt=0
 // Check the project's public provider flag only when a sign-in form is opened.
 function discordAvailable(){
  if(!client||!window.crypto?.subtle)return Promise.resolve(false)
  if(discordCheck&&Date.now()-checkedAt<60000)return discordCheck
  checkedAt=Date.now()
  discordCheck=(async()=>{
   try{
    const {base,key}=Board.connection()
    const res=await fetch(base+'/auth/v1/settings',{headers:{apikey:key},cache:'no-store',
     credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(4500)})
    return res.ok&&(await res.json())?.external?.discord===true
   }catch{return false}
  })()
  return discordCheck
 }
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
  // Google flows started before provider selection was introduced have no provider field.
  if(request&&typeof request==='object'&&request.provider===undefined)request.provider='google'
  const valid=request&&['google','discord'].includes(request.provider)&&
   (request.mode==='login'||request.mode==='withdraw'||request.mode==='link'&&request.provider==='google')&&
   typeof request.owner==='string'&&(request.mode==='login')===!request.owner&&
   /^[a-zA-Z0-9_-]{8,64}$/.test(request.flowId)&&Math.abs(Date.now()-request.time)<15*60*1000
  const route=valid&&/^#(?:me|community(?:-[\w-]+)?)$/.test(request.route)?request.route:'#me'
  history.replaceState(null,'',location.pathname+route)
  return {request:valid?request:null,code:failed?'':args.get('code'),failed}
 }
 function hasProvider(user,provider){
  return !!user&&(user.identities?.some(item=>item.provider===provider)||
   user.app_metadata?.providers?.includes(provider)||user.app_metadata?.provider===provider)
 }
 const googleLinked=()=>hasProvider(current?.user,'google')
 function socialProvider(){
  const user=current?.user
  if(!user||user.email?.endsWith(suffix))return ''
  // Multiple verified OAuth identities may belong to the same Supabase user.
  return ['google','discord'].includes(user.app_metadata?.provider)?user.app_metadata.provider:
   Object.keys(labels).find(provider=>hasProvider(user,provider))||''
 }
 const googleOnly=()=>socialProvider()==='google'
 const freshSocial=()=>!!rechecked&&rechecked===id()&&!!socialProvider()&&Date.now()-recheckedAt<240000
 // Keep only the site session. The site does not need access to provider APIs.
 async function authFetch(input,init){
  const res=await fetch(input,init)
  if(!res.ok||!String(input).includes('grant_type=pkce'))return res
  const data=await res.json()
  const request=pendingOAuth?.request
  if(!request||!hasProvider(data.user,request.provider)||request.owner&&data.user.id!==request.owner)
   throw Error('로그인 계정을 다시 확인해 주세요.')
  delete data.provider_token
  delete data.provider_refresh_token
  return new Response(JSON.stringify(data),{status:res.status,headers:{'Content-Type':'application/json'}})
 }
 const google=(mode='login')=>oauth('google',mode)
 const discord=(mode='login')=>oauth('discord',mode)
 async function oauth(provider,mode){
  await ready
  if(!client||!window.crypto?.subtle)throw Error('Safari 또는 Chrome에서 사이트를 열어 주세요.')
  if(provider==='discord'&&(mode==='link'||!await discordAvailable()))throw Error('지금은 Discord 로그인을 이용할 수 없어요. 잠시 후 다시 시도해 주세요.')
  const owner=id()
  if((mode==='login')!==!owner||(mode==='withdraw'&&provider!==socialProvider()))throw Error('로그인 상태가 바뀌었어요. 새로고침 후 시도해 주세요.')
  const redirectTo=new URL('./',document.baseURI).href
  const opts={provider,options:{redirectTo,skipBrowserRedirect:true}}
  if(provider==='google')opts.options.queryParams={prompt:'select_account'}
  try{
   const {data,error}=await (mode==='link'?client.linkIdentity(opts):client.signInWithOAuth(opts))
   if(error||!data.url||!data.flowId||owner!==id())throw Error()
   const dest=new URL(data.url)
   if(dest.protocol!=='https:'||dest.origin!==(mode==='link'?'https://accounts.google.com':new URL(Board.connection().base).origin))throw Error()
   const board=mode==='login'?Board.loginContext():undefined
   sessionStorage.setItem(flowKey,JSON.stringify({provider,mode,owner,flowId:data.flowId,time:Date.now(),route:location.hash,board}))
   location.assign(dest.href)
  }catch{throw Error(labels[provider]+' 로그인을 시작하지 못했어요. 브라우저의 사이트 데이터 저장 설정을 확인한 뒤 다시 시도해 주세요.')}
 }
 async function finishOAuth(){
  const {request,code,failed}=pendingOAuth
  const label=labels[request?.provider]||'간편'
  try{
   if(!request||!code||request.owner!==id()){
    if(failed&&request?.mode==='link')return '연결을 완료하지 못했어요. 다른 회원에게 연결된 Google 계정인지 확인해 주세요.'
    return failed?label+' 로그인을 취소했거나 완료하지 못했어요.':'로그인을 시작한 브라우저에서 다시 시도해 주세요.'
   }
   const {data,error}=await client.exchangeCodeForSession(code,{flowId:request.flowId})
   if(error||!data?.session)return label+' 로그인 시간이 지났거나 인증을 마치지 못했어요. 다시 시도해 주세요.'
   current=data.session
   if(request.mode==='login'&&request.board)Board.resumeLogin(request.route,request.board)
   if(request.mode==='withdraw'&&request.owner===id()&&request.provider===socialProvider()){
    rechecked=id();recheckedAt=Date.now()
    return ''
   }
   return request.mode==='link'?'Google 계정을 연결했어요.':label+'로 로그인했어요.'
  }catch{return label+' 인증을 완료하지 못했어요. 같은 계정으로 다시 시도해 주세요.'}
  finally{
   if(request)try{
    const key=storageKey+'-flow-'+request.flowId+'-code-verifier'
    const legacy=storageKey+'-code-verifier'
    if(localStorage.getItem(key)===localStorage.getItem(legacy))localStorage.removeItem(legacy)
    localStorage.removeItem(key)
   }catch{}
   pendingOAuth=null
  }
 }
 async function unlinkGoogle(){
  await ready
  const owner=id()
  if(!owner||socialProvider())throw Error('아이디로 가입한 회원만 연결을 해제할 수 있어요.')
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
    if(pendingOAuth){
     const message=await finishOAuth()
     if(message)toast(message)
     else if(freshSocial())Account.security()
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
 return {open,access,id,enter,end,google,discord,discordAvailable,googleLinked,googleOnly,unlinkGoogle,socialProvider,freshSocial,login:()=>socialProvider()?'':current?.user?.email?.split('@')[0]||''}
})()
