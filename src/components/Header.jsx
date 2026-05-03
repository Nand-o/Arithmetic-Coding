export default function Header() {
  return (
    <div className="mb-12 animate-fade-in-up">
      <h1 
        className="text-5xl font-bold mb-2 transition-smooth"
        style={{ 
          color: '#EDCE76',
          textShadow: '0 2px 10px rgba(70, 90, 51, 0.3)'
        }}
      >
        Kalkulator Arithmetic Coding
      </h1>
      <p className="text-lg transition-smooth" style={{ color: '#EDCE76', opacity: 0.9 }}>
        Alat visual untuk menjelajahi prinsip arithmetic coding dan probabilitas
      </p>
      <div 
        className="mt-4 h-1 w-32 transition-smooth"
        style={{ 
          background: 'linear-gradient(90deg, #EDCE76 0%, #D4B744 100%)',
          borderRadius: '10px'
        }}
      ></div>
    </div>
  );
}
