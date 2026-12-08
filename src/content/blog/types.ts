/**
 * Blog posts live in src/content/blog, one file per post, and are read through
 * src/lib/blog.ts. Keep slugs short and stable: they are the public URL.
 * The body is Markdown (see MarkdownBody for the supported subset).
 */
export interface BlogPost {
  /** URL segment: /blog/<slug>. Lowercase letters, digits and hyphens only. */
  slug: string;
  title: string;
  /** Used as the meta description and in the post list (aim for under ~160 characters). */
  description: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  /** Last significant edit, YYYY-MM-DD (optional). */
  updated?: string;
  cover: {
    /** Path under /public, shown on the post and in the list. */
    src: string;
    alt: string;
    width: number;
    height: number;
    /** Optional small caption under the cover, e.g. "Illustration". */
    caption?: string;
  };
  /** Share-preview image (1200x630) under /public. */
  ogImage: string;
  /** Markdown. Do not repeat the title as an H1: the page renders it. */
  body: string;
}
