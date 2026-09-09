/**
 * Per-vertical accent.
 *
 * The brand violet stays dominant everywhere; each niche page adds one
 * secondary hue drawn from its own trade, so the page has a temperature of its
 * own without becoming a different brand.
 */
export const VERTICAL_SCENES = {
  clinici: {
    /** Clinical, cool, sterile. */
    accent: "#5eead4",
    label: "Clinici",
  },
  saloane: {
    /** Warm rose, the colour of a salon. */
    accent: "#f472b6",
    label: "Saloane",
  },
  restaurante: {
    /** Amber, like service light and wine. */
    accent: "#f0a04b",
    label: "Restaurante",
  },
  "service-auto": {
    /** Workshop orange, the colour of tool handles and safety marks. */
    accent: "#fb923c",
    label: "Service auto",
  },
} as const;

export type SceneKey = keyof typeof VERTICAL_SCENES;
