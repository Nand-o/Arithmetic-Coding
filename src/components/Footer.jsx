export default function Footer() {
  return (
    <div className="mt-12 p-6 rounded-lg border" style={{ backgroundColor: '#465A33', borderColor: '#EDCE76', color: '#EDCE76' }}>
      <p className="text-sm text-center">
        <span className="font-semibold">Arithmetic Coding</span> adalah teknik kompresi data lossless yang 
        menugaskan satu angka dalam interval [0, 1) untuk mewakili seluruh urutan input. Kalkulator ini mendemonstrasikan 
        konsep inti yang digunakan dalam teori informasi untuk optimal prefix-free coding.
      </p>
    </div>
  );
}
