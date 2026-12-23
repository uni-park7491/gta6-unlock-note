import {questionContext,evidenceText,detailsFor,fallbackMessage,vehiclePriceMessage} from './question-context.mjs'

const utf8=new TextEncoder()
const snowflake=value=>typeof value==='string'&&/^\d{16,20}$/.test(value)
const intents=[
 [/위치|지도|어디|장소/,'위치와 찾는 방법'],
 [/등록(?!비)|추적기|해제/,'차량 등록 조건과 진행 순서'],
 [/등록비/,'등록 비용을 먼저 안내'],
 [/가격|얼마|판매|시세/,'가격과 거래 가능 여부'],
 [/해금|획득|얻|구하|열려|챕터/,'해금 조건과 얻는 순서'],
 [/패치|지금|버그|글리치|돈복사/,'현재 재현 여부와 주의점'],
 [/저장|사라|유지/,'저장과 유지 조건'],
 [/세팅|조준|드리프트|조작/,'조작과 연습 순서'],
 [/꾸미|튜닝|커스텀|개조/,'변경 장소와 설정 방법']
]
// No raw question or Discord metadata in the model prompt.
function prompt(rows,query){
 const intent=intents.filter(([r])=>r.test(query)).map(([,name])=>name).join(', ')||'핵심 정보와 첫 단계'
 const chapter=query.match(/(?:챕터\s*([1-5])|([1-5])\s*챕터)/)
 const stage=chapter?' · 진행 중인 챕터 '+(chapter[1]||chapter[2]):''
 const brief='질문 유형\n'+intent+stage+'\n공개 자료\n'+evidenceText(rows)
 if(/등록비|판매가|얼마|시세/.test(query)&&rows[0]?.price)return brief
 const detailed=brief+'\n세부 공략 (각 줄 앞의 숫자는 자료 번호)\n'+detailsFor(rows,query)
 return utf8.encode(detailed).length<=3600?detailed:brief
}
const counts={한:1,두:2,세:3,네:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9,열:10}
const numbers=text=>text.normalize('NFKC')
 .replace(/(?:^|\s)(한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)\s*(?=곳|개|대|군데|번|명|차례)/g,(_,word)=>' '+counts[word])
 .replace(/(\d),(?=\d{3}(?:\D|$))/g,'$1')
export function supportedAnswer(text,context){
 if(typeof text!=='string'||text.length<4||text.length>950||
    /[@<>]|https?:|www\.|\.[a-z]{2,}\b/i.test(text.normalize('NFKC')))return ''
 const normalized=numbers(context)
 const seen=new Set(normalized.match(/\d+(?:\.\d+)?/g)||[])
 const claims=numbers(text)
 if((claims.match(/\d+(?:\.\d+)?/g)||[]).some(x=>!seen.has(x)))return ''
 const prices=new Set([...normalized.matchAll(/\$\s*(\d+(?:\.\d+)?)/g)].map(m=>m[1]))
 for(const [,amount,prefix] of claims.matchAll(/(?:\$\s*)?(\d+(?:\.\d+)?)\s*달러|\$\s*(\d+(?:\.\d+)?)/g)){
  if(!prices.has(amount||prefix))return ''
 }
 return text.replace(/[\[\]`*_~|\\]/g,'').trim()
}
function render(result,rows,fallback,context){
 const text=result?.status==='ok'&&supportedAnswer(result.text,context)
 if(text){
  const links=rows.map(r=>'['+r.title.replace(/[\[\]@<>\\]/g,'').slice(0,75)+'](<https://gta6kr.com'+r.path+'>)')
  return '**GTA6 KOREA · Claude 답변**\n'+text+'\n\n**관련 공략**\n'+links.join('\n')
 }
 const notices={
  limit:'AI 사용 한도에 도달했어요.',
  cooldown:'AI 답변은 잠시 후 다시 이용해 주세요.',
  paused:'AI 요청이 일시 중지됐어요.',
  invalid:'참고할 공략이 너무 길어요.',
  ok:'AI 답변을 공략과 대조하기 어려워요.',
  incomplete:'AI 답변이 끝까지 도착하지 않았어요.',
  unavailable:'AI 서비스 연결이 끊어졌어요.',
  rejected:'AI 서비스가 요청을 받지 못했어요. ('+result?.code+')',
  off:'AI 요약이 꺼져 있어요.'
 }
 const notice=notices[result?.status]||'AI 사용 한도를 확인하지 못했어요.'
 return notice+' 대신 관련 공략을 보여드릴게요.\n\n'+fallback.content
}
async function finish(env,{id,member,application_id,token},context,rows,fallback){
 let result
 try{
  const digest=await crypto.subtle.digest('SHA-256',utf8.encode(env.ANTHROPIC_API_KEY+'|'+member.user.id))
  const actor=Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('')
  const ns=env.QUESTION_BUDGET
  const stub=ns.get(ns.idFromName('gta6kr-question-v1'))
  const r=await stub.fetch('https://budget.internal/ask',{method:'POST',body:JSON.stringify({id,actor,context}),signal:AbortSignal.timeout(16000)})
  if(r.ok)result=await r.json()
 }catch{/* Storage failure must never trigger an unmetered model call. */}
 if(result?.status==='duplicate')return
 const content=render(result,rows,fallback,context)
 const url='https://discord.com/api/v10/webhooks/'+application_id+'/'+encodeURIComponent(token)+'/messages/@original'
 const patch=()=>fetch(url,{method:'PATCH',redirect:'manual',signal:AbortSignal.timeout(5000),
  headers:{'content-type':'application/json'},body:JSON.stringify({content,allowed_mentions:{parse:[]}})})
 // A fast fallback may arrive before Discord has processed the deferred ACK.
 const reply=await patch()
 if(reply.status===404){
  await new Promise(resolve=>setTimeout(resolve,650))
  await patch()
 }
}

export function ask(catalog,query,interaction,env,ctx){
 const rows=questionContext(catalog,query)
 // Price ranges and sale restrictions are structured facts. A paraphrase
 // can reverse the sale condition even if every number passes validation.
 if(rows[0]?.vehicle&&rows[0].price&&/가격|등록\s*비|판매가|얼마|시세/.test(query)&&
    !/위치|지도|어디|장소|왜|방법|어떻게|해제|해금|얻는|개조|튜닝/.test(query)){
  return {type:4,data:vehiclePriceMessage(rows[0])}
 }
 const fallback=fallbackMessage(rows)
 if(!rows.length||!env.ANTHROPIC_API_KEY||!env.QUESTION_BUDGET||!ctx?.waitUntil||
    !snowflake(interaction.id)||!snowflake(interaction.member?.user?.id)||
    typeof interaction.token!=='string'||!/^[A-Za-z0-9._-]{20,512}$/.test(interaction.token)){
  return {type:4,data:fallback}
 }
 ctx.waitUntil(finish(env,interaction,prompt(rows,query),rows,fallback).catch(()=>{}))
 return {type:5,data:{flags:64}}
}
