// 데이터 예시 3 (음료)
const drinks = [
  "cola",
  "sprite",
  "fanta",
  "water",
  "coffee",
  "latte",
  "tea",
  "milk",
  "ade",
  "juice",
];

// 문제

// 4글자 이하인 음료만 뽑아내기.

// "t"가 포함된 음료를 전부 "맛있다"라는 문자열로 바꾸기.

// "a"로 끝나는 음료만 찾기.

// 모든 음료를 대문자로 바꾼 다음, "DRINK: "라는 접두어 붙이기.

const quiz = drinks.filter((x) => x.length <= 4);
console.log(quiz);

const quiz1 = drinks.map((x) =>
  x.includes("t") ? x + " 맛있다" : x + " 그냥 그러네"
);
console.log(quiz1);

const quiz2 = drinks.filter((x) => x.endsWith("a"));
console.log(quiz2);

const quiz3 = drinks.map((x) => "DRINK " + x.toUpperCase());
console.log(quiz3);
