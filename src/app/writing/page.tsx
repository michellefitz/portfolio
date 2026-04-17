import { getSubstackPosts } from "@/lib/substack";
import { WritingCard } from "@/components/writing-card";

export const revalidate = 3600;

export default async function WritingPage() {
  const posts = await getSubstackPosts();

  return (
    <div className="max-w-5xl mx-auto px-8 py-16">
      <h1 className="font-serif text-4xl text-primary mb-2">Writing</h1>
      <div className="flex items-baseline gap-4 mb-12">
        <p className="font-body font-light text-base text-secondary">
          Notes on building things with AI.
        </p>
        <a
          href="https://shelliefitzpatrick.substack.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary hover:text-primary transition-colors duration-200 no-underline whitespace-nowrap"
        >
          Subscribe on Substack
        </a>
      </div>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post) => (
            <WritingCard
              key={post.link}
              title={post.title}
              date={post.date}
              coverImage={post.coverImage}
              link={post.link}
            />
          ))}
        </div>
      ) : (
        <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary">
          No posts yet.
        </p>
      )}
    </div>
  );
}
