const word = prompt("단어를 입력하세요");
console.log(word.length >= 10 ? "단어가 너무 깁니다" : word.toUpperCase());

const eng = prompt("영단어를 입력하시오");
console.log(eng.split(" "));

const worda = prompt("단어를 입력하세요");
if (worda == worda.toLowerCase()) {
  console.log(worda.toUpperCase());
} else {
  console.log(worda.toLowerCase());
}
const email = prompt("이메일을 입력하세요");
if (email.includes("@")) {
  console.log("이메일이 올바릅니다.");
} else {
  console.log("이메일이 아닙니다");
}
