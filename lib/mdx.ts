import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const contentDirectory = path.join(process.cwd(), "content/blog");

/** Pull the first markdown image URL out of a post body, if any. */
function extractCoverImage(content: string): string | undefined {
  const match = content.match(/!\[[^\]]*\]\(([^)]+)\)/);
  return match ? match[1].trim() : undefined;
}

/** Remove a promoted lead visual from the body so it is not rendered twice. */
function removeFirstMarkdownImage(content: string): string {
  return content.replace(/!\[[^\]]*\]\([^)]+\)\s*/, "");
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  tldr?: string[];
  readingTime: string;
  image?: string;
  visualSummary?: string;
  imageAlt?: string;
  imageCredit?: ImageCredit;
  content: string;
}

/** Who made a post's photo and under which licence; shown under the picture. */
export interface ImageCredit {
  author: string;
  license: string;
  url: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  tldr?: string[];
  readingTime: string;
  image?: string;
  visualSummary?: string;
  imageAlt?: string;
  imageCredit?: ImageCredit;
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(contentDirectory)) {
    return [];
  }

  const files = fs.readdirSync(contentDirectory);
  const posts = files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const fullPath = path.join(contentDirectory, file);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);
      const stats = readingTime(content);
      const generatedSummary = `/blog/${slug}/visual-summary.jpg`;
      const hasGeneratedSummary = fs.existsSync(
        path.join(process.cwd(), "public", generatedSummary)
      );
      const bodyImage = extractCoverImage(content);
      const visualSummary =
        data.visualSummary || (hasGeneratedSummary ? generatedSummary : bodyImage);

      return {
        slug,
        title: data.title || slug,
        date: data.date || new Date().toISOString(),
        description: data.description || "",
        tags: data.tags || [],
        tldr: Array.isArray(data.tldr) ? data.tldr : undefined,
        readingTime: stats.text,
        image: data.image || visualSummary,
        visualSummary,
        imageAlt: data.imageAlt,
        imageCredit: data.imageCredit,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}

export function getPostBySlug(slug: string): BlogPost | null {
  // Validate slug to prevent path traversal
  if (!/^[a-zA-Z0-9-]+$/.test(slug)) {
    return null;
  }
  const fullPath = path.join(contentDirectory, `${slug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const stats = readingTime(content);
  const generatedSummary = `/blog/${slug}/visual-summary.jpg`;
  const hasGeneratedSummary = fs.existsSync(
    path.join(process.cwd(), "public", generatedSummary)
  );
  const bodyImage = extractCoverImage(content);
  const visualSummary =
    data.visualSummary || (hasGeneratedSummary ? generatedSummary : bodyImage);

  return {
    slug,
    title: data.title || slug,
    date: data.date || new Date().toISOString(),
    description: data.description || "",
    tags: data.tags || [],
    tldr: Array.isArray(data.tldr) ? data.tldr : undefined,
    readingTime: stats.text,
    image: data.image || visualSummary,
    visualSummary,
    imageAlt: data.imageAlt,
    imageCredit: data.imageCredit,
    content: visualSummary === bodyImage ? removeFirstMarkdownImage(content) : content,
  };
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(contentDirectory)) {
    return [];
  }

  const files = fs.readdirSync(contentDirectory);
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}
