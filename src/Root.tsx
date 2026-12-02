import React from "react";
import { Composition } from "remotion";

const Starter: React.FC = () => {
  return (
    <div
      style={{
        flex: 1,
        backgroundColor: "#080B14",
        color: "#F5F7FF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        fontFamily: "Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      <div style={{ color: "#77A7FF", fontSize: 26, letterSpacing: 8 }}>
        YOUBELLKEY / MOTION LAB
      </div>
      <div style={{ fontSize: 104, fontWeight: 800, lineHeight: 1.02, marginTop: 36 }}>
        Ideas in
        <br />
        <span style={{ color: "#77A7FF" }}>motion.</span>
      </div>
      <div style={{ width: 520, height: 8, background: "#202A40", marginTop: 64 }}>
        <div style={{ width: "72%", height: "100%", background: "#77A7FF" }} />
      </div>
      <div style={{ color: "#A8B2C7", fontSize: 28, marginTop: 24 }}>
        Remotion workspace is ready.
      </div>
    </div>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Main"
    component={Starter}
    durationInFrames={150}
    fps={30}
    width={1080}
    height={1920}
  />
);