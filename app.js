'use strict'
const $=id=>document.getElementById(id), $$=s=>Array.from(document.querySelectorAll(s))
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const I=(n,w=18)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(D.icons[n]||D.icons.MapPin)+'</svg>'
const f=n=>n.toLocaleString('ko-KR'),link=(txt,url)=>'<a target="_blank" rel="noopener noreferrer" href="'+e(url)+'">'+e(txt)+I('ArrowUpRight',13)+'</a>'
const btn=(act,html,cls='',title='',more='')=>'<button data-act="'+e(act)+'" class="'+cls+'" '+(title?'title="'+e(title)+'" aria-label="'+e(title)+'" ':'')+more+'>'+html+'</button>'
const sel=(id,vals,v,label)=>'<select id="'+id+'" aria-label="'+label+'">'+vals.map(a=>'<option value="'+e(a[0])+'" '+(String(v)===String(a[0])?'selected':'')+'>'+e(a[1])+'</option>').join('')+'</select>'
const pics=JSON.parse($('pictures').textContent);$('pictures').remove()
const webBase='https://fbritoferreira.github.io/gta6/',photo=u=>pics[u]||u
D.icons.Shirt='<path d="M8 3 2 6l2 5 2-1v11h12V10l2 1 2-5-6-3a4 4 0 0 1-8 0Z"/>'
const sty={'전체':['Grid2X2','#ff7da7'],'능력치':['Zap','#ffcf62'],'이동수단':['CarFront','#50d8e5'],'아이템':['Backpack','#ff819e'],'헤어·잡지':['Scissors','#c598ff'],'의상':['Shirt','#91adff'],'컨테이너':['Box','#ffa552'],'수집·기타':['Gem','#62ddaa'],'스토리':['BookOpen','#fba1cf'],'장소':['MapPin','#99c3f5']}
const cats=Object.keys(sty).slice(0,8),short=['전체','능력치','이동수단','아이템','헤어·잡지','의상','컨테이너','수집품']
const mapCat=k=>({vehicle:'이동수단',weapon:'아이템',clothing:'의상',scoop:'컨테이너',loot:'컨테이너',safe:'컨테이너',magazine:'헤어·잡지',event:'능력치',easteregg:'능력치',shop:'장소',food:'장소',transport:'장소',building:'장소',safehouse:'장소',civic:'장소',store:'장소',bank:'장소',fence:'장소'})[k]||'수집·기타'
const pinType=k=>({vehicle:'CarFront',easteregg:'Puzzle',event:'Sparkles',scoop:'Box',weapon:'Backpack',magazine:'BookOpen',loot:'PackageOpen',safe:'LockKeyhole',store:'ShoppingBag',transport:'Navigation',food:'Utensils',safehouse:'House',meditation:'Heart',underwater:'Anchor',card:'Ticket',treasure:'Gem',clothing:'Shirt'})[k]||sty[mapCat(k)][0]
const asString=o=>[o.title,o.en,o.region,o.place,o.who,o.cat,o.wear,o.reward,o.note,o.tags?.join(' '),o.steps?.join(' '),o.type,o.giver,o.kind,o.mission,o.id,o.chapter?o.chapter+'장 챕터'+o.chapter:''].join(' ')
const aliases={'레오니다':'리오나이다','레오니더':'리오나이다','루목스':'루먹스','럼목스':'루먹스','모세스':'모제스','모지스':'모제스','겔호른':'겔혼','바이스시티':'vicecity','vicecity':'vicecity','스탈릿':'스타렛','스탈렛':'스타렛','차량':'자동차','바이크':'오토바이','이륜차':'오토바이','피스톨':'권총','머리스타일':'헤어','헤어스타일':'헤어','스태미나':'기력','스테미나':'기력','소총':'라이플','무기들':'무기','체력증가':'체력','오브젝트':'아이템','스쿱':'scoop','이동수단':'자동차','특수차':'자동차','탈것':'자동차','문신':'타투','캘':'칼','커피타임':'커피브레이크','히든':'숨겨진','유에프오':'ufo','바이스비치':'vicebeach','헤어컷':'헤어','권총류':'권총','퍼즐':'퍼즐'}
const norm=v=>String(v).toLowerCase().normalize('NFC').replace(/[^가-힣ㄱ-ㅎa-z0-9]/g,'').replace(new RegExp(Object.keys(aliases).join('|'),'g'),s=>aliases[s])
const moreNames={'loot':'상자 노랑 보관함','card':'수집품','scoop':'스쿱 상자','weapon':'아이템 장비','easteregg':'이스터에그 비밀 숨겨진','flamingo':'플라밍고','vehicle':'자동차 차량','basejump':'점프','package':'숨겨진 보물','magazine':'헤어스타일 문신','treasure':'켄턴 보물','safe':'보관함 암호'}
const areaNames=Object.fromEntries(D.districts.map(i=>[i.ko,i.name]))
const trans=[[/pistol|nipper|revolver|1922|k17|kalinga|es18/i,'권총 리볼버'],[/rifle|laird|vf-g1|kz-59|w-22|sm-69|m306|carbine/i,'라이플 소총'],[/knife|machete|blade/i,'나이프 단검 칼 검 근접'],[/shotgun|comshot/i,'샷건 산탄총'],[/baseball bat/i,'야구 방망이'],[/parachute/i,'낙하산'],[/scuba/i,'잠수 스쿠버 장비'],[/tattoo/i,'타투 잡지'],[/key lento/i,'키 렌토'],[/bunker/i,'벙커'],[/motel/i,'모텔'],[/station/i,'역'],[/helicopter|helipad/i,'헬기'],[/lighthouse/i,'등대'],[/boat/i,'보트'],[/dirt bike|bike|motorcycle|sanchez|bati |carbon rs|hakuchou|nightblade/i,'오토바이'],[/tiger/i,'호랑이'],[/shark/i,'상어'],[/garage/i,'차고'],[/gas station/i,'주유소'],[/watch/i,'시계'],[/barber|salon|haircut/i,'헤어 미용실'],[/cash/i,'현금'],[/gold/i,'금'],[/ghost/i,'유령'],[/alien|ufo/i,'외계인'],[/wreck/i,'잔해 난파선'],[/police/i,'경찰'],[/mushroom/i,'버섯'],[/alligator/i,'악어'],[/satan/i,'사탄'],[/pirate/i,'해적'],[/hotel/i,'호텔'],[/chopper|airfield|plane/i,'항공기 비행기'],[/water/i,'물 수중'],[/dock|pier/i,'부두'],[/snake/i,'뱀'],[/beach/i,'해변'],[/shelter/i,'은신처'],[/rooftop|roof/i,'옥상'],[/bridge/i,'다리'],[/island/i,'섬']]
const atlas=D.atlas.map(([id,key,x,y,en,region,src,type,edition])=>{
 const title=D.groups[key],tags=[moreNames[key]||'',areaNames[region]||'',...trans.filter(a=>a[0].test(en+' '+type)).map(a=>a[1])]
 return {id:'map-'+id,mid:id,atlas:true,key,type,x,y,region,en,title,cat:mapCat(key),tags,edition,pics:[...(D.closeups?.[id]?[['상세 사진',D.closeups[id]]]:[]),...(src?[['지점 사진',webBase+src]]:[])]}
})
const point=Object.fromEntries(atlas.map(i=>[i.mid,i])),byMid={}
const guide=D.guides,story=D.story,all=[...guide,...story,...atlas],index=new Map(all.map(i=>[i.id,i]))
// 게임 내 수치와 의뢰 연결은 항목 ID로 대조한다.
const specOf=g=>D.vehicles?.models[D.vehicles.index[g.id]]
D.icons.Gauge='<path d="M3 18a10 10 0 1 1 18 0M12 14l4-5M5.8 13H7m5-6V5.5M17 13h1.2"/><circle cx="12" cy="15" r="1.6"/>'
function gauge(g,full=false){
 if(g.cat!=='이동수단'&&!specOf(g))return ''
 return btn('specs:'+g.id,I('Gauge',full?20:18)+(full?'차량 정보':''),'gauge',name(g)+' 기본 정보와 성능 튜닝','aria-haspopup="dialog"')
}
const metrics=[['speed','최고 속도'],['accel','가속력'],['road','도로 핸들링'],['offroad','비포장 핸들링'],['strength','강도'],['roadRating','도로 점수'],['offroadRating','비포장 점수']]
const dollars=value=>Number.isFinite(value)?'$'+f(value):'가격 미확인'
function compareValues(original,pick,one){
 const stat=(v,points)=>Number.isFinite(v)?(points?f(v):v.toFixed(1)):'—'
 const rows=metrics.map(([key,title])=>{
  const points=key.endsWith('Rating'),base=original[key]
  if(!Number.isFinite(base))return ''
  const diff=one?pick?.delta[key]:Number.isFinite(pick?.[key])?pick[key]-base:null
  const known=Number.isFinite(diff),value=known?Math.round((base+diff)*10)/10:null
  const delta=known?(diff>0?'+':'')+stat(diff,points):'—'
  const bar=v=>Math.max(0,Math.min(100,v*10))
  return `<tr class="${points?'rating':''}"><th scope="row">${title}</th><td>${stat(base,points)}</td>${pick?`<td>${stat(value,points)}</td><td class="${known&&diff>0?'gain':known&&diff<0?'loss':''}">${delta}</td>`:''}</tr>`+
    (points?'':`<tr class="metric-line" aria-hidden="true"><td colspan="${pick?4:2}"><div><i style="width:${bar(base)}%"></i>${known?`<b style="width:${bar(value)}%"></b>`:''}</div></td></tr>`)
 }).join('')
 return `<table class="values" aria-label="${pick?'차량 성능 비교':'차량 기본 성능'}"><thead><tr><th>성능</th><th>기본</th>${pick?`<th>${pick.estimated?'예상':'적용 후'}</th><th>변화</th>`:''}</tr></thead><tbody>${rows}</tbody></table>`
}
function showSpecs(g){
 const c=specOf(g)||{},drive=({RWD:'후륜',FWD:'전륜',AWD:'사륜'})[c.drive]
 const properties=[['제조사',c.make],['분류',c.type||g.type],['연식',c.year&&c.year+'년'],['좌석',c.seats&&c.seats+'인승'],['구동',drive],['변속기',c.gears&&c.gears+'단'],['중량',c.weight&&f(c.weight)+'kg']].filter(a=>a[1])
 const head=`<section class="garage" aria-label="이동수단 정보">
  <div class="spec-label">${I('Gauge',18)}차량 정보</div>
  <h2>${e(c.model||name(g))}</h2><div class="en">${e(c.en||g.en)}</div>
  <dl>${properties.map(([k,v])=>`<div><dt>${k}</dt><dd>${e(v)}</dd></div>`).join('')}</dl>
  ${c.installed?.length?`<p class="factory">기본 장착 · ${c.installed.map(e).join(' · ')}</p>`:''}
  ${c.note?`<p>${e(c.note)}</p>`:''}`
 if(!c.stock){
  dialog(head+`<div class="callout">${e([g.region,g.place].filter(Boolean).join(' · '))}</div><p>이 모델의 기본 성능과 튜닝 수치는 아직 확인되지 않았어요.</p></section>`)
  return
 }
 const combo=[c.road,c.offroad].find(x=>x?.performanceOnly)
 const choices=[...(combo?[{...combo,name:'엔진 4단계 + 터보 + 변속기 3단계'}]:[]),...(c.single||[])]
 const modes=[['stock','기본']]
 if(choices.length)modes.push(['single','성능 부품만'])
 if(c.road&&!c.road.performanceOnly)modes.push(['road','도로 세팅'])
 if(c.offroad&&!c.offroad.performanceOnly)modes.push(['offroad','비포장 세팅'])
 const tabs=modes.length>1?`<div class="spec-tabs" role="group" aria-label="기본 성능과 튜닝">${modes.map(([k,label])=>`<button data-tune="${k}" aria-pressed="false">${label}</button>`).join('')}</div>`:''
 dialog(head+tabs+'<div id="part-choice"></div><div id="spec-results" aria-live="polite"></div></section>')
 const box=$('modal'),control=$('part-choice')
 let part=''
 function change(pick){
  const one=!!pick?.delta
  const explanation=!pick?'':pick.performanceOnly?'성능 부품 세 가지를 함께 적용한 값이에요. 휠과 외장은 그대로예요.':one?'기본 상태에서 선택한 부품 한 가지만 변경해요. 휠과 외장은 그대로예요.':'휠이나 외장 등도 포함될 수 있는 종합 세팅이에요.'
  $('spec-results').innerHTML=`${pick?`<div class="estimate"><span>${pick.estimated?'예상 수치':'매체 확인 수치'}</span><b>${dollars(pick.cost)}</b></div><p>${explanation}</p>`:''}
   ${pick?.parts?.length?`<details class="partlist"><summary>장착 부품 ${pick.parts.length}개</summary>${pick.parts.map(e).join(' · ')}</details>`:''}
   ${compareValues(c.stock,pick,one)}
   <p class="spec-help">속도부터 강도까지는 게임 내 10점 척도예요. 도로·비포장 점수는 별도 종합 점수예요.${pick&&(one||!Number.isFinite(pick.strength))?' ‘—’는 변화량 미확인이에요.':''}${pick?.estimated?' 예상치는 게임에서 달라질 수 있어요.':''}</p>`
 }
 function tabSelect(k){
  box.querySelectorAll('[data-tune]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tune===k)))
  control.replaceChildren()
  if(k==='stock'){
   part=''
   change(null)
  }else if(k==='single'){
   control.innerHTML=sel('select-part',[['','비교할 부품 선택'],...choices.map((s,i)=>[i,s.name])],part,'비교할 성능 부품 선택')
   $('select-part').onchange=ev=>{part=ev.target.value;change(choices[part])}
   change(choices[part])
  }else change(c[k])
 }
 box.querySelectorAll('[data-tune]').forEach(b=>b.onclick=()=>tabSelect(b.dataset.tune))
 tabSelect('stock')
}

const trail=[],reverseLinks=new Map()
const gateTypes={need:'먼저 완료',part:'1부까지 완료',during:'이 임무에서',before:'시작 전 마감',suggest:'시작 전 권장',after:'치트 사용 조건'}
function gatesFor(g){
 const w=D.timing[g.id]||{}
 return Object.keys(gateTypes).flatMap(k=>(w[k]||[]).map(id=>[k,index.get(id)]))
}
for(const g of [...guide,...story]){
 for(const [type,mission] of gatesFor(g)){
  if(!reverseLinks.has(mission.id))reverseLinks.set(mission.id,[])
  reverseLinks.get(mission.id).push([type,g])
 }
}
function timingSearch(g){
 const c=specOf(g)
 return [D.timing[g.id]?.hint,...gatesFor(g).map(([,m])=>m.title+' '+m.en),c?.make,c?.type,c?.en,c?.model].filter(Boolean).join(' ')
}
function questButton(g,done,addCategory=false){
 const label=(isStory(g)?g.chapter+'장 · ':addCategory?g.cat+' · ':'')+name(g)
 return btn('quest:'+g.id,(done?I('CircleCheck',15):'')+e(label)+I('ChevronRight',13),'q-link'+(done?' q-done':''),done?label+' 완료 기록 있음':'')
}
function timingBlock(g){
 const t=D.timing[g.id]
 if(!t)return g.cat==='이동수단'&&!g.atlas?'<div class="gate-neutral">'+I('Clock3',15)+'별도 선행 임무는 확인되지 않았어요.</div>':''
 let recent
 try{recent=JSON.parse(localStorage.getItem('leonida-progress-1'))?.id}catch{}
 const completed=id=>state.done.has(id)||recent===id
 const passed=t.before?.some(completed)
 const sections=Object.keys(gateTypes).filter(k=>t[k]?.length).map(k=>{
  const title=k==='need'&&t[k].length>1?'전부 마친 뒤':gateTypes[k]
  return `<div class="gate-row gate-${k}"><strong>${title}</strong><div>${t[k].map(id=>questButton(index.get(id),completed(id))).join('')}</div></div>`
 }).join('')
 return `<section class="timing"><h3>${I('Clock3',16)}${isStory(g)?'시작 조건':'진행 시점'}</h3>${sections}
  ${t.hint?`<p>${e(t.hint)}</p>`:''}${passed?'<p class="late">마감 임무의 완료 기록이 있어요. 이전 저장 슬롯에서 진행할 수 있는지 확인하세요.</p>':''}</section>`
}
function followUps(g){
 if(!isStory(g))return ''
 const set=reverseLinks.get(g.id)||[]
 const topics=[['before','시작하면 기회를 놓쳐요'],['suggest','시작 전에 추천해요'],['during','이 임무에서 챙길 것'],['part','1부를 마친 뒤'],['need','완료 후 이어지는 임무'],['unlock','완료 후 확인할 공략'],['after','엔딩 후 사용할 치트']]
 return topics.map(([key,header])=>{
  const entries=set.filter(([type,to])=>(type==='need'&&!isStory(to)?'unlock':type)===key).map(([,g])=>g)
  if(!entries.length)return ''
  const display=items=>items.map(g=>questButton(g,state.done.has(g.id),true)).join('')
  return `<section class="next-quests gate-${key}"><h3>${header}</h3>${display(entries.slice(0,4))}
   ${entries.length>4?`<details><summary>${entries.length-4}개 더 보기</summary>${display(entries.slice(4))}</details>`:''}</section>`
 }).join('')
}
function nextQuest(id){
 if(current){
  const prev=trail.findIndex(o=>o.id===id)
  if(prev!==-1){trail.splice(prev+1);back();return}
  trail.push({id:current.id,scroll:$('detail').scrollTop,pic:pagePhoto,route:routeIndex})
 }
 openItem(id,true)
}
function mediaLinks(g){
 const video=D.videos[g.id],links=[]
 if(video){
  const [code,time]=video
  const label=Math.floor(time/60)+':'+String(time%60).padStart(2,'0')
  links.push(link('현장 영상 '+label,'https://www.youtube.com/watch?v='+code+'&t='+time+'s'))
 }
 if(g.hasMap&&(!g.pics?.length||!isStory(g)&&!g.atlas&&routePoints.length===1))links.push(btn('seek:0',I('MapPin',15)+'위치 확대'))
 return links.length?'<div class="media-tools">'+links.join('')+'</div>':''
}

for(const g of guide){
 if(g.mapId)(byMid[g.mapId]??=[]).push(g)
 for(const id of (g.atlasLinks||[]))(byMid[id]??=[]).push(g)
 if(/권총|라이플|리볼버|단검|산탄총|기관단총|나이프|샷건|칼링가/.test(asString(g)))g.tags.push('무기')
 if(g.id.startsWith('car-wyman'))g.tags.push('얼티밋 에디션')
 g.tags.push(areaNames[g.region]||'')
}
for(const t of all){t.search=norm(asString(t)+' '+timingSearch(t));t.mainName=norm(t.title+' '+t.en);t.hasMap=Number.isFinite(t.x)&&Number.isFinite(t.y)}
const name=g=>g.atlas?g.en:g.title
const isStory=g=>g.cat==='스토리'
const guideCat=g=>g.wear&&S.cat==='의상'?'의상':g.cat
const color=g=>sty[guideCat(g)]?.[1]||'#ffa1bb'
const icon=g=>g.atlas?pinType(g.key):sty[guideCat(g)]?.[0]||'MapPin'
const isLimited=g=>D.timing[g.id]?.before?.length||g.kind==='놓칠 수 있음'||g.tags?.some(t=>/놓치기|기간한정|기간 한정/.test(t))||/시작하기 전에|한정 의뢰/.test(g.note||'')
const key='leonida-guide-1',initial={book:[],done:[],day:false}
let persistent=true,store
try{store=JSON.parse(localStorage.getItem(key))||initial}catch{persistent=false;store=initial}
const stateObj=x=>({book:new Set((x.book||[]).filter(id=>index.has(id))),done:new Set((x.done||[]).filter(id=>index.has(id))),day:!!x.day})
let state=stateObj(store)
function save(){try{localStorage.setItem(key,JSON.stringify({book:[...state.book],done:[...state.done],day:state.day}))}catch{persistent=false;toast('이 브라우저에서 저장할 수 없어 이번 창에서만 유지됩니다.')}}
const meta={
 guide:['Compass','해금 탐색','숨겨진 보상 찾기','행동과 단서를 따라 특별한 보상을 해금하세요.','Vice_City_22'],
 atlas:['Map','전체 지도','리오나이다 전체 지도','지역별로 장소와 수집품을 찾아보세요.','Vice_City_27'],
 story:['BookOpen','스토리','스토리와 미션','챕터별 줄거리와 놓치기 쉬운 의뢰를 확인하세요.','Vice_City_11'],
 saved:['Bookmark','보관함','나의 보관함','저장한 공략과 완료한 항목을 이 브라우저에 보관합니다.','Vice_City_24']}
const chapters=['','키스에서 시작된 동거','포트 겔혼의 모텔','바이스 시티로','오션 비치와 공항','두 사람의 선택']
const overview=[
'키 렌토에서 브라이언의 일을 처리하던 제이슨에게 루시아가 곧 출소한다는 연락이 온다. 둘은 함께 살 집을 손보고 가족 저축을 시작하지만, 함께 맡은 일 하나가 틀어진다.',
'스타렛 모텔로 피신한 두 사람. 루시아는 다친 제이슨을 돌보면서 모제스를 만나 차량 거래를 시작한다. 두 사람은 바이스 시티로 옮길 자금을 모은다.',
'베이사이드에 자리를 잡은 두 사람은 랜디와 야스마니를 통해 새 일거리를 얻는다. 라울의 계획에 합류하면서 이야기는 신프론테라 은행과 카르텔로 이어진다.',
'Y 호텔에서 지내는 두 사람은 음악계 인사들과 얽히고 공항에서 벌어질 큰일을 준비한다. 호텔 프런트에 남겨진 연락이 다음 장을 연다.',
'흩어진 장비와 거처를 되찾은 두 사람은 가족의 미래를 두고 에이브와 거래한다. 마지막 임무에서 내리는 선택과 이전의 관계, 저축 상태가 이후 장면에 영향을 준다.']
const milestones=[
'‘수렁’ 전에 캘의 주점 연락을 확인한다. ‘관광 사기’ 전에는 셜리의 두 의뢰를 끝내고 다른 슬롯에 저장한다.',
'‘모제스’에서 차량 등록, ‘커피 브레이크’ 이후 자유 전환이 열린다. ‘체크아웃’에 들어가기 전에 모텔에서 놓친 카드를 챙긴다.',
'‘헤더 부부의 안부’에서 절단기를 얻는다. 야고의 모래시계 의뢰와 바네사의 차고를 먼저 챙긴 뒤 ‘카르텔 습격’을 시작한다.',
'‘법인 차량’으로 두 사람의 차량과 차고를 받는다. ‘파워 플레이’ 전 펠리페를 확인하고, 셰이나의 전화가 오면 루시아로 전환한다. ‘일몰’ 전 저장을 권한다.',
'‘새비지 글로리 작전’ 뒤 펜트하우스와 장비를 회복한다. ‘정직한 에이브’ 이후 자유 활동이 열린다. ‘보호 구금’ 전 별도 저장을 남긴다.']
const blank=()=>({cat:'전체',q:'',chapter:'',who:'',status:'',kind:'',area:false,sort:'default',tags:[],filter:false,limit:40,box:'book',district:'',mapOnly:false,focus:false})
let S=blank(),page='guide',current=null,rows=[],pagePhoto=0,returnScroll=0,lastMap=null,noticeTimer,searchTimer,activePins=[],routeIndex=0,liveGroup=[],currentImageURL=null
const isMobile=()=>matchMedia('(max-width:820px)').matches
const inMap=()=>document.body.classList.contains('mapview')
function toast(t){$('notice').textContent=t;$('notice').hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('notice').hidden=true,2600)}
function navbar(){
 $('nav').innerHTML=Object.entries(meta).map(([k,m])=>btn('nav:'+k,I(m[0])+m[1]+(k==='saved'&&state.book.size?'<small>'+state.book.size+'</small>':''),k===page?'active':'','',k===page?'aria-current="page"':'')).join('')
 $('righthead').innerHTML=btn('progress',I('Gamepad2',19)+'내 진행','progress','내 진행')+btn('done',I('CircleCheck')+'<span>완료한 항목</span><strong>'+state.done.size+'</strong>','done','완료한 항목 보기')+btn('info',I('Info',19)+'<span>이용 안내</span>','info','이용 안내')
}
function mobile(on=false){document.body.classList.toggle('mapview',!!on);$('mobile').innerHTML=I(on?'List':'Map',17)+(on?(current?'공략 보기':'목록 보기'):'지도 보기');if(on){map.invalidateSize(false);draw()}}
function navigate(next='guide',opts={}){
 const restoreView=current&&lastMap
 clearTimeout(searchTimer);trail.length=0;current=null;page=next;S=Object.assign(blank(),opts);routeIndex=0;lastMap=null
 $('browse').hidden=false;$('detail').hidden=true;mobile(false);navbar()
 const m=meta[page];$('hero').innerHTML='<h1>'+m[2]+'</h1><p>'+m[3]+'</p>'
 $('banner').style.backgroundImage='url("'+D.art[m[4]]+'")'
 $('search').innerHTML=I('Search',20)+'<input id="query" type="text" placeholder="'+(page==='story'?'미션명, 의뢰인, 시작 위치 검색':page==='atlas'?'장소, 수집품, 영문 이름 검색':'보상, 장소, 해금 조건 검색')+'" aria-label="검색" autocomplete="off" value="'+e(S.q)+'">'+btn('clear',I('X',16),'icon','검색어 지우기')+'<kbd>/</kbd>'
 $('query').oninput=ev=>{S.q=ev.target.value;if(S.q&&page==='story'&&S.chapter)S.chapter='';clearTimeout(searchTimer);searchTimer=setTimeout(()=>{S.limit=40;refresh()},110)}
 if(page==='story'&&!S.chapter&&!S.q)S.chapter='1'
 if(restoreView)map.setView(restoreView[0],restoreView[1],{animate:false})
 refresh();historyKey()
}
function displayCats(){
 let html=''
 if(page==='guide'){
  html=cats.map((n,i)=>btn('cat:'+n,I(sty[n][0],22)+short[i],n===S.cat?'on':'',n,'style="--c:'+sty[n][1]+'" aria-pressed="'+(S.cat===n)+'"')).join('')
 }else if(page==='atlas'){
  html=[['','전체'],['scoop','컨테이너'],['vehicle','차량'],['weapon','무기'],['magazine','잡지'],['clothing','의상'],['safe','금고']].map(([v,n])=>btn('kind:'+v,n,'row '+(S.kind===v?'on':''),'','style="--c:'+(v?sty[mapCat(v)][1]:sty['전체'][1])+'"')).join('')
 }else if(page==='story'){
  html=['','1','2','3','4','5'].map(ch=>btn('ch:'+ch,ch?ch+'장':'전체','row '+(S.chapter===ch?'on':''),'','style="--c:#ff8fae"')).join('')
 }else html=btn('box:book',I('Bookmark',15)+'저장 '+state.book.size,'row '+(S.box==='book'?'on':''),'','style="--c:#ff8fae"')+btn('box:done',I('CircleCheck',15)+'완료 '+state.done.size,'row '+(S.box==='done'?'on':''),'','style="--c:#73e1c3"')+btn('backup',I('Download',15)+'백업','row','저장 목록 내보내기 또는 불러오기')
 $('cats').innerHTML=html
}
const outfitTags=['세트','상의','모자','안경','가면','액세서리']
const match=(g,q)=>q==='검'?/단검|나이프|근접|마체테|knife|blade|machete/i.test(g.search):!q||norm(q)&&g.search.includes(norm(q))||q.trim().split(/\s+/).every(w=>g.search.includes(norm(w)))
const isAction=g=>!!g.action
const hairView=()=>page==='guide'&&S.cat==='헤어·잡지'
const hairTypes=['헤어','수염','메이크업','타투']
const hairPeople=[['','전체'],['루시아','루시아'],['제이슨','제이슨'],['공통','공통']]
const selectedPerson=()=>hairView()?(S.hairWho??S.who):S.who
const supportsStyle=(who,t)=>!who||guide.some(g=>g.cat==='헤어·잡지'&&g.who===who&&g.tags.some(u=>u.includes(t)))
const hairTagsFor=who=>S.tags.filter(t=>!hairTypes.includes(t)||supportsStyle(who,t))
function hairSegments(){
 const selected=selectedPerson()
 const controls=hairPeople.map(([key,label])=>{
  const n=key===selected?rows.length:filtered(key,hairTagsFor(key)).length
  return btn('hair:'+key,label+' <b>'+f(n)+'</b>','',label+' '+f(n)+'종','aria-pressed="'+(selected===key)+'"')
 }).join('')
 const hairOn=S.tags.includes('헤어'),person=['루시아','제이슨'].includes(selected)
 const hint=hairOn?(person?selected+'의 헤어스타일':'두 사람의 헤어스타일'):selected==='공통'?'두 사람 모두 쓸 수 있는 타투예요.':person?selected+' 전용 · 헤어와 '+(selected==='루시아'?'메이크업':'수염'):'두 사람의 타투는 ‘공통’에 모았어요.'
 const toggle=selected!=='공통'?btn('hairOnly',I(hairOn?'CircleCheck':'Scissors',14)+'헤어만 보기','hair-only','','aria-pressed="'+hairOn+'"'):''
 return '<div class="hair-segments" role="group" aria-label="스타일 적용 인물" aria-describedby="hair-hint">'+controls+'</div>'+
  '<div class="hair-options"><span id="hair-hint">'+e(hint)+'</span>'+toggle+'</div>'
}
function chooseHairPerson(value,fromSelect=false){
 if(!hairView()||!hairPeople.some(([key])=>key===value))return
 S.tags=hairTagsFor(value)
 S.hairWho=value;S.limit=40;refresh()
 const focus=fromSelect?$('who'):$('list').querySelector('.hair-segments [aria-pressed="true"]')
 focus?.focus({preventScroll:true})
}
function filtered(who=selectedPerson(),tags=S.tags){
 const isHair=hairView()
 let source=page==='story'?story:page==='atlas'?atlas:page==='saved'?[...state[S.box]].reverse().map(k=>index.get(k)).filter(Boolean):guide
 const bounds=map.getBounds(),c=map.getCenter(),q=S.q.trim(),words=q.split(/\s+/).map(norm),qn=norm(q)
 let r=source.filter(g=>{
  if(S.cat!=='전체'&&guideCat(g)!==S.cat)return false
  if(S.kind&&g.kind!==S.kind&&g.key!==S.kind)return false
  if(S.chapter&&+S.chapter!==g.chapter)return false
  if(who&&(isHair?g.who!==who:!(g.who||'').includes(who)&&!['공통','각자 진행','혼자 진행','진행한 인물'].includes(g.who)))return false
  if(S.status==='pending'&&state.done.has(g.id)||S.status==='bookmark'&&!state.book.has(g.id)||S.status==='done'&&!state.done.has(g.id))return false
  if(S.district&&g.region!==S.district)return false
  if(S.area&&(!g.hasMap||!bounds.contains([-g.y,g.x])))return false
  if(q==='검'&&!/단검|나이프|근접|마체테|knife|blade|machete/i.test(g.search))return false
  if(q&&q!=='검'&&!g.search.includes(qn)&&!words.every(w=>g.search.includes(w)))return false
  if(tags.some(t=>S.cat==='의상'&&outfitTags.includes(t)?!g.tags.includes(t):hairTypes.includes(t)&&S.cat==='헤어·잡지'?!g.tags.some(u=>norm(u).includes(norm(t))):t==='검'?!/단검|나이프|마체테|knife|blade/i.test(g.search):t==='보상 사진'?!rewardPhotos(g).length:t==='사진 있음'?!g.pics?.length:t==='위치 있음'?!g.hasMap:t==='시한 주의'?!isLimited(g):t==='보상 미확인'?!g.unknown:t==='조건 공략'?!isAction(g):t==='보상 기재'?g.unknown:!g.search.includes(norm(t))))return false
  return true
 })
 const near=g=>g.hasMap?Math.hypot(g.y+c.lat,g.x-c.lng):1e9
 if(S.sort==='near')r.sort((a,b)=>near(a)-near(b))
 else if(S.sort==='name')r.sort((a,b)=>name(a).localeCompare(name(b),'ko'))
 else if(S.sort==='chapter')r.sort((a,b)=>(a.chapter||10)-(b.chapter||10))
 else if(!qn&&isHair&&who)r.sort((a,b)=>+b.tags.includes('헤어스타일')-+a.tags.includes('헤어스타일'))
 else if(!qn&&S.cat==='의상')r.sort((a,b)=>+(b.cat==='의상')-+(a.cat==='의상'))
 else if(qn)r.sort((a,b)=>+b.mainName.includes(qn)-a.mainName.includes(qn))
 return r
}
function filters(){
 const isguide=page==='guide', isstory=page==='story', isatlas=page==='atlas'
 const groups=Object.entries(D.groups).sort((a,b)=>a[1].localeCompare(b[1],'ko'))
 let sort=sel('sort',[['default',isstory?'진행순':isguide?'추천순':'기본순'],['name','이름순'],['near','지도 중심순'],...(isguide?[['chapter','챕터순']]:[])],S.sort,'정렬')
 if(isstory)sort=sel('kind',[['','모든 미션'],...['메인','선택','놓칠 수 있음','낯선 사람'].map(a=>[a,a])],S.kind,'미션 분류')
 if(isatlas)sort=sel('kind',[['','모든 분류'],...groups],S.kind,'지도 분류')
 let cnt=S.tags.filter(t=>t!=='조건 공략').length+!!selectedPerson()+!!S.district+!!S.status+(isguide&&S.chapter?1:0)
 $('bar').innerHTML='<strong>'+(S.q?'검색 결과':isguide?S.cat==='전체'?'전체 공략':S.cat:isatlas?'지도 지점':isstory?'미션':'내 기록')+' <b>'+f(rows.length)+'</b></strong><span class="grow"></span>'+(isguide?btn('tag:조건 공략',I(S.tags.includes('조건 공략')?'Check':'KeyRound',14)+'해금 위주',S.tags.includes('조건 공략')?'active fast':'fast','조건이 있는 공략 중심으로 보기','aria-pressed="'+S.tags.includes('조건 공략')+'"'):'')+sort+btn('filters',I('SlidersHorizontal',15)+'필터'+(cnt?' '+cnt:''),cnt||S.filter?'active':'','필터 열기 또는 닫기')
 let opts=[]
 if(isguide)opts.push(sel('chapter',[['','모든 챕터'],...[1,2,3,4,5].map(i=>[i,i+'장'])],S.chapter,'시작 챕터가 기재된 항목'))
 if(!isatlas)opts.push(sel('who',hairView()?hairPeople:[['','모든 인물'],['제이슨','제이슨'],['루시아','루시아']],selectedPerson(),hairView()?'스타일 적용 인물':'인물'))
 if(isatlas)opts.push(sel('district',[['','모든 권역'],...[...D.districts.map(i=>i.ko),'북부','중부','서부','동부','남부'].map(i=>[i,i])],S.district,'권역'))
 if(page!=='saved')opts.push(sel('status',[['','모든 상태'],['pending','미완료'],['done','완료'],['bookmark','저장함']],S.status,'기록 필터'))
 let t=['위치 있음'];if(!isstory)t.push('사진 있음')
 if(isguide)t.push('보상 사진','시한 주의','보상 기재',...({'전체':['영구','암호','야간'],'컨테이너':['보상 미확인','보물','잡지','자동차','오토바이'],'아이템':['권총','라이플','검','도구'],'의상':outfitTags,'헤어·잡지':['헤어','수염','타투','메이크업'],'이동수단':['슈퍼카','오토바이','현장발견','얼티밋'],'능력치':['체력','기력','집중력'],'수집·기타':['스캔','카드']}[S.cat]||[]))
 $('filters').hidden=!S.filter
 $('filters').innerHTML=opts.join('')+t.map(t=>btn('tag:'+t,t,S.tags.includes(t)?'on':'')).join('')+btn('reset',I('RotateCcw',13)+'초기화','reset')
}
function mark(g){const yes=state.book.has(g.id);return btn('book:'+g.id,I('Bookmark',19),'mark '+(yes?'is':''),yes?'저장 해제':'보관함에 저장','aria-pressed="'+yes+'"')}
function fallback(){this.hidden=true;this.parentNode.classList.add('broken')}
function picFor(g){
 if(guideCat(g)==='의상'&&rewardPhotos(g)[0]?.url)return rewardPhotos(g)[0].url
 if(['car-girlypop-16','car-ultra-luxe-1'].includes(g.id))return rewardPhotos(g).find(p=>p.url.includes('data.mappulse.gg'))?.url||g.pics[0][1]
 if(!g.pics?.length)return rewardPhotos(g).find(p=>!p.external)?.url||''
 return g.pics[0][1]
}
function record(g){
 let img=picFor(g),label=isStory(g)?g.chapter+'장':g.atlas?g.title:guideCat(g), extra=g.wear&&guideCat(g)==='의상'?[g.chapter&&g.chapter+'장',g.wear].filter(Boolean).join(' · '):isStory(g)?g.kind:g.atlas?'발견 위치':g.unknown?'보상 미확인':g.id.startsWith('car-wyman')?'얼티밋 전용':g.tags.includes('현장발견')?'현장 발견':g.chapter?g.chapter+'장':g.tags.includes('얼티밋 에디션')?'얼티밋':g.cat==='헤어·잡지'&&g.who!=='공통'?'적용 '+g.who:g.cat==='헤어·잡지'?g.who:g.tags[0]||''
 if(extra===label||extra.length>18)extra=''
 const has=state.done.has(g.id)
 let line=isStory(g)?g.en:g.atlas?g.region:g.region+' · '+g.place
 if(g.id==='g-alien')line='켈리 카운티 · 체력·기력·집중력 영구 증가'
 if(g.id==='car-girlypop-16')line='바이스 시티 · 베이사이드 아파트에서 시작'
 if(g.id==='g-curse')line='리틀 하딘 섬 · 세인트 루시아 등대'
 if(g.id==='style-l07')line=g.place
 let mini=''
 if(!img&&g.hasMap){
  let tx=Math.floor(g.x/64),ty=Math.floor(g.y/64)
  if(D.tiles['night/2,'+ty+','+tx])mini='<div class="minimap" data-tile="'+ty+','+tx+'" style="--x:'+((g.x%64)*7.5)+'px;--y:'+((g.y%64)*7.5)+'px"></div><span class="flag">지도</span>'
 }
 let thumb=isStory(g)?'<div class="chno">'+(has?I('CircleCheck',22):g.num?String(g.num).padStart(2,'0'):I('BookOpen'))+'</div>':'<div class="thumb">'+(mini||I(icon(g),29))+(img?'<img alt="" loading="lazy" decoding="async" src="'+e(smallPhoto(img,true))+'" onerror="fallback.call(this)" referrerpolicy="no-referrer">':'')+(has?'<span class="tick">'+I('Check',15)+'</span>':'')+(img&&img===g.pics?.[0]?.[1]&&g.pics[0][0].includes('지도')&&!g.atlas?'<span class="flag">지도</span>':'')+'</div>'
 return '<div class="record '+(isStory(g)?'story':'')+'" data-id="'+g.id+'" style="--c:'+color(g)+'">'+thumb+'<div class="rowtext"><div class="kicker">'+e(label)+(extra?'<span>· &nbsp;'+e(extra)+'</span>':'')+(isLimited(g)&&!isStory(g)?'<span class="alert">'+I('Clock3',12)+' 시한 주의</span>':'')+'</div><div class="item-title"><h3>'+btn('open:'+g.id,e(name(g)),'entry-open')+'</h3>'+gauge(g)+'</div><div class="loc">'+(isStory(g)?'':I('MapPin',14))+'<span>'+e(line)+'</span></div></div>'+mark(g)+'</div>'
}
function renderList(resetScroll=true){
 let list=$('list'),html='',off=resetScroll?0:list.scrollTop
 if(page==='story'&&!S.q){
  const c=+S.chapter
  html='<div class="chapter"><h3>'+(c?c+'장 · '+chapters[c]:'제이슨과 루시아의 이야기')+'</h3><p>'+(c?overview[c-1]:'키 렌토에서 시작한 두 사람이 주 전역의 범죄 사건에 휘말린다. 메인 109개와 선택·시한 의뢰 26개, 낯선 사람 63개를 찾을 수 있다. 번호는 미션 식별용이며 실제 진행 순서는 달라질 수 있다.')+'</p>'+btn('storyGuide','줄거리와 해금 시점 '+I('ChevronRight',15))+'</div>'
 }
 if(page==='guide'&&S.cat==='이동수단'&&!S.q)html+='<div class="callout">'+btn('open:g-moses','차량 등록과 차고 '+I('ChevronRight',13))+'　발견 기록과 영구 소유는 다릅니다. 와이먼 복원 의뢰는 얼티밋 에디션 전용입니다.</div>'
 if(page==='guide'&&S.cat==='의상'&&!S.q)html+='<div class="callout">‘시한 주의’는 임무를 넘기면 놓칠 수 있어요. 필터에서 인물과 옷 종류를 고르세요. '+btn('atlas:clothing','잠수복 포함 의류 지도 '+I('ChevronRight',13))+'</div>'
 if(page==='guide'&&S.cat==='능력치'&&!S.q)html+='<div class="callout">능력치 보상은 완료한 인물에게만 적용될 수 있습니다. 강화하고 싶은 인물로 시작하고, 시한이 있는 의뢰는 먼저 진행하세요.</div>'
 if(page==='guide'&&S.cat==='컨테이너'&&!S.q)html+='<div class="callout">'+btn('open:g-cut','절단기 얻는 법 '+I('ArrowUpRight',13))+'　SCOOP 제보 370곳과 보물·병 편지 등을 묶었습니다. 보상 미확인 지점은 끝에 표시합니다.</div>'
 if(hairView())html+=hairSegments()
 if(hairView()&&!S.q)html+='<div class="callout">잡지를 스캔한 뒤 미용실이나 타투숍에서 적용하세요. '+btn('atlas:magazine','다른 잡지 위치')+'</div>'
 if(page==='guide'&&(S.cat==='아이템'||/카타나|일본도|^검$|무기/.test(S.q)))html+='<div class="callout">'+btn('catalog','게임 장비 도감 '+I('ArrowUpRight',13))+'　카타나의 획득 방법은 확인되지 않았습니다. 검·단검 검색에는 수집용 나이프도 포함됩니다.</div>'
 if(page==='atlas'&&!S.q)html+='<div class="callout">같은 수집품에도 여러 발견 지점이 있을 수 있습니다. 분류에서 금고, 보물, 잡지 등을 고르세요.</div>'
 if(page==='guide'&&S.q){
  let n=atlas.filter(g=>match(g,S.q)).length,m=story.filter(g=>match(g,S.q)).length
  if(n||m)html+='<div class="lineup" style="margin:4px 0 7px">'+(n?btn('cross:atlas','지도에서도 '+f(n)+'곳 '+I('ArrowRight',13),'chip'):'')+(m?btn('cross:story','미션 '+m+'건 '+I('ArrowRight',13),'chip'):'')+'</div>'
 }
 if(!rows.length)html+='<div class="empty">'+I(page==='saved'?'Bookmark':'Search',28)+'<h3>'+(page==='saved'&&!S.q?'아직 기록이 없습니다':'일치하는 항목이 없습니다')+'</h3><p>'+(page==='saved'?'공략 옆 책갈피로 저장하거나 상세에서 완료를 누르세요.':'검색어를 줄이거나 필터를 초기화해 보세요.')+'</p>'+btn(page==='saved'?'nav:guide':'reset',page==='saved'?'해금 공략 둘러보기':'검색·필터 초기화','chip on')+'</div>'
 html+=rows.slice(0,S.limit).map(record).join('')
 if(rows.length>S.limit)html+=btn('more','더 보기 · '+f(S.limit)+' / '+f(rows.length)+' '+I('ChevronDown',15),'more')
 list.innerHTML=html
 for(const el of list.querySelectorAll('.minimap'))el.style.backgroundImage='url("'+D.tiles['night/2,'+el.dataset.tile]+'")'
 list.scrollTop=off
}
function refresh(resetScroll=true){
 if(current)return
 rows=filtered()
 $('search').querySelector('kbd').hidden=!!S.q;$('search').querySelector('.icon').hidden=!S.q
 displayCats();filters();renderList(resetScroll);tools()
 draw()
}
const map=L.map('map',{crs:L.CRS.Simple,minZoom:-.25,maxZoom:6.25,zoomSnap:.25,zoomDelta:.75,zoomControl:false,attributionControl:false,maxBounds:[[-884,70],[-102,742]],maxBoundsViscosity:.8,preferCanvas:true,fadeAnimation:false,zoomAnimation:false})
// 처음 열 때와 사용자가 전역을 요청할 때만 같은 범위로 맞춘다.
function showWorld(){
 const small=map.getSize().x<500
 map.fitBounds([[-781,175],[-208,634]],{padding:small?[12,55]:[38,76],animate:false})
}
showWorld()
let layer,useDetail=true,hideMapLabels=false
function setMapMode(detail){
 if(useDetail===detail)return
 useDetail=detail
 baseLayer()
}
function toggleMapLabels(hide){
 if(!D.public||hide===hideMapLabels)return
 hideMapLabels=hide
 $('mapArea').classList.toggle('clearView',hide)
 $('hideMarkers').setAttribute('aria-pressed',String(hide))
 $('hideMarkers').textContent=hide?'표시 복원':'표시 숨기기'
 if(!useDetail)baseLayer()
}
function detailedMap(){
 const theme=state.day?'day':'night'
 const tiles=L.tileLayer('https://gta6.fbritoferreira.com/tiles/'+theme+'/{z}/{z},{y},{x}.webp',{
  tileSize:256,minZoom:map.getMinZoom(),maxZoom:map.getMaxZoom(),
  minNativeZoom:0,maxNativeZoom:5,noWrap:true,bounds:[[-832,128],[-192,704]],
  keepBuffer:1,referrerPolicy:'no-referrer',updateWhenIdle:true
 })
 // A retired layer must never reset the current view after a quick theme switch.
 let timeout,failed=false
 const stop=()=>clearTimeout(timeout)
 const fallback=()=>{
  if(layer!==tiles||!map.hasLayer(tiles))return
  setMapMode(false)
  toast('상세 지도를 불러오지 못해 기존 약도로 전환했어요.')
 }
 tiles.on('loading',()=>{stop();failed=false;timeout=setTimeout(fallback,12000)})
 tiles.on('tileerror',()=>{failed=true})
 // Leaflet still uses the map after dispatching load. Remove the layer on the next turn.
 tiles.on('load',()=>{stop();if(failed)timeout=setTimeout(fallback,0)})
 tiles.on('remove',stop)
 return tiles
}
if(D.public){
 $('layer-options').hidden=false
 $('credit-note').hidden=false
 $('showHD').onclick=()=>setMapMode(true)
 $('showSketch').onclick=()=>setMapMode(false)
 $('hideMarkers').onclick=()=>toggleMapLabels(!hideMapLabels)
}
function baseLayer(){
 if(layer)layer.remove()
 if(D.public){
  $('showHD').setAttribute('aria-pressed',String(useDetail))
  $('showSketch').setAttribute('aria-pressed',String(!useDetail))
  $('mapArea').classList.toggle('hd',useDetail)
  $('mapArea').classList.toggle('daymap',state.day)
  layer=useDetail?detailedMap():window.createSketchLayer(D,{districtLabels:false,hideLabels:hideMapLabels})
  layer.addTo(map)
  return
 }
}

baseLayer()
const points=L.layerGroup().addTo(map),labels=L.layerGroup().addTo(map)
function frame(items,limit=4.5){
 const pts=items.filter(g=>g.hasMap).map(g=>[-g.y,g.x]);if(!pts.length)return
 map.fitBounds(pts,{paddingTopLeft:[52,88],paddingBottomRight:[55,106],maxZoom:limit,animate:false})
}
const mapPositions=[...D.districts,{name:'Mount Kalaga',ko:'칼라가산',x:350,y:270},{name:'Grassrivers',ko:'그래스리버스',x:383,y:535},{name:'Leonida Keys',ko:'리오나이다 키스',x:380,y:702},{name:'Millport',ko:'밀포트',x:471,y:309}]
function tools(){
 $('mapTools').innerHTML='<label class="glass">'+I('MapPin',16)+sel('jump',[['','지역 이동'],['world','리오나이다 전역'],...mapPositions.map((l,i)=>[i,l.ko])],'','지역 이동')+'</label>'+(current?btn('frame',I('Scan',16)+'경로 전체','glass'):btn('area',I(S.area?'Check':'Scan',16)+'이 지역만 보기','glass '+(S.area?'active':'')))
 $('compass').innerHTML='N<svg width="34" height="36" viewBox="0 0 34 36"><circle cx="17" cy="18" r="16" fill="#121928bb" stroke="#ffffff77"/><path d="M17 4l-7 19 7-4z" fill="#ff709d"/><path d="M17 4l7 19-7-4z" fill="white"/><path d="M17 22l-4 2 4 7 4-7z" fill="#c0c6d3"/></svg>'
 $('controls').innerHTML=btn('day',I(state.day?'Moon':'Sun',20),'glass',state.day?'야간 지도':'주간 지도')+btn('frame',I('LocateFixed',20),'glass','선택한 지점 전체 보기')+'<div class="glass stack">'+btn('plus',I('Plus',20),'','지도 확대')+btn('minus',I('Minus',20),'','지도 축소')+'</div>'
 $('attribution').innerHTML=btn('info',I('Info',12)+'이용 안내')
 $('legend').hidden=!!current||page==='story'||page==='saved'
 $('legend').innerHTML=(page==='atlas'?['이동수단','아이템','컨테이너','헤어·잡지','의상','수집·기타','장소','능력치']:cats.slice(1)).map((t,i)=>{
 const key=page==='atlas'?['vehicle','weapon','scoop','magazine','clothing','card','building','event'][i]:t,cat=page==='atlas'?S.kind:S.cat
 const txt=page==='atlas'?['차량','무기','상자','잡지','의상','카드','명소','이벤트'][i]:short[i+1]
 return btn((page==='atlas'?'kind:':'cat:')+key,'<i style="--c:'+sty[t][1]+'"></i>'+txt,cat&&cat!=='전체'&&cat!==key?'off':'')
 }).join('')
}
let routePoints=[]
function route(g){
 const places=g.hasMap?[g]:[]
 for(const id of (g.route||[]))if(point[id]&&!places.some(x=>x.id===point[id].id))places.push(point[id])
 return places.map((t,i)=>({...t,rname:g.routeLabels?.[i]||(i===0?(g.route?.length?'대표 위치':'위치'):D.groups[t.key]+' '+i)}))
}
function mapDrawStatus(t=''){$('mapStatus').hidden=!t;$('mapStatus').innerHTML=t}
function draw(){
 points.clearLayers();labels.clearLayers();activePins=[];liveGroup=[]
 const z=map.getZoom(),rect=map.getBounds(),size=map.getSize()
 const data=current?routePoints:rows
 if(current&&!data.length)mapDrawStatus('확인된 지도 좌표가 없습니다. '+(current.pics?.some(p=>p[0].includes('지도'))?'공략의 지도 사진을 확인하세요.':'등록된 위치 설명을 참고하세요.'))
 else if(!current&&!data.length)mapDrawStatus('표시할 지점이 없습니다. 검색어와 지역 필터를 확인하세요.')
 else if(!data.some(p=>p.hasMap))mapDrawStatus('위치가 특정되지 않은 항목입니다. 목록에서 공략을 선택하세요.')
 else mapDrawStatus()
 const groupSize=current?25:(z>=5?41:z>=3?56:74)
 const taken=[],grouped=[]
 for(const g of data){
  if(!g.hasMap||!rect.contains([-g.y,g.x]))continue
  const p=map.latLngToContainerPoint([-g.y,g.x])
  const cell=grouped.find(u=>Math.abs(p.x-u.p.x)<groupSize&&Math.abs(p.y-u.p.y)<groupSize)
  if(cell&&!current){cell.g.push(g);continue}
  grouped.push({p,g:[g]})
 }
 if(!grouped.length&&data.some(t=>t.hasMap))mapDrawStatus('현재 화면 밖에 지점이 있습니다. '+btn('frame','위치 보기','chip on'))
 const high=z>3.75
 for(let {p,g} of grouped){
  const focus=current&&g.includes(routePoints[routeIndex])
  const a=g[0],radius=current?37:high?32:z<1?28:34,kind=current?current:a
  let groupIdx=liveGroup.push(g)-1
  let title=current?(g[0].rname+' · '+name(a)):name(a)+(g.length>1?' 외 '+(g.length-1)+'곳':'')
  const html='<span class="pin '+(focus?'current':'')+' '+(state.done.has(kind.id)?'checked':'')+'" style="--c:'+color(kind)+'">'+(current&&data.length>1?'<em>'+(data.indexOf(a)+1)+'</em>':I(state.done.has(kind.id)?'Check':icon(kind),radius>30?18:15))+(g.length>1?'<b>'+g.length+'</b>':'')+'</span>'
  let marker=L.marker([-a.y,a.x],{icon:L.divIcon({className:'map-marker',html,iconSize:[radius,radius]}),riseOnHover:true,zIndexOffset:focus?2000:0,alt:title,keyboard:true,autoPanOnFocus:false})
  marker.on('click',()=>{if(current){seek(data.indexOf(a),true);return}if(g.length===1)openItem(a.id);else showGroup(groupIdx)})
  marker.bindTooltip(e(title),{direction:'top',offset:[0,-radius/2-3],opacity:1}).addTo(points)
  marker.getElement().setAttribute('aria-label',title)
  activePins.push({marker,g});taken.push([p.x,p.y])
 }
 let texts=[]
 for(const d of mapPositions){
  if(!rect.contains([-d.y,d.x]))continue
  let p=map.latLngToContainerPoint([-d.y,d.x])
  const big=(z>=1.75&&['Vice City','Port Gellhorn','Ambrosia'].includes(d.name))
  let dx=0,dy=0,ok=false
  for(const [u,v] of [[0,0],[0,-33],[0,33],[40,-20],[-50,0],[20,54],[-35,-52]]){
   if(taken.some(([x,y])=>Math.abs(x-p.x-u)<(big?83:68)&&Math.abs(y-p.y-v)<35)||texts.some(([x,y])=>Math.abs(x-p.x-u)<130&&Math.abs(y-p.y-v)<45))continue
   if(p.y+v<55||p.y+v>size.y-53||p.x+u<50||p.x+u>size.x-55)continue
   ok=true;dx=u;dy=v;break
  }
  if(!ok&&z<1.5)continue
  if(!ok){
   if(!big)continue
   const top=taken.findIndex(([x,y])=>Math.abs(x-p.x)<80&&Math.abs(y-p.y)<35)
   if(top>=0)continue
  }
  texts.push([p.x+dx,p.y+dy])
  L.marker(map.containerPointToLatLng([p.x+dx,p.y+dy]),{interactive:false,keyboard:false,icon:L.divIcon({className:'mlabel '+(big?'big':''),html:d.ko+'<small>'+d.name+'</small>',iconSize:[158,42]})}).addTo(labels)
 }
}
function seek(n,fromMap=false){
 toggleMapLabels(false)
 routeIndex=n;let g=routePoints[n];if(!g)return
 map.setView([-g.y,g.x],Math.max(4.75,map.getZoom()),{animate:false});draw()
 $$('#route button').forEach((b,i)=>b.classList.toggle('on',i===n))
 const url=g.pics?.[0]?.[1]
 $('mapcard').hidden=false;$('mapcard').innerHTML='<div style="display:flex;align-items:center;gap:12px">'+(url?btn('zoompic','<img alt="지점 사진" style="width:82px;height:58px;border-radius:7px;display:block;object-fit:cover" src="'+e(smallPhoto(url,true))+'" onerror="this.parentNode.hidden=true">'):'')+'<div><strong>'+(n+1)+' · '+e(g.rname)+'</strong><p>'+e(name(g))+'</p></div>'+btn('closemap',I('X',15),'icon','닫기')+'</div>'
 currentImageURL=url
 if(!fromMap&&isMobile())mobile(true)
}
map.on('moveend',()=>{if(!current&&(S.area||S.sort==='near')){rows=filtered();filters();renderList()}draw()})
map.on('click',()=>{$('mapcard').hidden=true})
function dialog(html){
 const box=$('modal')
 box.innerHTML=btn('close',I('X',21),'icon close','닫기')+html
 if(!box.open)box.showModal();box.scrollTop=0
}
function showGroup(i){
 const a=liveGroup[i]
 dialog('<h2>이 지점 주변 '+a.length+'곳</h2>'+btn('fitgroup:'+i,I('Scan',16)+'이 구역 확대','chip on')+'<div class="group-list" style="margin-top:12px">'+a.map(g=>btn('open:'+g.id,I(icon(g))+e(name(g))+'<small>'+e(g.atlas?g.title:g.cat)+'</small>','','','style="--c:'+color(g)+'"')).join('')+'</div>')
}
const categoryPages={outfits:'의상',hair:'헤어·잡지'}
function historyKey(){
 const tab=page==='guide'&&Object.keys(categoryPages).find(key=>categoryPages[key]===S.cat)
 try{history.replaceState(null,'',location.pathname+location.search+'#'+(current?current.id:tab||page))}catch{}
}
function openItem(id,viaQuest=false,restore=null){
 if(!viaQuest)trail.length=0
 let g=index.get(id);if(!g)return
 $('modal').close()
 toggleMapLabels(false)
 if(!current){returnScroll=$('list').scrollTop;lastMap=[map.getCenter(),map.getZoom()]}
 current=g;pagePhoto=restore?.pic||0;routeIndex=restore?.route||0;routePoints=route(g)
 $('mapcard').hidden=true;$('browse').hidden=true;$('detail').hidden=false
 mobile(false);detail();$('detail').scrollTop=restore?.scroll||0;tools()
 if(routePoints.length)frame(routePoints,5)
 draw();historyKey()
}
function back(){
 if(!current)return
 if(trail.length){const last=trail.pop();openItem(last.id,true,last);return}
 current=null;$('mapcard').hidden=true;$('detail').hidden=true;$('detail').innerHTML='';$('browse').hidden=false
 if(lastMap)map.setView(lastMap[0],lastMap[1],{animate:false})
 mobile(false);refresh(false);$('list').scrollTop=returnScroll;historyKey()
}
const rewardPhotos=g=>D.rewards[g.id]||[]
function rewardBlock(g){
 const images=rewardPhotos(g)
 if(!images.length)return e(g.reward)
 const words=g.reward.replace(/^고유 (수집품|권총|라이플) · /,'')
 const label=g.id==='car-girlypop-16'?'분홍 피스터 그라울러':words
 const separate=images.every(p=>p.external)
 const content='<span>'+e(label)+'</span><small>'+I(separate?'ArrowUpRight':'Image',16)+(separate?'사진 열기':'사진 보기')+'</small>'
 return (separate?'<a target="_blank" rel="noopener noreferrer" class="show-reward" href="'+e(images[0].url)+'" aria-label="'+e(label)+' 사진 새 창에서 열기">'+content+'</a>':btn('reward',content,'show-reward',label+' 사진 보기','aria-haspopup="dialog"'))+(g.id==='car-girlypop-16'?'<span class="bonus">차고 이용권도 함께 얻습니다.</span>':'')
}
const smallPhoto=(url,isList=false)=>D.sizes?.[url]?.[isList?0:1]||photo(url)
function gallery(g){
 if(!g.pics?.length)return ''
 const [name,u]=g.pics[pagePhoto]
 return '<button class="picture" data-act="light" aria-label="'+e(name)+' 사진 확대"><img alt="'+e(name)+'" src="'+e(smallPhoto(u))+'" onload="this.style.maxWidth=this.naturalWidth+\'px\'" onerror="recoverPhoto(this)"><span class="big">'+I('Expand',17)+'</span><span class="cap">'+e(name)+'</span></button>'+(g.pics.length>1?'<div class="strip">'+g.pics.map((p,i)=>btn('pic:'+i,e(p[0]),i===pagePhoto?'on':'','','aria-pressed="'+(i===pagePhoto)+'"')).join('')+'</div>':'')
}
function recoverPhoto(image){
 const url=current?.pics?.[pagePhoto]?.[1]
 if(url&&!image.dataset.retried&&D.sizes?.[url]){
  image.dataset.retried='1'
  image.src=url
  return
 }
 image.hidden=true
 image.insertAdjacentText('afterend','사진을 불러오지 못했습니다.')
}
let shots=[],shotNo=0,mode='',touch=null,zoomed=false
function showLight(url,reward=false){
 const g=current
 if(!g)return
 mode=reward?'reward':url?'map':'gallery'
 shots=reward?rewardPhotos(g).filter(p=>!p.external):url?[{label:'위치 사진',url}]:g.pics.map(([label,url])=>({label,url}))
 if(!shots.length)return
 shotNo=mode==='gallery'?pagePhoto:0
 const l=$('light')
 l.setAttribute('aria-label',reward?'보상 사진':'사진 확대')
 l.innerHTML='<div class="lightbar"><strong id="shot-title"></strong><span id="shot-no"></span>'+btn('closeLight',I('X',21),'icon','사진 닫기')+'</div><div id="photo-stage"></div><div class="photo-foot"><span id="pixels" aria-live="polite"></span><button type="button" id="actual" data-act="actual" hidden></button></div>'+(shots.length>1?'<div class="shot-controls">'+btn('prev',I('ChevronLeft',20)+'이전','','이전 사진')+'<div id="shot-dots"></div>'+btn('next','다음'+I('ChevronRight',20),'','다음 사진')+'</div>':'')
 if(!l.open)l.showModal()
 paintLight()
}
function setZoom(on,point){
 const stage=$('photo-stage'),img=stage?.querySelector('img')
 if(!img?.naturalWidth)return
 const box=img.getBoundingClientRect()
 const x=point&&box.width?(point.clientX-box.x)/box.width:.5
 const y=point&&box.height?(point.clientY-box.y)/box.height:.5
 zoomed=on
 stage.classList.toggle('zoom',on)
 $('actual').setAttribute('aria-pressed',String(on))
 $('actual').innerHTML=on?I('Scan',16)+'화면에 맞추기':I('Maximize',16)+'원본 크기'
 if(on){
  stage.scrollLeft=img.clientWidth*x-stage.clientWidth/2
  stage.scrollTop=img.clientHeight*y-stage.clientHeight/2
 }else{stage.scrollLeft=0;stage.scrollTop=0}
}
function paintLight(){
 const {label,url}=shots[shotNo]
 $('shot-title').textContent=label
 $('shot-no').textContent=shots.length>1?(shotNo+1)+' / '+shots.length:''
 const stage=$('photo-stage')
 const full=$('actual')
 full.hidden=true
 $('pixels').textContent=''
 zoomed=false
 stage.classList.remove('zoom','canzoom')
 stage.innerHTML='<span role="status">사진 불러오는 중…</span>'
 const img=new Image()
 img.alt=label
 img.referrerPolicy='no-referrer'
 img.onload=()=>{
  if(!stage.contains(img))return
  stage.firstElementChild.remove()
  img.hidden=false
  const w=img.naturalWidth,h=img.naturalHeight
  $('pixels').textContent=w+' × '+h
  if(w>img.clientWidth+1||h>img.clientHeight+1){
   full.hidden=false
   stage.classList.add('canzoom')
   setZoom(false)
   img.onclick=ev=>setZoom(!zoomed,ev)
  }
 }
 img.onerror=()=>{
  if(!stage.contains(img))return
  if(!img.dataset.retried&&D.sizes?.[url]){
   img.dataset.retried='1';img.src=smallPhoto(url);return
  }
  stage.innerHTML='<p>사진을 불러오지 못했습니다.<br>'+link('사진 새 창에서 열기',url)+'</p>'
 }
 img.hidden=true
 stage.append(img)
 img.src=photo(url)
 if($('shot-dots'))$('shot-dots').innerHTML=shots.map((_,i)=>'<i class="'+(i===shotNo?'lit':'')+'"></i>').join('')
 if(mode==='gallery'&&shotNo!==pagePhoto){pagePhoto=shotNo;$('gallery').innerHTML=gallery(current)}
}
$('light').addEventListener('touchstart',ev=>{
 touch=!zoomed&&ev.touches.length===1?[ev.touches[0].clientX,ev.touches[0].clientY]:null
},{passive:true})
$('light').addEventListener('touchend',ev=>{
 if(!touch||zoomed||shots.length<2)return
 const t=ev.changedTouches[0],dx=t.clientX-touch[0],dy=t.clientY-touch[1]
 touch=null
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.6)action(dx<0?'next':'prev')
},{passive:true})
$('light').addEventListener('close',()=>{if(!$('light').open){$('light').replaceChildren();shots=[];touch=null;zoomed=false}})
function endings(){
 return '<details><summary>결말 스포일러 열기 · 다리에서의 선택</summary><p>다리까지 온 경로에서 ‘항복은 없다’를 선택하거나 ‘헤엄쳐 도망치기’를 선택하고 루시아가 내리지 않으면 두 사람이 모두 목숨을 잃는다.</p><p>‘헤엄쳐 도망치기’ 이후 하차까지 선택하면 루시아가 뛰어들고 제이슨은 체포된다. 한 사례에서는 ‘보호 구금’ 전에 가족 저축에 200만 달러를 넣어 둔 경우 석방과 재회의 장면이 이어졌다.</p><p>이 돈은 모든 엔딩의 필수 조건이 아니다. 관계와 범죄 성향에 따라 다리에 가지 않는 경로도 보고됐다. 일부 분기는 아직 확인되지 않았다.</p></details>'
}
function storyText(g){
 let c=g.chapter
 return (g.mission?'<div class="reward"><strong>'+I('Flag',16)+'미션 포인트</strong>'+e(g.mission)+'</div>':'')+followUps(g)+'<div class="detail-place">'+I('UserRound',16)+e([g.giver&&'의뢰인 '+g.giver,g.who&&'진행 '+g.who].filter(Boolean).join(' · ')||'챕터 '+c)+'</div><div class="chapter"><h3>'+c+'장 · '+chapters[c]+'</h3><p>'+overview[c-1]+'</p></div><h3>이 장에서 놓치기 쉬운 것</h3><p>'+milestones[c-1]+'</p>'+(g.kind==='놓칠 수 있음'?'<div class="callout"><strong>시한 주의</strong>　모래시계가 보이면 다른 메인 의뢰보다 먼저 진행하세요.</div>':'')+btn('chapterlinks:'+c,'시작 챕터가 같은 공략 '+I('ArrowRight',15),'chip on')+(c===5?endings():'')
}
function detail(){
 let g=current,st=isStory(g),a=g.atlas,done=state.done.has(g.id),saved=state.book.has(g.id)
 let title=name(g)
 let locstr=st?g.place:a?g.region:(g.place.startsWith(g.region)?'':g.region+' · ')+g.place
 let group=g.atlas?byMid[g.mid]||[]:g.mapId?(byMid[g.mapId]||[]).filter(a=>a!==g):[]
 if(st)group=[]
 if(st){
  let ref={'get-shirleys-rum':'g-rum','steal-the-scooter':'g-rum','meet-the-heders':'g-cut','safe-word':'g-gil','moses':'g-moses','welcome-to-vice-city':'car-girlypop-16','search-the-dive-sites':'box-kenton','island-dreams':'box-kenton','gellhorns-missing-tourists':'collect-missing','president-russos-bunkers':'g-bunker','ufo-abduction':'g-alien','the-final-flush':'g-flush','mushroom-trip':'g-maze','the-missing-link':'g-monty','collect-chemicals-for-kyle':'g-kyle','ring-the-bell':'g-ring','steal-the-zorrusso-for-randy':'g-clone','defeat-satan':'g-satan','project-rumba-brainwashing':'g-rumba','don-gone':'g-donn','yasmanis-jewelry-jobs':'g-snap'}[g.id.slice(6)]
  if(ref)group=[...new Set([index.get(ref),...group])]
 }
 if(g.id==='box-kenton')group.push(index.get('g-scuba'))
 if(g.id.startsWith('box-treasure-'))group.push(index.get('box-kenton'))
 if(g.id.startsWith('box-bottle-'))group.push(...guide.filter(i=>i.id.startsWith('box-bottle-')&&i.id!==g.id))
 if(g.id==='g-bunker')group.push(index.get('g-rumba'))
 if(g.id==='g-rumba')group.push(index.get('g-bunker'))
 if(g.id==='g-rum')group.push(index.get('g-parrot'))
 if(g.id==='g-parrot')group.push(index.get('g-rum'))
 if(g.id==='g-cut')group.push(index.get('story-meet-the-heders'))
 if(g.id==='g-moses')group.push(index.get('story-moses'))
 if(g.id==='g-rum')group.push(index.get('story-steal-the-scooter'))
 if(g.id==='car-ultra-luxe-1')for(let j=1;j<=5;j++)group.push(index.get('car-mural-'+j))
 if(g.id.startsWith('car-mural-'))group.push(index.get('car-ultra-luxe-1'))
 if(g.related)group.push(...g.related.map(id=>index.get(id)))
 const nearby=new Set([...gatesFor(g).map(([,x])=>x),...(reverseLinks.get(g.id)||[]).map(([,x])=>x)])
 group=[...new Set(group)].filter(item=>item&&!nearby.has(item))
 const related=group.length?'<h3>관련 공략</h3><div class="lineup">'+group.map(g=>btn('quest:'+g.id,e(g.title)+I('ChevronRight',14),'chip')).join('')+'</div>':''
 $('detail').innerHTML='<div class="dtop">'+btn('back',I('ArrowLeft')+(trail.length?'이전 공략':'목록으로'))+'<span class="grow"></span>'+btn('complete:'+g.id,I('CircleCheck')+(done?'완료됨':'완료 표시'),done?'checked':'')+mark(g)+'</div><div class="dmain" style="--c:'+color(g)+'"><div class="kicker">'+I(icon(g),16)+e(a?g.title:guideCat(g))+(g.chapter?'<span>· '+g.chapter+'장</span>':'')+(st?'<span>· '+e(g.kind)+'</span>':!a?'<span>· '+e(g.cat==='헤어·잡지'&&g.who!=='공통'?'적용 '+g.who+(g.id==='style-l15'?'':' · 스캔 공통'):g.who)+'</span>':'')+(isLimited(g)?'<span class="alert">시한 주의</span>':'')+'</div><div class="item-title"><h2>'+e(title)+'</h2>'+gauge(g,true)+'</div><div class="en">'+e(a?g.type:g.en)+'</div><div id="gallery">'+gallery(g)+'</div>'+mediaLinks(g)+(locstr?'<div class="detail-place">'+I('MapPin',17)+'<div>'+e(locstr)+'</div></div>':'')+
 (routePoints.length>1?'<div class="lineup" id="route">'+routePoints.map((p,i)=>btn('seek:'+i,(i+1)+'. '+e(p.rname),'chip '+(routeIndex===i?'on':''))).join('')+'</div>':'')+
 timingBlock(g)+(st?storyText(g):a?'<div class="callout">'+(g.edition==='ultimate'?'<strong>얼티밋 에디션</strong><br>':'')+'같은 물품을 여러 곳에서 발견할 수 있어요.</div>':('<div class="reward '+(g.unknown?'caution':'')+'"><strong>'+I(g.unknown?'TriangleAlert':'Trophy',17)+(g.unknown?'위치 제보':'얻는 것'+(g.wear?' · '+e(g.wear):''))+'</strong>'+rewardBlock(g)+'</div><h3>'+(g.unknown?'위치 확인 방법':'진행 순서')+'</h3><ol class="steps">'+g.steps.map(s=>'<li>'+e(s)+'</li>').join('')+'</ol>'+(g.note?'<div class="callout">'+e(g.note)+'</div>':'')))+
 (['outfit-eris-narcos','outfit-eris-cap'].includes(g.id)?'<div class="lineup">'+btn('atlas:hoop','농구 골대 지도 열기 '+I('ArrowRight',15),'chip on')+'</div>':'')+
 (g.id==='box-kenton'?'<div class="lineup">'+btn('treasures','보물 41점 찾기 '+I('ArrowRight',15),'chip on')+'</div>':g.id==='g-cut'?'<div class="lineup">'+btn('catlink:컨테이너','컨테이너 찾기 '+I('ArrowRight',15),'chip on')+'</div>':'')+related+
 '<button class="primary '+(done?'checked':'')+'" data-act="complete:'+g.id+'">'+I(done?'CheckCheck':'CircleCheck')+(done?'완료됨 · 취소하기':'완료로 표시')+'</button></div>'
}
function showStory(){
 dialog('<h2>제이슨과 루시아의 이야기</h2><p>바이스 시티가 있는 리오나이다 주. 출소한 루시아 카미노와 제이슨 듀발은 둘만의 생활을 꾸리려 하지만, 작은 일 하나가 어긋나면서 주 전역의 범죄에 얽힌다.</p><div class="callout">게임 내 분홍색 바탕의 표식은 주요 임무다. 모래시계가 뜨는 선택 의뢰는 미루지 않는 편이 좋다.</div>'+chapters.slice(1).map((s,i)=>'<details '+(String(i+1)===S.chapter?'open':'')+'><summary>'+(i+1)+'장 · '+s+'</summary><p>'+overview[i]+'</p><p>'+milestones[i]+'</p>'+btn('chapterlinks:'+(i+1),'이 장의 해금 공략 '+I('ArrowRight',14),'chip on')+'</details>').join('')+endings())
}
function info(){
 dialog('<h2>이용 안내</h2><p>GTA 6 해금노트는 스토리 모드용 비공식 팬 가이드입니다. Rockstar Games와 제휴 관계가 없습니다.</p><div class="popup-nav">'+btn('progress',I('Gamepad2')+'내 진행')+btn('storyGuide',I('BookOpen')+'스토리 안내')+btn('catalog',I('Backpack')+'게임 장비 도감')+btn('backup',I('Download')+'저장·백업')+'</div>'+
 '<h3>특별한 보상 찾기</h3><p>해금 탐색에서 ‘해금 위주’를 켜면 특정 행동이 필요한 공략을 먼저 볼 수 있습니다. 필터에서 ‘보상 사진’을 고르고 ‘얻는 것’ 아래 이름을 누르면 사진이 열립니다. 여러 장이면 좌우로 넘겨 보세요. 사진 아래 숫자는 실제 가로와 세로 픽셀 수입니다. ‘원본 크기’를 누른 뒤 사진 안에서 이동할 수 있습니다.</p>'+
 (D.public?'<h3>지도 보기</h3><p>상세 지도는 Open GTA 6 Map에서 불러오는 비공식 지도예요. 연결이 어려우면 기존 약도로 전환합니다. 표시 숨기기를 누르면 핀과 지명이 사라져요. 표시 복원을 누르거나 공략을 열면 다시 보입니다.</p>':'')+
 '<h3>지도와 진행 기록</h3><p>지도 숫자는 한 구역에 모여 있는 지점 수입니다. 위치와 등장 조건은 게임 버전과 진행 상황에 따라 달라질 수 있습니다. 내 진행, 책갈피, 완료 표시는 사용 중인 브라우저에만 저장됩니다. 외부 사진을 볼 때 사진 제공 서버로 접속합니다.</p>'+
 '<details><summary>이용 허락 및 저작권</summary><p>지도 데이터 © 2026 '+link('Open GTA 6 Map · fbritoferreira 및 기여자','https://github.com/fbritoferreira/gta6')+' · '+link('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/')+'. 지명 번역, 분류 편집, 좌표 단순화 및 약도 재구성. 구역 경계는 근사치입니다.</p><p>Grand Theft Auto VI와 게임 이미지는 Rockstar Games 및 Take-Two Interactive 등 각 권리자에게 권리가 있습니다. 지도 데이터의 이용 허락은 게임 이미지에 적용되지 않습니다.</p><p>Leaflet · Lucide'+(D.public?' · '+link('글자 인식 라이선스','./ocr/NOTICE.txt'):'')+'</p></details>')
}
function catalog(){
 dialog('<h2>게임 장비 도감</h2><p>진행도 메뉴에서 장비 수집 기록을 확인할 수 있습니다. 찾고 싶은 분류를 골라 보세요.</p><div class="popup-nav">'+['권총','라이플','단검','샷건','도구'].map(q=>btn('gear:'+q,q+' 공략')).join('')+btn('atlas:weapon','전체 지도에서 보기')+'</div>')
}
function backup(){dialog('<h2>보관함 백업</h2><p>책갈피 '+state.book.size+'건과 완료 '+state.done.size+'건이 있습니다. '+(persistent?'지금 사용 중인 브라우저에 기록합니다.':'현재 환경에서는 창을 닫으면 기록이 사라질 수 있습니다.')+' 다른 브라우저나 새 파일로 옮길 때 백업을 내려받으세요. 불러온 항목은 기존 기록에 합칩니다.</p><div class="lineup">'+btn('export',I('Download',16)+'백업 파일 저장','primary')+btn('import',I('Upload',16)+'불러오기','chip')+'</div><input type="file" accept=".json" id="importfile" hidden>')
 $('importfile').onchange=async ev=>{
  try{
   let file=ev.target.files[0];if(!file)return;if(file.size>2000000)throw Error()
   let d=JSON.parse(await file.text());if(d.version!==1||!Array.isArray(d.book)||!Array.isArray(d.done))throw Error()
   let v=stateObj(d);for(let k of ['book','done'])for(let id of v[k])state[k].add(id)
   save();$('modal').close();navigate('saved');toast('기존 기록에 합쳤습니다.')
  }catch{toast('읽을 수 없는 파일입니다. 이 가이드의 백업 파일을 선택하세요.')}}
}
function toggle(k,id){
 let a=state[k],was=a.has(id);if(was)a.delete(id);else a.add(id);save();navbar()
 if(current){let off=$('detail').scrollTop;detail();$('detail').scrollTop=off;draw()}else refresh(false)
 toast(k==='book'?(was?'저장을 해제했습니다.':'보관함에 저장했습니다.'):(was?'완료를 취소했습니다.':'완료로 표시했습니다.'))
}
document.addEventListener('change',ev=>{
 const {id,value}=ev.target
 if(id==='who'&&hairView()){chooseHairPerson(value,true);return}
 if(id==='jump'){
  if(value==='world')showWorld()
  else if(value!==''){const a=mapPositions[+value];map.setView([-a.y,a.x],3.5,{animate:false})}
  ev.target.value='';return
 }
 if(['who','status','kind','district','sort','chapter'].includes(id)){S[id]=value;S.limit=40;refresh()}
})
function action(raw){
 const [cmd,value]=raw.split(':')
 if(['nav','open','atlas','chapterlinks','catlink','gear'].includes(cmd))$('modal').close()
 switch(cmd){
 case 'specs':showSpecs(index.get(value));break
 case 'quest':nextQuest(value);break
 case 'progress':showProgress();break
 case 'reward':showLight(null,true);break
 case 'nav':navigate(value);break
 case 'back':back();break
 case 'info':info();break
 case 'storyGuide':showStory();break
 case 'catalog':catalog();break
 case 'backup':backup();break
 case 'import':$('importfile').click();break
 case 'export':{
  const blob=new Blob([JSON.stringify({version:1,book:[...state.book],done:[...state.done]},null,2)],{type:'application/json'})
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='GTA6-내-보관함.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);break}
 case 'done':navigate('saved',{box:'done'});break
 case 'close':$('modal').close();break
 case 'open':openItem(value);break
 case 'clear':S.q='';$('query').value='';$('query').focus();refresh();break
 case 'reset':S=blank();$('query').value='';refresh();historyKey();break
 case 'hair':chooseHairPerson(value);break
 case 'hairOnly':{
  const enable=!S.tags.includes('헤어')
  S.tags=S.tags.filter(t=>!hairTypes.includes(t))
  if(enable)S.tags.push('헤어')
  S.limit=40;refresh();$('list').querySelector('.hair-only')?.focus({preventScroll:true});break
 }
 case 'filters':S.filter=!S.filter;filters();break
 case 'cat':S.cat=S.cat===value?'전체':value;S.tags=S.tags.filter(t=>['조건 공략','보상 사진','사진 있음','위치 있음','시한 주의'].includes(t));S.limit=40;refresh();historyKey();break
 case 'kind':S.kind=S.kind===value?'':value;S.limit=40;refresh();break
 case 'ch':S.chapter=value;S.limit=40;refresh();break
 case 'tag':
  if(hairView()&&hairTypes.includes(value)&&!S.tags.includes(value)){
   S.tags=S.tags.filter(t=>!hairTypes.includes(t))
   if(!supportsStyle(selectedPerson(),value))S.hairWho=''
  }
  S.tags.includes(value)?S.tags.splice(S.tags.indexOf(value),1):S.tags.push(value);S.limit=40;refresh();break
 case 'treasures':navigate('guide',{cat:'컨테이너',q:'켄턴 보물 41점'});break
 case 'gear':navigate('guide',{cat:'아이템',q:value});break
 case 'catlink':navigate('guide',{cat:value});break
 case 'chapterlinks':navigate('guide',{chapter:value,filter:true});break
 case 'cross':navigate(value,{q:S.q});break
 case 'atlas':navigate('atlas',{kind:value});break
 case 'box':S.box=value;refresh();break
 case 'book':toggle('book',value);break
 case 'complete':toggle('done',value);break
 case 'more':S.limit+=60;renderList(false);break
 case 'fitgroup':{
  const group=liveGroup[+value];$('modal').close();frame(group,Math.min(6.25,map.getZoom()+2.25));break}
 case 'pic':pagePhoto=+value;$('gallery').innerHTML=gallery(current);break
 case 'light':showLight();break
 case 'zoompic':showLight(currentImageURL);break
 case 'actual':setZoom(!zoomed);break
 case 'closeLight':$('light').close();break
 case 'prev':case 'next':if(shots.length>1){shotNo=(shotNo+(cmd==='prev'?-1:1)+shots.length)%shots.length;paintLight()}break
 case 'day':state.day=!state.day;save();baseLayer();tools();break
 case 'frame':$('mapcard').hidden=true;if(!current&&S.area){S.area=false;refresh()}if(current&&!routePoints.length||!current&&!rows.length)showWorld();else frame(current?routePoints:rows,5);break
 case 'seek':seek(+value);break
 case 'closemap':$('mapcard').hidden=true;break
 case 'area':S.area=!S.area;refresh();if(isMobile())toast('현재 목록 '+f(rows.length)+'건');break
 case 'plus':map.zoomIn();break
 case 'minus':map.zoomOut();break
 }
}
document.addEventListener('click',ev=>{
 let el=ev.target.closest('[data-act]')
 if(el)action(el.dataset.act)
 else{
  const row=ev.target.closest('#list .record[data-id]')
  if(row)openItem(row.dataset.id)
 }
 if(['modal','light'].includes(ev.target.id)){
  let r=ev.target.getBoundingClientRect()
  if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)ev.target.close()
 }
})
document.addEventListener('keydown',ev=>{
 if($('light').open){if(zoomed&&ev.key==='Escape'){ev.preventDefault();setZoom(false);return}if(!zoomed&&$('light').querySelector('[data-act="next"]')&&['ArrowRight','ArrowLeft'].includes(ev.key))action(ev.key==='ArrowRight'?'next':'prev');return}
 if($('modal').open||ev.isComposing)return
 if(ev.key==='Escape'){if(inMap())mobile(false);else if(current)back();else if(S.q)action('clear');else if(S.filter){S.filter=false;filters()}}
 if(ev.key==='/'&&ev.target.tagName!=='INPUT'){ev.preventDefault();if(current){trail.length=0;back()}mobile(false);$('query').focus()}
})
$('list').addEventListener('mouseover',ev=>{
 let id=ev.target.closest('.record')?.dataset.id
 for(let o of activePins)o.marker.getElement()?.querySelector('.pin')?.classList.toggle('hi',!!id&&o.g.some(t=>t.id===id))
})
$('list').addEventListener('mouseleave',()=>$$('.pin.hi').forEach(b=>b.classList.remove('hi')))
$('home').onclick=()=>navigate('guide')
$('mobile').onclick=()=>mobile(!inMap())
window.addEventListener('resize',()=>{if(!isMobile())mobile(false);map.invalidateSize(false);draw()})
window.addEventListener('hashchange',()=>{
 const to=location.hash.slice(1)
 if($('light').open)$('light').close()
 if($('modal').open)$('modal').close()
 if(Object.hasOwn(categoryPages,to))navigate('guide',{cat:categoryPages[to]})
 else if(index.has(to))openItem(to)
 else navigate(Object.hasOwn(meta,to)?to:'guide')
})
const initialHash=location.hash.slice(1),start=index.get(initialHash)
if(Object.hasOwn(categoryPages,initialHash))navigate('guide',{cat:categoryPages[initialHash]})
else if(start?.wear||start?.cat==='헤어·잡지'&&!start.atlas)navigate('guide',{cat:start.wear?'의상':'헤어·잡지'})
else navigate(Object.hasOwn(meta,initialHash)?initialHash:start?.atlas?'atlas':start&&isStory(start)?'story':'guide')
if(start)openItem(initialHash)
