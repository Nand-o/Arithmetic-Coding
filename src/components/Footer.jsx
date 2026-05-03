/**
 * ============================================================================
 * FOOTER.JSX — Komponen Footer Halaman
 * ============================================================================
 *
 * Menampilkan bagian bawah (footer) halaman yang berisi:
 *   1. Penjelasan singkat tentang apa itu Arithmetic Coding
 *   2. Informasi kredit pembuat dan link ke repository GitHub
 *
 * Komponen ini bersifat statis tanpa props dan hanya muncul di bagian
 * paling bawah halaman dengan border atas sebagai pemisah visual.
 *
 * @returns {JSX.Element} Elemen <footer> berisi deskripsi dan kredit
 */
export default function Footer() {
  return (
    <footer className="animate-in animate-in-delay-4" style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-default)' }}>
      {/* Deskripsi singkat tentang Arithmetic Coding untuk konteks akademis */}
      <p className="footer-text">
        <strong style={{ color: 'var(--text-secondary)' }}>Arithmetic Coding</strong> adalah teknik kompresi data lossless yang
        menugaskan satu angka dalam interval [0, 1) untuk mewakili seluruh urutan input.
      </p>

      {/* Informasi kredit pembuat dan link repository */}
      <p className="footer-text" style={{ marginTop: '0.5rem' }}>
        Dibuat oleh <span style={{ color: 'var(--text-accent)' }}>Ernando Febrian</span> untuk keperluan akademik.
        Sumber kode tersedia di <a href="https://github.com/nand-o/arithmetic-coding" target="_blank" rel="noopener noreferrer">GitHub</a>.
      </p>
    </footer>
  );
}
