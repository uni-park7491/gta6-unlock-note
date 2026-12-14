# GTA 6 해금노트

[공략과 지도 열기](https://uni-park7491.github.io/gta6-unlock-note/) · [분홍 그라울러](https://uni-park7491.github.io/gta6-unlock-note/#car-girlypop-16) · [저주받은 나이프](https://uni-park7491.github.io/gta6-unlock-note/#g-curse)

스토리 모드에서 어떤 행동을 해야 보상이 열리는지 찾아보는 한국어 팬 가이드입니다. 모바일과 PC 브라우저에서 열립니다. 회원 가입, 광고, 결제가 없습니다.

- ‘해금 위주’로 조건이 있는 공략을 찾고 ‘필터 → 보상 사진’으로 범위를 좁힙니다. ‘얻는 것’에서 이름을 눌러 사진을 확인합니다. 사진 아래에 실제 가로와 세로 픽셀 수가 표시됩니다. ‘원본 크기’를 누르고 사진을 움직이면 세부 모습을 확인할 수 있습니다. 외부 사진은 제공 사이트에 따라 표시되지 않을 수 있습니다.
- ‘내 진행’에서 챕터와 최근 완료 미션을 입력하거나 저장 화면 한 줄을 사진으로 읽습니다. 인식한 값은 저장 전에 확인합니다. 추천은 기록한 정보로 추정하며 콘솔과 자동으로 동기화되지 않습니다.
- 기록은 현재 브라우저에 보관합니다. 책갈피와 완료 목록은 ‘이용 안내 → 저장·백업’에서 파일로 옮길 수 있습니다. 문자 인식은 기기 안에서 이루어집니다. 선택한 사진은 서버로 보내지 않습니다.

## 업데이트

별도 빌드 없이 main 브랜치의 루트를 GitHub Pages로 공개합니다. 각 데이터 파일의 첫 줄에 있는 대입문과 마지막 세미콜론을 유지합니다. 기존 책갈피와 링크가 유지되도록 항목 ID는 바꾸지 않습니다.

| 파일 | 관리할 내용 |
| --- | --- |
| [guides.js](data/guides.js) | 검색 이름, 지역, 조건, 보상, 단계, 연결된 지도 ID |
| [rewards.js](data/rewards.js) | 공략 ID별 보상 사진과 설명. 외부에서만 열리는 사진에는 `external`을 true로 설정 |
| [story.js](data/story.js) | 미션과 챕터 |
| [rules.js](data/rules.js) | 챕터 범위, 선행 미션, 시한 기준 |
| [atlas.js](data/atlas.js) | 지점 ID, 분류, x, y, 이름, 지역, 사진 경로, 유형, 에디션 |
| [closeups.js](data/closeups.js) | 지도 ID별 상세 사진 링크 |
| [sizes.js](data/sizes.js) | 원본 주소별 목록용·상세용 미리보기 두 개. 원본은 사진 확대 시 사용 |
| [geo.js](data/geo.js) | 약도용 지형, 도로, 철도 좌표 |

변경 후 `node checks/validate.mjs`로 항목과 연결 관계를 점검합니다. `python3 -m http.server 8000 --bind 127.0.0.1`로 미리 보고, 변경 내용을 main에 반영하면 Pages에서 배포합니다. 실제 인게임 조건과 사진 내용은 따로 대조합니다. 확인되지 않은 보상에는 사진을 붙이지 않습니다.

## 이용 허락

Map data from [Open GTA 6 Map](https://github.com/fbritoferreira/gta6) (fbritoferreira and contributors, © 2026), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 지명과 분류를 번역·편집하고 공개 좌표를 단순화한 뒤 약도로 다시 그렸습니다. 경계와 지점은 근사값입니다.

Rockstar Games 및 Take-Two Interactive와 제휴하지 않은 비공식 팬 프로젝트입니다. 게임의 상표와 이미지는 각 권리자에게 권리가 있습니다. 게임 스크린샷과 원본 지도 타일은 이 저장소에 포함하지 않습니다. 외부 사진을 볼 때는 사진 제공 서버로 요청이 전송됩니다.

Leaflet과 Lucide 라이선스는 [HTML](index.html) 하단의 주석에, 문자 인식 구성 요소의 고지는 [ocr/NOTICE.txt](ocr/NOTICE.txt)에 있습니다.
