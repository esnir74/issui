import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { services } from "@/lib/data";

export const metadata = { title: "業務案内" };

export default function WorkPage() {
  return (
    <main>
      <PageHero label="Service" title="業務案内" image="/22875445_s.jpg" />
      <section className="bg-base py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <SectionTitle label="Waterproofing" title="防水工事を通じて建物の劣化や漏水による事故を未然に防ぎます。" align="center" />
          <div className="prose-ish mt-8">
            <p>建物は、日光・雨・雪・風・紫外線などの影響を受けて徐々に劣化していきます。</p>
            <p>防水性能を維持していくためには、おおよそ10年程度を目安にした定期的な保守管理が必要です。</p>
            <p>株式会社ツーエスケーは、防水工事を通じて建物の劣化や漏水による事故を未然に防ぎます。そして、お客様の建物の資産価値の維持・建物の寿命を延ばすために、日々創意工夫を重ねながら”水”と向き合い、”水”と戦っています。</p>
          </div>
        </div>
        <div className="max-w-content mx-auto mt-16 grid gap-8 px-6">
          {services.map((service, index) => (
            <article key={service.title} className="grid overflow-hidden bg-white lg:grid-cols-2">
              <div className={`relative min-h-[300px] ${index % 2 ? "lg:order-2" : ""}`}>
                <Image src={service.image} alt="" fill className="object-cover" />
              </div>
              <div className="p-8 md:p-12">
                <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-accent">
                  0{index + 1}
                </p>
                <h2 className="mt-4 font-serif text-3xl font-bold text-ink">{service.title}</h2>
                <div className="prose-ish mt-6">
                  {service.body.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
