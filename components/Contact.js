"use client";
import { Mail, Github, Linkedin, ArrowRight } from "lucide-react";
import { site } from "@/data/site";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          subtitle="Hiring for an AI / GenAI / ML Engineer role, or want to collaborate? I'm open to mid-level opportunities."
        />

        <div className="card p-6 sm:p-8">
          <div className="flex flex-col items-center py-8 text-center">
            <div className="rounded-full border border-brand/20 bg-brand/10 p-3 text-brand">
              <Mail size={24} />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-ink">Let&apos;s connect</h3>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Reach out directly by email or connect on LinkedIn and GitHub.
            </p>
            <a href={site.socials.email} className="btn-primary mt-6 inline-flex items-center gap-2">
              <Mail size={15} /> Email me
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-border pt-6">
            <ContactLink href={site.socials.email} icon={<Mail size={15} />} label="Email" />
            <ContactLink href={site.socials.linkedin} icon={<Linkedin size={15} />} label="LinkedIn" />
            <ContactLink href={site.socials.github} icon={<Github size={15} />} label="GitHub" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLink({ href, icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm text-ink transition hover:border-stone hover:bg-surface"
    >
      <span className="text-brand">{icon}</span> {label}
    </a>
  );
}
