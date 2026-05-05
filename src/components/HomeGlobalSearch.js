"use client";

import Link from "next/link";
import { useSearchSuggestions } from "@/hooks/useSearchSuggestions";

const MIN_CHARS = 2;
const MAX_RESULTS = 5;

export default function HomeGlobalSearch({ items }) {
  const { value, setValue, setOpen, rootRef, results, showPanel } =
    useSearchSuggestions({
      items,
      minChars: MIN_CHARS,
      maxResults: MAX_RESULTS,
    });

  return (
    <div ref={rootRef} className="relative mt-4">
      <label htmlFor="home-global-search" className="sr-only">
        Tìm trong toàn bộ wiki
      </label>
      <input
        id="home-global-search"
        type="search"
        value={value}
        autoComplete="off"
        placeholder="Tìm kiếm..."
        onChange={(e) => {
          setValue(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        className="w-full border-2 border-[#0f223d] bg-white px-3 py-2 text-sm text-[#0f223d] outline-none placeholder:text-[#5a6b85] focus:ring-2 focus:ring-[#1d3557]/30"
      />
      <p className="mt-2 text-xs leading-5 text-[#0f223d]/80">
        Gõ ít nhất {MIN_CHARS} ký tự — tối đa {MAX_RESULTS} gợi ý.
      </p>

      {showPanel ? (
        <div
          className="absolute left-0 right-0 top-full z-30 mt-1 border-2 border-[#0f223d] bg-white text-[#0f223d] shadow-[4px_4px_0_#0f223d]"
          role="listbox"
          aria-label="Kết quả gợi ý"
        >
          {results.length === 0 ? (
            <p className="px-3 py-2.5 text-sm">Không có mục nào khớp.</p>
          ) : (
            <ul className="divide-y divide-[#0f223d]/20">
              {results.map((item) => (
                <li key={item.id} role="option" aria-selected="false">
                  <Link
                    href={item.href}
                    className="flex items-center justify-between gap-2 px-3 py-2.5 text-sm transition hover:bg-[#e8f2ff]"
                    onClick={() => setOpen(false)}
                  >
                    <span className="min-w-0 truncate font-bold">{item.name}</span>
                    <span className="shrink-0 border border-[#0f223d]/40 bg-[#f0f6ff] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide">
                      {item.typeLabel}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
