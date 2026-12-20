// One project: tech stack, description, links, challenges and future plans.
import { Link, useParams } from "react-router";
import { projects, ui } from "../data";
import { useLang } from "../lang-context";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug } = useParams();
  const { lang } = useLang();
  const project = projects.find((p) => p.slug === slug);

  if (!project) return <NotFound />;

  return (
    <article className="pt-10">
      <Link to="/#projects" className="text-sm font-bold text-muted hover:text-ai">
        ← {ui.backProjects[lang]}
      </Link>

      <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{project.name}</h1>
      <p className="mt-2 text-lg text-muted">{project.tagline[lang]}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a href={project.live} target="_blank" rel="noreferrer" className="btn">
          {ui.live[lang]} ↗
        </a>
        <a href={project.clientRepo} target="_blank" rel="noreferrer" className="btn-outline">
          {ui.code[lang]} ↗
        </a>
      </div>

      <img
        src={project.image}
        alt={project.name}
        className="mt-8 w-full rounded-lg border border-line"
      />

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_16rem]">
        <div className="space-y-10">
          <section>
            <h2 className="mb-3 border-b-2 border-ink pb-2 text-xl font-bold">{ui.overview[lang]}</h2>
            <p className="text-muted">{project.description[lang]}</p>
          </section>

          <section>
            <h2 className="mb-3 border-b-2 border-ink pb-2 text-xl font-bold">{ui.challenges[lang]}</h2>
            <div className="space-y-5">
              {project.challenges.map((c) => (
                <div key={c.title.en} className="rounded-lg border border-line p-4">
                  <h3 className="font-bold">{c.title[lang]}</h3>
                  <p className="mt-1 text-muted">{c.text[lang]}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-3 border-b-2 border-ink pb-2 text-xl font-bold">{ui.future[lang]}</h2>
            <ul className="space-y-2">
              {project.future.map((f) => (
                <li key={f.en} className="flex gap-3">
                  <span className="mt-1 h-4 w-4 shrink-0 rounded border-2 border-ai" aria-hidden="true" />
                  <span>{f[lang]}</span>
                </li>
              ))}
            </ul>
          </section>

          {project.extraImage && (
            <img src={project.extraImage} alt="" loading="lazy" className="w-full rounded-lg border border-line" />
          )}
        </div>

        <aside>
          <h2 className="mb-3 border-b-2 border-ink pb-2 text-xl font-bold">{ui.techStack[lang]}</h2>
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((name) => (
              <li key={name} className="rounded bg-mist px-2.5 py-1 text-sm">
                {name}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  );
}
