# Remotion Smartphone Only

Workspace motion graphics berbasis Remotion. Repository dikelola dari GitHub Android; GitHub Actions menangani TTS, pemeriksaan, rendering, audio mastering, dan artifact video.

## Status produksi saat ini

- Remotion 4 + React 19 + TypeScript.
- Komposisi vertikal 1080 × 1920 (9:16), 30 FPS.
- GitHub Actions untuk typecheck, visual smoke tests, render MP4 dan upload artifact.
- **Gemini 3.8 Flash TTS** adalah jalur narasi produksi saat ini; API key dibaca dari GitHub Actions Secret `GEMINI_API_KEY`.
- Edge TTS tetap tersedia sebagai jalur pengujian/pembanding dan fallback eksplisit, bukan suara utama render.
- WhisperX 3.8.6 sudah menghasilkan word timing dan SRT Bahasa Indonesia; subtitle belum dibakar ke dalam komposisi Main.
- Hasil akhir melalui mastering FFmpeg dua-pass EBU R128 dengan target -14 LUFS dan processing true-peak target -2.5 dBTP (final encoded-file gate -1.0 dBTP) untuk memberi ruang aman pada encoding AAC.
- Artifact `remotion-video` adalah hasil mastered. `remotion-video-pre-master` disediakan untuk perbandingan A/B.

## Dokumentasi produksi

- [Director workflow](docs/DIRECTOR_WORKFLOW.md)
- [Treatment template](docs/TREATMENT_TEMPLATE.md)
- [Audio mastering](docs/AUDIO_MASTERING.md)
- [WhisperX subtitle alignment](docs/WHISPERX_INTEGRATION.md)
- [Short-form strategy](docs/SHORT_FORM_STRATEGY.md)

## Cara render dari smartphone

1. Buka tab **Actions** pada repository.
2. Pilih workflow **Render Remotion video**.
3. Tekan **Run workflow**.
4. Tunggu sampai seluruh langkah TTS, visual check, render, dan mastering selesai.
5. Unduh artifact `remotion-video` untuk hasil akhir. Artifact `remotion-video-pre-master` hanya untuk membandingkan hasil sebelum mastering.

Push ke branch `main` juga menjalankan workflow secara otomatis.

## Pengaturan Gemini

- Secret wajib: `GEMINI_API_KEY`.
- Model produksi: `gemini-3.8-flash-tts`.
- Voice sementara: `Algieba` (dapat diubah melalui repository variable `GEMINI_TTS_VOICE` setelah voice ID dipastikan).
- Generator dan cache: `scripts/generate-gemini-narration.mjs`.
- Edge tetap dapat diuji melalui `npm run tts:generate` atau `TTS_PROVIDER=edge`.

Jangan pernah commit API key, memasukkannya ke source code, atau mencetak nilainya ke log.

## Pengembangan lokal

Memerlukan Node.js 20 atau lebih baru.

```bash
npm ci
npm run dev
npm run typecheck
npm run visual:test
npm run render
```

Audio mastering lokal memerlukan FFmpeg 7.x+:

```bash
node scripts/master-audio.mjs out/video.mp4 out/video-mastered.mp4
```

## Metodologi produksi

- [Director workflow](docs/DIRECTOR_WORKFLOW.md)
- [Short-form strategy and monetization readiness](docs/SHORT_FORM_STRATEGY.md)
- [Treatment template](docs/TREATMENT_TEMPLATE.md)
- [Audio mastering](docs/AUDIO_MASTERING.md)
- [WhisperX Indonesian subtitle alignment](docs/WHISPERX_INTEGRATION.md)
- [TTS integration](docs/TTS_INTEGRATION.md)
- [Project state](docs/PROJECT_STATE.md)
- [Session logbook](docs/SESSION_LOGBOOK.md)

## Remotion Agent Skills

```bash
npx --yes skills@latest add remotion-dev/skills -y
```

Dokumentasi: https://www.remotion.dev/docs/agents/skills

## Lisensi

Periksa ketentuan lisensi Remotion sebelum penggunaan komersial: https://www.remotion.dev/license
