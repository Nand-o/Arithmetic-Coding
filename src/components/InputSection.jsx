export default function InputSection({ input, onInputChange, totalLength, characters }) {
  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-lg shadow-lg p-6" style={{ borderLeft: '4px solid #EDCE76' }}>
        <h2 className="text-xl font-semibold mb-4" style={{ color: '#465A33' }}>
          Input Text
        </h2>

        <textarea
          value={input}
          onChange={onInputChange}
          placeholder="Enter your text (lowercase letters and spaces only)..."
          className="w-full h-48 p-4 border-2 rounded-lg focus:outline-none focus:ring-2 resize-none font-mono text-sm"
          style={{ borderColor: '#EDCE76', '--tw-ring-color': '#EDCE76' }}
        />

        <div className="mt-4 p-4 rounded-lg border" style={{ backgroundColor: '#EDCE76', borderColor: '#EDCE76', color: '#465A33' }}>
          <p className="text-sm">
            <span className="font-semibold">Character Count:</span>{' '}
            <span className="font-bold text-lg">
              {totalLength}
            </span>
          </p>
          <p className="text-sm mt-2">
            <span className="font-semibold">Unique Characters:</span>{' '}
            <span className="font-bold text-lg">
              {characters.length}
            </span>
          </p>
        </div>

        <div className="mt-4 p-3 rounded-lg border text-xs" style={{ backgroundColor: '#465A33', borderColor: '#EDCE76', color: '#EDCE76' }}>
          <p className="font-semibold mb-1">Input Filter</p>
          <p>Only lowercase letters (a-z) and spaces are accepted.</p>
        </div>
      </div>
    </div>
  );
}
