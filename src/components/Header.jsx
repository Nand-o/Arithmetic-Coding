/**
 * ============================================================================
 * HEADER.JSX — Komponen Header Halaman
 * ============================================================================
 *
 * Menampilkan judul utama dan deskripsi singkat aplikasi.
 * Bersifat statis (tanpa props), animasi fade-in saat halaman dimuat.
 *
 * @returns {JSX.Element} Elemen header berisi judul dan deskripsi
 */
export default function Header() {
  return (
    <header className="section-gap animate-in">
      {/* Judul utama halaman */}
      <h1 className="page-title">
        Kalkulator Arithmetic Coding
      </h1>

      {/* Deskripsi singkat di bawah judul */}
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '14px',
        color: 'var(--text-secondary)',
        marginTop: '0.35rem'
      }}>
        Alat visual untuk menjelajahi prinsip arithmetic coding dan probabilitas
      </p>
    </header>
  );
}
