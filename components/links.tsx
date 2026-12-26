import { FileText, Mail } from "lucide-react";
import { siGithub, siLinkedin, siX } from "simple-icons";
import { site } from "@/lib/content";

function BrandIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
      <path d={path} />
    </svg>
  );
}

const links = [
  {
    label: "GitHub",
    href: "https://github.com/harshdama2008",
    icon: <BrandIcon path={siGithub.path} />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/harsh-dama/",
    icon: <BrandIcon path={siLinkedin.path} />,
  },
  { label: "X", href: "https://x.com/hdama2008", icon: <BrandIcon path={siX.path} /> },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    icon: <Mail aria-hidden="true" className="size-5" />,
  },
  {
    label: "Resume",
    href: "/resume.pdf",
    icon: <FileText aria-hidden="true" className="size-5" />,
  },
];

export function IconLinks({ label, className = "" }: { label: string; className?: string }) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="grid max-w-md grid-cols-5 gap-1.5 sm:gap-2">
        {links.map(({ label, href, icon }) => {
          const newTab = !href.startsWith("mailto:");
          return (
            <li key={label}>
              <a
                href={href}
                aria-label={newTab ? `${label} (opens in a new tab)` : label}
                {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
                className="icon-link"
              >
                {icon}
                <span className="text-[0.7rem] font-bold sm:text-xs">{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
