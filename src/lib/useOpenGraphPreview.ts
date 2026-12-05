"use client";

import { useEffect, useState } from "react";
import type { OpenGraphData } from "@/lib/og";

const ogCache = new Map<string, OpenGraphData>();

function isHttpUrl(url: string): boolean {
  return url.startsWith("http://") || url.startsWith("https://");
}

export function useOpenGraphPreview(
  link?: string,
  enabled = true,
): OpenGraphData | null {
  const canFetch = Boolean(enabled && link && isHttpUrl(link));
  const [preview, setPreview] = useState<OpenGraphData | null>(() =>
    link && ogCache.has(link) ? ogCache.get(link)! : null,
  );

  useEffect(() => {
    if (!canFetch || !link) return;
    if (ogCache.has(link)) {
      return;
    }

    const controller = new AbortController();

    fetch(`/api/og?url=${encodeURIComponent(link)}`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: OpenGraphData | null) => {
        if (!controller.signal.aborted && data) {
          ogCache.set(link, data);
          setPreview(data);
        }
      })
      .catch(() => {});

    return () => {
      controller.abort();
    };
  }, [canFetch, link]);

  return link && ogCache.has(link) ? ogCache.get(link)! : preview;
}
