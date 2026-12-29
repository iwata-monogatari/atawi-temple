import type { APIRoute } from "astro";
import { days } from "../../../lib/haruHigan2027";

export function getStaticPaths() {
  return days.map(({ date, day }) => ({
    params: { day: date }, props: { next: "202703" + (day + 1) }
  }));
}

export const GET: APIRoute = ({ params, props }) => {
  const event = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ATAWI TEMPLE//Haru Higan 2027//JA",
    "BEGIN:VEVENT",
    "UID:ohaka-" + params.day + "@temple.atawi.link",
    "DTSTAMP:20261229T090000Z",
    "DTSTART;VALUE=DATE:" + params.day,
    "DTEND;VALUE=DATE:" + props.next,
    "SUMMARY:春のお彼岸・お墓参り",
    "TRANSP:TRANSPARENT",
    "URL:https://temple.atawi.link/tokushu/haru-higan-2027/#checklist",
    "END:VEVENT",
    "END:VCALENDAR",
    ""
  ].join("\r\n");
  return new Response(event, { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
};
