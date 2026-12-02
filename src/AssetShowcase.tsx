import React from "react";
import {Audio} from "@remotion/media";
import {
  AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import {
  Camera, Smartphone, FileText, Play, CheckCircle2, Layers, Sparkles, MousePointer2,
  MessageCircle, Download, ArrowRight, WandSparkles,
} from "lucide-react";
import {getVoiceDuckFactor} from "./audio-ducking";

const BG = "#070B16";
const WHITE = "#F5F7FF";
const MUTED = "#9BAAC4";
const CYAN = "#61E4D2";
const BLUE = "#6EA8FF";
const VIOLET = "#A58BFF";

const clamp = {extrapolateLeft:"clamp" as const, extrapolateRight:"clamp" as const};

const Fade: React.FC<{children:React.ReactNode; delay?:number; x?:number}> = ({children,delay=0,x=0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame:frame-delay,fps,config:{damping:16,stiffness:100}});
  return <div style={{opacity:p,transform:`translateY(${(1-p)*42}px) translateX(${(1-p)*x}px) scale(${.94+p*.06})`}}>{children}</div>;
};

const IconCard: React.FC<{label:string; color:string; children:React.ReactNode; delay:number}> = ({label,color,children,delay}) => (
  <Fade delay={delay}>
    <div style={{width:250,height:225,borderRadius:30,background:"rgba(255,255,255,.055)",border:"1px solid rgba(255,255,255,.13)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:18,boxShadow:"0 20px 50px rgba(0,0,0,.18)"}}>
      <div style={{color,display:"grid",placeItems:"center"}}>{children}</div>
      <div style={{fontSize:22,fontWeight:700,color:WHITE}}>{label}</div>
    </div>
  </Fade>
);

const Header: React.FC<{eyebrow:string; title:string; subtitle:string}> = ({eyebrow,title,subtitle}) => (
  <div style={{position:"absolute",top:150,left:80,right:80,textAlign:"center"}}>
    <div style={{fontSize:20,fontWeight:800,letterSpacing:5,color:CYAN}}>{eyebrow}</div>
    <div style={{fontSize:76,fontWeight:900,lineHeight:1.08,marginTop:24,letterSpacing:-2}}>{title}</div>
    <div style={{fontSize:26,color:MUTED,marginTop:22,lineHeight:1.45}}>{subtitle}</div>
  </div>
);

const Intro: React.FC = () => {
  const f=useCurrentFrame();
  const glow=interpolate(f,[0,90,180],[.15,.45,.15],clamp);
  return <AbsoluteFill style={{background:BG,color:WHITE,overflow:"hidden",fontFamily:"Arial, sans-serif"}}>
    <div style={{position:"absolute",width:720,height:720,borderRadius:"50%",background:BLUE,filter:"blur(180px)",opacity:glow,left:180,top:430}}/>
    <Header eyebrow="REMOTION ASSET SYSTEM" title="Visual yang konsisten." subtitle="Tiga sumber aset. Satu bahasa visual. Animasi yang terasa hidup."/>
    <div style={{position:"absolute",top:720,left:65,right:65,display:"flex",justifyContent:"space-between"}}>
      <IconCard label="Lucide" color={CYAN} delay={18}><Camera size={82} strokeWidth={1.7}/></IconCard>
      <IconCard label="unDraw" color={BLUE} delay={38}><Smartphone size={82} strokeWidth={1.7}/></IconCard>
      <IconCard label="Open Peeps" color={VIOLET} delay={58}><Layers size={82} strokeWidth={1.7}/></IconCard>
    </div>
    <div style={{position:"absolute",bottom:210,left:0,right:0,textAlign:"center",fontSize:22,color:MUTED}}>Ikon · Ilustrasi · Karakter</div>
  </AbsoluteFill>;
};

const LucideScene: React.FC = () => {
  const f=useCurrentFrame();
  const draw=interpolate(f,[0,45],[0,1],clamp);
  return <AbsoluteFill style={{background:BG,color:WHITE,fontFamily:"Arial, sans-serif"}}>
    <Header eyebrow="01 / ICON SYSTEM" title="Ikon yang bicara seragam." subtitle="Lucide memberi garis yang konsisten untuk tombol, menu, kamera, file, dan navigasi."/>
    <div style={{position:"absolute",top:680,left:70,right:70,display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:24}}>
      {[
        {Icon:Camera,label:"Kamera",color:CYAN},{Icon:Smartphone,label:"Smartphone",color:BLUE},{Icon:FileText,label:"Dokumen",color:VIOLET},
        {Icon:Play,label:"Putar",color:CYAN},{Icon:Download,label:"Unduh",color:BLUE},{Icon:CheckCircle2,label:"Selesai",color:VIOLET},
      ].map(({Icon,label,color},i)=>{
        const p=spring({frame:f-i*7,fps:30,config:{damping:14}});
        return <div key={String(label)} style={{height:225,borderRadius:28,background:"rgba(255,255,255,.055)",border:"1px solid rgba(255,255,255,.12)",display:"flex",alignItems:"center",justifyContent:"center",gap:20,opacity:p,transform:`translateY(${(1-p)*55}px)`}}>
          <Icon size={68} color={String(color)} strokeWidth={1.8} />
          <span style={{fontSize:23,fontWeight:700}}>{String(label)}</span>
        </div>;
      })}
    </div>
    <div style={{position:"absolute",bottom:245,left:100,right:100,height:8,borderRadius:9,background:"rgba(255,255,255,.1)"}}>
      <div style={{height:"100%",width:`${draw*100}%`,borderRadius:9,background:`linear-gradient(90deg,${BLUE},${CYAN})`}}/>
    </div>
    <div style={{position:"absolute",bottom:180,left:100,right:100,textAlign:"center",fontSize:20,color:MUTED}}>SVG ringan · Warna dan ketebalan garis dapat diatur</div>
  </AbsoluteFill>;
};

const IllustrationScene: React.FC = () => {
  const f=useCurrentFrame();
  const p=spring({frame:f-8,fps:30,config:{damping:15,stiffness:85}});
  const float=Math.sin(f/18)*12;
  return <AbsoluteFill style={{background:"#0B1424",color:WHITE,fontFamily:"Arial, sans-serif",overflow:"hidden"}}>
    <Header eyebrow="02 / VECTOR ILLUSTRATION" title="Satu ilustrasi, banyak cerita." subtitle="Vektor orisinal menjadi placeholder; aset unDraw resmi belum ditambahkan."/>
    <div style={{position:"absolute",left:90,top:620,width:900,height:930,borderRadius:46,background:"linear-gradient(145deg,rgba(110,168,255,.13),rgba(97,228,210,.05))",border:"1px solid rgba(110,168,255,.25)",display:"grid",placeItems:"center",transform:`translateY(${(1-p)*70+float}px) scale(${.92+p*.08})`,opacity:p}}>
      <div style={{textAlign:"center",padding:60}}>
        <div style={{display:"flex",justifyContent:"center",gap:28,alignItems:"center"}}>
          <div style={{width:220,height:380,borderRadius:38,border:"8px solid #DCE8FF",background:"#14243A",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 25px 70px rgba(0,0,0,.4)"}}>
            <div style={{width:145,height:275,borderRadius:20,background:"linear-gradient(160deg,#6EA8FF,#61E4D2)",display:"grid",placeItems:"center",color:"#07101F"}}><Smartphone size={70}/></div>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:24}}>
            <div style={{padding:24,borderRadius:22,background:"rgba(255,255,255,.09)"}}><Layers size={54} color={CYAN}/></div>
            <div style={{padding:24,borderRadius:22,background:"rgba(255,255,255,.09)"}}><Sparkles size={54} color={BLUE}/></div>
          </div>
        </div>
        <div style={{fontSize:32,fontWeight:800,marginTop:48}}>Konsep visual perangkat</div>
        <div style={{fontSize:19,color:MUTED,marginTop:12}}>Ilustrasi vektor orisinal · slot unDraw tersedia</div>
      </div>
    </div>
    <div style={{position:"absolute",bottom:145,left:0,right:0,textAlign:"center",fontSize:19,color:"#F0C78A"}}>Placeholder orisinal. SVG unDraw resmi menunggu unduhan manual dari situsnya.</div>
  </AbsoluteFill>;
};

const CharacterScene: React.FC = () => {
  const f=useCurrentFrame();
  const {fps}=useVideoConfig();
  const enter=spring({frame:f-12,fps,config:{damping:14,stiffness:90}});
  const bubble=interpolate(f,[45,62],[0,1],clamp);
  return <AbsoluteFill style={{background:BG,color:WHITE,fontFamily:"Arial, sans-serif",overflow:"hidden"}}>
    <Header eyebrow="03 / CHARACTER STORYTELLING" title="Karakter membuat cerita terasa dekat." subtitle="Open Peeps memberi tokoh bergaya hand-drawn untuk storyboard, dialog, dan adegan penjelasan."/>
    <div style={{position:"absolute",top:650,left:80,width:510,height:820,borderRadius:40,background:"rgba(165,139,255,.09)",border:"1px solid rgba(165,139,255,.24)",display:"grid",placeItems:"center",transform:`translateY(${(1-enter)*80}px)`,opacity:enter}}>
      <Img src={staticFile("assets/open-peeps.svg")} style={{width:450,height:650,objectFit:"contain",filter:"drop-shadow(0 18px 24px rgba(0,0,0,.25))"}}/>
    </div>
    <div style={{position:"absolute",top:790,left:650,right:70,opacity:bubble,transform:`translateY(${(1-bubble)*25}px)`}}>
      <div style={{padding:34,borderRadius:"32px 32px 32px 8px",background:"#F5F7FF",color:"#17243A",fontSize:28,fontWeight:700,lineHeight:1.35}}>“Ide bagus perlu visual yang bisa menjelaskannya.”</div>
      <div style={{display:"flex",alignItems:"center",gap:14,marginTop:28,color:CYAN,fontSize:22,fontWeight:800}}><MessageCircle size={30}/> Narasi visual</div>
      <div style={{marginTop:54,fontSize:22,color:MUTED,lineHeight:1.6}}>Ekspresi, pose, dan komposisi karakter bisa menjadi bagian dari gerakan — bukan hanya gambar diam.</div>
    </div>
  </AbsoluteFill>;
};

const Finale: React.FC = () => {
  const f=useCurrentFrame();
  const p=spring({frame:f-12,fps:30,config:{damping:15}});
  return <AbsoluteFill style={{background:BG,color:WHITE,fontFamily:"Arial, sans-serif",overflow:"hidden"}}>
    <div style={{position:"absolute",left:0,right:0,top:210,textAlign:"center",fontSize:20,letterSpacing:5,color:CYAN,fontWeight:800}}>ASSET TOOLKIT</div>
    <div style={{position:"absolute",top:300,left:80,right:80,textAlign:"center",fontSize:76,fontWeight:900,lineHeight:1.1}}>Bangun visual.<br/><span style={{color:CYAN}}>Gerakkan ceritanya.</span></div>
    <div style={{position:"absolute",top:790,left:100,right:100,display:"flex",justifyContent:"space-between",opacity:p,transform:`translateY(${(1-p)*50}px)`}}>
      {[{a:"MOTION",b:"Opus Motion",Icon:Layers},{a:"ICONS",b:"Lucide",Icon:Camera},{a:"PEOPLE",b:"Open Peeps",Icon:Sparkles}].map(({a,b,Icon})=><div key={a} style={{width:270,textAlign:"center"}}><Icon size={78} color={CYAN}/><div style={{fontSize:18,color:MUTED,letterSpacing:3,marginTop:25}}>{a}</div><div style={{fontSize:26,fontWeight:800,marginTop:10}}>{b}</div></div>)}
    </div>
    <div style={{position:"absolute",bottom:220,left:100,right:100,textAlign:"center",fontSize:24,color:MUTED}}>Gunakan aset seperlunya. Jaga lisensi. Utamakan cerita.</div>
    <div style={{position:"absolute",bottom:120,left:0,right:0,display:"flex",justifyContent:"center",alignItems:"center",gap:16,color:CYAN,fontSize:21,fontWeight:800}}><WandSparkles size={30}/> REMOTION SMARTPHONE ONLY <ArrowRight size={28}/></div>
  </AbsoluteFill>;
};

const AudioBed: React.FC = () => {
  const frame = useCurrentFrame();
  const musicBase = interpolate(frame, [0, 36, 660, 719], [0, 0.22, 0.22, 0], clamp);
  // Duck the music around every one-shot effect, with short attack and smooth recovery.
  const sfxFrames = [30, 165, 315, 465, 615];
  const duck = sfxFrames.reduce((level, at) => {
    const dip = interpolate(frame, [at - 5, at, at + 8, at + 24], [1, 0.42, 0.42, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return Math.min(level, dip);
  }, 1);
  const voiceDuck = getVoiceDuckFactor(frame, 0);
  const musicVolume = musicBase * duck * voiceDuck;
  return (
    <>
      <Audio name="Background music - Spacy Loop (CC0)" src={staticFile("audio/music/spacy-loop.ogg")} durationInFrames={720} loop volume={musicVolume}/>
      <Audio name="SFX - intro click" src={staticFile("audio/sfx/click.ogg")} from={30} volume={0.38}/>
      <Audio name="SFX - icon reveal" src={staticFile("audio/sfx/glass-chime.ogg")} from={165} volume={0.42}/>
      <Audio name="SFX - device open" src={staticFile("audio/sfx/open.ogg")} from={315} volume={0.38}/>
      <Audio name="SFX - character entrance" src={staticFile("audio/sfx/drop.ogg")} from={465} volume={0.38}/>
      <Audio name="SFX - finale confirmation" src={staticFile("audio/sfx/confirm.ogg")} from={615} volume={0.44}/>
    </>
  );
};

export const AssetShowcase: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={150}><Intro/></Sequence>
    <Sequence from={150} durationInFrames={150}><LucideScene/></Sequence>
    <Sequence from={300} durationInFrames={150}><IllustrationScene/></Sequence>
    <Sequence from={450} durationInFrames={150}><CharacterScene/></Sequence>
    <Sequence from={600} durationInFrames={120}><Finale/></Sequence>
    <AudioBed/>
  </AbsoluteFill>
);
