// Run after the production version check. Read committed public data only;
// never execute the previous revision or include commit messages in Discord.
import {execFileSync} from 'node:child_process'
import {setTimeout as delay} from 'node:timers/promises'
import {pathToFileURL} from 'node:url'

const site='https://gta6kr.com'
const sha=/^[a-f0-9]{40}$/
const idPattern=/^[a-z0-9][a-z0-9_.-]{0,99}$/i
const safeText=value=>Array.from(String(value).replace(/[\r\n\t]/g,' ').replace(/[<>\[\]\\|@`*_~]/g,'').trim()).slice(0,70).join('')

function load(sha1,file){
 const source=execFileSync('git',['show',sha1+':data/'+file+'.js'],{
  encoding:'utf8',maxBuffer:16*1024*1024,stdio:['ignore','pipe','pipe']
 })
 const assignment=source.match(/^(?:D|window)\.\w+\s*=\s*([\[{][\s\S]*[\]}])\s*;\s*$/m)
 if(!assignment)throw new Error('Unexpected data format')
 return JSON.parse(assignment[1])
}

export function snapshot(revision){
 if(!sha.test(revision))throw new Error('Invalid revision')
 return {
  guides:[...load(revision,'guides'),...load(revision,'story')],
  timing:load(revision,'timing'),prices:load(revision,'prices'),
  news:load(revision,'updates'),notes:load(revision,'notes')
 }
}

function route(g){
 if(g.id==='car-street-racer-14')return '/vehicles/tsunami-zorrusso'
 if(g.cat==='스토리')return '/story/'+g.id.replace(/^story-/,'')
 return (g.cat==='이동수단'?'/vehicles/':'/guide/')+g.id
}

// Exclude index aliases, tag order, image host changes and minor copy edits.
// A corrected number (e.g. price, password, floor) is significant even in short text.
function substantial(a,b){
 const clean=s=>[s].flat(3).join('').normalize('NFC').replace(/[\s.,!?。·]/g,'')
 const x=clean(a),y=clean(b)
 if(x===y)return false
 if(String(x.match(/\d+/g))!==String(y.match(/\d+/g)))return true
 let i=0,j=0
 const limit=Math.min(x.length,y.length)
 while(i<limit&&x[i]===y[i])i++
 while(i+j<limit&&x[x.length-1-j]===y[y.length-1-j])j++
 return Math.max(x.length,y.length)-i-j>=14
}
function guideChanged(previous,next,old,g){
 const keys=['place','chapter','who','tracker','region','mapId','route','x','y','unknown','reward','areas']
 const conditions=(state,item)=>[...keys.map(k=>item[k]),state.timing?.[item.id],state.prices?.[item.id]]
 const labels=item=>(item.pics||[]).filter(([,url])=>url).map(([label])=>label)
 return JSON.stringify(conditions(previous,old))!==JSON.stringify(conditions(next,g))||
  ['steps','note','summary','mission'].some(k=>substantial(old[k],g[k]))||
  labels(g).some(label=>!labels(old).includes(label))
}

const byId=rows=>new Map(rows.map(row=>[row.id,row]))
const message=embed=>({allowed_mentions:{parse:[]},embeds:[{color:0xff7699,url:site+'/',...embed}]})
export function changes(before,after){
 const added=[],edited=[],patches=[],bugs=[]
 const link=(name,path)=>'• ['+(safeText(name)||'공략 보기')+']('+site+path+')'
 const guides=byId(before.guides)
 const locations=byId(after.guides.filter(g=>!g.spoiler&&idPattern.test(g.id)&&Number.isFinite(g.x)&&Number.isFinite(g.y)))
 for(const g of after.guides){
  if(!g.id||!idPattern.test(g.id))continue
  const old=guides.get(g.id)
  if(old&&!guideChanged(before,after,old,g))continue
  const label=g.spoiler?'스포일러 포함 공략':g.title
  ;(old?edited:added).push(link(label,route(g)))
 }
 for(const [kind,path] of [['tips','/tips'],['eggs','/easter-eggs']]){
  const key=n=>n.article||n.guide
  const prior=new Map((before.notes?.[kind]||[]).map(n=>[key(n),n]))
  for(const n of after.notes?.[kind]||[]){
   const old=prior.get(key(n))
   if(old&&!substantial(old.text,n.text))continue
   const article={'fleeca-vcia':'/tips/fleeca-vcia','vehicle-ratings':'/tips/vehicle-ratings',radio:'/tips/radio','gta-plus':'/guide/gta-plus',tactical:'/outfits/tactical',boats:'/vehicles/boats',sights:'/guide/photo-spots','hunt-areas':'/guide/hunting-areas','ps5-video':'/tips/ps5','hunt-guide':'/guide/hunting',towing:'/tips/towing',customs:'/vehicles/customs','racing-guide':'/tips/racing',drift:'/tips/drift',aim:'/tips/aim'}[n.article]
   const map=!article&&locations.has(n.guide)?' · [지도 보기]('+site+'/map?focus='+n.guide+')':''
   ;(old?edited:added).push(link(n.title,article||path)+map)
  }
 }
 for(const p of after.news.patches){
  const old=before.news.patches.find(q=>q.date===p.date)
  if(!old||p.ps!==old.ps||p.xbox!==old.xbox||substantial(p.summary,old.summary)||substantial(p.followUp,old.followUp))
   patches.push(link(p.date+' · '+p.title,'/updates'))
 }
 const known=byId([...before.news.issues,...before.news.glitches])
 for(const item of [...after.news.issues,...after.news.glitches]){
  const old=known.get(item.id)
  if(old&&item.status===old.status&&item.platform===old.platform&&!substantial(item.text,old.text)&&!substantial(item.detail,old.detail))continue
  const sections=after.news.sections||{money:'돈 복사',vehicles:'차량 획득',outfits:'의상·장비'}
  const key=Object.keys(sections).find(k=>sections[k]===item.topic)
  const path=key?'/bugs/'+key+(after.news.sections?'?glitch='+item.id:''):'/bugs'
  bugs.push(link(item.status+' · '+item.title,path))
 }
 const fields=[]
 for(const [heading,rows] of [['게임 업데이트',patches],['새 공략',added],['보완한 공략',edited],['버그·글리치',bugs]]){
  if(!rows.length)continue
  const preview=rows.slice(0,3)
  if(rows.length>preview.length)preview.push('외 '+(rows.length-preview.length)+'건')
  fields.push({name:heading+' '+rows.length+'건',value:preview.join('\n')})
 }
 if(!fields.length)return null
 return message({title:'GTA6 KOREA · 새로 올라온 소식',fields,
  footer:{text:'제목을 누르면 사이트에서 자세히 볼 수 있어요.'}})
}

export function startup(){
 return {...message({title:'GTA6 KOREA · 공략 봇 연결 확인',
  description:['채팅창에서 `/`를 누르고 명령어를 고른 뒤 검색어를 입력해 보세요.','',
   '`/공략 검색어:고급추적기`  차량 등록 조건',
   '`/차량 검색어:후토`  후토의 위치와 차량 정보',
   '`/지도 검색어:에메루스`  지도에서 위치 보기',
   '`/질문`  바로 실행한 뒤 질문창에 “후토 등록비 얼마야?”처럼 적어 보세요. 답은 나만 볼 수 있어요.','',
   '[전체 공략]('+site+'/guides) · [이동수단 공략]('+site+'/vehicles) · [업데이트 소식]('+site+'/updates)'
  ].join('\n')}),flags:4096} // No push notification for an installation check.
}

export async function announce(args,env=process.env,send=fetch,read=snapshot){
 const [before,after]=args
 const test=args.length===1&&before==='--test'
 const {DISCORD_WEBHOOK_URL:hook,DISCORD_BOT_TOKEN:token,DISCORD_CHANNEL_ID:channel}=env
 if(!hook&&!(token&&channel)){
  if(test)throw new Error('Discord not configured')
  return 'Discord 설정이 없어 알림을 건너뛰었습니다.'
 }
 if(!test){
  if(args.length!==2||!sha.test(before)||!sha.test(after))throw new Error('Invalid revisions')
  if(before===after||/^0+$/.test(before))return '비교할 변경이 없습니다.'
 }
 const body=test?startup():changes(read(before),read(after))
 if(!body)return '새 공략이나 주요 변경이 없어 알림을 건너뛰었습니다.'
 const headers={'Content-Type':'application/json'}
 let url
 if(hook){
  if(!/^https:\/\/discord\.com\/api\/(?:v10\/)?webhooks\/\d{16,20}\/[\w.-]{20,}$/.test(hook))throw new Error('Invalid webhook')
  if(!test){
   if(!/^\d{16,20}$/.test(channel))throw new Error('Invalid channel')
   let target
   try{
    const check=await send(hook,{method:'GET',redirect:'error',signal:AbortSignal.timeout(10000)})
    if(check.ok)target=await check.json()
   }catch{throw new Error('Discord network failure')}
   if(target?.channel_id!==channel)throw new Error('Discord channel mismatch')
  }
  body.avatar_url=site+'/icon180.png'
  url=hook+'?wait=true'
 }else{
  if(!/^\d{16,20}$/.test(channel))throw new Error('Invalid channel')
  headers.Authorization='Bot '+token
  url='https://discord.com/api/v10/channels/'+channel+'/messages'
  if(!test)Object.assign(body,{nonce:after.slice(0,24),enforce_nonce:true})
 }
 for(let attempt=0;attempt<2;attempt++){
  // Never print request URLs, headers, raw Discord responses or network error details.
  let res
  try{
   res=await send(url,{method:'POST',redirect:'error',signal:AbortSignal.timeout(12000),headers,body:JSON.stringify(body)})
  }catch{throw new Error('Discord network failure')}
  if(res.status===429&&!attempt){
   const seconds=Number(res.headers.get('Retry-After')||(await res.json().catch(()=>null))?.retry_after)
   if(seconds>0&&seconds<=20){await delay(Math.ceil(seconds*1000));continue}
  }
  const receipt=res.ok&&await res.json().catch(()=>null)
  if(!receipt?.id)throw new Error('Discord rejected request')
  if(hook&&!test&&receipt.channel_id!==channel)throw new Error('Discord channel mismatch')
  return test?'Discord 연결 확인 메시지를 보냈습니다.':'Discord에 배포 소식을 한 번 보냈습니다.'
 }
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{console.log(await announce(process.argv.slice(2)))}
 catch{console.error('Discord 전송을 확인하지 못했습니다. 비교 커밋과 채널 설정, 메시지 및 링크 첨부 권한을 확인하세요.');process.exitCode=1}
}
