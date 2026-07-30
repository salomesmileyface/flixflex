export function SectionHeading({
  eyebrow,
  title,
  highlight,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  text?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-2xl text-center"
          : "max-w-2xl text-left"
      }
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/60 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-cream sm:text-4xl md:text-[2.6rem]">
        {title}{" "}
        {highlight && <span className="text-gold-gradient">{highlight}</span>}
      </h2>
      {text && (
        <p
          className={`mt-4 text-base leading-relaxed text-muted ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
