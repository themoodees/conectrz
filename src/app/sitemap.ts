import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";

const pages = [
  "",
  "/pricing",
  "/faq",
  "/blog",
  "/signup",
  "/login",
  "/terms",
  "/privacy",
  "/legal-notice",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().map((post) => ({
    url: `https://conectrz.com/blog/${post.slug}`,
    lastModified: post.updated ?? post.date,
  }));
  return [...pages.map((path) => ({ url: `https://conectrz.com${path}` })), ...posts];
}
