import type { APIRoute } from "astro";
import { bells } from "../../../lib/joya2026";

export function getStaticPaths() {
  return bells.map(place => ({ params: { id: place.id }, props: { place } }));
}

// 終了時刻を仮定しない。カレンダーには当日の最初の受付時刻だけを登録。
export const GET: APIRoute = ({ props }) => {
  const place = props.place as typeof bells[number];
  const start = new Date("2026-12-31T" + place.open + ":00+09:00").toISOString().replace(/[-:]/g, "").replace(".000", "");
  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ATAWI TEMPLE//Joya 2026//JA",
    "BEGIN:VEVENT",
    "UID:20261231-" + place.id + "@temple.atawi.link",
    "DTSTAMP:20261229T083000Z",
    "DTSTART:" + start,
    "SUMMARY:" + place.name + " 除夜の鐘 " + place.action + (place.approximate ? "（時刻は目安）" : ""),
    "LOCATION:静岡県" + place.address,
    "DESCRIPTION:鐘つき " + place.bell + "から。電話 " + place.tel,
    "URL:" + place.source,
    "END:VEVENT",
    "END:VCALENDAR",
    ""
  ].join("\r\n");
  return new Response(calendar, { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
};
