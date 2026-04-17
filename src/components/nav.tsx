"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/writing", label: "Writing" },
  { href: "/#about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center justify-between px-6 sm:px-8 py-6 max-w-5xl mx-auto">
      <Link href="/" className="font-serif text-xl text-primary no-underline">
        Michelle Fitzpatrick
      </Link>
      <div className="flex gap-4 sm:gap-6">
        {links.map(({ href, label }) => {
          const isActive =
            href === "/#about"
              ? false
              : pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={`font-mono text-[10px] uppercase tracking-[0.06em] no-underline transition-colors duration-200 ${
                isActive
                  ? "text-primary border-b border-primary pb-0.5"
                  : "text-secondary hover:text-primary"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
