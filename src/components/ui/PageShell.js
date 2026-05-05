export default function PageShell({ maxWidth = "max-w-7xl", children }) {
  return (
    <div className="min-h-full text-[#f6f2d4]">
      <main
        className={`mx-auto flex w-full ${maxWidth} flex-col gap-6 px-4 py-8 md:px-8 md:py-12`}
      >
        {children}
      </main>
    </div>
  );
}
