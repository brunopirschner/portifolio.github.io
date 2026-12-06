import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { asset, site } from "@/lib/site";

export const metadata = {
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name, url: site.social.github }],
  keywords: ["Bruno Marques", "Desenvolvedor Full-Stack", "DevOps", "React", "Next.js", "Portfólio"],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: `${site.name} | ${site.role}`,
    description: site.description,
    siteName: site.name,
  },
  icons: {
    icon: [
      { url: asset("/Iconlight.svg"), media: "(prefers-color-scheme: dark)" },
      { url: asset("/Icondark.svg"), media: "(prefers-color-scheme: light)" },
    ],
  },
};

export const viewport = {
  themeColor: "#171717",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="bg-neutral-900 font-sans text-white antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-neutral-900"
        >
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
