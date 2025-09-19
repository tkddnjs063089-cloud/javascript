// const coffee = ["americano", "latte", "mocha", "flat white"];

// // map, filter,some,every

// const quiz1 = coffee.map((x) => x.toUpperCase());
// console.log(quiz1);

// const quiz2 = coffee.filter((x) => x.includes("e"));
// console.log(quiz2);

// const quiz3 = coffee.some(
//   (x) => x.includes("mo") || x.includes("or") || x.includes("no")
// );
// console.log(quiz3);

// const coffee = ["americano", "latte", "mocha", "flat white"];

// const quiz2 = coffee.find((x) => x.length <= 5);
// console.log(quiz2);

// const quiz3 = coffee.findIndex((x) => x.length <= 5);
// console.log(quiz3);

// const words = ["ice", "cream", "cake", "jmt"];
// const a6 = words.join(" ") // ice cream cake jmt ""이 쉼표 없애주고 스페이스가 중간중간 스페이스 해줌

const arr = [1, 2, 3, 4, 5];
const a7 = arr.reduce((a, c) => a + c);
console.log(a7);

const coffee = ["americano", "latte", "mocha", "flatwhite"];

const a8 = coffee.map((v) => v.length).reduce((a, c) => a + c);
