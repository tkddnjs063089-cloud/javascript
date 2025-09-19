//Operator[연산자]

//산술 연산자
const a = 1 + 3; //더하기 연산자
const a1 = 1 - 3; // 빼기 연산자
const a2 = 2 * 2; //곱하기 연산자
const a3 = 3 / 2; // 나누기 연산자
const a4 = 2 % 3; // 나머지 연산자
const a5 = 2 ** 3; // 제곱 연산자

//대입 연산자
const b = "ㅅㄱ"; //대인 연산자

//비교 연산자 [boolean타임으로 귀결]
const c = 5 > 3; // true
const c1 = 5 < 3; // false
const c2 = 5 >= 3; // true
const c3 = 5 <= 3; // false
const c4 = 1 == 2; // false
const c5 = 1 != 2; // true
const c6 = 1 === "1"; // type까지 체크 false

//논리 연산자
//&& (and)||(or)하나라도 같거나!(not) false를 한번 줌 두번주면 true
const d = 3 > 0 && 5 > 0 && 7 > 0; //true
const d1 = 3 > 0 && 5 > 0 && 7 < 0; //flase

//삼항 연산자
// ?
//조건? 데이터 1 : 데이터 2

const e = 5 > 3 ? "김밥" : "아이스크림";
const e1 = false ? "고기" : "참치";
const e2 = "소다" == "콜라" ? "강아지" : "고양이";
