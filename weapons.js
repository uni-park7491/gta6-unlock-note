// A guide may award several variants. Keep the site's guide IDs as the only completion keys.
// Editorial checks, outlying figures and observation dates are recorded in checks/weapons-sources.md.
;(() => {
 'use strict'
 const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const guides=new Map(D.guides.map(g=>[g.id,g]))
 const metrics=['피해량','정확도','조작성','사거리']
 function fieldWeapon(id,name,tag,hint,picIndex,pin,kind='저격소총'){
  const model=window.ArmoryArt.find(w=>w.name===name)
  return [id,kind,name,tag,hint||model.note,model.stats.slice(0,4),picIndex,pin,model.en]
 }
 const variants=[
  // Guide, category, Korean display name, highlights, in-game hint, optional menu meters (0–10).
  ['g-assassin','권총','어쌔신 니퍼 .38','초반 추천 · 소음기','키 렌토 서쪽 퍼밋 키스에서 부서진 배를 찾아요. 갑판 중앙의 틈 아래를 확인하세요.',[2.8,3.5,8.7,2.7]],
  ['g-trailer','기관단총','컨스피러시스트 타입 9','외형 추천 · 만화풍 무늬','그리핀 사격장 맞은편에서 안테나가 많은 파란 트레일러를 찾으세요. 주방 바닥의 해치 아래에 있어요.',[4.2,5,5.8,3.9]],
  fieldWeapon('g-kingfishers-laird','킹피셔스 레어드 350','1챕터 · 매너티 모텔','햄릿 남쪽 모텔의 열린 객실로 가세요. 금고와 별도로 총기 케이스에서 직접 집으세요.',0,'weapon-spawn-013'),
  fieldWeapon('washington-snipers','IAA SMS-01','옥상 · 아이치 콘도','자정 무렵 워싱턴 비치 주차장 사건을 본 뒤 야외 헬스장 위 사다리를 올라가세요. 분홍색 매트에 있어요.',2,'unique-weapon-014'),
  fieldWeapon('washington-snipers','내무부 FF-SR','옥상 · 크림슨 팜스','주차장 사건을 본 뒤 8자 모양 옥상 헬기장에서 북서쪽 칸막이를 확인하세요. 휴대폰 옆에 있어요.',3,'unique-weapon-015'),
  fieldWeapon('washington-snipers','FIB SM-69','옥상 · 워시 하우스','주차장 사건을 본 뒤 호텔 옥상으로 올라가 북서쪽 난간 바깥 턱을 확인하세요.',4,'unique-weapon-016'),
  fieldWeapon('hyde-island-ff50','아일랜드 포처 FF-50','납치 사건 · 하이드 섬','보트로 돌아가기 전에 사냥꾼이 쓰러진 자리에서 직접 주워야 해요.',6,'unique-weapon-072'),
  fieldWeapon('box-135','코퍼헤즈 W-14','밀포트 · 소음기',null,0,'weapon-spawn-105','라이플'),
  ['g-polilla','라이플','라 폴리야 네그라 VF-G1','외형 추천 · 금빛 소음기','왓슨 베이 북쪽 저택으로 가세요. 아래층 부엌에는 시계가 있고, 라이플은 2층 안쪽 방에 있어요.',[5,6.2,6.2,5.6]],
  ['g-eagle','라이플','블랙 이글 임포트 M306 TMR','정확도 추천 · 소음기','발세로의 블랙 이글 창고에서 지게차로 통로를 막은 팔레트를 옮기세요. 안쪽 방에 총이 있어요.',[6.2,9.5,4.1,7.5]],
  ['g-stoner','권총','스토너 K17 MCD','자유 탐색 · 자동 권총','앰브로시아 북쪽 35번 도로 옆 빅 데이 모텔로 가세요. 115호 안 침대 옆 탁자에 있어요.',[4,3.2,7.6,4.2]],
  ['g-donn','권총','도니의 H&L .38','임무 중 · 리볼버','제이슨으로 「사라진 도니」를 진행할 때 차량을 처분하기 전에 트렁크부터 확인하세요.',[2.5,5,9,4.1]],
  ['g-gil','권총','길의 칼링가 .50','임무 중 · 금고 연습','「세이프 워드」 후반 라울의 차고에서 연습을 건너뛰지 마세요. 금고 안에 현금과 권총이 함께 있어요.',[7,4.3,7.9,5]],
  ['g-monty','권총','몬티의 1922','임무 중 · 금빛 각인','「미싱 링크」에서 안드레아와 촬영한 방을 기억해 두세요. 첫 대치 직후 그 방에 돌아가 바닥을 살펴보세요.',[5.5,4.8,8,4.6]],
  ['g-bunker','권총','루소의 1922','연속 보상 · 첫 벙커','기념관에서 호세를 만나 단서를 모으세요. 샤크투스 섬 벙커의 집무실 금고에서 꺼내요.',[5.5,4.8,8,4.6]],
  ['g-bunker','라이플','콜드 워 556','연속 보상 · 두 번째 벙커','루소의 금고에서 사진을 챙겨 다음 시설로 가세요. 두 번째 벙커의 전원을 켜고 안쪽을 확인하세요.',[5,7.5,4,7.3]],
  ['g-curse','나이프','저주받은 나이프','야간 · 유령선','세인트 루시아 등대에서 단서를 찾고 동쪽 바다로 나가세요. 지도는 유령선 출현 해역을 표시해요. 정확한 회수 위치는 확인 중이에요.'],
  ['g-lake','나이프','탈랄로코 나이프','단서 수집 · 오두막','「체크아웃」 이후 연구소와 편의점에서 이메일을 하나씩 촬영하세요. 호수 서쪽 오두막 위층으로 가세요.'],
  ['g-soldier','나이프','군인의 나이프','해변 · 전차','밥캣 바이트와 밥캣 키 사이의 서쪽 해안선을 따라가세요. 반쯤 잠긴 전차의 해치 근처에 있어요.'],
  ['g-cave','나이프','탐험가의 나이프','잠수 · 동굴','셀키 홀 오두막에서 잠수 장비와 손전등을 챙기세요. 수중 경고판 옆 노란 안내선을 따라 끝까지 가세요.'],
  ['g-shark','나이프','샤크 나이프','잠수 · 해저 협곡','세인트 애터웨이 제도 북쪽 협곡에서 상어 관찰용 철창을 찾아요. 철창 주변 바닥을 확인하세요.']
 ].map(([id,kind,name,tag,hint,stats,picIndex,pin,en])=>({id,kind,name,tag,hint,stats,picIndex,pin,en,g:guides.get(id)}))
 const presets=[
  ['듀크 1922',1050,'권총 · 비용 절약','15발 탄창과 야광 조준기를 고르면 250달러로 기본 8발에서 15발로 늘고, 기본 가늠쇠보다 조준하기 편해져요.',[
   ['15발 탄창',155],['야광 조준기 (Night Glow)',95],['애프터매스 소음기',1050],['모던 슬라이드 · 외형',140],
   ['전술 프레임',250],['컨버트 컴팩트 조명',150],['플레어드 탄창 삽입구',85],['플렉서 마이크로',165],['경기용 방아쇠',175]]],
  ['듀크 556',1450,'라이플 · 범용','재장전이 잦으면 40발 탄창부터 고르세요. 잠입 위주라면 소음기를 먼저 사고 조준경은 기본 조작에 익숙해진 뒤 결정해도 돼요.',[
   ['40발 금속 탄창',235],['애프터매스 소음기',900],['스티프 팁 레드 도트',260],['7인치 피스톨 총열',800]]],
  ['장 우 타입 9',1100,'기관단총 · 소형','가볍게 조준하려면 기본형부터 써 보세요. 자주 탄이 떨어지면 20발 탄창을 먼저 고르고, 그리핀 사격장에서 개조 전후의 조작감을 비교해 보세요.',[
   ['20발 탄창',130],['브라이트아워 마이크로',180],['애프터매스 소음기',1050],
   ['3인치 쇼트 총열',375],['전술 볼트',125],['경량 개머리판',175]]]
 ]
 // Each row is a separate shop observation. Part indexes are zero-based within
 // that model's calculator. An unreported reading stays null, including capacity.
 const models=[
  {base:[5.5,4.8,8.0,4.6,8],samples:[
   ['야광 조준기',[1],[null,5.1,null,null,null],'무기점 미리보기','조준경을 달지 않아도 조준할 때 화면이 조금 확대돼요. 정확도는 0.3 올라요.'],
   ['15발 탄창',[0],[null,null,null,null,15],'무기점 미리보기','기본 탄창보다 7발 더 들어가요. 이 화면에서 휴대 탄약은 100발로 같았어요.'],
   ['소음기 조합',[4,1,5,0,6,2,7,3,8],[5.5,5.5,6.9,4.3,15],'장착 후 기록 · 포트 겔혼','정확도가 오르지만 조작성과 사거리는 낮아져요. 조명은 전술 프레임이 필요해요. 이 수치는 아홉 부품을 함께 장착한 결과예요.']
  ]},
  {base:[5,6,5.8,6.2,30],samples:[
   ['7인치 총열',[3],[5,6,6.6,5.4,null],'무기점 미리보기','기본 16.5인치에서 바꾸면 조작성과 사거리가 반대로 움직여요. 먼 표적을 노릴 때는 기본 총열을 유지해 보세요. 매장에서 할인을 받아 $720에 판매된 사례도 있어요.'],
   ['40발 탄창',[0],[null,null,null,null,40],'무기점 미리보기','금속 탄창으로 바꾸면 재장전하기 전까지 10발 더 쓸 수 있어요. 40발 폴리머도 용량은 같고 정가는 $25 더 비싸요.']
  ]},
  {base:[4.2,3.8,7.8,3.5,10],samples:[
   ['20발 탄창',[0],[null,null,null,null,20],'탄창 규격 비교','기본 탄창의 두 배예요. 여러 표적으로 전환하는 연습을 할 때 재장전 횟수를 줄일 수 있어요.'],
   ['근거리 조합',[3,4,0,1,5,2],[4.2,5.1,6.6,2.6,20],'장착 후 기록 · 그리핀 사격장','정확도는 오르고 조작성과 사거리는 낮아져요. 3인치 총열과 호환되지 않는 앞손잡이($175)는 부품 합계에서 뺐어요.']
  ]}
 ]
 const armory=window.Armory.build(variants)
 const guns=variants.filter(w=>w.stats).concat(models.map((m,i)=>({model:i,name:presets[i][0]+' 일반형',stats:m.base.slice(0,4)})))
 for(const weapon of armory.items){
  if(weapon.stats?.length>=4&&!weapon.guide&&!presets.some(p=>p[0]===weapon.name))
   guns.push({key:weapon.key,name:weapon.name,stats:weapon.stats.slice(0,4)})
 }
 const modelFor=w=>w.key?armory.lookup(w.key):armory.items.find(x=>w.id?x.guide===w:x.name===presets[w.model][0])
 const dollars=n=>'$'+n.toLocaleString('en-US')
 const option=(s,i)=>'<option value="'+esc(i)+'">'+esc(s)+'</option>'
 const button=(group,id,title)=>'<button type="button" data-wb-'+group+'="'+esc(id)+'">'+esc(title)+'</button>'
 const link=(id,title)=>'<a data-go="'+esc(id)+'" href="#'+esc(id)+'">'+esc(title)+'</a>'
 function entry(w) {
  const {id,name,g,kind,tag,hint}=w
  const shot=w.picIndex!=null?g.pics[w.picIndex]:id==='g-donn'?null:id==='g-bunker'?g.pics.find(([label])=>label==='벙커 입구'):g.pics?.find(([label,url])=>label==='현장'&&url)
  const image=id==='g-curse'?D.rewards?.[id]?.find(r=>!r.external)?.url:shot?.[1]
  const badge=id==='g-curse'?'보관함':id==='g-bunker'?'첫 벙커':'현장'
  const timing=[g.chapter&&g.chapter+'챕터',kind].filter(Boolean).join(' · ')
  return '<div class="wb-entry"><a class="wb-body" href="#'+id+'">'+
   '<span class="wb-shot"><span>준비중</span>'+(image?'<img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="'+esc(image)+'" alt="'+badge+'"><small>'+badge+'</small>':'')+'</span>'+
   '<span class="wb-copy"><small>'+timing+'</small><strong>'+esc(name)+'</strong><em>'+tag+'</em></span>'+
   '<span class="wb-tip">'+hint+'</span></a><div class="wb-foot">'+link(id,'획득 순서')+
   armory.link(modelFor(w).key,'무기 사진')+
   '<span class="wb-done" hidden>공략 완료</span><button type="button" data-wb-map="'+id+'" hidden>'+(id==='g-bunker'?'시작 위치':'지도 보기')+'</button></div></div>'
 }
 const names=guns.map((w,i)=>option(w.name,i)).join('')
 const modelLink=w=>w.key?armory.link(w.key,w.name):w.id?link(w.id,w.name):'<button type="button" data-wb-open="'+w.model+'">'+w.name+' 개조</button>'
 function sampleView(p,sample){
  const [name,cost,,,list]=presets[p]
  const {base}=models[p]
  const [,indexes,after,source,tip]=sample||['기본',[],null,'일반형 · 기본 장비','개조 사례를 선택하면 확인된 수치만 비교해요.']
  const price=indexes.reduce((sum,i)=>sum+list[i][1],0)
  const format=(n,i)=>n==null?'—':i===4?n+'발':n.toFixed(1)
  const rows=[...metrics,'탄창'].map((label,i)=>{
   const n=base[i],value=after?.[i],diff=value==null?null:Math.round((value-n)*10)/10
   const dir=diff>0?'up':diff<0?'down':''
   const change=diff==null?'—':diff===0?'같음':(diff>0?'+':'−')+format(Math.abs(diff),i)
   return '<tr><th scope="row">'+label+'</th><td>'+format(n,i)+'</td>'+
    (after?'<td>'+format(value,i)+'</td><td class="'+dir+'">'+change+'</td>':
     '<td aria-hidden="true">'+(i===4?'':'<i style="--level:'+n*10+'%"></i>')+'</td>')+'</tr>'
  }).join('')
  return '<div class="wb-observation"><strong>'+source+'</strong><span>'+(after?'부품 '+dollars(price)+' · 본체 포함 ':'본체 ')+dollars(cost+price)+'</span></div>'+
   '<table class="wb-readings" aria-label="'+name+' '+(sample?.[0]||'기본')+' 성능"><thead><tr><th>항목</th><th>기본</th>'+
   (after?'<th>개조</th><th>변화</th>':'<th>10점 기준</th>')+'</tr></thead><tbody>'+rows+'</tbody></table>'+
   (after?.includes(null)?'<p class="wb-missing">‘—’는 개조 후 수치가 확인되지 않은 항목이에요.</p>':'')+
   '<p>'+tip+'</p>'+
   (indexes.length>1?'<details><summary>장착 부품 '+indexes.length+'개와 가격</summary><dl>'+indexes.map(i=>'<div><dt>'+list[i][0]+'</dt><dd>'+dollars(list[i][1])+'</dd></div>').join('')+'</dl></details>':'')
 }
 const parts=presets.map(([name,cost,style,tip,list],p)=>'<div class="wb-build"><h3>'+name+' <small>'+style+'</small></h3><p>'+tip+'</p>'+
  '<div class="wb-preview"><div class="wb-samples" hidden role="group" aria-label="'+name+' 개조 사례 선택">'+
  ['기본',...models[p].samples.map(row=>row[0])].map((label,i)=>button('sample',i,label)).join('')+'</div>'+
  '<div class="wb-view" aria-live="polite">'+sampleView(p)+'</div></div>'+
  '<h3>부품 비용 계산기</h3><p>위 사례와 별도로 체크한 항목만 합산해요. 이미 산 총은 본체 체크를 풀어 주세요. 매장과 할인에 따라 가격이 달라질 수 있어요.</p>'+
  '<div class="wb-price"><label><input type="checkbox" data-wb-part="0" data-cost="'+cost+'" checked>일반형 본체<b>'+dollars(cost)+'</b></label>'+
  list.map(([part,price],i)=>'<label><input type="checkbox" data-wb-part="'+(i+1)+'" data-cost="'+price+'">'+part+'<b>'+dollars(price)+'</b></label>').join('')+
  '</div>'+(p===0?'<p class="wb-note" data-wb-requires hidden>조명은 전술 프레임이 필요해요. 프레임이 없다면 비용에 추가해 주세요.</p>':'')+
  '<div class="wb-total"><button type="button" data-wb-reset="'+p+'">기본으로</button><span>예상 지출 <output>'+dollars(cost)+'</output></span></div></div>').join('')
 const title='GTA6 무기 도감 · 총포상과 개조 가이드'
 const description='일반형과 고유 무기를 사진으로 찾고 총포상별 판매 목록과 번들 가격을 확인하세요. 부품 비용과 성능을 비교하고 회원 세팅도 살펴보세요.'
 const tabs=['획득 공략','성능 비교','개조 예시','위치 찾기','전체 무기','매장·번들','회원 세팅']
 const html='<article class="learn wb"><div class="lr-lead"><span>GTA6 KOREA &nbsp; / &nbsp; 스토리 모드</span><h1>무기 도감</h1>'+
 '<p>무기를 골라 판매처와 획득 조건을 확인하고, 일반형에 부품을 달아 비용과 성능을 비교해 보세요.</p><div class="lr-links"><a href="#aim" data-go="aim">조준 감도와 패드 연습</a></div></div>'+
 '<div class="wb-tabs" role="group" aria-label="무기 도감 메뉴" hidden>'+[4,5,6,0,1,2,3].map(i=>button('tab',i,tabs[i])).join('')+'</div>'+
 '<section class="wb-panel"><div class="wb-intro"><h2>숨겨진 무기 '+variants.length+'종</h2>'+
 '<p>처음이라면 어쌔신 니퍼를, 독특한 디자인을 찾는다면 금빛 소음기가 달린 라 폴리야 네그라를 추천해요.</p></div>'+
 '<div class="wb-tools" hidden><input type="search" aria-label="공략에서 찾기" placeholder="이름, 지역, 임무, 소음기 검색"><select aria-label="무기 종류">'+['전체 종류','권총','기관단총','라이플','저격소총','나이프'].map((t,i)=>option(t,i?t:'')).join('')+'</select></div>'+
 '<div class="wb-filter" hidden><span role="status"></span><label><input type="checkbox">미완료만</label></div>'+
 '<div class="wb-cards">'+variants.map(entry).join('')+'</div></section>'+
 '<section class="wb-panel"><div class="wb-intro"><h2>고유형과 일반형 성능 비교</h2><p>게임 메뉴의 10점 척도예요. 피해량과 사거리는 게임 속 비교 점수라 실제 체력 감소량이나 거리와는 달라요.</p></div>'+
 '<div class="wb-tools wb-pair" hidden><label>첫 번째<select>'+names+'</select></label><label>두 번째<select>'+names+'</select></label></div>'+
 '<div class="ar ar-compare"></div><div class="wb-bars" aria-live="polite"></div>'+
 '<details><summary>무기별 수치 모두 보기</summary><div class="wb-grid"><b>무기</b>'+metrics.map(m=>'<b>'+m+'</b>').join('')+guns.map(w=>modelLink(w)+w.stats.map(n=>'<span>'+n.toFixed(1)+'</span>').join('')).join('')+'</div></details>'+
 '<p class="wb-note">공개된 게임 메뉴 기준으로 정리했어요. 버전이나 화면에 따라 일부 수치가 다를 수 있어요. 특히 스토너 K17 MCD와 컨스피러시스트 타입 9의 조작성은 자료별로 차이가 있어요.</p></section>'+
 '<section class="wb-panel"><div class="wb-intro"><h2>일반형 개조 전후 비교</h2>'+
 '<p>무기점과 무기 휠에 표시된 10점 기준 수치예요. 탄창은 장전 가능한 탄약 수를 표시해요.</p></div>'+
 '<details><summary>내 총도 개조할 수 있을까?</summary>'+
 '<dl class="wb-keys"><div><dt>금색 · 고유형</dt><dd>부품과 도색이 고정돼요. 잃어버렸다면 무기 보관함의 변형 모델 목록을 확인하세요.</dd></div>'+
 '<div><dt>흰색 · 주운 총</dt><dd>임시로 쓰는 총이에요. 같은 모델을 무기점에서 구매해야 개조 메뉴를 이용할 수 있어요.</dd></div>'+
 '<div><dt>하늘색 · 보유</dt><dd>무기점에서 구매한 일반형은 부품과 도색을 바꿀 수 있어요. 루시아와 제이슨의 개조 부품은 각각 적용해야 해요.</dd></div></dl></details>'+
 '<details><summary>무기점에서 개조 메뉴 열기</summary><div class="lr-body"><p>앰뮤네이션 카운터에서 PS5는 L2를 누른 채 △, Xbox는 LT를 누른 채 Y를 선택하세요. 무기 및 개조(Weapons &amp; Mods)에서 보유한 일반형을 고르고 개조(Modify)를 여세요.</p>'+
 '<p>부착물(Attachments)에서 부품 종류를 고른 다음 원하는 부품에 커서를 올려요. 오른쪽에 뜨는 정확도와 조작성을 먼저 비교하고, PS5에서는 오른쪽 스틱(R3)을 눌러 두 번째 화면에서 탄창 용량을 확인하세요.</p>'+
 '<p>다른 부품이 함께 필요하다는 안내가 뜨면 두 부품의 합계를 확인하세요. 결제 후 적용됨(Applied)이 표시되는지 보고, 매장을 나와 무기 휠에서 그 총을 다시 선택해 보세요.</p>'+
 '<p>외형만 바꾸고 싶다면 꾸미기(Cosmetics)에서 본체와 부품 색을 따로 골라 보세요. 무광 느낌을 원하면 어두운 색으로 통일하고, 더 눈에 띄게 하려면 작은 부품에만 밝은 색을 써 보세요.</p></div></details>'+
 '<div class="wb-tabs wb-models" role="group" aria-label="일반형 선택" hidden>'+presets.map(([name],i)=>button('model',i,name)).join('')+'</div>'+parts+'</section>'+
 '<section class="wb-panel"><div class="wb-intro"><h2>지도에서 무기 찾기</h2><p>지도에 등록된 고유 무기 제보와 획득 공략을 모았어요. 같은 무기가 여러 곳에 표시될 수 있고, 임무 전용이나 상점 한정 무기도 포함돼요.</p></div>'+
 '<div class="wb-tools" hidden><input type="search" aria-label="무기 지도 검색" placeholder="무기 이름이나 영문 모델명"><select aria-label="지도 지역"></select></div>'+
 '<p class="wb-note" role="status"></p><div class="wb-places"></div></section>'+armory.html+'</article>'
 function mount(root,api){
  const page=root.querySelector('.wb')
  const all=(s,scope=page)=>Array.from(scope.querySelectorAll(s))
  const one=(s,scope=page)=>scope.querySelector(s)
  const panels=all('.wb-panel')
  const [catalog,compare,modify,atlas]=panels
  const saved=api.S.weapons||{}
  const prefs=api.S.weapons={...saved}
  const save=()=>api.checkpoint()
  all('.wb-tools,.wb-tabs,.wb-filter').forEach(n=>n.hidden=false)
  const imageFallback=img=>{img.hidden=true;img.nextElementSibling.hidden=true}
  page.addEventListener('error',e=>{if(e.target.matches('.wb-shot img'))imageFallback(e.target)},true)
  all('.wb-shot img').forEach(img=>{if(img.complete&&!img.naturalWidth)imageFallback(img)})
  function switcher(prop,attr,sections){
   const buttons=all('[data-wb-'+attr+']').sort((a,b)=>+a.getAttribute('data-wb-'+attr)-b.getAttribute('data-wb-'+attr))
   function set(i){
    prefs[prop]=i
    sections.forEach((section,k)=>{
     section.hidden=k!==i
     buttons[k].setAttribute('aria-pressed',String(k===i))
    })
   }
   buttons.forEach((b,i)=>b.onclick=()=>{
    if(prop==='tab')return api.travel(()=>{set(i);armoryPage.activate(i);root.scrollTop=0})
    set(i);save()
   })
   set(buttons[saved[prop]]?saved[prop]:prop==='tab'?4:0)
   return set
  }
  const setTab=switcher('tab','tab',panels)
  const setModel=switcher('model','model',all('.wb-build'))
  const normalized=s=>String(s).toLowerCase().replace(/[^a-z0-9가-힣]/g,'')
  const matches=(s,q)=>q.trim().split(/\s+/).every(w=>normalized(s).includes(normalized(w)))
  const cards=all('.wb-entry')
  const [query,todo]=all('input',catalog)
  const type=one('select',catalog)
  query.value=saved.q||''
  todo.checked=!!saved.todo
  type.value=saved.guideKind||''
  cards.forEach((card,k)=>{
   const {id,g}=variants[k]
   const map=one('[data-wb-map]',card)
   map.hidden=!api.route(g).length
   if(variants[k].pin)map.dataset.wbPin=variants[k].pin
   one('.wb-done',card).hidden=!api.state.done.has(id)
  })
  function filter(){
   let count=0
   const {value:q}=query
   const kind=type.value
   cards.forEach((card,i)=>{
    const {id,g,name,kind:k,hint,tag}=variants[i]
    const text=[name,variants[i].en,k,tag,hint,g.en,g.region,g.place,g.title,g.chapter&&g.chapter+'챕터',g.tags?.join(' '),id==='g-trailer'?'SMG 기관권총':'',id==='g-bunker'?(k==='권총'?'Russo 1922':'Cold War 556'):''].filter(Boolean).join(' ')
    card.hidden=!!((kind&&kind!==k)||(todo.checked&&api.state.done.has(id))||!matches(text,q))
    if(!card.hidden)count++
   })
   one('[role=status]',catalog).textContent=count?count+'종 · 공략 완료 기준':'일치하는 무기가 없어요'
   Object.assign(prefs,{q,guideKind:kind,todo:todo.checked})
  }
  catalog.oninput=()=>{filter();save()}
  filter()
  const [a,b]=all('select',compare)
  a.selectedIndex=guns[saved.a]?saved.a:2
  b.selectedIndex=guns[saved.b]?saved.b:3
  const detailLink=w=>w.id?link(w.id,w.name+' 공략'):modelLink(w)
  compare.onclick=ev=>{
   const btn=ev.target.closest('[data-wb-open]')
   if(!btn)return
   setTab(2)
   setModel(Number(btn.dataset.wbOpen))
   one('[data-wb-model][aria-pressed=true]',modify).focus()
   save()
  }
  function draw(){
   prefs.a=a.selectedIndex
   prefs.b=b.selectedIndex
   const x=guns[prefs.a],y=guns[prefs.b]
   one('.ar-compare').innerHTML=[x,y].map(w=>armory.preview(modelFor(w))).join('')
   const meter=n=>'<i><i style="width:'+n*10+'%"></i></i>'
   one('.wb-bars').innerHTML=x===y?'<p>다른 무기를 고르면 차이를 확인할 수 있어요.</p>':
     metrics.map((label,i)=>'<div><b>'+x.stats[i].toFixed(1)+'</b>'+meter(x.stats[i])+'<span>'+label+'</span>'+meter(y.stats[i])+'<b>'+y.stats[i].toFixed(1)+'</b></div>').join('')+
     '<div class="wb-duo">'+detailLink(x)+detailLink(y)+'</div>'
  }
  compare.onchange=()=>{
   draw()
   for(const a of all('.wb-duo a',compare)){
    const base=one('a[data-go="'+a.dataset.go+'"]',catalog)
    if(base)a.href=base.href
   }
   save()
  }
  draw()
  const buildOptions=all('.wb-build',modify)
  prefs.samples=buildOptions.map((node,i)=>{
   const buttons=all('[data-wb-sample]',node)
   const selected=buttons[saved.samples?.[i]]?saved.samples[i]:0
   const show=j=>{
    buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)))
    one('.wb-view',node).innerHTML=sampleView(i,models[i].samples[j-1])
   }
   one('.wb-samples',node).hidden=false
   buttons.forEach((b,j)=>b.onclick=()=>{show(j);prefs.samples[i]=j;save()})
   show(selected)
   return selected
  })
  prefs.costs=buildOptions.map((node,i)=>{
   const inputs=all('input',node)
   const choices=inputs.map((el,j)=>el.checked=saved.costs?.[i]?.[j]??el.checked)
   function total(){
    const n=inputs.reduce((sum,el,j)=>{
     choices[j]=el.checked
     return sum+(el.checked?Number(el.dataset.cost):0)
    },0)
    const requires=one('[data-wb-requires]',node)
    if(requires)requires.hidden=!choices[6]||choices[5]
    one('output',node).textContent=dollars(n)
   }
   one('[data-wb-reset]',node).onclick=()=>{inputs.forEach((el,j)=>el.checked=j===0);total();save()}
   node.onchange=()=>{total();save()}
   total()
   return choices
  })
  const points=new Map()
  for(const item of api.index.values()){
   if(item.atlas&&item.key==='weapon'&&item.type==='Unique Weapon'&&item.hasMap)points.set(item.mid,item)
  }
  for(const {g} of variants){
   if(g.mapId?.startsWith('weapon-spawn-')&&api.index.get('map-'+g.mapId)?.hasMap)points.set(g.mapId,api.index.get('map-'+g.mapId))
  }
  const armoryPage=armory.mount({page,root,prefs,api,setTab,panels})
  const matching=new Map(variants.filter(w=>w.id!=='g-bunker').map(w=>[w.pin||w.g.mapId,w]))
  matching.set('unique-weapon-039',variants.find(w=>w.id==='g-donn'))
  matching.set('unique-weapon-076',variants.find(w=>w.id==='g-curse'))
  matching.set('unique-weapon-040',variants.find(w=>w.name==='루소의 1922'))
  matching.set('unique-weapon-012',variants.find(w=>w.name==='콜드 워 556'))
  const rows=Array.from(points.values()).map(p=>{
   const w=matching.get(p.mid)
   return {id:p.id,region:p.region,name:w?.name||p.localName||p.en,keywords:[p.en,p.region,p.localName,w?.name,w?.g.en,w?.kind,...p.tags].join(' ')}
  }).sort((a,b)=>a.name.localeCompare(b.name,'ko'))
  const region=one('select',atlas)
  const term=one('input',atlas)
  region.innerHTML=option('모든 지역','')+Array.from(new Set(rows.map(r=>r.region))).sort().map(s=>option(s,s)).join('')
  term.value=saved.term||''
  region.value=saved.region||''
  function locations(){
   const found=rows.filter(r=>(!region.value||r.region===region.value)&&matches(r.keywords,term.value))
   one('[role=status]',atlas).textContent=found.length?found.length+'곳 · 이름을 누르면 지도가 열려요.':'찾는 지점이 없어요. 영문 모델명으로 다시 찾아보세요.'
   one('.wb-places',atlas).innerHTML=found.map(r=>'<button type="button" data-wb-map="'+esc(r.id)+'">'+esc(r.name)+'<span>'+esc(r.region)+'</span></button>').join('')
   Object.assign(prefs,{region:region.value,term:term.value})
  }
  atlas.oninput=()=>{locations();save()}
  locations()
  page.addEventListener('click',e=>{
   const b=e.target.closest('[data-wb-map]')
   if(b)api.openMap(b.dataset.wbMap,b.dataset.wbPin)
  })
 }
 window.WeaponBook={lookup:armory.lookup,id:'weapons',path:'/weapons',title,description,keywords:armory.keywords+' 전설 무기 총샵 총포상 파생형 매장 번들 듀크 1922 듀크 556 듀크556 장 우 타입 9 장우 타입9 Duke 1922 Duke 556 Zhang Wu Type 9 총기 튜닝 개조 성능 조준기 소음기 탄창 정확도 조작성 사거리 피해량',html,mount}
})()
