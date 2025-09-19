const subway = {
  sales: 0,
  menu: [
    { name: "서브웨이클럽", price: 7000, inventory: 3 },
    { name: "BLT", price: 7500, inventory: 2 },
    { name: "에그마요", price: 5000, inventory: 2 },
    { name: "쉬림프", price: 8000, inventory: 0 },
  ],
  sell: function (num) {
    this.sales = this.sales + this.menu[num - 1].price;
    console.log(`현 매출:${this.sales}`);
    console.log(
      `${this.menu[num - 1].name}이 판매 되었습니다. 재고는${
        this.menu[num - 1].inventory - 1
      } 남았습니다.`
    );
  },
};
if (subway.menu[2]) subway.sell(2);
