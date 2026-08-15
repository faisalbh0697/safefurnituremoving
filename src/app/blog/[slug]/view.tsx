"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useLocale } from "@/components/LocaleProvider";

export function BlogPostView({ slug }: { slug: string }) {
  const { t } = useLocale();
  const post = t.posts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="mb-4 text-sm">
        <Link href="/blog" className="font-semibold text-brand hover:underline">
          {t.nav.find((n) => n.href === "/blog")?.label}
        </Link>
      </p>
      <h1 className="text-2xl font-extrabold leading-snug text-navy sm:text-3xl">{post.title}</h1>
      <div className="relative my-8 aspect-[4/3] overflow-hidden rounded-xl">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
        />
      </div>
      <div className="space-y-5 text-[16px] leading-8 text-zinc-700">
        {post.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
