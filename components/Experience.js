import { experience } from "@/data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

// Bold numeric achievements (25K+, 99.9%, ~70%, 9.5M, 3x, 87 ms) so metrics draw the eye.
const SPLIT = /(~?\d[\d.,]*(?:\s?(?:%|\+|K\+?|M\+?|B\+?|x|×|ms|s))?)/g;
const ISMETRIC = /^~?\d[\d.,]*(?:\s?(?:%|\+|K\+?|M\+?|B\+?|x|×|ms|s))?$/;
function Metrics({ text }) {
  return text.split(SPLIT).map((part, i) =>
    ISMETRIC.test(part) ? (
      <strong key={i} className="font-semibold text-ink">{part}</strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-page">
        <SectionHeading eyebrow="Experience" title="Where I've shipped AI" />
        <div className="space-y-4">
          {experience.map((e, i) => (
            <Reveal key={e.company} delay={i * 0.05}>
              <div className="card p-7 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{e.role}</h3>
                    <p className="mt-0.5 text-sm font-medium text-brand">{e.company}</p>
                  </div>
                  <div className="text-right text-xs text-muted">
                    <div className="font-mono">{e.period}</div>
                    <div className="mt-0.5">{e.location}</div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{e.summary}</p>
                <ul className="mt-6 space-y-3">
                  {e.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 text-sm leading-relaxed text-ink/80">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60" />
                      <span><Metrics text={b} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
