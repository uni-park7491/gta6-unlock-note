# 무기 이미지·메뉴 수치·획득 단서 검토

2026-12-21 KST, GTA VI 스토리 모드. 이 기록은 편집과 대조용이다.

## 범위와 이미지

- [LeonidaPedia 영문 도감](https://leonidapedia.wiki/weapons)과 [한국어 도감](https://leonidapedia.wiki/ko/weapons)에서 192개 항목의 식별자를 맞췄다. 각 카드와 개별 페이지의 영문명을 대조했다. 한국어 표기는 일부 검색·읽기 편의에 맞췄다.
- 원문이 게임 파일에서 가져왔다고 표시한 카드의 외부 URL을 사용했다. [브레인워셔 1922](https://leonidapedia.wiki/weapons/brainwasher-1922)와 [듀크 1922](https://leonidapedia.wiki/weapons/duke-1922)는 같은 계열이라도 카드가 다르다. 외부 호스트가 경로를 바꾸거나 접근을 제한하면 표시되지 않을 수 있다.
- [게임 진행 메뉴 분류와 에디션 카드](https://allthings.how/gta-6-how-many-weapons-guns-melee-explosives-variants/)에서 얼티밋 전용 파생형 3종을 추가했다. [듀발 시그니처 ES9](https://allthings.how/games/gta-6/weapon/duval-signature-es9/), [카미노스 시그니처 K17](https://allthings.how/games/gta-6/weapon/caminos-signature-k17/), [에리스 프레시 DSG](https://allthings.how/games/gta-6/weapon/eris-fresh-dsg/)다. 일반형에 속하는 호크 & 리틀 모건은 armory-guns.js에서 별도로 더한다.
- armory-art.js의 일반형 65종과 파생형 130종에는 같은 이름, ID, 이미지 URL이 없다. 검수용 브라우저 페이지에서 Chrome과 WebKit 각각 LeonidaPedia 192개를 HTTP 200 및 512×256으로, 에디션 카드 3개는 HTTP 200 및 128×128로 디코딩했다. Chrome 화면에서 이미지와 영문명을 함께 확인했다. 실제 아이폰에서 시험하지 않았다.

## 수치와 한계

- 일반형 총기 52종과 기본 게임 파생 총기 118종의 처음 네 값은 Xbox 1.0.2.1 자료에 기록된 진행 메뉴의 피해량·정확도·조작성·사거리다. 피해량의 단위는 10점이며 한 발로 깎이는 체력과 다르다. 에디션 파생형 3종은 위의 별도 도감과 대조했다. 근접·투척 22종에는 메뉴 점수가 없다. 콘솔 실측은 하지 않았다.
- 총기 173종 중 172종의 네 수치를 [GameTA](https://gameta.gg/gta6/weapons/)의 동일 영문 모델과 대조해 일치함을 확인했다. 나머지 1종 [스로틀러 베로](https://leonidapedia.wiki/weapons/throttler-verro)는 [GTAPlaza](https://gtaplaza.com/weapons/throttler-verro/)에서도 동일한 비율과 장탄수 5발을 확인했다.
- 파생형은 고정 장착 부품에 따라 일반형과 장탄수가 다르다. 다섯 번째 값은 GameTA의 해당 변형별 Mag size를 우선했다. 예를 들어 [스토너 K17 MCD](https://gameta.gg/gta6/weapons/stoner-k17-mcd/)는 [별도 자료](https://kpm.gg/gta6/weapons/stoner-k17-mcd)에서도 33발이다. 별도 교차 근거가 없는 개별 파생형 장탄수는 GameTA 한 곳의 기록이다. 매장 전용 10건의 비교 기록은 [매장 검수표](armory-shops.md)에 있다. 해당 표에서 6발과 8발 기록이 엇갈린 마히 니퍼 .38은 장탄수를 비웠다.
- 같은 계열에서 모델명이 다른 경우에는 고유 무기명과 카드 식별자에 있는 short, auto, burst, adv 및 실제 모델을 확인해 해당 일반형으로 연결했다. 예를 들어 스토너 K17 MCD의 비교 대상은 K17 MCD다.

## 획득 단서와 지도

- 게임 설명과 [PowerPyx의 임무 조건](https://www.powerpyx.com/gta-6-all-weapon-variants-locations/), [갱단별 거점](https://gta6wikidb.com/guides/gta-6-gang-weapons/), [필드 세부 단서](https://www.gtadaily.ai/guides/gta-6-unique-weapon-variants-how-to-get-all-127/), [획득 사례](https://gta6gang.com/guides/gta6-free-unique-weapons.html), 기존 지도·공략을 대조했다. 발견 41, 회수 5, 빼앗기 38, 선물 2, 구매 28, 기타 13, 에디션 보상 3이다. 빼앗기에는 조직이 지키는 건물에서 찾는 사례가 포함된다. 구체적인 드롭률과 영구 보관 여부는 확인되지 않았다.
- 지도에서 문장부호 등을 제외한 이름이 일치하는 파생형 108종 외에 명칭이 다르지만 모델이나 거점이 일치하는 15종을 mapId로 추가했다. 예를 들어 라 카스카라 모텔 인근의 Scraper VF5C는 Scrapper VF5C와, 미니 골프장 타격 연습장의 Bat Batesaurio는 Buntosaurus Bat와 연결했다. 에리스 프레시 DSG는 전용 핀을 명시했다. 기존 좌표는 변경하지 않았다.
- 스머글러 고스 425, 언팩드 컴샷 12는 지도에 비슷한 이름의 핀이 있어도 모델명 및 위치 근거가 부족해 자동 연결하지 않았다. 베이 럭스의 방망이와 두 뮤직비디오용 W-10은 임무 보상이다.
