// Bolds recruiter-relevant keywords inside a plain string so important terms
// stand out consistently across the site. Longest phrases are matched first
// so multi-word terms (e.g. "Computer Vision") win over their parts.
const KEYWORDS = [
  "25K+ Daily Queries",
  "25,000+ daily",
  "Generative AI Engineer",
  "Production Systems",
  "production systems",
  "Generative AI",
  "Computer Vision",
  "Agentic AI",
  "AI Engineer",
  "Production",
  "production",
  "FastAPI",
  "LangGraph",
  "LangChain",
  "GPT-4o",
  "Qdrant",
  "Azure",
  "LLMs",
  "RAG",
  "NLP",
].sort((a, b) => b.length - a.length);

const source = `(${KEYWORDS.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`;
const splitPattern = new RegExp(source, "g");
const testPattern = new RegExp(`^${source}$`);

export default function Highlight({ children, className = "" }) {
  if (typeof children !== "string") return children;
  const parts = children.split(splitPattern);
  return (
    <>
      {parts.map((part, i) =>
        testPattern.test(part) ? (
          <strong key={i} className={`font-semibold text-ink ${className}`}>
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
}
