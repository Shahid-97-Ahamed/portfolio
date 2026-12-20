// Project cards. "View details" opens the project page.
import { Link } from "react-router";
import { projects, ui } from "../data";
import { useLang } from "../lang-context";
import Section from "./Section";

export default function Projects() {
  const { lang } = useLang();

  return (
    <Section id="projects" title={ui.nav.projects[lang]}>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className={`flex flex-col overflow-hidden rounded-lg border border-line bg-paper ${
              index === 0 ? "sm:col-span-2" : ""
            }`}
          >
            <img
              src={project.image}
              alt={project.name}
              loading="lazy"
              className="aspect-[16/10] w-full border-b border-line object-cover object-top"
            />
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-xl font-bold">{project.name}</h3>
              <p className="mt-1 text-muted">{project.tagline[lang]}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tech.slice(0, 5).map((name) => (
                  <li key={name} className="rounded bg-mist px-2 py-0.5 text-xs text-muted">
                    {name}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-5">
                <Link to={`/projects/${project.slug}`} className="btn">
                  {ui.details[lang]} →
                </Link>
                <a href={project.live} target="_blank" rel="noreferrer" className="btn-outline">
                  {ui.live[lang]}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
