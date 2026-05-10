import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { blogPosts } from "@/lib/data";

type BlogDetailProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  return { title: post?.title ?? "ブログ" };
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main>
      <PageHero label="Blog" title={post.title} image={post.image} />
      <article className="bg-base py-20">
        <div className="mx-auto max-w-4xl bg-white p-8 md:p-12">
          <p className="font-display text-sm font-bold text-accent">{post.date}</p>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden">
            <Image src={post.image} alt="" fill className="object-cover" />
          </div>
          <div className="prose-ish mt-8">
            {post.body.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
