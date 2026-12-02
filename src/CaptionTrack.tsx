import React from "react";
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from "remotion";
import {captionCues} from "./generated/whisperx-timings";

type CaptionCue = {
  startFrame: number;
  endFrame: number;
  text: string;
};

const CaptionCard: React.FC<{cue: CaptionCue}> = ({cue}) => {
  const frame = useCurrentFrame();
  const duration = Math.max(1, cue.endFrame - cue.startFrame);
  const fadeIn = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [duration - 6, duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const lift = interpolate(frame, [0, 6], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 250,
        zIndex: 100,
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${lift}px)`,
          maxWidth: 920,
          marginLeft: 70,
          marginRight: 70,
          padding: "17px 28px",
          borderRadius: 18,
          background: "rgba(4, 10, 22, 0.86)",
          border: "1px solid rgba(255,255,255,0.18)",
          boxShadow: "0 12px 36px rgba(0,0,0,0.32)",
          color: "#FFFFFF",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 38,
          fontWeight: 800,
          lineHeight: 1.25,
          letterSpacing: -0.35,
          textAlign: "center",
          textShadow: "0 2px 10px rgba(0,0,0,0.45)",
        }}
      >
        {cue.text}
      </div>
    </AbsoluteFill>
  );
};

export const CaptionTrack: React.FC = () => {
  const cues = captionCues as readonly CaptionCue[];
  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      {cues.map((cue, index) => (
        <Sequence
          key={`${cue.startFrame}-${index}`}
          from={cue.startFrame}
          durationInFrames={Math.max(1, cue.endFrame - cue.startFrame)}
        >
          <CaptionCard cue={cue}/>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
