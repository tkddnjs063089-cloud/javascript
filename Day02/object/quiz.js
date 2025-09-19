//const first = prompt("E에요? I에요?");
//const second = prompt("S에요? N에요?");
//const thith = prompt("T에요? F에요?");
//const fourth = prompt("J에요? P에요?");쥐띠 몇년생

//const mbti = {
//  E: "외향",
//  I: "내향",
//  S: "감각",
//  N: "직관",
//  T: "이성",
//  f: "감성",
//  J: "계획",
//  P: "즉흥",
//};

//alert(`${mbti[first]}${mbti[second]}${mbti[thith]}${mbti[fourth]}`);

const birth = prompt("몇년생이신가요?");

const anymals = [
  "원숭이",
  "닭",
  "개",
  "돼지",
  "쥐",
  "소",
  "호랑이",
  "토끼",
  "용",
  "뱀",
  "말",
  "양",
];
window.console.log(`${anymals[birth % 12]}`);
