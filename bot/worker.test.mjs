import test from 'node:test'
import assert from 'node:assert/strict'
import worker from './worker.mjs'
import {commands,register} from './register.mjs'

const pair=await crypto.subtle.generateKey('Ed25519',true,['sign','verify'])
const hex=bytes=>Buffer.from(bytes).toString('hex')
const app='100000000000000001',guild='100000000000000002',channel='100000000000000003'
const env={DISCORD_APPLICATION_ID:app,DISCORD_GUILD_ID:guild,DISCORD_CHANNEL_ID:channel,
 DISCORD_PUBLIC_KEY:hex(await crypto.subtle.exportKey('raw',pair.publicKey))}
const url='https://gta6kr.com/api/discord/interactions'
const command=(name,value,type=2)=>({type,application_id:app,guild_id:guild,data:{name,type:1,options:[{type:3,name:'검색어',value}]}})
async function issue(input,age=0,change=''){
 const timestamp=String(Math.floor(Date.now()/1000)-age)
 const body=JSON.stringify(input)
 const sig=await crypto.subtle.sign('Ed25519',pair.privateKey,new TextEncoder().encode(timestamp+body))
 return worker.fetch(new Request(url,{method:'POST',body:body+change,headers:{'x-signature-ed25519':hex(sig),'x-signature-timestamp':timestamp}}),env)
}
test('signed ping only, byte-exact signature, freshness and guild isolation',async()=>{
 assert.equal((await worker.fetch(new Request(url),env)).status,405)
 assert.equal((await worker.fetch(new Request(url,{method:'POST'}),env)).status,401)
 assert.deepEqual(await (await issue({type:1})).json(),{type:1})
 assert.equal((await issue({type:1},0,' ')).status,401)
 assert.equal((await issue({type:1},600)).status,401)
 assert.equal((await issue({...command('공략','DSLR'),guild_id:'0'})).status,403)
 assert.equal((await issue({...command('공략','DSLR'),application_id:'0'})).status,403)
 assert.equal((await issue(command('공략','x'.repeat(81)))).status,400)
 assert.equal((await issue(command('지도','x'.repeat(140000)))).status,413)
 assert.equal((await issue(command('등록','차량'))).status,400)
})
test('search and autocomplete are private, no pings or external redirects',async()=>{
 for(const [name,q,target] of [['공략','고급추적기','/guide/g-advanced-tracker'],['차량','후토','/vehicles/ride-karin-futo'],['지도','에메루스','/map?focus=ride-progen-emerus']]){
  const {data,type}=await (await issue(command(name,q))).json()
  assert.equal(type,4)
  assert.equal(data.flags,64)
  assert.deepEqual(data.allowed_mentions,{parse:[]})
  assert.equal(data.embeds[0].url,'https://gta6kr.com'+target)
  const auto=await (await issue(command(name,q,4))).json()
  assert.equal(auto.type,8)
  const picked=await (await issue(command(name,auto.data.choices[0].value))).json()
  assert.equal(picked.data.embeds[0].url,data.embeds[0].url)
 }
})
test('website still served from assets',async()=>{
 const r=await worker.fetch(new Request('https://gta6kr.com/map?focus=ride-karin-futo'),{ASSETS:{fetch:req=>new Response(req.url)}})
 assert.equal(await r.text(),'https://gta6kr.com/map?focus=ride-karin-futo')
})
test('only upsert missing guild commands and double check the destination',async()=>{
 const fake={...env,DISCORD_BOT_TOKEN:'test-only'}
 const list=[commands[0],{name:'existing',type:1}]
 const requests=[]
 const mock=async(u,init)=>{
  if(u.endsWith('/users/@me'))return Response.json({id:app,bot:true})
  if(u.endsWith('/channels/'+channel))return Response.json({guild_id:guild,id:channel,type:0})
  assert(u.endsWith('/applications/'+app+'/guilds/'+guild+'/commands'))
  if(init.method==='POST'){requests.push(init.method);list.push(JSON.parse(init.body))}
  return Response.json(list)
 }
 await register(fake,mock)
 await register(fake,mock)
 assert.deepEqual(requests,['POST','POST','POST'])
 assert.equal(list.length,5)
 await assert.rejects(register({...fake,DISCORD_GUILD_ID:channel},mock),/채널/)
 await assert.rejects(register(env,mock),/설정/)
})

test('질문 is guild-only, private and works without a model key',async()=>{
 const question=command('질문','후토 가격 얼마야?')
 question.data.options[0].name='내용'
 const {type,data}=await (await issue(question)).json()
 assert.equal(type,4)
 assert.equal(data.flags,64)
 assert.match(data.content,/\$4,750/)
 assert.equal((await issue({...question,guild_id:'0'})).status,403)
 assert.equal((await issue({...question,type:4})).status,400)
 question.data.options[0].value='가'.repeat(181)
 assert.equal((await issue(question)).status,400)
})

const openQuestion={type:2,application_id:app,guild_id:guild,data:{name:'질문',type:1}}
const submitted=value=>({...openQuestion,type:5,data:{custom_id:'gta6kr:question:v1',components:[
 {type:18,id:1,component:{type:4,id:2,custom_id:'question',value}}
]}})
test('질문 without options opens one native text area without asking the model',async()=>{
 const spec=commands.find(c=>c.name==='질문')
 assert.equal(spec.options[0].required,false)
 assert(!spec.options[0].autocomplete)
 for(const opts of [undefined,[]]){
  const {type,data}=await (await issue({...openQuestion,data:{...openQuestion.data,options:opts}})).json()
  assert.equal(type,9)
  assert.equal(data.custom_id,submitted('').data.custom_id)
  assert.equal(data.components.length,1)
  const [{type:label,component:field}]=data.components
  assert.equal(label,18)
  assert.equal(field.custom_id,submitted('').data.components[0].component.custom_id)
  assert.deepEqual([field.type,field.style,field.min_length,field.max_length,field.required],[4,2,undefined,180,true])
 }
 assert.equal((await issue({...openQuestion,type:4})).status,400)
})

test('native and inline questions preserve Korean prices, registration intent and private replies',async()=>{
 for(const [text,expected] of [['후토 등록비 얼마야?',/\$4,750/],['4챕터인데 에메루스 등록 안 돼',/guide\/g-advanced-tracker/]]){
  const inline=command('질문',text)
  inline.data.options[0].name='내용'
  const reference=await (await issue(inline)).json()
  assert.match(reference.data.content,expected)
  for(const value of [text,text.normalize('NFD'),text.replace('등록','등\u200b록')]){
   inline.data.options[0].value=value
   for(const req of [submitted(value),inline]){
    const result=await (await issue(req)).json()
    assert.deepEqual(result,reference)
    assert.equal(result.data.flags,64)
    assert.deepEqual(result.data.allowed_mentions,{parse:[]})
   }
  }
 }
})

test('question form rejects foreign and malformed submissions and avoids guessing dropped syllables',async()=>{
 const good=submitted('후토')
 for(const bad of [submitted(1),submitted('가'.repeat(181)),{...good,type:2},
   ...[{custom_id:'other'},{components:[]},{components:[...good.data.components,...good.data.components]},
     {components:[{type:18,component:{type:4,custom_id:'other',value:'후토'}}]}]
     .map(fields=>({...good,data:{...good.data,...fields}}))]){
  assert.equal((await issue(bad)).status,400)
 }
 assert.equal((await issue({...good,guild_id:'0'})).status,403)
 assert.equal((await issue(good,0,' ')).status,401)
 assert.match((await (await issue(submitted('후토 등록비 얼마야? ㅠㅠ'))).json()).data.content,/\$4,750/)
 for(const text of ['후토 등ㅗㄱㅣ','ㅎㅜㅌㅗ','\u200b  ','가']){
  const {data}=await (await issue(submitted(text))).json()
  assert.match(data.content,/새 창/)
  assert.equal(data.flags,64)
 }
})
