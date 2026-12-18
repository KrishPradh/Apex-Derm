import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.canonicalUrl) return [];
  const staticRoutes = ["", "/about/", "/products/", "/contact/"];
  return staticRoutes.map((route) => ({
    url: new URL(route, siteConfig.canonicalUrl).toString(),
  }));
}
