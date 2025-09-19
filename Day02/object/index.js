// 기본 타입 : String, Number, Boolean, Undefined, Null[없음]
// 참조 타입: object

// [key - value]
// key : 중복 안됨
// value : 중복되고 아무타입 가능
const coffee = {
  name: "아메리카노",
  price: 3000,
  bean: "스페셜원두",
};
const car = {
  name: "포터",
  brand: "현대",
  color: "흰색",
};
console.log(car);
//조회
console.log(car.color); // dot 접근
console.log(car["color"]); // bracket 접근
console.log(car.capacity); // 존재하지 않으면 undefined

car.options = "날개"; //추가

delete car.color; // 삭제

car.name = "람보르기니"; // 업데이트

// 선생님 이름
// 선생님 나이
// 선생님 mbti
// 학생수
// 진행과목
//수업 시간
const course = {
  name: "전수효",
  age: "idontknow",
  mbit: "entj",
  student: 12,
  subject: "CI/CD 자동화",
  playtime: "9hore",
};
console.log(course);
