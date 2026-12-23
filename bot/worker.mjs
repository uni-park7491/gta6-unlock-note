// Only Discord interactions reach this handler. No bot token or Discord user data is stored here.
import {ask} from './question.mjs'
import {questionText} from './question-context.mjs'
export {QuestionBudget} from './question-budget.mjs'
import catalog from './generated/catalog.json' with {type:'json'}
import {answer,suggest} from './search.mjs'
const route='/api/discord/interactions'
const maxSize=128*1024
const hex=raw=>Uint8Array.from(raw.match(/../g),part=>parseInt(part,16))
const response=(type,data)=>Response.json({type,data},{headers:{'Cache-Control':'no-store'}})
const invalid=status=>new Response(null,{status,headers:{'Cache-Control':'no-store'}})
const formId='gta6kr:question:v1'
const fieldId='question'
function questionForm(){
 // Validate the two-character minimum on submit. Live length errors
 // can redraw Discord's text area while the first syllable is composing.
 return response(9,{custom_id:formId,title:'GTA6 KOREA · 공략 질문',components:[
  {type:18,label:'궁금한 점을 적어 주세요 (2~180자)',description:'한글이 깨지면 붙여넣어 보세요. 개인 정보는 적지 마세요. Claude에는 공개 공략과 질문 유형만 보내요.',
   component:{type:4,custom_id:fieldId,style:2,placeholder:'예) 후토 등록비 얼마야?',required:true,max_length:180}}
 ]})
}
function submitQuestion(value,interaction,env,ctx){
 if(typeof value!=='string'||Array.from(value).length>180)return invalid(400)
 const query=questionText(value)
 // Lost keystrokes cannot be reliably inferred from uncombined vowels.
 const words=query.replace(/[ㅜㅠ]+/gu,'')
 if(Array.from(query).length<2||/[ㅏ-ㅣ\u1161-\u1175]/u.test(words)||/[ㄱ-ㅎ][ㅜㅠ]/u.test(query)){
  return response(4,{content:'한글이 깨졌거나 질문이 너무 짧아요. /질문만 실행한 뒤 새 창에 두 글자 이상 적어 주세요.',flags:64,allowed_mentions:{parse:[]}})
 }
 const result=ask(catalog,query,interaction,env,ctx)
 return response(result.type,result.data)
}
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
 const {name,options,custom_id,components}=interaction.data||{}
 if(interaction.type===5){
  if(custom_id!==formId||!Array.isArray(components)||components.length!==1||components[0]?.type!==18)return invalid(400)
  const field=components[0].component
  if(field?.type!==4||field.custom_id!==fieldId)return invalid(400)
  return submitQuestion(field.value,interaction,env,ctx)
 }
 if(name==='질문'){
  if(interaction.type!==2||interaction.data.type!==1)return invalid(400)
  if(options===undefined||(Array.isArray(options)&&!options.length))return questionForm()
  if(!Array.isArray(options)||options.length!==1)return invalid(400)
  const [item]=options
  if(item?.type!==3||item.name!=='내용')return invalid(400)
  return submitQuestion(item.value,interaction,env,ctx)
 }
 if(!Array.isArray(options))return invalid(400)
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
