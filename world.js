/* World pages use the same markup in the app and the static, shareable documents. */
;(() => {
 'use strict'
 const {characters,regions,videos,history,stills}=window.GTA_WORLD
 const pages=[]
 const nav={world:'둘러보기','world-characters':'등장인물','world-regions':'지역','world-vice-city':'바이스 시티','world-videos':'영상'}
 const external=' target="_blank" rel="noopener noreferrer"'
 const esc=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
 const large=src=>src.replace(/imwidth=\d+/,'imwidth=1920')
 const image=(item,first=false)=>'<img width="960" height="540" alt="'+esc(item.name)+'" src="'+esc(item.src)+'" referrerpolicy="no-referrer" decoding="async" '+(first?'fetchpriority="high"':'loading="lazy"')+'>'
 const arrow='<span aria-hidden="true"> ↗</span>'
 const official=(item,label)=>'<a href="'+esc(item.url)+'"'+external+' aria-label="'+esc(item.name+' '+label+' (새 창)')+'">'+label+arrow+'</a>'
 const mapButton=zone=>'<button type="button" data-act="worldZone:'+zone+'" aria-label="'+zone+' 지도에서 보기" hidden>지도에서 보기</button>'
 const photo=(item,i)=>'<a class="wg-image" data-world-photo href="'+esc(large(item.src))+'"'+external+' aria-label="'+esc(item.name)+' 사진 확대">'+image(item,i===0)+'<span class="wg-expand" aria-hidden="true"></span></a>'
 const subnav=id=>'<div role="navigation" class="lr-nav" aria-label="GTA6 세계">'+Object.entries(nav).map(([key,name])=>key===id?'<strong aria-current="page">'+name+'</strong>':'<a href="#'+key+'">'+name+'</a>').join('')+'</div>'
 function add(id,title,description,body){
  const lead=id==='world'?'':'<div class="lr-lead"><h1>'+title+'</h1><p>'+description+'</p></div>'
  const html='<article class="learn world-guide">'+subnav(id)+lead+body+
   '<footer class="wg-footer"><span>Rockstar Games 공식 미디어</span><a href="https://www.rockstargames.com/VI/media/screenshots"'+external+'>스크린샷 전체 보기'+arrow+'</a></footer></article>'
  const terms={
   world:'세계관 공식 스틸컷 스크린샷 갤러리 사진',
   'world-characters':characters.map(x=>x.name+' '+x.en).join(' '),
   'world-regions':regions.map(x=>x.name+' '+x.en).join(' '),
   'world-videos':'예고편 공식 영상 트레일러 게임플레이 유튜브',
   'world-vice-city':'바이스 시티 역사 세계관 1984 1986 토미 빅 밴스'
  }
  pages.push({id,keywords:'세계관 '+terms[id],section:'세계관',path:id==='world'?'/world':'/world/'+id.slice(6),title,description,html})
 }
 const title='리오나이다 둘러보기'
 const intro='제이슨과 루시아가 만나는 사람들부터 바이스 시티의 어제와 오늘까지, 공식 사진과 영상으로 만나요.'
 const cover={...stills[0],src:stills[0].src.replace('imwidth=960','imwidth=1600')}
 const highlights=[
  ['world-characters','두 주인공의 주변 인물',characters[1]],
  ['world-regions','섬과 습지부터 북쪽 산길까지',regions[1]],
  ['world-vice-city','1984년부터 오늘날까지',regions[0]],
  ['world-videos','트레일러와 게임플레이',videos[0]]
 ]
 add('world',title,intro,
  '<div class="wg-cover">'+image(cover,true)+'<div><h1>'+title+'</h1><p>'+intro+'</p><a data-world-photo href="'+esc(large(cover.src))+'"'+external+'>공식 스틸컷 '+stills.length+'장 보기<span aria-hidden="true">→</span></a></div></div>'+
  '<div class="wg-highlights">'+highlights.map(([id,line,item])=>'<a href="#'+id+'"><span class="wg-image">'+image(item)+'</span><span><strong>'+nav[id]+'</strong><small>'+line+'</small></span></a>').join('')+'</div>'+
  '<section class="wg-gallery"><h2>GTA6 공식 스틸컷</h2><div>'+stills.slice(1).map((item,i)=>photo(item,i+1)).join('')+'</div></section>')
 // Use the guide IDs so the public document and in-app navigation agree.
 const missions={
  'Cal Hampton':['story-unwanted-attention','1챕터 · 관심은 꺼 줘'],
  'Boobie Ike':['story-boobie-time','3챕터 · 부비 타임'],
  'Dre’Quan Priest':['story-dealers-choice','3챕터 · 딜러의 선택'],
  'Real Dimez':['story-cooties','3챕터 · 쿠티스'],
  'Raul Bautista':['story-first-impressions','3챕터 · 첫인상'],
  'Brian Heder':['story-lab-fees','1챕터 · 제조실 비용']
 }
 const related=item=>{
  const mission=missions[item.en]
  if(mission)return '<a class="wg-quest" href="#'+mission[0]+'">'+mission[1]+' →</a>'
  const person={'Jason Duval':'제이슨','Lucia Caminos':'루시아'}[item.en]
  return person?'<button type="button" data-act="worldStyle:'+person+'" hidden>'+person+' 스타일 보기</button>':''
 }
 function profiles(items,places=false){
  return '<div class="wg-grid">'+items.map((item,i)=>{
   const zone=item.name==='마운트 칼라가 내셔널 파크'?'칼라가산':item.name
   return '<section class="wg-entry">'+photo(item,i)+'<div class="wg-copy"><span class="wg-en" lang="en">'+item.en+'</span><h2>'+item.name+'</h2><p>'+item.summary+'</p><div class="wg-links">'+
    (places?mapButton(zone):related(item))+official(item,places?'공식 지역 소개':'공식 인물 소개')+'</div></div></section>'
  }).join('')+'</div>'
 }
 add('world-characters','GTA6 등장인물','제이슨과 브라이언은 왜 함께 일할까요? 키스의 조선소와 바이스 시티의 음악계를 오가며 인물들의 관계를 살펴보세요.',profiles(characters))
 add('world-regions','리오나이다의 여섯 지역','여행을 시작하고 싶은 곳을 골라 보세요. 지도에서 주변 공략과 수집품 위치를 바로 확인할 수 있어요.',profiles(regions,true))
 const eras=['2006년 출시','2002년 출시','2026년 출시']
 add('world-vice-city','바이스 시티의 어제와 오늘','게임 속 시간을 따라 세 작품을 살펴보세요. 1980년대 두 작품은 이야기가 이어져요. GTA VI는 같은 이름의 도시를 새로운 세계관에서 다시 그렸어요.',
  '<div class="wg-history">'+history.map((item,i)=>{
   const [era,game]=item.name.split(' · ')
   return '<section class="wg-entry">'+photo(item,i)+'<div class="wg-copy"><span class="wg-era">'+era+'</span><h2>'+game+'</h2><span class="wg-release">'+eras[i]+'</span><p>'+item.summary+'</p><div class="wg-links">'+
    (i===2?mapButton('바이스 시티'):'')+official(item,i===2?'공식 지역 소개':'공식 게임 소개')+'</div></div></section>'
  }).join('')+'</div>'+
  '<section class="wg-city"><h2>GTA VI에서 오션 비치 찾기</h2><p>스토리에서 바이스 시티에 도착했다면 호텔 체크인과 법인 차량 선택을 차례로 확인해 보세요.</p><div class="lr-links"><a href="#story-ocean-beach">오션 비치 임무</a><a href="#homes">호텔과 차고</a><a href="#story-company-cars">법인 차량 비교</a></div></section>')
 add('world-videos','GTA6 공식 영상','Rockstar Games가 공개한 트레일러와 PS5 게임플레이를 최신순으로 모았어요. 사진을 누르면 YouTube에서 원본 영상이 열려요.',
  '<div class="wg-grid wg-videos">'+videos.map((item,i)=>'<a class="wg-entry" href="'+item.url+'"'+external+' aria-label="'+item.name+' YouTube에서 보기 (새 창)"><span class="wg-image">'+image(item,i===0)+'<span class="wg-play" aria-hidden="true"></span></span><div class="wg-copy"><h2>'+item.name+'</h2><p>'+item.summary+'</p><span class="wg-watch">YouTube에서 보기'+arrow+'</span></div></a>').join('')+'</div>')
 function mount(root,id,api){
  const article=root.querySelector('.world-guide')
  if(!article)return
  for(const b of article.querySelectorAll('button[data-act^="world"]'))b.hidden=false
  for(const img of article.querySelectorAll('img')){
   const failed=()=>{
    img.hidden=true
    const area=img.parentElement
    area.classList.add('wg-missing')
    if(area.hasAttribute('data-world-photo'))area.hidden=true
    if(area.classList.contains('wg-cover'))area.querySelector('[data-world-photo]').hidden=true
   }
   img.addEventListener('error',failed,{once:true})
   if(img.complete&&!img.naturalWidth)failed()
  }
  if(!api?.worldLight)return
  const links=Array.from(article.querySelectorAll('[data-world-photo]'))
  links.forEach(link=>link.onclick=event=>{
   if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return
   event.preventDefault()
   const visible=links.filter(a=>!a.hidden)
   api.worldLight(visible.map(a=>({label:a.querySelector('img')?.alt||cover.name,url:a.href})),visible.indexOf(link))
  })
 }
 window.WorldGuide={pages,mount}
})()
