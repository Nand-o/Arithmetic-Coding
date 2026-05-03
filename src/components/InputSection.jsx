export default function InputSection({ input, onInputChange, totalLength, characters }) {
  return (
    <section className="section-gap animate-in animate-in-delay-1">
      <div className="section-label">
        ⌨ Input
      </div>

      <div className="card">
        <textarea
          id="input-textarea"
          className="input-textarea"
          value={input}
          onChange={onInputChange}
          placeholder="Masukkan teks anda (hanya huruf kecil a-z dan spasi)..."
          rows={5}
        />

        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.75rem' }}>
          <div className="stat-row" style={{ flex: 1 }}>
            <span className="stat-label">Jumlah Karakter</span>
            <span className="stat-value">{totalLength}</span>
          </div>
          <div className="stat-row" style={{ flex: 1 }}>
            <span className="stat-label">Karakter Unik</span>
            <span className="stat-value">{characters.length}</span>
          </div>
        </div>

        <div className="small-metadata" style={{ marginTop: '0.5rem' }}>
          Hanya huruf kecil (a-z) dan spasi yang diterima.
        </div>
      </div>
    </section>
  );
}
