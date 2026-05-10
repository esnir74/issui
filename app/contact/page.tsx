import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/data";

export const metadata = { title: "お問い合わせ" };

const fields = ["会社名", "お名前", "フリガナ", "電話番号", "メールアドレス", "お問い合わせ内容"];

export default function ContactPage() {
  return (
    <main>
      <PageHero label="Contact" title="お問い合わせ" image="/23558644_s.jpg" />
      <section className="bg-base py-20">
        <div className="max-w-content mx-auto grid gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="bg-white p-8 md:p-12">
            <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-accent">
              Information
            </p>
            <h2 className="mt-4 font-serif text-3xl font-bold leading-snug text-ink">防水工事に関するお困りごとがございましたら、お気軽にご相談・お問い合わせください。</h2>
            <dl className="mt-8 grid gap-4 text-sm">
              <div>
                <dt className="font-black text-water">電話番号</dt>
                <dd className="mt-1 font-bold">{siteConfig.tel}</dd>
              </div>
              <div>
                <dt className="font-black text-water">メールアドレス</dt>
                <dd className="mt-1 font-bold">{siteConfig.email}</dd>
              </div>
            </dl>
          </aside>
          <form className="grid gap-5 bg-white p-8 md:p-12">
            {fields.map((field) => (
              <label key={field} className="grid gap-2 text-sm font-black text-ink">
                {field}
                {field === "お問い合わせ内容" ? (
                  <textarea className="min-h-40 border border-line bg-base p-3 font-normal outline-none focus:border-accent" />
                ) : (
                  <input className="h-12 border border-line bg-base px-3 font-normal outline-none focus:border-accent" />
                )}
              </label>
            ))}
            <button type="button" className="bg-water px-6 py-4 text-sm font-black text-white transition hover:bg-accent">
              送信内容を確認する
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
