// Only the server assigns levels, badges, public IDs and nickname ownership.
const MemberProfile=(()=>{
 'use strict'
 const tiers=[
  [1,'신입 시민','#ced2e2'],[5,'거리의 루키','#68e3b0'],[10,'동네 실세','#79bdff'],[20,'갱단 간부','#c79eff'],
  [30,'조직 보스','#ffad6a'],[50,'범죄왕','#ff808b'],[80,'바이스 시티 전설','#ffdc6c'],[100,'레오니다의 지배자','#75f3ff']
 ]
 const avatars=[
  ['Sun','노을','#ffc88c','#ff759f'],['Gamepad2','게이머','#73ffce','#64cbff'],['CarFront','레이서','#dea5ff','#9c94ff'],
  ['Anchor','항해사','#90e4ff','#5d98ff'],['Gem','다이아몬드','#96feee','#4ed6cc'],['Zap','번개','#ffe785','#ffad63'],
  ['Mountain','등산가','#b7ee90','#68ddaf'],['Radio','라디오','#ff9abb','#dc8fff'],['Compass','탐험가','#ffda9f','#f88665'],
  ['Moon','한밤','#bad0ff','#a695ff'],['Heart','하트','#ffb1b4','#fb7698'],['Trophy','챔피언','#fcf3bd','#ffca71']
 ]
 const badges={
  trial:['현장 확인단','BadgeCheck','#72dfc7','서로 다른 공략·글리치에 제보',10],
  discovery:['차량 발견자','CarFront','#87beff','운영진이 반영한 차량 제보',1],
  founder:['개국공신','Star','#ffca6c','먼저 가입한 100명'],
  map:['지도 개척자','MapPinned','#64e7c7','지도에 반영된 위치 제보',10],
  car:['자동차 전문가','CarFront','#81d5ff','회원 추천을 받은 차량 게시글',10],
  fishing:['낚시왕','Anchor','#85aaff','공략에 반영된 낚시 제보',10],
  easter:['이스터에그 헌터','Puzzle','#d2a1ff','확인된 이스터에그 제보',3],
  bug:['버그 헌터','Target','#ff9b89','확인된 버그 제보',5],
  answers:['지식인','BadgeCheck','#90dfaa','질문자가 채택한 답변',30],
  streak:['열혈 회원','Zap','#ffa16f','연속 출석',30],
  monthly:['명예의 전당','Trophy','#ff9bc2','월간 경험치 1위 · 다음 달 확정']
 }
 const verifiedNames={map:'위치 반영',car:'차량 정보 반영',fishing:'낚시 정보 반영',easter:'이스터에그 확인',bug:'버그 확인',guide:'공략 반영'}
 const verified=key=>Object.hasOwn(verifiedNames,key)?'<span class="p-verified">'+I('BadgeCheck',15)+verifiedNames[key]+'</span>':''
 const getTier=l=>tiers.filter(([n])=>l>=n).pop()||tiers[0]
 const fmt=n=>f(Number(n)||0)
 const rpc=(action,args={})=>Account.rpc('member_hub',{action,...args})
 const avatar=(id,size=22)=>{
  const [icon,name,a,b]=avatars[id]||avatars[0]
  return '<span class="p-avatar" role="img" aria-label="'+name+'" style="--diam:'+size+'px;--a:'+a+';--b:'+b+'">'+I(icon,Math.round(size*.55))+'</span>'
 }
 const medal=(id,size=23)=>{
  const [name,icon,color]=badges[id]
  return '<span class="p-medal" role="img" aria-label="'+name+'" title="'+name+'" style="--medal:'+color+';--diam:'+size+'px">'+I(icon,Math.round(size*.58))+'</span>'
 }
 const known=ids=>(ids||[]).filter(b=>Object.hasOwn(badges,b))
 const level=p=>'<span class="p-level" style="--tint:'+getTier(p.level)[2]+'">Lv.'+fmt(p.level)+'</span>'
 function author(p){
  const m=p.member
  if(!m?.id)return '<span>'+e(p.nick)+(p.mine?' <b>나</b>':'')+'</span>'
  return '<button type="button" class="p-user" data-board="member:'+e(m.id)+'" title="'+e(m.rank)+'" aria-label="'+e(m.nick)+'님 프로필, 레벨 '+fmt(m.level)+' '+e(m.rank)+'">'+
   avatar(m.avatar,25)+level(m)+'<span>'+e(m.nick)+'</span>'+known(m.featured).map(b=>medal(b)).join('')+(p.mine?'<b>나</b>':'')+'</button>'
 }
 function edit(p={},first=false){
  const current=Number(p.avatar)||0
  return '<form id="profileEdit" class="b-box b-form p-edit">'+
   '<div><h2>'+(first?'닉네임과 프로필을 정해 주세요':'프로필 편집')+'</h2><p>'+(first?'처음 한 번만 설정하면 글과 댓글을 쓸 수 있어요.':'변경한 닉네임과 사진은 이전에 쓴 글에도 적용돼요.')+'</p></div>'+
   '<label class="b-field">공개 닉네임<input name="nick" type="text" value="'+e(p.nick)+'" required minlength="2" maxlength="12" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="한글, 영문, 숫자 2~12자"></label>'+
   '<p class="b-member-note">로그인 아이디와 다른 이름을 사용하세요. 띄어쓰기나 영문 대소문자만 다른 닉네임은 중복으로 처리돼요.</p>'+
   '<fieldset><legend>프로필 이미지</legend><div class="p-choices">'+avatars.map(([,name],i)=>
    '<label title="'+name+'"><input type="radio" name="avatar" aria-label="'+name+'" value="'+i+'" '+(i===current?'checked':'')+'>'+avatar(i,48)+'</label>').join('')+
   '</div></fieldset><p class="b-member-error" role="alert" hidden></p><div class="b-actions">'+
   (!first?'<button type="button" data-profile="close" class="b-quiet">취소</button>':'')+
   '<button type="submit" class="b-primary">'+(first?'설정하고 계속하기':'변경사항 저장')+'</button></div></form>'
 }
 async function saveName(form){
  const submit=form.querySelector('button[type=submit]'),msg=form.querySelector('[role=alert]')
  if(submit.disabled)return
  msg.hidden=true;submit.disabled=true
  const nick=form.elements.nick.value.trim()
  try{
   if(!/^[가-힣a-zA-Z0-9 ]{2,12}$/.test(nick)||nick.replaceAll(' ','').length<2)throw Error('한글, 영문, 숫자를 사용하고 공백을 제외한 두 글자 이상을 입력해 주세요.')
   if(nick.toLowerCase().replaceAll(' ','')===Membership.login())throw Error('아이디 보호를 위해 다른 닉네임을 적어 주세요.')
   const {profile}=await rpc('update',{nick,avatar:Number(form.elements.avatar.value)})
   if(form.isConnected&&profile?.nick){toast('프로필을 저장했어요.');return profile}
  }catch(err){msg.textContent=err.message;msg.hidden=false}
  finally{submit.disabled=false}
 }
 const controls=owner=>'<div class="b-head p-heading"><button type="button" class="b-square" data-board="back" aria-label="뒤로 가기">'+I('ArrowLeft',19)+'</button><h1>'+(owner?'마이페이지':'회원 프로필')+'</h1>'+
  (owner?'<button type="button" class="b-quiet" data-board="security">'+I('LockKeyhole',15)+'계정 관리</button><button type="button" class="b-quiet" data-board="logout">로그아웃</button>':
   '<button type="button" class="b-quiet" data-board="all">커뮤니티로</button>')+'</div>'
 function hero(p,owner){
  const xp=Number(p.level)>=100?100:Math.max(0,Math.min(100,Number(p.percent)||0))
  const featured=known(p.featured)
  const ranks=getTier(p.level)
  const stats=[['받은 추천',p.voteCount],['답변 채택',p.acceptedCount],['제보 반영',p.verifiedCount],owner?['연속 출석',p.streak,'일']:['작성 댓글',p.commentCount]]
  return '<section class="b-box p-hero" style="--rank:'+ranks[2]+'"><div class="p-identity">'+avatar(p.avatar,72)+
   '<div class="p-bio"><div>'+level(p)+'<span class="p-title">'+e(p.rank||ranks[1])+'</span></div><h2>'+e(p.nick||'닉네임 미설정')+'</h2></div>'+
   (owner&&p.nick?'<button type="button" class="b-quiet p-edit-toggle" data-profile="edit">프로필 편집</button>':'')+'</div>'+
   (featured.length?'<div class="p-pinned">'+featured.map(id=>'<span>'+medal(id,24)+badges[id][0]+'</span>').join('')+'</div>':'')+
   '<div class="p-advance"><span>누적 <b>'+fmt(p.exp)+' EXP</b></span><span>'+(Number(p.level)>=100?'최고 레벨':('Lv.'+(Number(p.level)+1)+'까지 <b>'+fmt(p.remaining)+' EXP</b>'))+'</span></div>'+
   '<div class="p-meter" role="progressbar" aria-label="레벨 달성률" aria-valuenow="'+xp+'" aria-valuemin="0" aria-valuemax="100"><div style="width:'+xp+'%"></div></div>'+
   '<dl class="p-stats">'+stats.map(([title,value,suffix])=>'<div><dt>'+title+'</dt><dd>'+fmt(value)+(suffix||'')+'</dd></div>').join('')+'</dl>'+
   (owner?'<button type="button" data-profile="badges" class="p-jump">'+I('Medal',16)+'내 배지 '+known(p.badges).length+'개 · 획득 조건'+I('ChevronRight',15)+'</button>':'')+'</section>'
 }
 function collection(p,owner){
  const owned=known(p.badges),pinned=known(p.featured)
  const keys=owner?Object.keys(badges):owned
  return '<section class="b-box p-badges"><div class="p-bar"><h2>배지 <span>'+owned.length+' / '+Object.keys(badges).length+'</span></h2></div>'+
   (owner?(p.nick?'<p>획득한 배지를 누르면 닉네임 옆에 표시돼요. 최대 3개까지 고를 수 있어요.</p>':'<p>닉네임을 정하면 대표 배지를 선택할 수 있어요.</p>'):!owned.length?'<p>아직 획득한 배지가 없어요.</p>':'')+
   '<div class="p-collection">'+keys.map(id=>{
    const [name,,color,desc,max]=badges[id],earned=owned.includes(id),active=pinned.includes(id)
    const progress=max&&owner&&!earned&&p.progress?.[id]!=null?fmt(p.progress[id])+' / '+max+(id==='streak'?'일':'건'):max?max+(id==='streak'?'일':'건'):id==='founder'&&p.founder?fmt(p.founder)+'번째 회원':''
    const tag=owner&&earned&&p.nick?'button':'div'
    return '<'+tag+' class="p-achievement'+(earned?'':' p-locked')+'" style="--tone:'+color+'" '+(tag==='button'?'type="button" aria-pressed="'+active+'" data-profile="feature" data-badge="'+id+'"':'')+'>'+
     medal(id,43)+'<span><strong>'+name+(active?' <b>대표</b>':'')+'</strong><small>'+desc+(progress?' · '+progress:'')+'</small></span>'+
     (owner?I(active?'CircleCheck':earned?'Plus':'LockKeyhole',16):'')+'</'+tag+'>'
   }).join('')+'</div><p class="b-member-error" role="alert" hidden></p></section>'
 }
 function rules(){
  const awards=[['공략·글리치 제보','2','서로 다른 항목의 첫 제보만 하루 5건까지'],['첫 출석','5','하루 한 번'],['게시글','10','하루 3건까지'],['댓글·답글','2','하루 10건까지'],['받은 회원 추천','5','본인 제외'],['답변 채택','30','질문 글당 1건'],['제보 반영','100','운영진 확인 후'],['이스터에그 확인','200','제보 반영과 중복 없음']]
  return '<details class="b-box p-rules"><summary>'+I('Medal',19)+'등급과 경험치 기준'+I('ChevronDown',16)+'</summary><div class="p-tiers">'+
   tiers.map(([n,name,color])=>'<div style="--tone:'+color+'"><span>Lv.'+n+'</span>'+name+'</div>').join('')+
   '</div><dl>'+awards.map(([activity,value,detail])=>'<div><dt>'+activity+'<small>'+detail+'</small></dt><dd>+'+value+' EXP</dd></div>').join('')+
   '</dl><p>한국 시간 자정에 하루가 시작돼요. 삭제되거나 숨겨진 글과 댓글, 취소된 추천은 경험치에 반영되지 않아요.</p></details>'
 }
 const records=()=>'<div class="p-shortcuts">'+btn('nav:saved',I('Bookmark',17)+'보관함'+I('ChevronRight',16))+btn('done',I('CircleCheck',17)+'완료 기록'+I('ChevronRight',16))+'</div>'+Sync.panel()+Pulse.completion()
 const tabs={posts:'게시글',comments:'댓글·답글',reports:'반영된 제보'}
 function historyBox(p,owner,kind){
  const counts={posts:p.postCount,comments:p.commentCount,reports:p.verifiedCount}
  return '<section class="b-box p-history"><div class="p-tabs" role="group" aria-label="활동 내역">'+(owner?Object.keys(tabs):['posts']).map(k=>
   '<button type="button" aria-pressed="'+(k===kind)+'" data-profile="history" data-kind="'+k+'">'+tabs[k]+' <b>'+fmt(counts[k])+'</b></button>').join('')+
   '</div><div id="profileRows" aria-live="polite"></div></section>'
 }
 const date=t=>new Date(t).toLocaleDateString('ko-KR',{year:'numeric',month:'short',day:'numeric'})
 function item(r){
  return '<button type="button" class="p-history-row" data-board="thread:'+Number(r.id)+(r.comment?':'+Number(r.comment):'')+'"><span>'+e(r.cat)+
   verified(r.verified)+(r.comment&&r.accepted?'<b>채택</b>':'')+'<time>'+e(date(r.created))+'</time></span>'+
   '<strong>'+(r.spoiler?I('EyeOff',16)+' 스포일러가 포함된 글입니다':e(r.comment?r.body:r.title))+'</strong>'+
   (r.comment&&!r.spoiler?'<small>'+I('Messages',13)+e(r.title)+'</small>':'')+'</button>'
 }
 async function historyList(p,owner,kind,offset,top){
  const host=$('profileRows')
  if(!host)return
  host.innerHTML='<p role="status" class="b-wait">활동을 불러오는 중…</p>'
  try{
   const data=await rpc('history',{kind,offset,...(owner?{}:{id:p.id})})
   if(!host.isConnected)return
   const empty={posts:'아직 올린 글이 없어요.',comments:'아직 작성한 댓글이나 답글이 없어요.',reports:'공략에 반영되거나 확인된 제보가 여기에 표시돼요.'}
   const pageButton=(label,delta)=>'<button type="button" data-profile="history" data-kind="'+kind+'" data-offset="'+(offset+delta)+'">'+label+'</button>'
   host.innerHTML=(data.items.length?data.items.map(item).join(''):'<p class="p-empty">'+empty[kind]+'</p>')+
    ((offset||data.more)?'<div class="b-paging">'+(offset?pageButton('이전',-20):'')+(data.more?pageButton('다음',20):'')+'</div>':'')
   if(top)$('community').scrollTop=top
  }catch(error){host.innerHTML='<p class="p-empty">'+e(error.message)+'</p><button class="b-react" type="button" data-profile="history" data-kind="'+kind+'" data-offset="'+offset+'">다시 시도</button>'}
 }
 function drawProfile(host,p,owner,top){
  let profile=p
  const kind=owner&&Object.hasOwn(tabs,S.profileKind)?S.profileKind:'posts'
  const renderBadges=()=>collection(profile,owner)
  host.innerHTML=controls(owner)+'<div class="p-layout"><div class="p-overview">'+hero(profile,owner)+
   '<div id="profileEditor" '+(owner&&!p.nick?'':'hidden')+'>'+(owner&&!p.nick?edit(p,true):'')+'</div>'+
   (owner?records():'')+'</div><div class="p-details">'+renderBadges()+rules()+'</div>'+historyBox(p,owner,kind)+'</div>'
  $('community').scrollTop=top
  historyList(p,owner,kind,S.profileOffset||0,top)
  let busy=false
  host.onclick=async ev=>{
   const button=ev.target.closest('[data-profile]')
   if(!button||busy)return
   const cmd=button.dataset.profile
   if(cmd==='history'){
    S.profileKind=button.dataset.kind
    S.profileOffset=Number(button.dataset.offset)||0
    host.querySelector('.p-history').outerHTML=historyBox(profile,owner,S.profileKind)
    checkpoint()
    await historyList(profile,owner,S.profileKind,S.profileOffset)
    if(host.isConnected&&button.dataset.offset)$('profileRows').parentElement.scrollIntoView({block:'start'})
    return
   }
   if(!owner)return
   if(cmd==='badges'){
    const title=host.querySelector('.p-badges h2')
    title.tabIndex=-1
    title.focus({preventScroll:true})
    host.querySelector('.p-badges').scrollIntoView({block:'start'})
    return
   }
   if(cmd==='edit'||cmd==='close'){
    const target=$('profileEditor')
    target.hidden=cmd==='close'
    target.innerHTML=target.hidden?'':edit(profile)
    if(!target.hidden){target.scrollIntoView({block:'nearest'});target.querySelector('input').focus({preventScroll:true})}
    return
   }
   if(cmd!=='feature')return
   const id=button.dataset.badge,chosen=known(profile.featured),on=chosen.includes(id)
   if(!on&&chosen.length>=3)return toast('대표 배지는 3개까지예요. 다른 배지를 먼저 해제해 주세요.')
   const msg=host.querySelector('.p-badges [role=alert]')
   msg.hidden=true;busy=true;button.disabled=true
   try{
    const res=await rpc('update',{featured:on?chosen.filter(x=>x!==id):[...chosen,id]})
    if(!host.isConnected)return
    profile=res.profile
    host.querySelector('.p-badges').outerHTML=renderBadges()
    host.querySelector('.p-hero').outerHTML=hero(profile,owner)
    host.querySelector('[data-badge="'+id+'"]')?.focus({preventScroll:true})
    toast(on?'대표 배지를 해제했어요.':known(profile.featured).includes(id)?'대표 배지를 설정했어요.':'획득 조건을 다시 확인해 주세요.')
   }catch(error){msg.textContent=error.message;msg.hidden=false}
   finally{button.disabled=false;busy=false}
  }
 }
 async function render(host,id,top){
  const owner=id==='me'
  host.innerHTML=controls(owner)+'<p class="b-wait" role="status">프로필을 불러오는 중…</p>'
  try{
   const {profile}=await (owner?rpc('me'):rpc('profile',{id}))
   if(host.isConnected)drawProfile(host,profile,owner,top)
  }catch(error){
   if(host.isConnected)host.innerHTML=controls(owner)+'<div class="b-box b-empty"><h2>'+e(error.message)+'</h2><button type="button" data-board="reload" class="b-react">다시 시도</button></div>'
  }
 }
 return {author,edit,render,saveName,rpc,verified}
})()
