/**
 * ============================================================================
 * MAIN.JSX — Titik Masuk (Entry Point) Aplikasi
 * ============================================================================
 *
 * File ini merupakan entry point utama dari aplikasi React.
 * Di sinilah React pertama kali di-mount (dipasang) ke dalam DOM.
 *
 * ALUR EKSEKUSI:
 *   1. Vite memuat file ini sebagai modul JavaScript pertama
 *      (didefinisikan di index.html sebagai <script type="module" src="/src/main.jsx">)
 *   2. React membuat root rendering pada elemen DOM dengan id="root"
 *   3. Komponen <App /> di-render di dalam <React.StrictMode>
 *
 * REACT.STRICTMODE:
 *   StrictMode adalah alat pengembangan yang membantu menemukan bug lebih awal.
 *   Ia melakukan double-render pada komponen (hanya di mode development) untuk
 *   mendeteksi efek samping (side effects) yang tidak aman. StrictMode TIDAK
 *   mempengaruhi build produksi.
 *
 * FILE CSS:
 *   Import './index.css' memuat seluruh design system (variabel CSS, reset,
 *   tipografi, komponen, animasi, dan responsive breakpoints).
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Buat root React pada elemen <div id="root"> di index.html,
// lalu render komponen utama <App /> di dalamnya.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
