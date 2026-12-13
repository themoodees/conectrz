import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { MarkdownBody } from "@/components/blog/MarkdownBody";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { buttonClass } from "@/components/ui/buttonStyles";
import { formatPostDate, getAllPosts, getPostBySlug, readingMinutes } from "@/lib/blog";
import { isMockMode } from "@/lib/config";
import { getSupabaseSession } from "@/lib/data/session";

type Props = { params: Promise<{ slug: string }> };

/** Markdown answer to plain text for structured data: keeps link text, drops ** and *. */
function plainText(markdown: string) {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1");
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      images: [{ url: post.ogImage, width: 1200, height: 630, alt: post.cover.alt }],
    },
    twitter: { card: "summary_large_image", images: [post.ogImage] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const t = await getTranslations("blog");
  const isSignedIn = isMockMode ? false : Boolean((await getSupabaseSession()).user);

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    image: `https://conectrz.com${post.ogImage}`,
    mainEntityOfPage: `https://conectrz.com/blog/${post.slug}`,
    author: { "@type": "Organization", name: "Conectrz" },
    publisher: { "@type": "Organization", name: "Conectrz", url: "https://conectrz.com" },
  };
  const faq = post.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: plainText(item.answer) },
        })),
      }
    : null;
  const structuredData = faq ? [article, faq] : article;

  return (
    <>
      <MarketingHeader isSignedIn={isSignedIn} />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <article className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
          <Link href="/blog" className="text-sm font-medium text-primary hover:underline">
            ← {t("allArticles")}
          </Link>
          <h1 className="mt-4 text-4xl leading-[1.1] font-semibold text-ink md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-muted">
            {formatPostDate(post.date)} · {t("minRead", { minutes: readingMinutes(post) })}
          </p>

          <figure className="mt-8">
            <Image
              src={post.cover.src}
              alt={post.cover.alt}
              width={post.cover.width}
              height={post.cover.height}
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="aspect-video w-full rounded-card object-cover"
            />
            {post.cover.caption && (
              <figcaption className="mt-2 text-xs text-muted">{post.cover.caption}</figcaption>
            )}
          </figure>

          <div className="mt-10">
            <MarkdownBody source={post.body} />
          </div>

          {post.faq?.length ? (
            <section className="mt-12">
              <MarkdownBody
                source={[
                  "## Frequently asked questions",
                  ...post.faq.map((item) => `### ${item.question}\n\n${item.answer}`),
                ].join("\n\n")}
              />
            </section>
          ) : null}

          <aside className="mt-14 rounded-card bg-primary-light p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-ink">{t("ctaTitle")}</h2>
            <p className="mt-3 leading-relaxed text-graphite">{t("ctaText")}</p>
            <Link href="/signup/company" className={buttonClass({ className: "mt-5" })}>
              {t("ctaButton")}
            </Link>
          </aside>
        </article>
      </main>
      <MarketingFooter />
    </>
  );
}
