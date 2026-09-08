import { Composition } from "remotion";
import CallFlow from "./compositions/CallFlow";

/**
 * Remotion compositions live here so each scene is versionable and
 * re-renderable, rather than a one-off export.
 *
 *   Preview:  npm run remotion
 *   Render:   npm run remotion:render
 */
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="CallFlow"
      component={CallFlow}
      durationInFrames={190}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);
