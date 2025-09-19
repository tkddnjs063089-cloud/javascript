const dobble = (x) => {
  return x * 2;
};
const minus = (x) => {
  return x - 500;
};
const bigger = (x, y) => {
  return x > y ? x : y;
};
const long = (str) => {
  return console.log(str.length);
};
long("asdasd");

const toolong = (str) => {
  return str.length > 10 ? "글자가 너무 깁니다" : "글자가 적당합니다.";
};
const lucki = (str) => {
  return `${str}을 주다니 럭키비키잖아`;
};
const multi = (x, y) => {
  return x ** y;
};
const ab = (a, b) => {
  return a.length > b.length ? console.log(a) : console.log(b);
};
ab("hehe", "le");
const gugu = (x) => {
  return [x * 1, x * 2, x * 3, x * 4, x * 5, x * 6, x * 7];
};
const cut = (str, x) => {
  return str.slice(0, x + 1);
};
