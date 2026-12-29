import type { Metadata } from "next";
import VisualGallery, { type GalleryItem } from "@/components/gallery/VisualGallery";
import { getAllPosts } from "@/lib/mdx";
import { getAllMethodPosts } from "@/lib/methods";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A visual collection of blog photos, data stories, and methods from plant pathology and grapevine virology.",
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  const blogPresentations: GalleryItem[] = getAllPosts()
    .filter((post) => post.visualSummary)
    .map((post) => ({
      id: `blog-${post.slug}`,
      title: post.title,
      category: "Blog photos",
      src: post.visualSummary!,
      alt: post.imageAlt || `Photo for the note: ${post.title}`,
      sourceHref: `/blog/${post.slug}`,
      sourceLabel: "Read the blog",
    }));

  const methodPresentations: GalleryItem[] = getAllMethodPosts()
    .filter((post) => post.visualSummary)
    .map((post) => ({
      id: `method-${post.slug}`,
      title: post.title,
      category: "Methods",
      src: post.visualSummary!,
      alt: `Visual presentation for ${post.title}`,
      sourceHref: `/methods/${post.slug}`,
      sourceLabel: "Open the method report",
    }));

  return (
    <div className="min-h-screen pt-16">
      <div className="shell">
        <header className="room-green room-bleed mb-10 pb-10 pt-10 sm:pt-12 lg:pb-14 lg:pt-14">
          <h1 className="mt-3 text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
            The Visual Lab
          </h1>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground">
            A presentation wall for every blog and method visual, alongside the charts and maps that support the underlying evidence.
          </p>
        </header>

        <VisualGallery presentationItems={[...blogPresentations, ...methodPresentations]} />
      </div>
    </div>
  );
}
