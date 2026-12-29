const labels: Record<number, string> = {
  20: "彼岸入り・敬老の日",
  23: "中日・秋分の日",
  26: "彼岸明け"
};

export const days = Array.from({ length: 7 }, (_, i) => {
  const day = 20 + i;
  const weekday = "日月火水木金土"[new Date(Date.UTC(2027, 8, day)).getUTCDay()];
  return { day, date: "202709" + day, weekday, label: labels[day] ?? "" };
});
