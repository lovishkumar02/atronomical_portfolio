import type { MetadataRoute } from "next";
import { indexable, siteUrl } from "@/lib/discovery";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: indexable ? "/api/" : "/" },
    sitemap: indexable ? new URL("/sitemap.xml", siteUrl).href : undefined,
  };
}
