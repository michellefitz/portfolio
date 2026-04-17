import Image from "next/image";
import Link from "next/link";

type Props = {
  slug: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  status: "shipped" | "in progress" | "exploration";
};

export function ProjectCard({ slug, title, subtitle, thumbnail, status }: Props) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="block bg-surface border border-border hover:border-border-hover transition-colors duration-200 no-underline group"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-body text-sm text-primary">{title}</h3>
        <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary mt-1">
          {subtitle}
        </p>
        {status && (
          <span className="inline-block mt-2 font-mono text-[10px] uppercase tracking-[0.06em] text-secondary border border-border px-2 py-0.5">
            {status}
          </span>
        )}
      </div>
    </Link>
  );
}
