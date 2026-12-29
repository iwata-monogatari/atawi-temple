import { tokushuArticles } from "./editorial";

export const hanamatsuri = {
  slug: "hanamatsuri-2027",
  category: "令和九年　花まつり特集",
  title: "2027年 磐田の花まつり（灌仏会）",
  subtitle: "4月8日（木）はお釈迦さまの誕生を祝う日。花御堂と甘茶の由来、磐田・浜松・袋井・掛川の7寺を紹介します。",
  description: "2027年の花まつり（灌仏会）は4月8日（木）。磐田市の西光寺・連城寺・醫王寺・宝珠寺を写真で紹介。浜松の頭陀寺の令和9年の日程、袋井の可睡斎と掛川の今瀧寺の例年の行事、甘茶のかけ方、地図と問い合わせ先をまとめました。",
  updated: "2026-12-29",
  priority: "",
};

export const haruHigan = {
  slug: "haru-higan-2027",
  category: "令和九年　春彼岸特集",
  title: "2027年 磐田の春のお彼岸・お墓参り",
  subtitle: "3月18日（木）から24日（水）まで。お墓参りの持ち物、磐田市の市営霊園8か所の行き方、お寺の彼岸会を紹介します。",
  description: "2027年の春のお彼岸は3月18日から24日、中日は21日（日・春分の日）。お墓参りの準備と当日の流れ、磐田市の市営霊園8か所の駐車場・バス停、醫王寺・連城寺・頭陀寺の彼岸会をご案内します。",
  updated: "2026-12-29",
  priority: "",
};

export const setsubun = {
  slug: "setsubun-2027",
  category: "令和九年　節分特集",
  title: "2027年 磐田から行く節分・豆まき",
  subtitle: "法多山の福豆まきは2月3日の正午と午後2時。森町・湖西・浜松の豆まき、磐田市内の節分会と厄よけ祈祷もご案内します。",
  description: "2027年の節分は2月3日（水）。法多山の豆まき時刻と福男・福女の申込方法、小國神社・応賀寺・頭陀寺の行事、磐田の三仭坊・醫王寺・連城寺の節分と厄よけを紹介します。",
  updated: "2026-12-29",
  priority: "",
};

export const joya = {
  slug: "joya-2026",
  category: "令和八年　大晦日特集",
  title: "2026年 磐田から行く除夜の鐘",
  subtitle: "袋井・浜松・森町の4寺を受付と鐘つきの時刻で比較。磐田市見付の西光寺は例年の行事をご紹介します。",
  description: "2026年12月31日（木）の除夜の鐘。磐田から行ける法多山、可睡斎、舘山寺、大洞院の整理券・受付時刻と鐘つき開始、参加条件、地図を掲載。磐田市見付の西光寺は例年の案内を紹介します。",
  updated: "2026-12-29",
  priority: "",
};

export const hatsumode = {
  slug: "hatsumode-2027",
  category: "令和九年　新春特集",
  title: "2027年 磐田のお寺で初もうで",
  subtitle: "大乗院 三仭坊の元日午前10時の初護摩と、鎌田・新貝・見付の年末年始の行事を写真でご案内します。",
  description: "磐田市の2027年（令和9年）初詣ガイド。大乗院 三仭坊の初護摩祈祷祭の開始時刻・祈祷料と、醫王寺・連城寺・西光寺の例年の行事、駅からの道順や駐車場の確認先を紹介します。",
  updated: "2026-12-29",
  priority: "",
};

// 独自レイアウトの年次特集も、通常の読みものと同じ一覧・件数・サイトマップに含める。
export const features = [hanamatsuri, haruHigan, setsubun, joya, hatsumode, ...tokushuArticles];
