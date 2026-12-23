import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {QuestionBudget} from './question-budget.mjs'
import {ask,supportedAnswer} from './question.mjs'
import catalog from './generated/catalog.json' with {type:'json'}

const key='test-only',actor='a'.repeat(64),id='111111111111111111',day=86400000
function fixture(t){
 const db=new DatabaseSync(':memory:')
 t.after(()=>db.close())
 const state={storage:{sql:{exec(query,...params){
  const rows=db.prepare(query).all(...params)
  return {toArray:()=>rows,one:()=>{assert.equal(rows.length,1);return rows[0]}}
 }},transactionSync(fn){
  db.exec('BEGIN')
  try{const result=fn();db.exec('COMMIT');return result}
  catch(e){db.exec('ROLLBACK');throw e}
 },sync:async()=>{}}}
 const open=()=>new QuestionBudget(state,{ANTHROPIC_API_KEY:key})
 return {state,db,open,budget:open(),cost:()=>db.prepare('SELECT sum(cost) total FROM daily').get().total}
}
function req(n=0,context='후토'){
 return new Request('https://budget.internal/ask',{method:'POST',body:JSON.stringify({
  id:String(BigInt(id)+BigInt(n)),actor:n.toString(16).padStart(64,'a'),context})})
}
test('only one concurrent request can reserve the last $0.002, even after a restart',async t=>{
 const {budget,db,open,cost}=fixture(t)
 db.prepare('INSERT INTO daily VALUES(?,?)').run(Math.floor(Date.now()/day),29998000)
 let release
 const deferred=new Promise(resolve=>{release=resolve})
 const send=t.mock.method(globalThis,'fetch',async(url,init)=>{
  assert.equal(url,'https://api.anthropic.com/v1/messages')
  assert.equal(init.headers['x-api-key'],key)
  assert.equal(init.redirect,'manual')
  assert.equal(JSON.parse(init.body).thinking.type,'disabled')
  assert.equal(JSON.parse(init.body).max_tokens,1536)
  assert.equal(cost(),30000000)
  await deferred
  return Response.json({model:JSON.parse(init.body).model,usage:{input_tokens:400,output_tokens:80},stop_reason:'end_turn',content:[{type:'text',text:'후토'}]})
 })
 const jobs=Array.from({length:10},(_,i)=>budget.fetch(req(i)).then(r=>r.json()))
 await new Promise(r=>setImmediate(r))
 assert.equal(send.mock.callCount(),1)
 assert.equal(cost(),30000000)
 release()
 const results=await Promise.all(jobs)
 assert.equal(results.filter(x=>x.status==='limit').length,9)
 assert.equal(cost(),29998100)
 assert.equal((await (await open().fetch(req(11))).json()).status,'limit')
 assert.equal(send.mock.callCount(),1)
})
test('no reset on a calendar boundary, old daily totals expire, duplicate and burst protection',t=>{
 const {db,budget,open}=fixture(t)
 const now=Date.UTC(2026,11,31,23,59,59),d=Math.floor(now/day)
 db.prepare('INSERT INTO daily VALUES(?,?)').run(d,30000000)
 assert.equal(budget.reserve(id,actor,now+2000),'limit')
 assert.equal(budget.reserve(id,actor,now+31*day),'limit')
 const later=now+32*day
 assert.equal(budget.reserve(id,actor,later),d+32)
 assert.equal(open().reserve(id,actor,later+600000),'duplicate')
 assert.equal(budget.reserve('2',actor,later+59000),'cooldown')
 for(let n=1;n<=5;n++)assert.equal(budget.reserve(String(n),String(n),later+59000),d+33)
 assert.equal(budget.reserve('6','6',later+59000),'cooldown')
})
test('timeouts, malformed receipts and quota errors never refund ambiguous costs',async t=>{
 const send=t.mock.method(globalThis,'fetch',async()=>{throw Error('timeout')})
 for(const [n,reply] of [null,Response.json({},{status:400}),Response.json({})].entries()){
  const {budget,cost}=fixture(t)
  if(reply)send.mock.mockImplementation(async()=>reply)
  await budget.fetch(req())
  assert.equal(cost(),2000)
  if(n<2)assert.equal((await (await budget.fetch(req(2))).json()).status,'paused')
 }
 assert.equal(send.mock.callCount(),3)
})
test('invalid, oversized, and undurable requests never leave the Worker',async t=>{
 const send=t.mock.method(globalThis,'fetch',async()=>{throw Error('unexpected')})
 const {state,budget}=fixture(t)
 assert.equal((await (await budget.fetch(req(0,'가'.repeat(2000)))).json()).status,'invalid')
 state.storage.sync=async()=>{throw Error('disk')}
 await assert.rejects(budget.fetch(req()),/disk/)
 assert.equal(send.mock.callCount(),0)
})
test('price questions use exact transaction fields without calling the model',()=>{
 const interaction={member:{user:{id}},id,token:'x'.repeat(80),application_id:id}
 const env={ANTHROPIC_API_KEY:key,QUESTION_BUDGET:{}}
 for(const [query,expected] of [['후토 등록비 얼마야?',/등록비 \$4,750 · 미등록 판매가 \$675–\$1,300/],
   ['블랙 위도우 에메루스 등록비',/\$29,900.*\$30,000/],['카약 가격',/등록 불가 · 판매 불가/]]){
  const {type,data}=ask(catalog,query,interaction,env,{waitUntil:()=>assert.fail('unexpected model request')})
  assert.equal(type,4)
  assert.equal(data.flags,64)
  assert.deepEqual(data.allowed_mentions,{parse:[]})
  assert.match(data.content,expected)
  assert.match(data.content,/차량 공략 보기/)
 }
})
test('no raw questions in prompts, no invented price or untrusted URL in private replies',async t=>{
 const send=t.mock.method(globalThis,'fetch',async()=>new Response())
 const ctx={waitUntil:p=>ctx.job=p}
 const interaction={member:{user:{id}},id,token:'x'.repeat(80),application_id:id}
 const env={ANTHROPIC_API_KEY:key,QUESTION_BUDGET:{idFromName:v=>v,get:()=>({fetch:async(_,init)=>{
  const {context}=JSON.parse(init.body)
  assert(!context.includes('후토 어디야')&&!context.includes(id))
  return Response.json({status:'ok',text:'후토는 $999,999입니다.'})
 }})}}
 assert.equal(ask(catalog,'후토 어디야?',interaction,env,ctx).type,5)
 await ctx.job
 const patch=JSON.parse(send.mock.calls[0].arguments[1].body)
 assert.match(patch.content,/\$4,750/)
 assert(!patch.content.includes('999,999'))
 assert.deepEqual(patch.allowed_mentions,{parse:[]})
 assert.equal(ask(catalog,'@everyone https://test.example',interaction,env,ctx).type,4)
 assert.equal(send.mock.callCount(),1)
})

test('equivalent Korean counts, buttons and prices pass, invented prices and links do not',()=>{
 const source='세 곳을 확인한 뒤 PS5에서 L1. 등록비 $4,750, 판매가 $1,300'
 for(const text of ['[PS5] 버튼 L1으로 3곳 확인','등록비는 4750달러예요.','판매가는 $1,300이에요.']){
  assert(supportedAnswer(text,source),text)
 }
 for(const text of ['등록비는 $4예요.','등록비는 $5예요.','등록비 1달러','등록비 $999,999','참고 [링크](https://example.org)']){
  assert.equal(supportedAnswer(text,source),'',text)
 }
})
