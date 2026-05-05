export default function SectionPanel({ title, className = "", children }) {
  return (
    <section
      className={`border-4 border-[#1d3557] bg-[#d7ecff] p-5 text-[#0f223d] shadow-[6px_6px_0_#1d3557] ${className}`}
    >
      {title ? <h2 className="text-xl font-black">{title}</h2> : null}
      {children}
    </section>
  );
}
