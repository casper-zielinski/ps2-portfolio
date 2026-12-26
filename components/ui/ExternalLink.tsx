/** Externe Links öffnen immer in einem neuen Tab. */
export function ExternalLink({
  href,
  nav,
  className = "",
  children,
}: {
  href: string;
  /** Eindeutiger Name für die Auswahl per Tastatur und Gamepad */
  nav: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-nav={nav}
      className={`entry ${className}`}
    >
      {children}
    </a>
  );
}
