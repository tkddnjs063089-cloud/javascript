function x(x, y) {
  if (x > y) {
    return x ^ y;
  } else {
    return;
  }
}

const a = x(6, 5);

console.log(a);

function y(x, y, z) {
  if (x > y > z && x > z > y) {
    return x;
  } else if (x < y > z && z < y > x) {
    return y;
  } else {
    return z;
  }
}

const b = y(5, 8, 7);

console.log(b);

function z(x, y, z) {
  return;
}
