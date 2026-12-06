import fs from "node:fs";
import path from "node:path";

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  tag: string;
  summary: string;
  content: string;
};

const BLOGS_DIR = path.join(process.cwd(), "src", "content", "blogs");

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const normalized = raw.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { meta: {}, body: normalized };
  }

  const endIdx = normalized.indexOf("\n---\n", 4);
  if (endIdx === -1) {
    return { meta: {}, body: normalized };
  }

  const header = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5).trim();
  const meta: Record<string, string> = {};

  for (const line of header.split("\n")) {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    meta[key] = value;
  }

  return { meta, body };
}

export function getAllBlogs(): BlogPost[] {
  if (!fs.existsSync(BLOGS_DIR)) return [];

  const files = fs
    .readdirSync(BLOGS_DIR)
    .filter((file) => file.endsWith(".md"))
    .sort();

  const posts: BlogPost[] = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(BLOGS_DIR, file), "utf8");
    const { meta, body } = parseFrontmatter(raw);

    return {
      slug,
      title: meta.title ?? slug,
      date: meta.date ?? "2026",
      readTime: meta.readTime ?? "4 min read",
      tag: meta.tag ?? "Engineering",
      summary: meta.summary ?? "",
      content: body,
    };
  });

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export function getBlogBySlug(slug: string): BlogPost | null {
  return getAllBlogs().find((post) => post.slug === slug) ?? null;
}
