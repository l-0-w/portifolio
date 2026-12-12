import { Plate as ProjectPlate } from "@/components/roster/plate";
import type { Project, ProjectFigure } from "@/content/portfolio";
import { anchorProps } from "@/lib/links";
import { externalLink, projectsSectionHref } from "@/lib/projects";
import Link from "next/link";

export function ProjectSheet({ project }: { project: Project }) {
  const link = externalLink(project);

  return (
    <article className={`project-sheet accent-${project.accent}`}>
      <Link className="return" href={projectsSectionHref}>
        <span aria-hidden="true">←</span>
        Voltar
        <span className="sr-only"> para a aba de projetos</span>
      </Link>
      <ProjectPlate
        project={project}
        titleAs="h1"
        action={
          link
            ? { href: link.href, label: link.label, external: true }
            : null
        }
      />
      <RepoList project={project} />
      {project.figures.length === 0 ? null : (
        <ul className="plates">
          {project.figures.map((figure) => (
            <li key={figure.src}>
              <Plate figure={figure} />
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function RepoList({ project }: { project: Project }) {
  const isPrivate = project.visibility === "privado";

  return (
    <section className="repos" aria-labelledby="repos-title">
      <h2 id="repos-title" className="repos-title">
        {project.repos.length > 1 ? "Repositórios" : "Repositório"}
      </h2>
      <ul className="repos-list">
        {project.repos.map((repo) => (
          <li key={repo.name}>
            {repo.href ? (
              <a href={repo.href} {...anchorProps(repo.href)}>
                {repo.name}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ) : (
              <span>{repo.name}</span>
            )}
          </li>
        ))}
      </ul>
      {isPrivate ? (
        <p className="repos-note">
          Código fechado: o repositório é privado e fica sem link.
        </p>
      ) : null}
    </section>
  );
}

function Plate({ figure }: { figure: ProjectFigure }) {
  return (
    <figure className="plate">
      <div className="plate-frame">
        {/* SVG local, desenhado para a folha. O otimizador não processa esse formato. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={figure.src} alt={figure.alt} width={640} height={400} />
      </div>
      <figcaption>
        <span className="plate-title">{figure.title}</span>
        <span className="plate-dek">{figure.description}</span>
      </figcaption>
    </figure>
  );
}
