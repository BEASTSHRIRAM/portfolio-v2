export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export type OssContribution = {
  repo: string;
  owner: string;
  avatarUrl: string;
  language: string;
  prCount: number;
  stars: number;
  url: string;
};

const FALLBACK_OSS_CONTRIBUTIONS: OssContribution[] = [
  {
    repo: "agentscope-ai/agentscope-java",
    owner: "agentscope-ai",
    avatarUrl: "https://avatars.githubusercontent.com/u/211762292?v=4",
    language: "Java",
    prCount: 2,
    stars: 6585,
    url: "https://github.com/agentscope-ai/agentscope-java/pulls?q=is%3Apr+author%3ABEASTSHRIRAM",
  },
  {
    repo: "TheAlgorithms/Java",
    owner: "TheAlgorithms",
    avatarUrl: "https://avatars.githubusercontent.com/u/20487725?v=4",
    language: "Java",
    prCount: 2,
    stars: 67453,
    url: "https://github.com/TheAlgorithms/Java/pulls?q=is%3Apr+author%3ABEASTSHRIRAM",
  },
  {
    repo: "mesa/mesa",
    owner: "mesa",
    avatarUrl: "https://avatars.githubusercontent.com/u/8754505?v=4",
    language: "Python",
    prCount: 1,
    stars: 3987,
    url: "https://github.com/mesa/mesa/pulls?q=is%3Apr+author%3ABEASTSHRIRAM",
  },
  {
    repo: "ServiceNowDevProgram/code-snippets",
    owner: "ServiceNowDevProgram",
    avatarUrl: "https://avatars.githubusercontent.com/u/30161107?v=4",
    language: "JavaScript",
    prCount: 5,
    stars: 444,
    url: "https://github.com/ServiceNowDevProgram/code-snippets/pulls?q=is%3Apr+author%3ABEASTSHRIRAM",
  },
  {
    repo: "PreMiD/Activities",
    owner: "PreMiD",
    avatarUrl: "https://avatars.githubusercontent.com/u/46326568?v=4",
    language: "TypeScript",
    prCount: 1,
    stars: 809,
    url: "https://github.com/PreMiD/Activities/pulls?q=is%3Apr+author%3ABEASTSHRIRAM",
  },
  {
    repo: "StaticLabss/Glinx",
    owner: "StaticLabss",
    avatarUrl: "https://avatars.githubusercontent.com/u/289477768?v=4",
    language: "Python",
    prCount: 3,
    stars: 3,
    url: "https://github.com/StaticLabss/Glinx/pulls?q=is%3Apr+author%3ABEASTSHRIRAM",
  },
];

export function levelFromCount(count: number): number {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

export async function fetchGitHubContributions(
  username: string,
): Promise<ContributionDay[]> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
    { next: { revalidate: 3600 } },
  );

  if (!res.ok) {
    throw new Error("Failed to fetch GitHub contributions");
  }

  const data = (await res.json()) as {
    contributions?: Array<{ date: string; count: number; level?: number }>;
  };

  return (data.contributions ?? []).map((item) => ({
    date: item.date,
    count: item.count,
    level: item.level ?? levelFromCount(item.count),
  }));
}

export async function fetchOssContributions(
  username: string,
): Promise<OssContribution[]> {
  try {
    const headers = {
      "User-Agent": "portfolio-v2",
      Accept: "application/vnd.github+json",
    };

    const searchRes = await fetch(
      `https://api.github.com/search/issues?q=author:${encodeURIComponent(username)}+type:pr+is:merged&per_page=100`,
      {
        headers,
        signal: AbortSignal.timeout(4000),
        next: { revalidate: 3600 },
      },
    );

    if (!searchRes.ok) {
      return FALLBACK_OSS_CONTRIBUTIONS;
    }

    const searchData = (await searchRes.json()) as {
      items?: Array<{ repository_url: string }>;
    };

    const counts = new Map<string, number>();
    for (const item of searchData.items ?? []) {
      const repo = item.repository_url.replace("https://api.github.com/repos/", "");
      if (repo.toLowerCase().startsWith(`${username.toLowerCase()}/`)) continue;
      counts.set(repo, (counts.get(repo) ?? 0) + 1);
    }

    if (counts.size === 0) {
      return FALLBACK_OSS_CONTRIBUTIONS;
    }

    const repos = await Promise.all(
      Array.from(counts.entries()).map(async ([repo, prCount]) => {
        const owner = repo.split("/")[0] ?? repo;
        const fallback = FALLBACK_OSS_CONTRIBUTIONS.find((f) => f.repo === repo);
        try {
          const repoRes = await fetch(`https://api.github.com/repos/${repo}`, {
            headers,
            signal: AbortSignal.timeout(3000),
            next: { revalidate: 86_400 },
          });
          if (!repoRes.ok) {
            return (
              fallback ?? {
                repo,
                owner,
                avatarUrl: `https://github.com/${owner}.png?size=64`,
                language: "Code",
                prCount,
                stars: 0,
                url: `https://github.com/${repo}/pulls?q=is%3Apr+author%3A${encodeURIComponent(username)}`,
              }
            );
          }
          const info = (await repoRes.json()) as {
            language?: string | null;
            stargazers_count?: number;
            owner?: { avatar_url?: string };
          };
          return {
            repo,
            owner,
            avatarUrl: info.owner?.avatar_url ?? `https://github.com/${owner}.png?size=64`,
            language: info.language ?? fallback?.language ?? "Code",
            prCount,
            stars: info.stargazers_count ?? 0,
            url: `https://github.com/${repo}/pulls?q=is%3Apr+author%3A${encodeURIComponent(username)}`,
          };
        } catch {
          return (
            fallback ?? {
              repo,
              owner,
              avatarUrl: `https://github.com/${owner}.png?size=64`,
              language: "Code",
              prCount,
              stars: 0,
              url: `https://github.com/${repo}/pulls?q=is%3Apr+author%3A${encodeURIComponent(username)}`,
            }
          );
        }
      }),
    );

    return repos.sort((a, b) => b.stars - a.stars || b.prCount - a.prCount);
  } catch {
    return FALLBACK_OSS_CONTRIBUTIONS;
  }
}
