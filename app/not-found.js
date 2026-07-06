import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm text-sage">404</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Page not found</h1>
        <p className="mt-3 text-muted">The page you're looking for doesn't exist.</p>
        <Link href="/" className="btn-primary mt-6">Back home</Link>
      </div>
    </main>
  );
}
