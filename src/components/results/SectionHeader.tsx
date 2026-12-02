export function SectionHeader({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="display mt-2 text-3xl sm:text-[2.35rem]">
        {title}
      </h2>
      {children && <div className="mt-3 text-[1.0625rem] leading-relaxed text-ink-2">{children}</div>}
    </header>
  );
}
