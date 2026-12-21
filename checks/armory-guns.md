# GTA VI 스토리 모드 일반 무기 검증 기록

2026-12-21 공개 게임 도감 대조. 실기 전수 검증은 하지 않았다.

- 일반형 65종과 얼티밋 모건 1종 중 가격 62종, 판매처 60종 확인. 부품 목록이 있는 51종의 옵션 1454개 중 일부 수치 변동을 확인한 옵션은 121개다.
- 명칭·표시 성능·이미지 주소·일부 임무는 GameTA, 일반 상점 가격은 GTA Notes 또는 Leonidapedia, 지점은 All Things How와 GameTA, GTA Notes를 참고했다. 아뮤네이션 단독 표기는 지점 미상이다. 판본이나 할인에 따라 가격이 다를 수 있다.
- 한국어 부품과 가격은 Leonidapedia를 기준으로 하고 수치가 명시된 개별 도감과 차이가 있는 경우 해당 도감의 금액을 우선했다. K17 MCD와 AdB FRA는 GTA Notes와 All Things How의 일치 가격을 썼다.
- 수치 순서는 피해량, 정확도, 조작성, 사거리, 장탄수다. null은 미확인이다. capacity는 해당 부품의 표기 장탄수다. GameTA의 조작성 변화는 같은 무기·슬롯·이름이 일치한 경우만 썼다. 듀크 1922는 [PS5 부품 비교](https://gitm.gg/guides/gta-6-duke-1922-mods/), 장 우 타입 9는 [PS5 장착 사례](https://gitm.gg/guides/gta-6-weapon-customization/), 듀크 556·ADB FRA·레어드 350은 개별 도감, SM-69는 [부품 해설](https://allthings.how/gta-6-weapon-attachments-mods/)을 추가 대조했다.
- K17·ES18·K17 MCD·VF5·VF5C·DW-9·W-22·M306·M306 TMR의 장탄수는 Leonidapedia와 달라 GameTA와 GTA Notes 게임 메뉴 기록에 공통으로 표시된 값을 사용했다. 같은 부품 슬롯과 한국어 이름에 가격 두 개가 있는 경우 가격을 비우고 주석에 병기했다.
- 한 종류의 부품이 다른 부품을 요구하거나 배제할 수 있다. 각 부품 수치를 단순 합산하지 않는다. 추천은 표기 수치에 대한 해설이다. 이용자 선택률을 뒷받침할 집계는 확인하지 못했다.

## 매장과 개조 사례

- [GTA6 Smash의 매장별 판매 조건](https://gta6smash.com/guides/gta-6-weapons-ammu-nation-prices-body-armor/)과 [Open Leonida](https://openleonida.com/wiki/weapons/)에서 W-22 취급점 2곳과 중화기 취급점 6곳을 확인했다. 발사기의 부품 항목은 Leonidapedia 목록과 매장 안내가 충돌해 개조 가능 여부를 유보했다.
- [Big Shots 매장 화면](https://allthings.how/gta-6-big-shots-gun-store/). 추가 구매 안내에 표시된 수는 플레이 상황에 따라 달라질 수 있어 고정 조건으로 쓰지 않았다. [M306 TMR의 사격장별 메달 수](https://gta.tech4gamers.com/gta-6/activities/shooting-range/).
- 레딧 이용자 사례 10종은 각 글의 플레이어가 직접 적은 게임 내 선택이다. 표본 비율이나 인기 순위로 해석하지 않는다.
  - [GTA6에서 즐겨 쓰는 보조 무기와 장총](https://www.reddit.com/r/GTA6/comments/1y1seei/whats_everyones_go_to_pistol_longarm_so_far/). ES9의 소음기·광학 장비·조명·확장 탄창.
  - [GTA6 총기 조합 토론](https://www.reddit.com/r/GTA6/comments/1ynqwnt/lets_talk_guns_what_are_your_go_to_firearms/). 듀크 1922, 아쿨루스, W-10, 컴샷 12, KVGA-12, AZ1200.
  - [GTAVI 선호 무기 토론](https://www.reddit.com/r/GTAVI/comments/1yifuqq/what_is_your_favorite_weapon_in_gta_vi/). 듀크 556의 두 조합, DW-9, M306 TMR.

## 근접 무기 현장 4곳

사이트 지도 `data/atlas.js`와 [Open GTA 6 Map](https://github.com/fbritoferreira/gta6)의 위치 정보를 활용한 GTA Jim 현장 설명을 대조했다. 같은 위치 제보를 바탕으로 한 지도여서 독립적인 실기 검증으로 세지 않는다. 현장 이동 안내는 한국어로 다시 작성했다. 지도 자료는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)을 따른다.

| 항목 | 지도 ID | 현장 단서 |
|---|---|---|
| 골프채 | `weapon-spawn-143` | [키 렌토 주택 기둥 옆 골프 가방](https://gtajim.com/locations/place/weapon-spawn-143/). 제이슨의 집 기준 방향은 `safehouse-001`과 좌표 대조. |
| 작업용 칼 | `weapon-spawn-198` | [얕은 물의 좌초 선박](https://gtajim.com/locations/place/weapon-spawn-198/). `meditation-001` 기준 방향. 접근 장면과 같은 배의 보관물 표시만 있어 제보로 기재. |
| 렌치 | `weapon-spawn-147` | [킹핀 볼링장 북쪽 트레일러의 공구함](https://gtajim.com/locations/place/weapon-spawn-147/). 파이프 렌치 지점과 구분. |
| 당구채 | `weapon-spawn-192` | [킹핀 볼링장 식당 빨간 벽의 거치대](https://gtajim.com/locations/place/weapon-spawn-192/). |

작업용 칼과 당구채는 Leonidapedia 가격표에 $50로 기록돼 있지만 구체적인 판매점은 확인하지 못했다. 위 문구는 필드 획득 경로만 설명한다.

## 개별 무기 자료

| 무기 | 부품 수 | 대조한 페이지 |
|---|---:|---|
| 스콜피오 니퍼 .38 | 25 | [GameTA](https://gameta.gg/ko/gta6/weapons/scorpio-nipper-38/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/scorpio-nipper-38) · [All Things How](https://allthings.how/games/gta-6/weapon/scorpio-nipper-38/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/scorpio-nipper-38/) |
| 클로제 K17 | 29 | [GameTA](https://gameta.gg/ko/gta6/weapons/klose-k17/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/klose-k17) · [All Things How](https://allthings.how/games/gta-6/weapon/klose-k17/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/klose-k17/) |
| 듀크 1922 | 30 | [GameTA](https://gameta.gg/ko/gta6/weapons/duke-1922-pistol/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/duke-1922) · [All Things How](https://allthings.how/games/gta-6/weapon/duke-1922/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/duke-1922/) |
| 지라르디 ES9 | 29 | [GameTA](https://gameta.gg/ko/gta6/weapons/girardi-es9/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/girardi-es9) · [All Things How](https://allthings.how/games/gta-6/weapon/girardi-es9/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/girardi-es9/) |
| 지라르디 ES18 | 29 | [GameTA](https://gameta.gg/ko/gta6/weapons/girardi-es18/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/girardi-es18) · [All Things How](https://allthings.how/games/gta-6/weapon/girardi-es18/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/girardi-es18/) |
| 클로제 K17 MCD | 29 | [GameTA](https://gameta.gg/ko/gta6/weapons/klose-k17-mcd/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/klose-k17-mcd) · [All Things How](https://allthings.how/games/gta-6/weapon/klose-k17-mcd/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/klose-k17-mcd/) |
| 슐램 DRX | 25 | [GameTA](https://gameta.gg/ko/gta6/weapons/schlamm-drx/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/schlamm-drx) · [All Things How](https://allthings.how/games/gta-6/weapon/schlamm-drx/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/schlamm-drx/) |
| 페어뷰 칼링가 .50 | 19 | [GameTA](https://gameta.gg/ko/gta6/weapons/fairview-kalinga-50/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/fairview-kalinga-50) · [All Things How](https://allthings.how/games/gta-6/weapon/fairview-kalinga-50/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/fairview-kalinga-50/) |
| 호크 & 리틀 .38 | 15 | [GameTA](https://gameta.gg/ko/gta6/weapons/hawk-and-little-38/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/hawk-little-38) · [All Things How](https://allthings.how/games/gta-6/weapon/hawk-little-38/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/hawk-little-38/) |
| 듀크 머스탱 .357 | 15 | [GameTA](https://gameta.gg/ko/gta6/weapons/duke-mustang-357/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/duke-mustang-357) · [All Things How](https://allthings.how/games/gta-6/weapon/duke-mustang-357/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/duke-mustang-357/) |
| 워샘 WCR1 | 11 | [GameTA](https://gameta.gg/ko/gta6/weapons/wcr1-compact-revolver/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/wortham-wcr1) · [All Things How](https://allthings.how/games/gta-6/weapon/wortham-wcr1/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/wortham-wcr1/) |
| 스콜피오 아쿨루스 | 13 | [GameTA](https://gameta.gg/ko/gta6/weapons/scorpio-akulus/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/scorpio-akulus) · [All Things How](https://allthings.how/games/gta-6/weapon/scorpio-akulus/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/scorpio-akulus/) |
| 호크 & 리틀 모건 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/hawk-and-little-morgan/) |
| 폼 포이어 VF5 | 34 | [GameTA](https://gameta.gg/ko/gta6/weapons/vom-feuer-vf5/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/vom-feuer-vf5) · [All Things How](https://allthings.how/games/gta-6/weapon/vom-feuer-vf5/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/vom-feuer-vf5/) |
| 워샘 W-10 | 23 | [GameTA](https://gameta.gg/ko/gta6/weapons/wortham-w-10/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/wortham-w-10) · [All Things How](https://allthings.how/games/gta-6/weapon/wortham-w-10/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/wortham-w-10/) |
| 장 우 타입 9 | 19 | [GameTA](https://gameta.gg/ko/gta6/weapons/zhang-wu-type-9/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/zhang-wu-type-9) · [All Things How](https://allthings.how/games/gta-6/weapon/zhang-wu-type-9/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/zhang-wu-type-9/) |
| 디버 테크 DSG | 24 | [GameTA](https://gameta.gg/ko/gta6/weapons/deever-tech-dsg/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/deever-tech-dsg) · [All Things How](https://allthings.how/games/gta-6/weapon/deever-tech-dsg/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/deever-tech-dsg/) |
| 폼 포이어 VF5C | 34 | [GameTA](https://gameta.gg/ko/gta6/weapons/vom-feuer-vf5c/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/vom-feuer-vf5c) · [All Things How](https://allthings.how/games/gta-6/weapon/vom-feuer-vf5c/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/vom-feuer-vf5c/) |
| 슐램 DW-9 | 30 | [GameTA](https://gameta.gg/ko/gta6/weapons/schlamm-dw-9/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/schlamm-dw-9) · [All Things How](https://allthings.how/games/gta-6/weapon/schlamm-dw-9/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/schlamm-dw-9/) |
| BZI 바트라 | 31 | [GameTA](https://gameta.gg/ko/gta6/weapons/bzi-vatra/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/bzi-vatra) · [All Things How](https://allthings.how/games/gta-6/weapon/bzi-vatra/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/bzi-vatra/) |
| AdB PD-90 | 31 | [GameTA](https://gameta.gg/ko/gta6/weapons/adb-pd-90/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/adb-pd-90) · [All Things How](https://allthings.how/games/gta-6/weapon/adb-pd-90/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/adb-pd-90/) |
| 메이슨 & 킨 롱샷 | 22 | [GameTA](https://gameta.gg/ko/gta6/weapons/mason-and-keen-longshot/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/mason-keen-longshot) · [All Things How](https://allthings.how/games/gta-6/weapon/mason-keen-longshot/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/mason-keen-longshot/) |
| 포춘 & 선 모어랜드 850 | 43 | [GameTA](https://gameta.gg/ko/gta6/weapons/fortune-and-son-moreland-850/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/fortune-son-moreland-850) · [All Things How](https://allthings.how/games/gta-6/weapon/fortune-son-moreland-850/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/fortune-son-moreland-850/) |
| 지라르디 베로 | 27 | [GameTA](https://gameta.gg/ko/gta6/weapons/girardi-verro/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/girardi-verro) · [All Things How](https://allthings.how/games/gta-6/weapon/girardi-verro/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/girardi-verro/) |
| 지라르디 AZ1200 | 27 | [GameTA](https://gameta.gg/ko/gta6/weapons/girardi-az1200/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/girardi-az1200) · [All Things How](https://allthings.how/games/gta-6/weapon/girardi-az1200/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/girardi-az1200/) |
| 포춘 & 선 고스 425 | 43 | [GameTA](https://gameta.gg/ko/gta6/weapons/fortune-and-son-gorse-425/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/fortune-son-gorse-425) · [All Things How](https://allthings.how/games/gta-6/weapon/fortune-son-gorse-425/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/fortune-son-gorse-425/) |
| 슈루즈버리 드리프터 | 18 | [GameTA](https://gameta.gg/ko/gta6/weapons/shrewsbury-drifter/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/shrewsbury-drifter) · [All Things How](https://allthings.how/games/gta-6/weapon/shrewsbury-drifter/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/shrewsbury-drifter/) |
| 슈루즈버리 호보 | 18 | [GameTA](https://gameta.gg/ko/gta6/weapons/shrewsbury-hobo/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/shrewsbury-hobo) · [All Things How](https://allthings.how/games/gta-6/weapon/shrewsbury-hobo/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/shrewsbury-hobo/) |
| 메이슨 & 킨 숏스트로 | 22 | [GameTA](https://gameta.gg/ko/gta6/weapons/mason-and-keen-shortstraw/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/mason-keen-shortstraw) · [All Things How](https://allthings.how/games/gta-6/weapon/mason-keen-shortstraw/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/mason-keen-shortstraw/) |
| 굿윈 컴샷 12 | 25 | [GameTA](https://gameta.gg/ko/gta6/weapons/goodwin-comshot-12/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/goodwin-comshot-12) · [All Things How](https://allthings.how/games/gta-6/weapon/goodwin-comshot-12/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/goodwin-comshot-12/) |
| 지라르디 슈퍼400 | 29 | [GameTA](https://gameta.gg/ko/gta6/weapons/girardi-super400/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/girardi-super400) · [All Things How](https://allthings.how/games/gta-6/weapon/girardi-super400/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/girardi-super400/) |
| 코즐로프 KVGA-12 | 38 | [GameTA](https://gameta.gg/ko/gta6/weapons/kozlov-kvga-12/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/kozlov-kvga-12) · [All Things How](https://allthings.how/games/gta-6/weapon/kozlov-kvga-12/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/kozlov-kvga-12/) |
| 코즐로프 KZ-59 | 55 | [GameTA](https://gameta.gg/ko/gta6/weapons/kozlov-kz-59/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/kozlov-kz-59) · [All Things How](https://allthings.how/games/gta-6/weapon/kozlov-kz-59/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/kozlov-kz-59/) |
| 힐링어 히슨 | 44 | [GameTA](https://gameta.gg/ko/gta6/weapons/hillinger-heathen/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/hillinger-heathen) · [All Things How](https://allthings.how/games/gta-6/weapon/hillinger-heathen/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/hillinger-heathen/) |
| 듀크 556 | 56 | [GameTA](https://gameta.gg/ko/gta6/weapons/duke-556/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/duke-556) · [All Things How](https://allthings.how/games/gta-6/weapon/duke-556/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/duke-556/) |
| 코즐로프 하인드 | 55 | [GameTA](https://gameta.gg/ko/gta6/weapons/kozlov-hind/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/kozlov-hind) · [All Things How](https://allthings.how/games/gta-6/weapon/kozlov-hind/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/kozlov-hind/) |
| 폼 포이어 VF-G1 | 45 | [GameTA](https://gameta.gg/ko/gta6/weapons/vom-feuer-vf-g1/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/vom-feuer-vf-g1) · [All Things How](https://allthings.how/games/gta-6/weapon/vom-feuer-vf-g1/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/vom-feuer-vf-g1/) |
| AdB FRA | 45 | [GameTA](https://gameta.gg/ko/gta6/weapons/adb-fra/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/adb-fra) · [All Things How](https://allthings.how/games/gta-6/weapon/adb-fra/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/adb-fra/) |
| 워샘 W-22 | 24 | [GameTA](https://gameta.gg/ko/gta6/weapons/wortham-w-22/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/wortham-w-22) |
| 힐링어 M306 | 39 | [GameTA](https://gameta.gg/ko/gta6/weapons/hillinger-m306/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/hillinger-m306) · [All Things How](https://allthings.how/games/gta-6/weapon/hillinger-m306/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/hillinger-m306/) |
| 호크 & 리틀 메디에이터 | 42 | [GameTA](https://gameta.gg/ko/gta6/weapons/hawk-and-little-mediator/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/hawk-little-mediator) · [All Things How](https://allthings.how/games/gta-6/weapon/hawk-little-mediator/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/hawk-little-mediator/) |
| 워샘 W-14 | 34 | [GameTA](https://gameta.gg/ko/gta6/weapons/wortham-w-14/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/wortham-w-14) · [All Things How](https://allthings.how/games/gta-6/weapon/wortham-w-14/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/wortham-w-14/) |
| 힐링어 M306 TMR | 39 | [GameTA](https://gameta.gg/ko/gta6/weapons/hillinger-m306-tmr/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/hillinger-m306-tmr) · [All Things How](https://allthings.how/games/gta-6/weapon/hillinger-m306-tmr/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/hillinger-m306-tmr/) |
| 페어뷰 FF-SR | 17 | [GameTA](https://gameta.gg/ko/gta6/weapons/fairview-ff-sr/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/fairview-ff-sr) · [All Things How](https://allthings.how/games/gta-6/weapon/fairview-ff-sr/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/fairview-ff-sr/) |
| 슈루즈버리 SM-69 | 16 | [GameTA](https://gameta.gg/ko/gta6/weapons/shrewsbury-sm-69/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/shrewsbury-sm-69) · [All Things How](https://allthings.how/games/gta-6/weapon/shrewsbury-sm-69/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/shrewsbury-sm-69/) |
| 슈루즈버리 SMS-01 | 16 | [GameTA](https://gameta.gg/ko/gta6/weapons/shrewsbury-sms-01/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/shrewsbury-sms-01) · [All Things How](https://allthings.how/games/gta-6/weapon/shrewsbury-sms-01/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/shrewsbury-sms-01/) |
| 포춘 & 선 레어드 350 | 19 | [GameTA](https://gameta.gg/ko/gta6/weapons/fortune-and-son-laird-350/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/fortune-son-laird-350) · [All Things How](https://allthings.how/games/gta-6/weapon/fortune-son-laird-350/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/fortune-son-laird-350/) |
| 페어뷰 FF-50 | 16 | [GameTA](https://gameta.gg/ko/gta6/weapons/fairview-ff-50/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/fairview-ff-50) · [All Things How](https://allthings.how/games/gta-6/weapon/fairview-ff-50/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/fairview-ff-50/) |
| 굿윈 LMG 6 | 33 | [GameTA](https://gameta.gg/ko/gta6/weapons/goodwin-lmg-6/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/goodwin-lmg-6) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/goodwin-lmg-6/) |
| AdB M350 | 37 | [GameTA](https://gameta.gg/ko/gta6/weapons/adb-m350/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/adb-m350) · [All Things How](https://allthings.how/games/gta-6/weapon/adb-m350/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/adb-m350/) |
| 힐링어 부머 | 10 | [GameTA](https://gameta.gg/ko/gta6/weapons/hillinger-boomer/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/hillinger-boomer) · [All Things How](https://allthings.how/games/gta-6/weapon/hillinger-boomer/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/hillinger-boomer/) |
| 디버 테크 GLR40 | 5 | [GameTA](https://gameta.gg/ko/gta6/weapons/deever-tech-glr40/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/deever-tech-glr40) · [All Things How](https://allthings.how/games/gta-6/weapon/deever-tech-glr40/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/deever-tech-glr40/) |
| 하우너스 H-AT | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/hauners-h-at/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/hauners-h-at) · [All Things How](https://allthings.how/games/gta-6/weapon/hauners-h-at/) · [GTA Notes](https://gtanotes.com/en/wiki/weapons/hauners-h-at/) |
| 야구 방망이 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/baseball-bat/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/baseball-bat) |
| 브라스 너클 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/brass-knuckles/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/brass-knuckles) |
| 망치 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/hammer/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/hammer) |
| 골프채 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/golf-club/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/golf-club) |
| 나이프 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/knife/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/knife) |
| 작업용 칼 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/heavy-duty-blade/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/heavy-duty-blade) |
| 렌치 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/wrench/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/wrench) |
| 당구채 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/pool-cue/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/pool-cue) |
| 스위치블레이드 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/switchblade/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/switchblade) |
| 섬광 수류탄 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/flash-grenade/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/flash-grenade) |
| 수류탄 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/frag-grenade/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/frag-grenade) |
| 화염병 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/molotov/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/molotov) |
| 점착 폭탄 | 0 | [GameTA](https://gameta.gg/ko/gta6/weapons/sticky-bomb/) · [Leonidapedia](https://leonidapedia.wiki/ko/weapons/sticky-bomb) |
