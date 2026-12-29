import type { APIRoute } from "astro";
import { days } from "../../../lib/akiHigan2027";

export function getStaticPaths() {
  return days.map(({ date, day }) => ({
    params: { day: date }, props: { next: "202709" + (day + 1) }
  }));
}

export const GET: APIRoute = ({ params, props }) => {
  const event = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ATAWI TEMPLE//Aki Higan 2027//JA",
    "BEGIN:VEVENT",
    "UID:ohaka-" + params.day + "@temple.atawi.link",
    "DTSTAMP:20261229T133000Z",
    "DTSTART;VALUE=DATE:" + params.day,
    "DTEND;VALUE=DATE:" + props.next,
    "SUMMARY:秋のお彼岸・お墓参り",
    "TRANSP:TRANSPARENT",
    "URL:https://temple.atawi.link/tokushu/aki-higan-2027/#checklist",
    "END:VEVENT",
    "END:VCALENDAR",
    ""
  ].join("\r\n");
  return new Response(event, { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
};
