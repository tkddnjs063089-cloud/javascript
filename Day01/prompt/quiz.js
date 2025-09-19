const birth_year = window.prompt("몇년도에 태어나셨나요?");
const birth_month = window.prompt("몇월에 태어나셨나요?");
const birth_day = window.prompt("몇일에 태어나셨나요?");
window.console.log(
  `당신의 태어난 때는 ${birth_year}년 ${birth_month}월 ${birth_day}일 이시군요!`
);

const low_school = window.prompt("어느 초등학교 나오셨어요?");
const medle_school = window.prompt("어느 중학교 나오셨어요?");
const high_school = window.prompt("어느 고등학교 나오셨어요?");

window.console.log(
  `당신의 학교 이력 ${low_school}초등학교${medle_school}중학교${high_school}고등학교`
);

const first = window.prompt("베라에서 제일 좋아하는 아이스크림이 뭐에요?");
const twoth = window.prompt("두번째는요?");
const thirth = window.prompt("세번째는요?");

window.console.log(
  `파인트 컵에 ${first}맛 ${twoth}맛 ${thirth}맛을 담아서 드립니다`
);
