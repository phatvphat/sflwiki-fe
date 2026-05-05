"use client";

import { startTransition, useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function useDebouncedQueryParam({ paramName = "q", delay = 300 } = {}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get(paramName) ?? "";

  const [keyword, setKeyword] = useState(initialQuery);
  const timeoutRef = useRef(null);
  const latestKeywordRef = useRef(initialQuery);
  const inputRef = useRef(null);

  const replaceQuery = useCallback(
    (next) => {
      const params = new URLSearchParams(
        typeof window !== "undefined"
          ? window.location.search
          : searchParams.toString(),
      );

      if (next.trim()) {
        params.set(paramName, next.trim());
      } else {
        params.delete(paramName);
      }

      const query = params.toString();
      startTransition(() => {
        router.replace(query ? `${pathname}?${query}` : pathname, {
          scroll: false,
        });
      });
    },
    [router, pathname, searchParams, paramName],
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const urlQuery = searchParams.get(paramName) ?? "";
  useEffect(() => {
    if (
      typeof document !== "undefined" &&
      inputRef.current === document.activeElement
    ) {
      return;
    }
    latestKeywordRef.current = urlQuery;
    setKeyword(urlQuery);
  }, [urlQuery, paramName]);

  const handleChange = useCallback(
    (event) => {
      const value = event.target.value;
      latestKeywordRef.current = value;
      setKeyword(value);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        replaceQuery(latestKeywordRef.current);
      }, delay);
    },
    [delay, replaceQuery],
  );

  return { keyword, inputRef, handleChange };
}
