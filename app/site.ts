export const site = {
  name: "Steve Brown",
  description: "Portfolio of Steve Brown.",
  url: "https://stevebrown.github.io",
} as const;

type PageMeta = { title?: string; description: string; path: string };

export const pageMeta = ({ title, description, path }: PageMeta) => {
  const fullTitle = title ? `${title} | ${site.name}` : site.name;
  const url = `${site.url}${path}`;

  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { tagName: "link", rel: "canonical", href: url },
  ];
};
