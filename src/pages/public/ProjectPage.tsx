import Card from "@components/cards/Card";
import CommitHistory from "@components/history/CommitHistory";
import { CATEGORY_LABELS } from "@components/sections/projectCategories";
import Page from "@layouts/Page";
import StringUtils from "@utils/StringUtils";
import { usePageMeta } from "@utils/usePageMeta";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { PROJECTS_DATA, type ProjectData } from "../../data/projects.data";

// Entering a project (from a card, from prev/next or by URL) starts at the top
// with focus on the main content, so keyboard and screen-reader users land on it.
function useEnterFocus(key: string) {
  useEffect(() => {
    const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    toTop();
    document.getElementById("main-content")?.focus({ preventScroll: true });
    // A smooth scroll still running from the previous page (e.g. Tab focusing a
    // card) can move the window one more step after the jump: repeat it next frame.
    const frame = requestAnimationFrame(toTop);
    return () => cancelAnimationFrame(frame);
  }, [key]);
}

export default function ProjectPage() {
  const { slug = "" } = useParams();
  const project = PROJECTS_DATA.find((item) => item.slug === slug);
  useEnterFocus(slug);
  usePageMeta(
    project
      ? {
          title: `${project.titulo} — Héctor Rodríguez Tovar`,
          socialTitle: `${project.titulo} — Héctor Rodríguez Tovar`,
          description: project.resumen,
          url: `https://hectorrdez.es/proyectos/${project.slug}`,
        }
      : {
          title: "Proyecto no encontrado — Héctor Rodríguez Tovar",
          noindex: true,
        },
  );

  return (
    <Page>
      <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 py-12 flex flex-col gap-12">
        {project ? (
          <ProjectContent project={project} />
        ) : (
          <UnknownProject slug={slug} />
        )}
      </div>
    </Page>
  );
}

function ProjectContent({ project }: { project: ProjectData }) {
  const caseStudy = project.caseStudy;
  const problema = project.problema ?? caseStudy?.problema;
  const objetivo = project.objetivo;
  const comoFunciona = project.comoFunciona ?? [];
  const comoSeHizo = project.comoSeHizo ?? [];
  const conclusiones = project.conclusiones ?? [];
  const showConclusiones =
    project.conclusionesAprobadas === true && conclusiones.length > 0;
  const showResultado = !showConclusiones && Boolean(caseStudy?.resultado);
  const solucion = caseStudy?.solucion;

  return (
    <>
      <Link
        to="/#proyectos"
        className="inline-flex items-center gap-2 self-start min-h-11 font-mono text-code-md text-on-surface-variant hover:text-primary transition-colors duration-200"
      >
        <ArrowLeft size={18} aria-hidden />
        Volver a proyectos
      </Link>

      <section className="flex flex-col gap-6 pb-8 border-b border-outline-variant">
        <span className="self-start px-3 py-1.5 rounded-full bg-surface-container-high text-primary font-mono text-code-md">
          {CATEGORY_LABELS[project.categoria]}
        </span>
        <h1 className="text-headline-lg sm:text-headline-xl text-on-surface tracking-tight">
          {project.titulo}
        </h1>
        <p className="text-body-lg text-on-surface-variant max-w-3xl">
          {project.resumen}
        </p>
        <ul aria-label="Tecnologías" className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li
              key={item}
              className="px-3 py-1 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant font-mono text-code-md"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-3">
          {project.repoUrl ? (
            <ExternalAction href={project.repoUrl}>Ver repositorio</ExternalAction>
          ) : (
            <p className="font-mono text-code-md text-on-surface-variant">
              Repositorio privado
            </p>
          )}
          {project.extraRepos?.map((repo) => (
            <ExternalAction key={repo.url} href={repo.url}>
              {repo.label}
            </ExternalAction>
          ))}
          {project.demoUrl && (
            <ExternalAction href={project.demoUrl}>Ver aplicación</ExternalAction>
          )}
        </div>
      </section>

      {(problema || objetivo) && (
        <section className={StringUtils.JoinClassName("grid grid-cols-1 gap-6", problema && objetivo ? "md:grid-cols-2" : undefined)}>
          {problema && (
            <Card className="flex flex-col gap-3">
              <h2 className="text-headline-sm text-on-surface">Problema</h2>
              <p className="text-body-md text-on-surface-variant">{problema}</p>
            </Card>
          )}
          {objetivo && (
            <Card className="flex flex-col gap-3">
              <h2 className="text-headline-sm text-on-surface">Objetivo</h2>
              <p className="text-body-md text-on-surface-variant">{objetivo}</p>
            </Card>
          )}
        </section>
      )}

      {comoFunciona.length > 0 ? (
        <section className="flex flex-col gap-6">
          <h2 className="text-headline-md text-on-surface">Cómo funciona</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {comoFunciona.map((paso, index) => (
              <li key={paso.titulo} className="flex">
                <Card className="flex flex-col gap-3 w-full">
                  <span className="font-mono text-code-md text-primary">
                    {`PASO ${String(index + 1).padStart(2, "0")}`}
                  </span>
                  <h3 className="text-headline-sm text-on-surface">{paso.titulo}</h3>
                  <p className="text-body-sm text-on-surface-variant">{paso.texto}</p>
                </Card>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        solucion && (
          <section className="flex flex-col gap-6">
            <h2 className="text-headline-md text-on-surface">Cómo funciona</h2>
            <Card>
              <p className="text-body-md text-on-surface-variant">{solucion}</p>
            </Card>
          </section>
        )
      )}

      {comoSeHizo.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="text-headline-md text-on-surface">Cómo se hizo</h2>
          <Card className="flex flex-col divide-y divide-outline-variant">
            {comoSeHizo.map((item) => (
              <div key={item.titulo} className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-headline-sm text-on-surface">{item.titulo}</h3>
                  <span className="font-mono text-code-sm text-primary bg-surface-container-high px-2.5 py-1 rounded-full border border-outline-variant">
                    {item.etiqueta}
                  </span>
                </div>
                <p className="text-body-md text-on-surface-variant">{item.texto}</p>
              </div>
            ))}
          </Card>
        </section>
      )}

      <CommitHistory key={project.slug} slug={project.slug} />

      {showConclusiones && (
        <section className="flex flex-col gap-6">
          <h2 className="text-headline-md text-on-surface">Conclusiones</h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {conclusiones.map((item) => (
              <li key={item.titulo} className="flex">
                <Card className="flex flex-col gap-3 w-full">
                  <h3 className="text-headline-sm text-on-surface">{item.titulo}</h3>
                  <p className="text-body-sm text-on-surface-variant">{item.texto}</p>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      )}

      {showResultado && caseStudy && (
        <section className="flex flex-col gap-6">
          <h2 className="text-headline-md text-on-surface">Resultado</h2>
          <Card>
            <p className="text-body-md text-on-surface-variant">{caseStudy.resultado}</p>
          </Card>
        </section>
      )}

      <ProjectPager slug={project.slug} />
    </>
  );
}

function ExternalAction({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-lg bg-surface-container-high border border-outline-variant font-mono text-code-md text-on-surface hover:bg-surface-container-highest transition-colors duration-200"
    >
      <ExternalLink size={18} aria-hidden />
      {children}
      <span className="sr-only">(se abre en una pestaña nueva)</span>
    </a>
  );
}

function ProjectPager({ slug }: { slug: string }) {
  const total = PROJECTS_DATA.length;
  const index = PROJECTS_DATA.findIndex((item) => item.slug === slug);
  if (total < 2 || index < 0) return null;

  const prev = PROJECTS_DATA[(index - 1 + total) % total];
  const next = PROJECTS_DATA[(index + 1) % total];

  return (
    <nav
      aria-label="Otros proyectos"
      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      <PagerLink project={prev} direction="prev" />
      <PagerLink project={next} direction="next" />
    </nav>
  );
}

function PagerLink({
  project,
  direction,
}: {
  project: ProjectData;
  direction: "prev" | "next";
}) {
  const isPrev = direction === "prev";

  return (
    <Link
      to={`/proyectos/${project.slug}`}
      className={StringUtils.JoinClassName(
        "flex flex-col gap-2 min-h-11 p-6 rounded-lg bg-surface-container border border-outline-variant hover:bg-surface-container-high transition-colors duration-200",
        isPrev ? undefined : "sm:items-end sm:text-right",
      )}
    >
      <span className="inline-flex items-center gap-2 font-mono text-code-sm text-on-surface-variant">
        {isPrev && <ArrowLeft size={16} aria-hidden />}
        {isPrev ? "Anterior" : "Siguiente"}
        {!isPrev && <ArrowRight size={16} aria-hidden />}
      </span>
      <span className="text-headline-sm text-on-surface">{project.titulo}</span>
    </Link>
  );
}

function UnknownProject({ slug }: { slug: string }) {
  return (
    <section className="flex flex-col gap-6 py-12">
      <h1 className="text-headline-lg text-on-surface">Proyecto no encontrado</h1>
      <p className="text-body-lg text-on-surface-variant max-w-3xl">
        No existe ningún proyecto con la dirección <code>{`/proyectos/${slug}`}</code>.
      </p>
      <Link
        to="/#proyectos"
        className="inline-flex items-center gap-2 self-start min-h-11 px-4 rounded-lg bg-primary-container text-on-primary-container font-mono text-code-md hover:bg-primary-container/90 transition-colors duration-200"
      >
        <ArrowLeft size={18} aria-hidden />
        Volver a proyectos
      </Link>
    </section>
  );
}
