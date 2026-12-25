import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { PageHeader } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { BlogCover } from "@/components/blog-cover";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on AI agents, explainable AI, and the engineering ideas behind Maryam Zaheer's projects and research.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        kicker="Blog"
        title="Engineering and research notes"
        description="What I build, what I measure and what I am still figuring out."
      />

      <section className="shell pb-28">
        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.06} className={i === 0 ? "md:col-span-3" : undefined}>
              <Link
                href={`/blog/${post.slug}`}
                className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-fg/[0.02] shadow-panel"
              >
                <BlogCover cover={post.cover} className={i === 0 ? "aspect-[16/7] w-full" : "aspect-[16/9] w-full"} />
                <div className="flex flex-col justify-center p-6">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>
                  <h2 className="mt-4 text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-signal-soft">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-dim">{post.excerpt}</p>
                  <div className="mt-5 flex items-center justify-between text-xs text-ink-faint">
                    <span>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3 w-3" /> {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
