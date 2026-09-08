import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Transparent-friendly, small, and playable inline on the marketing site.
Config.setCodec("vp8");
