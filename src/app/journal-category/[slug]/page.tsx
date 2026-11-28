import ActionButton from "@/components/ActionButton";
import { JOURNAL_POSTS } from "@/data/siteData";

export function generateStaticParams() {
  return [
    { slug: "project-stories" },
    { slug: "design-insights" },
  ];
}

export default async function JournalCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = JOURNAL_POSTS.filter((p) => p.categorySlug === slug);
  const title =
    slug === "project-stories" ? "Project Stories" : "Design Insights";

  return (
    <div className="px-4 md:px-6 py-16 md:py-24 max-w-[1440px] mx-auto space-y-14">
      <div className="space-y-4 border-b border-black/15 pb-10">
        <span className="mono-badge">
          <span className="w-1.5 h-1.5 rounded-full bg-[#171715]" />
          Journal Category
        </span>
        <h1 className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium uppercase leading-[1.0] tracking-[-0.025em]">
          {title}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="border border-black/15 bg-[#e6e5e2] flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/10] overflow-hidden bg-[#cfcdc9]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 md:p-8 space-y-3">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73]">
                  {post.date}
                </span>
                <h2 className="text-2xl md:text-3xl font-medium">
                  {post.title}
                </h2>
                <p className="text-sm text-[#4a4945]">{post.excerpt}</p>
              </div>
            </div>
            <div className="px-6 md:px-8 pb-6 md:pb-8">
              <ActionButton href={`/journal/${post.slug}`} label="Read" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

