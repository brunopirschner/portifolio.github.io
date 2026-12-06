import { FileText, Github, Linkedin, Mail } from "lucide-react";
import { asset, site } from "@/lib/site";

const links = {
  github: { label: "GitHub", href: site.social.github, icon: Github, external: true },
  linkedin: { label: "LinkedIn", href: site.social.linkedin, icon: Linkedin, external: true },
  resume: { label: "Currículo (PDF)", href: asset(site.resume), icon: FileText, external: true },
  email: { label: "E-mail", href: `mailto:${site.email}`, icon: Mail, external: false },
};

/** Lista de ícones com links para redes sociais, currículo e e-mail. */
export default function SocialLinks({ items = ["github", "linkedin", "resume"], className = "" }) {
  return (
    <ul className={`flex flex-wrap justify-center gap-2 ${className}`}>
      {items.map((key) => {
        const { label, href, icon: Icon, external } = links[key];
        return (
          <li key={key}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="flex rounded-lg p-3 text-white transition duration-300 hover:-translate-y-1 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Icon size={24} aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
