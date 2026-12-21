// The static publisher and browser read the same guide copy and mission prerequisites.
;(() => {
 'use strict'
 const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const link=(id,label)=>'<a href="#'+id+'">'+esc(label)+'</a>'
 const lead=(section,title,desc)=>'<div class="lr-lead"><span>'+section+'</span><h1>'+title+'</h1><p>'+desc+'</p></div>'
 const group=(title,copy)=>'<section class="lr-group"><h2>'+title+'</h2>'+copy+'</section>'
 const history=[
  ['GTA IV','2008-04-29','2008-12-02'],
  ['GTA V','2013-09-17','2015-04-14'],
  ['레드 데드 리뎀션 2','2018-10-26','2019-11-05']
 ].map(([name,from,to])=>({name,from,to,days:(Date.parse(to)-Date.parse(from))/86400000}))
 const scale=Math.max(...history.map(h=>h.days))
 const pc={
  id:'pc',path:'/pc',title:'GTA6 PC판 출시일과 사양',description:'공식 발표와 2027년 1분기 출시 보도를 구분하고, 전작 세 편의 PC 출시 간격과 구매 전에 확인할 항목을 살펴보세요.',
  keywords:'컴퓨터 스팀 최소 권장사양 그래픽카드 PC버전 피씨 가격 에픽 락스타 런처'
 }
 pc.html='<article class="learn pc-guide">'+lead('PC판 정보센터　 /　 2026. 12. 21. 확인',pc.title,'아직 PC 출시 날짜와 최소·권장 사양은 공개되지 않았어요.')+
 '<div class="pc-brief"><div><strong>공식 출시</strong><b>PS5 · Xbox Series X|S</b><p>2026년 11월 19일 콘솔로 출시됐어요.</p></div>'+
 '<div><strong>업계 보도 · 미확정</strong><b>2027년 1~3월</b><p>10월 13일 GamesBeat가 관계자 4명의 말을 인용해 보도한 PC판 예상 시기예요. 록스타의 확정 발표는 없어요.</p></div></div>'+
 group('내 PC에서 될까?', '<dl><div><dt>CPU · 그래픽카드</dt><dd>최소·권장 모델과 그래픽 메모리 기준은 미공개예요. 특정 부품에서 몇 프레임이 나올지 아직 판단할 수 없어요.</dd></div>'+
 '<div><dt>메모리 · 저장 공간</dt><dd>필요한 RAM과 설치 용량은 미공개예요. 콘솔의 설치 용량을 PC 기준으로 쓰지 마세요.</dd></div>'+
 '<div><dt>가격 · 판매처</dt><dd>국내 PC판 가격과 Steam 등 판매처는 발표를 기다려야 해요.</dd></div></dl>'+
 '<details><summary>윈도우에서 내 사양 미리 확인하기</summary><div class="lr-body"><ol><li>Ctrl + Shift + Esc로 작업 관리자를 열고 ‘성능’을 선택하세요.</li><li>CPU 항목에서 모델명, 메모리에서 전체 용량을 확인하세요.</li><li>GPU에서 모델명과 전용 GPU 메모리 용량을 적어 두세요. 내장 그래픽과 외장 그래픽이 함께 보이면 각각 확인하세요.</li><li>파일 탐색기의 ‘내 PC’에서 게임을 설치할 드라이브의 여유 공간을 확인하세요.</li></ol></div></details>')+
 group('전작은 얼마나 걸렸을까?', '<p>첫 콘솔 출시일부터 Windows판 출시일까지의 간격이에요. 막대 길이는 기다린 일수에 비례해요.</p><div class="pc-history">'+history.map(h=>'<div><b>'+h.name+'</b><strong>'+h.days+'일</strong><i style="--duration:'+(100*h.days/scale).toFixed(2)+'%"></i><small>'+h.from.replaceAll('-','.')+' &nbsp;→&nbsp; '+h.to.replaceAll('-','.')+'</small></div>').join('')+'</div><p class="lr-note">북미 출시일 기준이에요. 작품별 차이가 커서 이 간격으로 이번 출시일을 계산할 수는 없어요.</p>')+
 group('지금 구매할까?', '<p>이미 지원 콘솔이 있고 스토리를 먼저 즐기고 싶다면 콘솔판으로 시작할 수 있어요. PC에서만 플레이할 계획이라면 원하는 해상도와 프레임에 맞는 요구 사양이 공개된 뒤 업그레이드를 결정해도 늦지 않아요.</p><div class="lr-links">'+link('beginner','초보자 길잡이')+link('controller','패드 설정')+link('updates','업데이트 소식')+'</div>')+'</article>'

 const topics=[
  ['mission','미션이 안 떠요','찾는 미션을 선택해 먼저 끝내야 할 임무와 시작 인물을 확인하세요. 어떤 미션으로 이어지는지 모른다면 최근 완료한 임무를 고르고 아래의 ‘이어서 확인할 임무’를 살펴보세요.'],
  ['phone','연락이 안 와요','선행 임무가 끝났는지 확인하고, 임무에 표시된 캐릭터로 휴대폰의 부재중 전화와 문자를 살펴보세요. 시간 조건이 있다면 아래 안내에 맞춰 다시 확인하세요.'],
  ['goal','목표가 안 넘어가요','현재 목표 문구와 선택한 임무 이름이 같은지 확인하세요. 같은 장소라도 진행 인물과 목표가 달라질 수 있어요. 공략에서 시작 지점과 진행 순서를 대조해 보세요.']
 ]
 const cases=[
  ['story-swamped','수렁이 열리지 않아요'],['story-checking-out','모텔에서 체크아웃이 안 돼요'],
  ['story-the-cartel-heist','카르텔 습격이 안 떠요'],['story-vcia-takedown','VCIA 습격 계획만 남았어요'],
  ['story-protective-custody','마지막 선택 전에 무엇을 확인하나요?']
 ]
 const vcia='준비 임무와 드레콴의 「헤드라이너」를 모두 마쳤다면 루시아로 전환해 보세요. 게임 안에서 하루 정도 보내며 네이트의 연락을 확인한 뒤 스톡야드에 있는 라울의 계획실로 가세요. 기다리기만 해도 반드시 연락이 오는 것은 아니에요.'
 const help={
  id:'mission-help',path:'/story/help',title:'GTA6 미션이 안 뜰 때',description:'챕터와 임무를 고르면 먼저 끝낼 일, 시작 인물과 장소, 후속 연락을 확인할 수 있어요.',
  keywords:'진행 막힘 다음 미션 전화 안옴 안와 연락 조건 오류 퀘스트 막혔을 때 VCIA 스토리 도우미'
 }
 const get=id=>D.story.find(g=>g.id===id)
 const gate=id=>D.timing[id]||{}
 const linksOf=g=>['need','part','during','before','after'].flatMap(k=>(gate(g.id)[k]||[]).filter(get).map(id=>[id,k]))
 const titles={need:'먼저 완료',part:'1부까지',during:'진행 중',before:'시작 전',after:'완료 후'}
 const missionLink=id=>link(id,get(id).title)
 help.html='<article class="learn mh-guide">'+lead('스토리 도우미',help.title,help.description)+
 '<div class="mh-tool" hidden><div class="mh-topics" role="group" aria-label="막힌 상황">'+topics.map(([id,label])=>'<button type="button" data-mh="'+id+'">'+label+'</button>').join('')+'</div>'+
 '<p class="mh-explain"></p><div class="mh-form"><label>챕터<select id="mh-ch">'+[1,2,3,4,5].map(i=>'<option value="'+i+'">'+i+'챕터</option>').join('')+'</select></label><label>확인할 임무<select id="mh-id"></select></label></div>'+
 '<div class="mh-result" aria-live="polite"></div></div>'+
 group('챕터별로 자주 막히는 곳',cases.map(([id,q])=>'<details><summary>'+get(id).chapter+'챕터 · '+q+'</summary><div class="lr-body">'+
  (linksOf(get(id)).length?'<p>선행 임무　'+linksOf(get(id)).map(([k])=>missionLink(k)).join(' · ')+'</p>':'')+
  '<p>'+esc(gate(id).hint)+(id==='story-vcia-takedown'?' '+vcia:'')+'</p><div class="lr-links">'+missionLink(id)+'</div></div></details>').join(''))+
 group('그래도 진행되지 않으면','<p>2026년 11월 23일 업데이트에서 일부 진행 전화가 오지 않던 문제가 수정됐어요. 최신 버전인지 확인하고 '+link('bugs','버그·글리치')+'에서 비슷한 증상을 찾아보세요.</p>'+
 '<p>다시 불러오려면 기존 저장을 남겨 두고 빈 슬롯에 따로 저장하세요. 재현되는 문제는 챕터, 미션명, 인물, 화면에 남은 목표와 게임 버전을 함께 적어 두면 확인하기 쉬워요.</p><div class="lr-links">'+link('story','스토리 공략')+link('updates','패치 내역')+link('next','다음 추천')+'</div>')+'</article>'

 help.mount=(root,{S,index,state,checkpoint,openRoute})=>{
  const tool=root.querySelector('.mh-tool'),ch=tool.querySelector('#mh-ch'),mission=tool.querySelector('#mh-id')
  tool.hidden=false
  const progress=window.NextUp.progressFromDevice()
  const saved=get(progress?.id)
  ch.value=String(get(S.helpId)?.chapter||saved?.chapter||progress?.chapter||1)
  if(!ch.value)ch.value='1'
  const done=id=>state.done.has(id)||saved?.id===id
  const target=id=>'<button type="button" data-mission="'+id+'">'+esc(index.get(id).title)+'</button>'
  function select(id){
   const rows=D.story.filter(g=>g.chapter===Number(ch.value))
   mission.innerHTML=rows.map(g=>'<option value="'+g.id+'">'+esc(g.title)+' · '+esc(g.kind)+'</option>').join('')
   const best=rows.find(g=>g.id===id)||rows.find(g=>!done(g.id)&&g.kind==='메인')||rows[0]
   mission.value=best.id
   render()
  }
  function render(){
   const g=get(mission.value)
   const topic=topics.find(([id])=>id===S.symptom)||topics[0]
   S.helpId=g.id
   tool.querySelectorAll('[data-mh]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mh===topic[0]))
   tool.querySelector('.mh-explain').textContent=topic[2]
   const requirements=linksOf(g)
   const next=D.story.filter(m=>!done(m.id)&&['need','part'].some(k=>gate(m.id)[k]?.includes(g.id)))
   const text=gate(g.id).hint
   tool.querySelector('.mh-result').innerHTML='<div class="mh-info"><div><b>'+esc(g.title)+'</b><p>'+esc([g.who,g.place].filter(Boolean).join(' · '))+'</p></div><button type="button" data-mission="'+g.id+'">공략 보기 ↗</button></div>'+
    (requirements.length?'<ul>'+requirements.map(([k,kind])=>'<li><small>'+titles[kind]+'</small>'+target(k)+'<em class="'+(done(k)?'mh-done':'')+'">'+(done(k)?'완료 기록':'기록 없음')+'</em></li>').join('')+'</ul>':'')+
    (text?'<p>'+esc(text)+'</p>':!requirements.length?'<p>확인된 선행 조건이 없어요. 임무 공략에서 인물과 시작 위치부터 확인하세요.</p>':'')+
    (g.id==='story-vcia-takedown'?'<p>'+vcia+'</p>':'')+
    (topic[0]==='phone'?'<p>연락 시점은 임무마다 달라요. 모든 임무에 같은 대기 시간이 적용되지는 않아요.</p>':'')+
    (next.length?'<div class="mh-follow">이어서 확인할 임무<div>'+next.map(m=>target(m.id)).join('')+'</div></div>':'')+
    '<small>해금노트에 직접 남긴 완료 기록과 최근 완료 미션을 반영해요. 게임에서 끝낸 임무도 기록이 없을 수 있어요.</small>'
   checkpoint()
  }
  ch.onchange=()=>select()
  mission.onchange=render
  tool.onclick=ev=>{
   const b=ev.target.closest('button')
   if(b?.dataset.mission)return openRoute(b.dataset.mission)
   if(b?.dataset.mh){S.symptom=b.dataset.mh;render()}
  }
  select(S.helpId||saved?.id)
 }
 window.FieldGuides=[pc,help]
})()
