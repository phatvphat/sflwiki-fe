"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { matchesNameSlug, normalize } from "@/lib/search";

export function useSearchSuggestions({
  items,
  minChars = 2,
  maxResults = 5,
  matcher = matchesNameSlug,
} = {}) {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  const queryNorm = useMemo(() => normalize(value), [value]);

  const results = useMemo(() => {
    if (queryNorm.length < minChars) return [];
    const list = Array.isArray(items) ? items : [];
    return list.filter((item) => matcher(item, queryNorm)).slice(0, maxResults);
  }, [items, queryNorm, minChars, maxResults, matcher]);

  useEffect(() => {
    function onPointerDown(event) {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const showPanel = open && queryNorm.length >= minChars;

  return {
    value,
    setValue,
    open,
    setOpen,
    rootRef,
    results,
    showPanel,
    minChars,
    maxResults,
  };
}
