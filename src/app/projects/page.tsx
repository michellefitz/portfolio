import { getAllProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="max-w-5xl mx-auto px-8 py-16">
      <h1 className="font-serif text-4xl text-primary mb-2">Projects</h1>
      <p className="font-body font-light text-base text-secondary mb-12">
        Things I&apos;ve built, mostly with AI.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            slug={project.slug}
            title={project.title}
            subtitle={project.subtitle}
            thumbnail={project.thumbnail}
            status={project.status}
          />
        ))}
      </div>
    </div>
  );
}
