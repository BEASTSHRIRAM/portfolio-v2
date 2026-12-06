import { SiteShell } from "@/components/layout/SiteShell";
import {
  fetchGitHubContributions,
  fetchOssContributions,
} from "@/lib/githubContributions";
import { getAllBlogs } from "@/lib/blogs";
import { siteConfig } from "@/data/portfolio";

export default async function Home() {
  const [contributionsResult, ossResult] = await Promise.allSettled([
    fetchGitHubContributions(siteConfig.githubUsername),
    fetchOssContributions(siteConfig.githubUsername),
  ]);

  const initialContributions =
    contributionsResult.status === "fulfilled" ? contributionsResult.value : undefined;
  const initialOssContributions =
    ossResult.status === "fulfilled" ? ossResult.value : undefined;

  const blogs = getAllBlogs();

  return (
    <SiteShell
      initialContributions={initialContributions}
      initialOssContributions={initialOssContributions}
      blogs={blogs}
    />
  );
}
