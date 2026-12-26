import Image from "next/image";
import Container from "../container";
import Header from "../lib/header";
import Paragraph from "../lib/paragraph";
import LinkButton from "../lib/link-button";
import { PROJECTS, type ProjectItem } from "../../data/portfolio";

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex flex-col gap-5 rounded-2xl border border-slate-800/90 bg-slate-900/60 p-5 shadow-lg shadow-slate-950/30 backdrop-blur-xs transition-colors duration-200 hover:border-slate-700 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 sm:flex-1">
          <Header as="h3" title={project.title} className="mb-1.5" />
          <Paragraph className="text-slate-400">
            {project.description}
          </Paragraph>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {project.links.map((link) => (
            <LinkButton
              key={link.url}
              href={link.url}
              label={link.label}
              external
            />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-slate-700/70 bg-slate-800/80 px-2.5 py-0.5 font-mono text-xs text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="project-backdrop flex w-full items-center justify-center overflow-hidden rounded-xl p-4 sm:p-6">
        <Image
          src={project.image}
          alt={project.imageAlt}
          sizes="(max-width: 768px) 100vw, 700px"
          className="h-auto max-h-full w-auto max-w-full rounded-md shadow-xl shadow-amber-950/40 transition-transform duration-300 group-hover:scale-[1.015]"
        />
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-12">
      <Container>
        <Header id="projects-heading" title="Selected Projects" />
        <div className="flex flex-col gap-8">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
