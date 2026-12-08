import Image from "next/image";

import type { Project, ProjectLink } from "@/content/site";
import { ArrowUpRight, GitHubIcon, LockIcon } from "./icons";

function LinkButton({ link, title }: { link: ProjectLink; title: string }) {
  if (link.kind === "private") {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-faint">
        <LockIcon className="size-4" />
        Código privado. Mostro numa entrevista.
      </span>
    );
  }
  const isDemo = link.kind === "demo";
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {isDemo ? <ArrowUpRight /> : <GitHubIcon />}
      {isDemo ? "Ver demo" : "Ver código"}
      <span className="sr-only">de {title}</span>
    </a>
  );
}

export function Chips({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-line bg-bg/60 px-3 py-1 font-mono text-xs text-ink-2"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-[#3d444d]">
      {project.image && (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-line-soft bg-bg">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            placeholder="blur"
            priority={priority}
            className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">{project.tag}</p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>
        {project.highlights.length > 0 && (
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}
        <Chips items={project.stack} className="mt-5" />
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {project.links.map((link, i) => (
            <LinkButton key={i} link={link} title={project.title} />
          ))}
          {project.note && <span className="text-xs text-faint">{project.note}</span>}
        </div>
      </div>
    </article>
  );
}
