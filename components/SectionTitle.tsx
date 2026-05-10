type SectionTitleProps = {
  label: string;
  title: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionTitle({ label, title, align = "left", light }: SectionTitleProps) {
  return (
    <div className={`${align === "center" ? "text-center" : ""} mb-12`}>
      <p className="font-display text-xs font-bold uppercase tracking-[0.34em] text-accent">
        {label}
      </p>
      <h2
        className={`mt-4 whitespace-pre-line font-serif text-3xl font-bold leading-snug md:text-4xl ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
