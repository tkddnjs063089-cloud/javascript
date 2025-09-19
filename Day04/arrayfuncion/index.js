const arr = [1, 3, 5, 7, 9];

//arr
// push,pop,shifr,unshift
// map: 안에 있는 요소를 바꾸는 함수
// filter: 안에 있는 요소를 조건에 의하여 걸르기

// const biggerFive = (x) => {
//   return x >= 5;
// };

// const first = arr.filter(biggerFive);
// console.log(first);

// const biggerthree = (x) => {
//   return x >= 3 && x < 7;
// };

// const second = arr.filter(biggerthree);
// console.log(second);

const quiz = (x) => {
  return x == 5;
};
const result = arr.some(quiz);
console.log(result);

const quiz1 = (x) => {
  return x % 2 == 0;
};
const result1 = arr.some(quiz1);
console.log(result1);
