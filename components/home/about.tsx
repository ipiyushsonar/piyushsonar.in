import Container from "../container";
import Header from "../lib/header";
import Paragraph from "../lib/paragraph";
import { SITE } from "../../data/portfolio";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-12">
      <Container>
        <Header id="about-heading" title="About" />
        <Paragraph className="max-w-prose text-lg text-slate-200">
          {SITE.about}
        </Paragraph>
      </Container>
    </section>
  );
}
