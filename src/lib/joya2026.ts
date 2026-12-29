// 12月31日夜の現地時刻。受付・整理券配布の予定をカレンダーと共用する。
export const bells = [
  {
    id: "hattasan", name: "法多山 尊永寺", area: "袋井市", address: "袋井市豊沢2777", tel: "0538-43-3601",
    open: "22:30", action: "整理券配布", approximate: false, bell: "23:00",
    lead: "本堂受付で先着106組に整理券を配布。家族や友人と一緒に、1組4人まで鐘をつけます。開運福銭は1組に1つです。",
    tip: "無料駐車場はありません。周辺の民間有料駐車場から本堂まで歩く時間も見込んでください。",
    source: "https://www.hattasan.or.jp/newwp/archives/505", label: "年末年始の案内",
    access: "https://www.hattasan.or.jp/newwp/archives/2300", route: "駐車場"
  },
  {
    id: "kasuisai", name: "可睡斎", area: "袋井市", address: "袋井市久能2915-1", tel: "0538-42-2121",
    open: "23:00", action: "整理券配布", approximate: true, bell: "23:30",
    lead: "整理券は23時ごろから配布予定。先着108人に鐘をついた「証し」が授けられます。鐘をつける人数の上限は案内に記載がありません。",
    tip: "東名袋井ICから通常は車で約5分。駐車場の位置は境内図で、当夜の利用はお寺にご確認ください。",
    source: "https://www.kasuisai.or.jp/wp/archives/2942", label: "年越しの行事",
    access: "https://www.kasuisai.or.jp/wp/p57", route: "交通・駐車場"
  },
  {
    id: "kanzanji", name: "舘山寺", area: "浜松市", address: "浜松市中央区舘山寺町2231", tel: "053-487-0107",
    open: "23:00", action: "受付", approximate: false, bell: "23:40",
    lead: "見学は無料。鐘をつく場合は志納金100円が必要です。鐘をついた先着108人には記念の缶バッジが配られます。",
    tip: "年が明けた1月1日0時20分ごろからは、愛宕神社で奉納手筒花火も予定されています。",
    source: "https://www.kanzanji.gr.jp/event/4260", label: "観光協会の行事案内",
    access: "https://www.kanzanji.gr.jp/sightseeing/kanzanji", route: "所在地"
  },
  {
    id: "daitoin", name: "大洞院", area: "森町", address: "周智郡森町橘249", tel: "0538-85-2009",
    open: "23:30", action: "整理券配布", approximate: false, bell: "23:45",
    lead: "先に整理券を受け取ります。23時45分に住職が最初の一打をつき、そのあと一般の方が整理券の順に参加します。",
    tip: "境内に無料駐車場が約50台分あります。鐘楼へ向かう際は、暗い時間帯の階段にご注意ください。",
    source: "https://daitoin.jp/events/joya-no-kane-2026/", label: "除夜の鐘つき",
    access: "https://daitoin.jp/news/joya-no-kane-annai-2026/", route: "交通・駐車場"
  }
];
