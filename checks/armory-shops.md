# 총포상과 사격장 검수 기록

2026-12-21 KST · GTA VI 스토리 모드 · 공개된 게임 자료와 상점 화면 기록을 대조했다. 직접 플레이로 확인한 결과는 없다.

- 기존 지도 <code>data/atlas.js</code>의 ammu-nation 24개와 사격장 2곳을 연결했다. 지도 ID에서 020은 건너뛴다. 로저스 랜치는 shooting-range-004, 그리핀은 shooting-range-014다.
- 상점 22곳에 파생형 26종, 사격장 2곳에 2종이다. 햄릿 트레이더스와 크로스타운 폰 앤 건은 확인된 고유 모델이 없다.
- 일반형은 17곳에서 221개의 판매 기록을 확인했다. 두 매장에서 판매하는 같은 총은 두 건으로 센다. 번들은 13곳에서 32건을 확인했다. 빈 목록은 자료 부족을 포함한다. 입점 총포상의 분류만으로 다른 지점의 재고를 복제하지 않았다.
- 일반형 판매 기록은 매장 메뉴의 잠김, 보유, 일시 품절도 포함한다. 추가 구매 안내의 숫자는 진행 중인 세이브에서 남은 개수다. 고정된 총 구매량이나 챕터 조건으로 환산하지 않았다.
- 가격 단위는 게임 달러다. 파생형 가격은 기본가다. 번들의 price는 총기와 개조가 포함된 금액이고 owned는 총기 보유 시 부품 적용 금액이다. 단독 표시 가격만 있는 경우 화면의 수치를 유지했다. 없는 가격은 null이다.
- 빅 샷의 KZ-59는 총기 포함 $3,500 및 $3,620 기록이 있고 보유 후 부품 $2,370 표시가 있다. 테케스타의 K17 부품은 $1,495 및 $1,595 기록이 있어 둘 다 표기했다. 별도의 오차나 할인율을 가정해 가격을 계산하지 않았다.
- 잭슨 번들 3종과 사냥용 W-22 번들 2종은 위력, 명중률, 조작성, 사거리 순서로 원자료의 완성 수치를 넣었다. 번들의 탄창 미확인은 null이다.
- 파생형 28개의 영문 키와 원형은 <code>data/armory-art.js</code>의 구매 항목과 일치한다. 한글 명칭은 검색용 표기다. 공개 카드 주소 28개는 HEAD 응답이 image/webp 및 200이었다.

## 교차 확인과 예외

- [진행 메뉴의 능력치와 기본 가격](https://leonidapedia.wiki/weapons)을 기준으로 삼았다. [GTA6DB](https://gta6db.io/weapons)의 상점 네 수치를 추출할 수 있던 24개 중 22개가 일치했다. [리틀 쿠바 하인드](https://gta6db.io/weapons/little-cuba-hind)와 [핀크레더블 레어드 350](https://gta6db.io/weapons/fincredible-laird-350)은 다르므로 지점 안내에 상점 수치도 기입했다. 별도 공개 자료에서 차이가 난 [파이어브레이크 SM-69](https://allthings.how/gta-6-firebreak-sm-69/)도 같다. 차이의 원인은 미확인이다.
- 리틀 쿠바 하인드, 배셔 고스 425, 백도어 호보의 원형은 게임 파일상 공유 계열보다 매장 영문 품목을 우선했다. [리틀 쿠바 하인드](https://gta6db.io/weapons/little-cuba-hind) · [배셔 고스 425](https://gta6db.io/weapons/basher-gorse-425) · [백도어 호보](https://allthings.how/gta-6-zenons-pawn-shop/)
- [두 사격장의 보상과 구매 조건](https://www.gtaboss.gg/gta-6/guides/gta-6-shooting-ranges)과 [그리핀 금메달 18개](https://vicelegend.com/en/entry/pocketblast-dsg)를 확인했다. 로저스 랜치는 24개다. 나이트메어 KZ-59의 탄창은 상점 화면 40발을 적용하고 도감 기록 30발도 안내에 남겼다.
- [잭 쉬페 H&L .38 에디션 조건](https://gtaafterdark.com/guides/unique-weapon-045/)과 [사냥 전문점 두 곳의 W-22](https://openleonida.com/wiki/weapons/)를 별도로 확인했다.
- 척스의 첫 구매 임무와 겔혼 아웃피터스의 선택 임무는 <code>data/story.js</code>의 한국어를 사용했다. 지도 구역은 <code>data/atlas.js</code>의 기존 분류를 유지하고 지점별 세부 동네는 안내에서 보강했다.

## 지점과 메뉴별 참고 자료

- [상점별 재고 분류 및 전용 무기 대조](https://gta6versity.com/en/guides/gta-6-ammu-nation-gun-stores-all-24-locations-unique-weapons) — 표준 15곳, 확장 6곳, 사냥 2곳, 소형 1곳. 서부 리처드슨은 표준.
- [매장별 전용 무기 28종과 진열장 이용법](https://allthings.how/gta-6-unique-weapons/) — 상점 이름과 파생형 연결, 나이트메어 KZ-59의 구매 화면 탄창 40발.
- [24개 지점의 입지와 품목](https://gta6smash.com/guides/gta-6-weapons-ammu-nation-prices-body-armor/) — 간판과 주변 건물, 1챕터 ‘무장하기’ 및 2챕터 ‘총 챙기기’, W-22 일반형 판매처 2곳과 정가 $1,100.
- [확장 매장 6곳과 척스의 재고](https://gtadojo.com/weapons/shops) — 기관총, 발사기, 저격소총의 확장 지점별 판매 기록.
- [상점별 가격과 진행도에 따른 재고](https://gtaplaybook.com/gta6/guides/buying-weapons-and-ammo/) — 빅 샷의 일반형 목록 보완, 초기 품절과 은행 계좌, 장총 및 사냥 전문점 구분.
- [빅 샷과 햄릿 트레이더스의 품목 비교](https://allthings.how/gta-6-big-shots-gun-store/) — 빅 샷, 필스, 잭슨, 프레스티지에서 번들 3종씩. 빅 샷의 KZ-59는 보유 상태별 가격을 확인. 건스 어플렌티의 드리프터 번들 포함.
- [잭슨 파이어암스](https://allthings.how/gta-6-jackson-firearms/) — 일반형 31종과 3개 번들의 수치 변화. 소유 표시만 확인되는 에디션 리볼버 모건은 매장 구매 항목에서 제외.
- [테케스타와 임무 중 첫 매장](https://allthings.how/gta-6-how-to-buy-guns-ammu-nation/) — 첫 임무의 장총 구매 제한. 테케스타의 번들 3종과 K17 보유 가격 차이.
- [비프 건 서플라이](https://allthings.how/gta-6-biffs-gun-supply/) — 보유 모어랜드 850 부품 가격 및 품절 사례, 권총과 리볼버 및 기관단총.
- [두 사냥 전문점의 W-22 번들 비교](https://allthings.how/gta-6-rusty-willis-jr-hunting-supplies/) — 러스티 윌리스 주니어 번들 4종, 건스 어플렌티의 W-22, 타깃 덱 1과 9의 조건.
- [아이언 앤 오크](https://allthings.how/gta-6-iron-and-oak/) — 기관단총 번들 3종, 발사기와 진열장.
- [사격장 상점과 코스](https://allthings.how/gta-6-griffin-shooting-range-rodgers-ranch-location/) — 그리핀 사격장 번들 3종의 표시가, 두 사격장 코스.
- [그리핀 일반형 산탄총](https://allthings.how/gta-6-shotguns/) — 산탄총 11종.
- [척스, 포트 겔혼 전당포, 제논 전당포](https://allthings.how/gta-6-ammu-nation-prices-gun-stats/) — 초기 척스의 12종과 전당포별 메뉴를 구분.
- [제논 전당포](https://allthings.how/gta-6-zenons-pawn-shop/) — 번들 탭 미표시, 백도어 호보의 진열장과 개조 제한.
- [러스티 윌리스 주니어](https://allthings.how/gta-6-firebreak-sm-69/) — 파이어브레이크 SM-69의 진열장 수치, 머스탱 .357 판매 확인.
- [필스, 겔혼 아웃피터스, 바이스 시티 파이어암스](https://gitm.gg/guides/gta-6-ammu-nation/) — 추가 구매 수가 표시되는 번들, 포트 겔혼 전당포 듀크 1922 구매.
- [척스 번들의 영상 기록을 다룬 기사](https://macetesgta6.com.br/en/tip/gta-6-gun-store-unique-weapons/) — 모어랜드 850은 총기 포함, 듀크 556은 보유 총기용. 초기 방문에는 번들 메뉴가 없어 차이를 지점 안내에 명시.
- [드리프터 매장 가격](https://gameta.gg/ko/gta6/weapons/shrewsbury-drifter/) — 겔혼 아웃피터스의 일반 드리프터와 전용 다크나이트 드리프터 구분.

## 지점별 확인 건수와 파생형 원자료

| 지도 ID | 매장 | 일반형 | 번들 | 파생형 자료 |
|---|---|---:|---:|---|
| ammu-nation-001 | Phil's Ammu-Nation | 18 | 3 | [Star Spangled 556](https://leonidapedia.wiki/weapons/star-spangled-556) · [Honky Tonk Mustang .357](https://leonidapedia.wiki/weapons/honky-tonk-mustang-357) |
| ammu-nation-002 | Pawn & Gun - Port Gellhorn | 4 | 0 | [Basher Gorse 425](https://leonidapedia.wiki/weapons/basher-gorse-425) |
| ammu-nation-003 | Vice City Gun & Pawn | 0 | 0 | [Bruiser Super400](https://leonidapedia.wiki/weapons/bruiser-super400) |
| ammu-nation-004 | Iron & Oak | 10 | 3 | [Dazzler DW-9](https://leonidapedia.wiki/weapons/dazzler-dw-9) · [Iron & Oak WCR1](https://leonidapedia.wiki/weapons/iron-oak-wcr1) |
| ammu-nation-005 | Barrage Gun Supply | 0 | 0 | [Mossy Mediator](https://leonidapedia.wiki/weapons/mossy-mediator) |
| ammu-nation-006 | Chuck’s Tackle & Shot | 12 | 2 | [Mahi Nipper .38](https://leonidapedia.wiki/weapons/mahi-nipper-38) |
| ammu-nation-007 | Guns Aplenty! | 1 | 2 | [Fincredible Laird 350](https://leonidapedia.wiki/weapons/fincredible-laird-350) |
| ammu-nation-008 | Richardson Hunting Supplies | 0 | 0 | [Shack Attack W-14](https://leonidapedia.wiki/weapons/shack-attack-w-14) |
| ammu-nation-009 | Woodhatch | 10 | 0 | [Woodhatch Longshot](https://leonidapedia.wiki/weapons/woodhatch-longshot) |
| ammu-nation-010 | Big Shots | 51 | 3 | [The Silver 1922](https://leonidapedia.wiki/weapons/the-silver-1922) · [Sand Storm ES9](https://leonidapedia.wiki/weapons/sand-storm-es9) |
| ammu-nation-011 | Hamlet Traders | 30 | 0 | 미확인 |
| ammu-nation-012 | Tequesta Guns & Ammo | 0 | 3 | [Moneymaker W-10](https://leonidapedia.wiki/weapons/moneymaker-w-10) |
| ammu-nation-013 | Vice City Firearms | 0 | 1 | [Neon Sunset Type 9](https://leonidapedia.wiki/weapons/neon-sunset-type-9) |
| ammu-nation-014 | Martez Empenos | 0 | 0 | [Little Cuba Hind](https://leonidapedia.wiki/weapons/little-cuba-hind) |
| ammu-nation-015 | Jackson Firearms | 31 | 3 | [Spangled Vatra](https://leonidapedia.wiki/weapons/spangled-vatra) |
| ammu-nation-016 | Pawn & Gun - Crosstown | 0 | 0 | 미확인 |
| ammu-nation-017 | Quickscope | 0 | 0 | [Rogue Alpha DRX](https://leonidapedia.wiki/weapons/rogue-alpha-drx) |
| ammu-nation-018 | Black Eagle | 10 | 0 | [Nite Raptor K17](https://leonidapedia.wiki/weapons/nite-raptor-k17) · [Nitepower AZ1200](https://leonidapedia.wiki/weapons/nitepower-az1200) |
| ammu-nation-019 | Zenon’s Pawn Shop | 5 | 0 | [Backdoor Hobo](https://leonidapedia.wiki/weapons/backdoor-hobo) |
| ammu-nation-021 | Prestige Firearms | 10 | 3 | [Vice City Heathen](https://leonidapedia.wiki/weapons/vice-city-heathen) |
| ammu-nation-022 | Tactical Outlet Guns | 0 | 0 | [Watcher Pro Moreland 850](https://leonidapedia.wiki/weapons/watcher-pro-moreland-850) |
| ammu-nation-023 | Gellhorn Outfitters | 1 | 1 | [Darknite Drifter](https://leonidapedia.wiki/weapons/darknite-drifter) |
| ammu-nation-024 | Biff’s Gun Supply | 11 | 1 | [Jack Sheepe H&L .38](https://leonidapedia.wiki/weapons/jack-sheepe-h-l-38) |
| ammu-nation-025 | Rusty Willis Jr. Hunting Supplies | 5 | 4 | [Firebreak SM-69](https://leonidapedia.wiki/weapons/firebreak-sm-69) |
| shooting-range-004 | Rodgers Ranch & Shooting Range | 1 | 0 | [Nightmare KZ-59](https://leonidapedia.wiki/weapons/nightmare-kz-59) |
| shooting-range-014 | Griffin Shooting Range | 11 | 3 | [Pocketblast DSG](https://leonidapedia.wiki/weapons/pocketblast-dsg) |

## 2026-12-21 파생형 실제 장탄수 재대조

기존 값은 LeonidaPedia의 게임 파일 Magazine 값이었다. 개조된 상태로 판매되는 파생형과 기본 계열의 탄창은 다를 수 있다. GameTA의 해당 파생형 Mag size와 GTAPlaza의 해당 모델 Magazine이 일치한 9종은 두 도감의 값을 적용했다. 두 도감이 같은 원자료를 썼을 가능성이 있다. 콘솔에서 직접 측정하지 않았다.

마히 니퍼 .38은 GameTA 6발, LeonidaPedia 8발이며 GTAPlaza도 양쪽 수치가 충돌한다고 명시한다. 이 모델의 진열장 두 번째 화면을 확인하기 전까지 장탄수를 비운다. [나이트메어 KZ-59](https://allthings.how/gta-6-unique-weapons/)는 실제 진열장의 40발 표시가 확인되어 그 값을 유지했다.

| 모델 | 이전 | 반영 | 자료 |
|---|---|---|---|
| Star Spangled 556 | 30발 | 40발 | [GameTA](https://gameta.gg/gta6/weapons/star-spangled-556/) · [GTAPlaza](https://gtaplaza.com/weapons/star-spangled-556/) |
| Dazzler DW-9 | 15발 | 30발 | [GameTA](https://gameta.gg/gta6/weapons/dazzler-dw-9/) · [GTAPlaza](https://gtaplaza.com/weapons/dazzler-dw-9/) |
| Mahi Nipper .38 | 8발 | 미확인 | [GameTA](https://gameta.gg/gta6/weapons/mahi-nipper-38/) · [GTAPlaza](https://gtaplaza.com/weapons/mahi-nipper-38/) |
| Shack Attack W-14 | 20발 | 30발 | [GameTA](https://gameta.gg/gta6/weapons/shack-attack-w-14/) · [GTAPlaza](https://gtaplaza.com/weapons/shack-attack-w-14/) |
| Moneymaker W-10 | 20발 | 50발 | [GameTA](https://gameta.gg/gta6/weapons/moneymaker-w-10/) · [GTAPlaza](https://gtaplaza.com/weapons/moneymaker-w-10/) |
| Neon Sunset Type 9 | 10발 | 20발 | [GameTA](https://gameta.gg/gta6/weapons/neon-sunset-type-9/) · [GTAPlaza](https://gtaplaza.com/weapons/neon-sunset-type-9/) |
| Little Cuba Hind | 30발 | 40발 | [GameTA](https://gameta.gg/gta6/weapons/little-cuba-hind/) · [GTAPlaza](https://gtaplaza.com/weapons/little-cuba-hind/) |
| Nite Raptor K17 | 12발 | 17발 | [GameTA](https://gameta.gg/gta6/weapons/nite-raptor-k17/) · [GTAPlaza](https://gtaplaza.com/weapons/nite-raptor-k17/) |
| Vice City Heathen | 30발 | 20발 | [GameTA](https://gameta.gg/gta6/weapons/vice-city-heathen/) · [GTAPlaza](https://gtaplaza.com/weapons/vice-city-heathen/) |
| Watcher Pro Moreland 850 | 5발 | 8발 | [GameTA](https://gameta.gg/gta6/weapons/watcher-pro-moreland-850/) · [GTAPlaza](https://gtaplaza.com/weapons/watcher-pro-moreland-850/) |
