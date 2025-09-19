const calculator = {
  num: 0,
  add: function (x, y) {
    return x + y;
  },
  minus: function (x, y) {
    return x - y;
  },
  multiply: function (x, y) {
    return x * y;
  },
  square: function (x, y) {
    return x ** y;
  },
};

const br = {
  icecream: function (flavor) {
    return `${flavor}맛 아이스크림 나왔습니다.`;
  },
  coffee: function (shots) {
    return `${shots}맛 아이스크림 나왔습니다.`;
  },
  cake: function (flavor) {
    return `${flavor}맛 아이스크림 나왔습니다.`;
  },
};

const point = {
  x: 0,
  y: 0,
  up: function () {
    this.x = this.x + 1;
  },
  down: function () {
    this.x = this.x - 1;
  },
};
