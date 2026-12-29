import { tokushuArticles } from "./editorial";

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
export const features = [hatsumode, ...tokushuArticles];
