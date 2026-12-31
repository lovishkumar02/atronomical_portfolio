import "server-only";
import GithubSlugger from "github-slugger";
import type { Root } from "mdast";
import { toString } from "mdast-util-to-string";
import { visit } from "unist-util-visit";
import { renderContent, type PostEntry } from "./content";

export function readingTime(body: string) {
  const words = body.trim().split(/\s+/u).length;
  return Math.ceil(words / 200);
}

export async function renderArticle(post: PostEntry) {
  const headings: { id: string; title: string; depth: number }[] = [];
  const slugger = new GithubSlugger();

  function outline() {
    return (tree: Root) => {
      visit(tree, "heading", (node) => {
        const title = toString(node).trim();
        const id = slugger.slug(title || "section");
        node.data ??= {};
        node.data.hProperties = { ...node.data.hProperties, id, tabIndex: -1 };
        if (node.depth > 1 && title)
          headings.push({ id, title, depth: node.depth });
      });
    };
  }

  const Body = await renderContent(post, [outline]);
  return { Body, headings };
}
