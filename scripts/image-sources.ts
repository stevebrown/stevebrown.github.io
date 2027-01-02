/** Photos are smooth and can be compressed harder than app screens, which are mostly small text. */
export type ImageKind = "photo" | "screen";

export type ImageSource = {
  /** Output name: <project slug>/<image>. Pages use this name with <Picture>. */
  name: `${string}/${string}`;
  /** Path of the full-size original, inside the IMAGE_MASTERS folder. */
  file: string;
  kind: ImageKind;
  /** Widths to write, in pixels. Widths larger than the original are skipped. */
  widths: readonly number[];
};

const photoWidths = [480, 768, 1280, 1920, 2560] as const;
// The screens are 750px wide, twice the width they're shown at.
const screenWidths = [375, 750] as const;

const photo = (name: ImageSource["name"], file: string): ImageSource => ({
  name,
  file,
  kind: "photo",
  widths: photoWidths,
});

const healthcareScreen = (screen: string): ImageSource => ({
  name: `united-healthcare/${screen}`,
  file: `United Health/App screens/${screen}.png`,
  kind: "screen",
  widths: screenWidths,
});

export const imageSources: readonly ImageSource[] = [
  photo("hp-photosmart-8750/printer", "HP 8750 Printer/HP printer with soft shadow.png"),
  photo("hp-photosmart-8750/control-panel", "HP 8750 Printer/control panel detail.tif"),
  photo("infocus-lp130/projector", "InFocus finished/LP-130 with soft shadow.png"),
  photo("infocus-lp130/from-above", "InFocus finished/LP-130 from above.jpg"),
  photo("infocus-lp130/controls", "InFocus finished/LP-130 controls.jpg"),
  photo("infocus-lp130/in-hand", "InFocus finished/LP-130 in hand.jpg"),
  photo("infocus-lp130/front", "InFocus finished/LP-130 front.jpg"),
  photo("infocus-lp130/top", "InFocus finished/LP-130 top.jpg"),
  ...[
    "connect-data",
    "support-level",
    "therapy-message",
    "care-path",
    "health-alert",
    "visit-summary",
    "surgery-day",
    "care-package",
    "mammogram",
    "visit-notes",
    "treatment-plan-sophia",
    "treatment-plan-jimena",
  ].map(healthcareScreen),
];
