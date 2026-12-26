/**
 * make.fun boost-posts entry — program satu berkas, Node 22, hanya pustaka standar.
 *
 * Tugas program ini cuma satu: menyalin POSTS.json dari direktori yang ditunjuk
 * MAKEFUN_BOT_DIR ke MAKEFUN_OUTPUT_DIR, lalu keluar dengan kode 0. Isi
 * POSTS.json itulah yang dinilai house; apa yang dicetak program ini tidak
 * dibaca saat penilaian.
 *
 * Aturan lingkungan:
 *   MAKEFUN_BOT_DIR      direktori tempat POSTS.json diambil (bawaan: /bot)
 *   MAKEFUN_OUTPUT_DIR   direktori tempat POSTS.json disalin (bawaan: /output)
 *
 * Jalankan di luar container grader seperti:
 *   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
 *
 * Program wajib:
 *   - deterministik (dua run menghasilkan byte yang sama),
 *   - tidak berjejaring,
 *   - tidak membaca jam,
 *   - tidak menyentuh berkas di luar repo.
 */

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/**
 * Salin POSTS.json dari direktori bot ke direktori output.
 * Keluar dengan kode 1 bila salah satu langkah gagal.
 */
function copyPostsJson(): void {
  // Pastikan direktori tujuan ada (rekursif, tidak error bila sudah ada).
  mkdirSync(OUTPUT_DIR, { recursive: true });

  try {
    copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
  } catch (err) {
    console.error(
      `Gagal menyalin POSTS.json dari ${BOT_DIR} ke ${OUTPUT_DIR}: ${(err as Error).message}`
    );
    process.exit(1);
  }
}

// Jalankan.
copyPostsJson();
