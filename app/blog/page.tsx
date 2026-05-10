import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { blogPosts } from "@/lib/data";

export const metadata = { title: "ブログ一覧" };

export default function BlogPage() {
  return (
    <main>
      <PageHero label="Blog" title="ブログ一覧" image="/24462706_s.jpg" />
      <section className="bg-base py-20">
        <div className="max-w-content mx-auto grid gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <div className="relative mb-4 aspect-video overflow-hidden">
                <Image src={post.image} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="font-display text-[10px] text-muted">{post.date}</p>
              <h2 className="mt-2 line-clamp-2 text-sm leading-snug text-ink transition-colors group-hover:text-accent">
                {post.title}
              </h2>
              <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
