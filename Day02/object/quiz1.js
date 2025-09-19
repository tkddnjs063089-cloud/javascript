const movie_contect = prompt("어떤 영화를 보실건가요? 1:일반 2: 3D 3:IMAX");
const age = +prompt("몇살이십니까?");
const snack_contect = prompt(
  "간식은 어떤걸로 하시겠습니까? 1: 팝콘 2:음료 3:없음 "
);
const seat_contect = prompt(
  "어떤 좌석에 앉으시겠습니까? 1:일반 2:프리미엄 3:VIP"
);

const halfsale = age <= 7;
const sale = age >= 65;

if (movie_contect == 1) {
  movie = 12000;
} else if (movie_contect == 2) {
  movie = 15000;
} else if (movie_contect == 3) {
  movie = 18000;
}
