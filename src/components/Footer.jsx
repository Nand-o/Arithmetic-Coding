export default function Footer() {
  return (
    <div 
      className="mt-12 p-6 rounded-lg border transition-smooth animate-fade-in-up"
      style={{ 
        background: 'linear-gradient(135deg, #465A33 0%, #4a6b3a 100%)',
        borderColor: '#EDCE76',
        color: '#EDCE76',
        boxShadow: '0 10px 30px rgba(70, 90, 51, 0.2)',
        animationDelay: '0.6s'
      }}
    >
      <p className="text-sm text-center">
        <span className="font-semibold">Arithmetic Coding</span> adalah teknik kompresi data lossless yang 
        menugaskan satu angka dalam interval [0, 1) untuk mewakili seluruh urutan input. Kalkulator ini mendemonstrasikan 
        konsep inti yang digunakan dalam teori informasi untuk optimal prefix-free coding.
      </p>
    </div>
  );
}
