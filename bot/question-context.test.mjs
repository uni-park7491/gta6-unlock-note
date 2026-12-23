import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {questionContext,evidenceText,detailsFor,fallbackMessage} from './question-context.mjs'

const catalog=JSON.parse(readFileSync(new URL('./generated/catalog.json',import.meta.url),'utf8'))
const ask=q=>questionContext(catalog,q)
const allRows=new Set([...catalog.guides,...catalog.pins])

test('Korean questions retain the subject, normalize aliases and use only existing public records',()=>{
 for(const [q,path] of [
  ['고급추적기 해제 어떻게 해?','/guide/g-advanced-tracker'],
  ['고급 추적기는 어떻게 해제하나요?','/guide/g-advanced-tracker'],
  ['후토 가격 얼마야?','/vehicles/ride-karin-futo'],
  ['후토 드리프트 하는 법','/tips/drift'],
  ['크레인 돈복사 지금도 돼?','/bugs/money'],
  ['제이슨 펠터 어떻게 얻어?','/outfits/tactical'],
  ['펠터 저장 방법 알려줘','/bugs/outfits'],
  ['DSLR 어디서 구할 수 있어요?','/guide/dslr-camera'],
  ['GTA 6 사진기 위치 알려줘','/guide/dslr-camera'],
  ['카메라는 어디서 얻어?'.normalize('NFD'),'/guide/dslr-camera'],
  ['브렐한테 사냥감 어떻게 팔아?','/guide/hunting'],
  ['사냥터 추천해줘','/guide/hunting-areas'],
  ['카약은 어디서 찾아?','/vehicles/ride-crest-kayak'],
  ['햄릿 경찰서 어디야?','/map?focus=map-police-station-008']
 ]){
  const rows=ask(q)
  assert.equal(rows[0]?.path,path,q)
  assert(rows.length<=3&&rows.every(r=>allRows.has(r)))
 }
})

test('registration questions include the prerequisite while vehicle variants retain separate prices',()=>{
 const rows=ask('4챕터인데 에메루스 등록 안 돼')
 assert.deepEqual(rows.map(r=>r.id),['ride-progen-emerus','g-advanced-tracker'])
 const text=evidenceText(rows)
 for(const term of ['베이사이드','등록비 $59,900','미등록 판매가 $19,900','4챕터','데일 맘바','후속 전화',rows[0].hint,rows[1].summary])
  assert(text.includes(term),term)
 assert.doesNotMatch(text,/블랙 위도우|\$29,900|https?:|\.jpg/)
 assert.doesNotMatch(evidenceText(ask('고급추적기 등록비 얼마야?')),/\$/)
 const variant=evidenceText(ask('블랙 위도우 에메루스 등록비'))
 assert.match(variant,/\$29,900.*\$30,000/)
 assert.doesNotMatch(variant,/\$59,900/)
 const futo=evidenceText(ask('후토 가격 얼마야?'))
 assert.match(futo,/\$4,750.*\$675–\$1,300/)
 assert.match(futo,/일반형 후토 기준/)
 const kayak=evidenceText(ask('카약'))
 assert.match(kayak,/등록 불가.*판매 불가/)
 assert.doesNotMatch(kayak,/\$0/)
})

test('conversational requests separate earning money from glitch reports and keep the requested subject',()=>{
 for(const [id,queries] of [
  ['g-advanced-tracker',['고급 추적기 차량은 어떻게 등록해?', '고급추적기 차량 등록하는 방법']],
  ['page-money',['돈 어떻게 벌어?', '초보자 돈 버는 법', '뉴비인데 돈을 어떻게 벌어요?', '돈을 어떻게 벌 수 있어?']],
  ['page-bugs-money',['돈복사 버그 막혔어?', '크레인 돈복사 막혔나요?', '타워크레인 돈복사 막힌 거야?']],
  ['page-tips-drift',['드리프트 잘 하는 법 알려줘', '드리프트 잘하는 법']],
  ['ride-crest-kayak',['카약 타려면 어디로 가야 해?', '카약 타고 싶은데 어디로 가야 돼요?']]
 ])for(const query of queries)assert.equal(ask(query)[0]?.id,id,query)
 for(const query of ['잘 하는 법 알려줘','어디로 가야 해?','없는직업XYZ로 돈 어떻게 벌어?'])
  assert.deepEqual(ask(query),[],query)
})

test('missing or untrusted questions return no evidence and are not echoed to Discord',()=>{
 for(const q of [null,{},'', '안녕', '어떻게 해?', '지금도 돼?', '마법사유니콘7000 얻는 방법', '에메루스 @everyone', 'http://example.org', 'A'.repeat(301)]){
  assert.deepEqual(ask(q),[])
 }
 const data=fallbackMessage([])
 assert.match(data.content,/찾지 못했어요/)
 assert.doesNotMatch(data.content,/everyone|example\.org|유니콘/)
 assert.equal(evidenceText([]),'')
})

test('replies are private, link only to the guide site, and omit spoilers and non-display fields',()=>{
 const original=ask('헬스장 어디야?')
 assert.equal(original.length,3)
 const hidden={...original[0],title:'비공개 항목'}
 const unsafe=[{...hidden,spoiler:true},{...hidden,unknown:true},{...hidden,path:'//example.org'},{...hidden,path:'/../test'}]
 assert.equal(evidenceText(unsafe),'')
 const rows=[...unsafe,...original.map(r=>({...r,summary:'@everyone [링크](https://example.org) evil.dev '+'가'.repeat(850),secret:'internal-secret'})),hidden]
 const msg=fallbackMessage(rows)
 assert.equal(msg.flags,64)
 assert.deepEqual(msg.allowed_mentions,{parse:[]})
 assert(msg.content.length<1600)
 assert.deepEqual(msg.content.match(/https?:\/\/\S+/g),original.map(r=>'https://gta6kr.com'+r.path))
 assert.doesNotMatch(msg.content+evidenceText(rows),/example\.org|evil\.dev|@everyone|비공개 항목|internal-secret/)
})

test('model context includes actual public steps, bounded and without raw query text',()=>{
 for(const [q,phrase] of [['DSLR 어디서 얻어?',/피크닉 테이블/],['드리프트 하는 법',/스틱/],['고급 추적기 해제',/키 클로너/]]){
  const rows=ask(q)
  const info=detailsFor(rows,'PRIVATE_STRING '+q)
  assert.match(info,phrase)
  assert.doesNotMatch(info,/PRIVATE_STRING|https?:|@everyone/)
  assert(Buffer.byteLength(info)<=2080)
  assert.equal(detailsFor(rows.map(r=>({...r,spoiler:true})),q),'')
 }
})
