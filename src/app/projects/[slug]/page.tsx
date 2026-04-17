import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProject, getAllProjectSlugs } from "@/lib/projects";

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Michelle Fitzpatrick`,
    description: project.subtitle,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <div className="max-w-[680px] mx-auto px-8 py-16">
      <Link
        href="/projects"
        className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary hover:text-primary transition-colors duration-200 no-underline mb-8 inline-block"
      >
        &larr; Back to projects
      </Link>

      {/* Header */}
      <h1 className="font-serif text-4xl text-primary mb-2">{project.title}</h1>
      <p className="font-body font-light text-base text-secondary mb-4">
        {project.subtitle}
      </p>
      <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.06em] text-secondary mb-6">
        <span>{project.date}</span>
        <span className="border border-border px-2 py-0.5">{project.status}</span>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-primary hover:opacity-70 transition-opacity duration-200 no-underline"
          >
            View Project
            <ArrowUpRight size={12} strokeWidth={1.5} />
          </a>
        )}
      </div>
      <hr className="border-border mb-8" />

      {/* Body */}
      <div
        className="prose-portfolio"
        dangerouslySetInnerHTML={{ __html: project.content }}
      />
    </div>
  );
}
