import React from "react";
import {Audio} from "@remotion/media";
import {AssetShowcase} from "./AssetShowcase";
import {CaptionTrack} from "./CaptionTrack";
import {
  CaptionCleanProof,
  CaptionEditorialProof,
  CaptionKaraokeProof,
  CaptionPopProof,
} from "./CaptionStyleProof";
import {getVoiceDuckFactor} from "./audio-ducking";
import {lineDrawOn, maskRiseTitle, numberCounter, smsThread} from "./opus-motion";

import {
  AbsoluteFill,
  Composition,
  staticFile,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const C = {
  bg: "#070B16",
  panel: "#10192B",
  panel2: "#17243A",
  white: "#F5F7FF",
  muted: "#9BAAC4",
  blue: "#6EA8FF",
  cyan: "#61E4D2",
  violet: "#A58BFF",
  line: "rgba(159,184,224,.18)",
};

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const Glow: React.FC<{x:number;y:number;size:number;color:string;opacity?:number}> = ({x,y,size,color,opacity=0.22}) => (
  <div style={{position:"absolute",left:x,top:y,width:size,height:size,borderRadius:"50%",background:color,filter:"blur(90px)",opacity}}/>
);

const Eyebrow: React.FC<{children:React.ReactNode}> = ({children}) => (
  <div style={{fontSize:22,fontWeight:700,letterSpacing:5,color:C.cyan,textTransform:"uppercase"}}>{children}</div>
);

const Phone: React.FC<{frame:number}> = ({frame}) => {
  const enter=spring({frame:frame-90,fps:30,config:{damping:15,stiffness:95}});
  const tap=interpolate(frame,[218,224,230],[1,0.9,1],clamp);
  const screenShift=interpolate(frame,[260,292],[0,-100],clamp);
  return (
    <div style={{position:"absolute",left:250,top:360,width:580,height:1110,transform:`translateY(${(1-enter)*900}px) rotate(${(1-enter)*12}deg) scale(${0.88+enter*0.12})`,opacity:enter}}>
      <div style={{position:"absolute",inset:0,borderRadius:88,background:"linear-gradient(145deg,#52627D,#111827 24%,#02040A 70%,#56647D)",padding:13,boxShadow:"0 55px 110px rgba(0,0,0,.65),0 0 0 2px rgba(255,255,255,.18)"}}>
        <div style={{height:"100%",borderRadius:76,overflow:"hidden",background:"#F4F7FC",position:"relative",color:"#172033"}}>
          <div style={{height:48,background:"#F4F7FC",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 34px",fontSize:17,fontWeight:800}}>
            <span>09:41</span><span>●  ▰  ▮</span>
          </div>
          <div style={{position:"absolute",top:10,left:"50%",transform:"translateX(-50%)",width:118,height:28,borderRadius:20,background:"#080B12",zIndex:3}}/>
          <div style={{padding:"28px 32px",transform:`translateY(${screenShift}px)`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div><div style={{fontSize:18,color:"#718096"}}>Selamat datang</div><div style={{fontSize:34,fontWeight:900,marginTop:4}}>Remotion Lab</div></div>
              <div style={{width:54,height:54,borderRadius:18,background:"#DCEAFF",display:"grid",placeItems:"center",fontSize:26}}>✦</div>
            </div>
            <div style={{marginTop:34,padding:26,borderRadius:28,background:"linear-gradient(135deg,#2463D8,#6A8FFF)",color:"white",boxShadow:"0 18px 35px rgba(49,100,220,.25)"}}>
              <div style={{fontSize:17,opacity:.8}}>PROYEK VIDEO</div>
              <div style={{fontSize:31,fontWeight:900,marginTop:10}}>Ide jadi gerak.</div>
              <div style={{fontSize:18,marginTop:8,opacity:.85}}>Buat animasi langsung dari kode.</div>
              <div style={{height:9,background:"rgba(255,255,255,.25)",borderRadius:9,marginTop:24}}><div style={{height:"100%",width:"72%",background:"white",borderRadius:9}}/></div>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:34,alignItems:"center"}}><b style={{fontSize:25}}>Mulai belajar</b><span style={{fontSize:17,color:"#477CE4"}}>Lihat semua →</span></div>
            {["Buat komposisi","Atur animasi","Render video"].map((t,i)=>(
              <div key={t} style={{display:"flex",alignItems:"center",gap:18,marginTop:22,padding:20,borderRadius:22,background:"white",boxShadow:"0 8px 24px rgba(30,50,90,.07)"}}>
                <div style={{width:56,height:56,borderRadius:18,background:["#E3EDFF","#E2FAF5","#F0E9FF"][i],display:"grid",placeItems:"center",fontSize:26,color:["#3977E7","#159E87","#8465E8"][i]}}>{["▧","✣","▶"][i]}</div>
                <div><div style={{fontSize:21,fontWeight:800}}>{t}</div><div style={{fontSize:16,color:"#8793A8",marginTop:4}}>Langkah {i+1} · 2 menit</div></div>
                <div style={{marginLeft:"auto",fontSize:24,color:"#9AA7BA"}}>›</div>
              </div>
            ))}
          </div>
          <div style={{position:"absolute",bottom:0,left:0,right:0,height:92,background:"rgba(255,255,255,.96)",borderTop:"1px solid #E7ECF4",display:"flex",justifyContent:"space-around",alignItems:"center",fontSize:25,color:"#527FDF"}}><span>⌂</span><span style={{color:"#A2ACBC"}}>▤</span><span style={{color:"#A2ACBC"}}>◉</span><span style={{color:"#A2ACBC"}}>⚙</span></div>
        </div>
      </div>
      <div style={{position:"absolute",right:-40,top:interpolate(frame,[218,228],[500,720],clamp),opacity:interpolate(frame,[218,228,244],[0,1,0],clamp),width:90,height:90,borderRadius:"50%",border:"3px solid rgba(97,228,210,.9)",boxShadow:"0 0 0 18px rgba(97,228,210,.12)"}}/>
      <div style={{position:"absolute",right:-160,top:700,opacity:interpolate(frame,[250,262,290],[0,1,1],clamp),padding:"18px 24px",borderRadius:18,background:"#13253A",border:"1px solid rgba(97,228,210,.5)",color:C.cyan,fontSize:20,fontWeight:800}}>TAP  ✓</div>
    </div>
  );
};

const MainScene: React.FC = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const titleIn=spring({frame:frame-8,fps,config:{damping:14,stiffness:100}});
  const subIn=spring({frame:frame-35,fps,config:{damping:18}});
  const section2=interpolate(frame,[82,112],[0,1],clamp);
  const section3=interpolate(frame,[330,365],[0,1],clamp);
  const drift=Math.sin(frame/24)*18;
  const bars=[0,1,2,3,4,5,6,7];
  return (
    <AbsoluteFill style={{background:C.bg,color:C.white,fontFamily:"Arial, Helvetica, sans-serif",overflow:"hidden"}}>
      <Glow x={-180} y={80} size={650} color="#245CCB"/>
      <Glow x={650} y={800} size={560} color="#1A9D9B" opacity={.16}/>
      <div style={{position:"absolute",inset:0,opacity:.12,backgroundImage:"linear-gradient(rgba(132,165,220,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(132,165,220,.18) 1px,transparent 1px)",backgroundSize:"72px 72px",maskImage:"linear-gradient(to bottom,black,transparent 90%)"}}/>
      <div style={{position:"absolute",top:70,left:76,right:76,display:"flex",justifyContent:"space-between",alignItems:"center",zIndex:10}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}><div style={{width:42,height:42,borderRadius:13,background:"linear-gradient(135deg,#6EA8FF,#61E4D2)",display:"grid",placeItems:"center",color:"#07101F",fontWeight:900,fontSize:24}}>M</div><span style={{fontSize:19,fontWeight:800,letterSpacing:3}}>YOUBELLKEY <span style={{color:C.muted,fontWeight:400}}>/ MOTION LAB</span></span></div>
        <div style={{fontSize:18,color:C.muted,letterSpacing:2}}>01 — 03</div>
      </div>
      <div style={{position:"absolute",left:84,top:370,width:900,opacity:1-section2,transform:`translateY(${(1-titleIn)*70}px)`}}>
        <Eyebrow>BUAT VIDEO DARI SMARTPHONE</Eyebrow>
        <div style={{fontSize:112,fontWeight:900,lineHeight:.98,letterSpacing:-5,marginTop:34}}>
          Ide hebat<br/>butuh <span style={{background:"linear-gradient(90deg,#6EA8FF,#61E4D2)",backgroundClip:"text",color:"transparent"}}>gerakan.</span>
        </div>
        <div style={{fontSize:31,color:C.muted,marginTop:34,opacity:subIn,maxWidth:770,lineHeight:1.45}}>Kenali cara kerja Remotion — ubah kode menjadi motion graphic yang hidup.</div>
        <div style={{display:"flex",gap:14,marginTop:58,opacity:subIn}}>
          {["Kinetic type","Animasi UI","Render MP4"].map((v,i)=><div key={v} style={{padding:"15px 21px",borderRadius:30,border:`1px solid ${C.line}`,background:"rgba(255,255,255,.04)",fontSize:19,color:[C.blue,C.cyan,C.violet][i]}}>{v}</div>)}
        </div>
      </div>
      <div style={{position:"absolute",left:84,top:320,opacity:section2,transform:`translateX(${(1-section2)*-90}px)`}}>
        <Eyebrow>LANGKAH 02 / LIHAT HASILNYA</Eyebrow>
        <div style={{fontSize:54,fontWeight:900,marginTop:22}}>Bukan sekadar slide.</div>
        <div style={{fontSize:26,color:C.muted,marginTop:12}}>Setiap sentuhan bisa menjadi adegan.</div>
      </div>
      <Phone frame={frame}/>
      <div style={{position:"absolute",left:82,bottom:205,opacity:section2*(1-section3),transform:`translateY(${(1-section2)*35}px)`}}>
        <div style={{fontSize:19,color:C.muted,letterSpacing:3}}>DARI KODE MENJADI VIDEO</div>
        <div style={{fontSize:29,fontWeight:800,marginTop:12}}>Desain · Animasi · Render</div>
      </div>
      <div style={{position:"absolute",left:84,right:84,top:620,opacity:section3,transform:`translateY(${(1-section3)*70}px)`,textAlign:"center"}}>
        <Eyebrow>SIAP MEMULAI?</Eyebrow>
        <div style={{fontSize:100,fontWeight:900,lineHeight:1.02,marginTop:28}}>Buat sesuatu<br/><span style={{color:C.cyan}}>yang bergerak.</span></div>
        <div style={{fontSize:28,color:C.muted,marginTop:32}}>Remotion · React · Imajinasi tanpa batas</div>
        <div style={{display:"flex",justifyContent:"center",gap:12,marginTop:62}}>
          {bars.map((b)=><div key={b} style={{width:8,height:interpolate(frame,[365+b*3,380+b*3,395+b*3],[12,64,12],{...clamp,easing:Easing.inOut(Easing.quad)}),borderRadius:9,background:b%2?C.blue:C.cyan}}/>)}
        </div>
      </div>
      <div style={{position:"absolute",bottom:70,left:84,right:84,display:"flex",justifyContent:"space-between",alignItems:"center",color:C.muted,fontSize:17,letterSpacing:2}}>
        <span>REMOTION SMARTPHONE ONLY</span>
        <div style={{height:3,width:260,background:"rgba(255,255,255,.12)",borderRadius:4,overflow:"hidden"}}><div style={{height:"100%",width:`${(frame/450)*100}%`,background:C.cyan}}/></div>
        <span>2026</span>
      </div>
      <div style={{position:"absolute",right:90,top:300,width:130,height:130,border:"1px solid rgba(110,168,255,.35)",borderRadius:36,transform:`rotate(${frame*.35}deg) translateY(${drift}px)`,opacity:.55}}/>
      <div style={{position:"absolute",left:80,top:950,width:24,height:24,borderRadius:"50%",background:C.cyan,boxShadow:"0 0 35px #61E4D2",opacity:.8}}/>
    </AbsoluteFill>
  );
};


const OpusProofScene: React.FC = () => (
  <AbsoluteFill style={{background:"#070B16",color:"#F5F7FF",fontFamily:"Arial, Helvetica, sans-serif"}}>
    <Sequence from={0} durationInFrames={135}>
      <maskRiseTitle.component
        {...maskRiseTitle.defaultProps}
        variant="chapter"
        chapter={{number:"01",title:"KODE JADI GERAK",subtitle:"Setiap frame punya peran."}}
        fromChapter={null}
        startFrame={7}
        background="#070B16"
        ink="#F5F7FF"
        accent="#61E4D2"
        muted="#9BAAC4"
        backdrop="ink"
        cropMarks={false}
        progressRule={false}
        exit={false}
      />
    </Sequence>
    <Sequence from={135} durationInFrames={165}>
      <lineDrawOn.component
        {...lineDrawOn.defaultProps}
        paths={[
          "M 70 210 L 270 210 L 270 470 L 70 470 Z",
          "M 95 245 L 245 245 L 245 420 L 95 420 Z",
          "M 145 225 L 195 225",
          "M 145 440 L 195 440",
          "M 270 340 L 360 340",
          "M 340 320 L 360 340 L 340 360",
          "M 365 150 L 635 150 L 635 500 L 365 500 Z",
          "M 405 205 L 595 205",
          "M 405 250 L 560 250",
          "M 405 285 L 575 285",
          "M 405 320 L 540 320",
          "M 405 390 L 595 390",
          "M 405 430 L 520 430",
          "M 500 150 L 500 110 L 570 110",
          "M 635 340 L 725 340",
          "M 705 320 L 725 340 L 705 360",
          "M 730 210 L 930 210 L 930 470 L 730 470 Z",
          "M 765 255 L 895 255 L 895 345 L 765 345 Z",
          "M 765 375 L 895 375",
          "M 765 405 L 865 405",
          "M 760 160 L 900 160",
          "M 795 145 L 865 145"
        ]}
        groups={[0,1,1,1,2,2,0,1,1,1,1,1,1,2,2,2,0,1,1,1,2,2]}
        highlightGroups={[1,2]}
        background="#0A1627"
        strokeColor="#DCE8FF"
        highlightColor="#61E4D2"
        caption="ALUR VIDEO"
        surface="blueprint"
        grid={true}
        margin={0.16}
        drawFrames={12}
        stagger={3}
        pen={true}
      />
      <AbsoluteFill style={{pointerEvents:"none"}}>
        <div style={{position:"absolute",top:560,left:80,right:80,textAlign:"center",fontSize:24,fontWeight:800,letterSpacing:4,color:"#61E4D2"}}>TIGA TAHAP PRODUKSI VIDEO</div>
        <div style={{position:"absolute",top:675,left:35,width:270,textAlign:"center",fontSize:20,fontWeight:800,letterSpacing:2,color:"#61E4D2"}}>01 · INPUT</div>
        <div style={{position:"absolute",top:615,left:350,width:380,textAlign:"center",fontSize:20,fontWeight:800,letterSpacing:2,color:"#61E4D2"}}>02 · KOMPOSISI</div>
        <div style={{position:"absolute",top:675,right:35,width:270,textAlign:"center",fontSize:20,fontWeight:800,letterSpacing:2,color:"#61E4D2"}}>03 · OUTPUT</div>
      </AbsoluteFill>
    </Sequence>
    <Sequence from={300} durationInFrames={135}>
      <numberCounter.component
        {...numberCounter.defaultProps}
        keyframes={[[0,0],[18,0],[88,4],[135,4]]}
        mode="roll"
        label="KOMPONEN OPUS"
        unit=""
        readouts={[]}
        backdrop="ink"
        linkBackdrop={false}
        size={210}
        labelSize={32}
        separator=""
        numberColor="#F5F7FF"
        labelColor="#61E4D2"
        accent="#61E4D2"
      />
    </Sequence>
    <Sequence from={435} durationInFrames={210}>
      <smsThread.component
        {...smsThread.defaultProps}
        messages={[
          {text:"Notifikasi masuk",from:"alert"},
          {text:"Halo! Ada yang bisa saya bantu?",from:"us",tag:"Dibalas otomatis"},
          {text:"Saya ingin membuat video dari HP.",from:"them"},
          {text:"Bisa. Kita susun adegan, lalu render.",from:"us"}
        ]}
        start={15}
        stagger={28}
        typing={12}
        contact="Remotion Assistant"
        contactSub="Aktif sekarang"
        kicker="KOMPONEN UI"
        title={"Tampilan\nseperti aplikasi"}
        subtitle="Percakapan juga bisa dianimasikan."
        badge="Pesan terkirim"
        badgeAt={155}
        background="#07111F"
        paper="#F5F7FF"
        screen="#F5F7FC"
        ink="#14243A"
        accent="#FF8A5B"
        mint="#61E4D2"
        grain={0.025}
      />
    </Sequence>
  </AbsoluteFill>
);

const OpusAudioBed: React.FC = () => {
  const frame = useCurrentFrame();
  const musicBase = interpolate(frame, [0, 24, 741, 764], [0, 0.22, 0.22, 0], clamp);
  const cues = [25, 150, 315, 450, 620];
  const sfxDuck = cues.reduce((level, at) => Math.min(level, interpolate(
    frame,
    [at - 5, at, at + 8, at + 24],
    [1, 0.42, 0.42, 1],
    clamp,
  )), 1);
  const voiceDuck = getVoiceDuckFactor(frame, 720);
  return (
    <>
      <Audio name="Opus music bed" src={staticFile("audio/music/spacy-loop.ogg")} durationInFrames={765} loop volume={musicBase * sfxDuck * voiceDuck}/>
      <Audio name="Opus chapter cue" src={staticFile("audio/sfx/click.ogg")} from={25} volume={0.32}/>
      <Audio name="Opus diagram cue" src={staticFile("audio/sfx/glass-chime.ogg")} from={150} volume={0.34}/>
      <Audio name="Opus counter cue" src={staticFile("audio/sfx/open.ogg")} from={315} volume={0.30}/>
      <Audio name="Opus chat cue" src={staticFile("audio/sfx/drop.ogg")} from={450} volume={0.30}/>
      <Audio name="Opus finish cue" src={staticFile("audio/sfx/confirm.ogg")} from={620} volume={0.34}/>
    </>
  );
};

const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = spring({frame: frame - 4, fps: 30, config: {damping: 18, stiffness: 95}});
  const opacity = interpolate(frame, [0, 10, 110, 120], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{background: C.bg, alignItems: "center", justifyContent: "center", fontFamily: "Arial, Helvetica, sans-serif"}}>
      <Glow x={-100} y={300} size={800} color={C.blue} opacity={0.12}/>
      <Glow x={600} y={900} size={700} color={C.cyan} opacity={0.10}/>
      <div style={{opacity, transform: `translateY(${(1 - enter) * 48}px)`, textAlign: "center", padding: "0 70px"}}>
        <Eyebrow>SELESAI DIPRODUKSI</Eyebrow>
        <div style={{marginTop: 32, fontSize: 74, lineHeight: 1.1, fontWeight: 900, letterSpacing: -2, color: C.white}}>
          Remotion<br/>Smartphone Only
        </div>
        <div style={{marginTop: 32, fontSize: 30, lineHeight: 1.45, color: C.muted}}>
          Dari ide menjadi motion graphic.
        </div>
        <div style={{marginTop: 48, display: "inline-block", padding: "16px 28px", borderRadius: 999, background: "rgba(97,228,210,.12)", border: "1px solid rgba(97,228,210,.45)", color: C.cyan, fontSize: 22, fontWeight: 800, letterSpacing: 2}}>
          IDE → VIDEO
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MainShowcase: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={720}>
      <AssetShowcase/>
    </Sequence>
    <Sequence from={720} durationInFrames={765}>
      <OpusProofScene/>
      <OpusAudioBed/>
    </Sequence>
    <Sequence from={1365} durationInFrames={120}>
      <OutroScene/>
    </Sequence>
    {/* Gemini is the current production voice; Edge remains an isolated test/fallback provider. */}
    <Audio
      name="Indonesian narration - Gemini TTS"
      src={staticFile("audio/narration/main-id.gemini.wav")}
      volume={0.95}
    />
    <CaptionTrack/>
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Main" component={MainShowcase} durationInFrames={1485} fps={30} width={1080} height={1920}/>
    <Composition id="OpusProof" component={OpusProofScene} durationInFrames={645} fps={30} width={1080} height={1920}/>
    <Composition id="ManualProof" component={MainScene} durationInFrames={450} fps={30} width={1080} height={1920}/>
    <Composition id="CaptionCleanProof" component={CaptionCleanProof} durationInFrames={1485} fps={30} width={1080} height={1920}/>
    <Composition id="CaptionKaraokeProof" component={CaptionKaraokeProof} durationInFrames={1485} fps={30} width={1080} height={1920}/>
    <Composition id="CaptionPopProof" component={CaptionPopProof} durationInFrames={1485} fps={30} width={1080} height={1920}/>
    <Composition id="CaptionEditorialProof" component={CaptionEditorialProof} durationInFrames={1485} fps={30} width={1080} height={1920}/>
  </>
);
