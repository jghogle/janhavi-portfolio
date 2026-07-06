import { site } from "@/data/site";

// Fetch top public repos for the GitHub integration section.
// Cached/ISR via Next fetch revalidation; falls back gracefully on error.
export async function getRepos(limit = 6) {
  try {
    const res = await fetch(
      `https://api.github.com/users/${site.githubUsername}/repos?sort=updated&per_page=100`,
      { next: { revalidate: 3600 }, headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data
      .filter((r) => !r.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, limit)
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        stars: r.stargazers_count,
        language: r.language,
        topics: r.topics || [],
      }));
  } catch {
    return [];
  }
}
