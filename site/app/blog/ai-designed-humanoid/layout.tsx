import type { Metadata } from "next";
import { headers } from "next/headers";
import { withBasePath } from "../../paths";
import { posts } from "../posts";

const post = posts.find((item) => item.slug === "ai-designed-humanoid")!;

// 分享链接时显示的标题、简介和图片。
export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const image = `${protocol}://${host}${withBasePath(post.cover)}`;
  const title = `${post.title.en} · Vincent Wang`;
  const description = post.summary.en;

  return {
    title,
    description,
    openGraph: { title, description, type: "article", images: [{ url: image, width: 1280, height: 720, alt: post.coverAlt.en }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default function PostLayout({ children }: { children: React.ReactNode }) {
  return children;
}
