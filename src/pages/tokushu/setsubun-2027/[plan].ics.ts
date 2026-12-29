import type { APIRoute } from "astro";
import { gatherings, planName } from "../../../lib/setsubun2027";

export function getStaticPaths() {
  return gatherings.flatMap(place => place.times.map(time => ({
    params: { plan: planName(place.id, time) }, props: { place, time }
  })));
}

export const GET: APIRoute = ({ params, props }) => {
  const place = props.place as typeof gatherings[number];
  const date = new Date(place.date + "T" + props.time + ":00+09:00");
  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ATAWI TEMPLE//Setsubun 2027//JA",
    "BEGIN:VEVENT",
    "UID:setsubun2027-" + params.plan + "@temple.atawi.link",
    "DTSTAMP:20261229T090000Z",
    "DTSTART:" + date.toISOString().replace(/[-:]/g, "").replace(".000", ""),
    "SUMMARY:" + place.name + " " + place.event,
    "LOCATION:静岡県" + place.address,
    "DESCRIPTION:" + (place.id === "hattasan" ? "本堂前で福豆まき。" : place.id === "ougaji" ? "時刻は目安です。" : "豆まきは行事の後です。") + "電話 " + place.phone,
    "URL:https://temple.atawi.link/tokushu/setsubun-2027/#" + place.id,
    "END:VEVENT",
    "END:VCALENDAR",
    ""
  ].join("\r\n");
  return new Response(calendar, { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
};
