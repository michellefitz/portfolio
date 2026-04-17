import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const projectsDir = path.join(process.cwd(), "content/projects");

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  tags: string[];
  url?: string;
  date: string;
  status: "shipped" | "in progress" | "exploration";
  content: string;
};

export function getAllProjects(): Omit<Project, "content">[] {
  if (!fs.existsSync(projectsDir)) return [];
  const files = fs.readdirSync(projectsDir).filter((f) => f.endsWith(".md"));

  const projects = files.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(projectsDir, filename), "utf-8");
    const { data } = matter(raw);

    return {
      slug,
      title: data.title,
      subtitle: data.subtitle,
      thumbnail: data.thumbnail,
      tags: data.tags ?? [],
      url: data.url,
      date: data.date,
      status: data.status,
    };
  });

  return projects.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getProject(slug: string): Promise<Project | null> {
  const filePath = path.join(projectsDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content: rawContent } = matter(raw);

  const result = await remark().use(html, { sanitize: false }).process(rawContent);

  return {
    slug,
    title: data.title,
    subtitle: data.subtitle,
    thumbnail: data.thumbnail,
    tags: data.tags ?? [],
    url: data.url,
    date: data.date,
    status: data.status,
    content: result.toString(),
  };
}

export function getAllProjectSlugs(): string[] {
  if (!fs.existsSync(projectsDir)) return [];
  return fs
    .readdirSync(projectsDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}
