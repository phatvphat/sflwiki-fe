import Link from "next/link";

const TONE_CLASSES = {
  yellow: "bg-[#ffd768]",
  blue: "bg-[#e9f7ff]",
};

export default function BackLink({ href, tone = "yellow", children }) {
  const toneCls = TONE_CLASSES[tone] ?? TONE_CLASSES.yellow;
  return (
    <Link
      href={href}
      className={`inline-block w-fit border-2 border-[#2f2210] px-3 py-1 text-sm font-bold text-[#2f2210] ${toneCls}`}
    >
      {children}
    </Link>
  );
}
