import { loadFont as loadHeading } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadBody } from "@remotion/google-fonts/DMSans";

/**
 * The site's own palette and typefaces, so the video and the page read as one
 * thing. Weights and subsets are narrowed: loading every weight is the usual
 * cause of a delayRender timeout, and Romanian needs latin-ext for ș/ț/ă/î/â.
 */
const heading = loadHeading("normal", {
  weights: ["600", "700"],
  subsets: ["latin", "latin-ext"],
});
const body = loadBody("normal", {
  weights: ["400", "500"],
  subsets: ["latin", "latin-ext"],
});

export const HEADING = heading.fontFamily;
export const BODY = body.fontFamily;

export const INK = "#1B1440";
export const INK_DEEP = "#120D2E";
export const BRAND = "#7C3AED";
export const BRAND_LIGHT = "#a78bfa";
export const SIGNAL = "#22d3ee";
export const GREEN = "#22c55e";
export const RED = "#f87171";
export const TEXT = "#F6F3FF";
export const DIM = "#B4ACCB";
