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
  /**
   * Optional questions and short answers, shown after the body under
   * "Frequently asked questions" and added to the page as FAQPage data for
   * search engines and AI assistants. Answers may use the inline Markdown of
   * the body (bold, italic, links).
   */
  faq?: { question: string; answer: string }[];
}
