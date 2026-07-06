import { certifications } from "@/data/site";
import { BadgeCheck, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Certifications() {
  return (
    <section id="certifications" className="section bg-surface">
      <div className="container-page">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Validated foundations across cloud, Generative AI, and machine learning."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.05}>
              <article className="card-interactive flex h-full flex-col p-6">
                <div className="flex items-start gap-3">
                  <BadgeCheck className="mt-0.5 shrink-0 text-brand" size={20} />
                  <div>
                    <h3 className="text-base font-semibold leading-snug text-ink">{c.name}</h3>
                    <p className="mt-1 text-xs text-muted">{c.issuer} · {c.year}</p>
                  </div>
                </div>
                {c.url && (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-xs font-medium text-brand transition hover:text-brand-dark"
                  >
                    View credential <ExternalLink size={13} />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
