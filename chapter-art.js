// Shared by interactive chapter cards and their public HTML pages.
// The first linked guide identifies the card even if the chapter is reordered.
;(() => {
 'use strict'
 const {atlas,guide,image}=window.GuidePhotos
 const reward=id=>D.rewards[id]?.[0]?.url
 const scene=id=>window.StoryPhotos.get('story-'+id)?.src
 const art={
  'map-clothing-046':[atlas('clothing-046'),'매장 · 키 렌토 카후나 입구'],
  'outfit-yard':[reward('outfit-yard'),'착용 예시 · 장터에서 사는 악어 티셔츠'],
  'story-feng-shui':[atlas('standout-vehicle-287'),'최종 보상 · 다섯 기록을 넘기면 받는 블레이징 피닉스'],
  'outfit-yacht-dress':[reward('outfit-yacht-dress'),'선택 보상 · 루시아의 요트 드레스 세 벌'],
  'outfit-andy-jacket':[reward('outfit-andy-jacket'),'착용 예시 · 검은 가죽 재킷의 등판 무늬'],
  'outfit-hospital':[atlas('hospital-003'),'임무 장소 · 록리지 병원 입구'],

  'story-new-look':[atlas('haircut-017'),'매장 · 포트 겔혼의 펄 하우스 미용실'],
  'outfit-cowboy':[atlas('clothing-pickups-033'),'구입 장소 · 오처드 애비뉴의 앞마당 장터'],
  'story-moses':[atlas('fence-007'),'방문 장소 · 왓킨스 간판이 보이는 모제스의 정비소'],
  'outfit-breakfast-tank':[reward('outfit-orca-watch'),'착용 예시 · 볼링장에서 챙기는 오르카 시계'],
  'map-fence-010':[guide('outfit-bret-camo'),'착용 예시 · 네 번째 타겟 덱 보상인 위장 사냥복'],
  'story-thrillbillies':[atlas('race-009'),'코스 참고 · 머드 클럽의 작은 타원 트랙'],
  'npc-alvan':[scene('missing-person'),'관련 임무 · 앨번의 안경을 얻는 「실종자」'],

  'story-welcome-to-vice-city':[atlas('safehouse-002'),'거처 · 201호가 있는 베이사이드 아파트'],
  'story-dealers-choice':[atlas('race-045'),'경주 장소 · 솔턴 주차장에 모인 차량들'],
  'story-meet-the-heders':[guide('g-cut',2),'사용 예시 · 컨테이너 잠금장치를 자르는 화면'],
  'outfit-credit-masks':[reward('outfit-credit-masks'),'착용 예시 · 캐리커처를 고른 제이슨'],
  'outfit-halifax-watch':[scene('dubious-provenance'),'관련 임무 · 금시계를 받는 「수상한 계보」'],
  'outfit-clive-hat':[atlas('random-event-187'),'의뢰 시작점 · 국제공항 남쪽의 시위대'],

  'story-ocean-beach':[atlas('safehouse-005'),'거처 · Y 호텔 701호 문 앞'],
  'story-company-cars':['photos/company-comet-88.jpg','전시 차량 · 피스터 ’88 코메트'],
  'story-watch-it':[atlas('clothing-036'),'매장 · 오션 비치 남쪽에 있는 놀라 입구'],
  'story-photo-shoot':[atlas('clothing-011'),'매장 · 리얼 다임즈 굿즈를 파는 어반 레전즈'],
  'g-advanced-tracker':['photos/emerus-bayside.jpg','차량 발견 장소 · 베이사이드 주차장 2층의 에메루스'],

  'story-operation-savage-glory':[atlas('safehouse-006'),'거처 · 펜트하우스가 있는 페가시 레지던스'],
  'outfit-raul':[atlas('clothing-pickups-004'),'습득 장소 · 작전실 위층의 불 켜진 책상'],
  'story-honest-abe':[scene('honest-abe'),'관련 임무 · 다운타운에서 진행하는 「정직한 에이브」']
 }
 function card(c){
  if(!D.field.chapters.some(ch=>ch.includes(c)))return ''
  const [src,label]=art[c.links[0]]||[]
  return src?'<figure class="chapter-image">'+image(src,label)+'<figcaption>'+label+'</figcaption></figure>':''
 }
 window.ChapterArt={card}
})()
