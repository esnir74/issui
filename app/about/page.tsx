import { PageHero } from "@/components/PageHero";
import { recruitMessage } from "@/lib/data";

export const metadata = { title: "求職中のみなさまへ" };

export default function AboutPage() {
  return (
    <main>
      <PageHero label="For Applicants" title="求職中のみなさまへ" image="/5050292_s.jpg" />
      <section className="bg-base py-20">
        <div className="prose-ish mx-auto max-w-4xl bg-white p-8 md:p-12">
          {recruitMessage.map((text) => (
            <p key={text} className="text-center">
              {text}
            </p>
          ))}
        </div>
      </section>
    </main>
  );
}
