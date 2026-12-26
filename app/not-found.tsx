import Link from "next/link";
import Container from "../components/container";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center">
      <Container>
        <p className="mb-3 font-mono text-sm font-medium tracking-wider text-amber-400 uppercase">
          404 — Not found
        </p>
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mb-8 max-w-prose text-slate-400">
          The URL may be mistyped or the page may have moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-amber-400/60 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          Back home
        </Link>
      </Container>
    </main>
  );
}
