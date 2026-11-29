import { useEffect } from "react";
import { siteName } from "../data/site";

function setMetaTag(
  attribute: "name" | "property",
  key: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }

  element.content = content;
}

export function usePageMetadata(title: string, description: string) {
  useEffect(() => {
    const pageTitle = title ? `${title} | ${siteName}` : siteName;
    document.title = pageTitle;
    setMetaTag("name", "description", description);
    setMetaTag("property", "og:title", pageTitle);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:site_name", siteName);
  }, [description, title]);
}
