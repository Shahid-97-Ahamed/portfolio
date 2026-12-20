// Contact: email, phone and WhatsApp cards, plus a small form
// that opens the visitor's email app with the message filled in.
import { profile, ui } from "../data";
import { useLang } from "../lang-context";
import { Logo, MailIcon, PhoneIcon } from "./Icons";
import Section from "./Section";

export default function Contact() {
  const { lang } = useLang();

  const cards = [
    { label: ui.email[lang], text: profile.email, href: `mailto:${profile.email}`, icon: <MailIcon className="h-6 w-6" /> },
    { label: ui.phone[lang], text: profile.phone, href: profile.phoneLink, icon: <PhoneIcon className="h-6 w-6" /> },
    { label: "WhatsApp", text: profile.phone, href: profile.whatsapp, icon: <Logo name="whatsapp" label="WhatsApp" /> },
  ];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name"));
    const message = String(form.get("message"));
    const subject = encodeURIComponent(`Portfolio: message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <Section id="contact" title={ui.nav.contact[lang]}>
      <p className="mb-6 text-muted">{ui.contactText[lang]}</p>

      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <a
            key={card.label}
            href={card.href}
            target={card.label === "WhatsApp" ? "_blank" : undefined}
            rel="noreferrer"
            className="flex items-center gap-3 rounded-lg border border-line p-4 hover:border-ai"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist text-ai">
              {card.icon}
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted">{card.label}</span>
              <span className="block text-sm font-bold break-all">{card.text}</span>
            </span>
          </a>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-lg border border-line p-5">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-bold">
            {ui.formName[lang]}
          </label>
          <input id="name" name="name" required className="input" />
        </div>
        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-bold">
            {ui.formMessage[lang]}
          </label>
          <textarea id="message" name="message" required rows={4} className="input" />
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className="btn">
            {ui.formSend[lang]}
          </button>
          <span className="text-sm text-muted">{ui.formNote[lang]}</span>
        </div>
      </form>
    </Section>
  );
}
