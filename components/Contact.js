"use client";
import { useState } from "react";
import { Mail, Github, Linkedin, Send, CheckCircle2 } from "lucide-react";
import { site } from "@/data/site";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      e.currentTarget.reset();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          subtitle="Hiring for an AI / GenAI / ML Engineer role, or want to collaborate? I'm open to mid-level opportunities."
        />

        <div className="card p-6 sm:p-8">
          {status === "success" ? (
            <div className="flex flex-col items-center py-8 text-center">
              <CheckCircle2 className="text-brand" size={38} />
              <h3 className="mt-4 text-lg font-semibold text-ink">Message sent successfully</h3>
              <p className="mt-2 text-sm text-muted">Thanks for reaching out. I&apos;ll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field name="name" label="Name" />
                <Field name="email" label="Email" type="email" />
              </div>
              <Field name="message" label="Message" textarea />
              {status === "error" && (
                <p className="text-sm text-red-600">Something went wrong while sending your message. Please email me directly at {site.email}.</p>
              )}
              <button type="submit" className="btn-primary w-full" disabled={status === "submitting"}>
                <Send size={15} /> {status === "submitting" ? "Sending..." : "Send message"}
              </button>
            </form>
          )}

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

// Floating-label field — label sits inside the box, then animates up and
// shrinks once the field is focused or filled, so context is never lost.
function Field({ name, label, type = "text", textarea = false }) {
  const shared =
    "peer w-full rounded-lg border border-border bg-card px-4 text-sm text-ink transition placeholder-transparent focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";
  const labelCls =
    "pointer-events-none absolute left-4 text-muted transition-all duration-200 " +
    // resting (empty, unfocused)
    "top-3.5 text-sm " +
    // floated (focused or filled)
    "peer-focus:top-2 peer-focus:text-xs peer-focus:font-medium peer-focus:text-brand " +
    "peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-medium peer-[:not(:placeholder-shown)]:text-muted";

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={name} name={name} required rows={4} placeholder={label}
          className={`${shared} resize-none pb-2 pt-6`}
        />
      ) : (
        <input
          id={name} name={name} type={type} required placeholder={label}
          className={`${shared} pb-2 pt-6`}
        />
      )}
      <label htmlFor={name} className={labelCls}>{label}</label>
    </div>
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
