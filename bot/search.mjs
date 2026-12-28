// Normalize only the query on the request path. The builder runs the same rules on public data.
const site='https://gta6kr.com'
const shortcuts={'수퍼카':'슈퍼카','코멧':'코메트','머리스타일':'헤어','헤어스타일':'헤어','악세사리':'액세서리','헤드셋':'헤드폰','썬글라스':'선글라스','문신':'타투','스쿱':'scoop','바이크':'오토바이','이륜차':'오토바이','소총':'라이플','피스톨':'권총','카니스':'캐니스','레오니다':'리오나이다','브렐':'브렛','바이스씨티':'바이스시티','페이앤스프레이':'paynspray','페이스프레이':'paynspray'}
const variants=new RegExp(Object.keys(shortcuts).join('|'),'g')
export function normalize(value){
 return membershipName(String(value).normalize('NFC')).toLowerCase().replace(/á/g,'a').replace(/é/g,'e').replace(/캘/g,'칼').replace(/[^가-힣ㄱ-ㅎa-z0-9]/g,'')
  .replace(/위치추적기/g,'추적기').replace(/추적기(고급|일반|군용|없음|미확인|항공기용)/g,'$1추적기').replace(variants,m=>shortcuts[m])
}

const membershipName=s=>s.replace(/(?:gta|지티에이)\s*(?:6|vi|식스)?\s*(?:[+＋]|플러스|plus)/gi,'gta플러스')
const views={
 '공략':{label:'전체 공략',path:'/guides',example:'카메라, 고급 추적기, 사냥',color:0xff7699},
 '차량':{label:'차량 도감',path:'/vehicles',example:'후토, 에메루스, 코메트',color:0x50d8e5},
 '지도':{label:'전체 지도',path:'/map',example:'헬스장, 햄릿 경찰서, 낚시터',color:0x91adff}
}

function rank(row,q,words){
 if(row.key===q)return 100
 if(row.names?.includes(q)&&row.names.split(' ').includes(q))return 97
 if(row.key.startsWith(q))return 90
 if(row.key.includes(q))return 80
 if(row.names?.includes(q))return 70
 if(row.terms.includes(q))return 50
 if(words.length>1&&words.every(w=>row.key.includes(w)||row.names?.includes(w)||row.terms.includes(w)))return 40
 return 0
}

export function search(catalog,command,query,limit=5){
 if(!Object.hasOwn(views,command)||typeof query!=='string'||!Number.isInteger(limit)||limit<=0)return []
 const raw=query.trim().slice(0,100)
 const q=normalize(raw)
 if(!q)return []
 const grouped=membershipName(raw).replace(/위치\s*추적기/g,'추적기').replace(/추적기[\s·:：]*(고급|일반|군용|없음|미확인|항공기용)/g,'$1추적기')
  .replace(/(고급|일반|군용|없음|미확인|항공기용)\s+추적기/g,'$1추적기')
 const words=grouped.split(/\s+/).slice(0,10).map(normalize).filter(Boolean)
 const best=[]
 // Retain just the best results. Stable ties follow the site's editorial order.
 for(const rows of command==='지도'?[catalog.guides,catalog.pins]:[catalog.guides]){
  for(const row of rows){
   if(command==='지도'&&!row.map||command==='차량'&&!row.vehicle)continue
   if(row.id===raw)return [row] // Discord autocomplete selection
   const score=rank(row,q,words)
   if(!score)continue
   const priority=score+(row.pin?-5:0)+(row.unknown?-9:0)+(row.topic?2:0)
   if(best.length>=limit&&priority<=best[limit-1].priority)continue
   let i=best.length
   while(i&&best[i-1].priority<priority)i--
   best.splice(i,0,{row,priority})
   if(best.length>limit)best.pop()
  }
 }
 return best.map(match=>match.row)
}

const join=parts=>parts.filter(Boolean).join(' · ')
const clean=text=>String(text).replaceAll('~','–').replace(/[<>\[\]\\|@`*_]/g,'').replace(/\s+/g,' ').trim()
const clip=(text,n)=>text.length>n?text.slice(0,n-1).replace(/[\uD800-\uDBFF]$/,'')+'…':text
const name=row=>row.spoiler?'스포일러 포함 공략':row.title
export function suggest(catalog,command,query){
 if(!Object.hasOwn(views,command)||typeof query!=='string')return []
 const matches=query.trim()?search(catalog,command,query,10):
  catalog.guides.filter(r=>!r.spoiler&&!r.unknown&&(command==='공략'||(command==='지도'?r.map:r.vehicle))).slice(0,10)
 return matches.map(r=>({
  name:clip(clean(join([name(r),r.region,r.chapter&&r.chapter+'챕터',r.pin&&r.id.match(/\d+$/)?.[0],r.unknown?'보상 미확인':r.cat])),100),
  value:r.id
 }))
}

const button=(label,path)=>({type:2,style:5,label,url:site+path})
const cash=n=>'$'+n.toLocaleString('en-US')
function costs(price){
 const {registration,sale,saleMax,canSell,canRegister}=price
 return join([
  canRegister===false?'등록 불가':'등록비 '+(Number.isFinite(registration)?cash(registration):'미확인'),
  canSell===false?'판매 불가':'미등록 판매가 '+(Number.isFinite(sale)?cash(sale)+(saleMax?'–'+cash(saleMax):''):'미확인')
 ])
}
export function answer(catalog,command,query){
 const view=Object.hasOwn(views,command)?views[command]:views.공략
 const [row,...others]=search(catalog,command,query,4)
 const embed={color:view.color,author:{name:'GTA6 KOREA · '+view.label}}
 const buttons=[]
 if(!row){
  embed.title='일치하는 항목을 찾지 못했어요'
  embed.description='이름이나 지역을 짧게 입력해 보세요.\n예시  '+view.example
  buttons.push(button(view.label,view.path))
 }else{
  const mapPath=row.map&&'/map?focus='+row.id
  const first=command==='지도'?mapPath:row.path
  embed.title=clip(clean(name(row)),256)
  embed.url=site+first
  embed.fields=[]
  const field=(label,value)=>{if(value)embed.fields.push({name:label,value:clip(clean(value),900)})}
  if(row.spoiler){
   embed.description='스토리 스포일러가 포함돼 있어요. 상세 공략에서 확인하세요.'
  }else{
   const meta=join([row.cat,row.chapter&&row.chapter+'챕터',row.tracker,row.edition])
   embed.description=clip([meta,row.unknown?'보상 미확인 · 위치 정보만 제공해요.':row.summary].filter(Boolean).map(clean).join('\n'),900)
   field('위치',join([row.region,row.place]))
   if(row.trackerDetail)field('추적기 확인',row.trackerDetail)
   if(row.price){
    field('차량 거래',costs(row.price))
    field('거래 조건',row.price.note)
   }
   if(row.hint&&row.hint!==row.price?.note&&row.hint!==row.summary)field('진행 조건',row.hint)
   if(row.image)embed.thumbnail={url:row.image}
  }
  if(others.length){
   const links=others.map(r=>'['+clip(clean(join([name(r),r.pin?r.region:r.cat])),75)+']('+site+(command==='지도'?'/map?focus='+r.id:r.path)+')')
   embed.fields.push({name:'함께 찾은 항목',value:links.join('\n')})
  }
  if(command==='지도')buttons.push(button('지도에서 보기',mapPath))
  if(!row.pin)buttons.push(button(row.cat==='스토리'?'스토리 공략':'상세 공략',row.path))
  if(mapPath&&command!=='지도')buttons.push(button('지도에서 보기',mapPath))
  if(row.pin)embed.footer={text:'커뮤니티 지도 · 위치와 출현 여부는 게임에서 확인하세요.'}
  else if(row.price)embed.footer={text:'판매가는 차량 상태와 판매처에 따라 달라질 수 있어요.'}
 }
 return {embeds:[embed],components:[{type:1,components:buttons}]}
}
