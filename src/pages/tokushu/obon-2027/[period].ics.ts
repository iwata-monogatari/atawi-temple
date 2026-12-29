import type { APIRoute } from "astro";
import { months } from "../../../lib/obon2027";

export function getStaticPaths() {
  return months.flatMap(({ month, plans }) => plans.map(plan => ({
    params: { period: plan.name }, props: { month, ...plan }
  })));
}

export const GET: APIRoute = ({ props }) => {
  const event = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ATAWI TEMPLE//Obon 2027//JA",
    "BEGIN:VEVENT",
    "UID:obon-" + props.name + "@temple.atawi.link",
    "DTSTAMP:20261229T101000Z",
    "DTSTART;VALUE=DATE:" + props.start,
    "DTEND;VALUE=DATE:" + props.end,
    "SUMMARY:お盆（" + props.month + "月盆）",
    "TRANSP:TRANSPARENT",
    "URL:https://temple.atawi.link/tokushu/obon-2027/",
    "END:VEVENT",
    "END:VCALENDAR",
    ""
  ].join("\r\n");
  return new Response(event, { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
};
