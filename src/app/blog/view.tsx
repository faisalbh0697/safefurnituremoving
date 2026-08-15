"use client";

import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { useLocale } from "@/components/LocaleProvider";

export function BlogListView() {
  const { t } = useLocale();

  return (
    <>
      <PageHero title={t.blogHeroTitle} image={t.blogHeroImage} />
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        {t.posts.length === 0 ? (
          <p className="text-center text-zinc-500">—</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            {t.posts.map((post) => (
              <article
                key={post.slug}
                className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5"
              >
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="relative h-52">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h2 className="text-base font-extrabold leading-7 text-navy">{post.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-zinc-600">{post.excerpt}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
