export default function Footer() {
  return (
    <footer className="animate-in animate-in-delay-4" style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-default)' }}>
      <p className="footer-text">
        <strong style={{ color: 'var(--text-secondary)' }}>Arithmetic Coding</strong> adalah teknik kompresi data lossless yang
        menugaskan satu angka dalam interval [0, 1) untuk mewakili seluruh urutan input.
      </p>
      <p className="footer-text" style={{ marginTop: '0.5rem' }}>
        Dibuat oleh <span style={{ color: 'var(--text-accent)' }}>Ernando Febrian</span> untuk keperluan akademik.
        Sumber kode tersedia di <a href="https://github.com/nand-o/arithmetic-coding" target="_blank" rel="noopener noreferrer">GitHub</a>.
      </p>
    </footer>
  );
}
