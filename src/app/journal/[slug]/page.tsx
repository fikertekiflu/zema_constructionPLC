import { notFound } from "next/navigation";
import Link from "next/link";
import { JOURNAL_POSTS } from "@/data/siteData";

export function generateStaticParams() {
  return JOURNAL_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="px-4 md:px-6 py-16 md:py-24 max-w-[1440px] mx-auto space-y-12">
      <div className="max-w-3xl space-y-4">
        <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73]">
          <Link
            href={`/journal-category/${post.categorySlug}`}
            className="hover:text-[#171715]"
          >
            {post.category}
          </Link>
          <span>•</span>
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
        <h1 className="text-[clamp(2rem,4.5vw,3.8rem)] font-medium leading-[1.06] tracking-[-0.02em]">
          {post.title}
        </h1>
      </div>

      <div className="aspect-[16/8.5] overflow-hidden bg-[#cfcdc9]">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-2xl mx-auto space-y-6 text-lg leading-relaxed text-[#2a2826]">
        {post.content.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
    </article>
  );
}

