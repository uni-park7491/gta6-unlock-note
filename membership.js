// The account identifier is private. Public display names belong to individual posts.
const Membership=(()=>{
 const suffix='@accounts.gta6kr.invalid'
 let client,base,publicKey,current=null,ready,changed
 function open(url,key,onChange){
  if(ready)return ready
  base=url;publicKey=key;changed=onChange
  ready=(async()=>{
   try{
    client=new KoreaAuth.AuthClient({
     url:base+'/auth/v1',headers:{apikey:key},storageKey:'gta6kr-member-v1',
     persistSession:true,autoRefreshToken:true,detectSessionInUrl:false
    })
    const initial=await client.getSession()
    current=initial.data.session
    client.onAuthStateChange((event,session)=>{
     const before=current?.user?.id
     current=session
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
  if(signup){
   if(password.length<10||password.length>64||!password.trim()||new TextEncoder().encode(password).length>72)throw Error('비밀번호는 10~64자로 적어 주세요. 한글 등은 최대 72바이트까지 가능해요.')
   if(password!==form.elements.confirmPassword.value)throw Error('비밀번호가 서로 다릅니다. 다시 확인해 주세요.')
   let res
   try{
    res=await fetch(base+'/functions/v1/board-join',{
     method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
     headers:{'Content-Type':'application/json',apikey:publicKey},
     body:JSON.stringify({login,password}),signal:AbortSignal.timeout(20000)
    })
   }catch{throw Error('가입 결과를 확인할 수 없어요. 입력한 아이디로 로그인해 보세요.')}
   const data=await res.json().catch(()=>({}))
   if(!res.ok||!data.ok)throw Error(({
    TAKEN:'이미 사용 중인 아이디예요. 다른 아이디로 가입하거나 로그인해 주세요.',
    WEAK:'더 안전한 비밀번호를 사용해 주세요.',RATE:'가입 요청이 많아요. 잠시 후 다시 시도해 주세요.',
    ORIGIN:'gta6kr.com에서 가입해 주세요.'
   })[data.code]||'가입하지 못했어요. 잠시 후 다시 시도해 주세요.')
  }
  const {error}=await client.signInWithPassword({email:login+suffix,password})
  if(error){
   if(signup)throw Error('가입을 마쳤어요. 로그인 화면에서 다시 시도해 주세요.')
   if(error.status===429)throw Error('로그인 요청이 많아요. 잠시 후 다시 시도해 주세요.')
   if(error.code==='invalid_credentials'||error.status===400)throw Error('아이디 또는 비밀번호를 확인해 주세요.')
   throw Error('로그인하지 못했어요. 연결 상태를 확인하고 다시 시도해 주세요.')
  }
 }
 return {open,access,id,enter,end,login:()=>current?.user?.email?.split('@')[0]||''}
})()
