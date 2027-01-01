// Activity views share the original atlas IDs, map, history, bookmarks and completion state.
const Activities=(()=>{
 'use strict'
 D.icons.Fish='<path d="M6 12c3-5 11-7 16 0-5 7-13 5-16 0ZM6 12 2 8v8l4-4m5-4 1-3 4 3m-5 8 1 3 4-3M16 9a6 6 0 0 0 0 6"/><circle cx="18" cy="11.5" r=".65" fill="currentColor"/>'
 D.icons.Bag='<path d="M9 7h6l2-4-4 1-3-1-3 1 2 3ZM9 7c-3 3-6 6-6 10 0 3 2 4 5 4h8c3 0 5-1 5-4 0-4-3-7-6-10M14 11h-3a1.5 1.5 0 0 0 0 3h2a1.5 1.5 0 0 1 0 3h-3m2-7v8"/>'
 D.icons.Atm='<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M8 9v7l2-1 2 1 2-1 2 1V9m-4 2v1"/>'
 Object.assign(D.groups,{calfish:'캘의 낚시 도전',smash:'보석상·전당포',store:'편의점·주류점'})
 D.icons.RaceFlag='<path d="M4 22V4c6-5 10 4 17-1v12c-7 5-11-4-17 1"/><path d="M4 4q3-2 6 0v6q-3-2-6 0zm6 6q3 2 6 1v6q-3 0-6-1zm6-5q3 0 5-2v6q-2 2-5 2z" stroke="none" fill="currentColor"/>'
 D.icons.Weight='<path d="M7 12h10M2 12h1m18 0h1"/><rect x="3.5" y="5" width="4" height="14" rx="1.4"/><rect x="16.5" y="5" width="4" height="14" rx="1.4"/>'
 const themes={
  fishing:{name:'낚시',icon:'Fish',tone:'#66dccf',groups:{
   cal:{label:'캘의 도전',note:'1챕터 「풍수지리」를 마친 뒤 제이슨으로 캘의 문자를 확인하세요. 지도 핀은 대략적인 위치예요. 문자에 표시된 구역에서 기록을 넘기고 물고기를 놓아주기 전에 사진을 보내세요.',links:['story-feng-shui','car-ripped-shredded-2']},
   spots:{label:'낚시터',note:'핀은 어종이 제보된 수역을 가리켜요. 물고기가 안 보이면 같은 수역에서 자리를 옮겨 보세요. 캘의 도전은 문자에 표시된 별도 구역에서 진행합니다.'},
   gear:{label:'장비·잡지',note:'키 렌토에서 장비와 낚시 잡지를 살펴보세요. 캔디 피시를 노린다면 캔디 케인 루어 위치를 먼저 확인하세요.'}
  },points:D.fishing.points},
  robberies:{name:'강도·약탈',icon:'Bag',tone:'#ffc071',...D.robberies},
  hunting:{name:'사냥',icon:'Target',tone:'#a6db7e',search:'동물, 사냥터, 브렛 의뢰 검색',...D.field.hunting},
  racing:{name:'레이싱',icon:'RaceFlag',tone:'#ff9095',search:'자동차, 오프로드, 코스, 출발지 검색',...D.field.racing},
  gyms:{name:'헬스장',icon:'Weight',tone:'#84c6ff',search:'헬스장, 숙소, 지역, 운동기구 검색',...D.field.gyms}
 }
 const symbols={bret:'FileText',home:'House',street:'CarFront',cal:'Trophy',spots:'Fish',gear:'ShoppingBag',gang:'Target',atm:'Atm',jewelry:'Gem',pawn:'ShoppingBag',cash:'Bag',truck:'CarFront',bank:'House',vault:'LockKeyhole',payday:'FileText',store:'ShoppingBag'}
 const tones={bret:'#ffcf80',home:'#d5a3ff',free:'#80dbb2',cross:'#a9d582',mud:'#ffb176',cal:'#ffd46c',gear:'#9bbcff',gang:'#ff899e',atm:'#7dd6ec',jewelry:'#d4a6ff',pawn:'#b4aaff',cash:'#70e1ac',truck:'#ffb06f',vault:'#ffe188'}
 const entryById=new Map()
 for(const [theme,t] of Object.entries(themes)){
  let order=0
  for(const [id,p] of Object.entries(t.points)){
   const group=t.groups[p.group]
   entryById.set(id,{...p,theme,order:order++,info:group,icon:symbols[p.group]||t.icon,tone:tones[p.group]||t.tone})
  }
 }
 const active=()=>page==='atlas'&&Object.hasOwn(themes,S.activity)
 const where=()=>themes[S.activity]
 function decorate(g){
  const p=entryById.get(g.mid)
  if(!p)return g
  g.activity=p
  g.localName=p.name||g.localName
  g.title=p.info.label
  if(p.uncertain){g.x=null;g.y=null;g.region='위치 미확인'}
  else if(Number.isFinite(p.x)&&Number.isFinite(p.y)){
   g.x=p.x;g.y=p.y;g.region=p.region
  }
  if(D.field[p.theme])g.tags.push(p.note||'')
  if(p.theme==='hunting')g.tags.push(window.HuntGuide.pinTags(g.mid))
  g.tags.push(themes[p.theme].name,p.info.label,p.tags||'',p.hint||'',p.lure||'',g.region)
  return g
 }
 function links(){
  if(page!=='atlas'&&(page!=='guide'||(isMobile()&&!isHome())))return ''
  const item=(k,title,icon,tone)=>btn('activity:'+k,I(icon,19)+title,'activity-link',title,'style="--tint:'+tone+'" aria-pressed="'+(page==='atlas'&&(S.activity||'')===k)+'"')
  return (page==='atlas'?item('','전체 지도','Map','#ff8db3'):'')+Object.entries(themes).map(([k,t])=>item(k,t.name,t.icon,t.tone)).join('')+(page==='guide'?Unlocks.shortcuts():'')
 }
 function route(hash){
  const [activity,target='',extra]=hash.split('-')
  if(extra===undefined&&Object.hasOwn(themes,activity)&&(!target||Object.hasOwn(themes[activity].groups,target)))return {activity,target}
 }
 const fragment=()=>[S.activity,S.target].filter(Boolean).join('-')
 function change(target){
  if(target===S.target||target&&!Object.hasOwn(where().groups,target))return
  travel(()=>{
   S.target=target
   if(S.lure&&!Object.values(where().points).some(p=>!p.uncertain&&(!target||target===p.group)&&p.lure===S.lure))S.lure=''
   S.limit=40;refresh()
  })
 }
 const matches=(g,target)=>!g.activity?.uncertain&&g.activity?.theme===S.activity&&(!target||g.activity.group===target)&&(!S.lure||g.activity.lure===S.lure)
 function select(){
  return sel('activityTarget',[['','모든 분류'],...Object.entries(where().groups).map(([v,g])=>[v,g.label])],S.target||'','활동 분류')
 }
 function guideLinks(ids=[]){
  return ids.filter(id=>index.has(id)).map(id=>btn('guideItem:'+id,e(name(index.get(id)))+I('ChevronRight',13),'chip')).join('')
 }
 const fleecaLink=()=>btn('read:fleeca-vcia','공항 플리카 금고 공략 '+I('ChevronRight',13),'chip')
 function note(g){
  const p=g.activity
  if(!p)return ''
  const same=active()&&S.target===p.group
  const links=(g.mid==='bank-019'?fleecaLink():'')+(p.theme==='racing'?btn('racePick:'+g.mid,'추천 차량과 튜닝 '+I('ChevronRight',13),'chip'):'')+guideLinks([...new Set([...(p.links||[]),...(p.info.links||[])])].filter(id=>id!==g.id))+(same?'':btn('activity:'+p.theme+'-'+p.group,e(p.info.label)+' 지도 '+I('ArrowRight',13),'chip'))
  return '<div class="activity-note">'+[...new Set([p.hint,p.note,p.group==='cal'?'핀은 대략적인 위치예요. 캘의 문자에 표시된 구역을 기준으로 찾으세요.':p.info.note].filter(Boolean))].map(s=>'<p>'+e(s)+'</p>').join('')+(p.theme==='hunting'?window.HuntGuide.pinHTML(g.mid):'')+'<div class="lineup">'+links+'</div></div>'
 }
 function intro(){
  const fishing=S.activity==='fishing',t=where(),group=t.groups[S.target]
  let html=''
  if(!group){
   const counts={}
   for(const g of rows)counts[g.activity.group]=(counts[g.activity.group]||0)+1
   html='<div class="activity-grid">'+Object.entries(t.groups).map(([k,o])=>btn('target:'+k,
    I(symbols[k]||t.icon,17)+'<span>'+e(o.label)+'</span><b>'+f(counts[k]||0)+'</b>','',o.label+' '+f(counts[k]||0)+(S.activity==='racing'?'코스':S.activity==='hunting'?'건':'곳'),'style="--accent:'+(tones[k]||t.tone)+'"')).join('')+'</div>'
  }
  if(fishing&&(S.target!=='gear'||S.lure)){
   const choices=[...new Set(Object.values(t.points).filter(p=>!p.uncertain&&(!S.target||S.target===p.group)).map(p=>p.lure).filter(Boolean))].sort()
   html+='<div class="lure-picker"><label for="lure">루어로 찾기</label>'+sel('lure',[['','모든 루어'],...choices.map(l=>[l,l])],S.lure||'','루어로 찾기')+'</div>'
  }
  const desc=group?.note||t.note||(fishing?'캘의 도전은 순서대로, 낚시터는 어종과 루어별로 찾을 수 있어요. 핀은 제보된 수역의 대략적인 위치입니다.':'게임 지도에서 돈주머니 아이콘을 열고 ‘강도’의 대상 목록을 확인하세요. 아래는 현재 지도에 등록한 위치로, 진행도와 인물에 따라 실제로 표시되는 대상은 달라요.')
  const extra=S.activity==='robberies'&&!group?btn('atlas:safe','금고 위치 '+I('ChevronRight',13),'chip')+btn('atlas:doubloon','금화 위치 '+I('ChevronRight',13),'chip'):''
  const related=(S.activity==='robberies'&&(!group||S.target==='vault')?fleecaLink():'')+guideLinks((group||t).links)+extra
  const top=group?btn('target:',I('ChevronLeft',14)+'전체 분류','activity-all'):''
  const racing=S.activity==='racing'?btn('racePick:'+window.RaceGuide.firstFor(S.target||'street'),I('RaceFlag',17)+'자동차·바이크 점수별 추천과 튜닝 '+I('ArrowRight',16),'rd-racing'):''
  const driving=S.activity==='racing'&&(!S.target||['street','track','cross','mud','supercar'].includes(S.target))
   ?btn('read:drift',I('RaceFlag',17)+'후토로 드리프트 하는 법 '+I('ArrowRight',16),'rd-racing'):''
  const hunting=S.activity==='hunting'?'<div class="hn-shortcuts">'+btn('read:hunt-guide',I('Target',17)+'동물별 판매가와 사냥 공략 '+I('ArrowRight',16))+btn('huntTab:sell','브렛 수거 요청')+'</div>':''
  return hunting+racing+driving+html+'<div class="callout activity-intro">'+top+e(desc)+(related?'<div class="lineup">'+related+'</div>':'')+'</div>'
 }
 const extra=Object.values(themes).flatMap(t=>t.extra||[])
 return {extra,decorate,links,active,route,fragment,select,matches,change,intro,note,where}
})()
