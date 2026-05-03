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
    <div className="page-container">
      <Header />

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

      <ResultsSection
        characters={characters}
        intervalLog={intervalLog}
        finalCode={finalCode}
        finalLow={finalLow}
        finalHigh={finalHigh}
      />

      <Footer />
    </div>
  );
}
