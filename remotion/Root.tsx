import { Composition } from "remotion";
import Launch, { LAUNCH_DURATION, LAUNCH_FPS } from "./launch/Launch";

/**
 * Remotion compositions live here so each scene is versionable and
 * re-renderable, rather than a one-off export.
 *
 *   Preview:  npm run remotion
 *   Render:   npm run video          (16:9)
 *             npm run video:vertical (9:16, for social)
 */
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Launch"
      component={Launch}
      durationInFrames={LAUNCH_DURATION}
      fps={LAUNCH_FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="LaunchVertical"
      component={Launch}
      durationInFrames={LAUNCH_DURATION}
      fps={LAUNCH_FPS}
      width={1080}
      height={1920}
    />
  </>
);
