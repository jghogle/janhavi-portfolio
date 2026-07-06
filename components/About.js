import { about } from "@/data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Highlight from "./Highlight";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-page">
        <SectionHeading eyebrow="About" title={about.headline} />

        <Reveal className="mx-auto max-w-2xl space-y-5 text-center text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p, i) => (
            <p key={i}><Highlight>{p}</Highlight></p>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {about.facts.map((f) => (
              <div key={f.label} className="bg-card px-6 py-5">
                <dt className="text-xs font-medium uppercase tracking-wide text-muted">{f.label}</dt>
                <dd className="mt-1.5 text-sm font-medium text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
