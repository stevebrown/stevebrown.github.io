import gelasio from "@fontsource-variable/gelasio/files/gelasio-latin-wght-normal.woff2?url";
import inter from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";
import lexend from "@fontsource-variable/lexend/files/lexend-latin-wght-normal.woff2?url";
import radioCanadaBig from "@fontsource-variable/radio-canada-big/files/radio-canada-big-latin-wght-normal.woff2?url";
import radioCanada from "@fontsource-variable/radio-canada/files/radio-canada-latin-wght-normal.woff2?url";
import robotoSlab from "@fontsource-variable/roboto-slab/files/roboto-slab-latin-wght-normal.woff2?url";
import latoBlack from "@fontsource/lato/files/lato-latin-900-normal.woff2?url";
import lato from "@fontsource/lato/files/lato-latin-400-normal.woff2?url";
import type { Typeface } from "./data/projects";

/** The font files each page loads first, so the stand-in font doesn't show for long. */
export const typefaceFiles: Record<Typeface, readonly string[]> = {
  site: [radioCanadaBig, radioCanada],
  "united-healthcare": [gelasio, inter],
  "design-system-playbook": [latoBlack, lato],
  "credit-union-research": [robotoSlab, lato],
  "credit-union-storefront": [lexend],
};
