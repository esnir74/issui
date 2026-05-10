import { PageHero } from "@/components/PageHero";
import { companyInfo } from "@/lib/data";

export const metadata = { title: "会社概要" };

export default function InformationPage() {
  return (
    <main>
      <PageHero label="Company" title="会社概要" image="/34081256_s.jpg" />
      <section className="bg-base px-6 py-20">
        <div className="mx-auto max-w-5xl bg-white">
          {companyInfo.map(([label, value]) => (
            <div key={label} className="grid border-b border-line p-5 sm:grid-cols-[14rem_1fr] md:p-7">
              <dt className="text-sm font-black text-water">{label}</dt>
              <dd className="mt-2 text-sm font-bold leading-7 text-ink sm:mt-0">{value}</dd>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-5xl overflow-hidden bg-white">
          <iframe
            title="株式会社ツーエスケー アクセス"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1620.128190185494!2d139.66696514575142!3d35.695308054085096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6018f328beb290b3%3A0xb5b202ec0b07d9c6!2z5qCq5byP5Lya56S-44OE44O844Ko44K544Kx44O8!5e0!3m2!1sja!2sjp!4v1730342759458!5m2!1sja!2sjp"
            width="100%"
            height="420"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}
