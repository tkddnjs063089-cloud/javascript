window.console.log(`1번 문제`);
const square = window.prompt(`한 변의 길이`);
window.console.log(`${square}인 정사각형의 넓이:${Number(square * square)}`);
window.console.log(`===================================`);
window.console.log(`2번 문제`);
const floor = window.prompt(`삼각형의 밑변`);
const high = window.prompt(`삼각형의 높이`);
window.console.log(
  `맡변${floor}과 높이 ${high}인 삼각형의 넓이:${Number((floor * high) / 2)}`
);
window.console.log(`===================================`);
window.console.log(`3번 문제`);
const japen = window.prompt(`일본 얼마 들고 갈거임?`);
window.console.log(`${japen}원 들고 가면 ${Number(japen) / 9.41}엔 입니다!`);
window.console.log(`===================================`);
window.console.log(`4번 문제`);
const minuit = window.prompt(`숫자 불러`);
window.console.log(
  `그 숫자를 분이라고 보면 ${minuit}분이고 초로 바꾸면 ${
    Number(minit) * 60
  }초임`
);
