import { PageHero } from "@/components/PageHero";
import { recruitMessage, siteConfig } from "@/lib/data";

export const metadata = { title: "採用情報" };

const fields = ["お名前", "フリガナ", "電話番号", "メールアドレス", "年齢", "志望動機"];

export default function RecruitPage() {
  return (
    <main>
      <PageHero label="Recruit" title="採用情報" image="/3727372_s.jpg" />
      <section className="bg-base py-20">
        <div className="max-w-content mx-auto grid gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-soot p-8 text-white md:p-12">
            <h2 className="font-serif text-3xl font-bold">私たちと一緒に働きましょう！</h2>
            <div className="mt-6 space-y-4 text-sm leading-8 text-white/75">
              {recruitMessage.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <p className="mt-8 text-xl font-black">{siteConfig.tel}</p>
          </div>
          <form className="grid gap-5 bg-white p-8 md:p-12">
            {fields.map((field) => (
              <label key={field} className="grid gap-2 text-sm font-black text-ink">
                {field}
                {field === "志望動機" ? (
                  <textarea className="min-h-36 border border-line bg-base p-3 font-normal outline-none focus:border-accent" />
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
