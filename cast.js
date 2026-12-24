/* Use the same IDs for the directory, relationship chart, story links and static pages. */
;(() => {
 'use strict'
 const {people,links}=window.GTACast
 const byId=new Map(people.map(p=>[p.id,p]))
 const missions=new Map(D.story.map(g=>[g.id,g]))
 const key=p=>'world-person-'+p.id
 const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const norm=s=>s.normalize('NFC').toLowerCase().replace(/é/g,'e').replace(/[\s·’'.-]/g,'')
 const label=p=>[p.name,p.en,p.aliases,p.role,p.actor].filter(Boolean).join(' ')
 const anchor=(p,content)=>`<a href="#${key(p)}">${content}</a>`
 const portrait=(p,first=false,face=false)=>`<img src="${e(face&&p.face||p.src)}" alt="" referrerpolicy="no-referrer" decoding="async"${first?'':' loading="lazy"'}>`
 const switcher=`<a class="cb-jump" href="#world-relations">인물 관계도 보기 <span aria-hidden="true">→</span></a>`
 const directory=`<div class="cb-tools" hidden><label><span class="cb-lens" aria-hidden="true"></span><input type="search" aria-label="인물 찾기" placeholder="이름, 배우, 역할 검색" autocomplete="off" spellcheck="false"></label><output aria-live="polite"></output></div>
  <div class="cb-grid">${people.map((p,i)=>`<div data-cast="${p.id}">${anchor(p,`<span class="wg-image">${portrait(p,i<4)}</span><small>${e(p.role)}</small><strong>${e(p.name)}</strong><span lang="en">${e(p.en)}</span>`)}</div>`).join('')}</div>
  <p hidden class="cb-empty">검색한 인물이 없어요. 성이나 이름만 입력해 보세요.</p>`
 const connections=p=>links.filter(([a,b])=>a===p.id||b===p.id)
 // Reveal an edge only when the reader chooses to see its story chapter.
 function chart(p,chapter){
  const edges=connections(p)
  const shown=edges.filter(row=>row[4]<=chapter)
  const later=edges.filter(row=>row[4]>chapter)
  const next=Math.min(...later.map(row=>row[4]))
  const node=other=>`<span class="cb-avatar">${portrait(other,false,true)}</span><b>${e(other.name)}</b>`
  return `<div class="cb-graph">
    <div class="cb-focus">${anchor(p,`<span class="wg-image">${portrait(p,true)}</span><strong>${e(p.name)}</strong><small>${e(p.role)}</small>`)}</div>
    <div class="cb-branches">${shown.map(([a,b,relation,context,n])=>{
     const other=byId.get(a===p.id?b:a)
     return `<div class="cb-branch">${anchor(other,`${node(other)}<em>${e(relation)}</em><span>${n?n+'챕터 · ':''}${e(context)}</span>`)}</div>`
    }).join('')}${later.length?`<div class="cb-branch cb-locked" data-next="${next}"><p>${next}챕터부터 관계 ${later.length}개가 더 있어요</p></div>`:''}</div>
   </div>`
 }
 function diagram(p){
  return `<div class="cb-chart" data-center="${p.id}">
    <div class="cb-pickers" hidden>
     <label>중심 인물<select data-person>${people.map(person=>`<option value="${person.id}"${p===person?' selected':''}>${e(person.name)}</option>`).join('')}</select></label>
     <label>스포일러 범위<select data-chapter><option value="0">기본 관계만</option>${[1,2,3,4,5].map(n=>`<option value="${n}">${n}챕터까지</option>`).join('')}</select></label>
    </div>
    <div class="cb-result" aria-live="polite">${chart(p,0)}</div>
   </div>`
 }
 function profile(p,photo){
  const who={jason:'제이슨',lucia:'루시아'}[p.id]
  const items=p.missions.map(id=>missions.get(id))
  const related=items.map(g=>{
   const shot=window.StoryPhotos.get(g.id)
   return `<a href="#${g.id}"><img src="${e(shot.src)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"><span><small>${g.chapter}챕터 · ${e(g.kind)}</small><b>${e(g.title)}</b></span><span aria-hidden="true">→</span></a>`
  }).join('')
  return `<div class="cb-header"><div>${photo(p,0)}${p.caption?`<small>${e(p.caption)}</small>`:''}</div>
    <div><div class="cb-role">${e(p.role)}</div><h1>${e(p.name)}</h1><span lang="en">${e(p.en)}</span><p>${e(p.intro)}</p>
    ${p.actor?`<div class="cb-actor"><span>배우</span> ${e(p.actor)}</div>`:''}
    ${who?`<div class="wg-links"><button type="button" data-act="worldStyle:${who}" hidden>${who} 스타일 보기 →</button></div>`:''}</div>
   </div>
   <section class="cb-bio"><h2>어떤 인물인가요?</h2><p>${e(p.personality)}</p></section>
   <section class="cb-bio"><h2>인물 관계도</h2>${diagram(p)}</section>
   <details class="cb-plot"><summary>스토리와 관련 임무 <small>스포일러 포함</small></summary><p>${e(p.story)}</p>
    <div class="cb-missions">${related}</div>
   </details>
   <footer class="cb-source"><b>참고 자료</b>${p.sources.map(([name,url])=>`<a target="_blank" rel="noopener noreferrer" href="${e(url)}">${e(name)} ↗</a>`).join('')}</footer>
   <a class="cb-jump" href="#world-characters">등장인물 전체 보기 →</a>`
 }
 function pages(nav,photo){
  const page=(id,path,title,description,keywords,content)=>({
   id,path:'/world/'+path,title,description,keywords,section:'세계관',
   html:`<article class="learn world-guide cb-book">${nav(id==='world-relations'?id:'world-characters')}${content}</article>`
  })
  const lead=(title,text,cta='')=>`<div class="lr-lead cb-lead"><div><h1>${title}</h1><p>${text}</p></div>${cta}</div>`
  const intro='사진을 누르면 그 인물의 배경과 주변 인물, 관련 임무를 볼 수 있어요.'
  const how='중심 인물을 고르고, 완료한 챕터까지만 관계를 펼쳐 보세요. 이름을 누르면 인물 소개가 열려요.'
  return [
   page('world-characters','characters','GTA6 등장인물',intro,'인물 도감 캐릭터 출연진 성우 배우',lead('등장인물',intro,switcher)+directory),
   page('world-relations','relationships','GTA6 인물 관계도',how,'등장인물관계도 캐릭터 관계 '+people.map(p=>p.name).join(' '),lead('인물 관계도',how)+diagram(byId.get('jason'))),
   ...people.map(p=>page(key(p),'characters/'+p.id,p.name+' · '+p.en,p.intro,label(p),profile(p,photo)))
  ]
 }
 function matches(id,words,normalize){
  const p=byId.get(id.slice(13))
  const tokens=label(p).split(/\s+/).map(normalize).filter(Boolean)
  return words.every(w=>tokens.some(t=>t.includes(w))||(!/[a-z]/.test(w)&&normalize(label(p)).includes(w))||normalize(p.en)===w)
 }
 function mount(article,{S,checkpoint,urlFor}){
  const tools=article.querySelector('.cb-tools')
  if(tools){
   tools.hidden=false
   const field=tools.querySelector('input')
   const cards=article.querySelectorAll('[data-cast]')
   const filter=()=>{
    const q=norm(field.value)
    let count=0
    for(const card of cards){
     card.hidden=!norm(label(byId.get(card.dataset.cast))).includes(q)
     if(!card.hidden)count++
    }
    article.querySelector('output').textContent=count+' / '+people.length
    article.querySelector('.cb-empty').hidden=!!count
   }
   field.value=S.castSearch||''
   field.oninput=()=>{S.castSearch=field.value;filter();checkpoint()}
   filter()
  }
  const map=article.querySelector('.cb-chart')
  if(!map)return
  const person=map.querySelector('[data-person]'),chapter=map.querySelector('[data-chapter]'),area=map.querySelector('.cb-result')
  map.querySelector('.cb-pickers').hidden=false
  if(byId.has(S.castCenter))person.value=S.castCenter
  if(S.castLimit)chapter.value=S.castLimit
  const reveal=()=>{
   const locked=area.querySelector('.cb-locked')
   if(!locked)return
   const button=document.createElement('button')
   button.type='button'
   button.innerHTML=locked.dataset.next+'챕터 관계 열기 · 스포일러 포함 <span aria-hidden="true">＋</span>'
   button.onclick=()=>{
    chapter.value=locked.dataset.next
    map.onchange()
    chapter.focus({preventScroll:true})
   }
   locked.append(button)
  }
  const update=()=>{
   area.innerHTML=chart(byId.get(person.value),+chapter.value)
   reveal()
   for(const link of area.querySelectorAll('a[href^="#"]')){
    link.dataset.go=link.getAttribute('href').slice(1)
    link.href=urlFor(link.dataset.go)
   }
  }
  map.onchange=()=>{
   S.castCenter=person.value
   S.castLimit=chapter.value
   update()
   checkpoint()
  }
  if(S.castCenter||S.castLimit)update()
  else reveal()
 }
 function inStory(g,go){
  const related=people.filter(p=>p.missions.includes(g.id))
  if(!related.length)return ''
  return `<div class="cb-cameos">${related.map(p=>go(key(p),`${portrait(p,false,true)}${e(p.name)}`)).join('')}</div>`
 }
 function scene(g){
  const shot=window.StoryPhotos.get(g.id)
  if(!shot)return ''
  return `<figure class="gp-shot story-scene">${window.GuidePhotos.image(shot.src,shot.caption)}<figcaption><a href="${e(shot.url)}" target="_blank" rel="noopener noreferrer">${e(shot.caption)} ↗</a></figcaption></figure>`
 }
 function summary(n){
  const shot=window.StoryPhotos.get(D.story.find(g=>g.chapter===n&&g.kind==='메인')?.id)
  return shot?`<a target="_blank" rel="noopener noreferrer" href="${e(shot.url)}"><img class="story-summary" alt="${e(shot.caption)}" src="${e(shot.src)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.hidden=true"></a>`:''
 }
 window.CastBook={pages,matches,mount,inStory,scene,summary,byId}
})()
