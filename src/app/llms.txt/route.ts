import { getAllPosts } from "@/lib/blog";

const SITE = "https://conectrz.com";

/**
 * /llms.txt: a short plain-text summary of the site for AI assistants
 * (format proposed at llmstxt.org). The blog list updates itself.
 */
export function GET() {
  const posts = getAllPosts()
    .map((post) => `- [${post.title}](${SITE}/blog/${post.slug}): ${post.description}`)
    .join("\n");

  const text = `# Conectrz

> Conectrz is a platform where brands from anywhere in the world find and contact content creators who live in Japan: UGC creators, influencers and other content creators.

Brands browse creators by niche, language and location, see what each creator has chosen to share on their profile, and contact them directly. The chat has a "Translate to" button that translates messages automatically, so brands and creators can talk even without a shared language.

## Main pages

- [Home](${SITE}/): what Conectrz is and how it works
- [Pricing](${SITE}/pricing): plans for brands
- [FAQ](${SITE}/faq): common questions from brands and creators
- [Sign up as a brand](${SITE}/signup/company)
- [Blog](${SITE}/blog): guides for brands working with creators in Japan

## Blog

${posts}
`;

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
