"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, categories } from "@/data/projects";
import SectionHeading from "./SectionHeading";
import Highlight from "./Highlight";

export default function Projects() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Selected Work"
          title="Production AI projects with real impact"
          subtitle="Problem, architecture, and measurable outcomes. Click any project for the technical deep-dive."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                active === c
                  ? "border-brand bg-brand text-white"
                  : "border-border bg-card text-muted hover:border-stone hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={`/projects/${p.slug}`} className="group block">
                  <article className="card-interactive p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-8">
                    <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
                      {/* Main content */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <span className="chip">{p.category}</span>
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border text-muted transition group-hover:border-stone group-hover:bg-surface group-hover:text-brand">
                            <ArrowUpRight size={16} />
                          </span>
                        </div>

                        <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-brand sm:text-2xl">
                          {p.title}
                        </h3>

                        <p className="mt-3 leading-relaxed text-muted"><Highlight>{p.tagline}</Highlight></p>

                        {/* Tags — domain badge already shown as category above, so drop it here */}
                        {(() => {
                          const tags = p.tags.filter((t) => t.toLowerCase() !== p.category.toLowerCase()).slice(0, 4);
                          return tags.length ? (
                            <div className="mt-5 flex flex-wrap gap-1.5">
                              {tags.map((t) => (
                                <span key={t} className="chip">{t}</span>
                              ))}
                            </div>
                          ) : null;
                        })()}
                      </div>

                      {/* Metrics — dedicated, high-contrast column */}
                      <dl className="flex shrink-0 flex-row flex-wrap gap-x-8 gap-y-4 border-t border-border pt-5 sm:w-40 sm:flex-col sm:gap-4 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
                        {p.metrics.slice(0, 3).map((m) => (
                          <div key={m.label}>
                            <dd className="text-2xl font-semibold tracking-tight text-ink">{m.value}</dd>
                            <dt className="mt-1 text-xs text-muted">{m.label}</dt>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
