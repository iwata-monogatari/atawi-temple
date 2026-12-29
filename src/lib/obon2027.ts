// 迎え盆は13日。送りの日は地域や家庭によって異なる。
export const months = [7, 8].map(month => ({
  month,
  days: [13, 14, 15, 16].map(day => ({
    day,
    weekday: "日月火水木金土"[new Date(Date.UTC(2027, month - 1, day)).getUTCDay()]
  })),
  plans: [15, 16].map(last => ({
    last, name: "20270" + month + "13-" + last,
    start: "20270" + month + "13", end: "20270" + month + (last + 1)
  }))
}));
