import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/common/Section";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Projetos",
  description: "Todos os projetos desenvolvidos por Bruno Marques.",
};

export default function ProjetosPage() {
  return (
    <Section id="todos-projetos" title="Todos os Projetos">
      <div className="grid w-full max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>

      <Link
        href="/"
        className="mt-10 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-neutral-900 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
      >
        Voltar para o início
      </Link>
    </Section>
  );
}
