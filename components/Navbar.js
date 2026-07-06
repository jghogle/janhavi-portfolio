"use client";
import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { site } from "@/data/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("#about");
  const [open, setOpen] = useState(false);

  // Highlight the section currently in view.
  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="flex w-full max-w-2xl items-center gap-1 rounded-full border border-border bg-card/80 p-1.5 pl-4 shadow-soft backdrop-blur-xl"
      >
        <a href="#top" className="mr-1 text-sm font-semibold tracking-tight text-ink">
          Janhavi<span className="text-brand">.</span>
        </a>

        {/* Desktop links */}
        <div className="ml-auto hidden items-center gap-0.5 sm:flex">
          {links.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm transition ${
                  isActive ? "bg-surface font-medium text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </div>

        <a
          href={site.resume}
          download
          className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-1.5 text-xs font-medium text-white transition hover:bg-brand-dark sm:ml-1"
        >
          <Download size={14} /> Resume
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="ml-1 grid h-8 w-8 place-items-center rounded-full text-ink transition hover:bg-surface sm:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="absolute top-16 w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl border border-border bg-card shadow-lift sm:hidden">
          <div className="flex flex-col p-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={active === l.href ? "page" : undefined}
                className={`rounded-xl px-4 py-2.5 text-sm transition ${
                  active === l.href ? "bg-surface font-medium text-ink" : "text-muted hover:bg-surface hover:text-ink"
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
