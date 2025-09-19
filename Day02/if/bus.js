const bus = +window.prompt("1.시내 2.광역 3.마을");
const age = +window.prompt("나이 몇임?");

const child = age <= 7;
const studennt = age >= 8 || age <= 19;

if (bus == 1) {
} else if (bus == 2) {
} else if (bus == 3) {
} else {
}

//if (bus == 1) {
//  const money = 1200;
//} else if (bus == 2) {
//  const money = 2000;
//} else if (bus == 3) {
//  const money = 1000;
//} else {
//  window.console.log("그런 번호의 버스는 없습니다.");
//}
//window.console.log(money);

//if (age <= 7 || age >= 65) {
//  window.console.log("무료입니다.");
//} else if (age >= 8 && age <= 19) {
//  const money_discount = money * 0.7;
//  window.console.log(money_discount);
//} else {
//}
