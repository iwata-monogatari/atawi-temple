import { normalizeKeyword, searchTemples } from "./temple-search.mjs";

// Coordinates are in drawing units, north up. Only the map page uses them.
const panel = document.querySelector<HTMLElement>("#temple-atlas")!;
const board = panel.querySelector<HTMLElement>(".atlas-canvas")!;
const title = panel.querySelector<HTMLElement>("#atlas-title")!;
const back = panel.querySelector<HTMLButtonElement>("#atlas-back")!;
const land = panel.querySelector<SVGGElement>("#atlas-land")!;
const dots = panel.querySelector<SVGGElement>("#atlas-dots")!;
const leaders = panel.querySelector<SVGGElement>("#atlas-leaders")!;
const note = panel.querySelector<HTMLElement>("#atlas-note")!;
const form = document.querySelector<HTMLFormElement>("#map-filter-form")!;
const resultCount = document.querySelector<HTMLElement>("#map-result-count")!;
const feedback = document.querySelector<HTMLElement>("#map-feedback")!;
const purposeNote = document.querySelector<HTMLElement>("#map-purposes")!;
const purposes = JSON.parse(form.dataset.purposes || "[]");
const district = form.querySelector<HTMLSelectElement>("#map-district")!;
const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input,select"));
const areaLabels = Array.from(panel.querySelectorAll<HTMLButtonElement>("[data-map-district]"));
const placeLabels = Array.from(panel.querySelectorAll<HTMLAnchorElement>("[data-map-slug]"));

type Point = { x: number; y: number };
type Label = Point & { label: HTMLElement };
const cards = Array.from(document.querySelectorAll<HTMLElement>("#map-results article")).map((card) => {
  const { slug, x, y, words, district, sect, status } = card.dataset;
  const pin = placeLabels.find((a) => a.dataset.mapSlug === slug);
  return { card, district, district_id: district, sect_group: sect, status, pin,
    purposes: (card.dataset.topics || "").split(" "),
    search_text: normalizeKeyword(words), name: card.querySelector("h3")!.textContent,
    point: pin && x && y ? { x: Number(x), y: Number(y) } : null };
});

// Callouts go outside the cloud of points. Reserve a separate 44px row per
// label on each side, even for neighboring addresses on a narrow screen.
function drawMap() {
  const width = board.clientWidth;
  const height = board.clientHeight;
  if (!width || !height) return;
  const detailed = !!district.value;
  const visible = cards.filter(({ card }) => !card.hidden);
  const located = visible.flatMap(({ pin, point, district }) =>
    pin && point ? [{ ...point, label: pin, district }] : []);
  const labelWidth = Math.max(70, Math.min(101, Math.round(width * .22)));
  const room = Math.max(40, width - 2 * (labelWidth + 21));
  const xs = located.map((p) => p.x);
  const ys = located.map((p) => p.y);
  const zoom = detailed && located.length > 0;
  const dx = zoom ? Math.max(17, Math.max(...xs) - Math.min(...xs)) : 165;
  const dy = zoom ? Math.max(17, Math.max(...ys) - Math.min(...ys)) : 410;
  const scale = Math.min(room / dx, (height - 46) / dy);
  const cx = zoom ? (Math.min(...xs) + Math.max(...xs)) / 2 : 200;
  const cy = zoom ? (Math.min(...ys) + Math.max(...ys)) / 2 : 222;
  const tx = width / 2 - cx * scale;
  const ty = height / 2 - cy * scale;
  land.setAttribute("transform", `translate(${tx} ${ty}) scale(${scale})`);
  const project = ({ x, y }: Point) => ({ x: x * scale + tx, y: y * scale + ty });
  dots.replaceChildren();
  leaders.replaceChildren();
  const ns = "http://www.w3.org/2000/svg";
  for (const entry of located) {
    const p = project(entry);
    const dot = document.createElementNS(ns, "circle");
    dot.setAttribute("cx", String(p.x));
    dot.setAttribute("cy", String(p.y));
    dot.setAttribute("r", zoom ? "4.8" : "3.1");
    dot.setAttribute("stroke", "#fffdf8");
    dot.setAttribute("fill", "#314e30");
    // The large text labels are always available as keyboard and touch targets.
    const action = detailed ? entry.label : areaLabels.find((el) => el.dataset.mapDistrict === entry.district);
    if (action) {
      const caption = document.createElementNS(ns, "title");
      caption.textContent = entry.label.textContent + (detailed ? "" : " · 地区を開く");
      dot.append(caption);
      dot.style.pointerEvents = "all";
      dot.style.cursor = "pointer";
      dot.addEventListener("click", () => action.click());
    }
    dots.append(dot);
  }

  // Area callouts point to the average of the site's mapped addresses in
  // that district. The thin land lines are town boundaries, not districts.
  const labels: Label[] = [];
  for (const label of areaLabels) {
    const members = cards.filter((c) => c.district === label.dataset.mapDistrict);
    const count = members.filter((c) => !c.card.hidden).length;
    label.querySelector("span")!.textContent = `${count}件`;
    label.disabled = !count;
    const points = members.flatMap(({ point }) => point ? [point] : []);
    label.hidden = detailed || !points.length;
    if (!label.hidden) labels.push({
      x: points.reduce((sum, p) => sum + p.x, 0) / points.length,
      y: points.reduce((sum, p) => sum + p.y, 0) / points.length,
      label,
    });
  }
  for (const a of placeLabels) a.hidden = true;
  if (detailed) labels.push(...located);
  labels.sort((a, b) => a.x - b.x);
  const split = Math.floor(labels.length / 2);
  function lane(group: Label[], right: boolean) {
    group.sort((a, b) => a.y - b.y);
    let previous = -18;
    const gap = Math.min(56, (height - 20) / Math.max(1, group.length));
    group.forEach((entry, i) => {
      const { label } = entry;
      const { x, y } = project(entry);
      const top = Math.min(height - 28 - gap * (group.length - 1 - i), Math.max(28, y, previous + gap));
      previous = top;
      label.hidden = false;
      label.style.width = `${labelWidth}px`;
      label.style.left = `${right ? width - labelWidth - 7 : 7}px`;
      label.style.top = `${top}px`;
      const line = document.createElementNS(ns, "line");
      line.setAttribute("x1", String(right ? width - 7 - labelWidth : 7 + labelWidth));
      line.setAttribute("y1", String(top));
      line.setAttribute("x2", String(x));
      line.setAttribute("y2", String(y));
      line.setAttribute("stroke", "#66805a");
      line.setAttribute("stroke-width", "1.3");
      leaders.append(line);
      function highlight(on: boolean) {
        line.setAttribute("stroke", on ? "#884708" : "#66805a");
        line.setAttribute("stroke-width", on ? "3" : "1.3");
        if (on) leaders.append(line);
      }
      label.onmouseenter = label.onfocus = () => highlight(true);
      label.onmouseleave = label.onblur = () => highlight(false);
      if (label.classList.contains("is-current")) highlight(true);
    });
  }
  lane(labels.slice(0, split), false);
  lane(labels.slice(split), true);
}

function applyFilters(write = true) {
  const params = new URLSearchParams();
  for (const field of fields) if (field.value) params.set(field.name, field.value);
  if (write) history.replaceState(null, "", location.pathname + (params.size ? "?" + params : ""));
  const { matches, activePurposes } = searchTemples(cards, Object.fromEntries(params), purposes);
  const matching = new Set(matches);
  purposeNote.hidden = !activePurposes.length;
  purposeNote.textContent = activePurposes.map((p: { label: string }) => p.label).join("・")
    + "に関する記録です。現在の対応状況は各寺院にご確認ください。";
  let count = 0;
  let points = 0;
  for (const row of cards) {
    row.card.hidden = !matching.has(row);
    if (row.card.hidden) continue;
    count++;
    if (row.point) points++;
  }
  const area = district.selectedOptions[0]?.textContent || "";
  resultCount.textContent = `${district.value ? area + " · " : ""}${count}件（地図上に${points}件）`;
  title.textContent = district.value ? area + `　${count}件` : "磐田市の地区を選ぶ";
  back.hidden = !district.value;
  feedback.hidden = count !== 0;
  board.hidden = points === 0 && !!district.value;
  note.textContent = points === 0
    ? count === 0 ? "該当する記録がありません。絞り込み条件をご確認ください。"
      : "この条件では地図に表示できる地点がありません。住所一覧から記録をご覧ください。"
    : (district.value ? "名前を選ぶと住所一覧の該当箇所へ移動します。" : "地区名を選ぶと拡大します。") +
      "点は登録住所付近の目安です。入口や駐車場の位置は現地でご確認ください。";
  for (const label of placeLabels) label.classList.remove("is-current");
  drawMap();
}

function selectDistrict(id: string) {
  district.value = id;
  applyFilters();
  title.focus({ preventScroll: true });
  panel.scrollIntoView({ block: "nearest" });
}
for (const label of areaLabels) {
  label.addEventListener("click", () => selectDistrict(label.dataset.mapDistrict || ""));
}
for (const { card, district: id, pin } of cards) {
  const locate = card.querySelector<HTMLButtonElement>(".locate");
  if (!locate || !pin) continue;
  locate.hidden = false;
  locate.addEventListener("click", () => {
    selectDistrict(id || "");
    pin.focus();
    pin.classList.add("is-current");
  });
  pin.addEventListener("click", () => {
    for (const label of placeLabels) label.classList.toggle("is-current", label === pin);
    drawMap();
  });
}
back.addEventListener("click", () => selectDistrict(""));
form.addEventListener("input", () => applyFilters());
form.addEventListener("reset", () => queueMicrotask(() => applyFilters()));
form.addEventListener("submit", (e) => {
  e.preventDefault();
  applyFilters();
  if (window.matchMedia("(max-width: 860px)").matches) {
    (feedback.hidden ? document.getElementById("map-results")! : feedback).scrollIntoView({ block: "start" });
  }
});

const initial = new URLSearchParams(location.search);
for (const field of fields) {
  field.value = initial.get(field.name) || "";
  if (field instanceof HTMLSelectElement && field.selectedIndex === -1) field.selectedIndex = 0;
}
form.hidden = panel.hidden = false;
applyFilters(false);
new ResizeObserver(drawMap).observe(board);
