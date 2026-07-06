import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {site.name}. Built with Next.js & Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a href={site.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted transition hover:text-brand"><Github size={18} /></a>
          <a href={site.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted transition hover:text-brand"><Linkedin size={18} /></a>
          <a href={site.socials.email} aria-label="Email" className="text-muted transition hover:text-brand"><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
