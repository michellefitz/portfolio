import { ArrowUpRight } from "lucide-react";

type Props = {
  title: string;
  date: string;
  coverImage: string | null;
  link: string;
};

export function WritingCard({ title, date, coverImage, link }: Props) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-surface border border-border hover:border-border-hover transition-colors duration-200 no-underline group"
    >
      {coverImage ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverImage}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="aspect-[16/10]" />
      )}
      <div className="p-4">
        <h3 className="font-body text-sm text-primary inline-flex items-center gap-1.5">
          {title}
          <ArrowUpRight
            size={12}
            strokeWidth={1.5}
            className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          />
        </h3>
        <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary mt-1">
          {date}
        </p>
      </div>
    </a>
  );
}
