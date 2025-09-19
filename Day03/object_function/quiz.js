//venti
// sales:0
// sell:함수[price이 들어오면 매출에 플러스 하기]

const venti = {
  sales: 0,
  menus: [
    { name: "아이스 아메리카노", price: 2000 },
    { name: "아이스 라떼", price: 3000 },
    { name: "에이드", price: 3800 },
  ],
  sell: function (num) {
    this.sales = this.sales + this.menus[num - 1].price;
    console.log(
      `${this.menus[num - 1].name}가 ${
        this.menus[num - 1].price
      }원에 판매 되었습니다.`
    );
    console.log(`현재 매출 ${this.sales}입니다.`);
  },
};

venti.sell(2);
