import type { APIRoute } from "astro";

// 2027年1月1日 午前10時（日本時間）。告知にない終了時刻・通知は設定しない。
export const GET: APIRoute = () => {
  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ATAWI TEMPLE//Iwata 2027//JA",
    "BEGIN:VEVENT",
    "UID:20270101-mihirobo@temple.atawi.link",
    "DTSTAMP:20261229T080000Z",
    "DTSTART:20270101T010000Z",
    "SUMMARY:初護摩祈祷祭（大乗院 三仭坊）",
    "LOCATION:三仭坊本堂 静岡県磐田市中泉1丁目10-6",
    "DESCRIPTION:受付・予約は寺院へ。電話 0538-32-3454",
    "URL:https://temple.atawi.link/tokushu/hatsumode-2027/#goma",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
  return new Response(calendar, { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
};
