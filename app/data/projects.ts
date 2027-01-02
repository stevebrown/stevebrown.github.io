/** "site" is Radio Canada. The others keep the typefaces of the presentation the project comes from. */
export type Typeface =
  | "site"
  | "united-healthcare"
  | "design-system-playbook"
  | "credit-union-research"
  | "credit-union-storefront";

export type Project = {
  /** Used in the page address: /projects/<slug>/ */
  slug: string;
  title: string;
  /** Shown in the project list, search results and link previews. */
  summary: string;
  body: readonly string[];
  /** Leave this out to use the site's own typefaces. */
  typeface?: Typeface;
};

// Adding an entry here is all it takes to add a project page.
export const projects: readonly Project[] = [
  {
    slug: "sample-project-one",
    title: "Sample project one",
    summary: "Placeholder text for a project summary.",
    body: ["Placeholder text for the project page."],
  },
  {
    slug: "sample-project-two",
    title: "Sample project two",
    summary: "Placeholder text for a second project summary.",
    body: ["Placeholder text for the second project page."],
  },
];

export const findProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);
