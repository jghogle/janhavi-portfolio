import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.tagline,
    openGraph: { title: p.title, description: p.tagline },
  };
}

export default function ProjectPage({ params }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) notFound();

  return (
    <>
      <Navbar />
      <main className="container-page pt-32 pb-24">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-ink">
          <ArrowLeft size={16} /> Back to work
        </Link>

        {/* Header */}
        <header className="mt-8">
          <span className="eyebrow">{p.category}</span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {p.title}
          </h1>
          {p.subtitle && <p className="mt-3 text-lg text-muted">{p.subtitle}</p>}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/80">{p.tagline}</p>
        </header>

        {/* Metrics */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {p.metrics.map((m) => (
            <div key={m.label} className="card p-5">
              <div className="text-xl font-semibold tracking-tight text-ink">{m.value}</div>
              <div className="mt-1 text-xs text-muted">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Tech stack — moved up as a visual break before the narrative */}
        <Section title="Tech Stack">
          <dl className="divide-y divide-border border-y border-border">
            {p.techStack.map((g) => (
              <div key={g.group} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
                <dt className="w-full shrink-0 text-sm font-semibold text-ink sm:w-48">{g.group}</dt>
                <dd className="text-sm text-muted">{g.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* Narrative */}
        <Prose title="Overview" body={p.overview} />
        <Prose title="Approach" body={p.approach} />

        <BulletSection title="Key Features" items={p.features} columns />
        <BulletSection title="Technical Highlights" items={p.highlights} />
        <BulletSection title="Business Impact" items={p.impact} />

        <div className="mt-14 border-t border-border pt-8">
          <Link href="/#contact" className="btn-primary">Get in touch</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Section({ title, children }) {
  return (
    <section className="mt-12">
      <h2 className="flex items-center gap-3 text-xl font-semibold tracking-tight text-ink">
        <span className="h-4 w-1 rounded-full bg-brand" aria-hidden />
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Prose({ title, body }) {
  return (
    <Section title={title}>
      <p className="max-w-2xl leading-relaxed text-ink/80">{body}</p>
    </Section>
  );
}

function BulletSection({ title, items, columns = false }) {
  return (
    <Section title={title}>
      <ul className={`grid gap-x-8 gap-y-2.5 ${columns ? "sm:grid-cols-2" : ""}`}>
        {items.map((it, i) => (
          <li key={i} className="flex gap-3 leading-relaxed text-ink/80">
            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-brand" aria-hidden />
            <span className="text-sm">{it}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
