import { Composition } from "remotion";
import Launch, { LAUNCH_DURATION, LAUNCH_FPS } from "./launch/Launch";
import Social3D, { SOCIAL_DURATION, SOCIAL_FPS } from "./social3d/Social3D";
import Industries3D, { IND_DURATION, IND_FPS } from "./industries/Industries3D";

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
    <Composition
      id="Social3D"
      component={Social3D}
      durationInFrames={SOCIAL_DURATION}
      fps={SOCIAL_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="Industries3D"
      component={Industries3D}
      durationInFrames={IND_DURATION}
      fps={IND_FPS}
      width={1080}
      height={1920}
    />
  </>
);
