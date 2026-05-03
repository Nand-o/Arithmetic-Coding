import { useState, useMemo } from 'react';
import { arithmeticCode } from './utils/arithmeticCoding';
import Header from './components/Header';
import Footer from './components/Footer';
import InputSection from './components/InputSection';
import ProbabilitySection from './components/ProbabilitySection';
import ResultsSection from './components/ResultsSection';

export default function App() {
  const [input, setInput] = useState('');

  // Filter input to only allow lowercase letters and spaces
  const handleInputChange = (e) => {
    const value = e.target.value;
    const filtered = value.replace(/[^a-z ]/g, '');
    setInput(filtered);
  };

  // Calculate arithmetic coding results
  const codingResults = useMemo(() => {
    return arithmeticCode(input);
  }, [input]);

  const {
    frequencies,
    probabilities,
    characters,
    totalLength,
    cumulativeDistribution,
    intervalLog,
    finalCode,
    finalLow,
    finalHigh,
  } = codingResults;

  // Prepare data for probability chart
  const chartData = characters.map((char) => ({
    character: char === ' ' ? '[space]' : char,
    probability: probabilities[char],
    frequency: frequencies[char],
  }));

  // Prepare data for probability table
  const probabilityTableData = characters.map((char) => ({
    character: char === ' ' ? '[space]' : char,
    frequency: frequencies[char],
    probability: probabilities[char].toFixed(6),
    Range_low: cumulativeDistribution[char]?.Range_low.toFixed(6),
    Range_high: cumulativeDistribution[char]?.Range_high.toFixed(6),
  }));

  return (
    <div 
      className="min-h-screen p-8"
      style={{
        background: 'linear-gradient(135deg, #465A33 0%, #465A33 40%, #4a6b3a 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Animated background elements */}
      <div 
        style={{
          position: 'absolute',
          top: '-50%',
          right: '-10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(237, 206, 118, 0.1) 0%, transparent 70%)',
          animation: 'float 20s ease-in-out infinite'
        }}
      ></div>
      <div 
        style={{
          position: 'absolute',
          bottom: '-50%',
          left: '-10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(253, 246, 233, 0.05) 0%, transparent 70%)',
          animation: 'float 25s ease-in-out infinite reverse'
        }}
      ></div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(30px); }
        }
      `}</style>

      <div className="max-w-7xl mx-auto relative z-10">
        <Header />

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <InputSection
            input={input}
            onInputChange={handleInputChange}
            totalLength={totalLength}
            characters={characters}
          />

          <ProbabilitySection
            characters={characters}
            probabilityTableData={probabilityTableData}
            chartData={chartData}
          />
        </div>

        <ResultsSection
          characters={characters}
          intervalLog={intervalLog}
          finalCode={finalCode}
          finalLow={finalLow}
          finalHigh={finalHigh}
        />

        <Footer />
      </div>
    </div>
  );
}
