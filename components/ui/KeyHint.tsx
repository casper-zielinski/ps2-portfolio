const symbols = {
  confirm: { color: "#7f93ff", path: "M18.5 5.5V11H8M11 7.5 7.5 11l3.5 3.5" },
  back: { color: "#ff8f9d", path: "M15.5 5.5 10.5 10.5l5 5" },
  skip: { color: "#24d08a", path: "M8 5.5l5 5-5 5M14 5.5l5 5-5 5" },
  replay: {
    color: "#24d08a",
    path: "M17.8 8A5.4 4.9 0 1 0 18.4 11.5M18.3 4.5V8.2H14.3",
  },
  move: {
    color: "#d9c95a",
    path: "M10 6.5 13 3.5l3 3M10 14.5l3 3 3-3M7 8l-2.5 2.5L7 13M19 8l2.5 2.5L19 13",
  },
  sound: {
    color: "#e08fd0",
    path: "M10.5 15V6l7-1.5v8.7M10.5 15a1.8 1.6 0 1 1-3.6 0 1.8 1.6 0 0 1 3.6 0M17.5 13.2a1.8 1.6 0 1 1-3.6 0 1.8 1.6 0 0 1 3.6 0",
  },
  muted: {
    color: "#8b8d94",
    path: "M10.5 15V6l7-1.5v8.7M10.5 15a1.8 1.6 0 1 1-3.6 0 1.8 1.6 0 0 1 3.6 0M17.5 13.2a1.8 1.6 0 1 1-3.6 0 1.8 1.6 0 0 1 3.6 0M5 4l16 13",
  },
};

/** Tastenhinweis: dunkler Knopf mit farbigem Zeichen, daneben breite Schrift. */
export function KeyHint({
  symbol,
  children,
}: {
  symbol: keyof typeof symbols;
  children: React.ReactNode;
}) {
  const { color, path } = symbols[symbol];
  return (
    <>
      <svg
        viewBox="0 0 26 21"
        aria-hidden
        className="h-[21px] w-[26px] flex-none"
      >
        <ellipse cx="13" cy="10.5" rx="13" ry="10.5" fill="#1d1e22" />
        <path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="tracking-[0.045em] [text-shadow:0_0_1.5px_currentColor,0_1px_4px_#000]">
        {children}
      </span>
    </>
  );
}
