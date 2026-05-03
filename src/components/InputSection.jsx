export default function InputSection({ input, onInputChange, totalLength, characters }) {
  return (
    <div className="lg:col-span-1 animate-slide-in-left" style={{ animationDelay: '0.1s' }}>
      <div 
        className="rounded-sm shadow-lg p-6 transition-smooth hover-lift"
        style={{ 
          background: 'linear-gradient(135deg, #FDF6E9 0%, #F5EEDC 100%)',
          borderLeft: '4px solid #EDCE76'
        }}
      >
        <h2 className="text-xl font-semibold mb-4 transition-smooth" style={{ color: '#465A33' }}>
          Masukkan Teks
        </h2>

        <textarea
          value={input}
          onChange={onInputChange}
          placeholder="Masukkan teks anda (hanya huruf kecil a-z dan spasi)..."
          className="w-full h-48 p-4 border-2 rounded-sm focus:outline-none focus:ring-2 resize-none font-mono text-sm transition-smooth"
          style={{ 
            borderColor: '#EDCE76',
            '--tw-ring-color': '#EDCE76',
            backgroundColor: '#FDF6E9',
            color: '#465A33'
          }}
        />

        <div 
          className="mt-4 p-4 rounded-sm border transition-smooth"
          style={{ 
            background: 'linear-gradient(135deg, #EDCE76 0%, #D4B744 100%)',
            borderColor: '#EDCE76',
            color: '#465A33'
          }}
        >
          <p className="text-sm">
            <span className="font-semibold">Jumlah Karakter:</span>{' '}
            <span className="font-bold text-lg">
              {totalLength}
            </span>
          </p>
          <p className="text-sm mt-2">
            <span className="font-semibold">Karakter Unik:</span>{' '}
            <span className="font-bold text-lg">
              {characters.length}
            </span>
          </p>
        </div>

        <div 
          className="mt-4 p-3 rounded-sm border text-xs transition-smooth"
          style={{ 
            background: 'linear-gradient(135deg, #465A33 0%, #4a6b3a 100%)',
            borderColor: '#EDCE76',
            color: '#EDCE76'
          }}
        >
          <p className="font-semibold mb-1">Penyaring Input</p>
          <p>Hanya huruf kecil (a-z) dan spasi yang diterima.</p>
        </div>
      </div>
    </div>
  );
}
