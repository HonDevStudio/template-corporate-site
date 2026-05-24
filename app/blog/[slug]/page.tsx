import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, RefreshCw } from "lucide-react";
import { getBlog, getBlogs } from "@/lib/microcms";
import { COMPANY, FEATURES } from "@/lib/constants";

if (!FEATURES.blog) notFound();

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { contents } = await getBlogs(100);
  return contents.map((blog) => ({ slug: blog.id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  try {
    const blog = await getBlog(slug);
    return {
      title: `${blog.title} | ${COMPANY.name}`,
      description: blog.excerpt || blog.title,
    };
  } catch {
    return { title: `ブログ | ${COMPANY.name}` };
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;

  let blog;
  try {
    blog = await getBlog(slug);
  } catch {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-zinc-400 mb-8">
          <Link href="/" className="hover:text-zinc-950 transition-colors">
            トップ
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-zinc-950 transition-colors">
            ブログ
          </Link>
          <span>/</span>
          <span className="text-zinc-600 truncate max-w-[200px]">{blog.title}</span>
        </nav>

        {/* Article */}
        <article>
          {blog.thumbnail && (
            <div className="w-full aspect-video rounded-2xl overflow-hidden bg-zinc-100 mb-8">
              <img
                src={blog.thumbnail.url}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="flex items-center gap-4 text-xs text-zinc-400 mb-4">
            <span className="flex items-center gap-1">
              <CalendarDays size={12} />
              <time dateTime={blog.publishedAt}>{formatDate(blog.publishedAt)}</time>
            </span>
            {blog.updatedAt !== blog.publishedAt && (
              <span className="flex items-center gap-1">
                <RefreshCw size={12} />
                更新: <time dateTime={blog.updatedAt}>{formatDate(blog.updatedAt)}</time>
              </span>
            )}
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 leading-snug mb-8">
            {blog.title}
          </h1>

          <div
            className="prose prose-zinc max-w-none prose-headings:font-display prose-a:text-zinc-700 prose-a:underline"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </article>

        <div className="mt-12 pt-8 border-t border-zinc-100 flex justify-between items-center">
          <Link
            href="/blog"
            className="text-sm text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            ← ブログ一覧へ
          </Link>
          <Link
            href="/#contact"
            className="px-5 py-2.5 bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-medium rounded-lg transition-colors"
          >
            無料相談はこちら
          </Link>
        </div>
      </div>
    </main>
  );
}
