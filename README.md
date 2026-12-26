# make.fun boost-posts entry

Entri untuk bounty make.fun boost-posts: salin `POSTS.json` dari direktori bot ke
direktori output, lalu keluar dengan kode 0.

## Menjalankan

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Hasilnya ada di `out/POSTS.json`, dan perintah keluar dengan kode 0.

## Konten

- `main.ts` — program yang menyalin `POSTS.json`.
- `POSTS.json` — daftar alamat postingan X Anda (ganti placeholder dengan postingan Anda).
- `LICENSE` — MIT, 2026, jepehhh.
