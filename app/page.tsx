"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Clock, Droplets, Shield, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FadeIn, FadeUp } from "@/components/FadeIn";
import { SectionTitle } from "@/components/SectionTitle";
import { blogPosts, companyInfo, homeIntro, recruitMessage, services } from "@/lib/data";

function Hero() {
  return (
    <section className="relative flex h-screen min-h-[620px] items-end overflow-hidden bg-soot text-white">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image src="/34318907_m.jpg" alt="" fill priority className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-soot/55 via-soot/30 to-soot/75" />
      <div className="max-w-content relative mx-auto w-full px-6 pb-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.8 }}
          className="mb-4 font-display text-xs uppercase tracking-[0.3em] text-accent"
        >
          Waterproofing Specialist
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 font-serif text-4xl font-bold leading-tight text-white md:text-6xl"
        >
          大規模修繕、<br />
          改修工事ならお任せください
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.8 }}
          className="mb-10 max-w-xl text-sm leading-loose text-white/80 md:text-base"
        >
          防水工事・新築工事・改修工事まで。水の通り道を読み、建物の資産価値を維持するために施工を重ねます。
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05, duration: 0.6 }}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 bg-accent px-7 py-3 text-sm font-medium text-white transition-all hover:bg-white hover:text-water"
          >
            お問い合わせ
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 border border-white/50 px-7 py-3 text-sm text-white transition-all hover:bg-white/10"
          >
            業務案内を見る
          </Link>
        </motion.div>
      </div>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1"
      >
        <span className="font-display text-[10px] uppercase tracking-[0.25em] text-white/50">
          Scroll
        </span>
        <ChevronDown size={14} className="text-white/50" />
      </motion.div>
    </section>
  );
}

function NewsSection() {
  return (
    <section className="border-b border-line bg-white py-12">
      <div className="max-w-content mx-auto px-6">
        <div className="mb-6 flex items-center justify-between">
          <p className="font-display text-xs uppercase tracking-widest text-muted">News</p>
          <Link href="/blog" className="font-display text-xs uppercase tracking-widest text-accent hover:underline">
            View More
          </Link>
        </div>
        <div className="divide-y divide-line">
          {blogPosts.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex items-center gap-6 py-4 transition-colors hover:text-accent"
            >
              <time className="shrink-0 font-display text-xs text-muted">{post.date}</time>
              <span className="shrink-0 border border-copper/40 px-2 py-0.5 text-[11px] text-copper">
                お知らせ
              </span>
              <span className="truncate text-sm transition-transform group-hover:translate-x-1">
                {post.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="bg-base py-24">
      <div className="max-w-content mx-auto px-6">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <FadeUp>
            <SectionTitle label="About Us" title={"建物の資産価値を、\n静かに守る仕事。"} />
            <div className="prose-ish">
              {homeIntro.slice(0, 5).map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <Link href="/information" className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-water transition-colors hover:text-accent">
              会社概要を見る
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeUp>
          <FadeIn delay={0.2}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src="/22875445_s.jpg" alt="" fill className="object-cover" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function StrengthsSection() {
  const strengths = [
    { icon: Shield, title: "信用第一", body: "創業以来、信用第一を念頭に、誠実で丁寧な仕事を心がけてきました。" },
    { icon: Droplets, title: "防水工事に特化", body: "建物の規模を問わず、新築工事・改修工事ともに対応しています。" },
    { icon: Clock, title: "定期的な保守管理", body: "防水性能を維持していくためには、おおよそ10年程度を目安にした定期的な保守管理が必要です。" },
    { icon: Users, title: "新しい仲間を募集", body: recruitMessage[3] },
  ];

  return (
    <section className="bg-linen py-24">
      <div className="max-w-content mx-auto px-6">
        <FadeUp>
          <SectionTitle label="Our Strengths" title="株式会社ツーエスケーの仕事" />
        </FadeUp>
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((item, index) => (
            <FadeUp key={item.title} delay={index * 0.08}>
              <div className="group h-full bg-white p-8 transition-transform hover:-translate-y-1">
                <div className="mb-5 flex size-10 items-center justify-center border border-accent/30 transition-colors group-hover:border-accent">
                  <item.icon size={18} className="text-accent" />
                </div>
                <h3 className="mb-3 font-serif text-base font-bold text-ink">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceSection() {
  return (
    <section className="bg-soot py-24">
      <div className="max-w-content mx-auto px-6">
        <FadeUp>
          <SectionTitle label="Services" title="業務案内" light />
        </FadeUp>
        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <FadeUp>
            <Link href="/work" className="group relative block aspect-video overflow-hidden">
              <Image src={services[0].image} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-soot/55 transition-colors group-hover:bg-soot/40" />
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <p className="mb-2 font-display text-xs uppercase tracking-widest text-accent">Waterproofing</p>
                <h3 className="mb-2 font-serif text-2xl font-bold text-white">{services[0].title}</h3>
                <p className="max-w-xl text-sm leading-relaxed text-white/70">{services[0].body[0]}</p>
              </div>
            </Link>
          </FadeUp>
          <div className="grid grid-rows-2 gap-6">
            {services.slice(1).map((service, index) => (
              <FadeUp key={service.title} delay={(index + 1) * 0.1}>
                <Link href="/work" className="group relative block min-h-[170px] overflow-hidden">
                  <Image src={service.image} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-soot/55 transition-colors group-hover:bg-soot/40" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <p className="mb-1 font-display text-[10px] uppercase tracking-widest text-accent">Maintenance</p>
                    <h3 className="font-serif text-xl font-bold text-white">{service.title}</h3>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BlogSection() {
  return (
    <section className="bg-base py-24">
      <div className="max-w-content mx-auto px-6">
        <div className="mb-12 flex items-end justify-between">
          <FadeUp>
            <SectionTitle label="Blog" title="ブログ" />
          </FadeUp>
          <Link href="/blog" className="hidden font-display text-xs uppercase tracking-widest text-accent hover:underline md:flex">
            View All
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {blogPosts.slice(0, 4).map((post, index) => (
            <FadeUp key={post.slug} delay={index * 0.08}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <div className="relative mb-3 aspect-video overflow-hidden">
                  <Image src={post.image} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <time className="font-display text-[10px] text-muted">{post.date}</time>
                <h3 className="mt-1 line-clamp-2 text-sm leading-snug text-ink transition-colors group-hover:text-accent">
                  {post.title}
                </h3>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompanySection() {
  return (
    <section className="bg-linen py-24">
      <div className="max-w-content mx-auto grid items-start gap-16 px-6 md:grid-cols-2">
        <FadeUp>
          <SectionTitle label="Company" title="会社情報" />
          <div>
            {companyInfo.slice(0, 5).map(([label, value]) => (
              <div key={label} className="flex gap-6 border-b border-line py-3 text-sm">
                <dt className="w-24 shrink-0 font-display text-xs text-muted">{label}</dt>
                <dd className="text-ink">{value}</dd>
              </div>
            ))}
          </div>
          <Link href="/information" className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-water transition-colors hover:text-accent">
            会社概要を見る
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </FadeUp>
        <FadeIn delay={0.2}>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src="/34081256_s.jpg" alt="" fill className="object-cover" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <NewsSection />
      <AboutSection />
      <StrengthsSection />
      <ServiceSection />
      <BlogSection />
      <CompanySection />
    </main>
  );
}
