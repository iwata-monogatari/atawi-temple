// 幅・読みの違いを吸収する。旧字・別名は登録された表記だけを使う。
export function normalizeKeyword(value) {
  return String(value || "").normalize("NFKC").toLowerCase()
    .replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));
}

const statusWords = new Map([
  ["廃寺", "ruin"], ["寺院跡", "ruin"], ["現存", "existing"], ["状況不明", "unknown"],
]);

export function searchTemples(temples, values, purposes) {
  const terms = normalizeKeyword(values.q).split(/[\s、,]+/).filter(Boolean);
  const keywords = [];
  const selected = new Set(values.purpose ? [values.purpose] : []);
  const statuses = new Set(values.status ? [values.status] : []);
  for (const word of terms) {
    // 目的語だけは説明文の部分一致で拾わず、プルダウンと同じ記録に限定する。
    const purpose = purposes.find(({ label, keywords }) => label === word || keywords.includes(word));
    if (purpose) selected.add(purpose.id);
    else if (statusWords.has(word)) statuses.add(statusWords.get(word));
    else keywords.push(word);
  }

  const activePurposes = purposes.filter(({ id }) => selected.has(id));
  const matches = temples.filter((temple) => {
    if (values.district && (temple.district_id || "__unassigned") !== values.district) return false;
    if (values.sect && temple.sect_group !== values.sect) return false;
    if (statuses.size && (statuses.size > 1 || !statuses.has(temple.status))) return false;
    for (const id of selected) if (!temple.purposes.includes(id)) return false;
    return keywords.every((keyword) => temple.search_text.includes(keyword));
  });

  // 他寺の沿革や紹介文だけに登場する名前より、寺院名・読みの一致を先に出す。
  if (keywords.length) {
    const exact = (temple) => keywords.includes(normalizeKeyword(temple.name))
      || keywords.includes(normalizeKeyword(temple.name_kana));
    matches.sort((a, b) => Number(exact(b)) - Number(exact(a)));
  }
  return { matches, activePurposes };
}
