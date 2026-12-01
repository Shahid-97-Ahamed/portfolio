// A page section with a heading. Every section uses this.
// On computers the heading is written vertically (縦書き) on the left,
// like a Japanese document, and it stays visible while you scroll.
// On phones it is a normal horizontal heading.
type Props = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} className="mt-24 md:grid md:grid-cols-[4rem_1fr] md:gap-10">
      <div>
        <h2 className="mb-6 border-b-2 border-ink pb-2 text-2xl font-bold md:sticky md:top-24 md:mb-0 md:border-b-0 md:border-r-2 md:pr-3 md:pb-0 md:tracking-[0.3em] md:[writing-mode:vertical-rl]">
          {title}
        </h2>
      </div>
      <div>{children}</div>
    </section>
  );
}
