import { strict as assert } from "node:assert";
import { existsSync, readFileSync } from "node:fs";
const read = path => readFileSync(path, "utf8");
const page = path => read("dist/" + path + "index.html");
const temples = JSON.parse(read("data/temples.json"));
const visits = JSON.parse(read("src/data/visit-info.json"));
const atlas = JSON.parse(read("src/data/temple-map.json"));
const home = page("");
const map = page("map/");
const year = page("calendar/");
const photos = page("heritage/");
const status = page("status/");
const known = new Map(temples.map(t=>[t.slug,t]));
for (const slug of Object.keys(visits)) {
  const info = visits[slug];
  const state = known.get(slug)?.status;
  assert(state === "existing" || (state === "unknown" && info.officialUrl && info.sources.some(s=>s.url===info.officialUrl)), slug);
  assert(info.sources.length && info.sources.every(s=>s.title && /^https?:\/\//.test(s.url)), slug);
  assert(/^\d{4}-\d{2}-\d{2}$/.test(info.checked), slug);
  if (info.phone) assert(/^0[0-9-]{9,13}$/.test(info.phone),slug);
}
assert.equal((home.match(/type="search"/g)||[]).length,1);
assert.equal((home.match(/class="temple-ways"[^>]*>(.*?)<\/nav>/s)?.[1].match(/<a /g)||[]).length,6);
for(const path of ["calendar","heritage","map","search"]) {
  assert(home.includes('href="/'+path+'/"'));
  assert(read("dist/sitemap.xml").includes("https://temple.atawi.link/"+path+"/"));
}
let phone = 0, access = 0, parking = 0, hosts = 0, markers = 0;
for (const t of temples) {
  const slug = t.slug;
  const html = page("temples/"+slug+"/");
  const info = visits[slug];
  const base = html.split('id="temple-basic"')[1].split("</section>")[0];
  assert(map.includes('id="place-'+slug+'"'));
  const point = atlas.locations[slug];
  if (map.includes('data-map-slug="'+slug+'"')) {
    assert(point && point.address===t.address && t.status==="existing",slug);
    markers++;
  }
  if(year.includes('data-host="'+slug+'"')) {
    assert(html.includes('id="worship"') && html.includes('/calendar/?temple='+slug),slug);
    hosts++;
  }
  for(const id of ["visit","transport","temple-basic","history","community"]) {
    assert.equal(html.split('id="'+id+'"').length-1,1,slug+" "+id);
  }
  if (info) {
    for(const key of ["parking","access","landmark"]) {
      if(info[key]) assert(base.includes(info[key]),slug+" "+key);
    }
    assert(base.includes(info.checked.replaceAll("-",".")),slug);
    for (const source of info.sources) assert(base.replaceAll("&amp;","&").includes('href="'+source.url+'"'),slug+" "+source.url);
  }
  if(t.status!=="existing") continue;
  if(info?.phone||t.official_phone) {
    assert(base.includes("tel:"+(t.official_phone||info.phone)),slug);
    phone++;
  }
  if(info?.access||t.access_info) access++;
  if(info?.parking) parking++;
}
for (const n of [phone,access,parking,hosts]) assert(status.includes(">"+n+"件<"),String(n));
assert(markers>0 && hosts>0);
assert(year.includes("月例・定例の催し"));
for(const image of photos.matchAll(/data-photo-src="([^"]+)"/g)) assert(existsSync("dist"+image[1]),image[1]);
const count=(photos.match(/data-photo-src=/g)||[]).length;
assert(count>=8);
console.log(JSON.stringify({registered:temples.length, phone,access,parking,hosts,calendarRows:(year.match(/data-host=/g)||[]).length,markers,photos:count}));
