import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getBlogs } from "@/lib/microcms";
import type { Blog } from "@/types/blog";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function BlogCard({ blog }: { blog: Blog }) {
  return (
    <Link
      href={`/blog/${blog.id}`}
      className="group flex flex-col bg-white rounded-2xl border border-zinc-100 hover:border-zinc-300 hover:shadow-md transition-all duration-200 overflow-hidden"
    >
      <div className="w-full h-16 bg-zinc-100 overflow-hidden">
        {blog.thumbnail ? (
          <img
            src={blog.thumbnail.url}
            alt={blog.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-zinc-950">
            <time dateTime={blog.publishedAt} className="text-zinc-400 text-sm font-medium">
              {formatDate(blog.publishedAt)}
            </time>
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display font-bold text-zinc-950 text-base leading-snug mb-2 group-hover:text-zinc-600 transition-colors line-clamp-2 flex-1">
          {blog.title}
        </h3>
        <span className="mt-2 text-xs font-medium text-zinc-400 group-hover:text-zinc-950 flex items-center gap-1 transition-colors">
          続きを読む <ArrowRight size={12} />
        </span>
      </div>
    </Link>
  );
}

export async function BlogPreviewSection() {
  const { contents: blogs } = await getBlogs(3);

  if (blogs.length === 0) return null;

  return (
    <section id="blog" className="section-padding bg-zinc-50">
      <div className="container-wide">
        <div className="text-center mb-14">
          <div className="section-divider mx-auto" />
          <h2 className="section-title">ブログ</h2>
          <p className="section-subtitle">Blog</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-950 text-zinc-950 hover:bg-zinc-950 hover:text-white text-sm font-medium rounded-lg transition-colors"
          >
            すべての記事を見る
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
