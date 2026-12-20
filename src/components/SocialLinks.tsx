// Round buttons that link to my profiles. Used in the hero and the footer.
import { profile } from "../data";
import { LinkedInMark, Logo, MailIcon } from "./Icons";

const links = [
  { label: "GitHub", href: profile.github, icon: <Logo name="github" label="GitHub" className="h-5 w-5" /> },
  { label: "LinkedIn", href: profile.linkedin, icon: <LinkedInMark /> },
  { label: "WhatsApp", href: profile.whatsapp, icon: <Logo name="whatsapp" label="WhatsApp" className="h-5 w-5" /> },
  { label: "Email", href: `mailto:${profile.email}`, icon: <MailIcon /> },
];

export default function SocialLinks() {
  return (
    <ul className="flex gap-2">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target={link.label === "Email" ? undefined : "_blank"}
            rel="noreferrer"
            aria-label={link.label}
            title={link.label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink hover:border-ai hover:text-ai"
          >
            {link.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
