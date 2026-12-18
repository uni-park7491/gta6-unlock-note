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
 const nick=()=>{try{return localStorage.getItem(nickKey)||''}catch{return ''}}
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
  const write=!['list','thread'].includes(action)
  const payload={...args,action,token:token(write)}, ctl=new AbortController()
  if(!write){readController?.abort();readController=ctl}
  const timeout=setTimeout(()=>ctl.abort(),13000)
  let data
  try{
   const res=await fetch(api,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',signal:ctl.signal,
    headers:{'Content-Type':'application/json',apikey:publishable},body:JSON.stringify({payload})})
   if(!res.ok)throw Error()
   data=await res.json()
   if(!data||!(data.error||(write?data.id:action==='list'?Array.isArray(data.posts):data.post)))throw Error()
  }catch{throw Error(write?'처리 결과를 확인할 수 없어요. 목록을 확인한 뒤 다시 시도해 주세요.':'게시판에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.')}
  finally{clearTimeout(timeout)}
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
  root().hidden=true
  root().replaceChildren()
 }
 const draftId=()=>S.thread?'reply-'+S.thread:'post-'+(S.linked||S.channel||'')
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
  return '<details class="b-terms"><summary>삭제는 이 브라우저에서만 가능해요 · 이용 안내</summary><p>닉네임, 글과 댓글은 누구나 볼 수 있어요. 실명, 연락처, 외부 링크, 광고는 올리지 마세요. 닉네임은 중복될 수 있어요. 비방이나 스팸은 신고할 수 있고 운영자가 숨길 수 있어요.</p><p>작성 권한은 지금 사용 중인 사이트와 브라우저에 저장돼요. 사이트 데이터 삭제, 기기·주소 변경 시 삭제 권한이 사라질 수 있어요. Safari와 홈 화면 앱도 서로 다를 수 있어요. 보관함 백업에는 작성 권한이 포함되지 않아요.</p><p>게시글과 댓글, 추천, 신고는 Supabase에 저장돼요. 작성자 확인과 도배 방지를 위해 무작위 기기 키를 사용하며 서버에는 키의 해시와 요청 제한용 해시를 저장해요. 완료·보관 기록은 전송하지 않아요.</p></details>'
 }
 const topBack=(title)=>'<div class="b-head">'+button('back',I('ArrowLeft',19),'b-square','뒤로 가기')+'<h1>'+title+'</h1></div>'
 function attachment(){
  const g=index.get(attached)
  if(g)return '<div class="b-attach">'+I('MapPin')+'<span>'+e(label(g))+'</span>'+button('detach',I('X',16),'b-square','연결 해제')+'</div>'
  return '<input id="boardFind" type="search" aria-label="공략 또는 장소 찾기" placeholder="공략 이름이나 지역으로 검색" maxlength="60" autocomplete="off"><div id="boardMatches"></div>'
 }
 function write(){
  const d=drafts.get(draftId())||{}
  attached=d.guide??S.linked??''
  const hint=S.channel==='버그'?'기종, 게임 버전, 챕터, 문제가 생기기 직전에 한 행동과 반복 여부를 적어 주세요.':'현재 챕터와 상황을 적으면 답변에 도움이 돼요.'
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
  return '<div class="b-head">'+(g?'':button('back',I('ArrowLeft',19),'b-square b-mobile-back','뒤로 가기'))+
   '<h1>'+(g?'공략 이야기':'커뮤니티')+'</h1>'+(g?button('all','전체 글','b-quiet','전체 게시판'):'')+button('write',I('Plus',18)+'글쓰기','b-primary')+'</div>'+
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
  if(p.spoiler&&!reveal&&!p.mine)return '<div class="b-box b-empty">'+I('EyeOff',30)+'<h2>스포일러가 포함된 글이에요.</h2>'+button('reveal','내용 확인하기','b-primary')+'</div>'
  return '<article class="b-box b-article"><div class="b-meta">'+chip(p.cat)+author(p)+moderation(p,'post')+'</div><h2>'+e(p.title)+'</h2>'+
   place(p.guide)+'<p class="b-content">'+e(p.body)+'</p><div class="b-actions">'+
   (p.mine?'<span class="b-quiet">추천 '+p.votes+'</span>':button('vote',I('Heart',16)+'추천 '+p.votes,'b-react',null,'aria-pressed="'+p.liked+'"'))+
   button('share',I('ExternalLink',15)+'주소 복사','b-quiet')+'</div></article>'+
   '<div class="b-box b-comments"><h2>댓글 <b>'+comments.length+'</b></h2>'+
   comments.map(c=>'<div class="b-comment"><div class="b-meta">'+author(c)+moderation(c,'comment')+'</div><p class="b-content">'+e(c.body)+'</p></div>').join('')+
   (comments.length>=100?'<p>댓글이 100개에 도달했어요.</p>':replyForm())+'</div>'
 }
 function replyForm(){
  const d=drafts.get(draftId())||{}
  return '<form class="b-form" id="boardComment">'+nickname(d)+'<label class="b-field">댓글<textarea name="body" rows="3" maxlength="500" required placeholder="답변이나 확인한 내용을 남겨 주세요.">'+e(d.body)+'</textarea></label>'+disclosure()+'<div class="b-actions"><button class="b-primary" type="submit">댓글 등록</button></div></form>'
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
   if(anchor==='comment')root().querySelector('.b-comment:last-of-type')?.scrollIntoView({block:'center'})
  }catch(err){
   if(seq!==view)return
   rows.innerHTML='<div class="b-box b-empty">'+I('Info',24)+'<h2>'+e(err.message)+'</h2>'+button('reload','다시 시도','b-react')+button('all','전체 게시판','b-quiet')+'</div>'
  }
 }
 function render(){
  reveal=false
  root().hidden=false
  root().innerHTML='<div class="b-wrap"><div class="b-main">'+(S.posting?write():S.thread?topBack('게시글')+'<div id="boardRows"></div>':feed())+'</div>'+side()+'</div>'
  root().scrollTop=S.boardTop||0
  if(!S.posting)load(S.boardTop||0)
 }
 function reload(){if(!S.posting)load()}
 function filter(params){
  S.offset=0;S.boardTop=0;Object.assign(S,params)
  root().scrollTop=0
  checkpoint();render()
 }
 function draft(form){
  if(!form||form.id==='boardSearch')return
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
  if(form.dataset.busy)return
  const post=form.id==='boardPost', id=draftId(), data=Object.fromEntries(new FormData(form)), seq=view
  const submit=form.querySelector('[type=submit]')
  data.nick=data.nick.trim();data.body=data.body.trim()
  if(post)Object.assign(data,{guide:attached,spoiler:!!data.spoiler,title:data.title.trim()})
  else data.id=S.thread
  if(!data.nick||!data.body)return toast('닉네임과 내용을 입력해 주세요.')
  if(post&&(data.title.length<2||data.body.length<5))return toast('제목은 2자, 내용은 5자 이상 입력해 주세요.')
  form.dataset.busy='true';submit.disabled=true
  try{
   const result=await call(post?'post':'comment',data)
   drafts.delete(id)
   try{localStorage.setItem(nickKey,data.nick)}catch{}
   if(view!==seq)return
   if(post){
    showPage('community',{thread:result.id});commit()
    toast('글을 등록했어요.')
   }else await load(root().scrollTop,'comment')
  }catch(err){if(view===seq)toast(err.message)}
  finally{submit.disabled=false;delete form.dataset.busy}
 })
 root().addEventListener('click',async ev=>{
  const b=ev.target.closest('[data-board]')
  if(!b||b.disabled)return
  const [cmd,val,num]=b.dataset.board.split(':')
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
