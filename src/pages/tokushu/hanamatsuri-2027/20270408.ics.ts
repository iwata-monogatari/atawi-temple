import type { APIRoute } from "astro";

export const GET: APIRoute = () => {
  const event = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ATAWI TEMPLE//Hanamatsuri 2027//JA",
    "BEGIN:VEVENT",
    "UID:hanamatsuri-20270408@temple.atawi.link",
    "DTSTAMP:20261229T100000Z",
    "DTSTART;VALUE=DATE:20270408",
    "DTEND;VALUE=DATE:20270409",
    "SUMMARY:花まつり（灌仏会）",
    "TRANSP:TRANSPARENT",
    "URL:https://temple.atawi.link/tokushu/hanamatsuri-2027/",
    "END:VEVENT",
    "END:VCALENDAR",
    ""
  ].join("\r\n");
  return new Response(event, { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
};
