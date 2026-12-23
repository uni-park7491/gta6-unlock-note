# 실차 이름으로 찾는 GTA6 이동수단

2026-12-23 기준 차량 정보 589종 중 414종에 디자인 비교용 검색어를 연결했다. 차량 수는 게임 안에서 별도 모델로 다루는 파생형을 포함한다. 실제 제조사의 정식 라이선스, 세부 트림, 성능이나 부품 호환을 의미하지 않는다.

## 자료와 판정 기준

- [GTA Hub 실차 대조표](https://gta-hub.eu/en/gta6/cars)와 [GTA 6 Databank](https://gta6databank.com/atlas), 기존에 수집한 GTABoss 차량별 비교 자료를 참조했다. 같은 게임 제조사라도 모델별로 대응이 다르다. 전체 제조사에 검색어를 일괄 부여하지 않는다.
- [토로스](https://www.gtabase.com/gta-6/vehicles/charred-toros)는 람보르기니 우루스를 주된 비교 대상으로, 아우디 Q8을 보조 비교 대상으로 연결한다. 우르스·우루스는 같은 검색 결과를 낸다. 게임 속 성능과 장착 부품은 [차드 토로스 공략](https://gta6kr.com/vehicles/car-donks-3)에서 별도로 다룬다.
- [덥스타](https://www.gtabase.com/gta-6/vehicles/dubsta)는 벤츠 G클래스, 지바겐, G-Wagen, G-Wagon, G63으로 찾을 수 있다. [테일게이터 S](https://www.gtabase.com/vehicles/gta-6/tailgater-s), [8F 드래프터](https://www.gtabase.com/vehicles/gta-6/8f-drafter), [애니머스](https://www.gtabase.com/vehicles/gta-6/audi-a7-rs7-2nd-gen)는 각각 아우디 RS3, RS5, RS7 등으로 찾는다.
- [카보니자르](https://www.gtabase.com/gta-6/vehicles/carbonizzare)는 [캘리포니아와 비교한 자료](https://thegta6guide.com/gta-6-vehicles/carbonizzare/)도 함께 참고했다. 후토 ’85의 디자인 비교에는 AE86 레빈, 이니셜 D 관련 공략에는 작품에서 운전하는 트레노 이름을 사용한다.
- [리아타](https://retrogems.fr/en/gta-6/vehicles/riata/), [보브캣 500](https://gta6motors.com/vehicles/declasse-bobcat-500-55/), [에이피드](https://www.gta6pros.com/vehicles/bravado-aphid)는 연식과 형태를 구분한다. 같은 모델명이더라도 실차 근거가 부족하거나 형식이 다르면 제외한다.
- 검색은 data/real-cars.js의 영문 전체 이름과 차량 정보를 연결한다. 첫 표기가 기본 비교 모델이며 검색한 표기가 다른 모델과 맞으면 일치하는 실차를 보여준다. 통합 검색은 같은 모델의 공략과 지도 지점을 묶고 지도에서 원래의 위치를 모두 찾을 수 있게 한다.

## 검증

- checks/publish.mjs에서 모델 이름 유효성, 대표 검색어, 다른 디자인과의 혼동, 영상과 지도 링크를 확인한다.
- bot/search.test.mjs는 한글, 영문, 띄어쓰기, 다른 표기, 차종별 검색과 지도 매칭을 검증한다.
