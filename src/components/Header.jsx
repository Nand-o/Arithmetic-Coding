export default function Header() {
  return (
    <div className="mb-12">
      <h1 className="text-5xl font-bold mb-2" style={{ color: '#EDCE76' }}>
        Arithmetic Coding Calculator
      </h1>
      <p className="text-lg" style={{ color: '#EDCE76', opacity: 0.9 }}>
        A visual tool to explore the principles of arithmetic coding and probability
      </p>
      <div className="mt-4 h-1 w-32" style={{ backgroundColor: '#EDCE76' }}></div>
    </div>
  );
}
