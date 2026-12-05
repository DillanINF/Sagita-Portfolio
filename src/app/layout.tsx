import { renderToString } from "react-dom/server";
import { profile, site, contact } from "../data/portfolio";
import Page from "./page";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** The prerendered document: full content and metadata are in the HTML itself. */
export function render(): string {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.roles,
    email: contact.email,
    knowsLanguage: profile.languages,
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(site.title)}</title>
<meta name="description" content="${esc(site.description)}">
<meta name="theme-color" content="#17243A">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(site.title)}">
<meta property="og:description" content="${esc(site.description)}">
<meta property="og:image" content="${esc(site.url)}images/og-image.jpg">
${site.url ? `<meta property="og:url" content="${esc(site.url)}"><link rel="canonical" href="${esc(site.url)}">` : ""}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS.replace(/&/g, "&amp;")}">
<link rel="stylesheet" href="styles.css">
<script>document.documentElement.classList.add("js")</script>
<script type="application/ld+json">${JSON.stringify(person).replace(/</g, "\\u003c")}</script>
<script src="app.js" defer></script>
</head>
<body>
<div id="root">${renderToString(<Page />)}</div>
</body>
</html>`;
}
