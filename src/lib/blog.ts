import type { BlogPost } from "@/content/blog/types";
import { howToFindAndHireInfluencersInJapan } from "@/content/blog/how-to-find-and-hire-influencers-in-japan";
import { microInfluencersJapan } from "@/content/blog/micro-influencers-japan";
import { workingWithJapaneseCreators } from "@/content/blog/working-with-japanese-creators";
import { creatorBriefJapan } from "@/content/blog/creator-brief-japan";
import { socialMediaJapanBrands } from "@/content/blog/social-media-japan-brands";
import { japanAdvertisingLocalization } from "@/content/blog/japan-advertising-localization";
import { influencerMarketingJapanGuide } from "@/content/blog/influencer-marketing-japan-guide";
import { ugcCreatorsJapan } from "@/content/blog/ugc-creators-japan";

/*
 * The only place that knows where posts come from. Pages call these functions
 * and nothing else, so the source can change later (for example to a database
 * with an admin editor) without touching the pages.
 */
const POSTS: BlogPost[] = [
  microInfluencersJapan,
  workingWithJapaneseCreators,
  creatorBriefJapan,
  socialMediaJapanBrands,
  japanAdvertisingLocalization,
  ugcCreatorsJapan,
  influencerMarketingJapanGuide,
  howToFindAndHireInfluencersInJapan,
];

/** All posts, newest first. */
export function getAllPosts(): BlogPost[] {
  return [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return POSTS.find((post) => post.slug === slug);
}

/** Rough reading time, based on ~200 words per minute. */
export function readingMinutes(post: BlogPost): number {
  const words = post.body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
