// Run after astro build. Use the same serialized data and matcher as the public search.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { searchTemples } from "../src/lib/temple-search.mjs";

const search = readFileSync("dist/search/index.html", "utf8");
const home = readFileSync("dist/index.html", "utf8");
const culture = readFileSync("dist/database/cultural-assets/index.html", "utf8");
const source = JSON.parse(readFileSync("data/temples.json", "utf8"));
function data(key) {
  const value = search.match(new RegExp(`data-${key}="([^"]*)"`))?.[1];
  assert(value, `Missing data-${key}`);
  return JSON.parse(value.replace(/&quot;|&#34;/g, '"').replace(/&apos;|&#39;/g, "'")
    .replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&"));
}
const temples = data("temples");
const purposes = data("purposes");
const find = (values) => searchTemples(temples, values, purposes).matches;
const slugs = (values) => find(values).map(({ slug }) => slug);
assert.deepEqual(slugs({}), source.map(({ slug }) => slug));
for (const temple of temples) {
  const original = source.find(({ slug }) => slug === temple.slug);
  assert.equal(temple.detail_page, original.detail_page !== false, temple.slug);
  assert(existsSync(`dist/temples/${temple.slug}/index.html`), temple.slug);
  assert(slugs({ q: temple.name }).includes(temple.slug), temple.name);
}
for (const { id, label, keywords, count } of purposes) {
  const matches = find({ purpose: id });
  assert.equal(matches.length, count, label);
  for (const q of [label, ...keywords]) {
    assert.deepEqual(slugs({ q }), slugs({ purpose: id }), q);
  }
  for (const temple of matches) {
    assert(temple.purpose_reasons[id], temple.name);
    if (id !== "bunkazai") assert.equal(temple.status, "existing", temple.name);
  }
  assert(search.includes(`${label}（${count}）`), label);
  if (count) assert(home.includes(`${label}（${count}）`), label);
}
assert.equal((culture.match(/role="row"/g) || []).length, find({ purpose: "bunkazai" }).length);
for (const temple of source.filter((item) => item.heritage_status === "未確認")) {
  assert(culture.includes(temple.name), `Keep the pending record for ${temple.slug}`);
  if (!temple.cultural_assets?.length) assert(!slugs({ q: "文化財" }).includes(temple.slug));
}
for (const q of ["センコウジ", "ｾﾝｺｳｼﾞ", "せんこうじ"]) assert.equal(slugs({ q })[0], "senkoji-mitsuke");
assert.deepEqual(slugs({ q: "医王寺" }), slugs({ q: "醫王寺" }));
assert.deepEqual(slugs({ q: "見付 曹洞宗" }), slugs({ q: "曹洞宗　見付" }));
assert(slugs({ q: "見付 曹洞宗" }).includes("senkoji-mitsuke"));
assert.deepEqual(slugs({ q: "廃寺" }), slugs({ status: "ruin" }));
assert.deepEqual(slugs({ q: "永代供養 納骨" }), slugs({ q: "永代供養", purpose: "nokotsu" }));
assert.deepEqual(slugs({ q: "永代供養", status: "ruin" }), []);
assert.deepEqual(slugs({ q: "宣光寺", district: "toyoda" }), []);
assert.deepEqual(slugs({ q: "センコウジ", district: "mitsuke", sect: "曹洞宗" }), ["senkoji-mitsuke"]);
assert.deepEqual(slugs({ district: "__unassigned" }), temples.filter((t) => !t.district_id).map((t) => t.slug));
assert.equal(find({ q: "福王寺" })[0].name, "福王寺");
console.log(JSON.stringify({
  records: temples.length,
  details: temples.filter((temple) => temple.detail_page).length,
  purposes: Object.fromEntries(purposes.map(({ id, count }) => [id, count])),
  reverseOrder: slugs({ q: "曹洞宗 見付" }),
  kana: slugs({ q: "センコウジ" }),
}));
