import BlurFade from "@/components/magicui/blur-fade";
import { allPosts } from "content-collections";
import Link from "next/link";
import type { Metadata } from "next";
import { paginate, normalizePage } from "@/lib/pagination";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "文章",
  description: "关于学习、开发与生活的记录。",
  openGraph: {
    title: "文章",
    description: "关于学习、开发与生活的记录。",
  },
  twitter: {
    card: "summary_large_image",
    title: "文章",
    description: "关于学习、开发与生活的记录。",
  },
};

const PAGE_SIZE = 8;
const BLUR_FADE_DELAY = 0.04;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const sortedPosts = [...allPosts].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );
  const totalPages = Math.ceil(sortedPosts.length / PAGE_SIZE);
  const currentPage = normalizePage(pageParam, totalPages);
  const { items: paginatedPosts, pagination } = paginate(sortedPosts, {
    page: currentPage,
    pageSize: PAGE_SIZE,
  });

  return (
    <section id="blog">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h1 className="mb-2 text-2xl font-semibold tracking-tight text-foreground">
          文章 <span className="ml-1 rounded-md border border-border bg-card px-2 py-1 text-sm text-muted-foreground">{sortedPosts.length} 篇</span>
        </h1>
        <p className="mb-8 text-sm text-muted-foreground">关于学习、开发与生活的记录。</p>
      </BlurFade>

      {paginatedPosts.length > 0 ? (
        <>
          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <div className="flex flex-col gap-5">
              {paginatedPosts.map((post, id) => {
                const slug = post._meta.path.replace(/\.mdx$/, "");
                const indexNumber = (pagination.page - 1) * PAGE_SIZE + id + 1;
                return (
                  <BlurFade delay={BLUR_FADE_DELAY * 3 + id * 0.05} key={slug}>
                    <Link
                      className="group flex cursor-pointer items-start gap-x-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      href={`/blog/${slug}`}
                    >
                      <span className="mt-[5px] font-mono text-xs font-medium tabular-nums text-muted-foreground">
                        {String(indexNumber).padStart(2, "0")}.
                      </span>
                      <div className="flex flex-1 flex-col gap-y-1.5">
                        <p className="text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-primary">
                          {post.title}
                          <ChevronRight className="ml-1 inline-block size-4 text-muted-foreground opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" aria-hidden />
                        </p>
                        <time className="text-xs text-muted-foreground">{post.publishedAt}</time>
                        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">{post.summary}</p>
                        {post.tags && post.tags.length > 0 && (
                          <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="文章标签">
                            {post.tags.map((tag) => (
                              <li key={tag} className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">{tag}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </Link>
                  </BlurFade>
                );
              })}
            </div>
          </BlurFade>

          {pagination.totalPages > 1 && (
            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <div className="mt-8 flex flex-row items-center justify-between gap-3">
                <div className="text-sm text-muted-foreground">第 {pagination.page} / {pagination.totalPages} 页</div>
                <div className="flex gap-2">
                  {pagination.hasPreviousPage ? (
                    <Link href={`/blog?page=${pagination.page - 1}`} className="rounded-lg border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-accent/50">上一页</Link>
                  ) : (
                    <span className="cursor-not-allowed rounded-lg border border-border px-3 py-1.5 text-sm text-muted-foreground opacity-50">上一页</span>
                  )}
                  {pagination.hasNextPage ? (
                    <Link href={`/blog?page=${pagination.page + 1}`} className="rounded-lg border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-accent/50">下一页</Link>
                  ) : (
                    <span className="cursor-not-allowed rounded-lg border border-border px-3 py-1.5 text-sm text-muted-foreground opacity-50">下一页</span>
                  )}
                </div>
              </div>
            </BlurFade>
          )}
        </>
      ) : (
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="flex flex-col items-center justify-center rounded-xl border border-border px-4 py-12">
            <p className="text-center text-muted-foreground">还没有文章。</p>
          </div>
        </BlurFade>
      )}
    </section>
  );
}
