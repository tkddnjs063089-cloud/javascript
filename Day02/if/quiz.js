const english = +window.prompt("영어 점수를 입력하시오");
if (english >= 90) {
  window.console.log(`A`);
} else if (english >= 80) {
  window.console.log(`B`);
} else if (english >= 70) {
  window.console.log(`C`);
} else if (english >= 60) {
  window.console.log(`D`);
} else if (english >= 50) {
  window.console.log(`E`);
} else {
  window.console.log(`ㅅㄱ`);
}
