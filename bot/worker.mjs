// Only Discord interactions reach this handler. No bot token or Discord user data is stored here.
import {ask} from './question.mjs'
export {QuestionBudget} from './question-budget.mjs'
import catalog from './generated/catalog.json' with {type:'json'}
import {answer,suggest} from './search.mjs'
const route='/api/discord/interactions'
const maxSize=128*1024
const hex=raw=>Uint8Array.from(raw.match(/../g),part=>parseInt(part,16))
const response=(type,data)=>Response.json({type,data},{headers:{'Cache-Control':'no-store'}})
const invalid=status=>new Response(null,{status,headers:{'Cache-Control':'no-store'}})
async function discord(request,env,ctx){
 if(request.method!=='POST')return new Response(null,{status:405,headers:{Allow:'POST'}})
 const {DISCORD_PUBLIC_KEY:key,DISCORD_APPLICATION_ID:app,DISCORD_GUILD_ID:guild}=env
 if(!/^[0-9a-f]{64}$/i.test(key)||!/^\d{16,20}$/.test(app)||!/^\d{16,20}$/.test(guild))return invalid(503)
 const signature=request.headers.get('x-signature-ed25519')
 const timestamp=request.headers.get('x-signature-timestamp')
 if(!/^[0-9a-f]{128}$/i.test(signature)||!/^\d{10}$/.test(timestamp)||Math.abs(Date.now()/1000-Number(timestamp))>300)return invalid(401)
 if(Number(request.headers.get('content-length'))>maxSize)return invalid(413)
 const payload=new Uint8Array(maxSize+timestamp.length)
 payload.set(new TextEncoder().encode(timestamp))
 let end=timestamp.length
 if(!request.body)return invalid(401)
 for await(const chunk of request.body){
  if(end+chunk.length>payload.length)return invalid(413)
  payload.set(chunk,end)
  end+=chunk.length
 }
 const publicKey=await crypto.subtle.importKey('raw',hex(key),'Ed25519',false,['verify'])
 if(!await crypto.subtle.verify('Ed25519',publicKey,hex(signature),payload.subarray(0,end)))return invalid(401)
 let interaction
 try{interaction=JSON.parse(new TextDecoder().decode(payload.subarray(timestamp.length,end)))}catch{return invalid(400)}
 if(interaction?.type===1)return response(1)
 if(interaction?.application_id!==app||interaction?.guild_id!==guild)return invalid(403)
 const {name,options}=interaction.data||{}
 if(!Array.isArray(options))return invalid(400)
 if(name==='질문'){
  const [item]=options
  if(interaction.type!==2||interaction.data.type!==1||options.length!==1||item?.type!==3||item.name!=='내용'||typeof item.value!=='string')return invalid(400)
  const query=item.value.trim()
  if(Array.from(query).length<2||Array.from(item.value).length>180)return invalid(400)
  const result=ask(catalog,query,interaction,env,ctx)
  return response(result.type,result.data)
 }
 const query=options.find(o=>o.name==='검색어'&&o.type===3)?.value
 if(!['공략','차량','지도'].includes(name)||typeof query!=='string'||Array.from(query).length>80)return invalid(400)
 if(interaction.type===4)return response(8,{choices:suggest(catalog,name,query)})
 if(interaction.type!==2)return invalid(400)
 return response(4,{...answer(catalog,name,query),flags:64,allowed_mentions:{parse:[]}})
}
export default {
 async fetch(request,env,ctx){
  if(new URL(request.url).pathname!==route)return env.ASSETS.fetch(request)
  return discord(request,env,ctx)
 }
}
