import React from "react";
import {
  AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import {
  Camera, Smartphone, FileText, Play, CheckCircle2, Layers, Sparkles, MousePointer2,
  MessageCircle, Download, ArrowRight, WandSparkles,
} from "lucide-react";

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
    <div style={{width:205,height:190,borderRadius:28,background:"rgba(255,255,255,.055)",border:"1px solid rgba(255,255,255,.13)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:18,boxShadow:"0 20px 50px rgba(0,0,0,.18)"}}>
      <div style={{color,display:"grid",placeItems:"center"}}>{children}</div>
      <div style={{fontSize:22,fontWeight:700,color:WHITE}}>{label}</div>
    </div>
  </Fade>
);

const Header: React.FC<{eyebrow:string; title:string; subtitle:string}> = ({eyebrow,title,subtitle}) => (
  <div style={{position:"absolute",top:150,left:80,right:80,textAlign:"center"}}>
    <div style={{fontSize:20,fontWeight:800,letterSpacing:5,color:CYAN}}>{eyebrow}</div>
    <div style={{fontSize:68,fontWeight:900,lineHeight:1.08,marginTop:24,letterSpacing:-2}}>{title}</div>
    <div style={{fontSize:26,color:MUTED,marginTop:22,lineHeight:1.45}}>{subtitle}</div>
  </div>
);

const Intro: React.FC = () => {
  const f=useCurrentFrame();
  const glow=interpolate(f,[0,90,180],[.15,.45,.15],clamp);
  return <AbsoluteFill style={{background:BG,color:WHITE,overflow:"hidden",fontFamily:"Arial, sans-serif"}}>
    <div style={{position:"absolute",width:720,height:720,borderRadius:"50%",background:BLUE,filter:"blur(180px)",opacity:glow,left:180,top:430}}/>
    <Header eyebrow="REMOTION ASSET SYSTEM" title="Visual yang konsisten." subtitle="Tiga sumber aset. Satu bahasa visual. Animasi yang terasa hidup."/>
    <div style={{position:"absolute",top:690,left:80,right:80,display:"flex",justifyContent:"space-between"}}>
      <IconCard label="Lucide" color={CYAN} delay={18}><Camera size={68} strokeWidth={1.7}/></IconCard>
      <IconCard label="unDraw" color={BLUE} delay={38}><Smartphone size={68} strokeWidth={1.7}/></IconCard>
      <IconCard label="Open Peeps" color={VIOLET} delay={58}><Layers size={68} strokeWidth={1.7}/></IconCard>
    </div>
    <div style={{position:"absolute",bottom:210,left:0,right:0,textAlign:"center",fontSize:22,color:MUTED}}>Ikon · Ilustrasi · Karakter</div>
  </AbsoluteFill>;
};

const LucideScene: React.FC = () => {
  const f=useCurrentFrame();
  const draw=interpolate(f,[0,45],[0,1],clamp);
  return <AbsoluteFill style={{background:BG,color:WHITE,fontFamily:"Arial, sans-serif"}}>
    <Header eyebrow="01 / ICON SYSTEM" title="Ikon yang bicara seragam." subtitle="Lucide memberi garis yang konsisten untuk tombol, menu, kamera, file, dan navigasi."/>
    <div style={{position:"absolute",top:650,left:90,right:90,display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:24}}>
      {[
        {Icon:Camera,label:"Kamera",color:CYAN},{Icon:Smartphone,label:"Smartphone",color:BLUE},{Icon:FileText,label:"Dokumen",color:VIOLET},
        {Icon:Play,label:"Putar",color:CYAN},{Icon:Download,label:"Unduh",color:BLUE},{Icon:CheckCircle2,label:"Selesai",color:VIOLET},
      ].map(({Icon,label,color},i)=>{
        const p=spring({frame:f-i*7,fps:30,config:{damping:14}});
        return <div key={String(label)} style={{height:190,borderRadius:26,background:"rgba(255,255,255,.055)",border:"1px solid rgba(255,255,255,.12)",display:"flex",alignItems:"center",justifyContent:"center",gap:20,opacity:p,transform:`translateY(${(1-p)*55}px)`}}>
          <Icon size={58} color={String(color)} strokeWidth={1.8} />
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
    <Header eyebrow="02 / VECTOR ILLUSTRATION" title="Satu ilustrasi, banyak cerita." subtitle="unDraw cocok untuk konsep teknologi, perangkat, aktivitas, dan onboarding."/>
    <div style={{position:"absolute",left:140,top:650,width:800,height:780,borderRadius:46,background:"linear-gradient(145deg,rgba(110,168,255,.13),rgba(97,228,210,.05))",border:"1px solid rgba(110,168,255,.25)",display:"grid",placeItems:"center",transform:`translateY(${(1-p)*70+float}px) scale(${.92+p*.08})`,opacity:p}}>
      <div style={{textAlign:"center",padding:60}}>
        <div style={{display:"flex",justifyContent:"center",gap:28,alignItems:"center"}}>
          <div style={{width:190,height:330,borderRadius:34,border:"8px solid #DCE8FF",background:"#14243A",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 25px 70px rgba(0,0,0,.4)"}}>
            <div style={{width:120,height:230,borderRadius:18,background:"linear-gradient(160deg,#6EA8FF,#61E4D2)",display:"grid",placeItems:"center",color:"#07101F"}}><Smartphone size={70}/></div>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:24}}>
            <div style={{padding:24,borderRadius:22,background:"rgba(255,255,255,.09)"}}><Layers size={54} color={CYAN}/></div>
            <div style={{padding:24,borderRadius:22,background:"rgba(255,255,255,.09)"}}><Sparkles size={54} color={BLUE}/></div>
          </div>
        </div>
        <div style={{fontSize:28,fontWeight:800,marginTop:42}}>Konsep visual perangkat</div>
        <div style={{fontSize:19,color:MUTED,marginTop:12}}>Slot ilustrasi unDraw lokal disiapkan di public/assets/undraw</div>
      </div>
    </div>
    <div style={{position:"absolute",bottom:145,left:0,right:0,textAlign:"center",fontSize:19,color:"#F0C78A"}}>Catatan: SVG unDraw final ditambahkan setelah diunduh manual dari situs resminya.</div>
  </AbsoluteFill>;
};

const CharacterScene: React.FC = () => {
  const f=useCurrentFrame();
  const {fps}=useVideoConfig();
  const enter=spring({frame:f-12,fps,config:{damping:14,stiffness:90}});
  const bubble=interpolate(f,[45,62],[0,1],clamp);
  return <AbsoluteFill style={{background:BG,color:WHITE,fontFamily:"Arial, sans-serif",overflow:"hidden"}}>
    <Header eyebrow="03 / CHARACTER STORYTELLING" title="Karakter membuat cerita terasa dekat." subtitle="Open Peeps memberi tokoh bergaya hand-drawn untuk storyboard, dialog, dan adegan penjelasan."/>
    <div style={{position:"absolute",top:650,left:105,width:470,height:720,borderRadius:40,background:"rgba(165,139,255,.09)",border:"1px solid rgba(165,139,255,.24)",display:"grid",placeItems:"center",transform:`translateY(${(1-enter)*80}px)`,opacity:enter}}>
      <Img src={staticFile("assets/open-peeps.svg")} style={{width:390,height:560,objectFit:"contain",filter:"drop-shadow(0 18px 24px rgba(0,0,0,.25))"}}/>
    </div>
    <div style={{position:"absolute",top:770,left:600,right:80,opacity:bubble,transform:`translateY(${(1-bubble)*25}px)`}}>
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
    <div style={{position:"absolute",top:760,left:120,right:120,display:"flex",justifyContent:"space-between",opacity:p,transform:`translateY(${(1-p)*50}px)`}}>
      {[{a:"MOTION",b:"Opus Motion",Icon:Layers},{a:"ICONS",b:"Lucide",Icon:Camera},{a:"PEOPLE",b:"Open Peeps",Icon:Sparkles}].map(({a,b,Icon})=><div key={a} style={{width:250,textAlign:"center"}}><Icon size={64} color={CYAN}/><div style={{fontSize:18,color:MUTED,letterSpacing:3,marginTop:25}}>{a}</div><div style={{fontSize:26,fontWeight:800,marginTop:10}}>{b}</div></div>)}
    </div>
    <div style={{position:"absolute",bottom:220,left:100,right:100,textAlign:"center",fontSize:24,color:MUTED}}>Gunakan aset seperlunya. Jaga lisensi. Utamakan cerita.</div>
    <div style={{position:"absolute",bottom:120,left:0,right:0,display:"flex",justifyContent:"center",alignItems:"center",gap:16,color:CYAN,fontSize:21,fontWeight:800}}><WandSparkles size={30}/> REMOTION SMARTPHONE ONLY <ArrowRight size={28}/></div>
  </AbsoluteFill>;
};

export const AssetShowcase: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={150}><Intro/></Sequence>
    <Sequence from={150} durationInFrames={150}><LucideScene/></Sequence>
    <Sequence from={300} durationInFrames={150}><IllustrationScene/></Sequence>
    <Sequence from={450} durationInFrames={150}><CharacterScene/></Sequence>
    <Sequence from={600} durationInFrames={120}><Finale/></Sequence>
  </AbsoluteFill>
);
