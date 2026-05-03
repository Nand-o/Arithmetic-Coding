export default function InputSection({ input, onInputChange, totalLength, characters }) {
  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
        <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
          <span className="text-blue-500 text-2xl mr-2">📝</span>
          Input Text
        </h2>

        <textarea
          value={input}
          onChange={onInputChange}
          placeholder="Enter your text (lowercase letters and spaces only)..."
          className="w-full h-48 p-4 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 resize-none font-mono text-sm"
        />

        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-slate-700">
            <span className="font-semibold">Character Count:</span>{' '}
            <span className="text-blue-600 font-bold text-lg">
              {totalLength}
            </span>
          </p>
          <p className="text-sm text-slate-700 mt-2">
            <span className="font-semibold">Unique Characters:</span>{' '}
            <span className="text-purple-600 font-bold text-lg">
              {characters.length}
            </span>
          </p>
        </div>

        <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200 text-xs text-slate-700">
          <p className="font-semibold text-yellow-800 mb-1">✓ Input Filter</p>
          <p>Only lowercase letters (a-z) and spaces are accepted.</p>
        </div>
      </div>
    </div>
  );
}
