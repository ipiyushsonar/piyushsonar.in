import Container from "../container";
import Header from "../lib/header";
import LinkButton from "../lib/link-button";
import { SITE, SOCIAL_LINKS } from "../../data/portfolio";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer
      id="connect"
      aria-labelledby="connect-heading"
      className="mt-10 border-t border-slate-800/80 pt-12 pb-16"
    >
      <Container>
        <Header id="connect-heading" title="Connect" />
        <div className="flex flex-wrap gap-3">
          {SOCIAL_LINKS.map((link) => (
            <LinkButton
              key={link.url}
              href={link.url}
              label={link.label}
              rel={link.rel}
              external
            />
          ))}
        </div>

        <p className="mt-12 font-mono text-xs text-slate-500">
          © {CURRENT_YEAR} {SITE.name}
        </p>
      </Container>
    </footer>
  );
}
