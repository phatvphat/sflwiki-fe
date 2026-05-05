export default function ListPageHeader({ tagline, title, children }) {
  return (
    <header className="border-4 border-[#5e3a1f] bg-[#e8d59a] p-6 text-[#2f2210] shadow-[8px_8px_0_#5e3a1f]">
      {tagline ? (
        <p className="mb-3 inline-block border-2 border-[#2f2210] bg-[#ffd768] px-2 py-1 text-xs font-bold uppercase tracking-widest">
          {tagline}
        </p>
      ) : null}
      <h1 className="text-3xl font-black leading-tight md:text-4xl">{title}</h1>
      {children ? (
        <div className="mt-3 text-sm leading-7 md:text-base">{children}</div>
      ) : null}
    </header>
  );
}
