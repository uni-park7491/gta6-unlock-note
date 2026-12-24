// One source per observed build. Never sum estimated deltas or transfer a build to a variant.
window.Tuning=(()=>{
 const goals={speed:['속도형','speed','속도'],offroad:['오프로드형','offroadRating','오프로드 레이팅'],strength:['내구성형','strength','내구성']}
 const shops={
  '005':'유로폼 오토모티브','007':'카프리 클래식','009':'바이스 오토 커스텀',
  '012':'스톡야드 스피드숍',
  '014':'웨이스트랜드 오프로드','015':'원 아이드 윌리 · 얼티밋'
 }
 const names={
  'Hot Rod Build – Elite':'핫로드 빌드 · 엘리트',
  'Long Silencer':'긴 소음기',
  'Engine Upgrade Stage 4':'엔진 4단계','Turbo Upgrade':'터보 업그레이드','Upgraded Air Filter':'개량형 에어 필터','Transmission Upgrade Level 3':'변속기 3단계',
  'Aerofoil Filter':'에어포일 필터','Stadium Butterfly Blower':'스타디움 버터플라이 슈퍼차저',
  'Track Racing Setup':'트랙 레이싱 휠 세팅','All-Terrain Setup':'전지형 휠 세팅','Extreme Off-Road Lift Kit':'익스트림 오프로드 리프트 키트','Zenshin Drift Tires':'젠신 드리프트 타이어',
  'Single Bash Bar':'앞범퍼 싱글 보호 바','Single Rear Bash Bar':'뒷범퍼 싱글 보호 바','Double Bash Bar':'앞범퍼 더블 보호 바','Double Rear Bash Bar':'뒷범퍼 더블 보호 바',
  'Front Off-Road Bumper':'오프로드 앞범퍼','Rear Off-Road Bumper':'오프로드 뒷범퍼','Modern Off-Road Bumper':'모던 오프로드 앞범퍼','Welded Off-Road Bumper':'용접식 오프로드 뒷범퍼',
  'Custom Bumper':'커스텀 뒷범퍼','Modern Bumper':'모던 뒷범퍼','Roll Cage':'실내 롤 케이지','Bed Cage':'적재함 케이지','Slanted Bed Cage':'경사형 적재함 케이지',
  'Bed Cage with Long Supports':'긴 지지대가 달린 적재함 케이지','Double Pipe Bed Cage w/ Long Supports':'긴 지지대가 달린 이중 파이프 적재함 케이지','Bed Wall Mounted Cage':'적재함 벽면 고정 케이지',
  'Small Ducktail':'스몰 덕테일 스포일러','Ducktail':'덕테일 스포일러','Cut Drag Spoiler':'컷 드래그 스포일러','Trunk Lip Spoiler':'트렁크 립 스포일러',
  'Flat Adjustable Wing':'평판 조절식 윙','Cornered Wing':'각진 윙','Lipped Wing':'립 윙','Drag Wing':'드래그 윙','Top Mounted Wing':'상단 고정식 윙','Performance Wing':'퍼포먼스 윙',
  'Angled Silencer':'각진 소음기','Tapered Silencer':'테이퍼형 소음기','Skinny Silencer':'슬림 소음기','Custom Exhaust':'커스텀 배기구','Dual Square Exhausts':'사각 듀얼 배기구',
  'Street Small Bore Exhaust':'스트리트 소구경 배기구','Small Bore Exhaust':'소구경 배기구','Short Stub Exhaust':'짧은 배기구','Square Exhaust':'사각 배기구','Hex Bore Exhaust':'육각 배기구',
  'Perforated Innards Exhaust':'내부 타공 배기구','Downward Facing Exhaust':'하향식 배기구','Bolted Exhaust':'볼트 고정식 배기구',
  'Engine · Max Level':'엔진 최고 단계','Intake / Induction · Max Level':'흡기·과급 최고 단계','Transmission · Max Level':'변속기 최고 단계','Boost':'부스트',
  'All-Terrain Lift Kit':'전지형 리프트 키트','All-Terrain Tires':'전지형 타이어','Bash Bar':'보호 바 · 세부 형태 미기재'
 }
 // Drag conversion only. The road ranking requires a separately verified road build.
 const fr36={
  label:'@raglarak · FR36 개조 화면',url:'https://www.instagram.com/reel/Dg3RggrjVfK/',
  speed:9.9,accel:8.1,road:2.5,offroad:2.5,strength:3,roadRating:633,offroadRating:198,
  parts:['Hot Rod Build – Elite'],sellers:{'012':['Hot Rod Build – Elite']},
  note:'Pro Builds → Full Kits에서 장착해요. 직선에 유리하지만 아스팔트 핸들링은 4.2에서 2.5로 낮아져요. 이 차의 도로 레이팅은 633이고, 경주장에서 찾은 다른 차량의 장착 화면에는 634가 표시돼요.'
 }
 const offToros={
  label:'myGTA · Walter Matute',url:'https://mygta.gg/vehicles/builds/?b=ib85z4t1',
  speed:7.2,accel:8.2,road:4.2,offroad:7.5,strength:4,offroadRating:817,roadRating:648,
  parts:['Engine · Max Level','Intake / Induction · Max Level','Transmission · Max Level','Boost','All-Terrain Lift Kit','All-Terrain Tires','Bash Bar'],
  sellers:{'014':['All-Terrain Lift Kit','All-Terrain Tires'],'015':['Bash Bar']},
  note:'웨이스트랜드에서 전지형 리프트 키트와 타이어를 함께 장착해요. myGTA가 게임 화면으로 점수를 검수했고, 부품은 이용자가 기록했어요. 부스트 종류와 보호 바의 위치·형태는 공개되지 않았어요.'
 }
 // Only the Strength row was documented for these shop changes.
 const cage=['Roll Cage'],double=['Double Bash Bar','Double Rear Bash Bar']
 const protection=new Map([
  ['Truffade Thrax',[3.9,cage,5550]],['Pegassi Tempesta',[3.9,cage,5550]],['Emperor Sultan',[3.7,cage,2500]],
  ['Vapid Caracara 4×4',[6.2,['Modern Off-Road Bumper','Welded Off-Road Bumper','Bed Wall Mounted Cage']]],
  ['Benefactor Schafter S',[4,['Single Bash Bar','Single Rear Bash Bar']]],
  ['Pfister Neon',[4,['Single Bash Bar','Double Rear Bash Bar']]],
  ['Benefactor Dubsta',[4,double]],['Pfister Growler',[4,double]],
  ['Ocelot Jugular',[3.5,['Single Rear Bash Bar']]],['Bravado Gauntlet Hellfire',[3.5,['Double Bash Bar']]],['Invetero Coquette',[3.5,['Double Bash Bar']]]
 ])
 const bar=name=>/Bash Bar/.test(name)
 function armor(v){
  const entry=protection.get(v.en)
  if(!entry||v.stock.strength!==3)return
  const [strength,parts,cost]=entry
  const shop=parts===cage?'005':parts.some(bar)?'015':'014'
  const note=shop==='005'?'정비소의 실내 메뉴에서 롤 케이지를 고르세요. 일반판에서도 장착할 수 있어요.':
   shop==='014'?'앞범퍼, 뒷범퍼, 적재함 액세서리 순서로 바꾸면 내구성이 3.9, 4.9, 6.2로 올라가요. 일반판에서도 가능해요.':
   '차체에서 해당 범퍼의 스타일을 여세요. 스플리터나 디퓨저처럼 함께 쓸 수 없는 부품이 있는지 확인하세요.'
  return {strength,parts,cost,sellers:{[shop]:parts},note,partial:true,label:'GTA 6 Player Tools',url:'https://gta6playertools.com/guides/bash-bars'}
 }
 function verified(v,build){
  if(!v.tuningSlug||build?.estimated!==false||build.performanceOnly||!build.parts?.length)return
  return {...build,label:'GTA Boss',url:'https://www.gtaboss.gg/gta-6/vehicles/'+v.tuningSlug}
 }
 function options(v){
  const picks={}
  if(!v?.stock)return picks
  const road=v.en==='Fathom FR36'?fr36:verified(v,v.road)
  const dirt=v.en==='Pegassi Charred Toros'?offToros:verified(v,v.offroad)
  if(road?.speed>v.stock.speed)picks.speed=road
  if(dirt?.offroadRating>v.stock.offroadRating&&dirt.offroad>=v.stock.offroad)picks.offroad=dirt
  const guard=armor(v)||[road,dirt].filter(b=>b?.strength>v.stock.strength&&b.parts.some(s=>/Bash Bar|Cage|Bumper/.test(s))).sort((a,b)=>b.strength-a.strength)[0]
  if(guard)picks.strength=guard
  return picks
 }
 const score=(key,n)=>key.endsWith('Rating')?String(n):n.toFixed(1)
 function change(v,key,pick){
  const [,field,label]=goals[key]
  return label+' '+score(field,v.stock[field])+' → '+score(field,pick[field])
 }
 function keywords(picks){
  const keys=Object.keys(picks)
  if(!keys.length)return ''
  const parts=new Set(Object.values(picks).flatMap(p=>p.parts))
  return ['차량 튜닝 개조 세팅',...keys.map(k=>goals[k][0]),...[...parts].map(p=>names[p]+' '+p)].join(' ')
 }
 return {goals,shops,names,verified,options,change,bar,keywords}
})()
