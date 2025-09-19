// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const three = (x) => {
//   return x * 3;
// };
// const result1 = arr.map(three);

// const small = (x) => {
//   return x > 5 ? x * 3 : x * 2;
// };
// const result2 = arr.map(small);

// const holjjak = (x) => {
//   return x % 2 == 1 ? "🍔" : "💛";
// };
// const result3 = arr.map(holjjak);

// const back = (x) => {
//   return `${x}:00`;
// };
// const result4 = arr.map(back);

// console.log(result3);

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

const words = (x) => {
  return x.length;
};
const result = fruits.map(words);

const texts = (x) => {
  return x.length(x) >= 6 ? x.touppercase() :  }
const honey = (x) => {
  if (x.startwith("a") || x.startwith("b")) {
    return "꿀맛";
  } else {
    return "노맛";
  }
};
const firstbig = (x) => {
  return x[0].touppercase() + x.slice(1, x.length +1)
};
const obtype = (x) => {
  return `name:${x}, length:${x.length}`;
};
const result1 = fruits.map(texts);
const result2 = fruits.map(honey);
const result3 = fruits.map(firstbig);
const result4 = fruits.map(obtype);

console.log(result);
console.log(result1);
console.log(result2);
console.log(result3);
console.log(result4);
