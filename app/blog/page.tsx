import { notFound } from "next/navigation";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { getBlogs } from "@/lib/microcms";
import { COMPANY, FEATURES } from "@/lib/constants";

if (!FEATURES.blog) notFound();

export const revalidate = 3600;

export const metadata = {
  title: `ブログ | ${COMPANY.name}`,
  description: "不動産に関する最新情報やお役立ち情報をお届けします。",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogListPage() {
  const { contents: blogs } = await getBlogs(20);

  return (
    <main className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="w-12 h-0.5 bg-zinc-950 mb-6" />
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 mb-2">
            ブログ
          </h1>
          <p className="text-zinc-500 text-sm">Blog</p>
        </div>

        {blogs.length === 0 ? (
          <p className="text-zinc-500 text-center py-20">記事はまだありません。</p>
        ) : (
          <div className="grid gap-8">
            {blogs.map((blog) => (
              <article key={blog.id}>
                <Link
                  href={`/blog/${blog.id}`}
                  className="group flex flex-col sm:flex-row gap-6 p-6 rounded-2xl border border-zinc-100 hover:border-zinc-300 hover:shadow-md transition-all duration-200"
                >
                  {blog.thumbnail && (
                    <div className="sm:flex-shrink-0 w-full sm:w-48 h-36 rounded-xl overflow-hidden bg-zinc-100">
                      <img
                        src={blog.thumbnail.url}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="flex flex-col justify-center gap-2">
                    <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <CalendarDays size={12} />
                      <time dateTime={blog.publishedAt}>
                        {formatDate(blog.publishedAt)}
                      </time>
                    </div>
                    <h2 className="font-display font-bold text-zinc-950 text-lg leading-snug group-hover:text-zinc-600 transition-colors">
                      {blog.title}
                    </h2>
                    {blog.excerpt && (
                      <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2">
                        {blog.excerpt}
                      </p>
                    )}
                    <span className="mt-1 text-sm font-medium text-zinc-400 group-hover:text-zinc-950 flex items-center gap-1 transition-colors">
                      続きを読む →
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            href="/"
            className="text-sm text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            ← トップページへ戻る
          </Link>
        </div>
      </div>
    </main>
  );
}
