export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-8">
      {/* Hero */}
      <section className="pt-24 pb-16">
        <h1 className="font-serif text-5xl text-primary mb-4">
          Michelle Fitzpatrick
        </h1>
        <p className="font-body font-light text-base text-secondary max-w-lg leading-relaxed">
          Product manager exploring what you can build with AI. These are the
          things I&apos;ve made.
        </p>
      </section>

      {/* About */}
      <section id="about" className="py-16">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-secondary block mb-4">
          About
        </span>
        <p className="font-body font-light text-base text-primary max-w-lg leading-relaxed">
          I&apos;m a product manager who builds things on the side to understand
          what&apos;s possible. Most of these projects were built with AI tools
          — they&apos;re explorations, not production software.
        </p>
      </section>

      {/* Bottom links */}
      <section className="py-16 border-t border-border">
        <div className="flex gap-6">
          <a
            href="https://shelliefitzpatrick.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary hover:text-primary transition-colors duration-200 no-underline"
          >
            Substack
          </a>
          <a
            href="https://linkedin.com/in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary hover:text-primary transition-colors duration-200 no-underline"
          >
            LinkedIn
          </a>
          <a
            href="mailto:"
            className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary hover:text-primary transition-colors duration-200 no-underline"
          >
            Email
          </a>
        </div>
      </section>
    </div>
  );
}
