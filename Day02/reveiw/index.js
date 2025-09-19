const score = Number(window.prompt("점수 몇점임?"));
const check = score >= 60 ? "합격" : "불합격";
window.console.log(check);

const num = Number(window.prompt("숫자좀 불러봐"));
const num_1 = Number(window.prompt("숫자좀 하나 더 불러봐"));
const num_2 = num >= num_1 ? num : num_1;
window.console.log(num_2);

const anynum = Number(window.prompt("숫자 아무거나 불러보셈"));
const result2 = anynum > 0 ? "양수" : anynum < 0 ? "음수" : 0;
window.console.log(result2);

const num_b = Number(window.prompt("홀 짝 골라줌"));
const b_num = num_b % 2 == 1 ? "홀수" : "짝수";
window.console.log(b_num);
