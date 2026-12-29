// 散豆の時刻が未確定の会場では、開始が明示された祭典を予定として扱う。
export const gatherings = [
  {
    id: "hattasan", name: "法多山 尊永寺", area: "袋井市", address: "袋井市豊沢2777", phone: "0538-43-3601",
    date: "2027-02-03", day: "2月3日（水）", times: ["12:00", "14:00"], event: "福豆まき",
    title: "本堂前で、正午と午後2時の2回",
    detail: "掛け声は「福は内」。本堂前の舞台から福男・福女がまく福豆に当たりの印があれば、豆まきのあとに縁起物と引き換えられます。",
    note: "一般の来場は無料で、事前の申し込みも不要です。車の場合は周辺の民間有料駐車場から本堂まで歩く時間を見込んでください。",
    url: "https://www.hattasan.or.jp/saiji/setsubunsai/", source: "法多山の節分祭",
    access: "https://www.hattasan.or.jp/newwp/archives/2300", route: "駐車場の案内"
  },
  {
    id: "okuni", name: "小國神社", area: "森町", address: "周智郡森町一宮3956-1", phone: "0538-89-7302",
    date: "2027-02-03", day: "2月3日（水）", times: ["14:00"], event: "節分祭",
    title: "15時前後の記念撮影のあと、舞殿から",
    detail: "14時から拝殿で節分祭が始まります。祭典が終わり、奉仕者の記念撮影が済むと、参拝者に向けて福豆やお餅、お菓子がまかれます。",
    note: "祭典の進行で時刻が前後します。小雨なら決行、大雨の場合は舞殿での豆まきが中止になります。",
    url: "https://okunijinja.or.jp/goannai/4032.html/", source: "小國神社の節分祭",
    access: "https://okunijinja.or.jp/access", route: "交通案内"
  },
  {
    id: "ougaji", name: "応賀寺", area: "湖西市", address: "湖西市新居町中之郷68-1", phone: "053-594-0196",
    date: "2027-02-03", day: "2月3日（水）", times: ["15:30"], event: "豆まき（時刻は目安）",
    title: "星祭の豆まきは15時30分ごろ",
    detail: "厄よけの祈祷は13時と14時30分。豆まきはそのあとです。JR新居町駅からは徒歩約20分です。",
    note: "令和9年のチラシには2月3日（水）とあります。お寺のトップページとは曜日表記が異なるため、参加条件とあわせて最新の日程をご確認ください。",
    url: "https://www.ougaji.jp/events/hoshi/hoshi.pdf", source: "令和9年のチラシ（PDF）",
    access: "https://www.ougaji.jp/", route: "お寺の案内"
  },
  {
    id: "zudaji", name: "頭陀寺", area: "浜松市", address: "浜松市中央区頭陀寺町214", phone: "053-463-8170",
    date: "2027-02-13", day: "2月13日（土）", times: ["14:00"], event: "星まつり",
    title: "土曜日の星まつりが終わってから",
    detail: "14時に始まる星まつりのあとに豆まきがあります。豆まきの開始時刻、一般の方の参加条件、費用や予約の要否はお寺にご確認ください。",
    note: "お寺の駐車場は山門の東側、道路の両側にあります。当日の利用については現地の案内に従ってください。",
    url: "https://zudaji.or.jp/category/news/令和九丁未年　頭陀寺　年中行事/", source: "頭陀寺の令和9年行事",
    access: "https://zudaji.or.jp/category/news/parkinglot/", route: "駐車場の案内"
  }
];

export const planName = (id: string, time: string) => id + "-" + time.replace(":", "");
