// Public community invitations, independent of account login.
;(() => {
 const kakao='https://open.kakao.com/o/p2N9NF2i'
 const discord='https://discord.gg/3RJbJQ9KpY'
 const talk='<svg viewBox="0 0 26 24" aria-hidden="true" fill="currentColor"><path d="M13 1.8C6.1 1.8.5 6 .5 11.2c0 3.4 2.3 6.3 6 8l-1.3 4c-.1.5.3.7.7.5l5.3-3.3 1.8.1c6.9 0 12.5-4.2 12.5-9.3S19.9 1.8 13 1.8Z"/><path fill="#fee500" d="M4 9h4v1H6.6v4H5.4v-4H4zm5.4 0h1.3l1.7 5h-1.3l-.3-1H9.2l-.3 1H7.7zm.6 1.3-.5 1.7h1zM13 9h1.2v4h2v1H13zm3.8 0H18v2l1.6-2H21l-2 2.3 2 2.7h-1.5l-1.3-1.9-.2.3V14h-1.2z" fill-rule="evenodd"/></svg>'
 const game='<svg width="23" height="20" viewBox="0 0 24 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M20.3 2.1A19 19 0 0 0 15.6.6l-.6 1.3a17 17 0 0 0-6 0L8.4.6a19 19 0 0 0-4.7 1.5A19.8 19.8 0 0 0 .3 16.4a19 19 0 0 0 5.8 3l1.2-2.1-1.9-1 .5-.4a13.8 13.8 0 0 0 12.2 0l.5.4-1.9 1 1.2 2.1a19 19 0 0 0 5.8-3 19.8 19.8 0 0 0-3.4-14.3ZM8 8a2.2 2.5 0 1 1 0 5 2.2 2.5 0 0 1 0-5Zm8 0a2.2 2.5 0 1 1 0 5 2.2 2.5 0 0 1 0-5Z"/></svg>'
 const arrow='<svg class="ci-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12"/></svg>'
 const banner=(id,href,mark,title,caption,room)=>
  '<a class="ci-banner" data-invite="'+id+'" href="'+href+'" target="_blank" rel="noopener noreferrer" aria-label="'+room+' '+title+' 참여하기 (새 탭)">'+
  '<span class="ci-mark">'+mark+'</span><span class="ci-copy"><strong>'+title+'</strong><span>'+caption+'</span></span>'+arrow+'</a>'
 function html(compact=false){
  return '<div class="ci-invites'+(compact?' ci-compact':'')+'">'+
   banner('kakao',kakao,talk,'카카오톡 오픈채팅','궁금한 공략 물어보기','GTA6 KOREA 커뮤니티')+
   banner('discord',discord,game,'디스코드','같이 할 크루 찾기','GTA6 KOREA')+
   '</div>'
 }
 window.CommunityLinks=Object.freeze({discord,kakao,html})
})()

;(()=>{
 const photo='photos/sunset-flight.jpg'
 const questions=[
  ['GTA6 한국어 공략은 어디서 볼 수 있나요?', 'GTA6 KOREA는 GTA VI를 한국어로 즐기는 플레이어가 공략과 지도를 공유하는 비공식 팬 커뮤니티예요. 사이트에서 해금 조건과 지도, 스토리 공략을 로그인 없이 볼 수 있어요.'],
  ['카카오톡 오픈채팅은 어떻게 들어가나요?', '위의 카카오톡 배너에서 ‘GTA6 KOREA 커뮤니티’ 방 이름을 확인하고 참여하세요. 카카오톡에서 바로 대화를 나누고 싶을 때 편해요.'],
  ['디스코드에서 같이 할 사람은 어떻게 찾나요?', '디스코드 배너로 GTA6 KOREA 서버에 들어가 ‘처음에 읽기’를 확인하세요. ‘크루 모집’에 기종과 접속 시간대를 남기고, 음성으로 대화할 때는 ‘크루 라운지’를 이용하세요.'],
  ['사이트 로그인과 채팅방 참여는 어떻게 다른가요?', '게시글이나 댓글을 쓰고 제보할 때는 사이트에 로그인하세요. 디스코드로 로그인해도 서버에는 자동으로 가입되지 않아요. 채팅방은 각 배너를 통해 따로 참여할 수 있어요.'],
  ['스포일러가 있는 질문은 어디에 남기나요?', '디스코드의 ‘스포일러 토론’에서 먼저 챕터를 알려 주세요. 결말이나 반전은 가려서 올리고, 다른 사람의 개인정보나 인증 코드는 공유하지 마세요.']
 ]
 window.JoinGuide={
  id:'join',path:'/community/join',title:'GTA6 한국 커뮤니티 · 카카오톡 오픈채팅과 디스코드',photo,
  description:'GTA6 KOREA 비공식 팬 커뮤니티의 카카오톡 오픈채팅방과 디스코드 초대 링크입니다. 공략을 묻고 발견한 장소를 제보하거나 기종과 시간대가 맞는 크루를 찾으세요.',
  keywords:'카톡 오픈카톡 카카오 오픈톡 단톡방 오카 옵챗 오픈채팅방 디코 디스코드 서버 한국 커뮤니티 링크 초대 가입 같이 할 사람 크루 모집 GTA VI Discord KakaoTalk',
  html:`<article class="learn ci-page">
   <div class="lr-lead"><div><span>GTA6 KOREA　/　비공식 팬 커뮤니티</span><h1>카카오톡과 디스코드 참여하기</h1>
   <p>공략을 묻거나 함께할 사람을 찾고 싶을 때, 편한 채팅방을 선택하세요.</p></div>
   <a class="lr-capture" href="${photo}" target="_blank" rel="noopener noreferrer" aria-label="노을 속 경비행기 사진 원본 보기 (새 탭)">
    <img src="${photo}" width="1280" height="720" alt="붉은 노을이 비치는 수로 위를 나는 경비행기"><span>원본 보기 ↗</span>
   </a></div>
   ${window.CommunityLinks.html()}
   <div class="ci-local"><a data-go="community" href="#community">커뮤니티 게시판 ›</a><a href="#community-crew">크루 모집 ›</a><a href="#hunt-guide">사냥 공략 ›</a><a href="#all">해금노트 ›</a></div>
   ${questions.map(([q,a])=>`<section><h2>${q}</h2><p>${a}</p></section>`).join('')}
  </article>`
 }
})()
