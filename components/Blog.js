import { posts } from "@/data/site";
import { ArrowUpRight, Clock } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Blog() {
  return (
    <section id="blog" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Writing"
          title="Notes on building AI in production"
          subtitle="Practical write-ups on RAG, agents, and evaluation."
        />
        <div className="space-y-3">
          {posts.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <a href={p.url} target="_blank" rel="noreferrer" className="group block">
                <article className="card flex items-center gap-4 p-5 hover:-translate-y-0.5">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 text-xs text-muted">
                      <span className="chip border-sage/40 text-sage">{p.tag}</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {p.readingTime}</span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold leading-snug text-ink">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{p.description}</p>
                  </div>
                  <ArrowUpRight size={18} className="shrink-0 text-muted transition group-hover:text-ink" />
                </article>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
