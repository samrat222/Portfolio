export function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-pine dark:text-emerald-300">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold leading-tight text-ink dark:text-white md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
          {description}
        </p>
      ) : null}
    </div>
  );
}
