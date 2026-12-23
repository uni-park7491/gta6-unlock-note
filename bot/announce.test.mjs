import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {announce,changes,snapshot} from './announce.mjs'

const revisions=['a'.repeat(40),'b'.repeat(40)]
const channel='123456789012345678'
const bot={DISCORD_BOT_TOKEN:'mock-bot-token',DISCORD_CHANNEL_ID:channel}
const hook='https://discord.com/api/webhooks/'+channel+'/fake-webhook-for-testing-only'
const empty=()=>({guides:[],news:{patches:[],issues:[],glitches:[]}})
const guide={id:'ride-karin-futo',cat:'이동수단',title:'후토',steps:['주차장 2층으로 간다.'],pics:[['현장','1.jpg']]}
const sample=()=>({...empty(),guides:[guide]})
const read=revision=>revision===revisions[0]?empty():sample()
const success=()=>Response.json({id:'123'})
const unexpected=()=>assert.fail('Unexpected call')

test('glitch announcements open the relevant report and keep general bugs on the list',()=>{
 const next=empty()
 next.news.sections={vehicles:'차량 획득',progress:'관계·도전'}
 next.news.glitches=[{id:'trunk-ten',topic:'차량 획득',status:'제보',title:'트렁크 10칸'},
  {id:'hamlet-drone',topic:'관계·도전',status:'제보',title:'탑 펀'}]
 next.news.issues=[{id:'unrelated',topic:'기타',status:'제보',title:'기타'}]
 const field=changes(empty(),next).embeds[0].fields[0].value
 for(const url of ['/bugs)','/bugs/vehicles?glitch=trunk-ten)','/bugs/progress?glitch=hamlet-drone)'])
  assert(field.includes('https://gta6kr.com'+url))
})

test('technical changes, typo fixes, photo hosting and freshness timestamps stay silent',()=>{
 const next=sample()
 next.guides=[{...guide,aliases:['Futo'],steps:['주차장 2층으로 가세요.'],pics:[['현장','2.jpg']]}]
 next.news.checked='2026-12-22'
 assert.equal(changes(sample(),next),null)
 assert.equal(changes(sample(),empty()),null)
})

test('location, price, prerequisite, directions, new photos and short numeric corrections count',()=>{
 const edits=[{steps:['주차장 3층으로 간다.']},{steps:['주차장 2층으로 간다.','차량 등록 전 보안 등급을 확인한다.']},
  {x:15},{chapter:3},{pics:[...guide.pics,['지도','map.jpg']]}]
 for(const edit of edits){
  const field=changes(sample(),{...empty(),guides:[{...guide,...edit}]}).embeds[0].fields[0]
  assert.equal(field.name,'보완한 공략 1건')
  assert.match(field.value,/gta6kr\.com\/vehicles\/ride-karin-futo/)
 }
 for(const table of ['prices','timing']){
  assert.ok(changes(sample(),{...sample(),[table]:{[guide.id]:{value:1}}}))
 }
})

test('digest links use public routes and conceal marked spoilers',()=>{
 const next=empty()
 next.guides=[{id:'car-street-racer-14',title:'조루쏘',cat:'이동수단'},
  {id:'story-prologue',title:'비밀 내용',cat:'스토리',spoiler:true},{id:'dslr-camera',title:'카메라'}]
 const value=changes(empty(),next).embeds[0].fields[0].value
 for(const path of ['/vehicles/tsunami-zorrusso','/story/prologue','/guide/dslr-camera']){
  assert.ok(value.includes('https://gta6kr.com'+path+')'))
 }
 assert.ok(!value.includes('비밀 내용'))
})

test('new guide, article, patch and issue changes share one bounded digest',()=>{
 const prior=sample()
 prior.news.issues=[{id:'a',title:'충돌',status:'조사 중'}]
 const next=structuredClone(prior)
 next.news.issues[0].status='해결'
 next.news.glitches=[{id:'b',topic:'돈 복사',title:'가방',status:'미확인'}]
 next.news.patches=[{date:'2026-12-21',title:'성능 개선'}]
 next.notes={tips:[{article:'hunt-guide',title:'사냥 공략'}],eggs:[{guide:'g-alien',title:'비밀 장소'}]}
 next.guides[0].chapter=3
 const digest=changes(prior,next)
 assert.deepEqual(digest.allowed_mentions,{parse:[]})
 assert.equal(digest.embeds.length,1)
 assert.deepEqual(digest.embeds[0].fields.map(f=>f.name),['게임 업데이트 1건','새 공략 2건','보완한 공략 1건','버그·글리치 2건'])
 for(const path of ['/guide/hunting','/easter-eggs','/updates','/bugs/money']){
  assert.ok(JSON.stringify(digest).includes('https://gta6kr.com'+path+')'))
 }
 assert.equal(changes(next,structuredClone(next)),null)
})

test('mass updates cap previews and neutralize mentions or injected links',()=>{
 const next=empty()
 next.guides=Array.from({length:50},(_,i)=>({id:'guide-'+i,title:'@everyone <@123>]('+'🚗'.repeat(100)}))
 next.guides.push({id:'../../bad',title:'bad'})
 const field=changes(empty(),next).embeds[0].fields[0]
 assert.equal(field.name,'새 공략 50건')
 assert.ok(field.value.length<=1024)
 assert.equal(field.value.split('https://').length,4)
 assert.match(field.value,/외 47건/)
 assert.doesNotMatch(field.value,/@|bad/)
})

test('missing config, initial push, identical revisions and unchanged data never send',async()=>{
 assert.match(await announce(revisions,{},unexpected,unexpected),/설정/)
 assert.match(await announce(['0'.repeat(40),revisions[1]],bot,unexpected,unexpected),/비교/)
 assert.match(await announce([revisions[0],revisions[0]],bot,unexpected,unexpected),/비교/)
 assert.match(await announce(revisions,bot,unexpected,sample),/변경/)
 await assert.rejects(announce(['--test'],{},unexpected,unexpected),/not configured/)
 await assert.rejects(announce(['HEAD',revisions[1]],bot,unexpected,unexpected),/Invalid revisions/)
})

test('bot uses a stable deployment nonce and requires an acknowledged message',async()=>{
 const requests=[]
 const send=async(url,options)=>{requests.push({url,...options});return success()}
 await announce(revisions,bot,send,read)
 assert.equal(requests.length,1)
 const req=requests[0]
 assert.equal(req.url,'https://discord.com/api/v10/channels/'+channel+'/messages')
 assert.equal(req.headers.Authorization,'Bot '+bot.DISCORD_BOT_TOKEN)
 assert.equal(req.method,'POST')
 assert.equal(req.redirect,'error')
 const data=JSON.parse(req.body)
 assert.equal(data.nonce,revisions[1].slice(0,24))
 assert.equal(data.enforce_nonce,true)
 await assert.rejects(announce(revisions,bot,async()=>Response.json({}),read),/rejected/)
})

test('installation check posts a quiet command guide, webhook never receives bot credentials',async()=>{
 let request
 const send=async(url,options)=>{request={url,...options};return success()}
 await announce(['--test'],{...bot,DISCORD_WEBHOOK_URL:hook},send,unexpected)
 assert.equal(request.url,hook+'?wait=true')
 assert.ok(!request.headers.Authorization)
 const data=JSON.parse(request.body)
 assert.equal(data.flags,4096)
 assert.deepEqual(data.allowed_mentions,{parse:[]})
 for(const cmd of ['/공략 검색어:고급추적기','/차량 검색어:후토','/지도 검색어:에메루스','/질문','질문창','후토 등록비 얼마야?']){
  assert.ok(data.embeds[0].description.includes(cmd))
 }
})

test('reject invalid destinations and redact errors without retrying ambiguous failures',async()=>{
 for(const url of [hook.replace('discord.com','discord.com.example.org'),hook+'?x=1',hook.replace('https','http')]){
  await assert.rejects(announce(['--test'],{DISCORD_WEBHOOK_URL:url},unexpected),/Invalid webhook/)
 }
 await assert.rejects(announce(['--test'],{...bot,DISCORD_CHANNEL_ID:'bad'},unexpected),/Invalid channel/)
 let attempts=0
 const send=async()=>{attempts++;throw new Error(hook)}
 await assert.rejects(announce(['--test'],{DISCORD_WEBHOOK_URL:hook},send),{message:'Discord network failure'})
 assert.equal(attempts,1)
})

test('retry one short Discord rate limit, never a second one',async()=>{
 const limited=()=>Response.json({retry_after:0.001},{status:429})
 let attempts=0
 await announce(revisions,bot,async()=>++attempts===1?limited():success(),read)
 assert.equal(attempts,2)
 attempts=0
 await assert.rejects(announce(revisions,bot,async()=>{attempts++;return limited()},read),/rejected/)
 assert.equal(attempts,2)
})

test('current public datasets parse without executing repository JavaScript',()=>{
 const head=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim()
 const data=snapshot(head)
 assert.ok(data.guides.length>0)
 assert.equal(changes(data,structuredClone(data)),null)
})

test('production webhook checks channel before sending a single digest and verifies the receipt',async()=>{
 const env={...bot,DISCORD_WEBHOOK_URL:hook}
 const calls=[]
 const send=async(url,options)=>{
  assert.ok(!options.headers?.Authorization)
  assert.equal(options.redirect,'error')
  calls.push([url,options.method])
  if(options.method==='GET')return Response.json({channel_id:channel})
  const data=JSON.parse(options.body)
  assert.equal(data.embeds.length,1)
  assert.deepEqual(data.allowed_mentions,{parse:[]})
  return Response.json({id:'123',channel_id:channel})
 }
 await announce(revisions,env,send,read)
 assert.deepEqual(calls,[[hook,'GET'],[hook+'?wait=true','POST']])
 await assert.rejects(announce(revisions,{...env,DISCORD_CHANNEL_ID:'987654321012345678'},send,read),/channel mismatch/)
 assert.deepEqual(calls.slice(2),[[hook,'GET']])
 await assert.rejects(announce(revisions,env,async(url,options)=>options.method==='GET'?Response.json({channel_id:channel}):success(),read),/channel mismatch/)
 assert.match(await announce(revisions,env,unexpected,sample),/변경/)
})

test('tips link to a map only for public guides with coordinates',()=>{
 const next=sample()
 next.notes={tips:[{guide:guide.id,title:'차량 등록'}]}
 const digest=()=>changes(sample(),next).embeds[0].fields[0].value
 assert.doesNotMatch(digest(),/focus=/)
 next.guides=[{...guide,x:0,y:31}]
 assert.match(digest(),/지도 보기.*map\?focus=ride-karin-futo/)
 next.guides[0].spoiler=true
 assert.doesNotMatch(digest(),/focus=/)
})

test('equipment and money reports link to separate tabs from the outfit guide',()=>{
 const next=empty()
 next.notes={tips:[{title:'의상 조합',article:'tactical'}]}
 next.news.glitches=[{id:'a',title:'펠터',topic:'의상·장비',status:'미확인'},{id:'b',title:'크레인',topic:'돈 복사',status:'제보'}]
 const digest=changes(empty(),next).embeds[0].fields.map(f=>f.value).join(' ')
 for(const url of ['/outfits/tactical','/bugs/outfits','/bugs/money'])assert(digest.includes('https://gta6kr.com'+url+')'),url)
})
