import Image from "next/image";

type PageHeroProps = {
  label: string;
  title: string;
  image?: string;
};

export function PageHero({ label, title, image = "/34318907_m.jpg" }: PageHeroProps) {
  return (
    <section className="relative flex h-64 items-end overflow-hidden bg-soot text-white md:h-80">
      <Image src={image} alt="" fill priority className="object-cover opacity-45" />
      <div className="absolute inset-0 bg-soot/60" />
      <div className="max-w-content relative mx-auto w-full px-6 pb-10">
        <p className="mb-2 font-display text-xs uppercase tracking-[0.3em] text-accent">
          {label}
        </p>
        <h1 className="font-serif text-3xl font-bold text-white md:text-4xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
