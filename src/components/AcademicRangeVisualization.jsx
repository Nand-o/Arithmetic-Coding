/**
 * ============================================================================
 * ACADEMIC RANGE VISUALIZATION — Visualisasi Diagram Interval SVG
 * ============================================================================
 *
 * Komponen ini menampilkan visualisasi grafis dari proses penyempitan interval
 * Arithmetic Coding menggunakan elemen SVG. Diagram ini menunjukkan bagaimana
 * interval [low, high) menyusut secara bertahap saat setiap karakter diproses.
 *
 * CARA KERJA:
 *   1. Dari seluruh langkah encoding, dipilih beberapa interval kunci (key intervals)
 *      menggunakan sampling agar diagram tidak terlalu padat
 *   2. Setiap interval ditampilkan sebagai diagram batang vertikal dengan:
 *      - Kotak hijau menunjukkan rentang interval aktif
 *      - Garis biru menandai batas atas (high)
 *      - Garis oranye menandai batas bawah (low)
 *      - Skala Y-axis dari 0.0 hingga 1.0
 *   3. Di bawah diagram terdapat:
 *      - Tiga kartu statistik (interval awal, interval akhir, rasio kompresi)
 *      - Legenda warna untuk memahami elemen visual
 *
 * KONSTANTA DIAGRAM:
 *   - DIAGRAM_WIDTH:  Lebar setiap diagram SVG (100px)
 *   - DIAGRAM_HEIGHT: Tinggi setiap diagram SVG (240px)
 *   - PADDING:        Jarak padding internal SVG (32px)
 *
 * SAMPLING INTERVAL:
 *   Tidak semua langkah ditampilkan. Fungsi getKeyIntervals() memilih
 *   maksimal ~7 interval kunci: step awal, beberapa step tengah (setiap N step),
 *   dan step terakhir. Ini mencegah diagram menjadi terlalu lebar.
 *
 * @param {Object} props
 * @param {Array<Object>} props.intervalLog - Array log dari setiap langkah encoding.
 *   Setiap objek berisi: { step, character, low, high, range }
 * @returns {JSX.Element|null} Diagram visualisasi atau null jika data kosong
 */
export default function AcademicRangeVisualization({ intervalLog }) {
  // Jika tidak ada data log, jangan render apapun
  if (!intervalLog || intervalLog.length === 0) {
    return null;
  }

  /** Lebar area gambar dalam SVG (piksel) */
  const DIAGRAM_WIDTH = 100;
  /** Tinggi area gambar dalam SVG (piksel) */
  const DIAGRAM_HEIGHT = 240;
  /** Padding internal SVG untuk memberi ruang pada label */
  const PADDING = 32;

  /**
   * Memilih indeks interval kunci dari seluruh intervalLog.
   *
   * Strategi sampling:
   *   - Selalu sertakan step pertama (indeks 0)
   *   - Ambil step-step dengan jarak merata (setiap total/5 langkah)
   *   - Selalu sertakan step terakhir
   *
   * Hasilnya diurutkan secara ascending agar diagram terurut dari kiri ke kanan.
   *
   * @returns {number[]} Array indeks interval yang akan ditampilkan
   */
  const getKeyIntervals = () => {
    const intervals = [];
    const total = intervalLog.length;

    // Selalu sertakan step pertama
    intervals.push(0);

    // Ambil sampel setiap N langkah (N = total/5, dibulatkan ke atas)
    const step = Math.ceil((total - 1) / 5);
    for (let i = step; i < total - 1; i += step) {
      if (!intervals.includes(i)) {
        intervals.push(i);
      }
    }

    // Selalu sertakan step terakhir (jika ada lebih dari 1 step)
    if (total > 1) {
      intervals.push(total - 1);
    }

    // Urutkan agar diagram tampil berurutan
    return intervals.sort((a, b) => a - b);
  };

  const keyIntervals = getKeyIntervals();

  return (
    <div>
      {/* ═══════════════════════════════════════════════════════════
          CONTAINER DIAGRAM — Scrollable horizontal
          Setiap interval kunci ditampilkan sebagai diagram SVG terpisah
          ═══════════════════════════════════════════════════════════ */}
      <div style={{ overflowX: 'auto', paddingBottom: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '1.5rem', minWidth: 'max-content', padding: '0.5rem 0' }}>
          {keyIntervals.map((intervalIndex) => {
            const interval = intervalLog[intervalIndex];
            const low = parseFloat(interval.low);
            const high = parseFloat(interval.high);
            const range = high - low;
            const char = interval.character === ' ' ? '␣' : interval.character;

            // Hitung posisi vertikal kotak interval dalam diagram SVG.
            // Y-axis dibalik: nilai 1.0 di atas, 0.0 di bawah.
            // topPos  = posisi piksel atas kotak (dari high)
            // bottomPos = posisi piksel bawah kotak (dari low)
            const topPos = (1.0 - high) * (DIAGRAM_HEIGHT - 2 * PADDING);
            const bottomPos = (1.0 - low) * (DIAGRAM_HEIGHT - 2 * PADDING);
            const intervalHeight = bottomPos - topPos;

            return (
              <div
                key={intervalIndex}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}
              >
                {/* Nilai range (lebar interval) ditampilkan di atas diagram */}
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  fontWeight: 500,
                  color: 'var(--text-accent)',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                }}>
                  {range.toFixed(4)}
                </div>

                {/* ── SVG Diagram ── */}
                <svg
                  width={DIAGRAM_WIDTH + PADDING}
                  height={DIAGRAM_HEIGHT}
                  style={{
                    borderRadius: '4px',
                    border: '1px solid var(--border-default)',
                    background: 'var(--bg-surface)',
                  }}
                >
                  {/* Garis sumbu Y (vertikal kiri) */}
                  <line
                    x1={PADDING}
                    y1={PADDING}
                    x2={PADDING}
                    y2={DIAGRAM_HEIGHT - PADDING}
                    stroke="#2a2a2a"
                    strokeWidth="1"
                  />

                  {/* Penanda skala pada sumbu Y: 0.0, 0.25, 0.5, 0.75, 1.0 */}
                  {[0, 0.25, 0.5, 0.75, 1.0].map((val) => {
                    // Konversi nilai skala ke posisi piksel Y
                    const y = PADDING + (1 - val) * (DIAGRAM_HEIGHT - 2 * PADDING);
                    return (
                      <g key={val}>
                        {/* Garis tick mark kecil */}
                        <line
                          x1={PADDING - 4}
                          y1={y}
                          x2={PADDING}
                          y2={y}
                          stroke="#555"
                          strokeWidth="1"
                        />
                        {/* Label angka pada tick mark */}
                        <text
                          x={PADDING - 8}
                          y={y + 3}
                          fontSize="9"
                          fill="#555"
                          textAnchor="end"
                          fontFamily="'IBM Plex Mono', monospace"
                        >
                          {val.toFixed(1)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Kotak interval aktif (persegi panjang hijau transparan)
                      - Solid border untuk step awal
                      - Dashed border untuk step selanjutnya (menunjukkan penyempitan) */}
                  <rect
                    x={PADDING + 12}
                    y={topPos + PADDING}
                    width={36}
                    height={Math.max(intervalHeight, 3)}
                    fill="rgba(74, 222, 154, 0.15)"
                    stroke="#4ade9a"
                    strokeWidth="1"
                    strokeDasharray={intervalIndex === 0 ? '0' : '4,3'}
                    rx="2"
                  />

                  {/* Label karakter di tengah kotak interval */}
                  <text
                    x={PADDING + 30}
                    y={PADDING + (topPos + bottomPos) / 2 + 4}
                    fontSize="14"
                    fontWeight="500"
                    textAnchor="middle"
                    fill="#4ade9a"
                    fontFamily="'IBM Plex Mono', monospace"
                  >
                    {char}
                  </text>

                  {/* Garis indikator batas atas — biru */}
                  <line
                    x1={PADDING + 8}
                    y1={topPos + PADDING}
                    x2={PADDING + 12}
                    y2={topPos + PADDING}
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                  {/* Garis indikator batas bawah — oranye */}
                  <line
                    x1={PADDING + 8}
                    y1={bottomPos + PADDING}
                    x2={PADDING + 12}
                    y2={bottomPos + PADDING}
                    stroke="#f97316"
                    strokeWidth="2"
                  />
                </svg>

                {/* Nilai low dan high di bawah diagram */}
                <div style={{ textAlign: 'center', width: '100%' }}>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: 'var(--pill-low-text)',
                  }}>
                    {low.toFixed(4)}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: 'var(--pill-high-text)',
                  }}>
                    {high.toFixed(4)}
                  </div>
                </div>

                {/* Label nomor step */}
                <div className="small-metadata">
                  step {intervalIndex}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          KARTU STATISTIK — Grid 3 kolom
          Menampilkan ringkasan informasi penting
          ═══════════════════════════════════════════════════════════ */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '0.75rem',
        marginTop: '1.25rem',
      }}>
        {/* Kartu 1: Interval awal (selalu [0, 1.0]) */}
        <div className="card" style={{ padding: '0.75rem 1rem' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--text-faint)',
            marginBottom: '4px',
          }}>
            Interval Awal
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '16px',
            fontWeight: 500,
            color: 'var(--text-primary)',
          }}>
            [0, 1.0]
          </div>
        </div>

        {/* Kartu 2: Interval akhir setelah seluruh karakter diproses */}
        <div className="card" style={{ padding: '0.75rem 1rem' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--text-faint)',
            marginBottom: '4px',
          }}>
            Interval Akhir
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            fontWeight: 500,
            color: 'var(--text-accent)',
          }}>
            [{parseFloat(intervalLog[intervalLog.length - 1].low).toFixed(5)},
            {parseFloat(intervalLog[intervalLog.length - 1].high).toFixed(5)})
          </div>
        </div>

        {/* Kartu 3: Rasio kompresi (1 / lebar interval akhir)
            Semakin besar rasio = semakin efektif kompresinya */}
        <div className="card" style={{ padding: '0.75rem 1rem' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--text-faint)',
            marginBottom: '4px',
          }}>
            Rasio Kompresi
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '16px',
            fontWeight: 500,
            color: 'var(--text-accent)',
          }}>
            {(1 / parseFloat(intervalLog[intervalLog.length - 1].range)).toFixed(2)}x
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          LEGENDA — Penjelasan warna dan simbol pada diagram
          ═══════════════════════════════════════════════════════════ */}
      <div style={{
        marginTop: '1rem',
        display: 'flex',
        gap: '1.5rem',
        flexWrap: 'wrap',
      }}>
        {/* Legenda: Garis biru = Batas Low */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '12px', height: '3px', background: '#3b82f6', borderRadius: '1px' }} />
          <span className="small-metadata">Batas Low</span>
        </div>
        {/* Legenda: Garis oranye = Batas High */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '12px', height: '3px', background: '#f97316', borderRadius: '1px' }} />
          <span className="small-metadata">Batas High</span>
        </div>
        {/* Legenda: Kotak hijau = Interval aktif */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '12px', height: '12px', border: '1px solid #4ade9a', borderRadius: '2px', background: 'rgba(74, 222, 154, 0.15)' }} />
          <span className="small-metadata">Interval aktif</span>
        </div>
        {/* Legenda: Garis putus-putus = Penyempitan interval */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '16px', height: '0', borderTop: '1px dashed #4ade9a' }} />
          <span className="small-metadata">Penyempitan</span>
        </div>
      </div>
    </div>
  );
}
