import type { ReactNode } from "react";

type IconProps = { className?: string };

function Svg({
  className = "ico",
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const Ico = {
  star: (
    <svg className="i-star" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"
        fill="#f6a81a"
      />
    </svg>
  ),
  clock: (
    <svg
      className="i-clock"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    >
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 9.5v4.5l2.5 1.5M9.5 2.5h5" />
    </svg>
  ),
  medal: (
    <svg
      className="i-medal"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="10" r="6.5" />
      <circle cx="12" cy="10" r="2.4" />
      <path d="M8.5 15.5 7 22l5-2.5 5 2.5-1.5-6.5" />
    </svg>
  ),
  chevron: (
    <Svg>
      <path d="M6 9l6 6 6-6" />
    </Svg>
  ),
  arrow: (
    <Svg>
      <path d="M4 12h16M13 5l7 7-7 7" />
    </Svg>
  ),
  heart: (
    <Svg>
      <path d="M12 20s-7-4.4-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.6-9 9-9 9z" />
    </Svg>
  ),
  bed: (
    <Svg>
      <path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 00-3-3h-7v5" />
      <circle cx="7" cy="11" r="1.6" />
    </Svg>
  ),
  pin: (
    <Svg>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </Svg>
  ),
  info: (
    <Svg>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7.5v.5" />
    </Svg>
  ),
  check: (
    <Svg>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Svg>
  ),
  close: (
    <Svg>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  ),
  flag: (
    <Svg>
      <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
    </Svg>
  ),
  doc: (
    <Svg>
      <path d="M7 3h8l4 4v14H7zM15 3v4h4M10 13h6M10 17h6" />
    </Svg>
  ),
  key: (
    <Svg>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l8-8M16 7l3 3" />
    </Svg>
  ),
  bag: (
    <Svg>
      <path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2" />
    </Svg>
  ),
  route: (
    <Svg>
      <circle cx="6" cy="18" r="2.4" />
      <circle cx="18" cy="6" r="2.4" />
      <path d="M8 18h6a3 3 0 000-6h-4a3 3 0 010-6h5" />
    </Svg>
  ),
  spark: (
    <Svg>
      <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
    </Svg>
  ),
  globe: (
    <Svg>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </Svg>
  ),
  leaf: (
    <Svg>
      <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15zM5 19l8-8" />
    </Svg>
  ),
  chat: (
    <Svg>
      <path d="M4 5h16v11H9l-5 4z" />
      <path d="M8 10h8M8 13h5" />
    </Svg>
  ),
  tag: (
    <Svg>
      <path d="M3 12l9-9h8v8l-9 9z" />
      <circle cx="16" cy="8" r="1.2" />
    </Svg>
  ),
};

export function namedIcon(name: string) {
  const map: Record<string, ReactNode> = {
    pin: Ico.pin,
    route: Ico.route,
    bag: Ico.bag,
    globe: Ico.globe,
    spark: Ico.spark,
    chat: Ico.chat,
    leaf: Ico.leaf,
    flag: Ico.flag,
    doc: Ico.doc,
    key: Ico.key,
    bed: Ico.bed,
    check: Ico.check,
    close: Ico.close,
    info: Ico.info,
    tag: Ico.tag,
  };
  return map[name] || Ico.pin;
}
