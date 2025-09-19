const pizzaschool = {
  sales: 0,
  menus: [
    { name: "프리미엄스테이크", price: 15900, stock: 4 },
    { name: "지구식단직화", price: 12900, stock: 2 },
    { name: "불닭고구마", price: 13900, stock: 1 },
    { name: "트러플머쉬룸", price: 13900, stock: 3 },
  ],
  order: function (num) {
    if (this.menus[num - 1].stock > 0) {
      this.sales = this.sales + this.menus[num - 1].price;
      this.menus[num - 1].stock = this.menus[num - 1].stock - 1;
      console.log(
        `${this.menus[num - 1].name}피자가 판매되었습니다. 현재 매출: ${
          this.sales
        }입니다.`
      );
    } else {
      console.log(`${this.menus[num - 1].name}피자는 품절입니다.`);
    }
  },
  restock: function (num) {
    this.menus[num - 1].stock = this.menus[num - 1].stock + 1;
    console.log(
      `${this.menus[num - 1].name}피자가 충당 되었습니다. 현 잔고는 ${
        this.menus[num - 1].stock
      }입니다.`
    );
  },
  add: function () {},
};

pizzaschool.order(2);
