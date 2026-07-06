import { Star, Github } from "lucide-react";
import { getRepos } from "@/lib/github";
import { site } from "@/data/site";
import SectionHeading from "./SectionHeading";

// Server component - fetches live repos at build/ISR time.
export default async function GitHub() {
  const repos = await getRepos(6);

  return (
    <section id="github" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Open Source"
          title="Latest from GitHub"
          subtitle="Live from my public repositories - code, experiments, and reference projects."
        />

        {repos.length === 0 ? (
          <div className="text-center">
            <a href={site.socials.github} target="_blank" rel="noreferrer" className="btn-ghost">
              <Github size={16} /> View my GitHub
            </a>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {repos.map((r) => (
              <a key={r.name} href={r.url} target="_blank" rel="noreferrer" className="group">
                <article className="card flex h-full flex-col p-5 hover:-translate-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-mono text-sm font-semibold text-ink">
                      <Github size={14} className="text-muted" /> {r.name}
                    </span>
                    {r.stars > 0 && (
                      <span className="flex items-center gap-1 text-xs text-muted">
                        <Star size={12} /> {r.stars}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{r.description || "-"}</p>
                  {r.language && (
                    <span className="mt-3 inline-flex w-fit items-center gap-2 text-xs text-muted">
                      <span className="h-2 w-2 rounded-full bg-sage" /> {r.language}
                    </span>
                  )}
                </article>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
