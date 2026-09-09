import { AbsoluteFill, Series } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

import { Answered, Booked, Chat, MissedCall, Sign } from "./scenes";
import { INK } from "../theme";

/**
 * 15 seconds at 30fps.
 *
 * One arc: a call is lost at 21:40, Recepta picks the next one up, the booking
 * completes on WhatsApp, and the outcome lands. Cross-fades rather than cuts,
 * so it reads as one continuous story instead of five slides.
 */
export const LAUNCH_FPS = 30;
export const LAUNCH_DURATION = 450;

const T = () => linearTiming({ durationInFrames: 12 });

export default function Launch() {
  return (
    <AbsoluteFill style={{ background: INK }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={110}>
          <MissedCall />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={T()} />

        <TransitionSeries.Sequence durationInFrames={100}>
          <Answered />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={T()} />

        <TransitionSeries.Sequence durationInFrames={125}>
          <Chat />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={T()} />

        <TransitionSeries.Sequence durationInFrames={80}>
          <Booked />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={T()} />

        <TransitionSeries.Sequence durationInFrames={71}>
          <Sign />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
}
