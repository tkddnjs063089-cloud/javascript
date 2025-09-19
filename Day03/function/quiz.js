function num(x) {
  return x / 2 == 0 ? "홀수" : "짝수";
}

const x = num(10);

console.log(x);

function num1(y) {
  if (y > 10) {
    return `💛`;
  } else {
    return `😺`;
  }
}

const a = num1(8);
const b = num1(13);
const c = num1(25);

console.log(a);
console.log(b);
console.log(c);
