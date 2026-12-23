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
