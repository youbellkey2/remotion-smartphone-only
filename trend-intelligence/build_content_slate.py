#!/usr/bin/env python3
"""Daily trend-to-content pipeline. Model-assisted when EDITORIAL_API_KEY is configured."""
import json, os, re, urllib.request, urllib.error
from pathlib import Path
from datetime import date

OUT=Path("trend-intelligence/output")
TODAY=date.today().isoformat()
MIN_SCORE=int(os.getenv("MIN_VIRAL_SCORE","62"))
MAX_CONCEPTS=int(os.getenv("TARGET_CONCEPTS_MAX","5"))

def urls(text):
    return list(dict.fromkeys(x.rstrip(".,;:") for x in re.findall(r"https?://[^\s)>\]]+",text)))[:12]

def extract(text):
    lines=text.splitlines(); rows=[]; heads=[]
    for i,line in enumerate(lines):
        m=re.match(r"^#{2,4}\s+(.{4,})",line.strip())
        if m and m.group(1).strip().lower() not in {"trends","top trends","summary","sources","coverage"}:
            heads.append((i,m.group(1).strip(" #*_")))
    for n,(i,title) in enumerate(heads):
        end=heads[n+1][0] if n+1<len(heads) else min(len(lines),i+20)
        rows.append({"title":title,"context":"\n".join(lines[i:min(end,i+18)])[:4500]})
    if not rows:
        for i,line in enumerate(lines):
            if re.match(r"^\s*(?:[-*+]|\d+[.)])\s+\S",line):
                title=re.sub(r"^\s*(?:[-*+]|\d+[.)])\s+","",line).strip()
                if len(title)>12 and "http" not in title:
                    rows.append({"title":title,"context":"\n".join(lines[i:i+8])[:2500]})
    seen=set(); result=[]
    for x in rows:
        k=re.sub(r"[^a-z0-9]","",x["title"].lower())
        if k and k not in seen: seen.add(k); result.append(x)
    return result[:12]

def reachable(url):
    try:
        req=urllib.request.Request(url,headers={"User-Agent":"Youbellkey-TrendIntelligence/1.0"})
        with urllib.request.urlopen(req,timeout=10) as r: return {"url":url,"http_status":r.status,"reachable":200<=r.status<400}
    except urllib.error.HTTPError as e: return {"url":url,"http_status":e.code,"reachable":False}
    except Exception as e: return {"url":url,"http_status":None,"reachable":False,"note":type(e).__name__}

def call_model(candidates):
    key=os.getenv("EDITORIAL_API_KEY")
    if not key: return None
    base=os.getenv("EDITORIAL_API_BASE","https://api.openai.com/v1").rstrip("/")
    model=os.getenv("EDITORIAL_MODEL","").strip()
    if not model: raise RuntimeError("Set EDITORIAL_MODEL in Actions Variables.")
    prompt=f"""Tanggal {TODAY}. Audiens Indonesia: pemula-menengah yang tertarik AI tools praktis, open-source, coding agents, local AI, AI video dan creator automation.
Pilih maksimal {MAX_CONCEPTS} konsep terbaik dari kandidat ini. Boleh kurang dari 3 jika bukti lemah.
Kandidat + hasil pemeriksaan URL (reachable bukan bukti kebenaran):
{json.dumps(candidates,ensure_ascii=False)}
FACT CHECK: utamakan release note, dokumentasi/repo resmi, paper atau advisory. Status VERIFIED hanya jika sumber primer langsung mendukung klaim. Bedakan fakta, klaim vendor dan hal belum terbukti. Cantumkan hanya URL yang diberikan; jangan mengarang sumber.
VIRAL SCORE 0-100: freshness 20, audience_fit 20, visual_demo 20, story_tension 15, evidence 15, clarity 10. Ini prioritas editorial, bukan prediksi views.
Hanya PRODUCE jika skor >= {MIN_SCORE} dan bukti cukup; selebihnya HOLD. Jangan pernah memaksa jumlah.
Keluarkan object JSON dengan key selection_notes dan concepts. Setiap konsep wajib punya topic, angle, fact_check (status VERIFIED/PARTIALLY_VERIFIED/UNVERIFIED, verified_facts, unverified_claims, primary_sources berisi title/url/supports, publish_caveats), viral_score (total, breakdown enam dimensi, reason, decision PRODUCE/HOLD), script (duration_seconds, hook, voiceover array, cta, caption), storyboard array 5-8 beat (time, visual, motion, on_screen_text, asset_needed), production_status READY_FOR_HUMAN_REVIEW atau HOLD_FOR_VERIFICATION.
Script natural Indonesian 30-45 detik. Jangan klaim pernah menguji. Jangan mengarang metrics, harga, tanggal, lisensi, fitur, kompatibilitas atau URL. Hindari detail eksploit keamanan. Storyboard harus memakai visual nyata seperti screen recording, repo, output atau diagram."""
    payload={"model":model,"temperature":0.3,"response_format":{"type":"json_object"},"messages":[
      {"role":"system","content":"You are a rigorous Indonesian technology editor for Youbellkey Lab. Discovery signals are leads, not facts. Never invent facts, tests, metrics, prices, dates, licenses, features, quotes or URLs. Return JSON only."},
      {"role":"user","content":prompt}]}
    req=urllib.request.Request(base+"/chat/completions",data=json.dumps(payload).encode(),headers={"Authorization":"Bearer "+key,"Content-Type":"application/json"},method="POST")
    with urllib.request.urlopen(req,timeout=120) as r: data=json.loads(r.read().decode())
    return json.loads(data["choices"][0]["message"]["content"])

def fallback(c):
    title=c["title"]
    return {"topic":title,"angle":"Periksa apa yang benar-benar diumumkan sebelum ikut menyebarkan klaim.","fact_check":{"status":"UNVERIFIED","verified_facts":[],"unverified_claims":["Tanggal rilis, fitur, lisensi, harga, kompatibilitas dan klaim performa belum diverifikasi."],"primary_sources":[],"publish_caveats":["Draft otomatis tanpa model editorial; wajib verifikasi manual."]},"viral_score":{"total":0,"breakdown":{"freshness":0,"audience_fit":0,"visual_demo":0,"story_tension":0,"evidence":0,"clarity":0},"decision":"HOLD","reason":"Belum ada penilaian editorial berbasis model."},"script":{"duration_seconds":35,"hook":f"Ada pembahasan baru soal {title}, tapi apa yang sudah terbukti?","voiceover":[f"Topik yang sedang ramai dibicarakan adalah {title}.","Sebelum menyimpulkan, kita perlu cek sumber resmi dan tanggal informasinya.","Fitur, lisensi, harga dan batasannya harus dibuktikan dulu.","Setelah itu baru layak dibuat demo yang bisa diulang."],"cta":"Simpan dulu; konten demo menyusul setelah verifikasi."},"storyboard":[{"time":"0-3s","visual":f"Judul {title} dengan label sedang diverifikasi","motion":"Push-in dan highlight kata kunci","on_screen_text":"Sedang diverifikasi","asset_needed":"Judul + sumber asli"},{"time":"3-10s","visual":"Buka situs resmi atau repository","motion":"Screen crop dan cursor focus","on_screen_text":"Apa sumbernya?","asset_needed":"Rekaman layar sumber primer"},{"time":"10-23s","visual":"Bandingkan klaim dengan dokumentasi","motion":"Split screen claim vs evidence","on_screen_text":"Klaim bukan bukti","asset_needed":"Dokumentasi resmi"},{"time":"23-35s","visual":"Tampilkan checklist verifikasi","motion":"Checklist reveal","on_screen_text":"Verifikasi sebelum rekomendasi","asset_needed":"Motion checklist"}],"production_status":"HOLD_FOR_VERIFICATION"}

def main():
    OUT.mkdir(parents=True,exist_ok=True)
    files=[p for p in OUT.glob("*.md") if p.name!="daily-content-slate.md"]
    if not files: raise SystemExit("No discovery markdown report found.")
    report=max(files,key=lambda p:p.stat().st_mtime)
    rows=extract(report.read_text(encoding="utf-8",errors="replace"))
    if not rows: raise SystemExit("No candidate trends could be extracted.")
    for c in rows: c["url_checks"]=[reachable(u) for u in urls(c["context"])]
    result=call_model(rows)
    mode="MODEL_ASSISTED" if result is not None else "SAFE_FALLBACK_NO_EDITORIAL_API"
    if result is None:
        result={"selection_notes":"API editorial belum dikonfigurasi. Ini hanya kerangka draft; tidak ada fakta yang dinyatakan terverifikasi dan semua skor 0.","concepts":[fallback(c) for c in rows[:MAX_CONCEPTS]]}
    concepts=result.get("concepts",[])
    if mode=="MODEL_ASSISTED":
        concepts=[x for x in concepts if isinstance(x.get("viral_score",{}).get("total"),(int,float)) and x["viral_score"]["total"]>=MIN_SCORE and x["viral_score"].get("decision")=="PRODUCE"][:MAX_CONCEPTS]
    result.update({"concepts":concepts,"date":TODAY,"mode":mode,"candidate_count":len(rows)})
    (OUT/"daily-content-slate.json").write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding="utf-8")
    lines=[f"# Youbellkey Lab — Daily Content Slate ({TODAY})","",f"> Mode: **{mode}** · Kandidat: **{len(rows)}** · Konsep lolos: **{len(concepts)}**","","> Viral score adalah prioritas editorial, bukan prediksi views. Review manusia tetap wajib.","","## Catatan seleksi",result.get("selection_notes","")]
    for i,c in enumerate(concepts,1):
        f=c.get("fact_check",{}); s=c.get("script",{}); v=c.get("viral_score",{})
        lines += ["",f"## {i}. {c.get('topic','Untitled')}",f"**Angle:** {c.get('angle','-')}",f"**Score:** {v.get('total',0)}/100 — {v.get('decision','HOLD')}",f"**Fact-check:** {f.get('status','UNVERIFIED')}","","### Bukti"]
        lines += ["- "+x for x in f.get("verified_facts",[])]
        lines += ["- BELUM TERVERIFIKASI: "+x for x in f.get("unverified_claims",[])]
        for src in f.get("primary_sources",[]): lines.append(f"- Sumber: [{src.get('title','Sumber')}]({src.get('url','#')}) — {src.get('supports','')}" if isinstance(src,dict) else "- "+str(src))
        lines += ["","### Script",f"**Hook:** {s.get('hook','-')}"]+["- "+x for x in s.get("voiceover",[])]+[f"**CTA:** {s.get('cta','-')}","","### Storyboard"]
        for b in c.get("storyboard",[]): lines.append(f"- **{b.get('time','')}** Visual: {b.get('visual','')}; Motion: {b.get('motion','')}; Teks: {b.get('on_screen_text','')}; Asset: {b.get('asset_needed','-')}")
        lines += ["",f"**Status:** {c.get('production_status','HOLD_FOR_VERIFICATION')}"]
    if not concepts: lines += ["","## Tidak ada konsep yang lolos","Tidak ada kandidat yang memenuhi ambang. Jangan memaksakan konten."]
    (OUT/"daily-content-slate.md").write_text("\n".join(lines)+"\n",encoding="utf-8")
    print(f"{mode}: {len(concepts)} selected concepts from {len(rows)} candidates")
    if mode!="MODEL_ASSISTED": print("WARNING: fallback is not fact-checked or scored; do not publish.")

if __name__=="__main__": main()
