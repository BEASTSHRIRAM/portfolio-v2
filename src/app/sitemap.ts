import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/siteUrl";
import { getAllBlogs } from "@/lib/blogs";

const siteUrl = getSiteUrl();

export default function sitemap(): MetadataRoute.Sitemap {
  const blogs = getAllBlogs();

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...blogs.map((post) => ({
      url: `${siteUrl}/blogs/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
