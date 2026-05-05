"use client";

import { useDebouncedQueryParam } from "@/hooks/useDebouncedQueryParam";

export default function SearchBox({
  placeholder = "Tìm theo tên hoặc slug...",
  paramName = "q",
}) {
  const { keyword, inputRef, handleChange } = useDebouncedQueryParam({
    paramName,
  });

  return (
    <div className="border-2 border-[#2f2210] bg-white p-3 text-[#2f2210]">
      <input
        ref={inputRef}
        type="search"
        value={keyword}
        onChange={handleChange}
        placeholder={placeholder}
        autoComplete="off"
        className="w-full bg-transparent text-sm outline-none placeholder:text-[#7a6646]"
      />
    </div>
  );
}
