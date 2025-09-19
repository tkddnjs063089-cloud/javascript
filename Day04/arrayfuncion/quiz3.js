//1. 6글자 이상만 과일 남기기
//2. 알파벳 m이 들어가면 없애기

// const quiz = (x) => {
//   return x.length > 6;
// };
// const result = fruits.filter(quiz);
// console.log(result);

// const quiz1 = (x) => {
//   return !x.includes("m");
// };
// const result1 = fruits.filter(quiz1);
// console.log(result1);

// const result2 = fruits.filter(
//   (x) => !["a", "e", "i", "o", "u"].some((v) => x.startsWith(v))
// );

// console.log(result2);

//i,e를 포함하고 문자 길이가 4글자 이상인 애들만 찾고, 대문자화하기

const fruits = [
  "watermelon",
  "apple",
  "melon",
  "grape",
  "banana",
  "peach",
  "kiwi",
  "pineapple",
  "strawberry",
  "orange",
  "plum",
];

const result3 = fruits.filter((x) =>
  ["i", "e"]
    .some((v) => x.includes(v))
    .filter((x) => x.length >= 4)
    .map((v) => v.toUpperCase())
);
console.log(result3);
