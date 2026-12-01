import type { Lang, Project } from "../data";
import { projects, ui } from "../data";
import Section from "./Section";

// Small gray labels for technologies
function TechList({ tech }: { tech: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tech.map((name) => (
        <li key={name} className="rounded bg-mist px-2 py-0.5 text-xs text-muted">
          {name}
        </li>
      ))}
    </ul>
  );
}

// "Live site" and "Code" links
function Links({ project, lang }: { project: Project; lang: Lang }) {
  return (
    <div className="flex gap-5 text-sm font-bold">
      <a href={project.live} target="_blank" rel="noreferrer" className="text-ai underline underline-offset-4 hover:text-ai-dark">
        {ui.live[lang]}
      </a>
      <a href={project.code} target="_blank" rel="noreferrer" className="text-ai underline underline-offset-4 hover:text-ai-dark">
        {ui.code[lang]}
      </a>
    </div>
  );
}

export default function Projects({ lang }: { lang: Lang }) {
  // The first project is the main one. The rest are listed below it.
  const [main, ...others] = projects;

  return (
    <Section id="projects" title={ui.nav.projects[lang]}>
      {/* Main project */}
      <article className="border-2 border-ink p-6">
        <p className="text-sm text-muted">{ui.featured[lang]}</p>
        <h3 className="mt-1 text-2xl font-bold">{main.name}</h3>
        <p className="mt-3">{main.summary[lang]}</p>

        {main.points && (
          <>
            <h4 className="mt-6 mb-2 font-bold">{ui.points[lang]}</h4>
            <ul className="list-disc space-y-2 pl-5">
              {main.points.map((point) => (
                <li key={point.en}>{point[lang]}</li>
              ))}
            </ul>
          </>
        )}

        {main.snippet && (
          <figure className="mt-6">
            <figcaption className="mb-2 text-sm text-muted">{ui.snippet[lang]}</figcaption>
            <pre className="overflow-x-auto rounded bg-ink p-4 text-sm leading-relaxed text-paper">
              <code>{main.snippet}</code>
            </pre>
          </figure>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <TechList tech={main.tech} />
          <Links project={main} lang={lang} />
        </div>
      </article>

      {/* Other projects */}
      <h3 className="mt-10 mb-3 font-bold">{ui.others[lang]}</h3>
      <div className="divide-y divide-line border-y border-line">
        {others.map((project) => (
          <article key={project.name} className="grid gap-3 py-5 md:grid-cols-[1fr_auto] md:items-start">
            <div>
              <h4 className="font-bold">{project.name}</h4>
              <p className="mt-1 text-sm text-muted">{project.summary[lang]}</p>
              <div className="mt-3">
                <TechList tech={project.tech} />
              </div>
            </div>
            <Links project={project} lang={lang} />
          </article>
        ))}
      </div>
    </Section>
  );
}
