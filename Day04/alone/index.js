const vegetables = [
  "carrot",
  "cabbage",
  "potato",
  "tomato",
  "broccoli",
  "onion",
  "spinach",
  "pumpkin",
  "lettuce",
  "cucumber",
];
const isang = vegetables.filter((x) => x.length >= 6);
console.log(isang);
const o = vegetables.filter((x) => x.includes("o")).map((x) => x.toUpperCase());
console.log(o);
const quiz1 = vegetables.filter((x) => x.startsWith("c"));
console.log(quiz1);
const quiz2 = vegetables.map((x) => "vege-" + x);
