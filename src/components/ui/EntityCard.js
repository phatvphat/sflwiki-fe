import Link from "next/link";

const BASE_CLS =
  "border-4 border-[#2d2340] bg-[#f4e6ff] p-4 text-[#271739] shadow-[6px_6px_0_#2d2340] transition-transform hover:-translate-y-1";

export default function EntityCard({ href, className = "", children }) {
  const finalCls = className ? `${BASE_CLS} ${className}` : BASE_CLS;

  if (href) {
    return (
      <Link href={href} className={finalCls}>
        {children}
      </Link>
    );
  }

  return <div className={finalCls}>{children}</div>;
}

export function EntityCardTitle({ children }) {
  return (
    <h2 className="text-xl font-black">{children || "Chưa đặt tên"}</h2>
  );
}
