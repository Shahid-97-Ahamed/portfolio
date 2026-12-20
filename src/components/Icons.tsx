// Logos from the Simple Icons package, drawn as small SVGs.
import {
  siDaisyui,
  siDocker,
  siDrizzle,
  siExpress,
  siGit,
  siGithub,
  siGmail,
  siHtml5,
  siCss,
  siJavascript,
  siJsonwebtokens,
  siLinux,
  siMysql,
  siNeon,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siReact,
  siReactrouter,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siWhatsapp,
  siZod,
} from "simple-icons";

const icons: Record<string, { path: string; title: string }> = {
  react: siReact,
  typescript: siTypescript,
  javascript: siJavascript,
  nextdotjs: siNextdotjs,
  reactrouter: siReactrouter,
  html5: siHtml5,
  css: siCss,
  tailwindcss: siTailwindcss,
  daisyui: siDaisyui,
  nodedotjs: siNodedotjs,
  express: siExpress,
  jsonwebtokens: siJsonwebtokens,
  zod: siZod,
  nestjs: siNestjs,
  postgresql: siPostgresql,
  mysql: siMysql,
  neon: siNeon,
  drizzle: siDrizzle,
  git: siGit,
  github: siGithub,
  vite: siVite,
  postman: siPostman,
  vercel: siVercel,
  linux: siLinux,
  docker: siDocker,
  whatsapp: siWhatsapp,
  gmail: siGmail,
};

// Draw a logo by name. If there is no logo, show the first letters instead.
export function Logo({ name, label, className = "h-6 w-6" }: { name?: string; label: string; className?: string }) {
  const icon = name ? icons[name] : undefined;
  if (!icon) {
    return (
      <span className={`flex items-center justify-center text-[10px] font-bold ${className}`} aria-hidden="true">
        {label.slice(0, 3).toUpperCase()}
      </span>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

// Simple "in" mark for LinkedIn (the logo is not in Simple Icons)
export function LinkedInMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="4" fill="currentColor" />
      <text x="12" y="17" textAnchor="middle" fontSize="12" fontWeight="700" fill="white" fontFamily="Arial, sans-serif">
        in
      </text>
    </svg>
  );
}

// Envelope and phone icons
export function MailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}
