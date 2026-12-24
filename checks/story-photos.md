# 스토리 임무 이미지 대조 기록

2026년 12월 24일에 `data/story.js`의 198개 ID를 기준으로 대조했다. 메인 109개, 선택 15개, 놓칠 수 있음 11개, 낯선 사람 63개다. 기존 순번과 제목은 유지한다.

## 이미지 선정

- [GTA 6 Guides 임무 목록](https://gta6guides.cc/missions/)에서 개별 임무 페이지의 제목과 대표 이미지 설명을 확인했다. 192개 항목은 각 페이지에서 제공하는 WebP를 연결한다. [프롤로그](https://gta6guides.cc/missions/prologue/)와 [간호사 놀이](https://gta6guides.cc/missions/play-nurse/)가 예시다.
- [브렛의 타겟 덱](https://gta6guides.cc/missions/bret-s-hunting-decks/)은 영문 제목이 ‘Bret’s Hunting Decks’이지만 본문에서 브렛 보겔의 사냥 의뢰 15개를 ‘Target Decks’라고 설명해 일치함을 확인했다.
- 파파 오다시티 의뢰 6개는 대표 이미지가 같은 파일이었다. 아래 PowerPyx의 개별 공략에서 서로 다른 플레이 화면을 골랐다. 출처 표시는 원본 그대로 유지한다.

| 임무 | 선택한 화면 |
| --- | --- |
| [미지의 스턴트맨](https://www.powerpyx.com/gta-6-the-unknown-stuntman-walkthrough/) | 야외 무대 |
| [타이어의 시련](https://www.powerpyx.com/gta-6-trial-by-tire-meet-the-audacity-engineer-walkthrough/) | 코스의 오토바이 |
| [오다시티 스턴트](https://www.powerpyx.com/gta-6-audacity-stunts-walkthrough/) | 점프 중인 오토바이 |
| [고래잡이](https://www.powerpyx.com/gta-6-catching-a-whale-help-papa-audacity-walkthrough/) | 도심 상공의 경비행기 |
| [사표 내세요, 집을 파세요](https://www.powerpyx.com/gta-6-quit-your-job-sell-your-house-help-papa-audacity-walkthrough/) | 샌드킹 |
| [오다시티](https://www.powerpyx.com/gta-6-the-audacity-attend-the-launch-party-walkthrough/) | 휴대폰의 코인 시세 |

## 확인 범위

`data/story-photos.js`에서 임무 ID별로 이미지 주소와 출처 원문 주소를 함께 제공한다. `exact`는 해당 임무의 공략에 사용된 이미지를 뜻한다. 일부 대표 이미지는 지도, 휴대폰 화면 또는 보상 물품이다. 게임기에서 모든 임무를 직접 재현한 기록은 아니다.

- Node에서 스토리 원본과 이미지 목록을 순서대로 실행해 ID 198개가 모두 연결되고 캡션에 누락이 없음을 확인했다.
- 최종 198개 이미지 주소를 해당 출처 페이지와 대조하고, 파일을 디코딩해 축소본으로 검토했다. SHA-256 기준 고유 파일 198개, 합계 6,643,943바이트였다.
- 960×540 182개, 832×468 8개, 768×432 6개, 754×423 1개, 960×607 1개다.
- 이미지 원본은 저장소에 포함하지 않는다. 외부 호스트의 정책, 경로나 파일이 바뀌면 링크 재검사가 필요하다.
