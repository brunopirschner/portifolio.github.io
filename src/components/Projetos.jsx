import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/common/Section";
import { featuredProjects, projects } from "@/data/projects";

export default function Projetos() {
  return (
    <Section id="projetos" title="Meus Projetos" subtitle="Confira alguns dos projetos e soluções que desenvolvi.">
      <div className="grid w-full max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>

      {projects.length > featuredProjects.length && (
        <Link
          href="/projetos"
          className="mt-10 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-neutral-900 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
        >
          Ver todos os projetos
        </Link>
      )}
    </Section>
  );
}
