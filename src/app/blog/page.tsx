import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { isMockMode } from "@/lib/config";
import { formatPostDate, getAllPosts, readingMinutes } from "@/lib/blog";
import { getSupabaseSession } from "@/lib/data/session";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("blog");
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical: "/blog" },
  };
}

export default async function BlogIndexPage() {
  const t = await getTranslations("blog");
  const locale = await getLocale();
  const posts = getAllPosts();
  const isSignedIn = isMockMode ? false : Boolean((await getSupabaseSession()).user);

  return (
    <>
      <MarketingHeader isSignedIn={isSignedIn} />
      <main>
        <div className="mx-auto max-w-page px-4 py-14 md:px-6 md:py-20 lg:px-8">
          <p className="text-sm font-semibold text-primary">{t("eyebrow")}</p>
          <h1 className="mt-2 max-w-3xl text-4xl leading-[1.1] font-semibold text-ink md:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-graphite">{t("subtitle")}</p>
          {locale === "ja" && <p className="mt-2 text-sm text-muted">{t("languageNote")}</p>}

          {posts.length === 0 ? (
            <p className="mt-12 text-muted">{t("empty")}</p>
          ) : (
            <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block overflow-hidden rounded-card border border-border bg-white shadow-card transition-shadow hover:shadow-card-hover"
                  >
                    <Image
                      src={post.cover.src}
                      alt={post.cover.alt}
                      width={post.cover.width}
                      height={post.cover.height}
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                      className="aspect-video w-full object-cover"
                    />
                    <div className="p-5">
                      <p className="text-xs text-muted">
                        {formatPostDate(post.date)} ·{" "}
                        {t("minRead", { minutes: readingMinutes(post) })}
                      </p>
                      <h2 className="mt-2 text-xl leading-snug font-semibold text-ink group-hover:text-primary">
                        {post.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-graphite">
                        {post.description}
                      </p>
                      <p className="mt-4 text-sm font-semibold text-primary">{t("readArticle")}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}
