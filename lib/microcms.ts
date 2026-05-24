import { createClient } from "microcms-js-sdk";
import type { Blog, BlogListResponse } from "@/types/blog";

const IS_CONFIGURED =
  !!process.env.MICROCMS_SERVICE_DOMAIN && !!process.env.MICROCMS_API_KEY;

const client = IS_CONFIGURED
  ? createClient({
      serviceDomain: process.env.MICROCMS_SERVICE_DOMAIN!,
      apiKey: process.env.MICROCMS_API_KEY!,
    })
  : null;

const SAMPLE_BLOGS: Blog[] = [
  {
    id: "sample-1",
    createdAt: "2025-01-01T00:00:00.000Z",
    updatedAt: "2025-01-01T00:00:00.000Z",
    publishedAt: "2025-01-01T00:00:00.000Z",
    revisedAt: "2025-01-01T00:00:00.000Z",
    title: "不動産売却を成功させる5つのポイント",
    content: "<p>不動産の売却を検討中の方に向けて、成功するためのポイントをご紹介します。</p>",
    excerpt: "不動産の売却を検討中の方に向けて、成功するためのポイントをご紹介します。",
  },
  {
    id: "sample-2",
    createdAt: "2025-01-15T00:00:00.000Z",
    updatedAt: "2025-01-15T00:00:00.000Z",
    publishedAt: "2025-01-15T00:00:00.000Z",
    revisedAt: "2025-01-15T00:00:00.000Z",
    title: "東海エリアの不動産市場動向レポート",
    content: "<p>愛知・岐阜・三重の不動産市場について最新動向をお伝えします。</p>",
    excerpt: "愛知・岐阜・三重の不動産市場について最新動向をお伝えします。",
  },
  {
    id: "sample-3",
    createdAt: "2025-02-01T00:00:00.000Z",
    updatedAt: "2025-02-01T00:00:00.000Z",
    publishedAt: "2025-02-01T00:00:00.000Z",
    revisedAt: "2025-02-01T00:00:00.000Z",
    title: "賃貸管理を依頼するメリットとは？",
    content: "<p>オーナー様が賃貸管理を専門会社に委託することで得られるメリットをご説明します。</p>",
    excerpt: "オーナー様が賃貸管理を専門会社に委託することで得られるメリットをご説明します。",
  },
];

export async function getBlogs(limit = 10, offset = 0): Promise<BlogListResponse> {
  if (!client) {
    return {
      contents: SAMPLE_BLOGS.slice(offset, offset + limit),
      totalCount: SAMPLE_BLOGS.length,
      offset,
      limit,
    };
  }
  return client.get<BlogListResponse>({ endpoint: "blog", queries: { limit, offset } });
}

export async function getBlog(contentId: string): Promise<Blog> {
  if (!client) {
    const found = SAMPLE_BLOGS.find((b) => b.id === contentId);
    if (!found) throw new Error(`Blog not found: ${contentId}`);
    return found;
  }
  return client.get<Blog>({ endpoint: "blog", contentId });
}
