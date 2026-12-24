import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

/**
 * Share card for an inner page. A page that sets openGraph loses the parent's picture and address,
 * and a page that sets nothing is shared as the home page. So every inner page uses this.
 */
export function shareCard(title: string, description: string, path: string) {
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE.name }];
  return {
    openGraph: { title, description, url: path, siteName: SITE.name, type: "website", locale: "en_GB", images },
    twitter: { card: "summary_large_image", title, description, creator: "@coach_kevin_m", images },
  } satisfies Metadata;
}
