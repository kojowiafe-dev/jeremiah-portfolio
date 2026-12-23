import { SplitWords } from "./Rich";

/** Consistent section opener: index, label, a drawn rule and a large title. */
export function SectionHeader({
  index,
  label,
  title,
  aside,
}: {
  index: string;
  label: string;
  title: string;
  aside?: string;
}) {
  return (
    <header className="mb-14 md:mb-24">
      <div className="flex items-center gap-4">
        <span className="label text-accent">({index})</span>
        <span className="label">{label}</span>
        <span data-rule className="h-px flex-1 bg-line" />
        {aside ? <span className="label hidden sm:inline">{aside}</span> : null}
      </div>
      <h2 data-split className="display mt-8 max-w-5xl text-[clamp(2.6rem,7vw,6.5rem)]">
        <SplitWords text={title} />
      </h2>
    </header>
  );
}
