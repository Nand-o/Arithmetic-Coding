/**
 * ============================================================================
 * VITE.CONFIG.JS — Konfigurasi Vite Build Tool
 * ============================================================================
 *
 * File ini mengkonfigurasi Vite, build tool yang digunakan untuk:
 *   - Development server dengan Hot Module Replacement (HMR)
 *   - Bundling dan optimasi kode untuk produksi
 *   - Transformasi JSX React menggunakan plugin @vitejs/plugin-react
 *
 * PENGATURAN:
 *   - plugins: Menggunakan plugin React untuk mendukung JSX dan Fast Refresh
 *   - server.port: Development server berjalan di port 5173
 *   - server.open: Browser otomatis terbuka saat `npm run dev` dijalankan
 *
 * PERINTAH:
 *   npm run dev    → Menjalankan development server (http://localhost:5173)
 *   npm run build  → Membuat bundle produksi ke folder /dist
 *   npm run preview → Preview hasil build produksi
 */

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],  // Plugin untuk mendukung React JSX dan Fast Refresh
  server: {
    port: 5173,        // Port development server
    open: true         // Otomatis buka browser saat dev server dimulai
  }
})
