import { allTemples, hasDetailPage, getDistrictName, type Temple } from "./temples";
import { getRefurbFacts } from "./refurb";

type AnnualRecord = { name: string; timing?: string; note?: string };

// 年次の開催決定と区別し、寺院ページに掲載した行事の時期だけを索引化する。
export function eventsFor(temple: Temple): AnnualRecord[] {
  if (temple.status !== "existing" || !hasDetailPage(temple)) return [];
  const facts = getRefurbFacts(temple.slug);
  const fallback = "danka_info" in temple ? temple.danka_info?.annual_events : [];
  const records: AnnualRecord[] = facts?.worship_guide?.annual_events ?? fallback ?? [];
  // Some records use one list of 「行事（時期）」 pairs. A named entry wins
  // over its summary so the same observance cannot be counted twice.
  const named = records.filter(e => e.name && e.name !== "年中行事" && !/未確認|調査中/.test(e.name));
  const combined = new Map(named.map(e => [e.name,e]));
  for (const entry of records.filter(e=>e.name === "年中行事")) {
    for (const pair of (entry.note || "").split("、")) {
      const match = pair.trim().match(/^([^（）]+)（([^（）]+)）$/);
      if (!match || !/月|毎週|元旦/.test(match[2]) || combined.has(match[1])) continue;
      const timing = match[2] === "元旦" ? "1月1日" : match[2];
      combined.set(match[1], {name:match[1],timing});
    }
  }
  return [...combined.values()];
}

function monthsOf(timing: string) {
  if (/毎月|月1回|毎週/.test(timing)) return ["regular"];
  if (timing.includes("春分の日・秋分の日")) return ["3","9"];
  if (timing.includes("小寒")) return ["1","2"];
  const result = Array.from(timing.matchAll(/(1[0-2]|[1-9])月/g), m => m[1]);
  return result.length ? [...new Set(result)] : ["other"];
}

export const observances = allTemples.flatMap(temple => eventsFor(temple).map(event => {
  const timing = event.timing?.trim() || "時期未確認";
  const official = getRefurbFacts(temple.slug)?.sources?.find(s =>
    s.type === "寺院公式情報" && /年[中間]行事/.test(s.title) && s.url?.startsWith("https://")
  );
  return {
    temple, area: getDistrictName(temple.district_id), name: event.name, timing, official,
    months: monthsOf(timing),
  };
}));
