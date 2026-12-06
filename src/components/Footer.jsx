import SocialLinks from "@/components/common/SocialLinks";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-neutral-400">
      <SocialLinks items={["github", "linkedin", "email"]} className="mb-4" />
      <p>
        © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
      </p>
    </footer>
  );
}
