import Link from "next/link";

export const metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-neutral-400">404</p>
      <h1 className="text-3xl font-bold md:text-4xl">Página não encontrada</h1>
      <p className="text-neutral-300">O conteúdo que você procura não existe ou foi movido.</p>
      <Link href="/" className="rounded-lg bg-white px-6 py-3 font-semibold text-neutral-900 transition hover:opacity-80">
        Voltar para o início
      </Link>
    </section>
  );
}
