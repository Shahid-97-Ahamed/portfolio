// The top of the page, designed like a Japanese 履歴書 (resume form):
// designation, photo, resume buttons and social links.
import { profile, ui } from "../data";
import { useLang } from "../lang-context";
import SocialLinks from "./SocialLinks";

// One row of the form: label on the left, value on the right
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] border-b border-line last:border-b-0 sm:grid-cols-[7rem_1fr]">
      <div className="border-r border-line bg-mist px-3 py-3 text-sm text-muted">{label}</div>
      <div className="px-4 py-3">{children}</div>
    </div>
  );
}

export default function Hero() {
  const { lang } = useLang();

  return (
    <section id="top" className="pt-10">
      <div className="grid border-2 border-ink md:grid-cols-[1fr_12rem]">
        <div>
          <Row label={ui.reading[lang]}>
            <span className="text-sm tracking-widest">{profile.nameKana}</span>
          </Row>
          <Row label={ui.name[lang]}>
            <div className="flex items-center gap-4">
              <h1 className="text-3xl font-bold sm:text-4xl">{profile.nameEn}</h1>
              {/* 印鑑 (name stamp), pressed onto the page once when it loads */}
              <span
                aria-hidden="true"
                className="stamp flex h-14 w-14 shrink-0 -rotate-6 items-center justify-center rounded-full border-2 border-shu text-xs font-bold text-shu [writing-mode:vertical-rl]"
              >
                シャヒド
              </span>
            </div>
          </Row>
          <Row label={ui.role[lang]}>
            <span className="text-lg font-bold text-ai">{profile.role[lang]}</span>
          </Row>
          <Row label={ui.location[lang]}>{profile.location[lang]}</Row>
          <Row label={ui.japanese[lang]}>{profile.japanese[lang]}</Row>
          <Row label={ui.english[lang]}>{profile.english[lang]}</Row>
        </div>

        {/* Photo box. On phones it moves above the form. */}
        <div className="order-first flex items-start justify-center border-b border-line p-4 md:order-none md:border-b-0 md:border-l">
          <img src={profile.photo} alt={profile.nameEn} className="aspect-[3/4] w-36 object-cover" />
        </div>
      </div>

      <p className="mt-8 max-w-2xl text-lg">{profile.intro[lang]}</p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a href={profile.resume} target="_blank" rel="noreferrer" className="btn">
          {ui.viewResume[lang]}
        </a>
        <a href={profile.resume} download className="btn-outline">
          ↓ {ui.downloadResume[lang]}
        </a>
        <SocialLinks />
      </div>
    </section>
  );
}
