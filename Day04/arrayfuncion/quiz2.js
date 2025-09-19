const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const quiz = (x) => {
  return x <= 5;
};
const hint = arr.filter(quiz);
console.log(hint);

const quiz1 = (x) => {
  return x === 2 || x === 5;
};
const hint1 = arr.filter(quiz1);
console.log(hint1);

const quiz2 = (x) => {
  return x % 2 == 0;
};
const hint2 = arr.filter(quiz2);
console.log(hint2);

const quiz3 = (x) => {
  return x ** x < 50;
};
const hint3 = arr.filter(quiz3);
console.log(hint3);
