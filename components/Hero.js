"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import { site, stats } from "@/data/site";

const ease = [0.22, 1, 0.36, 1];
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease },
});

export default function Hero() {
  return (
    <section id="top" className="relative px-6 pt-32 pb-10 sm:pt-36 sm:pb-12">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Avatar />

        <motion.div
          {...rise(0.05)}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted"
        >
          <span className="status-dot" /> Available for AI / GenAI Engineer roles
        </motion.div>

        <motion.h1
          {...rise(0.12)}
          className="mt-6 w-full text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-6xl"
        >
          Hi, I&apos;m {site.name.split(" ")[0]} — I build{" "}
          <span className="text-brand">production GenAI</span> systems.
        </motion.h1>

        <motion.p
          {...rise(0.2)}
          className="mt-6 w-full max-w-xl text-lg leading-relaxed text-muted"
        >
          <span className="font-medium text-ink">AI Engineer at Reliance Jio</span> with{" "}
          <span className="font-medium text-ink">2.5+ years</span> turning LLM prototypes into reliable,
          observable systems — RAG, AI agents, and AI microservices.
        </motion.p>

        <motion.div {...rise(0.28)} className="mt-9 flex w-full flex-wrap items-center justify-center gap-3">
          <a href="#projects" className="btn-primary">
            View my work <ArrowDown size={15} />
          </a>
          <a href={site.socials.email} className="btn-ghost">
            <Mail size={15} /> Get in touch
          </a>
          <div className="flex items-center gap-1.5">
            <IconLink href={site.socials.github} label="GitHub"><Github size={18} /></IconLink>
            <IconLink href={site.socials.linkedin} label="LinkedIn"><Linkedin size={18} /></IconLink>
          </div>
        </motion.div>

        <motion.dl
          {...rise(0.4)}
          className="mt-12 grid w-full grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-card px-4 py-6">
              <dd className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{s.value}</dd>
              <dt className="mt-1.5 text-xs text-muted">{s.label}</dt>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

function Avatar() {
  const [ok, setOk] = useState(true);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease }}
      className="h-24 w-24 overflow-hidden rounded-full bg-surface ring-1 ring-border"
    >
      {ok ? (
        // Drop a square photo at /public/avatar.jpg to use a real headshot.
        <img
          src="/avatar.jpg"
          alt={site.name}
          onError={() => setOk(false)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="grid h-full w-full place-items-center bg-surface text-2xl font-semibold text-ink">
          JG
        </div>
      )}
    </motion.div>
  );
}

function IconLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-card text-muted transition hover:border-stone hover:bg-surface hover:text-ink"
    >
      {children}
    </a>
  );
}
