function makeTicket(title, seat, starttime) {
  if (
    typeof title != "string" ||
    typeof seat != "string" ||
    typeof starttime != "string"
  )
    return "에러입니다";

  return {
    title: title,
    seat: seat,
    starttime: starttime,
    endtime: String(parseint(starttime + 2) + ":00"),
  };
}
