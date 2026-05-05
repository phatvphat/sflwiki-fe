import Link from "next/link";

export function ResourceLink({
  name,
  slug,
  basePath = "/resources",
  fallback = "-",
  className = "underline decoration-dotted",
}) {
  if (!slug) {
    return <>{name || fallback}</>;
  }
  return (
    <Link href={`${basePath}/${slug}`} className={className}>
      {name}
    </Link>
  );
}

export function ChipLink({ href, children }) {
  return (
    <Link
      href={href}
      className="border border-[#0f223d] bg-white px-2 py-1 font-bold"
    >
      {children}
    </Link>
  );
}

export function ChipLinkList({ items, getHref, className = "flex flex-wrap gap-2 text-sm" }) {
  if (!items?.length) return null;
  return (
    <div className={className}>
      {items.map((item) => (
        <ChipLink key={item._id} href={getHref(item)}>
          {item.name || "Chưa đặt tên"}
        </ChipLink>
      ))}
    </div>
  );
}
