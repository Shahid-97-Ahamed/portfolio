import type { Lang } from "../data";
import { profile, ui } from "../data";
import Section from "./Section";

export default function Contact({ lang }: { lang: Lang }) {
  const items = [
    { label: "Email", text: profile.email, href: `mailto:${profile.email}` },
    { label: "GitHub", text: "Shahid-97-Ahamed", href: profile.github },
    { label: "LinkedIn", text: "shahid-ahamed", href: profile.linkedin },
  ];

  return (
    <Section id="contact" title={ui.nav.contact[lang]}>
      <p>{ui.contactText[lang]}</p>
      <dl className="mt-6 border-t border-line">
        {items.map((item) => (
          <div key={item.label} className="grid grid-cols-[6.5rem_1fr] border-b border-line py-3">
            <dt className="text-muted">{item.label}</dt>
            <dd>
              <a
                href={item.href}
                target={item.label === "Email" ? undefined : "_blank"}
                rel="noreferrer"
                className="break-all text-ai underline underline-offset-4 hover:text-ai-dark"
              >
                {item.text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
