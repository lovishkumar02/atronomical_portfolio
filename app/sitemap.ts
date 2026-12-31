import type { MetadataRoute } from "next";
import { domains } from "@/content/domains";
import { getPosts, getProjects } from "@/lib/content";
import { siteUrl } from "@/lib/discovery";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([getPosts(), getProjects()]);
  const paths = [
    "/",
    "/about",
    "/projects",
    "/blog",
    "/achievements",
    "/gallery",
    "/contact",
    ...domains.map(({ href }) => href),
    ...projects
      .filter(({ draft }) => !draft)
      .map(({ slug }) => `/projects/${slug}`),
    ...posts.filter(({ draft }) => !draft).map(({ slug }) => `/blog/${slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
