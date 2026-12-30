import { useEffect } from "react";

export interface PageMeta {
  /** document.title. */
  title: string;
  /** og:title and twitter:title. Omit to leave them as in index.html. */
  socialTitle?: string;
  /** meta[name=description], og:description and twitter:description. */
  description?: string;
  /** link[rel=canonical] and og:url. */
  url?: string;
  /** Adds meta[name=robots] content="noindex" while mounted. */
  noindex?: boolean;
}

// Updates the head tags that already exist in index.html while the component is
// mounted, and restores the values captured at mount time on unmount or when the
// meta changes. Missing tags are skipped, never duplicated.
export function usePageMeta(meta: PageMeta | null) {
  const title = meta?.title;
  const socialTitle = meta?.socialTitle;
  const description = meta?.description;
  const url = meta?.url;
  const noindex = meta?.noindex ?? false;

  useEffect(() => {
    if (title === undefined) return;
    const restores: Array<() => void> = [];

    const setTitle = (value: string) => {
      const original = document.title;
      document.title = value;
      restores.push(() => {
        document.title = original;
      });
    };

    const setAttr = (el: Element | null, attr: string, value: string | undefined) => {
      if (!el || value === undefined) return;
      const original = el.getAttribute(attr);
      el.setAttribute(attr, value);
      restores.push(() => {
        if (original === null) el.removeAttribute(attr);
        else el.setAttribute(attr, original);
      });
    };

    const tag = (selector: string) => document.querySelector(selector);

    setTitle(title);
    setAttr(tag('meta[name="description"]'), "content", description);
    setAttr(tag('link[rel="canonical"]'), "href", url);
    setAttr(tag('meta[property="og:title"]'), "content", socialTitle);
    setAttr(tag('meta[property="og:description"]'), "content", description);
    setAttr(tag('meta[property="og:url"]'), "content", url);
    setAttr(tag('meta[name="twitter:title"]'), "content", socialTitle);
    setAttr(tag('meta[name="twitter:description"]'), "content", description);

    if (noindex) {
      const existing = tag('meta[name="robots"]');
      if (existing) {
        setAttr(existing, "content", "noindex");
      } else {
        const robots = document.createElement("meta");
        robots.name = "robots";
        robots.content = "noindex";
        document.head.append(robots);
        restores.push(() => robots.remove());
      }
    }

    return () => {
      restores.reverse().forEach((restore) => restore());
    };
  }, [title, socialTitle, description, url, noindex]);
}
