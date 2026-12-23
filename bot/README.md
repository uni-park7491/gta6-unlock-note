# GTA6 KOREA 디스코드 공략 봇

서버 채팅창에서 명령어를 선택하고 검색어를 입력한다. 자동완성에서 장소를 고르거나 검색어 그대로 실행할 수 있다. 결과는 요청자에게만 보인다. 좌표가 있는 항목의 지도 버튼은 첫 위치를 바로 연다.

| 명령어 | 검색어 예시 | 표시 내용 |
|---|---|---|
| /공략 | 고급추적기, DSLR, 드리프트 | 진행 조건, 관련 글, 상세 공략 |
| /차량 | 후토, 에메루스 | 차량별 위치, 확인된 등록비와 판매가 |
| /지도 | 햄릿 경찰서, 헬스장 | 해당 장소를 중심으로 연 지도 |

## 배포와 확인

- 사이트 배포 시 같은 공개 자료로 검색 색인을 다시 만든다. Discord가 서명한 요청만 `/api/discord/interactions`에서 처리한다. 검색어와 사용자 정보를 별도로 기록하지 않는다. 사이트 로그인 설정, 대화 읽기 권한, 상시 실행 컴퓨터가 필요 없다.
- 운영 환경인 `gta6kr-production`의 변수는 `DISCORD_APPLICATION_ID`, `DISCORD_PUBLIC_KEY`, `DISCORD_GUILD_ID`, `DISCORD_CHANNEL_ID`다. 마지막 값은 공략 업데이트 채널이다. `DISCORD_BOT_TOKEN`은 이 환경의 비밀값에만 넣는다. 로그인용 Client Secret과 구분한다.
- 서버 설치에는 bot과 applications.commands 범위, 채널 보기·메시지 보내기·링크 첨부만 요청한다. 웹 배포 후 Discord Developer Portal에서 Interactions Endpoint URL을 https://gta6kr.com/api/discord/interactions 로 저장한다.
- GitHub Actions의 **Configure GTA6 KOREA commands**를 main에서 실행한다. 해당 서버의 세 명령어만 등록하고 다시 조회한다. 최초 사용 안내가 필요할 때만 알림 옵션을 선택한다. 채널에서 실제 명령어와 지도 버튼까지 확인한다.
- main에 공략 데이터 변경을 푸시하면 사이트 배포 검증 후 새 공략·주요 공략 수정·패치·버그 변경을 한 메시지에 모은다. 수동 배포, 재실행, 그림 호스트나 UI만 바꾼 커밋은 알리지 않는다. 비교 대상은 `announce.mjs`의 snapshot에서 읽는 자료다. 알림은 전용 웹훅을 사용하며 전송 전후에 채널을 대조한다. 웹훅 주소는 같은 환경의 비밀값 `DISCORD_WEBHOOK_URL`에만 넣고, 자동 발송을 중단하려면 해당 비밀값을 지운다. 봇 토큰은 검색 서버에 전달되지 않는다.

## 로컬 검사

저장소 루트에서 Node 24 이상으로 실행한다. 외부로 메시지를 보내지 않는다.

```sh
node checks/build.mjs
node bot/catalog.mjs
node --test bot/*.test.mjs
```
