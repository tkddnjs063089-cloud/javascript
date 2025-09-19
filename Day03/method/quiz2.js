const passward = prompt("비밀번호를 입력하세요");
if (passward.length < 4 || 12 < passward.length) {
  console.log("비밀번호 너무 김");
} else if (
  !passward.includes("@") &&
  !passward.includes("!") &&
  !passward.includes("#")
) {
  console.log("비밀번호에 @,!,# 이(가) 없습니다.");
} else if (!passward.startsWith("it")) {
  console.log("비밀번호가 it으로 시작하지 않습니다.");
} else {
  console.log("올바르게 비밀번호를 만들었습니다.");
}
