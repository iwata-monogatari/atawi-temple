// 目的別検索。掲載済みデータから「その目的で探せる寺院」を機械的に抽出する。
// 掲載が確認できない寺院は該当なしとして扱い、推測で目的を付与しない。
//
// 判定方針:
//  - 構造化データ（年中行事、指定文化財）で確実に分かるものは構造で判定する。
//  - 本文からの判定は「文単位」で行い、「未確認」「調査中」などの留保を含む文は除外する。
//    facts側のworship_guide.visit_notes / pendingは留保の記述が中心のため本文判定に使わない。
import { allTemples, isUnknownValue, type Temple } from "./temples";
import { getRefurbFacts } from "./refurb";

export interface TemplePurpose {
  id: string;
  label: string;
  /** 目的別カードに出す説明 */
  description: string;
  /** 本文（肯定文）からの判定パターン。構造判定のみの目的はnull */
  pattern: RegExp | null;
  /** キーワード検索でも同じ候補を返す言い方 */
  keywords: string[];
  /** 構造化データから得た掲載理由 */
  structural?: (temple: Temple) => string;
  /** 現在利用できるかを問う目的は、現存寺院に限る（廃寺の記述で拾わない） */
  existingOnly?: boolean;
}

/** 留保・未確認を示す文は目的判定から除外する */
const NEGATION_PATTERN =
  /未確認|未掲載|未定|確認でき(?:な|ず|ませ|て)|確認されて|確認中|調査中|ありません|存在しない|不明|見合わせ|対象外|要確認|ご確認ください|お問い合わせください|参考情報|推測|今後確認|必要があります|課題として|検証が必要|かどうかは別/;

function sentences(value: unknown): string[] {
  if (value === undefined || value === null) return [];
  const text = typeof value === "string" ? value : JSON.stringify(value);
  return text
    .split(/[。\n"]+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

const corpusCache = new Map<string, string[]>();

/** 肯定文のみを集めた判定用コーパス */
function affirmativeSentences(temple: Temple): string[] {
  const cached = corpusCache.get(temple.slug);
  if (cached) return cached;

  const record = temple as Record<string, unknown>;
  const facts = getRefurbFacts(temple.slug);
  const parts: unknown[] = [
    record.history_summary,
    record.page_summary,
    record.pilgrimage_note,
    record.aliases,
    record.cultural_assets,
    record.historical_sections,
    record.danka_info,
    facts?.lead,
    facts?.about,
    facts?.history_sections,
    facts?.cultural_assets,
    facts?.community,
    // 質問に「墓地」などが含まれても、回答に記録がなければ対象にしない。
    facts?.faq?.map((entry) => entry.a),
  ];

  const result = parts
    .flatMap((part) => sentences(part))
    .filter((sentence) => !NEGATION_PATTERN.test(sentence))
    .filter((sentence) => !/記載なし|含まれず|混同しない|確認事項|状況を確認する|[?？]/.test(sentence));
  corpusCache.set(temple.slug, result);
  return result;
}

function annualEvents(temple: Temple) {
  const danka = (temple as Record<string, any>).danka_info;
  const fromTemple = Array.isArray(danka?.annual_events) ? danka.annual_events : [];
  const fromFacts = getRefurbFacts(temple.slug)?.worship_guide?.annual_events || [];
  return [...fromTemple, ...fromFacts];
}

function culturalAssets(temple: Temple) {
  const fromTemple = Array.isArray((temple as Record<string, any>).cultural_assets)
    ? (temple as Record<string, any>).cultural_assets
    : [];
  const fromFacts = getRefurbFacts(temple.slug)?.cultural_assets || [];
  return [...fromTemple, ...fromFacts];
}

// factsのcultural_assetsは「境内の見どころ」「現地確認情報」も含むため、
// 文化財としての判定は指定の記載があるものに限る。
const DESIGNATION_PATTERN = /指定|重要文化財|史跡|天然記念物|登録有形|国宝/;

function designatedAssets(temple: Temple) {
  return culturalAssets(temple).filter((asset: any) =>
    DESIGNATION_PATTERN.test(`${asset?.designation || ""} ${asset?.name || ""}`),
  );
}

// 一覧と検索で対象・表示内容を共通化。指定の有無と現地の記録を混同しない。
export function culturalRecord(temple: Temple): string {
  const status = "heritage_status" in temple ? temple.heritage_status : "";
  if (status && !isUnknownValue(status)) return status;
  return designatedAssets(temple)
    .map(({ name, designation }) => name && designation ? `${name}（${designation}）` : name || designation)
    .join("、");
}

export const templePurposes: TemplePurpose[] = [
  {
    id: "houyou",
    label: "法要・年中行事",
    keywords: ["法要", "法要をしたい", "ほうよう", "法事", "ほうじ", "年中行事"],
    description: "法要や年中行事の記録がある寺院です。個別の法要を依頼できるかは、各寺院にご確認ください。",
    // 一般名詞の「法要」は留保付きの文にも頻出するため、行事名か構造化データで判定する
    pattern: /施餓鬼|彼岸会|盂蘭盆|盆会|棚経|報恩講|涅槃会|花まつり|灌仏会|開山忌|年忌法要|回忌法要/,
    structural: (temple) => {
      const event = annualEvents(temple)[0];
      return event ? `${event.name || "年中行事"}の記録` : "";
    },
    existingOnly: true,
  },
  {
    id: "nokotsu",
    label: "納骨",
    keywords: ["納骨したい", "のうこつ"],
    description: "納骨に関する記録がある寺院です。受け入れの可否や条件は各寺院にご確認ください。",
    pattern: /納骨/,
    existingOnly: true,
  },
  {
    id: "eitaikuyo",
    label: "永代供養",
    keywords: ["えいたいくよう"],
    description: "永代供養や樹木葬などの記録がある寺院です。現在の受付や費用は各寺院にご確認ください。",
    // 「合祀・合葬」は神社合祀（明治期の神社整理）の歴史記述に多く、寺院の供養形態と紛れるため使わない
    pattern: /永代供養|永代納骨|永代経|樹木葬/,
    existingOnly: true,
  },
  {
    id: "bochi",
    label: "墓地",
    keywords: ["墓地がある寺院", "ぼち", "お墓", "おはか"],
    description: "墓地・墓苑・霊園の記録には、歴史資料に登場するものも含みます。現在の利用条件は各寺院にご確認ください。",
    // 「墓所・墓域」は「◯◯（人物）の墓所」という history 記述に多く、参拝者が使える墓地の有無とは別物
    pattern: /(?<!戦没者|ペット)(?:墓地|墓苑|霊園)(?!(?:情報|紹介)サイト)/,
    existingOnly: true,
  },
  // 「御朱印」は現行データでは江戸期の朱印地（「御朱印弐石」など寺領の石高）を指す用例しかなく、
  // 参拝者が受ける御朱印の掲載が確認できないため目的から外している。授与情報が揃ったら
  // pattern: /御朱印(?!\s*[〇一二三四五六七八九十百千弐参壱]+\s*石)|朱印帳|納経帳/ のような形で復活させる。
  {
    id: "bunkazai",
    label: "文化財",
    keywords: ["ぶんかざい"],
    description: "指定文化財のほか、寺宝・石碑などの現地記録や、旧寺院の記録も含みます。",
    pattern: null,
    structural: culturalRecord,
  },
];

export const purposeById = new Map(templePurposes.map((purpose) => [purpose.id, purpose]));

export function getPurposeById(id: string | null | undefined) {
  return id ? purposeById.get(id) || null : null;
}

export function getTemplePurposeReasons(temple: Temple): Record<string, string> {
  const corpus = affirmativeSentences(temple);
  const reasons: Record<string, string> = {};
  for (const { id, existingOnly, structural, pattern } of templePurposes) {
    if (existingOnly && temple.status !== "existing") continue;
    const reason = structural?.(temple);
    if (reason) {
      reasons[id] = reason;
    } else if (pattern) {
      const match = corpus.find((sentence) => pattern.test(sentence))?.match(pattern);
      if (match) reasons[id] = `資料に「${match[0]}」の記載`;
    }
  }
  return reasons;
}

export function getTemplePurposeIds(temple: Temple): string[] {
  return Object.keys(getTemplePurposeReasons(temple));
}

export function countTemplesByPurpose() {
  const counts = new Map<string, number>(templePurposes.map((purpose) => [purpose.id, 0]));
  for (const temple of allTemples) {
    // 検索には個別ページへのリンクを出さない記録も含める。
    for (const id of getTemplePurposeIds(temple)) {
      counts.set(id, (counts.get(id) || 0) + 1);
    }
  }
  return templePurposes.map((purpose) => ({ ...purpose, count: counts.get(purpose.id) || 0 }));
}

export function purposeSearchUrl(id: string) {
  return `/search/?purpose=${encodeURIComponent(id)}`;
}
