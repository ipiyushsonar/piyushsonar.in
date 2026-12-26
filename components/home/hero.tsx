import Container from "../container";
import { SITE } from "../../data/portfolio";

export default function Hero() {
  return (
    <header className="pt-20 pb-14 sm:pt-28 sm:pb-16">
      <Container>
        <div className="mb-6 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-1 w-10 rounded-full bg-amber-400"
          />
          <span className="font-mono text-xs tracking-widest text-slate-400 uppercase">
            {SITE.location}
          </span>
        </div>

        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          {SITE.name}
        </h1>

        <p className="text-lg font-medium tracking-tight text-slate-300 sm:text-2xl">
          {SITE.role}
        </p>

        <nav
          aria-label="Page sections"
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-800/80 pt-6 font-mono text-sm text-slate-400"
        >
          <a
            href="#about"
            className="rounded-sm transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            01. About
          </a>
          <a
            href="#projects"
            className="rounded-sm transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            02. Projects
          </a>
          <a
            href="#connect"
            className="rounded-sm transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            03. Connect
          </a>
        </nav>
      </Container>
    </header>
  );
}
