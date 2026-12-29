export const days = [
  { day: 18, weekday: "木", label: "彼岸入り" },
  { day: 19, weekday: "金", label: "" },
  { day: 20, weekday: "土", label: "" },
  { day: 21, weekday: "日", label: "中日・春分の日" },
  { day: 22, weekday: "月", label: "振替休日" },
  { day: 23, weekday: "火", label: "" },
  { day: 24, weekday: "水", label: "彼岸明け" }
].map(item => ({ ...item, date: "202703" + item.day }));
