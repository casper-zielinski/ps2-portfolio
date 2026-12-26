import { Anchor } from "./Anchor";

/** Zweigeteilter Screen: links die 3D-Bühne, rechts der Inhalt. */
export function SplitScreen({
  stage,
  title,
  scroll = false,
  children,
}: {
  /** Name der 3D-Gruppe, die auf der Bühne erscheint */
  stage: string;
  title: string;
  /** Pfeil hoch/runter scrollt den Inhalt */
  scroll?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="animate-screen absolute inset-0 grid grid-rows-[33%_minmax(0,1fr)] px-5 md:grid-cols-[1fr_1.15fr] md:grid-rows-1 md:items-center md:gap-6 md:px-[5vw] md:py-6">
      <Anchor id={stage} className="self-stretch" />
      <div
        data-scroll={scroll ? "" : undefined}
        className="scroll-panel max-w-[660px] min-w-0 space-y-4 self-start py-4 pr-2 md:self-center"
      >
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
