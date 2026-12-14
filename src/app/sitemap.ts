import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/menu/", "/about/", "/chef/", "/gallery/", "/booking/", "/contacts/"];
  return pages.map((p) => ({ url: SITE.url + p, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
