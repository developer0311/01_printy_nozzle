import { useEffect } from "react";

/* Small helper that updates a <meta> tag and returns a restore function. */
const applyMeta = (name, content) => {
  let element = document.head.querySelector(`meta[name="${name}"]`);
  const created = !element;
  const previous = element?.getAttribute("content") ?? null;

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute("name", name);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);

  return () => {
    if (created) {
      element.remove();
    } else if (previous !== null) {
      element.setAttribute("content", previous);
    } else {
      element.removeAttribute("content");
    }
  };
};

/* Same idea for <link rel="canonical">. */
const applyCanonical = (href) => {
  let element = document.head.querySelector('link[rel="canonical"]');
  const created = !element;
  const previous = element?.getAttribute("href") ?? null;

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);

  return () => {
    if (created) {
      element.remove();
    } else if (previous !== null) {
      element.setAttribute("href", previous);
    } else {
      element.removeAttribute("href");
    }
  };
};

/**
 * Manages per-page SEO tags for the single-page app:
 * document title, meta description, canonical URL and JSON-LD.
 */
export default function Seo({ title, description, canonical, jsonLd }) {
  useEffect(() => {
    const restorers = [];
    const previousTitle = document.title;

    if (title) document.title = title;
    if (description) restorers.push(applyMeta("description", description));
    if (canonical) restorers.push(applyCanonical(canonical));

    let schemaScript = null;
    if (jsonLd) {
      schemaScript = document.createElement("script");
      schemaScript.type = "application/ld+json";
      schemaScript.textContent =
        typeof jsonLd === "string" ? jsonLd : JSON.stringify(jsonLd);
      document.head.appendChild(schemaScript);
    }

    return () => {
      if (title) document.title = previousTitle;
      restorers.forEach((restore) => restore());
      if (schemaScript) schemaScript.remove();
    };
  }, [title, description, canonical, jsonLd]);

  return null;
}
