import Link from "next/link";
import { navigation, site } from "@/lib/site";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-neutral-900/80 backdrop-blur-md">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-7xl items-center justify-center px-6 py-4 md:justify-between"
      >
        <Link
          href="/"
          className="hidden text-xl font-semibold tracking-tight text-white transition-opacity hover:opacity-70 md:block"
        >
          {site.name}
        </Link>

        <ul className="flex items-center gap-5 text-sm font-medium text-neutral-200 sm:gap-6">
          {navigation.map(({ id, label }) => (
            <li key={id}>
              <Link href={`/#${id}`} className="transition-opacity hover:opacity-70">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
