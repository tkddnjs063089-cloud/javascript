const mbti1 = prompt("e이에요 i이에요?");
const mbti2 = prompt("s이에요 n이에요?");
const mbti3 = prompt("t이에요 f이에요?");
const mbti4 = prompt("j이에요 p이에요?");

const mbti = {
  e: "외향형",
  i: "내향형",
  s: "감각형",
  n: "직관형",
  f: "감정형",
  t: "사고형",
  p: "즉흥형",
  j: "계획형",
};

alert(`${mbti[mbti1]}${mbti[mbti2]}${mbti[mbti3]}${mbti[mbti4]}`);
