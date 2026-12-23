// Used by the interactive results, the detail dialog and static ranking pages.
window.VehicleRanks=(()=>{
 const {vehicles,period}=window.RANK_DATA
 const types={car:'자동차',bike:'오토바이'}
 const modes={stock:'순정',full:'풀튜닝',rating:'선호도'}
 const metrics={speed:'속도',offroad:'오프로드',strength:'내구성'}
 const fields={speed:'speed',offroad:'offroadRating',strength:'strength',rating:'rating'}
 const minVotes=10
 const format=(key,score)=>key==='offroad'?String(score):score.toFixed(1)
 const fieldName=key=>key==='offroad'?'오프로드 레이팅':metrics[key]||modes.rating
 const model=v=>D.vehicles.models[D.vehicles.index[v.guide]]
 const slots={road:'도로 풀튜닝',offroad:'오프로드 풀튜닝'}

 // A verified partial upgrade, personal build or a similarly named variant is not a max build.
 const builds=new Map()
 for(const v of vehicles){
  const c=model(v),pair={}
  if(c&&c.en===v.en&&c.tuningSlug===v.slug){
   for(const slot of Object.keys(slots)){
    const b=window.Tuning.verified(c,c[slot])
    if(b)pair[slot]=b
   }
  }
  builds.set(v.slug,pair)
 }
 function pick(v,key){
  const {road,offroad}=builds.get(v.slug)
  if(key==='speed')return 'road'
  if(key==='offroad')return 'offroad'
  return (offroad?.strength??-1)>(road?.strength??-1)?'offroad':'road'
 }
 function table(list,mode,key){
  const field=fields[key],result=[]
  for(const v of list){
   if(key==='rating'&&!(v.votes>=minVotes))continue
   const slot=mode==='full'?pick(v,key):null
   const build=slot?builds.get(v.slug)[slot]:v
   const score=build?.[field]
   if(Number.isFinite(score))result.push({v,slot,score,base:v[field],build})
  }
  result.sort((a,b)=>b.score-a.score||
   (key==='rating'?b.v.votes-a.v.votes:key==='strength'?b.build.speed-a.build.speed:0)||
   a.v.model.localeCompare(b.v.model,'ko')||a.v.slug.localeCompare(b.v.slug))
  result.forEach((r,i)=>{
   const same=result[i-1]?.score===r.score
   r.place=same?result[i-1].place:i+1
   r.tied=same||result[i+1]?.score===r.score
  })
  return result
 }
 function id(type,mode,key){
  if(mode==='rating')return 'rankings-'+type+'-rating'
  if(type==='car'&&mode==='stock'&&key==='speed')return 'rankings'
  return 'rankings-'+type+'-'+key+(mode==='full'?'-full':'')
 }
 const views=new Map()
 for(const type of Object.keys(types)){
  const all=vehicles.filter(v=>v.category===type)
  for(const mode of Object.keys(modes)){
   for(const key of mode==='rating'?['rating']:Object.keys(metrics)){
    const rows=table(all,mode,key),code=id(type,mode,key)
    const title=types[type]+' '+modes[mode]+(key==='rating'?'':' '+fieldName(key))+' 순위'
    const path=code==='rankings'?'/rankings':'/rankings/'+type+'/'+mode+(key==='rating'?'':'/'+key)
    views.set(code,{code,path,title,type,mode,key,rows,total:all.length,bySlug:new Map(rows.map(row=>[row.v.slug,row]))})
   }
  }
 }
 const view=(type,mode,key)=>views.get(id(type,mode,key))
 // Off-road is a composite rating. Share one bar scale across stock and tuned results.
 const offroadMax=Math.max(...Array.from(views.values()).filter(t=>t.key==='offroad').map(t=>t.rows[0]?.score||1))
 function intro({type,mode,key,total,rows}){
  if(mode==='rating')return 'GTABase 평점 5점 만점 · '+minVotes+'표 이상 '+rows.length+'종 · '+period+' 기준'
  const count=types[type]+' '+total+'종'
  const group=mode==='full'?count+' 중 '+rows.length+'종 확인':count
  if(key==='strength'&&rows.length>1&&rows[0].score===rows.at(-1).score){
   return group+' · 모두 내구성 '+format(key,rows[0].score)+'점으로 공동 1위예요. 동점 차량은 속도순으로 표시해요.'
  }
  const rule=mode==='full'?{
   speed:'도로용 풀튜닝의 속도를 10점 만점으로 비교해요.',
   offroad:'오프로드용 부품 조합의 종합 레이팅이에요.',
   strength:'도로·오프로드 풀튜닝 중 확인된 내구성이 높은 쪽을 써요.'
  }[key]:{
   speed:'게임 내 속도를 10점 만점으로 비교해요.',
   offroad:'게임에 표시되는 오프로드 레이팅(비포장 종합 점수)이에요.',
   strength:'게임 내 내구성을 10점 만점으로 비교해요.'
  }[key]
  return group+' · '+rule
 }
 return {types,modes,slots,metrics,vehicles,views,view,builds,offroadMax,format,fieldName,intro,minVotes}
})()
