import { useEffect } from "react";
import { DEFAULT_DESCRIPTION } from "@/lib/site";

/** Per-page SEO: document title + meta description. */
export function usePageMeta(title: string, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}
