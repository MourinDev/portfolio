import { CodeWindow } from "@/components/code-window";
import { CommitGrid } from "@/components/commit-grid";
import { ArrowUpRight, GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Chips, ProjectCard } from "@/components/project-card";
import { featured, links, principles, python, stack, syntex } from "@/content/site";

const nav = [
  { href: "#projetos", label: "Projetos" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#como-trabalho", label: "Como trabalho" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function SectionTitle({ id, label, title, children }: { id: string; label: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-sm uppercase tracking-[0.08em] text-accent">{label}</p>
      <h2 id={id} className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-muted">{children}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
      >
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-40 border-b border-line-soft/80 bg-bg/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#inicio" className={`flex items-center gap-2 font-mono text-sm text-ink ${focusRing}`}>
            <span aria-hidden="true" className="size-2.5 rounded-[3px] bg-accent" />
            felipe.moura
          </a>
          <nav aria-label="Seções" className="hidden items-center gap-7 text-sm text-muted md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className={`transition-colors hover:text-ink ${focusRing}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub do Felipe"
              className={`rounded-full p-2 text-muted transition-colors hover:text-ink ${focusRing}`}
            >
              <GitHubIcon className="size-5" />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn do Felipe"
              className={`rounded-full p-2 text-muted transition-colors hover:text-ink ${focusRing}`}
            >
              <LinkedInIcon className="size-5" />
            </a>
          </div>
        </div>
      </header>

      <main id="conteudo" className="flex-1">
        {/* Topo */}
        <section
          id="inicio"
          aria-labelledby="titulo"
          className="dots relative overflow-hidden border-b border-line-soft"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_420px_at_90%_0%,rgb(74_222_128/0.10),transparent_70%)]"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:py-28">
            <div>
              <CommitGrid cols={12} className="mb-10 hidden sm:grid" />
              <p className="font-mono text-sm uppercase tracking-[0.08em] text-accent">
                Desenvolvedor júnior · Engenharia de Software
              </p>
              <h1 id="titulo" className="mt-4 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
                Do banco de dados <br className="hidden sm:block" />
                ao <span className="text-accent">deploy.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Sou o Felipe Moura, formado em Engenharia de Software pela Uniceplac (2026) e cofundador da Syntex. Construo
                sistemas web com
                Python, TypeScript, Next.js e PostgreSQL, e estou procurando minha primeira vaga como desenvolvedor
                júnior.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projetos"
                  className={`inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-semibold text-bg transition-opacity hover:opacity-90 ${focusRing}`}
                >
                  Ver projetos
                </a>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-medium text-ink transition-colors hover:border-accent hover:text-accent ${focusRing}`}
                >
                  <GitHubIcon /> GitHub
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-medium text-ink transition-colors hover:border-accent hover:text-accent ${focusRing}`}
                >
                  <LinkedInIcon /> LinkedIn
                </a>
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm text-muted">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
                </span>
                Disponível para vagas júnior · remoto ou híbrido em Brasília
              </p>
            </div>
            <CodeWindow className="lg:justify-self-end lg:w-full lg:max-w-[30rem]" />
          </div>
        </section>

        {/* Projetos */}
        <section aria-labelledby="projetos" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <SectionTitle id="projetos" label="Projetos" title="O que eu construí">
            Sistemas completos, landing pages e automações. Cada projeto diz o que é meu, o que foi em grupo e onde o
            código está.
          </SectionTitle>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {featured.map((project, i) => (
              <ProjectCard key={project.slug} project={project} priority={i < 2} />
            ))}
          </div>

          <h3 className="mt-16 font-mono text-sm uppercase tracking-[0.08em] text-muted">Em Python</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {python.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        {/* Experiência */}
        <section aria-labelledby="experiencia" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 lg:pb-28">
          <SectionTitle id="experiencia" label="Experiência" title="Cofundador da Syntex" />
          <article className="mt-10 grid gap-10 rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">{syntex.since}</p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">{syntex.role}</h3>
              <p className="mt-1 text-ink-2">{syntex.company}</p>
              <p className="mt-4 leading-relaxed text-muted">{syntex.summary}</p>
              <Chips items={syntex.stack} className="mt-6" />
            </div>
            <ul className="space-y-4 self-center text-ink-2">
              {syntex.doing.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        {/* Como trabalho */}
        <section aria-labelledby="como-trabalho" className="border-y border-line-soft bg-surface/40">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <SectionTitle id="como-trabalho" label="Como trabalho" title="Três regras que eu sigo" />
            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {principles.map((p, i) => (
                <li key={p.title} className="rounded-2xl border border-line bg-bg p-6">
                  <span className="font-mono text-4xl font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-xl font-bold tracking-tight">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Sobre */}
        <section aria-labelledby="sobre" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
            <div>
              <SectionTitle id="sobre" label="Sobre" title="Formado, e de volta à base" />
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
                <p>
                  Me formei em Engenharia de Software pela Uniceplac em 2026. Já construí com Next.js, React, TypeScript,
                  Prisma e PostgreSQL, do banco de dados ao deploy na Vercel.
                </p>
                <p>
                  Agora estou aprofundando a base em <span className="text-accent">Python</span>, numa trilha em que cada
                  etapa termina com uma prática feita sem copiar.
                </p>
              </div>
            </div>
            <dl className="grid gap-6 self-end sm:grid-cols-2">
              {stack.map((s) => (
                <div key={s.group} className="rounded-2xl border border-line bg-surface p-5">
                  <dt className="font-mono text-xs uppercase tracking-[0.08em] text-faint">{s.group}</dt>
                  <dd className="mt-3">
                    <Chips items={s.items} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Contato */}
        <section aria-labelledby="contato" className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
          <div className="dots relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-14 sm:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_300px_at_100%_0%,rgb(74_222_128/0.12),transparent_70%)]"
            />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <p className="font-mono text-sm uppercase tracking-[0.08em] text-accent">Contato</p>
                <h2 id="contato" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Procurando minha primeira vaga como <span className="text-accent">dev júnior.</span>
                </h2>
                <p className="mt-4 text-lg text-muted">Remoto ou híbrido em Brasília. Me chama no LinkedIn.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-semibold text-bg transition-opacity hover:opacity-90 ${focusRing}`}
                  >
                    <LinkedInIcon /> Falar no LinkedIn
                  </a>
                  <a
                    href={links.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-medium text-ink transition-colors hover:border-accent hover:text-accent ${focusRing}`}
                  >
                    <GitHubIcon /> github.com/MourinDev
                  </a>
                </div>
              </div>
              <CommitGrid cols={14} seed={11} className="hidden justify-self-end lg:grid" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line-soft">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 Felipe Moura</p>
          <a
            href={links.repo}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-1.5 transition-colors hover:text-ink ${focusRing}`}
          >
            Feito com Next.js e Tailwind CSS · código no GitHub <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </footer>
    </>
  );
}
