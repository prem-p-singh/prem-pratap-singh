import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { ImageCredit } from "./mdx";

const dataDirectory = path.join(process.cwd(), "content/data");

/** First markdown image in the body, used as the card cover. */
function extractCoverImage(content: string): string | undefined {
  const match = content.match(/!\[[^\]]*\]\(([^)]+)\)/);
  return match ? match[1].trim() : undefined;
}

export interface KeyStat {
  value: string;
  label: string;
  note?: string;
}

export interface DataPost {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  readingTime: string;
  image?: string;
  visualSummary?: string;
  imageAlt?: string;
  imageCredit?: ImageCredit;
  dataset?: string;
  source?: string;
  sourceUrl?: string;
  sourceLinks?: Array<{ label: string; url: string }>;
  accessDate?: string;
  license?: string;
  codePath?: string;
  records?: number;
  /** Scannable headline numbers rendered above the article body. */
  keyStats?: KeyStat[];
  /** Tools and techniques used, rendered in the closing methods block. */
  methods?: string[];
  methodsNote?: string;
  content: string;
}

export type DataPostMeta = Omit<DataPost, "content">;

function toMeta(slug: string, raw: string): DataPost {
  const { data, content } = matter(raw);
  const generatedSummary = `/data/${slug}/visual-summary.jpg`;
  const hasGeneratedSummary = fs.existsSync(
    path.join(process.cwd(), "public", generatedSummary)
  );
  const visualSummary = data.visualSummary || (hasGeneratedSummary ? generatedSummary : undefined);
  return {
    slug,
    title: data.title || slug,
    date: data.date || new Date().toISOString(),
    description: data.description || "",
    tags: data.tags || [],
    readingTime: readingTime(content).text,
    image: visualSummary || data.image || extractCoverImage(content),
    visualSummary,
    imageAlt: data.imageAlt,
    imageCredit: data.imageCredit,
    dataset: data.dataset,
    source: data.source,
    sourceUrl: data.sourceUrl,
    sourceLinks: Array.isArray(data.sourceLinks) ? data.sourceLinks : undefined,
    accessDate: data.accessDate,
    license: data.license,
    codePath: data.codePath,
    records: typeof data.records === "number" ? data.records : undefined,
    keyStats: Array.isArray(data.keyStats) ? data.keyStats : undefined,
    methods: Array.isArray(data.methods) ? data.methods : undefined,
    methodsNote: data.methodsNote,
    content,
  };
}

export function getAllDataPosts(): DataPostMeta[] {
  if (!fs.existsSync(dataDirectory)) return [];
  return fs
    .readdirSync(dataDirectory)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const slug = f.replace(/\.mdx$/, "");
      const { content, ...meta } = toMeta(
        slug,
        fs.readFileSync(path.join(dataDirectory, f), "utf8")
      );
      void content;
      return meta;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getDataPostBySlug(slug: string): DataPost | null {
  if (!/^[a-zA-Z0-9-]+$/.test(slug)) return null;
  const full = path.join(dataDirectory, `${slug}.mdx`);
  if (!fs.existsSync(full)) return null;
  return toMeta(slug, fs.readFileSync(full, "utf8"));
}

export function getAllDataSlugs(): string[] {
  if (!fs.existsSync(dataDirectory)) return [];
  return fs
    .readdirSync(dataDirectory)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}
