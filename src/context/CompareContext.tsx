// context/CompareContext.tsx
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const STORAGE_KEY = "ssr-compare";
const MAX_ITEMS = 3;

interface CompareCtx {
  slugs: string[];
  toggle: (slug: string) => void;
  add: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
  has: (slug: string) => boolean;
  isFull: boolean;
  maxItems: number;
  count: number;
}

const Ctx = createContext<CompareCtx | null>(null);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSlugs(parsed);
        }
      }
    } catch {
      // Silent fail
    }
  }, []);

  // Save to localStorage whenever slugs change
  useEffect(() => {
    try {
      if (slugs.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Silent fail
    }
  }, [slugs]);

  const add = useCallback((slug: string) => {
    setSlugs((prev) => {
      if (prev.includes(slug)) return prev;
      if (prev.length >= MAX_ITEMS) return prev;
      return [...prev, slug];
    });
  }, []);

  const remove = useCallback((slug: string) => {
    setSlugs((prev) => prev.filter((s) => s !== slug));
  }, []);

  const toggle = useCallback((slug: string) => {
    setSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((s) => s !== slug);
      }
      if (prev.length >= MAX_ITEMS) return prev;
      return [...prev, slug];
    });
  }, []);

  const clear = useCallback(() => {
    setSlugs([]);
  }, []);

  const has = useCallback((slug: string) => slugs.includes(slug), [slugs]);

  const value = useMemo(
    () => ({ 
      slugs, 
      toggle, 
      add, 
      remove, 
      clear, 
      has, 
      isFull: slugs.length >= MAX_ITEMS,
      maxItems: MAX_ITEMS,
      count: slugs.length,
    }),
    [slugs, toggle, add, remove, clear, has],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCompare() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCompare must be used within CompareProvider");
  return ctx;
}