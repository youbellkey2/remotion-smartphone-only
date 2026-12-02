import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {wordTimings} from "./generated/whisperx-timings";

type WordTiming = {
  word: string;
  startFrame: number;
  endFrame: number;
  groupIndex: number;
  score?: number | null;
};

type Theme = "clean" | "karaoke" | "pop" | "editorial";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const themeMeta: Record<Theme, {name: string; subtitle: string}> = {
  clean: {name: "CLEAN KINETIC", subtitle: "Active word · restrained emphasis"},
  karaoke: {name: "KARAOKE SWEEP", subtitle: "Word-synced highlight"},
  pop: {name: "POP FOCUS", subtitle: "Expressive active-word motion"},
  editorial: {name: "EDITORIAL MINIMAL", subtitle: "Quiet premium typography"},
};

const Word: React.FC<{
  text: string;
  active: boolean;
  theme: Theme;
  scale: number;
}> = ({text, active, theme, scale}) => {
  const base: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    position: "relative",
    marginRight: "0.23em",
    marginBottom: "0.16em",
    fontSize: theme === "pop" && active ? 54 : 48,
    lineHeight: 1.22,
    fontWeight: 850,
    letterSpacing: -1.1,
    whiteSpace: "pre",
    transform: `scale(${active ? scale : 1})`,
    transformOrigin: "50% 85%",
  };

  if (theme === "clean") {
    return <span style={{
      ...base,
      color: active ? "#75F0DE" : "#F5F7FF",
      textShadow: active ? "0 0 24px rgba(97,228,210,.28)" : "0 3px 16px rgba(0,0,0,.38)",
    }}>{text}</span>;
  }

  if (theme === "karaoke") {
    return <span style={{
      ...base,
      color: active ? "#111827" : "rgba(255,255,255,.78)",
      background: active ? "#F8D34F" : "transparent",
      borderRadius: active ? 11 : 0,
      padding: active ? "2px 9px 5px" : "2px 0 5px",
      boxShadow: active ? "0 7px 22px rgba(248,211,79,.22)" : "none",
    }}>{text}</span>;
  }

  if (theme === "pop") {
    return <span style={{
      ...base,
      color: active ? "#FFFFFF" : "rgba(255,255,255,.76)",
      background: active ? "linear-gradient(135deg,#FF765E,#F04475)" : "transparent",
      borderRadius: active ? 13 : 0,
      padding: active ? "3px 11px 7px" : "3px 0 7px",
      textShadow: active ? "0 2px 12px rgba(115,15,48,.28)" : "none",
      boxShadow: active ? "0 10px 30px rgba(240,68,117,.28)" : "none",
    }}>{text}</span>;
  }

  return <span style={{
    ...base,
    color: active ? "#82E9DC" : "#F2F4F8",
    borderBottom: active ? "3px solid #82E9DC" : "3px solid transparent",
    paddingBottom: 5,
    fontWeight: active ? 900 : 650,
    textShadow: "0 2px 14px rgba(0,0,0,.32)",
  }}>{text}</span>;
};

export const CaptionStyleProof: React.FC<{theme: Theme}> = ({theme}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = wordTimings as readonly WordTiming[];

  if (words.length === 0) {
    return (
      <AbsoluteFill style={{background: "#080D18", color: "white", justifyContent: "center", alignItems: "center", padding: 80, fontFamily: "Arial, Helvetica, sans-serif"}}>
        <div style={{fontSize: 34, fontWeight: 800}}>Menunggu timing WhisperX</div>
        <div style={{fontSize: 22, color: "#AAB6CC", marginTop: 18, textAlign: "center"}}>Jalankan workflow render untuk menghasilkan wordTimings.</div>
      </AbsoluteFill>
    );
  }

  let activeIndex = words.findIndex((word) => frame >= word.startFrame && frame < word.endFrame);
  if (activeIndex < 0) {
    activeIndex = words.findIndex((word) => word.startFrame > frame);
    if (activeIndex < 0) activeIndex = words.length - 1;
  }

  const activeWord = words[activeIndex];
  const phraseWords = words.filter((word) => word.groupIndex === activeWord.groupIndex);
  const first = phraseWords[0];
  const fade = interpolate(frame, [first.startFrame - 7, first.startFrame + 4], [0, 1], clamp);
  const lift = interpolate(frame, [first.startFrame - 7, first.startFrame + 5], [22, 0], clamp);
  const activeProgress = activeWord.endFrame > activeWord.startFrame
    ? interpolate(frame, [activeWord.startFrame, activeWord.endFrame], [0, 1], clamp)
    : 0;
  const pop = spring({
    frame: frame - activeWord.startFrame,
    fps,
    config: {damping: 13, stiffness: 230, mass: 0.55},
  });
  const activeScale = theme === "pop"
    ? interpolate(pop, [0, 1], [0.78, 1.08], clamp)
    : theme === "clean"
      ? 1 + Math.sin(activeProgress * Math.PI) * 0.035
      : 1;

  const isEditorial = theme === "editorial";
  const cardBackground = theme === "karaoke"
    ? "linear-gradient(135deg,rgba(9,15,28,.94),rgba(17,25,43,.92))"
    : theme === "pop"
      ? "linear-gradient(135deg,rgba(17,20,36,.94),rgba(39,20,39,.92))"
      : isEditorial
        ? "linear-gradient(135deg,rgba(7,11,22,.86),rgba(15,23,42,.84))"
        : "linear-gradient(135deg,rgba(7,14,27,.92),rgba(16,28,48,.90))";

  return (
    <AbsoluteFill style={{background: "#080D18", fontFamily: "Arial, Helvetica, sans-serif", color: "#FFFFFF"}}>
      <div style={{position: "absolute", top: 105, left: 72, right: 72, display: "flex", justifyContent: "space-between", alignItems: "center"}}>
        <div style={{fontSize: 20, letterSpacing: 4, fontWeight: 800, color: "#8EA4C8"}}>REMOTION · SUBTITLE LAB</div>
        <div style={{fontSize: 17, letterSpacing: 2, color: "#71829F"}}>STYLE PROOF / 01</div>
      </div>

      <div style={{position: "absolute", left: 0, right: 0, bottom: 250, display: "flex", justifyContent: "center", paddingLeft: 62, paddingRight: 62}}>
        <div style={{
          opacity: fade,
          transform: `translateY(${lift}px)`,
          width: "100%",
          maxWidth: 956,
          boxSizing: "border-box",
          padding: isEditorial ? "25px 12px 20px" : "25px 30px 27px",
          borderRadius: isEditorial ? 0 : 24,
          background: isEditorial ? "transparent" : cardBackground,
          border: isEditorial ? "none" : "1px solid rgba(255,255,255,.13)",
          boxShadow: isEditorial ? "none" : "0 20px 60px rgba(0,0,0,.32)",
          textAlign: "center",
        }}>
          <div style={{display: "flex", justifyContent: "center", alignItems: "baseline", flexWrap: "wrap", lineHeight: 1.2}}>
            {phraseWords.map((word, index) => (
              <Word
                key={`${word.startFrame}-${index}`}
                text={word.word}
                active={word === activeWord}
                theme={theme}
                scale={word === activeWord ? activeScale : 1}
              />
            ))}
          </div>
          <div style={{
            marginTop: 12,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 12,
            fontSize: 15,
            letterSpacing: 2.2,
            fontWeight: 700,
            color: theme === "pop" ? "#FF9A9A" : theme === "karaoke" ? "#F8D34F" : "#82CFC8",
            opacity: isEditorial ? 0.85 : 0.72,
          }}>
            <span>{themeMeta[theme].name}</span>
            <span style={{width: 28, height: 1, background: "currentColor"}}/>
            <span>{themeMeta[theme].subtitle}</span>
          </div>
          {theme === "karaoke" && (
            <div style={{height: 3, margin: "18px auto 0", maxWidth: 520, background: "rgba(255,255,255,.16)", borderRadius: 9, overflow: "hidden"}}>
              <div style={{height: "100%", width: `${activeProgress * 100}%`, background: "#F8D34F"}}/>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const CaptionCleanProof: React.FC = () => <CaptionStyleProof theme="clean"/>;
export const CaptionKaraokeProof: React.FC = () => <CaptionStyleProof theme="karaoke"/>;
export const CaptionPopProof: React.FC = () => <CaptionStyleProof theme="pop"/>;
export const CaptionEditorialProof: React.FC = () => <CaptionStyleProof theme="editorial"/>;
