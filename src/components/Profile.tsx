// The top of the page, designed like a Japanese 履歴書 (resume form).
import type { Lang } from "../data";
import { profile, ui } from "../data";

// One row of the form: label on the left, value on the right
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] border-b border-line last:border-b-0">
      <div className="border-r border-line bg-mist px-3 py-3 text-sm text-muted">{label}</div>
      <div className="px-4 py-3">{children}</div>
    </div>
  );
}

export default function Profile({ lang }: { lang: Lang }) {
  return (
    <section id="top" className="pt-12">
      <div className="grid border-2 border-ink md:grid-cols-[1fr_11rem]">
        <div>
          <Row label={ui.furigana[lang]}>
            <span className="text-sm tracking-widest">{profile.nameKana}</span>
          </Row>
          <Row label={ui.name[lang]}>
            <div className="flex items-center gap-4">
              <h1 className="text-3xl font-bold sm:text-4xl">{profile.nameEn}</h1>
              {/* 印鑑 (name stamp) */}
              <span
                aria-hidden="true"
                className="stamp flex h-14 w-14 shrink-0 -rotate-6 items-center justify-center rounded-full border-2 border-shu text-xs font-bold text-shu [writing-mode:vertical-rl]"
              >
                シャヒド
              </span>
            </div>
          </Row>
          <Row label={ui.role[lang]}>{profile.role[lang]}</Row>
          <Row label={ui.location[lang]}>{profile.location[lang]}</Row>
          <Row label={ui.japanese[lang]}>{profile.japanese[lang]}</Row>
          <Row label={ui.english[lang]}>{profile.english[lang]}</Row>
        </div>

        {/* Photo box. On phones it moves above the form. */}
        <div className="order-first flex items-start justify-center border-b border-line p-4 md:order-none md:border-b-0 md:border-l">
          {profile.photo ? (
            <img
              src={profile.photo}
              alt={profile.nameEn}
              className="aspect-[3/4] w-32 object-cover"
            />
          ) : (
            <div className="flex aspect-[3/4] w-32 items-center justify-center border border-dashed border-line text-sm text-muted">
              {ui.photo[lang]}
            </div>
          )}
        </div>
      </div>

      <p className="mt-8 max-w-2xl text-lg">{profile.intro[lang]}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a href="#projects" className="rounded bg-ai px-5 py-2.5 font-bold text-paper hover:bg-ai-dark">
          {ui.seeProjects[lang]}
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="rounded border border-ink px-5 py-2.5 font-bold hover:bg-mist"
        >
          GitHub
        </a>
        <a href="#contact" className="rounded border border-ink px-5 py-2.5 font-bold hover:bg-mist">
          {ui.contactMe[lang]}
        </a>
      </div>
    </section>
  );
}
