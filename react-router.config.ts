import type { Config } from "@react-router/dev/config";
import { projects } from "./app/data/projects";

// GitHub Pages only serves files, so every URL is written out as its own HTML page.
export default {
  ssr: false,
  prerender: ({ getStaticPaths }) => [
    ...getStaticPaths(),
    ...projects.map(({ slug }) => `/projects/${slug}`),
  ],
} satisfies Config;
