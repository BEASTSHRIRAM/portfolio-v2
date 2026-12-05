import { SiteShell } from "@/components/layout/SiteShell";
import { fetchGitHubContributions } from "@/lib/githubContributions";
import { getAllBlogs } from "@/lib/blogs";
import { siteConfig } from "@/data/portfolio";

export default async function Home() {
  let initialContributions;

  try {
    initialContributions = await fetchGitHubContributions(siteConfig.githubUsername);
  } catch {
    initialContributions = undefined;
  }

  const blogs = getAllBlogs();

  return <SiteShell initialContributions={initialContributions} blogs={blogs} />;
}
