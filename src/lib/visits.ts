import visits from "../data/visit-info.json";
import type { Temple } from "./temples";

type Info = {
  checked: string;
  officialUrl?: string;
  phone?: string;
  access?: string;
  parking?: string;
  landmark?: string;
  sources: {title:string; url:string}[];
};
export function visitInfo(temple: Temple) {
  const entry = (visits as Record<string,Info>)[temple.slug];
  const registered = "official_phone" in temple && temple.official_phone;
  const phone = registered || entry?.phone || "";
  const checked = registered && "official_phone_checked_at" in temple ? temple.official_phone_checked_at : entry?.checked;
  const record = temple as Record<string,unknown>;
  const transport = typeof record.access_info === "string" ? record.access_info : entry?.access;
  return { entry, phone: /^0[0-9-]{9,13}$/.test(phone) ? phone : null, checked, transport };
}
