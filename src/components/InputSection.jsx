/**
 * ============================================================================
 * INPUT SECTION — Komponen Bagian Input Teks
 * ============================================================================
 *
 * Komponen ini menyediakan antarmuka untuk pengguna memasukkan teks
 * yang akan di-encode menggunakan Arithmetic Coding.
 *
 * FITUR:
 *   - Textarea untuk input teks (hanya huruf kecil a-z dan spasi)
 *   - Menampilkan statistik real-time: jumlah karakter dan karakter unik
 *   - Catatan informasi tentang batasan input yang diterima
 *
 * PROPS:
 * @param {Object} props
 * @param {string}   props.input          - Nilai teks saat ini di textarea
 * @param {Function} props.onInputChange  - Handler yang dipanggil saat teks berubah
 * @param {number}   props.totalLength    - Total jumlah karakter dalam input
 * @param {string[]} props.characters     - Array karakter unik yang ditemukan
 *
 * @returns {JSX.Element} Bagian input lengkap dengan textarea dan statistik
 */
export default function InputSection({ input, onInputChange, totalLength, characters }) {
  return (
    <section className="section-gap animate-in animate-in-delay-1">
      {/* Label bagian dengan garis horizontal dekoratif */}
      <div className="section-label">
        ⌨ Input
      </div>

      <div className="card">
        {/* Area input teks utama */}
        <textarea
          id="input-textarea"
          className="input-textarea"
          value={input}
          onChange={onInputChange}
          placeholder="Masukkan teks anda (hanya huruf kecil a-z dan spasi)..."
          rows={5}
        />

        {/* Baris statistik: jumlah karakter total dan karakter unik */}
        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.75rem' }}>
          {/* Statistik: Total jumlah karakter yang diinput */}
          <div className="stat-row" style={{ flex: 1 }}>
            <span className="stat-label">Jumlah Karakter</span>
            <span className="stat-value">{totalLength}</span>
          </div>
          {/* Statistik: Jumlah karakter unik (berbeda) */}
          <div className="stat-row" style={{ flex: 1 }}>
            <span className="stat-label">Karakter Unik</span>
            <span className="stat-value">{characters.length}</span>
          </div>
        </div>

        {/* Catatan tentang batasan karakter yang diterima */}
        <div className="small-metadata" style={{ marginTop: '0.5rem' }}>
          Hanya huruf kecil (a-z) dan spasi yang diterima.
        </div>
      </div>
    </section>
  );
}
