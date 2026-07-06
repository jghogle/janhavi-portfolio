import { skillGroups } from "@/data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="section bg-surface">
      <div className="container-page">
        <SectionHeading
          eyebrow="Toolkit"
          title="The stack I ship with"
          subtitle="End-to-end coverage — from Generative AI and NLP to backend engineering and cloud deployment."
        />
        <div className="space-y-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.04}>
              <div className="card flex flex-col gap-3 p-6 sm:flex-row sm:items-start sm:gap-8">
                <h3 className="w-full shrink-0 text-sm font-semibold text-ink sm:w-48">{g.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
