// 추출 결과는 제안일 뿐이며 사용자 확인 전에는 저장하지 않는다.
function matchProgress(raw,story){
 const text=String(raw||'').slice(0,12000).normalize('NFKC')
 const norm=s=>s.toLowerCase().replace(/[^가-힣a-z0-9]/g,'')
 const lines=text.split(/[\n\r|]/).filter(s=>s.trim()).slice(0,160)
 const percent=s=>[...s.matchAll(/(?:^|[^0-9.,])(100(?:[.,]0{1,2})?|[0-9]{1,2}(?:[.,]\d{1,2})?)\s*%/g)].map(m=>Number(m[1].replace(',','.')))
 const chapters=[...text.matchAll(/(?:chapter|chap\.?|챕\s*터|챕\s*터\s*제)\s*[:.\-]?\s*0?([1-5])(?!\d)|(?:^|[^0-9])([1-5])\s*(?:장|챕\s*터)(?:\s|$|[.:])/gim)].map(m=>+(m[1]||m[2]))
 const one=arr=>new Set(arr).size===1?arr[0]:null
 const candidates=new Map()
 for(const row of lines){
  const clean=norm(row.replace(/\(?\s*\d+(?:[.,]\d+)?\s*%\s*\)?/g,''))
  const exact=[]
  for(const m of story){
   for(const k of [norm(m.title),norm(m.en)]){
    if(!k||!clean.includes(k))continue
    if(k.length<3&&clean!==k&&!percent(row).length)continue
    exact.push([k,m])
   }
  }
  for(const [k,m] of exact){
   if(exact.some(([long])=>long!==k&&long.includes(k)))continue
   const old=candidates.get(m.id)
   const p=one(percent(row))
   if(!old)candidates.set(m.id,{id:m.id,chapter:m.chapter,pct:p})
   else if(old.pct!==p)old.pct=null
  }
 }
 const list=Array.from(candidates.values())
 const lone=list.length===1?list[0]:null
 const chapter=one(chapters)
 const inconsistent=!!(lone&&chapter&&lone.chapter!==chapter)
 const pct=one(percent(text))
 return {list,id:!inconsistent&&lone?lone.id:'',chapter:inconsistent?null:(lone?.chapter||chapter),pct:!inconsistent&&lone&&lone.pct===pct?pct:null,inconsistent}
}
if(typeof module==='object')module.exports=matchProgress
