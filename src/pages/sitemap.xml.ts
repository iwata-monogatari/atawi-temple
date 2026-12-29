import { discoveryArticles } from "../lib/discovery-articles";
import type { APIRoute } from "astro";
import { blogLastUpdated, blogPosts } from "../lib/blog";
import { publicGuideArticles } from "../lib/editorial";
import { features } from "../lib/features";
import { researchArticles } from "../lib/research-articles";
import { portalCategories } from "../lib/portal-articles";
import { templeKnowledge } from "../lib/temple-knowledge";
import { visitInfo } from "../lib/visits";
import { getRefurbFacts } from "../lib/refurb";
import { allDistricts, allSects, allTempleUpdates, allTemples } from "../lib/temples";

const staticPaths = [
  "/",
  "/areas/",
  "/readings/",
  "/ranking/",
  "/map/",
  "/sects/",
  "/temples/",
  "/obon/",
  "/guide/",
  "/tokushu/",
  "/research/",
  "/updates/",
  "/status/",
  "/search/",
  "/about/",
  "/editorial-policy/",
  "/correction/",
  "/privacy/",
  "/topics/",
  "/knowledge/",
  "/jikka-karute/",
  "/guide/family-checklist/",
  "/guide/jikka-information/",
];

// ブログ一覧は記事の更新日で動く。他の静的ページと lastmod を共有させない。
const blogIndexPath = "/blog/";

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site?.toString().replace(/\/+$/, "") || "https://temple.atawi.link";
  const latestSiteDate = [
    ...allTemples.map((temple) => temple.last_verified_at),
    ...allTempleUpdates.map((update) => update.date),
  ].sort().at(-1) || "2026-07-17";
  const urls = [
    ...discoveryArticles.map(a => ({path:`/readings/${a.slug}/`,lastmod:"2026-10-26"})),
    ...["/calendar/", "/heritage/"].map(path => ({ path, lastmod: "2026-12-29" })),
    ...staticPaths.map((path) => ({ path, lastmod: ["/", "/search/", "/map/", "/status/", "/tokushu/"].includes(path) ? [latestSiteDate, "2026-12-29"].sort().at(-1) : latestSiteDate })),
    { path: blogIndexPath, lastmod: blogLastUpdated },
    ...blogPosts.map((post) => ({ path: `/blog/${post.slug}/`, lastmod: post.updated })),
    ...allDistricts.map((district) => ({ path: `/areas/${district.slug}/`, lastmod: latestSiteDate })),
    ...allSects.map((sect) => ({ path: `/sects/${sect.slug}/`, lastmod: latestSiteDate })),
    ...publicGuideArticles.map((article) => ({ path: `/guide/${article.slug}/`, lastmod: latestSiteDate })),
    ...templeKnowledge.map((item) => ({ path: `/knowledge/${item.slug}/`, lastmod: latestSiteDate })),
    ...portalCategories.map((category) => ({ path: `/topics/${category.key}/`, lastmod: "2026-07-27" })),
    ...features.map((article) => ({ path: `/tokushu/${article.slug}/`, lastmod: [latestSiteDate, article.updated].sort().at(-1) })),
    ...researchArticles.map((article) => ({ path: `/research/${article.slug}/`, lastmod: article.updated })),
    ...allTemples.map((temple) => ({
      path: `/temples/${temple.slug}/`,
      lastmod: [getRefurbFacts(temple.slug)?.last_updated || temple.last_verified_at || latestSiteDate, visitInfo(temple).entry?.checked || ""].sort().at(-1),
    })),
  ];

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ path, lastmod }) => `  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${path.startsWith("/temples/") ? "monthly" : "weekly"}</changefreq>
  </url>`,
  )
  .join("\n")}
</urlset>
`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    },
  );
};
