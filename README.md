# Remotion Smartphone Only

Workspace motion graphics berbasis Remotion. Repository dikelola dari GitHub Android; rendering dilakukan di GitHub Actions, bukan di ponsel.

## Status awal

- Remotion 4 + React + TypeScript
- Komposisi vertikal 1080 x 1920, 30 FPS
- GitHub Actions untuk typecheck dan render MP4
- Hasil render tersedia sebagai workflow artifact selama 7 hari

## Cara render dari smartphone

1. Buka tab **Actions** pada repository.
2. Pilih workflow **Render Remotion video**.
3. Tekan **Run workflow** untuk menjalankan render manual.
4. Setelah selesai, buka hasil run dan unduh artifact **remotion-video**.

Push ke branch `main` juga menjalankan workflow secara otomatis.

## Pengembangan lokal

Memerlukan Node.js 20 atau lebih baru.

```bash
npm install
npm run dev
npm run typecheck
npm run render
```

## Remotion Agent Skills

Untuk memasang panduan kerja Remotion pada lingkungan coding agent:

```bash
npx --yes skills@latest add remotion-dev/skills -y
```

Dokumentasi: https://www.remotion.dev/docs/agents/skills

## Audio dan TTS

Belum ada provider TTS atau API key yang dikonfigurasi. Integrasi suara akan dipilih sesuai kebutuhan proyek; simpan API key sebagai GitHub Actions Secrets, jangan pernah commit ke repository.

## Lisensi

Periksa ketentuan lisensi Remotion sebelum penggunaan komersial: https://www.remotion.dev/license
