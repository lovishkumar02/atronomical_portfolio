import "server-only";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { compile, run, type CompileOptions } from "@mdx-js/mdx";
import { cache } from "react";
import * as runtime from "react/jsx-runtime";
import { parse } from "yaml";
import { z } from "zod";
import { domains } from "@/content/domains";

type Collection = "projects" | "blog";

const commonFrontmatter = {
  title: z.string().trim().min(1),
  slug: z
    .string()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase words separated by hyphens",
    ),
  summary: z.string().trim().min(1),
  domain: z.enum(domains.map(({ slug }) => slug)),
  date: z.iso.date().nullable(),
  draft: z.boolean(),
};

const projectFrontmatter = z.strictObject({
  ...commonFrontmatter,
  status: z.enum(["Concept", "In progress", "Completed"]),
  problem: z.string().trim().min(1),
  solution: z.string().trim().min(1),
  impact: z.string().trim().min(1),
  stack: z.array(z.string().trim().min(1)).min(1),
  architecture: z.array(z.string().trim().min(1)).min(2).max(4),
  repositoryUrl: z.url().nullable(),
  liveUrl: z.url().nullable(),
});

const postFrontmatter = z.strictObject({
  ...commonFrontmatter,
  status: z.enum(["Concept", "In progress"]).optional(),
});

export type ProjectEntry = z.infer<typeof projectFrontmatter> & {
  body: string;
};
export type PostEntry = z.infer<typeof postFrontmatter> & { body: string };
export type ContentEntry = ProjectEntry | PostEntry;

function parseEntry(
  file: string,
  source: string,
  collection: Collection,
): ContentEntry {
  const match = source.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match)
    throw new Error(
      `${file}: frontmatter: expected a YAML block between --- lines`,
    );

  let data: unknown;
  try {
    data = parse(match[1], { uniqueKeys: true });
  } catch (error) {
    throw new Error(`${file}: frontmatter: ${String(error)}`);
  }
  const schema =
    collection === "projects" ? projectFrontmatter : postFrontmatter;
  const result = schema.safeParse(data);
  if (!result.success) {
    const problems = result.error.issues.map(
      (issue) => `${issue.path.join(".") || "frontmatter"}: ${issue.message}`,
    );
    throw new Error(`${file}: ${problems.join("; ")}`);
  }
  const entry = result.data;
  if (entry.status && collection !== "projects") {
    throw new Error(`${file}: status: only projects can have a project status`);
  }
  if (entry.status === "Concept" && !entry.draft) {
    throw new Error(`${file}: draft: concepts must be drafts`);
  }
  if (!entry.date && !entry.draft && collection === "blog") {
    throw new Error(
      `${file}: date: published entries require a YYYY-MM-DD date`,
    );
  }
  const body = source.slice(match[0].length).trim();
  if (!body) throw new Error(`${file}: body: expected MDX content`);
  return { ...entry, body };
}

const loadCollection = cache(async (collection: Collection) => {
  const directory = join(process.cwd(), "content", collection);
  const files = (await readdir(directory))
    .filter((name) => name.endsWith(".mdx"))
    .sort();
  const slugs = new Map<string, string>();
  const visible: ContentEntry[] = [];

  for (const name of files) {
    const file = `content/${collection}/${name}`;
    const entry = parseEntry(
      file,
      await readFile(join(directory, name), "utf8"),
      collection,
    );
    const previous = slugs.get(entry.slug);
    if (previous)
      throw new Error(
        `${file}: slug: "${entry.slug}" already used in ${previous}`,
      );
    slugs.set(entry.slug, file);
    try {
      await compile(
        { value: entry.body, path: file },
        { outputFormat: "function-body" },
      );
    } catch (error) {
      throw new Error(`${file}: body: ${String(error)}`);
    }
    if (!entry.draft || process.env.NODE_ENV === "development")
      visible.push(entry);
  }
  return visible.sort(
    (a, b) =>
      (b.date ?? "").localeCompare(a.date ?? "") ||
      a.slug.localeCompare(b.slug),
  );
});

export async function getProjects() {
  return (await loadCollection("projects")) as ProjectEntry[];
}

export async function getPosts() {
  return (await loadCollection("blog")) as PostEntry[];
}

export async function getProject(slug: string) {
  return (await getProjects()).find((entry) => entry.slug === slug);
}

export async function getEntry(collection: Collection, slug: string) {
  return (await loadCollection(collection)).find(
    (entry) => entry.slug === slug,
  );
}

// Only render trusted, repository-owned MDX from the filtered collection.
export async function renderContent(
  entry: ContentEntry,
  remarkPlugins?: CompileOptions["remarkPlugins"],
) {
  const code = await compile(entry.body, {
    outputFormat: "function-body",
    remarkPlugins,
  });
  const { default: Body } = await run(code, runtime);
  return Body;
}
