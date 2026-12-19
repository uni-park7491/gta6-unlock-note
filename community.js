// Korean community. Only send community data, never the local guide checklist.
const Board=(()=>{
 'use strict'
 const api='https://arcsafkmruuosbsbpwwt.supabase.co/rest/v1/rpc/community'
 const publishable='sb_publishable_O-NDYr0yzr0yA1AyJyZDeA_i0Dub7qs'
 const topics=['질문','꿀팁','위치 제보','차량','버그','자유']
 const tints=['#8fc5ff','#ffd272','#65e6c0','#71dce8','#ff947d','#caa1ff']
 const root=()=>document.getElementById('community')
 const key='unlock-community-device-v1'
 const nickKey='unlock-community-name-v1'
 const shortName=g=>g.localName||g.title
 const label=g=>[shortName(g),g.region,g.chapter?g.chapter+'챕터':''].filter(Boolean).join(' · ')
 const drafts=new Map()
 let view=0, attached='', reveal=false, readController
 let memberMode='',replyTo=null,commentsById=new Map(),accountBusy=false
 const nameKey=()=>nickKey+'-'+Membership.id()
 const nick=()=>{try{return localStorage.getItem(nameKey())||''}catch{return ''}}
 const members=()=>Membership.open(api.split('/rest/')[0],publishable,accountChange)
 function accountChange(before){
  if(before){drafts.clear();replyTo=null}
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
  if(hash==='community-bugs')return {channel:'버그'}
  if(hash==='community-bugs-write')return {channel:'버그',posting:true}
  const thread=/^community-([1-9]\d{0,8})$/.exec(hash)
  if(thread)return {thread:+thread[1]}
  const topic=/^community-guide-(.+)$/.exec(hash)
  if(topic&&index.has(topic[1]))return {linked:topic[1]}
  if(hash==='community-write')return {posting:true}
 }
 const fragment=()=>S.posting?(S.channel==='버그'?'community-bugs-write':'community-write'):S.thread?'community-'+S.thread:S.linked?'community-guide-'+S.linked:S.channel==='버그'?'community-bugs':'community'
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
  memberMode='';replyTo=null;reveal=false;commentsById.clear()
  root().hidden=true
  root().replaceChildren()
 }
 const draftId=()=>Membership.id()+'-'+(S.thread?'reply-'+S.thread+'-'+(replyTo?.id||0):'post-'+(S.linked||S.channel||''))
 function side(){
  const guides=['car-girlypop-16','g-curse','g-alien'].map(id=>index.get(id)).filter(Boolean)
  return '<div class="b-side"><div class="b-box"><h2>'+I('MapPinned',18)+'공략에서 이야기하기</h2>'+
   guides.map(g=>button('talk:'+g.id,(picFor(g)?'<img loading="lazy" referrerpolicy="no-referrer" src="'+e(smallPhoto(picFor(g),true))+'" alt="">':'')+
   '<span><small>'+e(g.cat)+'</small>'+e(shortName(g))+'</span>'+I('ChevronRight',16),'b-feature')).join('')+
   btn('nav:guide','모든 공략 보기'+I('ArrowRight',15),'b-quiet')+'</div>'+
   '<div class="b-box b-guide"><h2>'+I('Heart',18)+'함께 쓰는 해금노트</h2><p>공략이나 지도 지점에서 질문을 시작하면 글에 해당 위치가 연결돼요.</p><p>제보할 때는 챕터와 발견 조건을 적어 주세요. 게시판 글은 이용자가 직접 올린 정보예요.</p></div></div>'
 }
 function nickname(d){
  return '<label class="b-field">닉네임<input name="nick" value="'+e(d.nick??nick())+'" required minlength="2" maxlength="12" autocomplete="off" placeholder="닉네임 2~12자"></label>'
 }
 function disclosure(){
  return '<details class="b-terms"><summary>공개 범위와 글 관리</summary><p>게시글과 댓글, 답글에는 입력한 닉네임만 표시돼요. 닉네임은 중복될 수 있어요. 아이디, 실명, 연락처, 외부 링크나 광고는 적지 마세요.</p><p>새 글은 작성한 계정으로 삭제할 수 있어요. 로그인 도입 전에 작성한 글은 그 글을 쓴 사이트와 브라우저에서 관리하세요.</p><p>계정과 게시판 기록은 Supabase에 저장돼요. 비회원 추천과 신고, 이전 글 관리를 위해 무작위 기기 키를 사용해요. 서버는 작성자와 요청 제한을 위한 해시를 저장해요. 완료 기록과 보관함은 따로 유지돼요.</p></details>'
 }
 const account=()=>Membership.id()?button('logout','로그아웃','b-quiet b-account'):button('login','로그인','b-quiet b-account')
 const topBack=(title,show=true)=>'<div class="b-head">'+button('back',I('ArrowLeft',19),'b-square','뒤로 가기')+'<h1>'+title+'</h1>'+(show?account():'')+'</div>'
 function authForm(){
  const signup=memberMode==='signup'
  const purpose=S.posting?(S.channel==='버그'?'버그를 제보하려면':'글이나 제보를 남기려면'):S.thread?(replyTo?'답글을 남기려면':'댓글을 남기려면'):'커뮤니티에 글을 쓰려면'
  return '<form id="memberForm" method="post" class="b-box b-form b-member" data-mode="'+(signup?'signup':'login')+'">'+
   '<div class="b-member-lead"><span>'+I('Messages',19)+'</span><div><h2>'+(signup?'회원가입':'로그인')+'</h2><p>'+(signup?'이메일 없이 아이디와 비밀번호로 가입해요.':purpose+' 로그인해 주세요. 읽기만 할 때는 필요 없어요.')+'</p></div></div>'+
   '<label class="b-field">아이디<input name="login" required autocomplete="username" autocapitalize="none" spellcheck="false" autocorrect="off" maxlength="24" placeholder="'+(signup?'영문으로 시작하는 4~24자':'아이디 입력')+'"></label>'+
   (signup?'<p class="b-member-note">영문, 숫자, 밑줄(_)을 쓸 수 있어요. 글에는 별도의 닉네임을 표시해요.</p>':'')+
   '<label class="b-field">비밀번호<input name="password" type="password" required maxlength="64" autocomplete="'+(signup?'new-password':'current-password')+'" placeholder="'+(signup?'10~64자':'비밀번호 입력')+'"></label>'+
   (signup?'<label class="b-field">비밀번호 확인<input name="confirmPassword" type="password" required maxlength="64" autocomplete="new-password" placeholder="비밀번호 다시 입력"></label><p class="b-member-note">이메일과 전화번호를 받지 않아 비밀번호를 잊으면 복구할 수 없어요. 기기의 암호 관리자에 저장해 주세요.</p>':'')+
   '<p class="b-member-error" role="alert" hidden></p><button class="b-primary" type="submit">'+(signup?'가입하고 계속하기':'로그인')+'</button>'+
   '<div class="b-actions">'+button('cancelLogin','취소','b-quiet')+button(signup?'signin':'signup',signup?'기존 계정으로 로그인':'회원가입','b-switch')+'</div></form>'
 }
 async function authenticate(form){
  if(accountBusy)return
  const submit=form.querySelector('button[type=submit]'),msg=form.querySelector('[role=alert]')
  accountBusy=true;msg.hidden=true;submit.disabled=true
  const text=submit.textContent
  submit.textContent='확인 중…'
  try{
   await Membership.enter(form)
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
 function write(){
  const d=drafts.get(draftId())||{}
  attached=d.guide??S.linked??''
  const hint=S.channel==='버그'?'기종, 게임 버전, 챕터, 문제가 생기기 직전에 한 행동과 반복 여부를 적어 주세요.':'현재 챕터와 상황을 적으면 답변에 도움이 돼요.'
  if(!Membership.id())return topBack(S.channel==='버그'?'버그 제보':'글쓰기',false)+authForm()
  return topBack('글쓰기')+'<form class="b-box b-form" id="boardPost"><div class="b-pair"><label class="b-field">게시판<select name="cat">'+
   topics.map(t=>'<option '+(t===(d.cat||S.channel||'질문')?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'+nickname(d)+'</div>'+
   '<label class="b-field">제목<input name="title" minlength="2" maxlength="64" placeholder="무엇을 나누고 싶으세요?" required value="'+e(d.title)+'"></label>'+
   '<div class="b-field">관련 공략·지도 지점 (선택)<div id="boardAttachment">'+attachment()+'</div></div>'+
   '<label class="b-field">내용<textarea name="body" minlength="5" maxlength="2000" rows="7" required placeholder="'+hint+'">'+e(d.body)+'</textarea></label>'+
   '<label class="b-check"><input type="checkbox" name="spoiler" '+(d.spoiler?'checked':'')+'>스포일러 포함 · 목록에서 제목과 내용 가리기</label>'+
   disclosure()+'<div class="b-actions">'+button('back','취소','b-quiet')+'<button class="b-primary" type="submit">공개 등록</button></div></form>'
 }
 function feed(){
  const g=index.get(S.linked)
  if(memberMode&&!Membership.id())return topBack('커뮤니티',false)+authForm()
  return '<div class="b-head">'+(g?'':button('back',I('ArrowLeft',19),'b-square b-mobile-back','뒤로 가기'))+
   '<h1>'+(g?'공략 이야기':'커뮤니티')+'</h1>'+(g?button('all','전체 글','b-quiet','전체 게시판'):'')+account()+button('write',I('Plus',18)+'글쓰기','b-primary')+'</div>'+
   (g?place(g.id):'')+
   '<div class="b-tabs" role="group" aria-label="게시판 선택">'+['',...topics].map(t=>button('topic:'+t,t||'전체','',null,'aria-pressed="'+((S.channel||'')===t)+'"')).join('')+'</div>'+
   (S.channel==='버그'?btn('nav:bugs',I('FileText')+'공식 수정 내역과 이용자 제보 보기'+I('ChevronRight',15),'b-link'):'')+
   '<form class="b-tools" id="boardSearch"><div>'+I('Search',18)+'<input type="search" value="'+e(S.q)+'" placeholder="제목, 내용 검색" maxlength="80" id="boardQuery" aria-label="게시글 검색">'+
   '<button type="submit">검색</button></div><select id="boardOrder" aria-label="글 정렬"><option value="new">최신순</option><option value="hot" '+(S.order==='hot'?'selected':'')+'>추천순</option></select>'+
   button('reload',I('RotateCcw',16),'b-square','새로고침')+'</form>'+
   '<div id="boardRows" aria-live="polite"></div>'
 }
 const author=p=>'<span>'+e(p.nick)+(p.mine?' <b>나</b>':'')+'</span><time>'+e(date(p.created))+'</time>'
 const moderation=(p,k)=>p.mine?button('delete:'+k+':'+p.id,'삭제','b-quiet'):button('report:'+k+':'+p.id,I('Flag',13)+'신고','b-quiet')
 function preview(p){
  return button('thread:'+p.id,'<span class="b-meta">'+chip(p.cat)+author(p)+'</span><strong>'+(p.spoiler?I('EyeOff',17)+' 스포일러가 포함된 글입니다':e(p.title))+
   '</strong>'+(!p.spoiler?'<span class="b-summary">'+e(p.body)+'</span>':'')+
   '<span class="b-stats">'+(!p.spoiler&&index.has(p.guide)?'<span>'+I('MapPin',14)+e(shortName(index.get(p.guide)))+'</span>':'')+
   '<span>'+I('Heart',14)+'추천 '+p.votes+'</span><span>'+I('Messages',14)+'댓글 '+p.replies+'</span></span>','b-row')
 }
 function thread({post:p,comments}){
  commentsById=new Map(comments.map(c=>[c.id,c]))
  if(replyTo&&(!commentsById.has(replyTo.id)||commentsById.get(replyTo.id).deleted))replyTo=null
  const count=comments.filter(c=>!c.deleted).length
  if(p.spoiler&&!reveal&&!p.mine)return '<div class="b-box b-empty">'+I('EyeOff',30)+'<h2>스포일러가 포함된 글이에요.</h2>'+button('reveal','내용 확인하기','b-primary')+'</div>'
  return '<article class="b-box b-article"><div class="b-meta">'+chip(p.cat)+author(p)+moderation(p,'post')+'</div><h2>'+e(p.title)+'</h2>'+
   place(p.guide)+'<p class="b-content">'+e(p.body)+'</p><div class="b-actions">'+
   (p.mine?'<span class="b-quiet">추천 '+p.votes+'</span>':button('vote',I('Heart',16)+'추천 '+p.votes,'b-react',null,'aria-pressed="'+p.liked+'"'))+
   button('share',I('ExternalLink',15)+'주소 복사','b-quiet')+'</div></article>'+
   '<div class="b-box b-comments"><h2>댓글 <b>'+count+'</b></h2>'+
   comments.map(c=>c.deleted?'<p class="b-removed">삭제되었거나 볼 수 없는 댓글입니다.</p>':
    '<div id="comment-'+c.id+'" class="b-comment'+(c.parent?' b-child':'')+'"><div class="b-meta">'+(c.parent?'<span class="b-arrow">↳ 답글</span>':'')+
    author(c)+moderation(c,'comment')+'</div><p class="b-content">'+e(c.body)+'</p>'+
    (!c.parent&&count<100?button('reply:'+c.id,'답글','b-quiet b-answer',c.nick+'님에게 답글 쓰기'):'')+'</div>').join('')+
   (count>=100?'<p>댓글이 100개에 도달했어요.</p>':'<div id="replyBox">'+replyForm()+'</div>')+'</div>'
 }
 function replyForm(){
  const d=drafts.get(draftId())||{}
  const context=replyTo?'<div class="b-reply-target"><strong>'+e(replyTo.nick)+'님에게 답글</strong>'+button('cancelReply','취소','b-quiet')+'</div>':''
  if(!Membership.id())return context+(memberMode?authForm():button('login',I('Messages',16)+'로그인하고 댓글 쓰기','b-react b-comment-login'))
  const kind=replyTo?'답글':'댓글'
  return context+'<form class="b-form" id="boardComment">'+nickname(d)+'<label class="b-field">'+kind+'<textarea name="body" rows="3" maxlength="500" required placeholder="답변이나 확인한 내용을 남겨 주세요.">'+e(d.body)+'</textarea></label>'+disclosure()+'<div class="b-actions"><button class="b-primary" type="submit">'+kind+' 등록</button></div></form>'
 }
 function showComposer(){
  const box=$('replyBox')
  if(!box)return
  box.innerHTML=replyForm()
  box.scrollIntoView({block:'center'})
  box.querySelector('textarea,input[name=login]')?.focus({preventScroll:true})
 }
 function paging(more){
  return '<div class="b-paging">'+(S.offset?button('prev',I('ChevronLeft',14)+'이전'):'')+(more?button('next','다음'+I('ChevronRight',14)):'')+'</div>'
 }
 function empty(){
  const filter=S.q||S.offset
  return '<div class="b-box b-empty">'+I(filter?'Search':'Messages',30)+'<h2>'+(filter?'일치하는 글이 없어요':'아직 올라온 글이 없어요')+'</h2>'+
   (filter?button('reset','검색 초기화','b-react'):'<p>'+(S.linked?'이 공략에서 막힌 부분이나 새로 발견한 내용을 알려 주세요.':'궁금한 점이나 나만 아는 팁을 남겨 보세요.')+'</p>'+button('write','첫 글 쓰기'+I('ArrowRight',15),'b-react'))+'</div>'
 }
 async function load(top=0,anchor=false){
  const seq=++view, rows=$('boardRows')
  if(!rows)return
  if(!anchor)rows.innerHTML='<p class="b-wait" role="status">글을 불러오는 중…</p>'
  try{
   const data=S.thread?await call('thread',{id:S.thread}):await call('list',{cat:S.channel||'',q:S.q,guide:S.linked||'',sort:S.order||'new',offset:S.offset||0})
   if(seq!==view)return
   rows.innerHTML=S.thread?thread(data):data.posts.length?data.posts.map(preview).join('')+paging(data.more):empty()
   root().scrollTop=top
   if(typeof anchor==='number')$('comment-'+anchor)?.scrollIntoView({block:'center'})
   else if(replyTo)$('replyBox')?.scrollIntoView({block:'center'})
  }catch(err){
   if(seq!==view)return
   rows.innerHTML='<div class="b-box b-empty">'+I('Info',24)+'<h2>'+e(err.message)+'</h2>'+button('reload','다시 시도','b-react')+button('all','전체 게시판','b-quiet')+'</div>'
  }
 }
 function render(top=S.boardTop||0){
  const turn=++view
  root().hidden=false
  members().then(()=>{
   if(turn!==view||page!=='community')return
   root().innerHTML='<div class="b-wrap"><div class="b-main">'+(S.posting?write():S.thread?topBack('게시글')+'<div id="boardRows"></div>':feed())+'</div>'+side()+'</div>'
   root().scrollTop=top
   if(!S.posting&&$('boardRows'))load(top)
  })
 }
 function reload(){if(!S.posting)load()}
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
  }else if(input.id==='boardQuery'&&!input.value&&S.q){
   S.q='';S.offset=0;S.boardTop=0;checkpoint();load()
  }
 })
 root().addEventListener('change',ev=>{if(ev.target.id==='boardOrder')filter({order:ev.target.value,q:$('boardQuery').value.trim()})})
 root().addEventListener('submit',async ev=>{
  ev.preventDefault()
  const form=ev.target
  if(form.id==='boardSearch')return filter({q:$('boardQuery').value.trim()})
  if(form.id==='memberForm')return authenticate(form)
  if(!['boardPost','boardComment'].includes(form.id)||!Membership.id()||form.dataset.busy)return
  const post=form.id==='boardPost', id=draftId(), data=Object.fromEntries(new FormData(form)), seq=view
  const submit=form.querySelector('[type=submit]')
  data.nick=data.nick.trim();data.body=data.body.trim()
  if(post)Object.assign(data,{guide:attached,spoiler:!!data.spoiler,title:data.title.trim()})
  else {data.id=S.thread;if(replyTo)data.parent=replyTo.id}
  if(!data.nick||!data.body)return toast('닉네임과 내용을 입력해 주세요.')
  if(data.nick.toLowerCase().replaceAll(' ','')===Membership.login())return toast('아이디를 보호하기 위해 다른 닉네임을 적어 주세요.')
  if(post&&(data.title.length<2||data.body.length<5))return toast('제목은 2자, 내용은 5자 이상 입력해 주세요.')
  form.dataset.busy='true';submit.disabled=true
  try{
   const result=await call(post?'post':'comment',data)
   drafts.delete(id)
   if(view!==seq)return
   try{localStorage.setItem(nameKey(),data.nick)}catch{}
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
    if(S.posting)return back()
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
  if(cmd==='topic')return filter({channel:val,q:$('boardQuery').value.trim()})
  if(cmd==='reset')return filter({q:'',channel:''})
  if(cmd==='prev'||cmd==='next')return filter({offset:Math.max(0,(S.offset||0)+(cmd==='prev'?-20:20))})
  if(cmd==='reload')return reload()
  if(cmd==='back')return back()
  if(cmd==='all')return nav()
  if(cmd==='link')return openLinkedGuide(val)
  if(cmd==='talk')return nav({linked:val})
  if(cmd==='write')return nav({posting:true,linked:S.linked,channel:S.channel})
  if(cmd==='thread')return nav({thread:+val})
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
 return {render,route,fragment,leave,guideButton,reload}
})()
