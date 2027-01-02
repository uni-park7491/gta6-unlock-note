'use strict';
// Keep the original key so existing installations and exported lists still work.
window.createUnlockStore = function createUnlockStore(index) {
  const key = 'leonida-guide-1', lists = ['book', 'done']
  const unavailable = '이 기기에 저장할 수 없어요. 창을 닫기 전에 보관함에서 백업하세요.'
  const damaged = '저장된 기록을 읽지 못했어요. 보관함에서 백업 파일을 불러올 수 있어요.'
  let warning = '', notify = () => {}, requested = false

  function valid(data) {
    return lists.every(k => Array.isArray(data?.[k]) && data[k].every(id => typeof id === 'string'))
  }
  function read() {
    let raw
    try { raw = localStorage.getItem(key) }
    catch { warning = unavailable; return null }
    if (raw === null) return null
    try {
      const value = JSON.parse(raw)
      if (valid(value)) return value
    } catch {}
    warning = damaged
    return null
  }
  function write(value) {
    try {
      const raw = JSON.stringify(value)
      localStorage.setItem(key, raw)
      if (localStorage.getItem(key) !== raw) { warning = unavailable; return false }
      warning = ''
      return true
    } catch { warning = unavailable; return false }
  }
  function visible(value) {
    const known = k => new Set(value[k].filter(id => index.has(id)))
    return {book: known('book'), done: known('done'), day: !!value.day}
  }

  // Compare only the local edits against the last rendered record. A suspended
  // tab must not reset newer entries or discard IDs absent from its catalogue.
  const initial = read()
  let base = initial || {book: [], done: [], day: false}
  const state = visible(base)
  function changes() {
    const prev = visible(base), edits = []
    for (const k of lists) {
      for (const id of prev[k]) if (!state[k].has(id)) edits.push([k, id, false])
      for (const id of state[k]) if (!prev[k].has(id)) edits.push([k, id, true])
    }
    if (prev.day !== state.day) edits.push(['day', null, state.day])
    return edits
  }
  function merge(value, edits) {
    const next = {book: new Set(value.book), done: new Set(value.done), day: !!value.day}
    for (const [k, id, on] of edits) {
      if (k === 'day') next.day = on
      else if (on) next[k].add(id)
      else next[k].delete(id)
    }
    return {book: [...next.book], done: [...next.done], day: next.day}
  }
  function receive(value, message = '') {
    const theme = state.day
    // Retain unsaved user edits if storage was unavailable earlier.
    Object.assign(state, visible(merge(value, changes())))
    base = value
    notify({themeChanged: theme !== state.day, warning: message})
  }

  // Mirror committed records in IndexedDB. A valid localStorage record, even
  // one with both lists empty, is authoritative. Never seed an empty store.
  let pending = null
  function mirror(restore = false) {
    // Read the latest local record inside one transaction for rapid taps.
    if (pending) {
      if (restore) pending.restore = true
      return
    }
    const job = pending = {restore, edits: []}
    function finished() { if (pending === job) pending = null }
    let open
    try { open = indexedDB.open('leonida-guide-backup', 1) }
    catch { finished(); return }
    open.onupgradeneeded = () => open.result.createObjectStore('copies')
    open.onerror = finished
    open.onsuccess = () => {
      const db = open.result
      try {
        const tx = db.transaction('copies', 'readwrite')
        tx.onabort = finished
        const records = tx.objectStore('copies'), request = records.get(key)
        request.onsuccess = () => {
          const saved = request.result, latest = read()
          let next = latest
          // A tap may arrive before the initial read completes.
          finished()
          if (job.restore && valid(saved) && (!latest || JSON.stringify(latest) === job.record)) {
            const recovered = merge(saved, job.edits)
            next = write(recovered) ? recovered : null
            receive(recovered, next ? '이 기기에 남아 있는 기록을 복구했어요.' : unavailable)
          }
          if (next && JSON.stringify(next) !== JSON.stringify(saved)) records.put(next, key)
        }
      } catch { finished() }
      finally { db.close() }
    }
  }
  mirror(!initial)

  function save() {
    const edits = changes(), next = merge(read() || base, edits)
    if (!write(next)) return false
    base = next
    Object.assign(state, visible(next))
    if (pending?.restore) {
      pending.edits.push(...edits)
      pending.record = JSON.stringify(next)
    } else mirror()
    if (!requested && (next.book.length || next.done.length) &&
        (navigator.standalone || matchMedia('(display-mode: standalone)').matches)) {
      requested = true
      try { navigator.storage?.persist?.().catch(() => {}) } catch {}
    }
    return true
  }
  function sync() {
    const latest = read()
    if (!latest) {
      if (warning || base.book.length || base.done.length || base.day) mirror(true)
      return
    }
    if (warning && !changes().length) warning = ''
    if (JSON.stringify(latest) !== JSON.stringify(base)) {
      receive(latest)
      mirror()
    }
  }
  function listen(callback) {
    notify = callback
    window.addEventListener('storage', ev => { if (ev.key === key || ev.key === null) sync() })
    window.addEventListener('pageshow', sync)
    document.addEventListener('visibilitychange', () => { if (!document.hidden) sync() })
    if (warning) notify({themeChanged: false, warning})
  }
  return {state, save, sync, listen, get persistent() { return !warning }, get warning() { return warning }}
}
;
// A guide belongs to one type or region. Avoid guessing from titles or rewards.
;(() => {
  const modes = {
    '이동수단': { heading: '차종', name: '이동수단 종류', field: g => D.vehicles?.models[D.vehicles.index[g.id]]?.type },
    '컨테이너': { heading: '지역', name: '컨테이너 지역', field: g => g.region }
  }
  const order = ['슈퍼카', '스포츠카', '머슬카', '쿠페', '세단', 'SUV', '오프로드', '밴', '다목적차', '상용차', '자동차', '오토바이', '자전거', '선박', '비행기', '헬리콥터']
  const rank = v => order.includes(v) ? order.indexOf(v) : order.length
  const field = (item, cat = item.cat) => modes[cat]?.field(item) || '미분류'
  const labelOf = value => value === '자동차' ? '기타 자동차' : value === '리오나이다' ? '리오나이다 (기타)' : value
  const escape = text => String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
  function choices(cat, items) {
    if (!modes[cat]) return []
    const counts = new Map()
    for (const item of items) {
      if (item.cat !== cat && !(cat === '이동수단' && item.ride)) continue
      const value = field(item, cat)
      counts.set(value, (counts.get(value) || 0) + 1)
    }
    return Array.from(counts, ([value, count]) => ({ value, label: labelOf(value), count }))
      .sort((a, b) => rank(a.value) - rank(b.value) || a.label.localeCompare(b.label, 'ko'))
  }

  function matches(item, value, cat) {
    return !value || field(item, cat) === value
  }

  // Pass the results with all filters except this one applied.
  function render(cat, items, value = '') {
    const mode = modes[cat]
    if (!mode) return ''
    const groups = choices(cat, items)
    // Leave the selected value visible if a secondary filter yields no results.
    if (value && !groups.some(g => g.value === value)) groups.push({ value, label: labelOf(value), count: 0 })
    groups.unshift({ value: '', label: '전체', count: groups.reduce((sum, g) => sum + g.count, 0) })
    const options = groups.map(g =>
      '<option value="' + escape(g.value) + '"' + (g.value === value ? ' selected' : '') + '>' +
        escape(g.label) + ' · ' + g.count.toLocaleString('ko-KR') + '</option>'
    ).join('')
    return '<label class="catalog-filter" data-category="' + cat + '">' +
      '<span>' + mode.heading + '</span><select id="catalogGroup" aria-label="' + mode.name + '">' + options + '</select>' +
      '</label>'
  }

  window.unlockCatalog = { choices, matches, render }
})()
;
'use strict'
const $=id=>document.getElementById(id), $$=s=>Array.from(document.querySelectorAll(s))
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const I=(n,w=18)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(D.icons[n]||D.icons.MapPin)+'</svg>'
const f=n=>n.toLocaleString('ko-KR'),link=(txt,url)=>'<a target="_blank" rel="noopener noreferrer" href="'+e(url)+'">'+e(txt)+I('ArrowUpRight',13)+'</a>'
const btn=(act,html,cls='',title='',more='')=>'<button data-act="'+e(act)+'" class="'+cls+'" '+(title?'title="'+e(title)+'" aria-label="'+e(title)+'" ':'')+more+'>'+html+'</button>'
const sel=(id,vals,v,label)=>'<select id="'+id+'" aria-label="'+label+'">'+vals.map(a=>'<option value="'+e(a[0])+'" '+(String(v)===String(a[0])?'selected':'')+'>'+e(a[1])+'</option>').join('')+'</select>'
const pics=JSON.parse($('pictures').textContent);$('pictures').remove()
const webBase='https://fbritoferreira.github.io/gta6/',photo=u=>pics[u]||u
D.icons.Lightbulb='<path d="M9 18h6m-5 4h4M8 15c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7M12 10v5"/>'
D.icons.Shirt='<path d="M8 3 2 6l2 5 2-1v11h12V10l2 1 2-5-6-3a4 4 0 0 1-8 0Z"/>'
const sty={'전체':['Grid2X2','#ff7da7'],'능력치':['Zap','#ffcf62'],'이동수단':['CarFront','#50d8e5'],'아이템':['Backpack','#ff819e'],'헤어·잡지':['Scissors','#c598ff'],'의상':['Shirt','#91adff'],'컨테이너':['Box','#ffa552'],'수집·기타':['Gem','#62ddaa'],'스토리':['BookOpen','#fba1cf'],'장소':['MapPin','#99c3f5']}
const cats=Object.keys(sty).slice(0,8),short=['전체','능력치','이동수단','아이템','헤어·잡지','의상','컨테이너','수집품']
D.groups.equipment='숨겨진 장비'
const mapCat=k=>({equipment:'아이템',vehicle:'이동수단',weapon:'아이템',clothing:'의상',scoop:'컨테이너',loot:'컨테이너',safe:'컨테이너',magazine:'헤어·잡지',event:'능력치',easteregg:'능력치',shop:'장소',food:'장소',transport:'장소',building:'장소',safehouse:'장소',civic:'장소',store:'장소',bank:'장소',fence:'장소'})[k]||'수집·기타'
const pinType=k=>({equipment:'Camera',vehicle:'CarFront',easteregg:'Puzzle',event:'Sparkles',scoop:'Box',weapon:'Backpack',magazine:'BookOpen',loot:'PackageOpen',safe:'LockKeyhole',store:'ShoppingBag',transport:'Navigation',food:'Utensils',safehouse:'House',meditation:'Heart',underwater:'Anchor',card:'Ticket',treasure:'Gem',clothing:'Shirt'})[k]||sty[mapCat(k)][0]
const asString=o=>[o.title,o.alias,o.summary,o.en,o.localName,o.region,o.place,o.who,o.cat,o.wear,o.areas?.join(' '),o.routeLabels?.join(' '),o.reward,o.note,o.tags?.join(' '),o.steps?.join(' '),o.type,o.giver,o.kind,o.mission,o.id,o.chapter?o.chapter+'챕터 '+o.chapter+'장 챕터'+o.chapter:''].join(' ')
const aliases={'코멧':'코메트','카니스':'캐니스','악세사리':'액세서리','헤드셋':'헤드폰','헤드세트':'헤드폰','이어버드':'이어폰','썬글라스':'선글라스','트랙스':'스랙스','레오니다':'리오나이다','레오니더':'리오나이다','루목스':'루먹스','럼목스':'루먹스','모세스':'모제스','모지스':'모제스','겔호른':'겔혼','바이스시티':'vicecity','vicecity':'vicecity','스탈릿':'스타렛','스탈렛':'스타렛','차량':'자동차','바이크':'오토바이','이륜차':'오토바이','피스톨':'권총','머리스타일':'헤어','헤어스타일':'헤어','스태미나':'기력','스테미나':'기력','소총':'라이플','무기들':'무기','체력증가':'체력','오브젝트':'아이템','스쿱':'scoop','이동수단':'자동차','특수차':'자동차','탈것':'자동차','문신':'타투','캘':'칼','커피타임':'커피브레이크','히든':'숨겨진','유에프오':'ufo','바이스비치':'vicebeach','헤어컷':'헤어','권총류':'권총','퍼즐':'퍼즐'}
// Preserve the membership name before punctuation removal and word splitting.
const membershipName=s=>s.replace(/(?:gta|지티에이)\s*(?:6|vi|식스)?\s*(?:[+＋]|플러스|plus)/gi,'gta플러스')
const norm=v=>membershipName(String(v).normalize('NFC')).toLowerCase().replace(/á/g,'a').replace(/é/g,'e').replace(/[^가-힣ㄱ-ㅎa-z0-9]/g,'').replace(new RegExp(Object.keys(aliases).join('|'),'g'),s=>aliases[s])
// The scan shows “추적기 · 고급”, while guides use “고급 추적기”. Keep the grade with its noun.
function searchWords(query){
 return membershipName(query.normalize('NFC').trim())
  .replace(/바이스\s+(시티|비치)/g,'바이스$1').replace(/이동\s+수단/g,'이동수단')
  .replace(/위치\s*추적기/g,'추적기')
  .replace(/추적기[\s·:：]*(고급|일반|군용|항공기용|없음|미확인)/g,'$1추적기')
  .replace(/(고급|일반|군용|항공기용|없음|미확인)\s+추적기/g,'$1추적기')
  .split(/\s+/).map(norm).filter(Boolean)
}
const moreNames={'loot':'상자 노랑 보관함','card':'수집품','scoop':'스쿱 상자','weapon':'아이템 장비','easteregg':'이스터에그 비밀 숨겨진','flamingo':'플라밍고','vehicle':'자동차 차량','basejump':'점프','package':'숨겨진 보물','magazine':'헤어스타일 문신','treasure':'켄턴 보물','safe':'보관함 암호'}
const areaNames=Object.fromEntries(D.districts.map(i=>[i.ko,i.name]))
const trans=[[/pistol|nipper|revolver|1922|k17|kalinga|es18/i,'권총 리볼버'],[/rifle|laird|vf-g1|kz-59|w-22|sm-69|m306|carbine/i,'라이플 소총'],[/knife|machete|blade/i,'나이프 단검 칼 검 근접'],[/shotgun|comshot/i,'샷건 산탄총'],[/baseball bat/i,'야구 방망이'],[/parachute/i,'낙하산'],[/scuba/i,'잠수 스쿠버 장비'],[/tattoo/i,'타투 잡지'],[/key lento/i,'키 렌토'],[/bunker/i,'벙커'],[/motel/i,'모텔'],[/station/i,'역'],[/helicopter|helipad/i,'헬기'],[/lighthouse/i,'등대'],[/boat/i,'보트'],[/dirt bike|bike|motorcycle|sanchez|bati |carbon rs|hakuchou|nightblade/i,'오토바이'],[/tiger/i,'호랑이'],[/shark/i,'상어'],[/garage/i,'차고'],[/gas station/i,'주유소'],[/watch/i,'시계'],[/barber|salon|haircut/i,'헤어 미용실'],[/cash/i,'현금'],[/gold/i,'금'],[/ghost/i,'유령'],[/alien|ufo/i,'외계인'],[/wreck/i,'잔해 난파선'],[/police/i,'경찰'],[/mushroom/i,'버섯'],[/alligator/i,'악어'],[/satan/i,'사탄'],[/pirate/i,'해적'],[/hotel/i,'호텔'],[/chopper|airfield|plane/i,'항공기 비행기'],[/water/i,'물 수중'],[/dock|pier/i,'부두'],[/snake/i,'뱀'],[/beach/i,'해변'],[/shelter/i,'은신처'],[/rooftop|roof/i,'옥상'],[/bridge/i,'다리'],[/island/i,'섬']]
const pinRecords=[...D.atlas,...D.fishing.extra,...Activities.extra].map(([id,key,x,y,en,region,src,type,edition])=>{
 const title=D.groups[key],tags=[moreNames[key]||'',areaNames[region]||'',...trans.filter(a=>a[0].test(en+' '+type)).map(a=>a[1])]
 return Activities.decorate({id:'map-'+id,mid:id,atlas:true,key,type,x,y,region,en,localName:window.EGG_NAMES[id]||D.field.places[id],title,cat:mapCat(key),tags,edition,pics:[...(D.closeups?.[id]?[['상세 사진',D.closeups[id]]]:[]),...(src?[['지점 사진',webBase+src]]:[])]})
})
// Keep old links and saved keys usable without drawing or counting retired locations twice.
const point=Object.fromEntries(pinRecords.map(i=>[i.mid,i])),byMid={}
for(const [oldId,targetId] of Object.entries(D.field.retiredPins)){
 const old=point[oldId],target=point[targetId]
 if(target){
  // The URL and saved state belong to the old pin. The caption, model and scan belong to its replacement.
  Object.assign(old,target,{id:old.id,mid:oldId,
   localName:'이전 위치 · '+(target.localName||target.en),note:'위치가 정정됐어요. 지도에는 현재 확인된 지점을 표시했어요.',related:[target.id]})
  if(Object.hasOwn(D.vehicles.index,target.id))D.vehicles.index[old.id]=D.vehicles.index[target.id]
  if(Object.hasOwn(window.VEHICLE_PRICES,target.id))window.VEHICLE_PRICES[old.id]=window.VEHICLE_PRICES[target.id]
 }else{
  Object.assign(old,{x:null,y:null,pics:[],localName:'위치 철회 · '+(old.localName||old.en),
   note:'원본 지도에서 위치 제보가 철회됐어요. 기존 기록은 남겨 두고 지도 핀만 숨겼어요.'})
 }
}
const atlas=pinRecords.filter(p=>!Object.hasOwn(D.field.retiredPins,p.mid))
const guide=D.guides.filter(g=>!g.supersededBy),story=D.story,all=[...guide,...story,...atlas]
const index=new Map([...D.guides,...story,...pinRecords].map(i=>[i.id,i]))
for(const g of guide)for(const [id,name,hint] of g.markings||[]){
 const spot=point[id]
 spot.tags.push('노 플러셔','스랙스','변기 표식',spot.localName||'',hint)
 spot.localName='노 플러셔 · '+name
}
// Keep map-only tips on the original pin so search, bookmarks and shared map links agree.
for(const n of [...window.GUIDE_NOTES.tips,...window.GUIDE_NOTES.eggs]){
 if(!n.reel)continue
 const pin=index.get(n.guide)
 if(!pin?.atlas)continue
 if(n.pinName)pin.localName=n.pinName
 Object.assign(pin,{note:n.text,alias:n.title,reel:n.reel,reelTitle:n.reelTitle})
}
const companyMission=index.get('story-company-cars')
const showroomSite=point['car-dealership-001']
const displayCars=companyMission?.showroom||[]
const exhibitByPhoto=new Map()
// 임무와 전시장에는 다섯 대를 함께, 개별 공략에는 해당 차의 사진만 연결한다.
for(const car of displayCars){
 for(const [,url] of car.pics)exhibitByPhoto.set(url,car)
 for(const item of [companyMission,showroomSite,index.get(car.guide)]){
  if(item)item.pics=[...(item.pics||[]),...car.pics]
 }
}
// 'screenshots'에도 차량 도감 렌더와 아이템 메뉴가 섞여 있어 지점과 현장 사진을 함께 대조한다.
// 새 사진은 실제 플레이 장면을 확인한 뒤 해당 파일 번호만 추가한다.
function prepareFieldPhotos(){
 const checked=new Map()
 const files={
  'gta6-random-event':'62 75 137 815',
  'gta6-standout-vehicle':'1 3 7 11 14-15 17-18 26-31 33 35-36 38 42 46-47 49 56 61 66-68 70-71 73 75 78 81 84-85 88 92 104 106-108 111 115 121-122 128-130 139-141 144-146 223 294 296-298 302-310',
  'gta6-gang-operation':'25 41',
  'gta6-easter-egg':'131 171',
  'gta6-unique-weapon':'7 18-19 21 43 91 96',
  'gta6-fence':'7 14',
  'weapon-spawn':'2',
  'gta6-hidden-package':'17 90',
  'gta6-clothing-pickups':'6 17 33 54 70-71',
  'gta6-weapon-spawn':'20 28 77',
  'parachuting':'2',
  'safehouse':'3',
  'gta6-playlist':'3 7',
  'random-event':'27',
  'gta6-meditation':'10',
  'gta6-kitty-litter-lab':'1',
  'gta6-waink-curiosity':'4',
  'gta6-cocaine-flamingo':'1',
  'card-vice-city-flamingos':'8',
  'gta6-basketball':'70',
  'book-swap':'7',
  'landmark':'22',
  'standout-vehicle':'32 34 37 39-41 44-45 48 51-53 55 62 82-83 94-96',
  'gta6-scoop-container':'2-4 6-9 11-15 17-25 27 29-47 49-55 57-64 67-68 70 72-74 78-92 94-101 103-113 115-125 127-157 159-162 164-176 178-190 192-196 198-217 221 225 227 235 245-246 252-253 259 262 268 274 278 282 290 292-294 297 299 306 308-311 313-328 330-379',
  'garage':'1',
  'gta6-treasure':'10-50',
  'gta6-underwater':'4',
  'message-bottle':'1-6',
  'gta6-vehicle-spawn':'53 93 101 127 143 168 182 272 321',
  'gta6-mini-golf':'2',
 }
 for(const [prefix,ranges] of Object.entries(files)){
  const ext=['safehouse','landmark','garage'].includes(prefix)?'jpg':'webp'
  for(const range of ranges.split(' ')){
   const [first,last=first]=range.split('-').map(Number)
   for(let n=first;n<=last;n++){
    const file=prefix+'-'+String(n).padStart(3,'0')
    checked.set(file.replace(/^gta6-/,''),webBase+'screenshots/'+file+'.'+ext)
   }
  }
 }
 checked.set('story-get-shirleys-rum',checked.get('random-event-075'))
 checked.set('story-ufo-abduction',checked.get('random-event-815'))
 const wyman=['suite-03',4,6,'suite-01',17,19,9,11,null,13,21,24,27,29,31]
 wyman.forEach((n,i)=>{
  const pin='wyman-car-'+String(i+1).padStart(3,'0')
  if(n===null)return checked.set(pin,D.closeups[pin])
  const file=typeof n==='string'?'gta-guide-wyman-'+n:'gta-6-guide-wyman-'+n
  checked.set(pin,'https://static.actugaming.net/media/2026/11/'+file+'.jpg')
 })
 checked.set('scoop-container-005',checked.get('wyman-car-013'))
 checked.set('standout-vehicle-210','https://assetsio.gnwcdn.com/GTA-6-DWNPLY%27s-Car---DWNPLY%27s-Schutzen.png?width=760')
 checked.set('standout-vehicle-022','https://static.beebom.com/wp-content/uploads/2026/11/Pegassi-Gold-Infernus-in-GTA-6.jpeg?quality=75&w=1024')
 // The bridge and lookout pickups are separate from the accompanying wardrobe previews.
 checked.set('clothing-pickups-045','https://pub-3108e24174234f2b936016822232203a.r2.dev/midia/r/rv-cc2736f784-1.webp')
 checked.set('clothing-pickups-046','https://pub-3108e24174234f2b936016822232203a.r2.dev/midia/r/rv-6b3bf2f183-1.webp')
 checked.set('weapon-spawn-013',webBase+'screenshots/gang-operation-003.webp')
 // The two player captures belong to the Bayside garage only.
 checked.set('vehicle-spawn-149','photos/emerus-bayside.jpg')
 for(const g of [...D.guides,...story]){
  const photos=g.pics||[]
  for(const p of photos)if(p[0]==='현장'&&p[1]!==checked.get(g.mapId||g.id))p[1]=''
  if((g.cat==='이동수단'&&(!photos.length||photos.length===1&&photos[0][0]==='차량'))||(g.cat==='컨테이너'&&!photos.length)){
   g.pics=[...photos,['현장','']]
  }
 }
}
prepareFieldPhotos()
for(const id of ['clothing-pickups-045','clothing-pickups-046']){
 const photos=guide.find(g=>g.mapId===id)?.pics?.filter(([label,url])=>label==='현장'&&url)
 if(photos?.length)point[id].pics=photos
}
const baysideEmerus=index.get('ride-progen-emerus')
if(baysideEmerus?.mapId==='vehicle-spawn-149'){
 const pin=point[baysideEmerus.mapId]
 const scene=baysideEmerus.pics.find(([label])=>label==='현장')
 const location=baysideEmerus.pics.find(([label])=>label==='지도 위치')
 if(pin&&scene?.[1]&&location)pin.pics=[location,scene,...pin.pics]
}
const hasPhotos=g=>g.pics?.some(([,url])=>!!url)
// 게임 내 수치와 의뢰 연결은 항목 ID로 대조한다.
const specOf=g=>D.vehicles?.models[D.vehicles.index[g.id]]
// 같은 차종을 가리키는 지도·도감·순위에서는 같은 전시 기록을 보여 준다.
const companyByModel=new Map(displayCars.map(car=>[specOf(index.get(car.guide)),car]))
function companySearch(model){
 const car=companyByModel.get(model)
 return car?[companyMission.title,companyMission.en,'4챕터 전시차',car.model].join(' '):''
}
D.icons.Gauge='<path d="M3 18a10 10 0 1 1 18 0M12 14l4-5M5.8 13H7m5-6V5.5M17 13h1.2"/><circle cx="12" cy="15" r="1.6"/>'
function gauge(g,full=false){
 if(g.cat!=='이동수단'&&!specOf(g))return ''
 return btn('specs:'+g.id,I('Gauge',full?20:18)+(full?'차량 정보':''),'gauge',name(g)+' 기본 정보와 성능 튜닝','aria-haspopup="dialog"')
}
const metrics=[['speed','속도'],['accel','가속도'],['road','아스팔트 핸들링'],['offroad','오프로드 핸들링'],['strength','내구성'],['offroadRating','오프로드 레이팅'],['roadRating','아스팔트 레이팅']]
const ratingHelp='속도부터 내구성까지는 10점 만점이에요. 산은 오프로드, 도로는 아스팔트 종합 점수예요.'
const ratingLink=btn('read:vehicle-ratings','레이팅으로 레이스 참가 조건 확인하기 '+I('ChevronRight',14),'vr-help')
const dollars=value=>Number.isFinite(value)?'$'+f(value):'가격 미확인'
function compareValues(original,pick,company=false){
 const stat=(v,points)=>Number.isFinite(v)?(points?f(v):v.toFixed(1)):'—'
 const rows=metrics.map(([key,title])=>{
  const points=key.endsWith('Rating'),base=original[key]
  if(!Number.isFinite(base))return ''
  const diff=Number.isFinite(pick?.[key])?pick[key]-base:null
  const known=Number.isFinite(diff),value=known?Math.round((base+diff)*10)/10:null
  const delta=known?(diff>0?'+':'')+stat(diff,points):'—'
  const bar=v=>Math.max(0,Math.min(100,v*10))
  return `<tr class="${points?'rating':''}"><th scope="row">${points?Learn.ratingIcon(key):''}${title}</th><td>${stat(base,points)}</td>${pick?`<td>${stat(value,points)}</td><td class="${known&&diff>0?'gain':known&&diff<0?'loss':''}">${delta}</td>`:''}</tr>`+
    (points?'':`<tr class="metric-line" aria-hidden="true"><td colspan="${pick?4:2}"><div><i style="width:${bar(base)}%"></i>${known?`<b style="width:${bar(value)}%"></b>`:''}</div></td></tr>`)
 }).join('')
 const headings=company?'<th>일반형</th><th>전시차</th><th>차이</th>':'<th>기본</th>'+(pick?'<th>적용 후</th><th>변화</th>':'')
 return `<table class="values" aria-label="${pick?'차량 성능 비교':'차량 기본 성능'}"><thead><tr><th>성능</th>${headings}</tr></thead><tbody>${rows}</tbody></table>`
}
function companyThumbnails(car){
 return `<div class="company-photos" data-exhibit="${e(car.guide)}" role="group" aria-label="전시차 현장 사진">${car.pics.map(([label,url],i)=>
  btn('companyPhoto:'+i,`<img src="${e(url)}" referrerpolicy="no-referrer" alt="" width="1280" height="720"><span>${e(label)}${I('Expand',14)}</span>`,'',car.model+' '+label+' 사진 확대','aria-haspopup="dialog"')
 ).join('')}</div>`
}
function showSpecs(g,summary='',model=specOf(g),initial='stock',ranking=null){
 const car=companyByModel.get(model)
 const real=window.RealCars.labels(model)
 const views=car?`<div class="spec-tabs spec-origin" role="group" aria-label="차량 구분">
  <button data-spec-view="stock">일반형</button>
  <button data-spec-view="company">4챕터 법인 차량</button>
 </div>`:''
 dialog(`<section class="garage" aria-label="이동수단 정보">
  <div class="spec-label">${I('Gauge',18)}차량 정보</div>
  <h2>${e(car?model.make+' '+car.model:model?.model||name(g))}</h2><div class="en">${e(model?.en||g.en)}</div>
  ${real?'<p class="real-model">닮은 실차 · '+e(real)+'</p>':''}
  ${views}<div id="spec-body"></div></section>`)
 const body=$('spec-body'),buttons=$('modal').querySelectorAll('[data-spec-view]')
 function choose(view){
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.specView===view)))
  if(!car||view!=='company')return showStock(body,g,model,summary,ranking)
  const different=metrics.filter(([key])=>car.stats[key]!==model.stock[key]).map(([,label])=>label)
  const note=!different.length?'일반형과 7개 수치가 모두 같아요.':different.length===1?different[0]+'만 일반형과 달라요.':`일반형과 ${different.length}개 수치가 달라요.`
  body.innerHTML=`<p class="showroom-note"><strong>전시장 기준</strong> ${note}</p>
   ${compareValues(model.stock,car.stats,true)}
   ${companyThumbnails(car)}
   ${window.Customs.panel(car.guide,true,true)}
   <p class="spec-help">차이는 전시차에서 일반형을 뺀 값이에요. ${ratingHelp}</p>${ratingLink}
   <p>임무에서 선택한 차량은 무료로 등록돼요. 수령 후에도 전시 수치가 유지되는지는 확인되지 않았어요.</p>
   ${current===companyMission?'':btn('guideItem:'+companyMission.id,'법인 차량 5대 비교 '+I('ChevronRight',15),'chip on')}`
 }
 buttons.forEach(b=>b.onclick=()=>{
  if(b.getAttribute('aria-pressed')==='true')return
  choose(b.dataset.specView)
  if(overlay){overlay.specView=b.dataset.specView;overlay.specScroll=0;checkpoint()}
 })
 choose(overlay?.specView||initial)
 if(overlay?.specScroll){
  const spec=overlay,box=$('modal')
  box.scrollTop=spec.specScroll
  // WebKit can scroll to the close button after showModal() when navigating back.
  requestAnimationFrame(()=>{
   if(overlay===spec&&box.open)box.scrollTop=spec.specScroll
  })
 }
}
function showStock(body,g,model,summary,ranking){
 const c=model||{},drive=({RWD:'후륜',FWD:'전륜',AWD:'사륜'})[c.drive]
 const properties=[['제조사',c.make],['분류',c.type||g.type],['연식',c.year&&c.year+'년'],['좌석',c.seats&&c.seats+'인승'],['구동',drive],['변속기',c.gears&&c.gears+'단'],['중량',c.weight&&f(c.weight)+'kg']].filter(a=>a[1])
 const head=`${summary}${Preview.vehicle(g)}
  <dl>${properties.map(([k,v])=>`<div><dt>${k}</dt><dd>${e(v)}</dd></div>`).join('')}</dl>
  ${c.installed?.length?`<p class="factory">기본 장착 · ${c.installed.map(e).join(' · ')}</p>`:''}
  ${window.Customs.panel(g?.id,true,true)}
  ${c.note?`<p>${e(c.note)}</p>`:''}`
 if(!c.stock){
  body.innerHTML=head+`<div class="callout">${e([g.region,g.place].filter(Boolean).join(' · '))}</div><p>이 모델의 기본 성능과 튜닝 수치는 아직 확인되지 않았어요.</p>`
  return
 }
 const options=ranking?ranking.builds:Tuning.options(c)
 const modes=[['stock',ranking?'순정':'기본'],...Object.keys(options).map(k=>[k,ranking?window.VehicleRanks.slots[k]:Tuning.goals[k][0]])]
 const field=!ranking&&g.fieldBuild
 if(field)modes.push(['field','실플레이'])
 const tabs=modes.length>1?`<div class="spec-tabs" role="group" aria-label="기본 성능과 차량별 튜닝">${modes.map(([k,label])=>`<button data-tune="${k}" aria-pressed="false">${label}</button>`).join('')}</div>`:''
 body.innerHTML=head+tabs+'<div id="spec-results" aria-live="polite"></div>'
 const buttons=body.querySelectorAll('[data-tune]')
 function choose(k){
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tune===k)))
  if(k==='field'&&field){
   $('spec-results').innerHTML='<p><strong>'+e(field.label)+'</strong> · '+e(field.description)+'</p>'+
    compareValues(c.stock,field)+'<p class="spec-help">기본은 도감 순정, 적용 후는 사진 속 차량의 수치예요. '+e(field.note)+'</p>'+
    (current===g?'':btn('guideItem:'+g.id,'등록 후 사진과 획득 방법 '+I('ChevronRight',15),'chip on'))
   return
  }
  const pick=options[k]
  const noRankBuild=c.en==='Fathom FR36'?'도로 풀튜닝 기록은 아직 없어요. 획득 공략에서 드래그 전용 키트와 속도 9.9 세팅을 확인하세요.':'이 차량은 풀튜닝 기록을 아직 확인하지 못했어요.'
  const intro=ranking?(tabs?'순위에 쓴 풀튜닝 부품과 점수는 위 탭에서 비교할 수 있어요.':noRankBuild):
   tabs?'기본보다 해당 점수가 오른 조합만 표시해요.':'이 차량은 아직 부품과 적용 후 점수를 함께 확인한 세팅이 없어요.'
  $('spec-results').innerHTML=(pick?tuneInfo(c,options,k,ranking):'<p>'+intro+'</p>')+
   (pick?.partial?'':compareValues(c.stock,pick,false)+`<p class="spec-help">${ratingHelp}${pick&&!Number.isFinite(pick.strength)?' ‘—’는 내구성 미확인이에요.':''}</p>${Number.isFinite(c.stock.offroadRating)||Number.isFinite(c.stock.roadRating)?ratingLink:''}`)
 }
 buttons.forEach(b=>b.onclick=()=>{
  choose(b.dataset.tune)
  if(overlay){overlay.tune=b.dataset.tune;checkpoint()}
 })
 const start=overlay?.tune||ranking?.slot||(page==='garage'&&S.gbTune)
 choose(modes.some(([key])=>key===start)?start:'stock')
}
function tuneInfo(c,options,k,ranking){
 const pick=options[k]
 const shared=Object.keys(options).filter(key=>key!==k&&options[key]===pick).map(key=>Tuning.goals[key][0])
 const guard=pick.parts.some(Tuning.bar)
 const info=ranking?'순위에 반영한 전체 부품 조합이에요.':pick.note||(k==='strength'?'강도는 전체 부품을 장착한 후의 값이에요. 보호 부품만 달았을 때의 상승폭은 확인되지 않았어요.':
  k==='offroad'&&pick.offroad===c.stock.offroad?'오프로드 핸들링은 기본과 같고, 오프로드 종합 점수가 올라가요.':
  k==='speed'&&pick.offroad<c.stock.offroad?'속도가 오르는 대신 오프로드 핸들링은 낮아져요.':'모든 부품을 함께 장착한 뒤의 점수예요.')
 return `<section class="tune-info">
  <div class="tune-lead"><strong>${e(ranking?window.VehicleRanks.slots[k]:Tuning.change(c,k,pick))}</strong>${Number.isFinite(pick.cost)?'<span>개조비 <b>'+dollars(pick.cost)+'</b></span>':''}</div>
  ${guard?'<div class="tune-edition">보호 바 장착에는 얼티밋 에디션이 필요해요.</div>':''}
  <p>${shared.length?e(shared.join('·'))+'과 같은 부품 조합이에요. ':''}${e(info)}</p>
  <div class="tune-list">${pick.parts.map(part=>`<div><span>${e(Tuning.names[part])}</span><small lang="en">${e(part)}</small></div>`).join('')}</div>
  ${pick.sellers?'<div class="tune-shops"><strong>부품별 판매처</strong>'+Object.entries(pick.sellers).map(([id,parts])=>btn('guideMap:map-vehicle-mod-shop-'+id,
   I('MapPin',15)+'<span>'+e(Tuning.shops[id])+'<small>'+parts.map(p=>e(Tuning.names[p])).join(' · ')+'</small></span>'+I('ChevronRight',14))).join('')+'</div>':''}
  <footer>${pick.partial?'내구성만 확인':'전체 조합 기준'} · ${link(pick.label,pick.url)}</footer>
 </section>`
}
function tuneLinks(g){
 const c=specOf(g),options=Tuning.options(c)
 if(!Object.keys(options).length)return ''
 const record=g.fieldBuild?btn('tune:'+g.id+':field','<b>실플레이</b><span>순정과 도로 '+g.fieldBuild.roadRating+'점 비교</span>'+I('ChevronRight',15),'','','aria-haspopup="dialog"'):''
 return '<section class="tune-links"><h3>차량별 튜닝 세팅</h3>'+record+Object.entries(options).map(([key,pick])=>
  btn('tune:'+g.id+':'+key,'<b>'+Tuning.goals[key][0]+'</b><span>'+e(Tuning.change(c,key,pick))+'</span>'+I('ChevronRight',15),'','','aria-haspopup="dialog"')
 ).join('')+'</section>'
}

const reverseLinks=new Map()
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
function vehicleAliases(g){
 const guides=g?.atlas?byMid[g.mid]||[]:[g]
 return guides.flatMap(item=>[...(item?.aliases||[]),window.ScreenCars.entries.get(item?.id)?.words||'',window.Customs.words(item?.id)]).join(' ')
}
const trackerOf=window.VehicleTrackers.get
const vehicleTracker=g=>trackerOf(g)?.words||''
function timingSearch(g){
 const c=specOf(g)
 return [D.timing[g.id]?.hint,...gatesFor(g).map(([,m])=>m.title+' '+m.en),c?.make,c?.type,c?.en,c?.model,companySearch(c),vehicleAliases(g),g.showroom?.map(car=>car.model).join(' ')].filter(Boolean).join(' ')
}
function questButton(g,done,addCategory=false){
 const label=(isStory(g)?g.chapter+'챕터 · ':addCategory?g.cat+' · ':'')+name(g)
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
  const title=k==='need'&&t[k].length>1?'전부 마친 뒤':k==='during'&&isStory(g)?'진행 중':gateTypes[k]
  return `<div class="gate-row gate-${k}"><strong>${title}</strong><div>${t[k].map(id=>questButton(index.get(id),completed(id))).join('')}</div></div>`
 }).join('')
 return `<section class="timing"><h3>${I('Clock3',16)}${isStory(g)?'시작 조건':g.ride==='sighting'?'확인 범위':'진행 시점'}</h3>${sections}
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
function drivingLinks(g){
 const car=window.ScreenCars.entries.get(g.id)
 const drift=['ride-karin-futo','car-street-racer-5'].includes(g.id)
 const towing=window.TowingGuide.related.has(g.id)
 const conditional=libraryPages.get('conditional').related.has(g.id)
 const restore=window.RestorationBook.related.has(g.id)
 const race=window.RaceGuide.related.get(g.id)|| (window.RaceGuide.entries.has(g.mid)&&!g.activity?g.mid:'')
 const custom=window.Customs.lookup.has(g.id)
 if(!car&&!drift&&!towing&&!restore&&!race&&!custom&&!conditional)return ''
 return '<div class="rd-context">'+(car?btn('carPlan',I('Expand',15)+(car.plan?'작품 사진과 커스텀 ↓':'작품 사진 비교 ↓')):'')+
  (car?btn('read:screen-cars',e(car.work)+' · 유명 차량 도감 '+I('ChevronRight',14)):'')+
  (custom?btn('read:customs','특수 튜닝 비교 '+I('ChevronRight',14)):'')+
  (race?btn('racePick:'+race,'추천 레이스와 튜닝 '+I('ChevronRight',14)):'')+
  (conditional?btn('read:conditional','조건별 이동수단 획득 공략 '+I('ChevronRight',14)):'')+
  (restore?btn('read:restoration','폐차·방치 차량 복원 '+I('ChevronRight',14)):'')+
  (towing?btn('read:towing','방치 차량 견인과 등록 '+I('ChevronRight',14)):'')+
  (drift?btn('read:drift','후토 드리프트 연습 '+I('ChevronRight',14)):'')+'</div>'
}
function guideVideo(g){
 if(g.post)return '<h3>도움이 될 만한 게시물</h3><div class="media-tools">'+e(g.post.author)+link('게시물 보기','https://www.instagram.com/p/'+g.post.id+'/')+'</div>'
 if(g.youtube){
  const {id,author,chapters}=g.youtube
  const times=chapters.map(([s,text])=>link(Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' '+text,'https://www.youtube.com/watch?v='+id+'&t='+s+'s')).join('')
  return '<h3>도움이 될 만한 영상</h3><div class="media-tools">'+e(author)+link('영상 보기','https://www.youtube.com/'+(g.youtube.full?'watch?v=':'shorts/')+id)+'</div>'+(times?'<div class="media-tools">'+times+'</div>':'')
 }
 if(!g.reel)return window.RestorationBook.videoFor(g.id)
 return '<h3>도움이 될 만한 영상</h3><div class="media-tools">'+e(g.reelTitle)+link('영상 보기','https://www.instagram.com/reel/'+g.reel+'/')+'</div>'+window.RestorationBook.videoFor(g.id,true)
}
function mediaLinks(g){
 const video=D.videos[g.id],links=[]
 if(video){
  const [code,time]=video
  const label=Math.floor(time/60)+':'+String(time%60).padStart(2,'0')
  links.push(link('현장 영상 '+label,'https://www.youtube.com/watch?v='+code+'&t='+time+'s'))
 }
 if(g.hasMap&&(!hasPhotos(g)||!isStory(g)&&!g.atlas&&routePoints.length===1))links.push(btn('seek:0',I('MapPin',15)+(g.npc||g.areaOnly?'탐색 위치 보기':'위치 확대')))
 return links.length?'<div class="media-tools">'+links.join('')+'</div>':''
}

for(const g of guide){
 if(g.mapId&&!g.areaOnly)(byMid[g.mapId]??=[]).push(g)
 for(const id of (g.atlasLinks||[]))(byMid[id]??=[]).push(g)
 if(g.cat==='이동수단'||g.ride)for(const id of g.route||[]){
  if(point[id]?.key==='vehicle'&&specOf(point[id])===specOf(g)&&!byMid[id]?.includes(g))(byMid[id]??=[]).push(g)
 }
 if(/권총|라이플|리볼버|단검|산탄총|기관단총|나이프|샷건|칼링가/.test(asString(g)))g.tags.push('무기')
 if(g.id.startsWith('car-wyman'))g.tags.push('얼티밋 에디션')
 if(g.cat==='이동수단'&&specOf(g)?.type&&!g.tags.includes(specOf(g).type))g.tags.push(specOf(g).type)
 g.tags.push(areaNames[g.region]||'')
}
for(const t of index.values()){
 const tuning=t.atlas?'':Tuning.keywords(Tuning.options(specOf(t)))
 t.search=norm([asString(t),timingSearch(t),specOf(t)?.model,vehicleTracker(t),tuning].join(' '))+' '+window.RealCars.words(specOf(t))
 t.mainName=norm(t.title+' '+t.en+' '+(t.localName||'')+(t.markings?' '+t.alias:''))
 t.hasMap=Number.isFinite(t.x)&&Number.isFinite(t.y)
}
const name=g=>g.atlas?(g.localName||g.en):g.title
const isStory=g=>g.cat==='스토리'
const guideCat=g=>g.ride&&S.cat==='이동수단'?'이동수단':g.wear&&S.cat==='의상'?'의상':g.cat
const color=g=>g.activity?.tone||sty[guideCat(g)]?.[1]||'#ffa1bb'
const icon=g=>g.atlas?g.activity?.icon||pinType(g.key):sty[guideCat(g)]?.[0]||'MapPin'
const isLimited=g=>D.timing[g.id]?.before?.length||g.kind==='놓칠 수 있음'||g.tags?.some(t=>/놓치기|기간한정|기간 한정/.test(t))||/시작하기 전에|한정 의뢰/.test(g.note||'')
const guestShelf=window.createUnlockStore(index),shelf=window.Sync?.attach(guestShelf,index)||guestShelf,state=shelf.state
function save(){return shelf.save()}
D.icons.ShareLink='<path d="M12 16V3m-5 5 5-5 5 5M6 11H4v10h16V11h-2"/>'
D.icons.Messages='<path d="M14 13a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3z"/><path d="M8 17a2 2 0 0 0 2 2h7l5 3V11a2 2 0 0 0-2-2"/>'
D.icons.Bug='<path d="M8 7V6a4 4 0 0 1 8 0v1M12 11v10M3 5l3 4m12 0 3-4M2 13h4m12 0h4M3 21l4-4m10 0 4 4"/><rect x="6" y="7" width="12" height="14" rx="6"/>'
const meta={
 guide:['Compass','해금노트','숨겨진 보상 찾기','행동과 단서를 따라 특별한 보상을 해금하세요.','Vice_City_22'],
 atlas:['Map','전체 지도','리오나이다 전체 지도','지역별로 장소와 수집품을 찾아보세요.','Vice_City_27'],
 story:['BookOpen','스토리 공략','스토리와 미션','챕터별 줄거리와 놓치기 쉬운 의뢰를 확인하세요.','Vice_City_11'],
 garage:['CarFront','차량 도감'],
 bugs:['Bug','버그·글리치'],
 updates:['FileText','업데이트 소식'],
 community:['Messages','커뮤니티'],
 saved:['Bookmark','보관함','나의 보관함','저장한 공략과 완료한 항목을 한눈에 확인하세요.','Vice_City_24']}
const chapters=['','키스에서 시작된 동거','포트 겔혼의 모텔','바이스 시티로','오션 비치와 공항','두 사람의 선택']
const overview=[
'키 렌토에서 브라이언의 일을 처리하던 제이슨에게 루시아가 곧 출소한다는 연락이 온다. 둘은 함께 살 집을 손보고 가족 저축을 시작하지만, 함께 맡은 일 하나가 틀어진다.',
'스타렛 모텔로 피신한 두 사람. 루시아는 다친 제이슨을 돌보면서 모제스를 만나 차량 거래를 시작한다. 두 사람은 바이스 시티로 옮길 자금을 모은다.',
'베이사이드에 자리를 잡은 두 사람은 랜디와 야스마니를 통해 새 일거리를 얻는다. 라울의 계획에 합류하면서 이야기는 신프론테라 은행과 카르텔로 이어진다.',
'Y 호텔에서 지내는 두 사람은 음악계 인사들과 얽히고 공항에서 벌어질 큰일을 준비한다. 호텔 프런트에 남겨진 연락이 다음 챕터를 연다.',
'흩어진 장비와 거처를 되찾은 두 사람은 가족의 미래를 두고 에이브와 거래한다. 마지막 임무에서 내리는 선택과 이전의 관계, 저축 상태가 이후 장면에 영향을 준다.']
const milestones=[
'‘수렁’ 전에 캘의 주점 연락을 확인한다. ‘관광 사기’ 전에는 셜리의 두 의뢰를 끝내고 다른 슬롯에 저장한다.',
'‘모제스’에서 차량 등록, ‘커피 브레이크’ 이후 자유 전환이 열린다. ‘체크아웃’에 들어가기 전에 모텔에서 놓친 카드를 챙긴다.',
'‘헤더 부부의 안부’에서 절단기를 얻는다. 야고의 모래시계 의뢰와 바네사의 차고를 먼저 챙긴 뒤 ‘카르텔 습격’을 시작한다.',
'‘법인 차량’으로 두 사람의 차량과 차고를 받는다. ‘파워 플레이’ 전 펠리페를 확인하고, 셰이나의 전화가 오면 루시아로 전환한다. ‘일몰’ 전 저장을 권한다.',
'‘새비지 글로리 작전’ 뒤 펜트하우스와 장비를 회복한다. ‘정직한 에이브’ 이후 자유 활동이 열린다. ‘보호 구금’ 전 별도 저장을 남긴다.']
const blank=()=>({cat:'전체',home:false,group:'',ride:'',q:'',chapter:'',who:'',status:'',kind:'',area:false,sort:'default',tags:[],filter:false,limit:40,box:'book',district:'',mapOnly:false,focus:false})
let S=blank(),page='guide',current=null,rows=[],pagePhoto=0,returnScroll=0,lastMap=null,noticeTimer,searchTimer,activePins=[],routeIndex=0,liveGroup=[],currentImageURL=null
const isMobile=()=>matchMedia('(max-width:820px)').matches
const inMap=()=>document.body.classList.contains('mapview')
function toast(t){$('notice').textContent=t;$('notice').hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('notice').hidden=true,2600)}
const libraryPages=new Map(Learn.pages.map(item=>[item.id,item]))
const publicPaths=publicRoutes(D,Learn.pages)
const pathIds=new Map(Array.from(publicPaths,([id,path])=>[path,id]))
const prettyURLs=document.documentElement.hasAttribute('data-published')
const initialPage=prettyURLs&&pathIds.get(location.pathname)
const initialTitle=document.title
const rootTitle='GTA6 KOREA · 대한민국 GTA6 비공식 팬 커뮤니티'
const urlFor=id=>prettyURLs?(publicPaths.get(id)||'/#'+id):'#'+id
function openRoute(id){
 if(index.has(id))return openLinkedGuide(id)
 if(!id||id==='guide')return goHome()
 travel(()=>applyRoute(id))
}
function openGuideMap(id,pin){
 openLinkedGuide(id)
 const stop=pin&&current?.id===id?routePoints.findIndex(p=>p.id==='map-'+pin):-1
 if(stop>=0){seek(stop,true);checkpoint()}
 if(isMobile())travel(()=>mobile(true))
}
function library(){
 const root=$('library')
 root.hidden=false
 root.replaceChildren()
 const api={D,index,state,I,picFor,route,S,checkpoint,navigate,action,openRoute,urlFor,openMap:openGuideMap,travel,worldLight:(photos,n)=>travel(()=>displayPopup({raw:'worldLight',photos,n}))}
 if(page==='next')NextUp.mount(root,api)
 else{
  root.innerHTML=libraryPages.get(page).html
  Learn.mount(root,page,api)
  root.querySelector('.learn').insertAdjacentHTML('afterbegin',shareButton(page,true))
  if(!page.startsWith('world')&&!window.OutingGuides.some(p=>p.id===page)&&!['pc','mission-help','weapons','cheats','trophies','screen-cars','customs','drift','aim','photo-studio','fleeca-vcia','vehicle-ratings','radio','towing','conditional','gta-plus','restoration','hunt-guide','racing-guide','join'].includes(page))root.querySelector('.learn').insertAdjacentHTML('beforeend',Pulse.panel(page))
  Pulse.mount(root)
  for(const a of root.querySelectorAll('a[href^="#"]')){
   const id=a.getAttribute('href').slice(1)
   if(!id||document.getElementById(id))continue
   a.dataset.go=id
   a.href=urlFor(id)
  }
 }
}
const hubs={next:'library',...Object.fromEntries([...libraryPages.keys()].map(id=>[id,'library'])),unlocks:'unlocks',community:'community',garage:'vehiclesBook',bugs:'bulletins',updates:'bulletins'}
const hubRoot=()=>hubs[page]?$(hubs[page]):null
function navbar(){
 $('nav').innerHTML=Object.entries(meta).map(([k,m])=>btn('nav:'+k,I(m[0])+m[1]+(k==='saved'&&state.book.size?'<small>'+state.book.size+'</small>':''),k===page?'active':'','',k===page?'aria-current="page"':'')).join('')
 $('nav').insertAdjacentHTML('beforeend',btn('preview:hair',I('ShoppingBag')+'<span>매장 미리보기</span>','look-nav','매장 미리보기'))
 $('righthead').innerHTML=btn('nav:saved',I('Bookmark',18)+'<strong>'+state.book.size+'</strong>','quick-book','보관함 보기')+btn('progress',I('Gamepad2',19)+'내 진행','progress','내 진행')+btn('done',I('CircleCheck')+'<span>완료한 항목</span><strong>'+state.done.size+'</strong>','done','완료한 항목 보기')+btn('info',I('Info',19)+'<span>이용 안내</span>','info','이용 안내')+btn('myAccount',I('UserRound',17)+'<span>'+(Membership.id()?'마이페이지':'로그인')+'</span>','account-nav'+(Membership.id()?' signed':''),Membership.id()?'마이페이지':'로그인 및 회원가입')
}
function mobile(on=false){document.body.classList.toggle('mapview',!!on);$('mobile').innerHTML=I(on?'List':'Map',17)+(on?(current?'공략 보기':'목록 보기'):'지도 보기');if(on){map.invalidateSize(false);draw()}}
function showPage(next='guide',opts={},restoring=false){
 const restoreView=current&&lastMap
 clearTimeout(searchTimer);current=null;page=next;S=Object.assign(blank(),opts);routeIndex=0;lastMap=null;returnScroll=0
 $('mapcard').hidden=true;$('detail').replaceChildren();$('browse').scrollTop=0
 $('browse').hidden=false;$('detail').hidden=true;mobile(false);navbar()
 if(page!=='unlocks'&&!$('unlocks').hidden){$('unlocks').hidden=true;$('unlocks').replaceChildren()}
 if(hubs[page]!=='library'&&!$('library').hidden){$('library').hidden=true;$('library').replaceChildren()}
 Board.leave()
 GarageBook.leave()
 Bulletins.leave()
 if(hubRoot()){
  document.body.classList.remove('collection')
  updateLayout()
  if(hubs[page]==='library')library()
  else if(page==='community')Board.render()
  else if(page==='garage')GarageBook.render()
  else if(page==='unlocks')Unlocks.render()
  else Bulletins.render()
  hubRoot().scrollTop=S.boardTop||0
  if(page==='bugs'&&!restoring&&opts.expanded?.length)requestAnimationFrame(()=>Bulletins.focusReport(opts.expanded[0]))
  return
 }
 const m=meta[page];$('hero').innerHTML='<h1>'+m[2]+'</h1><p>'+m[3]+'</p>'
 $('banner').style.backgroundImage='url("'+D.art[m[4]]+'")'
 $('search').innerHTML=I('Search',20)+'<input id="query" type="text" placeholder="'+(page==='story'?'미션명, 의뢰인, 시작 위치 검색':page==='atlas'?'장소, 수집품, 영문 이름 검색':'보상, 장소, 해금 조건 검색')+'" aria-label="검색" autocomplete="off" value="'+e(S.q)+'">'+btn('clear',I('X',16),'icon','검색어 지우기')+'<kbd>/</kbd>'
 $('query').oninput=searchInput
 if(page==='story'&&!S.chapter&&!S.q&&!restoring)S.chapter='1'
 if(restoreView)map.setView(restoreView[0],restoreView[1],{animate:false})
 refresh()
 if(page==='saved')window.Sync?.opened()
}
function displayCats(){
 let html=''
 if(Activities.active()){
  $('query').placeholder=Activities.where().search||(S.activity==='fishing'?'어종, 루어, 낚시터 검색':'갱단, 상호명, 지명, ATM 검색')
 }else if(isHome()){
  html=homeCategories()
 }else if(page==='guide'){
  html=cats.map((n,i)=>btn('cat:'+n,I(sty[n][0],22)+short[i],n===S.cat?'on':'',n,'style="--c:'+sty[n][1]+'" aria-pressed="'+(S.cat===n)+'"')).join('')
 }else if(page==='atlas'){
  html=[['','전체'],['scoop','컨테이너'],['vehicle','차량'],['weapon','무기'],['magazine','잡지'],['clothing','의상'],['safe','금고']].map(([v,n])=>btn('kind:'+v,n,'row '+(S.kind===v?'on':''),'','style="--c:'+(v?sty[mapCat(v)][1]:sty['전체'][1])+'"')).join('')
 }else if(page==='story'){
  html=['','1','2','3','4','5'].map(ch=>btn('ch:'+ch,ch?ch+'챕터':'전체','row '+(S.chapter===ch?'on':''),'','style="--c:#ff8fae"')).join('')
 }else html=btn('box:book',I('Bookmark',15)+'저장 '+state.book.size,'row '+(S.box==='book'?'on':''),'','style="--c:#ff8fae"')+btn('box:done',I('CircleCheck',15)+'완료 '+state.done.size,'row '+(S.box==='done'?'on':''),'','style="--c:#73e1c3"')+btn('backup',I('Download',15)+'백업','row','저장 목록 내보내기 또는 불러오기')
 $('cats').innerHTML=html
 $('collections').innerHTML=Collections.links()+Activities.links()
 const special=Collections.active()
 document.body.classList.toggle('collection',special)
 $('bar').classList.toggle('collection-bar',special)
 if(page==='guide')$('query').placeholder=rideView()?'차량명, 실차 브랜드, 지역 검색':outfitView()?'의상, 마스크, NPC, 장소 검색':special?({'차량 순위':'차량명, 실차 브랜드, 차종 검색','이스터에그':'이스터에그, 장소 검색','꿀팁 모음':'꿀팁, 보상, 조건 검색'})[S.cat]:'보상, 장소, 해금 조건 검색'
}
const outfitTags=['세트','상의','모자','안경','마스크','액세서리']
const outfitView=()=>page==='guide'&&S.cat==='의상'
const npcTypes={'npc-hats':'모자','npc-sunglasses':'선글라스','npc-glasses':'안경'}
const outfitTabs={masks:'마스크','npc-wear':'NPC 착용품',watches:'시계',hats:'모자·헬멧',accessories:'액세서리'}
const outfitKinds={
 masks:{'masks-found':'발견·보상','masks-shops':'매장 구매'},
 'npc-wear':npcTypes,
 accessories:{headsets:'헤드셋·이어폰',eyewear:'안경',extras:'기타'}
}
const outfitRoutes={...outfitTabs,...outfitKinds.masks,...npcTypes,...outfitKinds.accessories,headsets:'헤드셋'}
const parentOutfit=key=>Object.keys(outfitKinds).find(k=>Object.hasOwn(outfitKinds[k],key))||key
function matchesOutfit(g,key){
 const has=tag=>g.tags.includes(tag)
 switch(key){
  case 'masks':return has('마스크')
  case 'masks-found':return has('마스크')&&g.wear!=='매장 구매'
  case 'masks-shops':return has('마스크')&&g.wear==='매장 구매'
  case 'npc-wear':return !!g.npc
  case 'hats':return has('모자')||has('헬멧')
  case 'watches':return has('시계')
  case 'headsets':return has('오디오')
  case 'eyewear':return has('안경')||has('선글라스')
  case 'extras':return has('액세서리')&&!['hats','watches','headsets','eyewear','masks'].some(k=>matchesOutfit(g,k))
  case 'accessories':return Object.keys(outfitKinds.accessories).some(k=>matchesOutfit(g,k))
  default:return !!g.npc&&g.npc===npcTypes[key]
 }
}
const outfitGroupFor=g=>g.wear?['npc-wear','masks','watches','headsets','hats','accessories'].find(k=>matchesOutfit(g,k))||'':''
function outfitNav(){
 const base=(S.group||S.tags.some(t=>outfitTags.includes(t)))?filtered(selectedPerson(),S.tags.filter(t=>!outfitTags.includes(t)),''):rows
 const tab=(k,label,selected,items)=>btn('wear:'+k,label+' <b>'+f(items.length)+'</b>','','','aria-pressed="'+(selected===k)+'"')
 const top=parentOutfit(S.group)
 const subset=key=>base.filter(g=>matchesOutfit(g,key))
 let html='<div class="wear-tabs" role="group" aria-label="의상 분류">'+tab('','전체',top,base)+
  Object.entries(outfitTabs).map(([k,label])=>tab(k,label,top,subset(k))).join('')+'</div>'
 if(outfitKinds[top]){
  html+='<div class="wear-kinds" data-group="'+top+'" role="group" aria-label="'+outfitTabs[top]+' 종류">'+tab(top,'전체',S.group,subset(top))+
   Object.entries(outfitKinds[top]).map(([k,label])=>tab(k,label,S.group,subset(k))).join('')+'</div>'
 }
 const jump=(id,title)=>btn('guideItem:'+id,title+I('ChevronRight',14),'wear-jump')
 if(top==='npc-wear'){
  return html+'<details class="wear-help"><summary>'+I('Info',15)+'주운 모자와 안경을 옷장에 저장하는 법'+I('ChevronDown',15)+'</summary><p>핀은 탐색을 시작할 곳이에요. NPC의 옷차림은 방문할 때마다 다를 수 있어요.</p><p>원하는 물건이 바닥에 떨어지면 가까이 가서 모자나 안경 표시가 뜰 때 PS5 △ 또는 Xbox Y를 짧게 누르세요.</p><p>다른 옷으로 갈아입기 전에 은신처 옷장이나 의류점 탈의실에서 저장을 선택하세요. 주운 물건은 인물별로 따로 저장돼요.</p></details>'
 }
 if(top==='masks')return html+Preview.entry('마스크')+(S.group==='masks'&&!S.q?jump('box-treasure-026','황금 가면은 판매용 보물이에요'):'')
 if(top==='accessories'&&!S.q&&(S.group==='accessories'||S.group==='extras'))html+=jump('style-l03','루시아의 마이마이 헤어핀과 하이 번')
 if(S.group==='headsets'||top==='watches')return html
 return html+Preview.entry('의상')
}
const rideTypes={hidden:'숨은 차량',event:'조건·보상',street:'거리·주차',sighting:'목격 정보'}
const rideMode=g=>g.ride||(g.action?'event':'hidden')
const rideView=()=>page==='guide'&&S.cat==='이동수단'
function rideNav(){
 const base=S.ride?filtered(selectedPerson(),S.tags,S.group,''):rows
 const counts={'':base.length}
 for(const g of base){const k=rideMode(g);counts[k]=(counts[k]||0)+1}
 const tabs=Object.entries({'':'전체',...rideTypes}).map(([key,label])=>
  btn('ride:'+key,label+'<b>'+f(counts[key]||0)+'</b>','','','aria-pressed="'+(S.ride===key)+'"')).join('')
 const hint={
  hidden:'숨겨진 장소와 특수 도색 차량을 모았어요. 잠긴 문을 여는 방법은 공략에서 확인하세요.',
  event:'임무, 선택지, 한정 특전으로 얻는 차량이에요. 시작 전에 진행 시점과 에디션을 확인하세요.',
  street:'주차장, 도로, 선착장에서 찾아보세요. 같은 지점도 방문할 때마다 차량이 바뀔 수 있어요.',
  sighting:'차종만 확인된 목록이에요. 직접 타거나 소유할 방법은 아직 확인되지 않았어요.'
 }[S.ride]
 return '<div role="group" aria-label="차량 획득 방식" class="ride-tabs">'+tabs+'</div>'+
  (hint?'<p class="ride-hint">'+hint+'</p>':'')+
  '<div class="ride-links">'+btn('nav:garage',I('CarFront',15)+'차량 도감')+btn('read:conditional',I('KeyRound',15)+'조건별 획득')+btn('read:customs',I('Gauge',15)+'특수 튜닝')+btn('read:boats',I('Compass',15)+'카약·선박')+btn('read:screen-cars',I('Star',15)+'유명 차량')+btn('cat:차량 순위',I('Trophy',15)+'차량 순위')+btn('read:towing',I('CarFront',15)+'견인 방법')+btn('open:g-moses',I('KeyRound',15)+'등록·차고')+btn('bugView:vehicles',I('Bug',15)+'차량 글리치')+'</div>'
}
function switchRide(key){
 if(!rideView()||key===S.ride||key&&!Object.hasOwn(rideTypes,key))return
 travel(()=>{
  S.ride=key
  S.limit=40
  refresh()
  $('list').querySelector('.ride-tabs [aria-pressed="true"]')?.focus({preventScroll:true})
 })
}
function switchOutfit(key){
 if(!outfitView()||(key&&!Object.hasOwn(outfitRoutes,key)))return
 if(key===S.group&&!S.tags.some(t=>outfitTags.includes(t)))return
 travel(()=>{
  S.group=key
  S.tags=S.tags.filter(t=>!outfitTags.includes(t))
  S.limit=40
  refresh()
  const parent=parentOutfit(key)!==key?'.wear-kinds':'.wear-tabs'
  $('list').querySelector(parent+' [aria-pressed="true"]')?.focus({preventScroll:true})
 })
}
function pickupSteps(g){
 const hat=g.npc==='모자'
 const prompt=hat?'Hat':'Glasses',collection=hat?'Found Headwear':'Found Eyewear'
 const slot=hat?'모자':'안경'
 const pick=g.id==='npc-alvan'?'앨번이 쓰러진 자리에 다가가세요.':'NPC가 아직 '+(g.npc+(g.npc==='안경'?'을':'를'))+' 쓰고 있다면 맨손 공격을 한 뒤 발밑을 확인하세요. 한 번에 떨어지지 않을 수도 있어요.'
 return [pick+' '+prompt+' 표시가 뜨면 PS5 △ 또는 Xbox Y를 짧게 눌러 착용하세요.',
  '수배가 걸렸다면 먼저 풀어 주세요. 옷을 갈아입기 전에 '+(g.saveAt||'은신처 옷장이나 옷걸이 표시가 있는 탈의실')+'로 가세요. 다른 '+(hat?'모자를':'안경을')+' 먼저 쓰면 방금 주운 물건을 잃을 수 있어요.',
  'Save '+collection+'? 안내가 뜨면 예(PS5 × / Xbox A)를 선택하세요. 액세서리 → '+slot+' → '+collection+' 목록에서 확인하세요.'+
   (g.saveUnconfirmed?' 저장 안내가 뜨지 않으면 임시 착용으로만 생각하세요.':' 줍고 저장한 인물의 옷장에서 다시 꺼내 쓸 수 있어요.')]
}
const productImage=url=>url?.startsWith('https://gta6help.com/images/clothing/items/')
function queryMatch(q,words=searchWords(q)){
 const full=norm(q)
 if(q==='검')return g=>/단검|나이프|근접|마체테|knife|blade|machete/i.test(g.search)
 return g=>g.search.includes(full)||words.every(w=>g.search.includes(w))
}
const match=(g,q)=>queryMatch(q)(g)
const trackerQuery=q=>searchWords(q).some(w=>w==='추적기'||w.includes('고급추적기'))
const trackerShortcut=()=>btn('guideItem:g-advanced-tracker',I('KeyRound',15)+'고급 추적기 해제와 차량 등록'+I('ChevronRight',15),'chip on')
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
 S.hairWho=value;S.limit=40;refresh(true,fromSelect)
 if(fromSelect)return checkpoint()
 $('list').querySelector('.hair-segments [aria-pressed="true"]')?.focus({preventScroll:true})
}
function filtered(who=selectedPerson(),tags=S.tags,group=S.group,ride=S.ride){
 if(Collections.active())return Collections.results()
 const isHair=hairView()
 let source=page==='story'?story:page==='atlas'?atlas:page==='saved'?[...state[S.box]].reverse().map(k=>index.get(k)).filter(Boolean):guide
 const bounds=map.getBounds(),c=map.getCenter(),q=S.q.trim(),words=searchWords(q),qn=norm(words.join(''))
 const matchesQuery=queryMatch(q,words)
 let r=source.filter(g=>{
  if(Activities.active()&&!Activities.matches(g,S.target))return false
  if(S.cat!=='전체'&&guideCat(g)!==S.cat)return false
  if(ride&&rideView()&&rideMode(g)!==ride)return false
  if(group&&page==='guide'&&!(outfitView()?matchesOutfit(g,group):unlockCatalog.matches(g,group,S.cat)))return false
  if(S.kind&&g.kind!==S.kind&&g.key!==S.kind)return false
  if(S.chapter&&+S.chapter!==g.chapter)return false
  if(who&&(isHair?g.who!==who:!(g.who||'').includes(who)&&!['공통','각자 진행','혼자 진행','진행한 인물'].includes(g.who)))return false
  if(S.status==='pending'&&state.done.has(g.id)||S.status==='bookmark'&&!state.book.has(g.id)||S.status==='done'&&!state.done.has(g.id))return false
  if(S.district&&g.region!==S.district)return false
  if(S.area&&(!g.hasMap||!bounds.contains([-g.y,g.x])))return false
  if(q&&!matchesQuery(g))return false
  if(tags.some(t=>S.cat==='의상'&&outfitTags.includes(t)?!g.tags.includes(t):hairTypes.includes(t)&&S.cat==='헤어·잡지'?!g.tags.some(u=>norm(u).includes(norm(t))):t==='검'?!/단검|나이프|마체테|knife|blade/i.test(g.search):t==='보상 사진'?!rewardPhotos(g).length:t==='사진 있음'?!hasPhotos(g):t==='위치 있음'?!g.hasMap:t==='시한 주의'?!isLimited(g):t==='보상 미확인'?!g.unknown:t==='조건 공략'?!isAction(g):t==='보상 기재'?g.unknown:!g.search.includes(norm(t))))return false
  return true
 })
 const near=g=>g.hasMap?Math.hypot(g.y+c.lat,g.x-c.lng):1e9
 if(S.sort==='near')r.sort((a,b)=>near(a)-near(b))
 else if(S.sort==='name')r.sort((a,b)=>name(a).localeCompare(name(b),'ko'))
 else if(S.sort==='chapter')r.sort((a,b)=>(a.chapter||10)-(b.chapter||10))
 else if(!qn&&Activities.active()){
  const order=Object.keys(Activities.where().groups)
  r.sort((a,b)=>order.indexOf(a.activity.group)-order.indexOf(b.activity.group)||(D.field[S.activity]?a.activity.order-b.activity.order:0))
 }
 else if(!qn&&isHair&&who)r.sort((a,b)=>+b.tags.includes('헤어스타일')-+a.tags.includes('헤어스타일'))
 else if(!qn&&rideView()&&ride)r.sort((a,b)=>Number(!!b.ride)-Number(!!a.ride))
 else if(!qn&&S.cat==='의상'){
  const rank=g=>{
   if(S.group==='masks'&&g.wear==='돌발 이벤트')return 0
   if(S.group==='accessories'&&matchesOutfit(g,'headsets'))return 0
   return g.cat==='의상'?1:2
  }
  r.sort((a,b)=>rank(a)-rank(b))
 }
 else if(qn)r.sort((a,b)=>+b.mainName.includes(qn)-a.mainName.includes(qn))
 return r
}
function filters(keepSelects=false,suggestions=guideSuggestions()){
 if(Collections.active())return Collections.filters()
 const isguide=page==='guide', isstory=page==='story', isatlas=page==='atlas'
 const cnt=S.tags.filter(t=>t!=='조건 공략').length+!!selectedPerson()+!!S.district+!!S.status+(isguide&&S.chapter?1:0)
 const filterButton=btn('filters',I('SlidersHorizontal',15)+'필터'+(cnt?' '+cnt:''),cnt||S.filter?'active':'','필터 열기 또는 닫기')
 const relatedOnly=!rows.length&&suggestions
 const heading=(relatedOnly?'관련 공략':S.q?'검색 결과':isguide?S.cat==='전체'?'전체 공략':outfitView()&&S.group?(S.group==='npc-wear'?'NPC':outfitRoutes[S.group]):S.cat:isatlas?(Activities.active()?Activities.where().name:'지도 지점'):isstory?'미션':'내 기록')+(relatedOnly?'':' <b>'+f(rows.length)+'</b>')
 // Native selects already have the new value. Only the count and active tags change.
 if(keepSelects){
  $('bar').querySelector('strong').innerHTML=heading
  $('bar').querySelector('[data-act="filters"]').outerHTML=filterButton
  for(const tag of $('filters').querySelectorAll('[data-act^="tag:"]'))tag.classList.toggle('on',S.tags.includes(tag.dataset.act.slice(4)))
  return
 }
 const groups=Object.entries(D.groups).sort((a,b)=>a[1].localeCompare(b[1],'ko'))
 let sort=sel('sort',[['default',isstory?'진행순':isguide?'추천순':'기본순'],['name','이름순'],['near','지도 중심순'],...(isguide?[['chapter','챕터순']]:[])],S.sort,'정렬')
 if(isstory)sort=sel('kind',[['','모든 미션'],...['메인','선택','놓칠 수 있음','낯선 사람'].map(a=>[a,a])],S.kind,'미션 분류')
 if(isatlas)sort=Activities.active()?Activities.select():sel('kind',[['','모든 분류'],...groups],S.kind,'지도 분류')
 $('bar').innerHTML='<strong>'+heading+'</strong><span class="grow"></span>'+(isguide?btn('tag:조건 공략',I(S.tags.includes('조건 공략')?'Check':'KeyRound',14)+'해금 위주',S.tags.includes('조건 공략')?'active fast':'fast','조건이 있는 공략 중심으로 보기','aria-pressed="'+S.tags.includes('조건 공략')+'"'):'')+sort+filterButton
 let opts=[]
 if(isguide)opts.push(sel('chapter',[['','모든 챕터'],...[1,2,3,4,5].map(i=>[i,i+'챕터'])],S.chapter,'시작 챕터가 기재된 항목'))
 if(!isatlas)opts.push(sel('who',hairView()?hairPeople:[['','모든 인물'],['제이슨','제이슨'],['루시아','루시아']],selectedPerson(),hairView()?'스타일 적용 인물':'인물'))
 if(isatlas)opts.push(sel('district',[['','모든 권역'],...[...D.districts.map(i=>i.ko),'북부','중부','서부','동부','남부'].map(i=>[i,i])],S.district,'권역'))
 if(page!=='saved')opts.push(sel('status',[['','모든 상태'],['pending','미완료'],['done','완료'],['bookmark','저장함']],S.status,'기록 필터'))
 let t=['위치 있음'];if(!isstory)t.push('사진 있음')
 if(isguide)t.push('보상 사진','시한 주의','보상 기재',...({'전체':['영구','암호','야간'],'컨테이너':['보상 미확인','보물','잡지','자동차','오토바이'],'아이템':['권총','라이플','검','도구'],'의상':S.group?[]:outfitTags,'헤어·잡지':['헤어','수염','타투','메이크업'],'이동수단':['현장발견','얼티밋'],'능력치':['체력','기력','집중력'],'수집·기타':['스캔','카드']}[S.cat]||[]))
 $('filters').hidden=!S.filter
 $('filters').innerHTML=opts.join('')+t.map(t=>btn('tag:'+t,t,S.tags.includes(t)?'on':'')).join('')+btn('reset',I('RotateCcw',13)+'초기화','reset')
}
function mark(g){const yes=state.book.has(g.id);return btn('book:'+g.id,I('Bookmark',19),'mark '+(yes?'is':''),yes?'저장 해제':'보관함에 저장','aria-pressed="'+yes+'"')}
function fallback(){this.hidden=true;this.parentNode.classList.add('broken')}
function picFor(g){
 if(isStory(g))return window.StoryPhotos.get(g.id)?.src||''
 if(guideCat(g)==='의상'&&rewardPhotos(g)[0]?.url)return rewardPhotos(g)[0].url
 if(['car-girlypop-16','car-ultra-luxe-1'].includes(g.id))return rewardPhotos(g).find(p=>p.url.includes('data.mappulse.gg'))?.url||g.pics[0][1]
 if(!hasPhotos(g))return rewardPhotos(g).find(p=>!p.external)?.url||''
 return g.pics[0][1]
}
function record(g){
 let img=picFor(g),label=isStory(g)?g.chapter+'챕터':g.atlas?g.title:g.npc?'NPC':guideCat(g), extra=g.wear&&guideCat(g)==='의상'?[g.chapter&&g.chapter+'챕터',g.wear].filter(Boolean).join(' · '):isStory(g)?g.kind:g.atlas?(g.activity?.uncertain?'위치 미확인':g.activity?.theme==='hunting'?(g.mid.startsWith('target-deck')?'수색 구역':g.mid==='fence-010'?'의뢰 시작':'관찰 기록'):g.activity?.theme==='racing'?'경주 접수':g.activity?.theme==='gyms'?'운동 시설':g.activity?.theme==='fishing'&&g.activity.group!=='gear'?'예상 수역':'발견 위치'):g.unknown?'보상 미확인':g.id.startsWith('car-wyman')?'얼티밋 전용':g.tags.includes('현장발견')?'현장 발견':g.chapter?g.chapter+'챕터':g.tags.includes('얼티밋 에디션')?'얼티밋':g.cat==='헤어·잡지'&&g.who!=='공통'?'적용 '+g.who:g.cat==='헤어·잡지'?g.who:g.tags[0]||''
 if(rideView()||(g.ride&&g.cat==='이동수단'))extra=[rideTypes[rideMode(g)],g.chapter?g.chapter+'챕터':g.tags.includes('얼티밋 에디션')?'얼티밋':specOf(g)?.type].filter(Boolean).join(' · ')
 if(g.npc)extra=g.who+' · '+g.npc+(g.saveUnconfirmed?' · 저장 미확인':'')
 if(extra===label||extra.length>18)extra=''
 const has=state.done.has(g.id)
 let line=isStory(g)?g.en:g.atlas?[g.region,g.activity?.hint].filter(Boolean).join(' · '):g.region+' · '+g.place
 if(g.ride&&g.place.startsWith(g.region))line=g.place
 if(g.areaOnly)line='탐색 구역 · '+g.place
 if(g.id==='g-alien')line='켈리 카운티 · 체력·기력·집중력 영구 증가'
 if(g.id==='car-girlypop-16')line='바이스 시티 · 베이사이드 아파트에서 시작'
 if(g.id==='g-curse')line='리틀 하딘 섬 · 세인트 루시아 등대'
 if(g.id==='style-l07')line=g.place
 let mini=''
 if(!img&&g.hasMap){
  let tx=Math.floor(g.x/64),ty=Math.floor(g.y/64)
  if(D.tiles['night/2,'+ty+','+tx])mini='<div class="minimap" data-tile="'+ty+','+tx+'" style="--x:'+((g.x%64)*7.5)+'px;--y:'+((g.y%64)*7.5)+'px"></div><span class="flag">지도</span>'
 }
 let thumb=isStory(g)&&!img?'<div class="chno">'+(has?I('CircleCheck',22):g.num?String(g.num).padStart(2,'0'):I('BookOpen'))+'</div>':'<div class="thumb'+(productImage(img)?' item-cutout':'')+'">'+(mini||I(icon(g),29))+(img?'<img alt="" loading="lazy" decoding="async" src="'+e(smallPhoto(img,true))+'" onerror="fallback.call(this)" referrerpolicy="no-referrer">':'')+(isStory(g)&&g.num?'<span class="flag">'+String(g.num).padStart(2,'0')+'</span>':'')+(has?'<span class="tick">'+I('Check',15)+'</span>':'')+(img&&img===g.pics?.[0]?.[1]&&g.pics[0][0].includes('지도')&&!g.atlas?'<span class="flag">지도</span>':'')+'</div>'
 return '<div class="record '+(isStory(g)?'story':'')+'" data-id="'+g.id+'" style="--c:'+color(g)+'">'+thumb+'<div class="rowtext"><div class="kicker">'+e(label)+(extra?'<span>· &nbsp;'+e(extra)+'</span>':'')+(isLimited(g)&&!isStory(g)?'<span class="alert">'+I('Clock3',12)+' 시한 주의</span>':'')+'</div><div class="item-title"><h3>'+btn('open:'+g.id,e(name(g)),'entry-open')+'</h3>'+gauge(g)+'</div><button class="loc" tabindex="-1" data-act="open:'+g.id+'">'+(isStory(g)?'':I('MapPin',14))+'<span>'+e(line)+'</span></button>'+Preview.costLine(g)+'</div>'+mark(g)+'</div>'
}
function guideSuggestions(){
 if(page!=='guide'||!S.q)return ''
 const tacticalSearch=Front.pantsQuery(S.q)||/택티컬|전술|펠터|헤드셋|스와트|swat/i.test(S.q)
 const looksSearch=/코디|퍼\s*버킷|크롭톱|폴로\s*셔츠|후디|핀스트라이프|트라이하드/i.test(S.q)
 return Unlocks.suggestions(S.q)+(looksSearch?'<div class="callout">'+btn('read:street-looks','루시아·제이슨 코디 5종과 매장 위치 '+I('ChevronRight',13))+'</div>':'')+(tacticalSearch?'<div class="callout">'+btn('read:tactical','루시아·제이슨 전술바지와 택티컬 코디 '+I('ChevronRight',13))+'</div>':'')
}
function renderList(resetScroll=true,recommendations=guideSuggestions()){
 let list=$('list'),html='',off=resetScroll?0:list.scrollTop
 if(isHome()){list.replaceChildren();return}
 if(Collections.active()){
  list.innerHTML=Collections.list()
  finishList(list,off);return
 }
 if(rideView()&&(!S.q||/폐차|방치|버려진|견인|복원|헤르메스/.test(S.q)))html+=btn('read:restoration','<img src="photos/hermes-complete.jpg" alt=""><span>폐차·방치 차량 복원</span><small>'+window.RestorationBook.cars.length+'대</small>'+I('ChevronRight',17),'rs-jump')
 if(page==='guide'&&['이동수단','컨테이너'].includes(S.cat))html+=unlockCatalog.render(S.cat,S.group?filtered(selectedPerson(),S.tags,''):rows,S.group)
 if(page==='saved'&&window.Sync)html+=Sync.panel()
 if(page==='saved'&&!shelf.memberId&&!rows.length&&!S.q)html+='<div class="callout">기록이 보이지 않나요? Safari와 홈 화면 앱의 기록은 따로 저장될 수 있어요. '+btn('backup','백업 및 불러오기 '+I('ChevronRight',14))+'</div>'
 if(page==='story'&&!S.q){
  const c=+S.chapter
  html='<div class="chapter"><h3>'+(c?c+'챕터 · '+chapters[c]:'제이슨과 루시아의 이야기')+'</h3><p>'+(c?overview[c-1]:'키 렌토에서 시작한 두 사람이 주 전역의 범죄 사건에 휘말린다. 메인 109개와 선택·시한 의뢰 26개, 낯선 사람 63개를 찾을 수 있다. 번호는 미션 식별용이며 실제 진행 순서는 달라질 수 있다.')+'</p>'+'<div class="unlock-story">'+btn('unlocks:chapter-'+(c||1),'챕터별 해금 '+I('ChevronRight',15))+btn('storyGuide','줄거리와 주요 시점 '+I('ChevronRight',15))+btn('read:world-characters','등장인물 '+I('ChevronRight',15))+btn('read:world-relations','인물 관계도 '+I('ChevronRight',15))+'</div>'+'</div>'
 }
 if(hairView())html+=Preview.entry(S.cat)
 if(outfitView()&&(!S.q||rows.length||S.group))html+=outfitNav()
 if(rideView())html+=rideNav()
 if(rideView()&&trackerQuery(S.q))html+='<div class="lineup">'+trackerShortcut()+'</div>'
 if(outfitView()&&!S.group&&!S.q)html+='<div class="callout">‘시한 주의’는 임무를 넘기면 놓칠 수 있어요. 필터에서 인물과 옷 종류를 고르세요. '+btn('read:street-looks','루시아·제이슨 코디 5종 '+I('ChevronRight',13))+'　'+btn('read:tactical','전술바지·택티컬 코디 '+I('ChevronRight',13))+'　'+btn('atlas:clothing','잠수복 포함 의류 지도 '+I('ChevronRight',13))+'</div>'
 if(page==='guide'&&S.cat==='능력치'&&!S.q)html+='<div class="callout">능력치 보상은 완료한 인물에게만 적용될 수 있습니다. 강화하고 싶은 인물로 시작하고, 시한이 있는 의뢰는 먼저 진행하세요.</div>'
 if(page==='guide'&&S.cat==='컨테이너'&&!S.q)html+='<div class="callout">'+btn('open:g-cut','절단기 얻는 법 '+I('ArrowUpRight',13))+'　SCOOP 컨테이너와 보물·병 편지를 모았어요. 옛 163번은 156번, 191번은 176번과 같은 곳이에요. 보상 미확인 지점은 끝에 표시합니다.</div>'
 if(hairView())html+=hairSegments()
 if(hairView()&&!S.q)html+='<div class="callout">잡지를 스캔한 뒤 미용실이나 타투숍에서 적용하세요. '+btn('atlas:magazine','다른 잡지 위치')+'</div>'
 if(page==='guide'&&((S.cat==='아이템'&&!S.q)||/카타나|일본도|^검$|무기/.test(S.q)))html+='<div class="callout">'+btn('read:weapons','무기 도감과 개조 '+I('ArrowRight',13))+'　'+btn('catalog','장비 목록')+'　카타나의 획득 방법은 확인되지 않았습니다. 검·단검 검색에는 수집용 나이프도 포함됩니다.</div>'
 if(page==='story')html+='<div class="callout">'+btn('read:mission-help','미션이 안 뜰 때 '+I('ArrowRight',15))+'　선행 임무와 연락 조건을 확인하세요.</div>'
 if(Activities.active())html+=Activities.intro()
 else if(page==='atlas'&&!S.q)html+='<div class="callout">같은 수집품에도 여러 발견 지점이 있을 수 있습니다. 분류에서 금고, 보물, 잡지 등을 고르세요.</div>'
 if(page==='guide'&&S.q){
  const matchesQuery=queryMatch(S.q)
  let n=atlas.filter(matchesQuery).length,m=story.filter(matchesQuery).length
  html+=recommendations
  if(!rows.length)html+=btn('frontSearch:list',I('Search',16)+'이 검색어로 통합 검색','fk-expand-search')
  if(n||m)html+='<div class="lineup" style="margin:4px 0 7px">'+(n?btn('cross:atlas','지도에서도 '+f(n)+'곳 '+I('ArrowRight',13),'chip'):'')+(m?btn('cross:story','미션 '+m+'건 '+I('ArrowRight',13),'chip'):'')+'</div>'
 }
 if(!rows.length&&!recommendations)html+='<div class="empty">'+I(page==='saved'?'Bookmark':'Search',28)+'<h3>'+(page==='saved'&&!S.q?(shelf.memberId?'보관할 공략을 찾아보세요':'아직 기록이 없습니다'):'일치하는 항목이 없습니다')+'</h3><p>'+(page==='saved'?'공략 옆 책갈피로 저장하거나 상세에서 완료를 누르세요.':'검색어를 줄이거나 필터를 초기화해 보세요.')+'</p>'+btn(page==='saved'?'nav:guide':'reset',page==='saved'?'해금 공략 둘러보기':'검색·필터 초기화','chip on')+'</div>'
 html+=rows.slice(0,S.limit).map(record).join('')
 if(rows.length>S.limit)html+=btn('more','더 보기 · '+f(S.limit)+' / '+f(rows.length)+' '+I('ChevronDown',15),'more')
 list.innerHTML=html
 finishList(list,off)
}
function finishList(list,off){
 for(const el of list.querySelectorAll('.minimap'))el.style.backgroundImage='url("'+D.tiles['night/2,'+el.dataset.tile]+'")'
 list.scrollTop=off
}
function refresh(resetScroll=true,keepSelects=false){
 if(current||hubRoot())return
 rows=filtered()
 $('search').querySelector('kbd').hidden=!!S.q;$('search').querySelector('.icon').hidden=!S.q
 const suggestions=guideSuggestions()
 updateLayout();displayCats();filters(keepSelects,suggestions);renderList(resetScroll,suggestions);tools()
 draw()
 return rows.length>0||!!suggestions
}
const map=L.map('map',{crs:L.CRS.Simple,minZoom:-.5,maxZoom:6.25,zoomSnap:.25,zoomDelta:.75,zoomControl:false,attributionControl:false,maxBounds:[[-884,70],[-102,742]],maxBoundsViscosity:.8,preferCanvas:true,fadeAnimation:false,zoomAnimation:false})
// 처음 열 때와 사용자가 전역을 요청할 때만 같은 범위로 맞춘다.
function showWorld(){
 const small=map.getSize().x<500
 const bounds=[[-781,175],[-208,634]],pad=small?[12,55]:[38,76]
 const minOverview=map.getSize().x<370?-.5:-.25
 const zoom=Math.max(minOverview,map.getBoundsZoom(bounds,false,L.point(pad).multiplyBy(2)))
 map.setView(L.latLngBounds(bounds).getCenter(),zoom,{animate:false})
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
  if(!isHome())toast('상세 지도를 불러오지 못해 기존 약도로 전환했어요.')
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
 $('attribution').innerHTML=btn('info',I('Info',12)+'이용 안내')+'<a class="privacy-link" href="./privacy.html">개인정보처리방침</a>'
 $('legend').hidden=!!current||page==='story'||page==='saved'||Collections.active()
 if(Activities.active()){
  const t=Activities.where()
  $('legend').innerHTML=btn('frame',I(t.icon,16)+e(t.groups[S.target]?.label||t.name)+' · '+f(rows.length)+(S.activity==='racing'?'코스 ':S.activity==='hunting'?'건 ':'곳 ')+I('Scan',14),'','선택한 활동 위치 전체 보기')
  return
 }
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
 return places.map((t,i)=>({...t,rname:g.routeLabels?.[i]||(i===0?(g.npc?'탐색 시작점':g.route?.length?'대표 위치':'위치'):D.groups[t.key]+' '+i)}))
}
function mapDrawStatus(t=''){$('mapStatus').hidden=!t;$('mapStatus').innerHTML=t}
function draw(){
 if(hubRoot()||isHome())return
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
  let title=current?(g[0].rname+' · '+name(a)):(a.npc?'탐색 시작점 · ':'')+name(a)+(g.length>1?' 외 '+(g.length-1)+'곳':'')
  const html='<span class="pin '+(focus?'current':'')+' '+(state.done.has(kind.id)?'checked':'')+'" style="--c:'+color(kind)+'">'+(current&&data.length>1?'<em>'+(data.indexOf(a)+1)+'</em>':I(state.done.has(kind.id)?'Check':icon(kind),radius>30?18:15))+(g.length>1?'<b>'+g.length+'</b>':'')+'</span>'
  let marker=L.marker([-a.y,a.x],{icon:L.divIcon({className:'map-marker',html,iconSize:[radius,radius]}),riseOnHover:true,zIndexOffset:focus?2000:0,alt:title,keyboard:true,autoPanOnFocus:false})
  marker.on('click',()=>{if(current){seek(data.indexOf(a),true);return}if(g.length===1)openItem(a.id);else popup('cluster',g.map(item=>item.id))})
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
 const url=g.ride?(g.areaOnly?'':point[g.mapId]?.pics?.[0]?.[1]):g.pics?.[0]?.[1]
 const scan=trackerOf(!n&&g.mapId&&point[g.mapId]?.key==='vehicle'?point[g.mapId]:g)
 $('mapcard').hidden=false;$('mapcard').innerHTML='<div style="display:flex;align-items:center;gap:12px">'+(url?btn('zoompic','<img alt="지점 사진" style="width:82px;height:58px;border-radius:7px;display:block;object-fit:cover" src="'+e(smallPhoto(url,true))+'" onerror="this.parentNode.hidden=true">'):'')+'<div><strong>'+(n+1)+' · '+e(g.rname)+'</strong><p>'+e(name(g))+(scan?' · 추적기 '+e(scan.value):'')+'</p></div>'+btn('closemap',I('X',15),'icon','닫기')+'</div>'
 currentImageURL=url
 if(!fromMap&&isMobile())mobile(true)
}
map.on('moveend',()=>{if(!current&&(S.area||S.sort==='near')){rows=filtered();filters();renderList()}draw()})
map.on('click',()=>{$('mapcard').hidden=true})
function dialog(html,kind=''){
 const box=$('modal')
 box.dataset.kind=kind
 box.innerHTML=btn('close',I('X',21),'icon close','닫기')+html
 if(!box.open)box.showModal();box.scrollTop=0
}
function showGroup(i){
 const a=liveGroup[i]
 dialog('<h2>이 지점 주변 '+a.length+'곳</h2>'+btn('fitgroup:'+i,I('Scan',16)+'이 구역 확대','chip on')+'<div class="group-list" style="margin-top:12px">'+a.map(g=>btn('open:'+g.id,I(icon(g))+e(name(g))+'<small>'+e(g.atlas?g.title:g.cat)+'</small>','','','style="--c:'+color(g)+'"')).join('')+'</div>')
}
function showItem(id,restore=null){
 let g=index.get(id);if(!g)return
 $('modal').close()
 toggleMapLabels(false)
 if(!current){returnScroll=$('list').scrollTop;lastMap=[map.getCenter(),map.getZoom()]}
 current=g;Front.remember(g);pagePhoto=restore?.pic||0;routeIndex=restore?.route||0;routePoints=route(g)
 $('mapcard').hidden=true;$('browse').hidden=true;$('detail').hidden=false
 mobile(false);updateLayout();detail();$('detail').scrollTop=restore?.scroll||0;tools()
 if(routePoints.length)frame(routePoints,5)
 draw()
}
const rewardPhotos=g=>D.rewards[g.id]||[]
function rewardBlock(g){
 const images=rewardPhotos(g)
 if(!images.length)return e(g.reward)
 const words=g.reward.replace(/^고유 (수집품|권총|라이플) · /,'')
 const label=g.id==='car-girlypop-16'?'분홍 피스터 그라울러':words
 const separate=images.every(p=>p.external)
 const content='<span>'+e(label)+'</span><small>'+I(separate?'ArrowUpRight':'Image',16)+(separate?'사진 열기':g.ride?'차종 참고 사진':'사진 보기')+'</small>'
 return (separate?'<a target="_blank" rel="noopener noreferrer" class="show-reward" href="'+e(images[0].url)+'" aria-label="'+e(label)+' 사진 새 창에서 열기">'+content+'</a>':btn('reward',content,'show-reward',label+' 사진 보기','aria-haspopup="dialog"'))+(g.id==='car-girlypop-16'?'<span class="bonus">차고 이용권도 함께 얻습니다.</span>':'')
}
const smallPhoto=(url,isList=false)=>D.sizes?.[url]?.[isList?0:1]||photo(url)
const fieldPending='<div class="picture field-pending" role="img" aria-label="현장 사진 준비중">준비중</div>'
const hasExhibitPicker=g=>g===companyMission||g===showroomSite
const exhibitValue=(g,i)=>exhibitByPhoto.get(g.pics[i][1])?.guide||''
function gallery(g){
 if(!g.pics?.length)return isStory(g)?window.CastBook.scene(g):''
 if(!hasExhibitPicker(g))return galleryMedia(g)
 const options=displayCars.map(c=>[c.guide,c.model])
 if(g===showroomSite)options.unshift(['','전시장 위치'])
 const picker=sel('exhibit-car',options,exhibitValue(g,pagePhoto),'전시차 선택')
 return '<label class="exhibit-picker">'+I('Car',17)+'4챕터 전시차'+picker+I('ChevronDown',16)+'</label>'+
  '<div id="exhibit-media">'+galleryMedia(g)+'</div>'
}
function selectGalleryPhoto(i){
 if(!current?.pics?.[i])return
 pagePhoto=i
 // Keep the native selector mounted while iOS dismisses its menu.
 if(hasExhibitPicker(current)){
  const picker=$('exhibit-car'),value=exhibitValue(current,i)
  if(picker.value!==value)picker.value=value
  $('exhibit-media').innerHTML=galleryMedia(current)
 }else $('gallery').innerHTML=galleryMedia(current)
}
function galleryMedia(g){
 const [name,u,description]=g.pics[pagePhoto]
 const car=exhibitByPhoto.get(u)
 const label=car?car.model+' · '+name:name
 const grouped=hasExhibitPicker(g)
 const photo=name==='현장'&&!u?fieldPending:'<button class="picture'+(productImage(u)?' item-cutout':'')+'" data-act="light" aria-label="'+e(label)+' 사진 확대"><img alt="'+e(label)+'" referrerpolicy="no-referrer" src="'+e(smallPhoto(u))+'" onload="this.style.maxWidth=this.naturalWidth+\'px\'" onerror="recoverPhoto(this)"><span class="big">'+I('Expand',17)+'</span><span class="cap">'+e(label)+'</span></button>'
 const previews=!grouped&&g.pics.filter(p=>p[1]).length>1
 const buttons=g.pics.flatMap(([title,url],i)=>grouped&&exhibitByPhoto.get(url)!==car?[]:
  [btn('pic:'+i,(previews&&url?'<img loading="lazy" referrerpolicy="no-referrer" alt="" src="'+e(smallPhoto(url,true))+'" onerror="this.hidden=true">':'')+e(title),i===pagePhoto?'on':'','','aria-pressed="'+(i===pagePhoto)+'"')])
 const tabs=buttons.length>1?'<div class="strip'+(previews?' gp-strip':'')+'">'+buttons.join('')+'</div>':''
 if(description)return '<div class="field-capture">'+photo+'</div>'+tabs+'<p class="capture-note">'+e(description)+'</p>'
 if(!car)return photo+tabs
 const caption=grouped?'':'<p class="subtle">4챕터 ‘법인 차량’ 임무에서 전시된 '+e(car.model)+' 사진이에요.</p>'
 return '<div class="company-capture">'+photo+'</div>'+tabs+caption
}
function recoverPhoto(image){
 if(!image.isConnected)return
 const [label,url]=current?.pics?.[pagePhoto]||[]
 if(url&&!image.dataset.retried&&D.sizes?.[url]){
  image.dataset.retried='1'
  image.src=url
  return
 }
 if(label==='현장'){
  image.closest('.picture').outerHTML=fieldPending
  return
 }
 image.hidden=true
 image.insertAdjacentText('afterend','사진을 불러오지 못했습니다.')
}
let shots=[],shotNo=0,mode='',touch=null,zoomed=false
function showLight(url,reward=false,companyPhoto=null){
 const g=companyPhoto===null?current:displayCars.find(car=>car.guide===overlay?.carId)
 if(!g)return
 mode=companyPhoto!==null?'company':reward?'reward':url?'map':'gallery'
 shots=reward?rewardPhotos(g).filter(p=>!p.external):url?[{label:'위치 사진',url}]:g.pics.map(([label,url])=>({label,url}))
 if(!shots.length)return
 shotNo=mode==='gallery'?pagePhoto:companyPhoto??0
 openLight(reward)
}
function openLight(reward=false){
 const l=$('light')
 l.setAttribute('aria-label',reward?'보상 사진':'사진 확대')
 l.innerHTML='<div class="lightbar"><strong id="shot-title"></strong><span id="shot-no"></span>'+btn('closeLight',I('X',21),'icon','사진 닫기')+'</div><div id="photo-stage"></div><div class="photo-foot"><span id="pixels" aria-live="polite"></span><button type="button" id="actual" data-act="actual" hidden></button></div>'+(shots.length>1?'<div class="shot-controls">'+btn('prev',I('ChevronLeft',20)+'이전','','이전 사진')+'<div id="shot-dots"></div>'+btn('next','다음'+I('ChevronRight',20),'','다음 사진')+'</div>':'')
 if(!l.open)l.showModal()
 paintLight()
}
// The final player screenshot shows the vehicle ratings in the bottom right.
const fieldStatPhotos=new Set(D.guides.filter(g=>g.fieldBuild).map(g=>g.pics[g.fieldBuild.photos.at(-1)][1]))
function setZoom(on,point){
 const stage=$('photo-stage'),img=stage?.querySelector('img')
 if(!img?.naturalWidth)return
 const box=img.getBoundingClientRect()
 // 원본 크기 버튼은 우측 하단 성능표로, 사진을 직접 누르면 누른 지점으로 확대한다.
 const url=shots[shotNo].url
 const stats=fieldStatPhotos.has(url)||exhibitByPhoto.get(url)?.pics[1][1]===url
 const x=point&&box.width?(point.clientX-box.x)/box.width:(stats?0.875:0.5)
 const y=point&&box.height?(point.clientY-box.y)/box.height:(stats?0.78:0.5)
 zoomed=on
 stage.classList.toggle('zoom',on)
 $('actual').setAttribute('aria-pressed',String(on))
 $('actual').innerHTML=on?I('Scan',16)+'화면에 맞추기':I('Maximize',16)+(stats?'성능표 확대':'원본 크기')
 // 가로 폭의 약 22%를 차지하는 성능표가 작은 화면에서도 한 번에 보이게 한다.
 img.style.width=on&&stats&&!point?Math.min(img.naturalWidth,stage.clientWidth*4,stage.clientHeight*4)+'px':''
 if(on){
  stage.scrollLeft=img.clientWidth*x-stage.clientWidth/2
  stage.scrollTop=img.clientHeight*y-stage.clientHeight/2
 }else{stage.scrollLeft=0;stage.scrollTop=0}
}
function paintLight(){
 const {label,url,imcdb}=shots[shotNo]
 const car=exhibitByPhoto.get(url)
 $('shot-title').textContent=car?car.model+' · '+label:label
 $('shot-no').textContent=shots.length>1?(shotNo+1)+' / '+shots.length:''
 const stage=$('photo-stage')
 stage.classList.toggle('item-cutout',!!productImage(url))
 const full=$('actual')
 full.hidden=true
 $('pixels').textContent=''
 zoomed=false
 stage.classList.remove('zoom','canzoom')
 if($('shot-dots'))$('shot-dots').innerHTML=shots.map((_,i)=>'<i class="'+(i===shotNo?'lit':'')+'"></i>').join('')
 if(mode==='screen'&&overlay){
  overlay.n=shotNo
  selectScreenPhoto(overlay.id,shotNo)
 }
 if(mode==='gallery'&&shotNo!==pagePhoto){selectGalleryPhoto(shotNo);checkpoint()}
 const field=mode==='gallery'&&label==='현장'
 if(field&&!url){stage.innerHTML=fieldPending;return}
 stage.innerHTML='<span role="status">사진 불러오는 중…</span>'
 const img=new Image()
 img.alt=label
 img.referrerPolicy='no-referrer'
 img.onload=()=>{
  if(!stage.isConnected||!$('light').open||!stage.contains(img))return
  stage.firstElementChild.remove()
  img.hidden=false
  const w=img.naturalWidth,h=img.naturalHeight
  $('pixels').textContent=w+' × '+h
  if(imcdb)$('pixels').insertAdjacentHTML('beforeend',' · <a href="https://www.imcdb.org/v'+e(imcdb)+'.html" target="_blank" rel="noreferrer">IMCDb</a>')
  if(w>img.clientWidth+1||h>img.clientHeight+1){
   full.hidden=false
   stage.classList.add('canzoom')
   setZoom(false)
   img.onclick=ev=>setZoom(!zoomed,ev)
  }
 }
 img.onerror=()=>{
  if(!stage.isConnected||!$('light').open||!stage.contains(img))return
  if(!img.dataset.retried&&D.sizes?.[url]){
   img.dataset.retried='1';img.src=smallPhoto(url);return
  }
  stage.innerHTML=field?fieldPending:'<p>사진을 불러오지 못했습니다.<br>'+link('사진 새 창에서 열기',url)+'</p>'
 }
 img.hidden=true
 stage.append(img)
 img.src=photo(url)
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
const showroomTabs=[
 ['performance','주행 성능',[['speed','속도'],['accel','가속도'],['strength','내구성']]],
 ['handling','핸들링',[['road','아스팔트'],['offroad','오프로드']]],
 ['rating','레이팅',[['offroadRating','오프로드'],['roadRating','아스팔트']]]
]
function showroomRows(tab){
 const [key,label,columns]=tab
 const cars=companyMission.showroom
 const best=columns.map(([field])=>Math.max(...cars.map(car=>car.stats[field])))
 const headings=columns.map(([,title])=>`<span>${title}</span>`).join('')
 const rows=cars.map(car=>{
  const title=`<span><small>${e(specOf(index.get(car.guide)).make)}</small>${e(car.model)}</span>`
  const numbers=columns.map(([field,heading],i)=>{
   const n=car.stats[field],val=key==='rating'?f(n):n.toFixed(1)
   return `<span class="${n===best[i]?'best':''}" aria-label="${heading} ${val}">${val}</span>`
  }).join('')
  return btn('company:'+car.guide,title+numbers+I('ChevronRight',14),'showroom-row','','aria-haspopup="dialog"')
 }).join('')
 return `<div class="showroom-table ${key}" role="group" aria-label="전시차 ${label} 비교">
  <div class="showroom-row showroom-head"><span>차량</span>${headings}</div>${rows}</div>`
}
function changeShowroomTab(key){
 const tab=showroomTabs.find(t=>t[0]===key)
 if(!tab||current!==companyMission)return
 S.showroomTab=key
 for(const b of $$('#company-showroom .spec-tabs button'))b.setAttribute('aria-pressed',String(b.dataset.act==='showroomTab:'+key))
 $('showroom-rows').innerHTML=showroomRows(tab)
 checkpoint()
}
function showroomList(g){
 if(!g.showroom)return ''
 const active=showroomTabs.find(t=>t[0]===S.showroomTab)||showroomTabs[0]
 const tabs=showroomTabs.map(([key,label])=>btn('showroomTab:'+key,label,'','',`aria-pressed="${key===active[0]}"`)).join('')
 return `<section id="company-showroom">
  <h3>전시차 5대 비교</h3>
  <p>차량을 누르면 일반형과 전시차의 차이를 볼 수 있어요.</p>
  <div class="spec-tabs" role="group" aria-label="비교 항목">${tabs}</div>
  <div id="showroom-rows" aria-live="polite">${showroomRows(active)}</div>
  <div class="cx-choice">’88 코메트를 고르면 RWB로 꾸밀 수 있나요? <strong>정비소의 와이드바디 키트는 확인되지 않았어요.</strong> ${btn('read:customs','개조 범위와 사진 보기 '+I('ChevronRight',14))}</div>
  <div class="showroom-foot"><span>항목별 최고점</span>${btn('guideItem:map-car-dealership-001',I('MapPin',15)+'전시장 위치','chip')}</div>
 </section>`
}
function storyText(g){
 let c=g.chapter
 return (g.mission?'<div class="reward"><strong>'+I('Flag',16)+'미션 포인트</strong>'+e(g.mission)+'</div>':'')+showroomList(g)+followUps(g)+window.CastBook.inStory(g,(id,html)=>btn('read:'+id,html))+(g.pics?.length&&g!==companyMission?window.CastBook.scene(g):'')+'<div class="detail-place">'+I('UserRound',16)+e([g.giver&&'의뢰인 '+g.giver,g.who&&'진행 '+g.who].filter(Boolean).join(' · ')||c+'챕터')+'</div><div class="chapter"><h3>'+c+'챕터 · '+chapters[c]+'</h3><p>'+overview[c-1]+'</p></div><h3>이 챕터에서 놓치기 쉬운 것</h3><p>'+milestones[c-1]+'</p>'+(g.kind==='놓칠 수 있음'?'<div class="callout"><strong>시한 주의</strong>　모래시계가 보이면 다른 메인 의뢰보다 먼저 진행하세요.</div>':'')+btn('chapterlinks:'+c,'시작 챕터가 같은 공략 '+I('ArrowRight',15),'chip on')+(c===5?endings():'')
}
function detail(){
 let g=current,st=isStory(g),a=g.atlas,done=state.done.has(g.id),saved=state.book.has(g.id)
 let title=name(g)
 let locstr=st?g.place:a?g.region:g.areaOnly?'탐색 구역 · '+g.place:(g.place.startsWith(g.region)?'':g.region+' · ')+g.place
 let group=g.atlas?[...(byMid[D.field.retiredPins[g.mid]||g.mid]||[])]:g.mapId?(byMid[g.mapId]||[]).filter(a=>a!==g):[]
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
 if(g.id==='g-moses'||trackerOf(g)?.grades.includes('고급'))group.push(index.get('g-advanced-tracker'))
 if(g.id==='g-rum')group.push(index.get('story-steal-the-scooter'))
 if(g.id==='car-ultra-luxe-1')for(let j=1;j<=5;j++)group.push(index.get('car-mural-'+j))
 if(g.id.startsWith('car-mural-'))group.push(index.get('car-ultra-luxe-1'))
 if(g.related)group.push(...g.related.map(id=>index.get(id)))
 const nearby=new Set([...gatesFor(g).map(([,x])=>x),...(reverseLinks.get(g.id)||[]).map(([,x])=>x)])
 group=[...new Set(group)].filter(item=>item&&!nearby.has(item))
 const sighting=g.ride==='sighting'
 const searchArea=g.areas?.length&&g.mapId?'<div class="callout ride-areas"><strong>'+I('MapPin',15)+'추가 탐색 지역 · '+e(g.areaType)+'</strong>'+g.areas.map(e).join(' · ')+'<br>같은 차종을 찾을 수 있는 구역이에요. 정확한 위치와 도색은 달라질 수 있어요.</div>':''
 const npcInfo=g.npc?'<section class="npc-save"><h3>'+I('Bookmark',17)+'착용과 옷장 저장</h3><ol class="steps">'+pickupSteps(g).map(s=>'<li>'+e(s)+'</li>').join('')+'</ol></section>':''
 const related=group.length?'<h3>관련 공략</h3><div class="lineup">'+group.map(g=>btn('quest:'+g.id,e(name(g))+I('ChevronRight',14),'chip')).join('')+'</div>':''
 $('detail').innerHTML='<div class="dtop">'+btn('back',I('ArrowLeft')+'뒤로 가기')+'<span class="grow"></span>'+shareButton(g.id)+btn('complete:'+g.id,I('CircleCheck')+(done?'완료됨':'완료 표시'),done?'checked':'')+mark(g)+'</div><div class="dmain" style="--c:'+color(g)+'"><div class="kicker">'+I(icon(g),16)+e(a?g.title:guideCat(g))+(g.chapter?'<span>· '+g.chapter+'챕터</span>':'')+(st?'<span>· '+e(g.kind)+'</span>':!a?'<span>· '+e(g.cat==='헤어·잡지'&&g.who!=='공통'?'적용 '+g.who+(g.id==='style-l15'?'':' · 스캔 공통'):g.who)+'</span>':'')+(isLimited(g)?'<span class="alert">시한 주의</span>':'')+'</div><div class="item-title"><h2>'+e(title)+'</h2>'+gauge(g,true)+'</div><div class="en">'+e(a?(g.localName?g.en:g.type):g.en)+'</div><div id="gallery">'+gallery(g)+'</div>'+Preview.vehicle(g)+Preview.related(g)+mediaLinks(g)+drivingLinks(g)+(locstr?'<div class="detail-place">'+I('MapPin',17)+'<div>'+e(locstr)+'</div></div>':'')+
 (routePoints.length>1?'<div class="lineup" id="route">'+routePoints.map((p,i)=>btn('seek:'+i,(i+1)+'. '+e(p.rname),'chip '+(routeIndex===i?'on':''))).join('')+'</div>':'')+
 (st?btn('trouble:'+g.id,'이 미션이 안 뜰 때 '+I('ArrowRight',15),'pb-context'):(g.cat==='아이템'||g.cat==='컨테이너')&&g.tags.includes('무기')?btn('read:weapons','무기 도감과 개조 '+I('ArrowRight',15),'pb-context'):'')+
 (g.id==='story-quit-your-job-sell-your-house'?btn('read:tactical','조종사 헤드셋을 챙기려면 '+I('ArrowRight',15),'pb-context'):'')+
 Bulletins.missionLink(g)+Board.guideButton(g)+window.GuidePhotos.trackerCheck(g)+timingBlock(g)+(st?storyText(g):a?'<div class="callout">'+Unlocks.edition(g)+(g.note?e(g.note):g.activity?Activities.note(g):g.key==='easteregg'?Collections.pinNote(g):Unlocks.locationNote(g))+'</div>':('<div class="reward '+(g.unknown?'caution':'')+'"><strong>'+I(g.unknown?'TriangleAlert':sighting?'Info':'Trophy',17)+(g.unknown?'위치 제보':sighting?'차량 식별':g.ride==='street'?'찾을 차량':'얻는 것'+(g.wear?' · '+e(g.wear):''))+'</strong>'+rewardBlock(g)+'</div>'+window.GuidePhotos.markings(g,state.done,!!$('detail').querySelector('.gp-tags[open]'))+'<h3>'+(g.unknown?'위치 확인 방법':sighting?'구별하는 법':g.npc?'어디서 누구를 찾을까':'진행 순서')+'</h3><ol class="steps">'+g.steps.map((s,i)=>'<li>'+e(s)+window.GuidePhotos.step(g,i)+'</li>').join('')+'</ol>'+window.GuidePhotos.fieldRecord(g)+searchArea+npcInfo+(g.note?'<div class="callout">'+e(g.note)+'</div>':'')))+
 window.Customs.panel(g.id)+tuneLinks(g)+(window.ScreenCars.planHTML?.(g.id)||'')+
 (g.id==='car-fine-art-1'?'<div class="lineup">'+btn('atlas:streetart','아홀 거리 예술 112곳 지도 열기 '+I('ArrowRight',15),'chip on')+'</div>':'')+
 (['outfit-eris-narcos','outfit-eris-cap'].includes(g.id)?'<div class="lineup">'+btn('atlas:hoop','농구 골대 지도 열기 '+I('ArrowRight',15),'chip on')+'</div>':'')+
 (g.id==='box-kenton'?'<div class="lineup">'+btn('treasures','보물 41점 찾기 '+I('ArrowRight',15),'chip on')+'</div>':g.id==='g-cut'?'<div class="lineup">'+btn('catlink:컨테이너','컨테이너 찾기 '+I('ArrowRight',15),'chip on')+'</div>':'')+related+Unlocks.related(g)+window.GuidePhotos.references(g)+guideVideo(g)+Pulse.panel(g.id)+
 '<button class="primary '+(done?'checked':'')+'" data-act="complete:'+g.id+'">'+I(done?'CheckCheck':'CircleCheck')+(done?'완료됨 · 취소하기':'완료로 표시')+'</button></div>'
 if(S.screenGame?.[g.id])ScreenCars.selectPhoto($('detail'),g.id,1)
 window.GuidePhotos.mount($('detail'),(photos,n)=>travel(()=>displayPopup({raw:'worldLight',photos,n})))
 Pulse.mount($('detail'))
}
function showStory(){
 dialog('<h2>제이슨과 루시아의 이야기</h2><p>바이스 시티가 있는 리오나이다 주. 출소한 루시아 카미노와 제이슨 듀발은 둘만의 생활을 꾸리려 하지만, 작은 일 하나가 어긋나면서 주 전역의 범죄에 얽힌다.</p><div class="callout">게임 내 분홍색 바탕의 표식은 주요 임무다. 모래시계가 뜨는 선택 의뢰는 미루지 않는 편이 좋다.</div>'+chapters.slice(1).map((s,i)=>'<details '+(String(i+1)===S.chapter?'open':'')+'><summary>'+(i+1)+'챕터 · '+s+'</summary>'+window.CastBook.summary(i+1)+'<p>'+overview[i]+'</p><p>'+milestones[i]+'</p>'+btn('chapterlinks:'+(i+1),'이 챕터의 해금 공략 '+I('ArrowRight',14),'chip on')+'</details>').join('')+endings())
}
function info(){
 dialog('<h2>이용 안내</h2><p>GTA6 KOREA는 대한민국 GTA6 비공식 팬 커뮤니티입니다. Rockstar Games와 제휴 관계가 없습니다. <a href="./privacy.html">개인정보처리방침</a></p><div class="popup-nav">'+btn('progress',I('Gamepad2')+'내 진행')+btn('storyGuide',I('BookOpen')+'스토리 안내')+btn('catalog',I('Backpack')+'게임 장비 도감')+btn('backup',I('Download')+'저장·백업')+'</div>'+
 '<h3>특별한 보상 찾기</h3><p>해금노트에서 ‘해금 위주’를 켜면 특정 행동이 필요한 공략을 먼저 볼 수 있습니다. 필터에서 ‘보상 사진’을 고르고 ‘얻는 것’ 아래 이름을 누르면 사진이 열립니다. 여러 장이면 좌우로 넘겨 보세요. 사진 아래 숫자는 실제 가로와 세로 픽셀 수입니다. ‘원본 크기’를 누른 뒤 사진 안에서 이동할 수 있습니다.</p>'+
 (D.public?'<h3>지도 보기</h3><p>상세 지도는 Open GTA 6 Map에서 불러오는 비공식 지도예요. 연결이 어려우면 기존 약도로 전환합니다. 표시 숨기기를 누르면 핀과 지명이 사라져요. 표시 복원을 누르거나 공략을 열면 다시 보입니다.</p>':'')+
 '<h3>한국 커뮤니티</h3><p>공략과 게시판은 로그인 없이 볼 수 있어요. 제보, 게시글, 댓글, 답글은 커뮤니티에서 로그인한 뒤 작성하세요. 새 글은 작성한 계정으로, 로그인 기능 도입 전의 글은 작성한 브라우저에서 삭제할 수 있어요. 아이디는 비공개이며 닉네임과 등급, 대표 배지, 작성한 글은 공개됩니다. 마이페이지에서 계정과 활동 기록을 관리하세요. 공개 글에 개인 연락처를 적지 마세요.</p>'+
 '<h3>매장 미리보기</h3><p>홈에서 매장 미리보기를 눌러 인물과 매장을 골라 보세요. 헤어는 사진을 한 장씩 넘겨 보고, 의상은 색상이나 무늬를 선택해 보세요. 일부 상품은 ‘착용 모습 보기’에서 정면도 확인할 수 있어요. 매장 목록은 해금 공략이나 완료 기록에 포함되지 않아요. 상품명은 검색을 위한 번역이며 지점과 진행 상황에 따라 판매 여부와 가격이 달라질 수 있어요.</p>'+
 '<h3>이동수단 찾기</h3><p>차종을 고른 뒤 숨은 차량, 조건·보상, 거리·주차 중에서 원하는 방식을 선택하세요. 같은 차종도 경로가 다르면 공략이 여러 건일 수 있어요. ‘탐색 구역’은 주변을 살펴보기 위한 출발점이에요. ‘목격 정보’는 직접 얻는 방법이 확인되지 않은 차종이에요.</p>'+
 '<h3>차량 가격과 성능</h3><p>등록비는 내 차로 만들 때 드는 금액이며, 판매가는 미등록 상태의 참고 금액이에요. 차종 참고 사진은 현장에서 발견하는 도색이나 개조 상태와 다를 수 있어요. 차량 정보에는 기본 성능이 먼저 나와요. 부품이나 세팅을 선택하면 달라지는 수치를 비교할 수 있어요.</p>'+
 '<h3>지도와 진행 기록</h3><p>지도 숫자는 한 구역에 모여 있는 지점 수입니다. 위치와 등장 조건은 게임 버전과 진행 상황에 따라 달라질 수 있습니다. 로그인하고 저장한 책갈피와 완료 기록은 같은 계정으로 다른 기기에서도 볼 수 있어요. 로그인 전에 저장한 기록은 보관함에서 ‘기기 기록 합치기’를 눌러야 계정에 추가돼요. 최근 미션은 현재 브라우저에만 저장됩니다. Safari와 홈 화면 앱에 남은 기록은 각 화면에서 따로 합쳐 주세요. 외부 사진을 볼 때 사진 제공 서버로 접속합니다.</p>'+
 '<details><summary>이용 허락 및 저작권</summary><p>지도 데이터 © 2026 '+link('Open GTA 6 Map · fbritoferreira 및 기여자','https://github.com/fbritoferreira/gta6')+' · '+link('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/')+'. 지명 번역, 분류 편집, 좌표 단순화 및 약도 재구성. 구역 경계는 근사치입니다.</p><p>Grand Theft Auto VI와 게임 이미지는 Rockstar Games 및 Take-Two Interactive 등 각 권리자에게 권리가 있습니다. 지도 데이터의 이용 허락은 게임 이미지에 적용되지 않습니다.</p><p>Leaflet · Lucide'+(D.public?' · '+link('글자 인식 라이선스','./ocr/NOTICE.txt'):'')+'</p></details>')
}
function catalog(){
 dialog('<h2>게임 장비 도감</h2><p>찾고 싶은 분류를 골라 보세요. DSLR 카메라는 무기 휠의 장비 칸에서 확인할 수 있어요.</p><div class="popup-nav">'+['권총','라이플','단검','샷건','도구'].map(q=>btn('gear:'+q,q+' 공략')).join('')+btn('guideItem:dslr-camera','DSLR 카메라 얻기')+btn('atlas:weapon','무기 지도')+btn('atlas:equipment','카메라 지도')+'</div>')
}
function backup(){
 shelf.sync()
 const owner=shelf.memberId
 const explain=owner?'현재 계정에서 보이는 기록만 내보냅니다. 파일을 불러오면 이 계정의 기록에 합쳐져요. 동기화가 끝난 뒤 백업해 주세요.':'Safari와 홈 화면 앱은 비회원 기록을 따로 저장할 수 있어요. 기록이 보이는 쪽에서 ‘백업 파일 저장’을 누른 뒤 다른 쪽에서 ‘불러오기’를 누르세요. 기존 기록에 합쳐집니다.'
 dialog('<h2>보관함 백업</h2><p>'+(owner?'계정':'이 기기')+' · 책갈피 '+state.book.size+'건과 완료 '+state.done.size+'건이 있습니다.</p><p>'+explain+'</p><p>공유 메뉴가 열리면 ‘파일에 저장’을 선택하세요. 앱이나 사이트 데이터를 삭제하기 전에 백업해 두세요.</p><div class="lineup">'+btn('export',I('Download',16)+'백업 파일 저장','primary')+btn('import',I('Upload',16)+'불러오기','chip')+'</div><input type="file" accept="application/json,.json" id="importfile" hidden>')
 $('importfile').onchange=async ev=>{
  try{
   let file=ev.target.files[0];if(!file)return;if(file.size>2000000)throw Error()
   let d=JSON.parse(await file.text());if(d.version!==1||!Array.isArray(d.book)||!Array.isArray(d.done))throw Error()
   if(shelf.memberId!==owner||ev.target!==$('importfile'))return
   const known=k=>d[k].filter(id=>typeof id==='string'&&index.has(id))
   const book=known('book'),done=known('done')
   if(!book.length&&!done.length)throw Error()
   for(const id of book)state.book.add(id)
   for(const id of done)state.done.add(id)
   const ok=save();navigate('saved',{box:book.length?'book':'done'});toast(ok?'책갈피 '+book.length+'건과 완료 '+done.length+'건을 합쳤습니다.':shelf.warning)
  }catch{const message=document.createElement('p');message.setAttribute('role','alert');message.textContent='가져올 기록이 없어요. 해금노트 백업 파일을 확인하세요.';$('modal').querySelector('[role=alert]')?.remove();$('modal').append(message);ev.target.value=''}}
}
function toggle(k,id){
 let a=state[k],was=a.has(id);if(was)a.delete(id);else a.add(id);const ok=save();navbar()
 if(current){let off=$('detail').scrollTop;detail();$('detail').scrollTop=off;draw()}else refresh(false)
 if(!ok){toast(shelf.warning);return}
 toast(k==='book'?(was?'저장을 해제했습니다.':'보관함에 저장했습니다.'):(was?'완료를 취소했습니다.':'완료로 표시했습니다.'))
}
document.addEventListener('change',ev=>{
 const {id,value}=ev.target
 if(id==='exhibit-car'){
  if(!current||!hasExhibitPicker(current))return
  const i=current.pics.findIndex((_,n)=>exhibitValue(current,n)===value)
  if(i>=0){selectGalleryPhoto(i);checkpoint()}
  return
 }
 if(id==='activityTarget')return Activities.change(value)
 if(id==='lure')return travel(()=>{S.lure=value;S.limit=40;refresh()})
 if(id==='collection-topic')return Collections.change('topic',value)
 if(id==='catalogGroup'){travel(()=>{S.group=value;S.limit=40;refresh()});return}
 if(id==='who'&&hairView()){chooseHairPerson(value,true);return}
 if(id==='jump'){
  if(value==='world')showWorld()
  else if(value!==''){const a=mapPositions[+value];map.setView([-a.y,a.x],3.5,{animate:false})}
  ev.target.value='';return
 }
 if(['who','status','kind','district','sort','chapter'].includes(id)){S[id]=value;S.limit=40;refresh(true,true);checkpoint()}
})
function runAction(raw){
 const [cmd,value]=raw.split(':')
 switch(cmd){
 case 'firstSteps':return Front.firstSteps()
 // A restored menu already occupies one entry. A newly opened menu is pushed after rendering.
 case 'frontIndex':return Front.listing(depth>(restoring?1:0))
 case 'frontSearch':return Front.search(value==='list'?S.q:'')
 case 'credits':dialog('<h2>지도 출처</h2><p>비공식 커뮤니티 지도입니다. 게임 화면과 일부 차이가 있을 수 있어요.</p><h3>'+link('Open GTA 6 Map','https://github.com/fbritoferreira/gta6')+'</h3><p>지도 데이터 © 2026 fbritoferreira 및 기여자</p><p>지명과 분류를 한국어로 편집하고 좌표를 단순화해 약도를 재구성했습니다. 일부 구역 경계는 근사치입니다.</p><p>'+link('이용 조건 · CC BY 4.0','https://creativecommons.org/licenses/by/4.0/deed.ko')+'</p>');break
 case 'specs':showSpecs(index.get(value));break
 case 'company':showSpecs(index.get(value),'',undefined,'company');break
 case 'showroomTab':changeShowroomTab(value);break
 case 'rankSpec':Collections.specs(value);break
 case 'family':case 'rankMode':case 'metric':case 'eggs':Collections.change(cmd,value);break
 case 'clearSection':S.q='';S.topic='';S.area=false;S.limit=40;$('query').value='';refresh();checkpoint();break
 case 'quest':showItem(value);break
 case 'progress':showProgress();break
 case 'reward':showLight(null,true);break
 case 'nav':showPage(value,{home:value==='guide'});break
 case 'back':case 'close':case 'closeLight':back();break
 case 'info':info();break
 case 'storyGuide':showStory();break
 case 'catalog':catalog();break
 case 'backup':backup();break
 case 'import':$('importfile').click();break
 case 'export':{
  exportRecords();break}
 case 'done':navigate('saved',{box:'done'});break

 case 'open':showItem(value);break
 case 'clear':S.q='';$('query').value='';$('query').focus();refresh();checkpoint();break
 case 'reset':S={...blank(),cat:S.cat,box:S.box,activity:S.activity};$('query').value='';refresh();checkpoint();break
 case 'hair':chooseHairPerson(value);break
 case 'hairOnly':{
  const enable=!S.tags.includes('헤어')
  S.tags=S.tags.filter(t=>!hairTypes.includes(t))
  if(enable)S.tags.push('헤어')
  S.limit=40;refresh();$('list').querySelector('.hair-only')?.focus({preventScroll:true});break
 }
 case 'filters':S.filter=!S.filter;filters();break
 case 'cat':S.home=false;S.group='';S.ride='';S.cat=S.cat===value?'전체':value;S.tags=S.tags.filter(t=>['조건 공략','보상 사진','사진 있음','위치 있음','시한 주의'].includes(t));S.limit=40;refresh();break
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
 case 'pic':selectGalleryPhoto(+value);break
 case 'light':showLight();break
 case 'companyPhoto':showLight(null,false,+value);break
 case 'zoompic':showLight(currentImageURL);break
 case 'actual':setZoom(!zoomed);break

 case 'prev':case 'next':if(shots.length>1){shotNo=(shotNo+(cmd==='prev'?-1:1)+shots.length)%shots.length;paintLight();if(mode==='world'&&overlay){overlay.n=shotNo;checkpoint()}}break
 case 'day':state.day=!state.day;if(!save())toast(shelf.warning);baseLayer();tools();break
 case 'frame':$('mapcard').hidden=true;if(!current&&S.area){S.area=false;refresh()}if(current&&!routePoints.length||!current&&!rows.length)showWorld();else frame(current?routePoints:rows,5);break
 case 'seek':seek(+value);break
 case 'closemap':$('mapcard').hidden=true;break
 case 'area':S.area=!S.area;refresh();if(isMobile())toast('현재 목록 '+f(rows.length)+'건');break
 case 'plus':map.zoomIn();break
 case 'minus':map.zoomOut();break
 }
}
document.addEventListener('click',ev=>{
 const link=ev.target.closest('a[data-go]')
 if(link){
  if(!ev.defaultPrevented&&!ev.metaKey&&!ev.ctrlKey&&!ev.shiftKey&&!ev.altKey){ev.preventDefault();openRoute(link.dataset.go)}
  return
 }
 let el=ev.target.closest('[data-act]')
 if(el)action(el.dataset.act)
 else{
  const row=ev.target.closest('#list .record[data-id]')
  if(row)openItem(row.dataset.id)
 }
 if(['modal','light','showroom'].includes(ev.target.id)){
  let r=ev.target.getBoundingClientRect()
  if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)back()
 }
})
document.addEventListener('keydown',ev=>{
 if($('light').open){if(zoomed&&ev.key==='Escape'){ev.preventDefault();setZoom(false);return}if(!zoomed&&$('light').querySelector('[data-act="next"]')&&['ArrowRight','ArrowLeft'].includes(ev.key))action(ev.key==='ArrowRight'?'next':'prev');return}
 if(document.querySelector('dialog[open]')||ev.isComposing)return
 const shortcut=ev.key==='/'&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey&&!ev.target.matches('textarea,input,select')&&!ev.target.isContentEditable
 if(isHome()&&shortcut){ev.preventDefault();action('frontSearch');return}
 if(hubRoot()){
  if(ev.key==='Escape'&&!ev.target.matches('textarea,input'))back()
  if(shortcut){
   ev.preventDefault()
   const field=Array.from(hubRoot().querySelectorAll('input[type="search"]:enabled')).find(el=>el.getClientRects().length)
   if(field)field.focus()
   else action('frontSearch')
  }
  return
 }
 if(ev.key==='Escape'){if(inMap()||current)back();else if(S.q)action('clear');else if(S.filter){S.filter=false;filters()}}
 if(shortcut){ev.preventDefault();if(current||inMap())navigate(page,{...S,home:false});$('query').focus()}
})
$('list').addEventListener('mouseover',ev=>{
 let id=ev.target.closest('.record')?.dataset.id
 for(let o of activePins)o.marker.getElement()?.querySelector('.pin')?.classList.toggle('hi',!!id&&o.g.some(t=>t.id===id))
})
$('list').addEventListener('mouseleave',()=>$$('.pin.hi').forEach(b=>b.classList.remove('hi')))

// Home and list share search and the map. Keep the desktop split view.
const categoryPages={...Collections.labels,all:'전체',stats:'능력치',vehicles:'이동수단',items:'아이템',hair:'헤어·잡지',outfits:'의상',containers:'컨테이너',collectibles:'수집·기타'}
const categoryCounts=cats.map(cat=>guide.filter(g=>cat==='전체'||g.cat===cat||cat==='의상'&&g.wear||cat==='이동수단'&&g.ride).length)
const isHome=()=>page==='guide'&&S.home&&!current&&!S.q
function homeCategories(){
 return cats.map((n,i)=>btn('cat:'+n,
  '<span class="cat-icon">'+I(sty[n][0],23)+'</span><span class="category-name">'+(i?short[i]:'전체 공략')+'<small>'+f(categoryCounts[i])+'건</small></span>'+I('ChevronRight',15),
  'category-card',n,'style="--c:'+sty[n][1]+'"')).join('')
}
const Front=createFront()
function updateLayout(){
 document.body.classList.toggle('hub',!!hubRoot())
 document.querySelector('main').inert=!!hubRoot()
 const home=isHome(),compact=isMobile()&&!home&&(!hubRoot()||!!(S.thread||S.posting||S.linked||S.profile))
 document.body.classList.toggle('landing',home)
 Front.view(home)
 if(!home&&!hubRoot()&&!layer)baseLayer()
 document.body.classList.toggle('compact',compact)
 document.body.classList.toggle('reading',!!current)
 document.body.dataset.page=page
 document.body.dataset.activity=Activities.active()?S.activity:''
 $('categoryTitle').innerHTML=home?'<h2>카테고리</h2>'+btn('preview:hair',I('ShoppingBag',16)+'매장 미리보기'+I('ChevronRight',14),'look-home'):''
 $('quickShelf').innerHTML=home?'<h2>내 기록</h2><div>'+
  btn('nav:saved',I('Bookmark',18)+'보관함 <b>'+f(state.book.size)+'</b>')+
  btn('done',I('CircleCheck',18)+'완료 <b>'+f(state.done.size)+'</b>')+'</div><a class="privacy-link" href="./privacy.html">개인정보처리방침</a>':''
 $('mobile').hidden=home||!!hubRoot()
 $('mobile').setAttribute('aria-label',inMap()?(current?'공략 보기':'목록 보기'):'지도 보기')
 if(isMobile())$('mobile').innerHTML=I(inMap()?'List':'Map',17)+(inMap()?(current?'공략 보기':'목록 보기'):'지도')
 $('browse').inert=inMap()
 $('detail').inert=inMap()
}
function searchInput(ev){
 const query=ev.target.value
 const start=!!query&&isHome()
 if(start)checkpoint()
 S.q=query
 if(query)S.home=false
 if(S.q&&page==='story'&&S.chapter)S.chapter=''
 clearTimeout(searchTimer)
 const run=()=>{
  S.limit=40
  const found=refresh()
  if(ev.target.value===query)window.SiteMetrics?.search(ev.target,found)
 }
 if(start){run();commit(true)}
 else searchTimer=setTimeout(()=>{run();checkpoint()},110)
}

// Store the UI the user can return to, never copies of their saved items.
let depth=0,overlay=null,writing=false,restoring=false,checkpointTimer
const mapView=()=>{const c=map.getCenter();return [[c.lat,c.lng],map.getZoom()]}
function fragment(){
 if(page==='unlocks')return Unlocks.fragment()
 if(page==='community')return Board.fragment()
 if(overlay?.raw?.startsWith('preview:'))return overlay.view?.kind==='outfit'&&overlay.view?.part==='마스크'?'preview-masks':'preview-'+overlay.raw.split(':')[1]
 if(page==='bugs'||page==='updates')return Bulletins.fragment()
 if(current)return current.id
 if(Activities.active())return Activities.fragment()
 if(Collections.active())return Collections.fragment()
 if(rideView()&&S.ride)return 'vehicles-'+S.ride
 if(outfitView()&&Object.hasOwn(outfitRoutes,S.group))return S.group
 if(page==='guide')return S.home?'guide':Object.keys(categoryPages).find(key=>categoryPages[key]===S.cat)||'all'
 return page==='saved'&&S.box==='done'?'done':page
}
function capture(){
 return {unlock:1,depth,page,options:hubRoot()?{...S,boardTop:hubRoot().scrollTop}:S,id:current?.id,overlay,
  list:current?returnScroll:$('list').scrollTop,homeScroll:$('browse').scrollTop,
  scroll:current?$('detail').scrollTop:0,pic:pagePhoto,route:routeIndex,
  map:inMap(),view:mapView(),origin:current&&lastMap,card:!$('mapcard').hidden,hidden:hideMapLabels}
}
// Share only known model or course IDs. Selections of parts and progress remain private.
function guideQuery(id){
 if(id==='racing-guide'&&window.RaceGuide.entries.has(S.rcRace))return '?race='+S.rcRace
 const w=id==='weapons'&&S.weapons?.tab===4&&window.WeaponBook.lookup(S.weapons.item)
 return w?'?weapon='+encodeURIComponent(w.key):''
}
// Match the static publisher after both pushState and Back/Forward. A map pin
// may have a public guide ID, but its /map URL is a separate, unlisted view.
function syncPageMeta(id){
 const label=current?name(current):window.VehicleRanks.views.get(id)?.title||libraryPages.get(page)?.title||(page==='next'?'지금 뭐 하지?':page==='guide'&&!S.home?S.cat+' 공략':meta[page]?.[1])
 const sharedMap=prettyURLs&&location.pathname==='/map'
 document.title=sharedMap?'GTA6 전체 지도 | GTA6 KOREA':initialPage&&id===initialPage?initialTitle:isHome()?rootTitle:label?label+' · GTA6 KOREA':rootTitle
 if(!prettyURLs)return
 const publicId=pathIds.get(location.pathname)
 const hidden=sharedMap||index.get(publicId)?.unknown
 const robots=document.head.querySelector('meta[name="robots"][content="noindex,follow"]')
 if(hidden&&!robots){
  const tag=document.createElement('meta')
  tag.name='robots';tag.content='noindex,follow';document.head.append(tag)
 }else if(!hidden)robots?.remove()
 let canonical=document.head.querySelector('link[rel="canonical"]')
 if(sharedMap){canonical?.remove();return}
 const href='https://gta6kr.com'+(publicPaths.get(publicId)||'/')
 if(!canonical){
  canonical=document.createElement('link')
  canonical.rel='canonical';canonical.href=href;document.head.append(canonical)
 }else if(canonical.href!==href)canonical.href=href
}
function commit(push=false){
 clearTimeout(checkpointTimer)
 const id=fragment()
 const sharedMap=S.mapFocus&&id===S.mapFocus&&(!isMobile()||inMap())
 const target=sharedMap?(prettyURLs?'/map':'#atlas')+(current?'?focus='+encodeURIComponent(id):''):
  prettyURLs?urlFor(id)+(page==='bugs'?Bulletins.link():guideQuery(id)):location.pathname+location.search+'#'+id
 const data=capture()
 if(push)data.depth++
 try{
  history[push?'pushState':'replaceState'](data,'',target)
  depth=data.depth
 }catch{
  if(push)toast('브라우저에서 방문 기록을 갱신하지 못했어요.')
 }
 syncPageMeta(id)
}
function checkpoint(){
 if(!writing&&!restoring)commit()
}
function scheduleCheckpoint(){
 if(writing||restoring)return
 clearTimeout(checkpointTimer)
 checkpointTimer=setTimeout(checkpoint,320)
}
function dismiss(){
 Preview.close()
 if($('light').open)$('light').close()
 if($('modal').open)$('modal').close()
 overlay=null
}
function travel(fn,stack=false,saveCurrent=true){
 if(writing||restoring){fn();return}
 const replace=!!overlay&&!stack
 if(!replace&&saveCurrent)checkpoint()
 writing=true
 try{
  if(replace)dismiss()
  $('notice').hidden=true
  clearTimeout(searchTimer)
  fn()
  updateLayout()
  commit(!replace)
 }finally{writing=false}
}
function navigate(next,opts={}){travel(()=>showPage(next,opts))}
function openLinkedGuide(id){
 const g=index.get(id)
 if(!g)return
 travel(()=>{
  if(g.atlas)showPage('atlas',g.activity?{activity:g.activity.theme,target:g.activity.group}:{kind:g.key})
  else if(isStory(g))showPage('story',{chapter:String(g.chapter)})
  else showPage('guide',{cat:g.wear?'의상':g.cat})
  showItem(id)
 })
}
function openItem(id){if(index.has(id))travel(()=>showItem(id))}
function selectScreenPhoto(id,n){
 if(!ScreenCars.entries.get(id)?.photos[n])return
 S.screenGame??={}
 S.screenGame[id]=n
 ScreenCars.selectPhoto($(current?'detail':'library'),id,n)
 checkpoint()
}
function displayPopup(spec){
 overlay=spec
 if(spec.raw==='screenLight'){
  const pair=ScreenCars.entries.get(spec.id)?.photos
  if(!pair?.[spec.n])return
  mode='screen'
  shots=pair
  shotNo=spec.n
  return openLight()
 }
 if(spec.raw==='worldLight'&&(libraryPages.has(page)||current||page==='unlocks')&&spec.photos?.[spec.n]){
  mode='world'
  shots=spec.photos
  shotNo=spec.n
  return openLight()
 }
 if(spec.raw==='model'||spec.raw.startsWith('preview:'))return Preview.open(spec)
 if(spec.raw==='cluster'){
  const members=spec.members.map(id=>index.get(id)).filter(Boolean)
  if(members.length)showGroup(liveGroup.push(members)-1)
 }else runAction(spec.raw)
}
function popup(raw,members){travel(()=>displayPopup({raw,members}))}
const dialogs=new Set(['firstSteps','frontSearch','frontIndex','company','credits','rankSpec','preview','progress','specs','reward','info','storyGuide','catalog','backup','light','zoompic'])
const screens=new Set(['nav','cat','kind','ch','box','open','quest','seek','hair'])
function shareButton(id,full=false){
 if(!publicPaths.has(id))return ''
 return btn('sendGuide:'+id,I('ShareLink',18)+(full?'공유':''),'pb-share'+(full?' pb-full':''),'공략 공유')
}
async function shareGuide(id){
 const g=index.get(id),article=libraryPages.get(id),path=publicPaths.get(id)
 if(!path||(!g&&!article))return
 // Never copy arbitrary URL parameters, local progress, session URLs or personal notes.
 const url='https://gta6kr.com'+path+guideQuery(id)
 const title=(article?.title||'GTA6 '+g.title)+' | GTA6 KOREA'
 const hint=article?.description||g.summary||D.timing[g.id]?.hint||[g.region,g.place].filter(Boolean).join(' · ')
 const text=[title,hint].filter(Boolean).join('\n')
 if(navigator.share){
  try{await navigator.share({title,text,url});return}
  catch(err){if(err.name==='AbortError')return}
 }
 try{await navigator.clipboard.writeText(text+'\n'+url);toast('공략 소개와 링크를 복사했어요.')}
 catch{window.prompt('공략 주소를 복사하세요.',url)}
}
function action(raw){
 const [cmd,value]=raw.split(':')
 if(cmd==='racePick'&&window.RaceGuide.entries.has(value))return navigate('racing-guide',{rcRace:value})
 if(cmd==='huntTab')return navigate('hunt-guide',{hnTab:value})
 if(cmd==='huntAnimal')return navigate('hunt-guide',{hnTerm:D.hunting.animals[+value][0],hnOpen:[+value]})
 if(cmd==='huntGun')return navigate('weapons',{weapons:{tab:4,item:value}})
 // Keep the selected vehicle and tuning tab one Back away from the rating guide.
 if(raw==='read:vehicle-ratings'&&overlay&&['specs','rankSpec','company'].includes(overlay.raw.split(':')[0])){
  overlay.specScroll=$('modal').scrollTop
  return travel(()=>{dismiss();showPage(value)},true)
 }
 if(cmd==='read')return openRoute(value)
 if(cmd==='trouble')return navigate('mission-help',{helpId:value})
 if(cmd==='sendGuide')return shareGuide(value)
 if(cmd==='open'&&hubRoot())return openLinkedGuide(value)
 // Skip both the menu and its underlying page, staying within this app's history.
 if(cmd==='frontBack'&&overlay?.raw==='frontIndex')return depth>=2?history.go(-2):back()
 if(cmd==='allGuides')return navigate('guide')
 if(cmd==='dirCat')return navigate('guide',{cat:value})
 if(cmd==='nav'&&value==='atlas'&&isMobile()){
  navigate('atlas')
  return travel(()=>mobile(true))
 }
 if(cmd==='fullSearch')return navigate(value,{q:$('fk-q').value})
 if(cmd==='unlocks')return Unlocks.go(value)
 if(cmd==='activity'){
  const opts=Activities.route(value)||{}
  if(page==='atlas'&&!current&&S.activity===opts.activity&&S.target===opts.target&&!S.q&&!S.kind&&!S.lure&&!S.district&&!S.filter&&!S.tags.length&&!S.area&&!S.status)return
  return navigate('atlas',opts)
 }
 if(cmd==='ride')return switchRide(value)
 if(cmd==='wear')return switchOutfit(value)
 if(cmd==='target')return Activities.change(value)
 if(cmd==='navRanks')return navigate('guide',{cat:'차량 순위'})
 if(cmd==='garageTune'&&Object.hasOwn(Tuning.goals,value))return navigate('garage',{gbTune:value})
 if(cmd==='navVehicles')return navigate('guide',{cat:'이동수단'})
 if(cmd==='guideItem')return openLinkedGuide(value)
 if(cmd==='tune')return travel(()=>displayPopup({raw:'specs:'+value,tune:raw.split(':')[2]}))
 // A map opened from a report should return to that report with one Back on mobile.
 if(cmd==='guideMap')return (page==='bugs'||overlay)?travel(()=>openGuideMap(value)):openGuideMap(value)
 if(cmd==='screenLight'||cmd==='screenView'){
  const n=Number(raw.split(':')[2])
  if(!ScreenCars.entries.get(value)?.photos[n])return
  if(cmd==='screenView')return selectScreenPhoto(value,n)
  return travel(()=>displayPopup({raw:cmd,id:value,n}))
 }
 if(cmd==='carPlan'){
  const plan=$('detail').querySelector('.sc-plan')
  if(plan){plan.tabIndex=-1;plan.focus({preventScroll:true});plan.scrollIntoView({block:'start'})}
  return
 }
 if(cmd==='companyPhoto'&&overlay){
  const carId=$('spec-body')?.querySelector('.company-photos')?.dataset.exhibit
  if(!displayCars.find(car=>car.guide===carId)?.pics[+value])return
  // 사진을 닫거나 뒤로 갔을 때 열어 둔 전시차 탭과 스크롤을 복원한다.
  overlay.specView='company'
  overlay.specScroll=$('modal').scrollTop
  return travel(()=>displayPopup({raw,carId}),true)
 }
 if(cmd==='issueMission')return navigate('bugs',{mission:value})
 if(cmd==='bugView')return navigate('bugs',{section:value})
 if(cmd==='glitch')return Bulletins.openReport(value)
 if(cmd==='issueReset')return navigate('bugs')
 if(cmd==='patchNotes')return navigate('updates',{patch:value})
 if(cmd==='patchIssues')return navigate('bugs',{patch:value})
 if(cmd==='myAccount')return navigate('community',{profile:'me'})
 if(cmd==='crew')return navigate('community',{channel:'크루'})
 if(cmd==='worldStyle'&&['제이슨','루시아'].includes(value))return navigate('guide',{cat:'헤어·잡지',hairWho:value})
 if(cmd==='worldZone'){
  const spot=mapPositions.find(p=>p.ko===value)
  return travel(()=>{
   showPage('atlas',{mapOnly:isMobile()})
   if(isMobile())mobile(true)
   if(spot)map.setView([-spot.y,spot.x],3.5,{animate:false})
   draw()
  })
 }
 if(cmd==='bugBoard')return navigate('community',{channel:'버그'})
 if(cmd==='bugWrite')return navigate('community',{channel:'버그',posting:true})
 if(cmd==='discuss')return navigate('community',{linked:value})
 if(cmd==='nav'&&value==='community'&&page==='community'&&!S.linked&&!S.posting&&!S.thread&&!S.channel&&!S.profile){Board.reload();return}
 if(dialogs.has(cmd))return popup(raw)
 if(cmd==='fitgroup'){
  const group=overlay?.members?.map(id=>index.get(id)).filter(Boolean)||liveGroup[+value]
  if(!group)return
  const zoom=Math.min(6.25,map.getZoom()+2.25)
  afterBack=()=>frame(group,zoom)
  back();return
 }
 if(cmd==='nav'&&value==='guide')return goHome()
 if(cmd==='cat'&&(isHome()||Collections.active()||Object.values(Collections.labels).includes(value))){
  if(!Collections.active()||value!==S.cat)return navigate('guide',{cat:value})
  return
 }
 if(cmd==='hair'&&selectedPerson()===value||cmd==='box'&&S.box===value||cmd==='ch'&&S.chapter===value)return
 if(inMap()&&(cmd==='cat'||cmd==='kind')){runAction(raw);checkpoint();return}
 if(screens.has(cmd))return travel(()=>runAction(raw))
 runAction(raw)
}
function goHome(){
 if(page==='guide'&&S.home&&!current&&!S.q&&S.cat==='전체'&&!S.area&&!S.focus&&!S.status&&!S.tags.length&&!overlay){$('browse').scrollTop=0;$('list').scrollTop=0;return}
 navigate('guide',{home:true})
}
let afterBack=null
function back(){
 if(depth){history.back();return}
 if(overlay)dismiss()
 else if(inMap())mobile(false)
 else if(page==='community'&&(S.thread||S.posting||S.linked||S.profile))showPage('community')
 else if(current)showPage(page,S,true)
 else showPage('guide',{home:true})
 updateLayout();commit()
}
function restore(data){
 if(!data||data.unlock!==1){startRoute();return}
 restoring=true;depth=data.depth
 clearTimeout(checkpointTimer)
 try{
  dismiss()
  $('notice').hidden=true
  showPage(data.page,data.options,true)
  if(data.id&&index.has(data.id)){
   showItem(data.id,data)
   lastMap=data.origin;returnScroll=data.list
   if(data.card&&routePoints[data.route])seek(data.route,true)
  }
  mobile(isMobile()&&(data.map||(prettyURLs&&location.pathname==='/map')))
  updateLayout()
  map.setView(...data.view,{animate:false})
  toggleMapLabels(!!data.hidden)
  if(!current){
   if(S.area||S.sort==='near')refresh()
   $('list').scrollTop=data.list
   $('browse').scrollTop=data.homeScroll
  }else $('detail').scrollTop=data.scroll
  if(data.overlay)displayPopup(data.overlay)
  syncPageMeta(fragment())
 }finally{restoring=false}
}
function startRoute(){
 clearTimeout(checkpointTimer);depth=0;dismiss()
 const path=location.pathname.replace(/\.html$|\/$/,'')||'/'
 const hash=location.hash==='#preview-fitting'?'preview-hair':location.hash.slice(1)||pathIds.get(path)||'guide'
 if((path==='/map'&&!location.hash)||hash.startsWith('atlas?')){
  // Resolve shared links through local IDs only. Don't push an intermediate list or detail page.
  const focus=new URLSearchParams(location.hash?hash.slice('atlas?'.length):location.search).get('focus')
  const item=index.get(focus)
  applyRoute(item?.id||'atlas')
  if(!item||routePoints.length){
   S.mapFocus=item?.id||'atlas'
   if(isMobile())mobile(true)
   if(item)seek(0,true)
   updateLayout()
  }
  if(focus&&!item)toast('해당 위치를 찾을 수 없어 전체 지도를 열었어요.')
  else if(item&&!routePoints.length)toast('지도에 표시할 위치가 없어 공략을 열었어요.')
 }else if(hash==='racing-guide'){
  const rcRace=new URLSearchParams(location.search).get('race')
  showPage(hash,window.RaceGuide.entries.has(rcRace)?{rcRace}:{})
 }else if(hash==='garage'){
  const q=new URLSearchParams(location.search).get('q')?.trim().slice(0,80)||''
  showPage('garage',{q})
 }else applyRoute(hash,new URLSearchParams(location.search).get('glitch'))
 commit()
}
function applyRoute(hash,reportId){
 if(hash==='next'||libraryPages.has(hash))return showPage(hash)
 const item=index.get(hash)
 const bulletin=Bulletins.route(hash,reportId)
 if(item){
  if(item.atlas)showPage('atlas',item.activity?{activity:item.activity.theme,target:item.activity.group}:{kind:item.key})
  else if(isStory(item))showPage('story',{chapter:String(item.chapter)})
  else showPage('guide',{cat:item.wear?'의상':item.cat,group:outfitGroupFor(item)})
  showItem(item.id)
 }else if(hash==='preview-masks'){
  showPage('guide',{cat:'의상',group:'masks'})
  commit()
  popup('preview:outfit:masks')
 }else if(/^preview-(hair|tattoo|outfit)$/.test(hash)){
  showPage('guide',{home:true})
  commit()
  popup('preview:'+hash.slice(8))
 }else if(bulletin){
  const {target,...options}=bulletin
  showPage(target,options)
 }else if(Unlocks.route(hash))showPage('unlocks',Unlocks.route(hash))
 else if(Activities.route(hash))showPage('atlas',Activities.route(hash))
 else if(Board.route(hash))showPage('community',Board.route(hash))
 else if(Collections.route(hash))showPage('guide',Collections.route(hash))
 else if(hash.startsWith('vehicles-')&&Object.hasOwn(rideTypes,hash.slice(9)))showPage('guide',{cat:'이동수단',ride:hash.slice(9)})
 else if(Object.hasOwn(outfitRoutes,hash))showPage('guide',{cat:'의상',group:hash})
 else if(Object.hasOwn(categoryPages,hash))showPage('guide',{cat:categoryPages[hash]})
 else if(hash==='done')showPage('saved',{box:'done'})
 else if(Object.hasOwn(meta,hash)&&hash!=='guide')showPage(hash)
 else showPage('guide',{home:true})
}
$('home').onclick=goHome
$('mobile').onclick=()=>{
 if(!inMap())return travel(()=>mobile(true))
 // A region link opens the map directly. Browser Back should still return to the region.
 if(!S.mapOnly||current)return back()
 S.mapOnly=false
 mobile(false);updateLayout();checkpoint()
}
for(const dialogId of ['modal','light','showroom'])$(dialogId).addEventListener('cancel',ev=>{ev.preventDefault();back()})
for(const id of ['list','detail','browse','community','vehiclesBook','bulletins','unlocks','library'])$(id).addEventListener('scroll',scheduleCheckpoint,{passive:true})
map.on('moveend',scheduleCheckpoint)
window.addEventListener('popstate',ev=>{
 // Closing a guide photo keeps the last slide selected, including after a swipe.
 if((overlay?.raw==='screenLight'||(overlay?.raw==='light'&&current))&&ev.state?.unlock&&!ev.state.overlay&&
    ev.state.id===current?.id&&ev.state.page===page&&ev.state.depth===depth-1){
  depth=ev.state.depth;dismiss();updateLayout();checkpoint()
 }else if(inMap()&&!overlay&&ev.state?.unlock&&!ev.state.map&&ev.state.depth===depth-1&&
    ev.state.page===page&&ev.state.id===current?.id){
  // A map is an alternate view of the same list. Carry manual zoom and legend changes back.
  depth=ev.state.depth;mobile(false);$('mapcard').hidden=true;updateLayout();checkpoint()
 }else restore(ev.state)
 const finish=afterBack;afterBack=null
 if(finish)finish()
})
window.addEventListener('hashchange',()=>{if(!history.state?.unlock)startRoute()})
window.addEventListener('pagehide',checkpoint)
const narrow=matchMedia('(max-width:820px)')
narrow.addEventListener('change',()=>{
 if(!isMobile())mobile(false)
 if(!current)refresh(false)
 updateLayout()
})
window.addEventListener('resize',()=>{map.invalidateSize(false);draw()})
Account.init()
if('scrollRestoration' in history)history.scrollRestoration='manual'
if(history.state?.unlock===1)restore(history.state)
else startRoute()
$('published-content')?.remove()
shelf.listen(({themeChanged,warning,identityChanged})=>{
 if(identityChanged&&$('modal').open&&$('importfile'))dismiss()
 if(themeChanged)baseLayer()
 navbar()
 if(current){const top=$('detail').scrollTop;detail();$('detail').scrollTop=top;draw()}
 else refresh(false)
 if(warning)toast(warning)
})

// iOS web apps can save a JSON file via the system share sheet.
async function exportRecords(){
 shelf.sync()
 const contents=JSON.stringify({version:1,book:[...state.book],done:[...state.done]},null,2)
 const file=new File([contents],'GTA6-내-보관함.json',{type:'application/json'})
 if(isMobile()&&navigator.share&&navigator.canShare){
  try{
   if(navigator.canShare({files:[file]})){await navigator.share({files:[file]});return}
  }catch(error){if(error.name==='AbortError')return}
 }
 const link=document.createElement('a')
 link.href=URL.createObjectURL(file);link.download=file.name
 $('modal').append(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
