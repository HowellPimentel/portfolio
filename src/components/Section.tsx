type Props = {
  id: string;
  title: string;
  tone?: "canvas" | "surface";
  children: React.ReactNode;
};

// scroll-mt keeps the heading clear of the sticky nav when jumping by anchor.
// tone="surface" gives the section the 30% secondary background.
export function Section({ id, title, tone = "canvas", children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-16 ${tone === "surface" ? "bg-surface" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <h2 id={`${id}-title`} className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
