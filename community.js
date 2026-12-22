// Korean community. Only send community data, never the local guide checklist.
const Board=(()=>{
 'use strict'
 const api='https://arcsafkmruuosbsbpwwt.supabase.co/rest/v1/rpc/community'
 const publishable='sb_publishable_O-NDYr0yzr0yA1AyJyZDeA_i0Dub7qs'
 const topics=['질문','꿀팁','위치 제보','차량','버그','자유']
 const tints=['#8fc5ff','#ffd272','#65e6c0','#71dce8','#ff947d','#caa1ff']
 // A reserved guide key keeps recruitment on the existing, moderated 자유 board.
 const crewKey='community-crew', isCrew=()=>S.channel==='크루'
 const platforms=['PS5','Xbox Series X|S']
 const hours=['평일 낮','평일 저녁','평일 심야','주말 낮','주말 저녁','주말 심야','시간 협의']
 const styles=['느긋한 탐험','드라이브','레이싱','협동 플레이','목표 달성','자유롭게']
 const crewLabel=values=>values.filter(Boolean).map(value=>'['+value+']').join(' ')
 const crewPrivacy='글과 댓글은 누구나 볼 수 있어요. 연락처, 계정 ID, 초대 링크는 올리지 마세요.'
 const root=()=>document.getElementById('community')
 const key='unlock-community-device-v1'
 let identity=null
 const shortName=g=>g.localName||g.title
 const label=g=>[shortName(g),g.region,g.chapter?g.chapter+'챕터':''].filter(Boolean).join(' · ')
 const drafts=new Map()
 let view=0, attached='', reveal=false, readController
 let memberMode='',replyTo=null,returnReply=0,commentsById=new Map(),accountBusy=false
 const members=()=>Membership.open(api.split('/rest/')[0],publishable,accountChange)
 function accountChange(before){
  identity=null
  Account.changed(before)
  Pulse.changed()
  document.querySelector('#library .wb')?.dispatchEvent(new Event('accountchange'))
  if(before){drafts.clear();replyTo=null;returnReply=0}
  memberMode=''
  if(page!=='community')return
  const top=root().scrollTop
  render(top)
 }
 function token(write){
  try{
   let value=localStorage.getItem(key)
   if(/^[0-9a-f]{64}$/.test(value))return value
   if(write){
    value=Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('')
    localStorage.setItem(key,value)
    if(localStorage.getItem(key)===value)return value
   }
  }catch{}
  if(write)throw Error('글을 관리하려면 이 브라우저의 사이트 데이터 저장을 허용해 주세요.')
  return ''
 }
 async function call(action,args={}){
  const write=!['list','thread'].includes(action),publishing=action==='post'||action==='comment'
  const ctl=new AbortController()
  if(!write){readController?.abort();readController=ctl}
  const access=await Membership.access().catch(()=>'')
  if(publishing&&!access)throw Error('로그인 후 다시 등록해 주세요.')
  const payload={...args,action,token:token(write&&!access)}
  const timeout=setTimeout(()=>ctl.abort(),13000)
  let data
  try{
   const request=jwt=>fetch(api,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',signal:ctl.signal,
    headers:{'Content-Type':'application/json',apikey:publishable,...(jwt?{Authorization:'Bearer '+jwt}:{})},body:JSON.stringify({payload})})
   let res=await request(access)
   if(res.status===401&&access){
    if(write)data={code:'LOGIN_REQUIRED',error:'로그인이 만료됐어요. 다시 로그인해 주세요.'}
    else res=await request('')
   }
   if(!data){
    if(!res.ok)throw Error()
    data=await res.json()
   }
   if(!data||!(data.error||(write?data.id:action==='list'?Array.isArray(data.posts):data.post)))throw Error()
  }catch{throw Error(write?'처리 결과를 확인할 수 없어요. 목록을 확인한 뒤 다시 시도해 주세요.':'게시판에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.')}
  finally{clearTimeout(timeout)}
  if(data.code==='LOGIN_REQUIRED'&&access){
   await Membership.end().catch(()=>{})
   toast('로그인이 만료됐어요. 다시 로그인해 주세요.')
  }
  if(data.error)throw Error(data.error)
  return data
 }
 function route(hash){
  if(hash==='me')return {profile:'me'}
  const user=/^member-([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})$/i.exec(hash)
  if(user)return {profile:user[1]}
  if(hash==='community-bugs')return {channel:'버그'}
  if(hash==='community-bugs-write')return {channel:'버그',posting:true}
  if(hash===crewKey||hash===crewKey+'-write')return {channel:'크루',posting:hash.endsWith('-write')}
  const thread=/^community-([1-9]\d{0,8})$/.exec(hash)
  if(thread)return {thread:+thread[1]}
  const topic=/^community-guide-(.+)$/.exec(hash)
  if(topic&&index.has(topic[1]))return {linked:topic[1]}
  if(hash==='community-write')return {posting:true}
 }
 function fragment(){
  if(S.profile)return S.profile==='me'?'me':'member-'+S.profile
  if(S.thread)return 'community-'+S.thread
  if(isCrew())return S.posting?crewKey+'-write':crewKey
  if(S.posting)return S.channel==='버그'?'community-bugs-write':'community-write'
  if(S.linked)return 'community-guide-'+S.linked
  return S.channel==='버그'?'community-bugs':'community'
 }
 // Keep only navigation choices in the existing one-use OAuth request.
 function loginContext(){
  if(page!=='community')return
  if(S.thread&&Number.isSafeInteger(replyTo?.id)&&replyTo.id>0)return {reply:replyTo.id}
  if(isCrew()&&(platforms.includes(S.console)||hours.includes(S.hours)))
   return {platform:platforms.includes(S.console)?S.console:'',hours:hours.includes(S.hours)?S.hours:''}
 }
 function resumeLogin(route,choices){
  if(page!=='community'||route!=='#'+fragment())return
  if(S.thread&&Number.isSafeInteger(choices.reply)&&choices.reply>0)returnReply=choices.reply
  if(isCrew()){
   if(platforms.includes(choices.platform))S.console=choices.platform
   if(hours.includes(choices.hours))S.hours=choices.hours
  }
 }
 const guideButton=g=>btn('discuss:'+g.id,I('Messages',17)+'이 공략에 질문·제보하기'+I('ChevronRight',15),'discuss-link')
 function button(op,html,cls='',aria='',more=''){
  return '<button type="button" data-board="'+e(op)+'" class="'+cls+'" '+(aria?'aria-label="'+e(aria)+'" ':'')+more+'>'+html+'</button>'
 }
 const nav=(opts={})=>navigate('community',opts)
 const chip=cat=>'<span class="b-chip" style="--accent:'+tints[topics.indexOf(cat)]+'">'+e(cat)+'</span>'
 const place=id=>index.has(id)?button('link:'+id,I('MapPin',16)+'<span>'+e(label(index.get(id)))+'</span>'+I('ChevronRight',15),'b-link'):''
 const date=t=>{const d=new Date(t);return d.toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})}
 function leave(){
  view++;readController?.abort()
  memberMode='';replyTo=null;returnReply=0;reveal=false;commentsById.clear()
  root().hidden=true
  root().replaceChildren()
 }
 const draftId=()=>Membership.id()+'-'+(S.thread?'reply-'+S.thread+'-'+(replyTo?.id||0):'post-'+(S.linked||S.channel||''))
 function side(){
  if(isCrew())return '<div class="b-side b-crew-side"><section class="b-box"><h2>크루 찾는 법</h2>'+
   '<ol><li>'+I('Gamepad2',18)+'<div><strong>같은 기종부터 찾기</strong><p>PS5와 Xbox 중 내가 플레이할 기종을 선택하세요.</p></div></li>'+
   '<li>'+I('Clock3',18)+'<div><strong>시간 맞추기</strong><p>한국 시간 기준으로 요일과 시간대를 고르세요. 일정이 유동적이면 ‘시간 협의’를 선택하세요.</p></div></li>'+
   '<li>'+I('Messages',18)+'<div><strong>댓글로 인사하기</strong><p>함께하고 싶은 활동과 가능한 시간을 남겨 보세요. '+crewPrivacy+'</p></div></li></ol></section>'+
   '<section class="b-box"><h2>미리 연습하기</h2>'+
   [['read:drift','CarFront','드리프트 하는 법'],['read:aim','Crosshair','패드 조준 연습']].map(([act,icon,text])=>
    btn(act,I(icon,18)+text+I('ChevronRight',15),'b-crew-practice')).join('')+'</section></div>'
  const guides=['car-girlypop-16','g-curse','g-alien'].map(id=>index.get(id)).filter(Boolean)
  return '<div class="b-side"><div class="b-box"><h2>'+I('MapPinned',18)+'공략에서 이야기하기</h2>'+
   guides.map(g=>button('talk:'+g.id,(picFor(g)?'<img loading="lazy" referrerpolicy="no-referrer" src="'+e(smallPhoto(picFor(g),true))+'" alt="">':'')+
   '<span><small>'+e(g.cat)+'</small>'+e(shortName(g))+'</span>'+I('ChevronRight',16),'b-feature')).join('')+
   btn('nav:guide','모든 공략 보기'+I('ArrowRight',15),'b-quiet')+'</div>'+
   '<div class="b-box b-guide"><h2>'+I('Heart',18)+'함께 쓰는 해금노트</h2><p>공략이나 지도 지점에서 질문을 시작하면 글에 해당 위치가 연결돼요.</p><p>제보할 때는 챕터와 발견 조건을 적어 주세요. 게시판 글은 이용자가 직접 올린 정보예요.</p></div></div>'
 }
 function nickname(){
  return '<div class="b-field">게시할 닉네임<div class="p-nickname">'+I('UserRound',17)+e(identity.nick)+'</div></div>'
 }
 function disclosure(){
  return '<details class="b-terms"><summary>공개 범위와 글 관리</summary><p>닉네임, 프로필 이미지, 레벨과 대표 배지는 글과 댓글에 표시돼요. 닉네임을 누르면 공개 프로필과 작성한 게시글을 볼 수 있어요. 아이디, 실명, 연락처, 외부 링크나 광고는 적지 마세요.</p><p>새 글은 작성한 계정으로 삭제할 수 있어요. 로그인 도입 전에 작성한 글은 그 글을 쓴 사이트와 브라우저에서 관리하세요.</p><p>계정과 게시판 기록은 Supabase에 저장돼요. 비회원 추천과 신고, 이전 글 관리를 위해 무작위 기기 키를 사용해요. 서버는 작성자와 요청 제한을 위한 해시를 저장해요. 로그인 후 저장한 공략과 완료 기록은 본인 계정에 비공개로 동기화돼요.</p></details>'
 }
 const account=()=>Membership.id()?button('me',I('UserRound',15)+'마이페이지','b-quiet b-account'):button('login','로그인','b-quiet b-account')
 const topBack=(title,show=true)=>'<div class="b-head">'+button('back',I('ArrowLeft',19),'b-square','뒤로 가기')+'<h1>'+title+'</h1>'+(show?account():'')+'</div>'
 async function showDiscord(){
  if(!await Membership.discordAvailable())return
  const google=$('memberForm')?.querySelector('[data-board="google"]')
  if(!google||$('discordHint'))return
  google.insertAdjacentHTML('afterend',button('discord',I('Gamepad2',20)+'Discord로 계속하기','ac-discord','','aria-describedby="discordHint googleHint"')+
   '<p id="discordHint">Discord 서버 가입은 선택이에요. 인증된 이메일이 같으면 두 로그인 방법이 한 계정에 연결될 수 있어요.</p>')
 }
 function authForm(){
  showDiscord()
  const signup=memberMode==='signup'
  const purpose=S.profile?'마이페이지를 보려면':S.posting?(isCrew()?'크루를 모집하려면':S.channel==='버그'?'버그를 제보하려면':'글이나 제보를 남기려면'):S.thread?(replyTo?'답글을 남기려면':'댓글을 남기려면'):'커뮤니티에 글을 쓰려면'
  return '<form id="memberForm" method="post" class="b-box b-form b-member" data-mode="'+(signup?'signup':'login')+'">'+
   '<div class="b-member-lead"><span>'+I('Messages',19)+'</span><div><h2>'+(signup?'회원가입':'로그인')+'</h2><p>'+(signup?'가입 후 공개 닉네임을 설정할 수 있어요.':purpose+' 로그인해 주세요. 공략과 게시판은 로그인 없이 볼 수 있어요.')+'</p></div></div>'+
   '<div class="ac-social">'+button('google',Account.googleMark+'Google로 계속하기','ac-google','','aria-describedby="googleHint"')+
   '<p id="googleHint">기존 아이디가 있다면 먼저 아이디로 로그인해 주세요. 간편 로그인으로 새 계정이 생길 수 있어요. Google 연결은 <b>마이페이지 → 계정 관리</b>에서 할 수 있어요. <a href="./privacy.html">개인정보처리방침</a></p>'+
   '<p class="ac-social-error" aria-live="polite" hidden></p></div>'+
   '<div class="ac-or">또는 아이디로 '+(signup?'가입':'로그인')+'</div>'+
   '<label class="b-field">아이디<input name="login" required autocomplete="username" autocapitalize="none" spellcheck="false" autocorrect="off" maxlength="24" placeholder="'+(signup?'영문으로 시작하는 4~24자':'아이디 입력')+'"></label>'+
   (signup?'<p class="b-member-note">영문, 숫자, 밑줄(_)을 쓸 수 있어요. 글에는 별도의 닉네임을 표시해요.</p>':'')+
   '<label class="b-field">비밀번호<input name="password" type="password" required maxlength="64" autocomplete="'+(signup?'new-password':'current-password')+'" placeholder="'+(signup?'10~64자':'비밀번호 입력')+'"></label>'+
   (signup?'<label class="b-field">비밀번호 확인<input name="confirmPassword" type="password" required maxlength="64" autocomplete="new-password" placeholder="비밀번호 다시 입력"></label>'+Account.signupFields():'')+
   '<p class="b-member-error" role="alert" hidden></p><button class="b-primary" type="submit">'+(signup?'가입하고 계속하기':'로그인')+'</button>'+
   (signup?'':button('recovery','아이디 찾기 · 비밀번호 재설정','b-quiet p-recover'))+
   '<div class="b-actions">'+button('cancelLogin','취소','b-quiet')+button(signup?'signin':'signup',signup?'기존 계정으로 로그인':'회원가입','b-switch')+'</div></form>'
 }
 async function authenticate(form){
  if(accountBusy)return
  const submit=form.querySelector('button[type=submit]'),msg=form.querySelector('[role=alert]')
  accountBusy=true;msg.hidden=true;submit.disabled=true
  const text=submit.textContent
  submit.textContent='확인 중…'
  try{
   if(await Membership.enter(form)===false)return
   if(page==='community')toast(form.dataset.mode==='signup'?'가입하고 로그인했어요.':'로그인했어요.')
  }catch(error){
   msg.textContent=error.message;msg.hidden=false
  }finally{accountBusy=false;submit.textContent=text;submit.disabled=false}
 }
 function attachment(){
  const g=index.get(attached)
  if(g)return '<div class="b-attach">'+I('MapPin')+'<span>'+e(label(g))+'</span>'+button('detach',I('X',16),'b-square','연결 해제')+'</div>'
  return '<input id="boardFind" type="search" aria-label="공략 또는 장소 찾기" placeholder="공략 이름이나 지역으로 검색" maxlength="60" autocomplete="off"><div id="boardMatches"></div>'
 }
 const options=(items,value)=>items.map(v=>'<option'+(v===value?' selected':'')+'>'+e(v)+'</option>').join('')
 function crewWrite(d){
  const field=(title,name,items)=>'<label class="b-field">'+title+'<select required name="'+name+'"><option value="">선택해 주세요</option>'+options(items,d[name]||S[name])+'</select></label>'
  return topBack('크루 모집')+'<form class="b-box b-form" id="boardPost">'+nickname()+
   '<div class="b-crew-fields">'+field('기종','console',platforms)+field('접속 시간대 (한국 시간)','hours',hours)+field('플레이 스타일','style',styles)+'</div>'+
   '<label class="b-field">제목<input name="title" minlength="2" maxlength="64" placeholder="주말에 함께 드라이브할 분 구해요" required value="'+e(d.title)+'"></label>'+
   '<label class="b-field">모집 내용<textarea name="body" minlength="5" maxlength="1900" rows="5" required placeholder="보통 몇 시에 만날까요? 하고 싶은 활동과 음성 채팅 여부를 적어 주세요.">'+e(d.body)+'</textarea></label>'+
   '<p class="b-member-note">'+crewPrivacy+'</p>'+disclosure()+
   '<div class="b-actions">'+button('back','취소','b-quiet')+'<button class="b-primary" type="submit">모집 글 올리기</button></div></form>'
 }
 function discordInvite(compact=false){
  const url=window.GTA_DISCORD_INVITE
  if(typeof url!=='string'||!/^https:\/\/(?:discord\.gg\/|discord\.com\/invite\/)[a-zA-Z0-9_-]+\/?$/.test(url))return ''
  const mark='<svg width="23" height="20" viewBox="0 0 24 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M20.3 2.1A19 19 0 0 0 15.6.6l-.6 1.3a17 17 0 0 0-6 0L8.4.6a19 19 0 0 0-4.7 1.5A19.8 19.8 0 0 0 .3 16.4a19 19 0 0 0 5.8 3l1.2-2.1-1.9-1 .5-.4a13.8 13.8 0 0 0 12.2 0l.5.4-1.9 1 1.2 2.1a19 19 0 0 0 5.8-3 19.8 19.8 0 0 0-3.4-14.3ZM8 8a2.2 2.5 0 1 1 0 5 2.2 2.5 0 0 1 0-5Zm8 0a2.2 2.5 0 1 1 0 5 2.2 2.5 0 0 1 0-5Z"/></svg>'
  return '<a class="b-discord-invite" href="'+e(url)+'" target="_blank" rel="noopener noreferrer" aria-label="GTA6 KOREA 디스코드 서버 참여하기 (새 탭)">'+mark+
   (compact?'디스코드 참여하기':'<strong>GTA6 KOREA 디스코드</strong><span>참여하기</span>')+I('ArrowUpRight',16)+'</a>'
 }
 function crewFeed(){
  return '<section class="b-crew-cover"><small>'+I('Radio',16)+'GTA6 온라인 준비</small>'+
   '<h2>같이 할 사람 찾기</h2><p>접속 시간과 취향이 맞는 크루를 찾아<br>댓글로 인사를 나눠 보세요.</p>'+discordInvite(true)+'</section>'+
   '<div class="b-crew-tools"><div role="group" aria-label="기종 선택">'+['',...platforms].map((v,i)=>
    button('platform:'+i,v?(i===1?'PS5':'Xbox'):'전체 기종','',v,'aria-pressed="'+((S.console||'')===v)+'"')).join('')+'</div>'+
   '<select id="boardHours" aria-label="접속 시간대 선택 (한국 시간)"><option value="">전체 시간대</option>'+options(hours,S.hours)+'</select>'+
   button('reload',I('RotateCcw',16),'b-square','새로고침')+'</div>'
 }
 function crewInfo(p){
  // A regular, readable first line doubles as a server-side filter before pagination.
  if(p.guide!==crewKey||p.cat!=='자유')return
  const line=p.body.split('\n',1)[0], parts=line.slice(1,-1).split('] [')
  if(parts.length!==3||line!==crewLabel(parts)||!platforms.includes(parts[0])||!hours.includes(parts[1])||!styles.includes(parts[2]))return
  const icons=['Gamepad2','Clock3','Flag']
  return {body:p.body.slice(line.length+1),tags:'<div class="b-crew-tags">'+parts.map((v,i)=>'<span>'+I(icons[i],15)+e(v)+'</span>').join('')+'</div>'}
 }
 const crewChip='<span class="b-chip" style="--accent:#64e4d3">크루 모집</span>'
 function write(){
  const d=drafts.get(draftId())||{}
  attached=d.guide??S.linked??''
  const hint=S.channel==='버그'?'기종, 게임 버전, 챕터, 문제가 생기기 직전에 한 행동과 반복 여부를 적어 주세요.':'현재 챕터와 상황을 적으면 답변에 도움이 돼요.'
  if(!Membership.id())return topBack(isCrew()?'크루 모집':S.channel==='버그'?'버그 제보':'글쓰기',false)+authForm()
  if(!identity?.nick)return topBack('글쓰기')+MemberProfile.edit(identity||{},true)
  if(isCrew())return crewWrite(d)
  return topBack('글쓰기')+'<form class="b-box b-form" id="boardPost"><div class="b-pair"><label class="b-field">게시판<select name="cat">'+
   topics.map(t=>'<option '+(t===(d.cat||S.channel||'질문')?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'+nickname()+'</div>'+
   '<label class="b-field">제목<input name="title" minlength="2" maxlength="64" placeholder="무엇을 나누고 싶으세요?" required value="'+e(d.title)+'"></label>'+
   '<div class="b-field">관련 공략·지도 지점 (선택)<div id="boardAttachment">'+attachment()+'</div></div>'+
   '<label class="b-field">내용<textarea name="body" minlength="5" maxlength="2000" rows="7" required placeholder="'+hint+'">'+e(d.body)+'</textarea></label>'+
   '<label class="b-check"><input type="checkbox" name="spoiler" '+(d.spoiler?'checked':'')+'>스포일러 포함 · 목록에서 제목과 내용 가리기</label>'+
   disclosure()+'<div class="b-actions">'+button('back','취소','b-quiet')+'<button class="b-primary" type="submit">공개 등록</button></div></form>'
 }
 function feed(){
  const g=index.get(S.linked)
  if(memberMode&&!Membership.id())return topBack('커뮤니티',false)+authForm()
  return '<div class="b-head'+(isCrew()?' b-crew-head':'')+'">'+(g?'':button('back',I('ArrowLeft',19),'b-square b-mobile-back','뒤로 가기'))+
   '<h1>'+(g?'공략 이야기':'커뮤니티')+'</h1>'+(g?button('all','전체 글','b-quiet','전체 게시판'):'')+account()+button('write',I('Plus',18)+(isCrew()?'모집하기':'글쓰기'),'b-primary')+'</div>'+
   (g?place(g.id):'')+
   '<div class="b-tabs" role="group" aria-label="게시판 선택">'+(g?['',...topics]:['','크루',...topics]).map(t=>button('topic:'+t,t==='크루'?I('Gamepad2',16)+'크루 모집':t||'전체','',null,'aria-pressed="'+((S.channel||'')===t)+'"')).join('')+'</div>'+
   (!g&&!S.channel?discordInvite():'')+
   (S.channel==='버그'?btn('nav:bugs',I('FileText')+'공식 수정 내역과 이용자 제보 보기'+I('ChevronRight',15),'b-link'):'')+
   (isCrew()?crewFeed():'<form class="b-tools" id="boardSearch"><div>'+I('Search',18)+'<input type="search" value="'+e(S.q)+'" placeholder="제목, 내용 검색" maxlength="80" id="boardQuery" aria-label="게시글 검색">'+
   '<button type="submit">검색</button></div><select id="boardOrder" aria-label="글 정렬"><option value="new">최신순</option><option value="hot" '+(S.order==='hot'?'selected':'')+'>추천순</option></select>'+
   button('reload',I('RotateCcw',16),'b-square','새로고침')+'</form>')+
   '<div id="boardRows" aria-live="polite"></div>'
 }
 const author=p=>MemberProfile.author(p)+'<time>'+e(date(p.created))+'</time>'
 const moderation=(p,k)=>p.mine?button('delete:'+k+':'+p.id,'삭제','b-quiet'):button('report:'+k+':'+p.id,I('Flag',13)+'신고','b-quiet')
 function preview(p){
  const crew=crewInfo(p)
  return '<article class="b-row p-topic"><div class="b-meta">'+(crew?crewChip:chip(p.cat))+MemberProfile.verified(p.verified)+
   (p.accepted?'<span class="p-verified">'+I('CheckCheck',15)+'해결</span>':'')+author(p)+'</div>'+
   button('thread:'+p.id,'<strong>'+(p.spoiler?I('EyeOff',17)+' 스포일러가 포함된 글입니다':e(p.title))+'</strong>','p-topic-open')+
   (!p.spoiler?(crew?.tags||'')+'<span class="b-summary">'+e(crew?.body??p.body)+'</span>':'')+
   '<span class="b-stats">'+(!p.spoiler&&index.has(p.guide)?'<span>'+I('MapPin',14)+e(shortName(index.get(p.guide)))+'</span>':'')+
   '<span>'+I('Heart',14)+'추천 '+p.votes+'</span><span>'+I('Messages',14)+'댓글 '+p.replies+'</span></span></article>'
 }
 function accepted(p,c){
  if(c.accepted)return '<span class="p-verified">'+I('BadgeCheck',16)+'채택된 답변</span>'
  if(!p.accepted&&p.cat==='질문'&&p.member?.id&&p.member.id===identity?.id&&!c.parent&&c.member?.id&&c.member.id!==p.member.id)
   return button('accept:'+c.id,I('Check',15)+'답변 채택','b-quiet p-accept')
  return ''
 }
 function thread({post:p,comments}){
  commentsById=new Map(comments.map(c=>[c.id,c]))
  if(returnReply){
   const target=commentsById.get(returnReply)
   returnReply=0
   if(p.id===S.thread&&target&&!target.deleted&&!target.parent&&Membership.id())replyTo=target
  }
  if(replyTo&&(!commentsById.has(replyTo.id)||commentsById.get(replyTo.id).deleted))replyTo=null
  const count=comments.filter(c=>!c.deleted).length
  if(p.spoiler&&!reveal&&!p.mine)return '<div class="b-box b-empty">'+I('EyeOff',30)+'<h2>스포일러가 포함된 글이에요.</h2>'+button('reveal','내용 확인하기','b-primary')+'</div>'
  const crew=crewInfo(p)
  return '<article class="b-box b-article"><div class="b-meta">'+(crew?crewChip:chip(p.cat))+MemberProfile.verified(p.verified)+author(p)+moderation(p,'post')+'</div><h2>'+e(p.title)+'</h2>'+
   (crew?.tags||place(p.guide))+'<p class="b-content">'+e(crew?.body??p.body)+'</p>'+
   (crew?button('topic:크루',I('Gamepad2',17)+'크루 모집 글 더 보기'+I('ChevronRight',15),'b-link'):'')+'<div class="b-actions">'+
   (p.mine?'<span class="b-quiet">추천 '+p.votes+'</span>':button('vote',I('Heart',16)+'추천 '+p.votes,'b-react',null,'aria-pressed="'+p.liked+'"'))+
   button('share',I('ExternalLink',15)+'주소 복사','b-quiet')+'</div></article>'+
   '<div class="b-box b-comments"><h2>댓글 <b>'+count+'</b></h2>'+
   (crew?'<p class="b-crew-advice">함께하고 싶다면 가능한 시간을 댓글로 알려 주세요. '+crewPrivacy+'</p>':'')+
   comments.map(c=>c.deleted?'<p class="b-removed">삭제되었거나 볼 수 없는 댓글입니다.</p>':
    '<div id="comment-'+c.id+'" class="b-comment'+(c.parent?' b-child':c.accepted?' p-accepted':'')+'"><div class="b-meta">'+(c.parent?'<span class="b-arrow">↳ 답글</span>':'')+
    author(c)+moderation(c,'comment')+'</div><p class="b-content">'+e(c.body)+'</p>'+
    '<div class="p-comment-actions">'+(!c.parent&&count<100?button('reply:'+c.id,'답글','b-quiet b-answer',c.nick+'님에게 답글 쓰기'):'')+accepted(p,c)+'</div></div>').join('')+
   (count>=100?'<p>댓글이 100개에 도달했어요.</p>':'<div id="replyBox">'+replyForm()+'</div>')+'</div>'
 }
 function replyForm(){
  const d=drafts.get(draftId())||{}
  const context=replyTo?'<div class="b-reply-target"><strong>'+e(replyTo.nick)+'님에게 답글</strong>'+button('cancelReply','취소','b-quiet')+'</div>':''
  if(!Membership.id())return context+(memberMode?authForm():button('login',I('Messages',16)+'로그인하고 댓글 쓰기','b-react b-comment-login'))
  if(!identity?.nick)return context+MemberProfile.edit(identity||{},true)
  const kind=replyTo?'답글':'댓글'
  return context+'<form class="b-form" id="boardComment">'+nickname()+'<label class="b-field">'+kind+'<textarea name="body" rows="3" maxlength="500" required placeholder="답변이나 확인한 내용을 남겨 주세요.">'+e(d.body)+'</textarea></label>'+disclosure()+'<div class="b-actions"><button class="b-primary" type="submit">'+kind+' 등록</button></div></form>'
 }
 function showComposer(){
  const box=$('replyBox')
  if(!box)return
  box.innerHTML=replyForm()
  box.scrollIntoView({block:'center'})
  box.querySelector('textarea,input[name=login],input[name=nick]')?.focus({preventScroll:true})
 }
 function paging(more){
  return '<div class="b-paging">'+(S.offset?button('prev',I('ChevronLeft',14)+'이전'):'')+(more?button('next','다음'+I('ChevronRight',14)):'')+'</div>'
 }
 function empty(){
  if(isCrew()){
   const selected=S.console||S.hours||S.offset
   return '<div class="b-box b-empty b-crew-empty">'+I(selected?'Search':'Gamepad2',32)+
    (selected?'<h2>조건에 맞는 모집 글이 없어요</h2>'+button('reset','모든 모집 글 보기','b-react'):
     '<h2>아직 모집 글이 없어요</h2><p>기종과 주로 게임하는 시간을 알려 주세요.</p>'+button('write','첫 크루 모집하기'+I('ArrowRight',15),'b-react'))+'</div>'
  }
  const filter=S.q||S.offset
  return '<div class="b-box b-empty">'+I(filter?'Search':'Messages',30)+'<h2>'+(filter?'일치하는 글이 없어요':'아직 올라온 글이 없어요')+'</h2>'+
   (filter?button('reset','검색 초기화','b-react'):'<p>'+(S.linked?'이 공략에서 막힌 부분이나 새로 발견한 내용을 알려 주세요.':'궁금한 점이나 나만 아는 팁을 남겨 보세요.')+'</p>'+button('write','첫 글 쓰기'+I('ArrowRight',15),'b-react'))+'</div>'
 }
 async function load(top=0,anchor=false){
  const seq=++view, rows=$('boardRows')
  if(!rows)return
  if(!anchor&&top!==null)rows.innerHTML='<p class="b-wait" role="status">글을 불러오는 중…</p>'
  try{
   const scope=isCrew()?{cat:'자유',guide:crewKey,q:crewLabel([S.console,S.hours])}:{cat:S.channel||'',q:S.q,guide:S.linked||''}
   const data=S.thread?await call('thread',{id:S.thread}):await call('list',{...scope,sort:S.order||'new',offset:S.offset||0})
   if(seq!==view)return
   identity=data.me||null
   rows.innerHTML=S.thread?thread(data):data.posts.length?data.posts.map(preview).join('')+paging(data.more):empty()
   if(!S.thread&&Membership.id()&&!identity?.nick)
    rows.insertAdjacentHTML('afterbegin',button('me',I('UserRound',17)+'글쓰기 전에 공개 닉네임을 설정해 주세요.'+I('ChevronRight',16),'b-link p-nudge'))
   if(top!==null)root().scrollTop=top
   if(typeof anchor==='number'||S.focusComment){
    const id=typeof anchor==='number'?anchor:S.focusComment
    if($('comment-'+id)){$('comment-'+id).scrollIntoView({block:'center'});delete S.focusComment}
   }
   else if(replyTo)$('replyBox')?.scrollIntoView({block:'center'})
  }catch(err){
   if(seq!==view)return
   rows.innerHTML='<div class="b-box b-empty">'+I('Info',24)+'<h2>'+e(err.message)+'</h2>'+button('reload','다시 시도','b-react')+button('all','전체 게시판','b-quiet')+'</div>'
  }
 }
 function render(top=S.boardTop||0){
  const turn=++view
  root().hidden=false
  members().then(async()=>{
   if(turn!==view||page!=='community')return
   if(S.profile&&(Membership.id()||S.profile!=='me')){
    root().innerHTML='<div id="profilePage" class="p-wrap"></div>'
    return MemberProfile.render($('profilePage'),S.profile,top)
   }
   if(S.posting&&Membership.id()){
    root().innerHTML='<p class="b-wait" role="status">프로필을 불러오는 중…</p>'
    try{
     const data=await MemberProfile.rpc('me')
     if(turn!==view)return
     identity=data.profile
    }catch(error){
     if(turn===view)root().innerHTML='<div class="b-wrap"><div class="b-main">'+topBack('글쓰기')+'<div class="b-box b-empty"><h2>'+e(error.message)+'</h2>'+button('reload','다시 시도','b-react')+'</div></div></div>'
     return
    }
   }
   root().innerHTML='<div class="b-wrap"><div class="b-main">'+(S.profile?topBack('마이페이지',false)+authForm():S.posting?write():S.thread?topBack('게시글')+'<div id="boardRows"></div>':feed())+'</div>'+side()+'</div>'
   root().scrollTop=top
   if(!S.posting&&$('boardRows'))load(top)
  })
 }
 function reload(){if(S.posting||S.profile)render();else load()}
 function search(q){
  // Preserve the input, keyboard, and scroll position while results arrive.
  S.q=q;S.offset=0;S.boardTop=root().scrollTop
  checkpoint();return load(null)
 }
 function filter(params){
  S.offset=0;S.boardTop=0;Object.assign(S,params)
  root().scrollTop=0
  checkpoint();render()
 }
 function draft(form){
  if(!form||!['boardPost','boardComment'].includes(form.id))return
  const d=Object.fromEntries(new FormData(form))
  d.guide=attached;d.spoiler=!!d.spoiler;drafts.set(draftId(),d)
 }
 function changeLink(id){
  attached=id
  $('boardAttachment').innerHTML=attachment()
  draft($('boardPost'))
  if(!id)$('boardFind').focus()
 }
 root().addEventListener('input',ev=>{
  const input=ev.target
  draft(input.form)
  if(input.id==='boardFind'){
   const q=norm(input.value.trim())
   const choices=[]
   if(q)for(const g of all){
    if(norm([label(g),g.en,g.place].join(' ')).includes(q))choices.push(g)
    if(choices.length===7)break
   }
   $('boardMatches').innerHTML=!q?'':choices.length?choices.map(g=>button('attach:'+g.id,e(label(g)),'b-match')).join(''):'<p>일치하는 공략이 없어요.</p>'
  }else if(input.id==='boardQuery'&&!input.value&&S.q&&!ev.isComposing)search('')
 })
 root().addEventListener('keydown',ev=>{
  // Enter in the optional guide lookup must never submit the surrounding post.
  if(ev.target.id==='boardFind'&&ev.key==='Enter'&&!ev.isComposing)ev.preventDefault()
 })
 root().addEventListener('change',ev=>{
  if(ev.target.id==='boardOrder')filter({order:ev.target.value,q:$('boardQuery').value.trim()})
  if(ev.target.id==='boardHours')filter({hours:ev.target.value})
 })
 root().addEventListener('submit',async ev=>{
  ev.preventDefault()
  const form=ev.target
  if(form.id==='boardSearch')return search($('boardQuery').value.trim())
  if(form.id==='memberForm')return authenticate(form)
  if(form.id==='profileEdit'&&Membership.id()){
   const updated=await MemberProfile.saveName(form)
   if(!updated||!form.isConnected)return
   identity=updated
   if(S.thread)return showComposer()
   return render(0)
  }
  if(!['boardPost','boardComment'].includes(form.id)||!Membership.id()||form.dataset.busy)return
  const post=form.id==='boardPost', id=draftId(), data=Object.fromEntries(new FormData(form)), seq=view
  const submit=form.querySelector('[type=submit]')
  data.nick=identity?.nick||'';data.body=data.body.trim()
  if(post)Object.assign(data,{guide:attached,spoiler:!!data.spoiler,title:data.title.trim()})
  else {data.id=S.thread;if(replyTo)data.parent=replyTo.id}
  if(!data.nick||!data.body)return toast('닉네임과 내용을 입력해 주세요.')
  if(data.nick.toLowerCase().replaceAll(' ','')===Membership.login())return toast('아이디를 보호하기 위해 다른 닉네임을 적어 주세요.')
  if(post&&(data.title.length<2||data.body.length<5))return toast('제목은 2자, 내용은 5자 이상 입력해 주세요.')
  if(post&&isCrew()){
   const tags=[data.console,data.hours,data.style]
   if(!platforms.includes(data.console)||!hours.includes(data.hours)||!styles.includes(data.style))return toast('기종, 시간대와 플레이 스타일을 골라 주세요.')
   Object.assign(data,{cat:'자유',guide:crewKey,body:crewLabel(tags)+'\n'+data.body})
   delete data.console;delete data.hours;delete data.style
  }
  form.dataset.busy='true';submit.disabled=true
  try{
   const result=await call(post?'post':'comment',data)
   drafts.delete(id)
   if(view!==seq)return
   if(post){
    showPage('community',{thread:result.id});commit()
    toast('글을 등록했어요.')
   }else {replyTo=null;await load(root().scrollTop,result.id)}
  }catch(err){if(view===seq)toast(err.message)}
  finally{submit.disabled=false;delete form.dataset.busy}
 })
 root().addEventListener('click',async ev=>{
  const b=ev.target.closest('[data-board]')
  if(!b||b.disabled)return
  const [cmd,val,num]=b.dataset.board.split(':')
  if(cmd==='me')return nav({profile:'me'})
  if(cmd==='member')return nav({profile:val===identity?.id?'me':val})
  if(cmd==='google'||cmd==='discord'){
   if(accountBusy)return
   const msg=b.closest('.ac-social').querySelector('.ac-social-error')
   accountBusy=true;b.disabled=true;msg.hidden=true
   b.setAttribute('aria-busy','true')
   try{await (cmd==='discord'?Membership.discord():Membership.google())}
   catch(error){msg.textContent=error.message||'로그인을 시작하지 못했어요. 다시 시도해 주세요.';msg.hidden=false}
   finally{accountBusy=false;b.disabled=false;b.removeAttribute('aria-busy')}
   return
  }
  if(cmd==='recovery')return Account.recover()
  if(cmd==='security')return Account.security()
  if(cmd==='accept'){
   if(!confirm('이 답변을 채택할까요? 질문 하나에 답변 한 개만 채택할 수 있어요.'))return
   const seq=view
   b.disabled=true
   try{
    await MemberProfile.rpc('accept',{post:S.thread,comment:+val})
    if(view===seq){toast('답변을 채택했어요.');await load(root().scrollTop,true)}
   }catch(error){if(view===seq)toast(error.message)}
   finally{b.disabled=false}
   return
  }
  if(cmd==='logout'){
   b.disabled=true
   try{await Membership.end();toast('로그아웃했어요.')}catch(err){toast(err.message)}finally{b.disabled=false}
   return
  }
  if(cmd==='reply'||cmd==='cancelReply'){
   const selected=cmd==='reply'?commentsById.get(+val):null
   if(cmd==='reply'&&(!selected||selected.parent||selected.deleted))return
   draft($('boardComment'));replyTo=selected
   memberMode=!Membership.id()&&selected?'login':''
   return showComposer()
  }
  if(['login','signup','signin','cancelLogin'].includes(cmd)){
   if(accountBusy)return
   if(cmd==='cancelLogin'){
    if(S.posting||S.profile)return back()
    memberMode='';replyTo=null
   }else memberMode=cmd==='signup'?'signup':'login'
   if(S.thread&&$('replyBox'))return showComposer()
   if(S.thread&&memberMode){
    root().querySelector('.b-main').innerHTML=topBack('게시글',false)+authForm()
    root().scrollTop=0
    return
   }
   if(S.posting||$('memberForm')&&memberMode){
    const old=$('memberForm')
    if(old){
     const login=old.elements.login.value
     old.outerHTML=authForm()
     $('memberForm').elements.login.value=login
     $('memberForm').elements.login.focus()
     return
    }
   }
   return render()
  }
  if(cmd==='topic'&&(val==='크루'||isCrew()))return nav({channel:val})
  if(cmd==='platform')return filter({console:platforms[+val-1]||''})
  if(cmd==='topic')return filter({channel:val,q:$('boardQuery').value.trim()})
  if(cmd==='reset'&&isCrew())return filter({console:'',hours:''})
  if(cmd==='reset')return filter({q:'',channel:''})
  if(cmd==='prev'||cmd==='next')return filter({offset:Math.max(0,(S.offset||0)+(cmd==='prev'?-20:20))})
  if(cmd==='reload')return reload()
  if(cmd==='back')return back()
  if(cmd==='all')return nav()
  if(cmd==='link')return openLinkedGuide(val)
  if(cmd==='talk')return nav({linked:val})
  if(cmd==='write')return nav({posting:true,linked:S.linked,channel:S.channel,console:S.console,hours:S.hours})
  if(cmd==='thread')return nav({thread:+val,...(num?{focusComment:+num}:{})})
  if(cmd==='reveal'){reveal=true;return load()}
  if(cmd==='attach'||cmd==='detach')return changeLink(val||'')
  if(cmd==='share'){
   const url=location.origin+location.pathname+'#'+fragment()
   try{await navigator.clipboard.writeText(url);toast('글 주소를 복사했어요.')}
   catch{window.prompt('글 주소를 복사해 주세요.',url)}
   return
  }
  if(cmd==='delete'&&!confirm(val==='post'?'글과 달린 댓글을 모두 삭제할까요?':'댓글을 삭제할까요?'))return
  if(cmd==='report'&&!confirm('스팸, 비방, 개인정보 노출 등의 사유로 운영자에게 신고할까요?'))return
  const seq=view
  b.disabled=true
  try{
   await call(cmd,{id:num?+num:S.thread,kind:val})
   if(seq!==view)return
   if(cmd==='report')return toast('신고를 접수했어요.')
   if(cmd==='delete'&&val==='post'){drafts.delete(draftId());back();return}
   await load(root().scrollTop,true)
  }catch(err){if(view===seq)toast(err.message)}
  finally{b.disabled=false}
 })
 return {render,route,fragment,leave,guideButton,reload,members,loginContext,resumeLogin,connection:()=>({base:api.split('/rest/')[0],key:publishable})}
})()
