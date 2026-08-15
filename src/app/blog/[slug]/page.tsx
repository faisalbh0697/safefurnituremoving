import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ar } from "@/content/ar";
import { BlogPostView } from "./view";

interface BlogSlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ar.posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = ar.posts.find((item) => item.slug === slug);
  if (!post) {
    return { title: "مدونة" };
  }
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function BlogSlugPage({ params }: BlogSlugPageProps) {
  const { slug } = await params;
  const exists = ar.posts.some((item) => item.slug === slug);
  if (!exists) {
    notFound();
  }
  return <BlogPostView slug={slug} />;
}
